import { describe, expect, it } from 'vitest';
import { AGES } from '../../content';
import { BOTS, expected, type Item } from '../../content/guessing';
import { learning } from '../model';
import { fakeGame } from '../testkit';
import { FORMS, formItems, itemBank, NEW_ITEMS, type ChoiceItem } from './items';
import { checkItems, diagnosticItems, markTaken, recordItemResult } from './plan';
import { dueRetention, exportStudy, formFor, FORM_ORDERS, logEvent, setConsent, study, withdraw } from './study';

describe('parallel forms', () => {
  it('builds three forms of matched size and composition', () => {
    const bank = itemBank();
    expect(new Set(bank.map((x) => x.id)).size).toBe(bank.length);
    const kinds = ['choice', 'recall', 'order', 'classify', 'caveat', 'write'] as const;
    for (const k of kinds) {
      const n = FORMS.map((f) => formItems(f).filter((x) => x.kind === k).length);
      expect(Math.min(...n)).toBeGreaterThan(0);
      expect(Math.max(...n) - Math.min(...n)).toBeLessThanOrEqual(AGES.length + 1);
    }
    for (const a of AGES)
      for (const k of ['choice', 'recall', 'caveat'] as const) {
        const n = FORMS.map((f) => formItems(f).filter((x) => x.kind === k && x.age === a.num).length);
        expect(Math.max(...n) - Math.min(...n)).toBeLessThanOrEqual(1);
      }
  });

  it('writes no new multiple choice: every choice item is a v3 question with one correct option', () => {
    for (const it of itemBank().filter((x): x is ChoiceItem => x.kind === 'choice')) {
      expect(it.source).toBe('v3');
      expect(it.options.filter((o) => o.correct)).toHaveLength(1);
    }
  });

  it('keeps each form within the guessing guard', () => {
    for (const f of FORMS) {
      const items: Item[] = formItems(f)
        .filter((x): x is ChoiceItem => x.kind === 'choice')
        .map((x) => ({ where: `Age ${x.age}`, id: x.id, prompt: x.prompt, ctx: '', options: x.options }));
      for (const [name, bot] of Object.entries(BOTS)) {
        const score = items.reduce((s, it) => s + expected(it, bot(it.options, it)), 0) / items.length;
        // The same ceiling v3's guard applies to the whole pool (chance is about 26%).
        expect(score, `${name} on form ${f}`).toBeLessThanOrEqual(0.36);
      }
    }
  });

  it('new items restate facts already in the content', () => {
    const ids = new Set<string>();
    for (const a of AGES) {
      a.cards.forEach((c) => ids.add(c.id));
      a.stations.forEach((s) => {
        ids.add(s.id);
        (s.evidence || []).forEach((e) => ids.add(e.id));
      });
    }
    for (const o of NEW_ITEMS.orders) {
      expect(new Set(o.events.map((e) => e.key)).size).toBe(o.events.length);
      for (const e of o.events) expect(ids.has(e.ref!), `${o.id}: ${e.ref}`).toBe(true);
    }
    for (const c of NEW_ITEMS.compares) {
      expect(new Set(c.statements.map((s) => s.accept[0])).size).toBe(3); // one of each kind of move
      for (const s of c.statements) expect(ids.has(s.ref!), `${c.id}: ${s.ref}`).toBe(true);
    }
    expect(FORMS.map((f) => NEW_ITEMS.orders.filter((o) => o.form === f).length)).toEqual([3, 3, 3]);
  });
});

describe('sittings', () => {
  it('counterbalances forms across phases (Latin square)', () => {
    for (const o of FORM_ORDERS) expect(new Set(o).size).toBe(3);
    const g = fakeGame();
    const forms = [formFor(g, 'diagnostic'), formFor(g, 'post'), formFor(g, 'delayed')];
    expect(new Set(forms).size).toBe(3);
  });

  it('the starting check is about ten mixed tasks with a writing sample', () => {
    const g = fakeGame();
    const items = diagnosticItems(g, 'A');
    expect(items.length).toBeGreaterThanOrEqual(8);
    expect(items.length).toBeLessThanOrEqual(11);
    expect(new Set(items.map((x) => x.kind))).toEqual(new Set(['order', 'choice', 'classify', 'caveat', 'write']));
    expect(items.every((x) => x.form === 'A')).toBe(true);
  });

  it('a post-chapter check is short, about the Age, and never repeats a task already taken', () => {
    const g = fakeGame();
    const a = checkItems(g, 6, 'B', 'post');
    expect(a.length).toBeGreaterThanOrEqual(4);
    expect(a.length).toBeLessThanOrEqual(6);
    expect(a.filter((x) => x.kind === 'choice').every((x) => x.age === 6)).toBe(true);
    expect(a.some((x) => x.kind === 'caveat' && x.age !== 6)).toBe(true);
    markTaken(g, a.map((x) => x.id));
    const b = checkItems(g, 6, 'B', 'post');
    expect(b.some((x) => a.some((y) => y.id === x.id))).toBe(false);
  });

  it('records results as evidence in a sitting context, and adds nothing for a skipped task', () => {
    const g = fakeGame();
    const [it] = checkItems(g, 6, 'B', 'post');
    recordItemResult(g, it, { ok: true, confidence: 0.75, rt: 4000 }, 'post', 'B');
    const e = learning(g).recent[0];
    expect(e).toMatchObject({ context: 'eval:post:age:6', ok: true, confidence: 0.75, source: 'eval-post' });
    recordItemResult(g, it, { ok: null, rt: 100, skipped: true }, 'post', 'B');
    expect(learning(g).recent).toHaveLength(1);
  });
});

describe('consent, logging and export', () => {
  it('logs nothing without consent', () => {
    const g = fakeGame();
    logEvent(g, { phase: 'post', item: 'x', ok: true });
    expect(study(g).log).toHaveLength(0);
  });

  it('exports anonymised JSON: random id, relative days, no free text without separate consent', () => {
    const g = fakeGame();
    setConsent(g, { logging: true, writing: false, retention: false });
    logEvent(g, { phase: 'post', item: 'wr:e6-x', ok: null, text: 'My own words' });
    const out = JSON.parse(exportStudy(g));
    expect(out.schema).toBe('chronicle-study/1');
    expect(out.pid).toMatch(/^[0-9a-f]{16}$/);
    expect(JSON.stringify(out)).not.toContain('My own words');
    expect(JSON.stringify(out)).not.toMatch(/20\d\d-\d\d-\d\d/);
    expect(out.events[0].t).toBeLessThan(1);
    setConsent(g, { logging: true, writing: true, retention: false });
    logEvent(g, { phase: 'post', item: 'wr:e6-y', ok: null, text: 'Shared on purpose' });
    expect(exportStudy(g)).toContain('Shared on purpose');
  });

  it('withdrawal deletes the log', () => {
    const g = fakeGame();
    setConsent(g, { logging: true, writing: false, retention: true });
    logEvent(g, { phase: 'diagnostic', item: 'x', ok: false });
    withdraw(g);
    expect(study(g).log).toHaveLength(0);
    expect(study(g).consent).toBeNull();
  });

  it('offers retention checks a week on, and only with consent', () => {
    const g = fakeGame();
    const t0 = Date.now();
    study(g).checks[6] = { post: { at: t0, form: 'B', right: 3, total: 4 } };
    expect(dueRetention(g, t0 + 8 * 86400000)).toEqual([]);
    setConsent(g, { logging: false, writing: false, retention: true });
    expect(dueRetention(g, t0 + 6 * 86400000)).toEqual([]);
    expect(dueRetention(g, t0 + 8 * 86400000)).toEqual([6]);
  });
});
