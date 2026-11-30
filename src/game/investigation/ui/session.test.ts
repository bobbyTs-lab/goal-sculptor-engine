import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Game } from '../../Game';
import { freshSave } from '../../state/save';
import { validateInvestigation } from '../validate';
import { linkKey } from '../controller';
import { FIXTURE } from './fixture';
import {
  commitJudgements,
  finishInvestigation,
  getController,
  InvestigationEvent,
  onInvestigationEvent,
  registerQuest,
  resetSessions,
  resolveQuest,
} from '../session';

function mockGame(): Game {
  const save = freshSave();
  save.settings.reduceMotion = true;
  return { save, persist: vi.fn(), toast: vi.fn(), openOverlay: vi.fn(), closeOverlay: vi.fn() } as unknown as Game;
}

const tick = () => new Promise((r) => setTimeout(r, 0));

describe('fixture', () => {
  it('validates and is solvable', () => {
    expect(validateInvestigation(FIXTURE)).toEqual([]);
  });
  it('labels every document and person as invented', () => {
    for (const s of [...FIXTURE.sources, FIXTURE.transfer.source]) {
      expect(s.authenticity).toBe('composite');
      expect(s.translation).toMatch(/modelled on/i);
    }
    expect(FIXTURE.characters.every((c) => c.composite)).toBe(true);
    expect(FIXTURE.apparatus.fictional.length).toBeGreaterThan(0);
  });
});

describe('session', () => {
  let game: Game;
  let events: InvestigationEvent[];
  let off: () => void;
  beforeEach(() => {
    resetSessions();
    registerQuest(FIXTURE);
    game = mockGame();
    events = [];
    off?.();
    off = onInvestigationEvent((e) => events.push(e));
  });

  it('resolves quests by id or object, and rejects unknown ones', () => {
    expect(resolveQuest('fx-light-bale')).toBe(FIXTURE);
    expect(resolveQuest(FIXTURE)).toBe(FIXTURE);
    expect(resolveQuest('nope')).toBeUndefined();
    expect(getController(game, 'nope')).toBeUndefined();
  });

  it('keeps state in ext.investigations and caches one controller per quest', () => {
    const c = getController(game, 'fx-light-bale')!;
    expect((game.save.ext!.investigations as Record<string, unknown>)['fx-light-bale']).toBe(c.s);
    expect(getController(game, FIXTURE)).toBe(c);
    // a replaced save (reset, cloud reload) gets a fresh controller on the live state
    game.save = freshSave();
    const c2 = getController(game, 'fx-light-bale')!;
    expect(c2).not.toBe(c);
    expect((game.save.ext!.investigations as Record<string, unknown>)['fx-light-bale']).toBe(c2.s);
  });

  it('resumes saved progress', () => {
    getController(game, FIXTURE)!.learn(['s-fx-letter']);
    resetSessions();
    expect(getController(game, FIXTURE)!.knows('s-fx-letter')).toBe(true);
  });

  it('persists on every change and toasts what was learned, briefly', async () => {
    const c = getController(game, FIXTURE)!;
    c.learn(['s-fx-letter']); // brings two clues with it
    expect(game.persist).toHaveBeenCalled();
    await tick();
    const toasts = (game.toast as ReturnType<typeof vi.fn>).mock.calls.map((x) => x[0]);
    expect(toasts).toEqual(['3 new entries in your journal']);
    const learned = events.filter((e) => e.type === 'learned');
    expect(learned).toHaveLength(1);
    expect(learned[0].type === 'learned' && learned[0].ids.sort()).toEqual(['k-fx-agent', 'k-fx-landing', 's-fx-letter'].sort());
    // a single new clue gets its own toast
    c.probe('s-fx-letter', 'margin');
    await tick();
    expect((game.toast as ReturnType<typeof vi.fn>).mock.calls.at(-1)?.[0]).toBe('Clue noted · the later ink');
  });

  it('emits link events, keeps only recognised links, and toasts breakthroughs', async () => {
    const c = getController(game, FIXTURE)!;
    c.learn(['s-fx-seal', 's-fx-tally']);
    const bad = c.link('s-fx-seal', 'h-fx-water', 'supports');
    expect(bad.ok).toBe(false);
    expect(c.s.links).toHaveLength(0);
    expect(c.s.wrongLinks).toBe(1);
    c.link('s-fx-seal', 'h-fx-theft', 'undermines');
    // corroboration is symmetric: either direction is recognised
    const r = c.link('s-fx-seal', 's-fx-tally', 'corroborates');
    expect(r.ok).toBe(true);
    expect(r.breakthroughs.map((b) => b.id)).toEqual(['b-fx-sealed']);
    expect(c.knowsAll([linkKey('s-fx-tally', 's-fx-seal', 'corroborates')])).toBe(true);
    const links = events.filter((e) => e.type === 'link');
    expect(links.map((e) => e.type === 'link' && e.ok)).toEqual([false, true, true]);
    expect(events.some((e) => e.type === 'breakthrough' && e.breakthrough.id === 'b-fx-sealed')).toBe(true);
    expect(game.toast).toHaveBeenCalledWith('Breakthrough · Closed all the way', '#ffe08a');
  });

  it('emits deduction, judgement, seminar, transfer and finished events', () => {
    const c = getController(game, FIXTURE)!;
    c.learn(['k-fx-unbroken', 'k-fx-before']);
    c.setBlank('d-fx-seal', 0, 'k-fx-unbroken');
    c.setBlank('d-fx-seal', 1, 'k-fx-before');
    expect(c.checkDeduction('d-fx-seal').solved).toBe(true);
    c.setCertainty('j-fx-theft', 'unsupported');
    commitJudgements(game, FIXTURE);
    c.startSeminar('pos-coalition');
    c.respond(0, 0);
    c.setTransferCertainty('tj-witness', 'unsupported');
    c.setTransferStep(0);
    finishInvestigation(game, FIXTURE);
    finishInvestigation(game, FIXTURE); // only once
    const types = events.map((e) => e.type).filter((t) => t !== 'learned');
    expect(types).toEqual(['deduction', 'judgement', 'judgement', 'seminar', 'seminar', 'transfer', 'transfer', 'finished']);
    const committed = events.find((e) => e.type === 'judgement' && e.committed);
    expect(committed && committed.type === 'judgement' && committed.score).toBeCloseTo(1 / 3);
    const move = events.find((e) => e.type === 'seminar' && e.phase === 'move');
    expect(move && move.type === 'seminar' && move.position).toBe('pos-mixed'); // the response revised it
    expect(c.s.finished).toBe(true);
  });

  it('unsubscribes, and survives a failing listener', () => {
    const spy = vi.fn();
    const stop = onInvestigationEvent(spy);
    const bad = onInvestigationEvent(() => {
      throw new Error('boom');
    });
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const c = getController(game, FIXTURE)!;
    c.link('a', 'b', 'supports');
    expect(spy).toHaveBeenCalledTimes(1);
    stop();
    bad();
    c.link('a', 'b', 'supports');
    expect(spy).toHaveBeenCalledTimes(1);
    err.mockRestore();
  });
});
