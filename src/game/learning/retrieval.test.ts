import { describe, expect, it } from 'vitest';
import { AGES } from '../content';
import { DAY, intervalFor } from '../state/srs';
import { conceptCatalogue, conceptDef } from './catalogue';
import { learning } from './model';
import { canOffer, offerRecollection, OFFER_GAP_MS, snooze } from './offer';
import { concepts, due, MIN_DELAY_MS, promptFor, reschedule, suggestCallbacks } from './retrieval';
import { fakeGame } from './testkit';

const now = Date.UTC(2026, 10, 30, 12);
const cardIds = (age: number) => AGES[age - 1].cards.map((c) => c.id);
const seedDeck = (g: ReturnType<typeof fakeGame>, ids: string[], dueAt: number, last = now - 3 * DAY) => {
  for (const id of ids) g.save.srs[id] = { s: 2, d: 5, due: dueAt, last, reps: 2, lapses: 0 };
};
const methodEvidence = AGES.flatMap((a) => a.stations.flatMap((s) => (s.evidence || []).filter((e) => e.kind === 'text').map((e) => e.id)));

describe('concept catalogue', () => {
  it('covers v3 cards, historians, methods and chronology', () => {
    const all = conceptCatalogue();
    expect(all.filter((c) => c.kind === 'fact').length).toBe(AGES.reduce((s, a) => s + a.cards.length, 0));
    expect(all.some((c) => c.kind === 'scholar' && c.id === 'h6-0')).toBe(true);
    expect(all.filter((c) => c.kind === 'method').length).toBeGreaterThanOrEqual(5);
    expect(all.some((c) => c.kind === 'chronology')).toBe(true);
    expect(new Set(all.map((c) => c.id)).size).toBe(all.length);
  });

  it('tracks only what the player has met', () => {
    const g = fakeGame();
    expect(concepts(g)).toHaveLength(0);
    seedDeck(g, cardIds(3).slice(0, 2), now + DAY);
    g.save.cards[methodEvidence[0]] = true;
    const ids = concepts(g, { now }).map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining([...cardIds(3).slice(0, 2), 'm-text']));
  });
});

describe('scheduling', () => {
  it('reports per-concept strength and what is due, interleaved', () => {
    const g = fakeGame();
    seedDeck(g, cardIds(2).slice(0, 3), now - DAY);
    seedDeck(g, cardIds(5).slice(0, 3), now - 2 * DAY);
    seedDeck(g, cardIds(7).slice(0, 2), now + 5 * DAY);
    const d = due(g, now);
    expect(d).toHaveLength(6);
    expect(d.every((c) => c.strength > 0 && c.strength < 1)).toBe(true);
    for (let i = 1; i < d.length; i++) expect(d[i].age !== d[i - 1].age || d[i].discipline !== d[i - 1].discipline).toBe(true);
  });

  it('reschedules v3 cards in the shared deck, further each time they are recalled', () => {
    const g = fakeGame();
    const id = cardIds(4)[0];
    seedDeck(g, [id], now - DAY);
    const a = reschedule(g, id, 3, { now })!;
    expect(g.save.srs[id]).toBe(a);
    const b = reschedule(g, id, 3, { now: a.due })!;
    expect(intervalFor(b.s)).toBeGreaterThan(intervalFor(a.s));
    const c = reschedule(g, id, 1, { now: b.due })!;
    expect(c.s).toBeLessThan(b.s);
    expect(c.lapses).toBe(1);
  });

  it('reschedules learning-slice concepts too', () => {
    const g = fakeGame();
    const s = reschedule(g, 'm-text', 3, { now, example: methodEvidence[0] })!;
    expect(learning(g).concepts['m-text']).toBe(s);
    expect(s.due).toBeGreaterThan(now);
  });

  it('varies worked examples between visits', () => {
    const g = fakeGame();
    for (const id of methodEvidence) g.save.cards[id] = true;
    const def = conceptDef('m-text')!;
    const seen = new Set<string>();
    let t = now;
    for (let i = 0; i < 4; i++) {
      const p = promptFor(g, def, t);
      expect(p.mode).toBe('example');
      seen.add(p.example!.id);
      reschedule(g, 'm-text', 3, { now: t, example: p.example!.id });
      t += DAY;
    }
    expect(seen.size).toBeGreaterThanOrEqual(3);
  });

  it('varies the subset in ordering prompts', () => {
    const g = fakeGame();
    const def = conceptCatalogue().find((c) => c.kind === 'chronology' && (c.events?.length || 0) > 4)!;
    const a = promptFor(g, def).events!.map((e) => e.label).join();
    reschedule(g, def.id, 3, { now });
    const b = promptFor(g, def).events!.map((e) => e.label).join();
    expect(a).not.toBe(b);
  });
});

describe('callbacks in context', () => {
  it('prefers concepts that suit the situation, from earlier Ages, and never ones just touched', () => {
    const g = fakeGame();
    seedDeck(g, cardIds(3), now - DAY);
    seedDeck(g, cardIds(6), now - DAY);
    const kd = conceptDef(cardIds(3)[0])!;
    const word = kd.tags.find((t) => t.startsWith('kw:'))!.slice(3);
    const s = suggestCallbacks(g, ['age:7', word], { now, limit: 3 });
    expect(s.length).toBe(3);
    expect(s[0].concept.id).toBe(kd.id);
    expect(s[0].reason).toContain(word);
    // Just retrieved: excluded for the delay.
    reschedule(g, kd.id, 3, { now: now - 5 * 60_000 });
    expect(suggestCallbacks(g, ['age:7', word], { now }).map((x) => x.concept.id)).not.toContain(kd.id);
  });

  it('delays a newly noticed concept before its first retrieval', () => {
    const g = fakeGame();
    g.save.cards[methodEvidence[0]] = true;
    expect(suggestCallbacks(g, [], { now }).map((x) => x.concept.id)).not.toContain('m-text');
    expect(suggestCallbacks(g, [], { now: now + MIN_DELAY_MS + 1000 }).map((x) => x.concept.id)).toContain('m-text');
  });
});

describe('offers at natural pauses only', () => {
  it('opens a recollection, then waits a few minutes before another', () => {
    const g = fakeGame();
    seedDeck(g, cardIds(2), now - DAY);
    expect(offerRecollection(g, 'overlay-close', [], { now })).toBe(true);
    expect(g.overlays[0]).toEqual({ id: 'recollection', props: expect.objectContaining({ concept: expect.any(String), moment: 'overlay-close' }) });
    g.overlayOpen = false;
    expect(offerRecollection(g, 'overlay-close', [], { now: now + 60_000 })).toBe(false);
    expect(offerRecollection(g, 'overlay-close', [], { now: now + OFFER_GAP_MS + 1 })).toBe(true);
  });

  it('never while an overlay is open, after a menu, when snoozed or switched off', () => {
    const g = fakeGame();
    seedDeck(g, cardIds(2), now - DAY);
    g.overlayOpen = true;
    expect(offerRecollection(g, 'overlay-close', [], { now })).toBe(false);
    g.overlayOpen = false;
    expect(canOffer(g, now, 'menu')).toBe(false);
    snooze(g, now);
    expect(canOffer(g, now + 60_000)).toBe(false);
    learning(g).offers.snoozeUntil = 0;
    learning(g).prefs.recollections = false;
    expect(canOffer(g, now)).toBe(false);
  });

  it('does not offer what is still fresh in memory', () => {
    const g = fakeGame();
    for (const id of cardIds(2)) g.save.srs[id] = { s: 30, d: 5, due: now + 20 * DAY, last: now - 2 * 3600_000, reps: 4, lapses: 0 };
    expect(offerRecollection(g, 'chapter-start', [], { now })).toBe(false);
  });
});
