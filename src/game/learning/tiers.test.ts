import { describe, expect, it } from 'vitest';
import { AGES } from '../content';
import { record } from './model';
import { checkTier, describeRequirement, hasTier, nextTier, requirementsFor, tierOf, TIERS } from './tiers';
import { fakeGame } from './testkit';
import type { Discipline, GameLike, Level, TaskType } from './types';
import { learning } from './model';

/** Demonstrate a capability in `ages` different Ages, with varied tasks (enough for "secure"). */
function show(g: GameLike, d: Discipline, l: Level, ages: number[], opts: { transfer?: boolean; tag?: string } = {}) {
  const tasks: TaskType[] = ['construct', 'choice', 'recall', 'construct'];
  ages.forEach((age, i) =>
    record(g, { discipline: d, level: l, ok: true, context: `${opts.tag || 'ctx'}:${d}:${l}:${age}:${i}|age:${age}`, age, task: tasks[i % tasks.length], transfer: opts.transfer }, { persist: false }),
  );
}

function retain(g: GameLike, n: number) {
  const ids = AGES.flatMap((a) => a.cards.map((c) => c.id)).slice(0, n);
  const now = Date.now();
  for (const id of ids) g.save.srs[id] = { s: 5, d: 5, due: now + 5 * 86400000, last: now, reps: 3, lapses: 0 };
}

function calibrate(g: GameLike, n: number) {
  for (let i = 0; i < n; i++) record(g, { discipline: 'chronology', level: 'recognition', ok: i % 10 < 8, context: `cal${i}`, confidence: 0.8 }, { persist: false });
}

const FOUR = [1, 2, 3, 4];

describe('tiers', () => {
  it('a new player is not yet placed, and works toward Foundational', () => {
    const g = fakeGame();
    expect(tierOf(g)).toBeNull();
    expect(nextTier(g)).toBe('foundational');
    expect(hasTier(g, 'foundational')).toBe(false);
  });

  it('every tier has explicit requirements spread across disciplines and levels', () => {
    for (const t of TIERS) {
      const reqs = requirementsFor(t);
      expect(reqs.length).toBeGreaterThanOrEqual(4);
      for (const r of reqs) expect(describeRequirement(r).length).toBeGreaterThan(20);
    }
    const grad = requirementsFor('graduate-preparation');
    expect(grad).toContainEqual(expect.objectContaining({ kind: 'evidence', discipline: 'source-criticism', level: 'evaluation', ages: 3 }));
    expect(grad).toContainEqual(expect.objectContaining({ kind: 'evidence', discipline: 'historiography', level: 'evaluation', ages: 3 }));
    expect(grad.some((r) => r.kind === 'calibration')).toBe(true);
    expect(describeRequirement(grad[0])).toContain('3 different Ages');
  });

  it('reaches Foundational on demonstrated work', () => {
    const g = fakeGame();
    show(g, 'chronology', 'recall', [1, 2]);
    show(g, 'source-criticism', 'recall', [1, 2]);
    show(g, 'historiography', 'recall', [1]);
    expect(tierOf(g)).toBeNull(); // breadth (4 disciplines) and retention still missing
    show(g, 'causal-inference', 'recall', [3]);
    retain(g, 5);
    expect(tierOf(g)).toBe('foundational');
    expect(learning(g).history.some((h) => h.kind === 'tier')).toBe(false); // recorded only through record()
    record(g, { discipline: 'chronology', level: 'recall', ok: true, context: 'one-more' }, { persist: false });
    expect(learning(g).history.some((h) => h.kind === 'tier' && /Foundational/.test(h.text))).toBe(true);
  });

  it('volume in one Age does not count as evidence across Ages', () => {
    const g = fakeGame();
    for (let i = 0; i < 30; i++) record(g, { discipline: 'source-criticism', level: 'evaluation', ok: true, context: `v3:d6-x${i}`, task: 'construct' }, { persist: false });
    const c = checkTier(g, 'graduate-preparation')[0];
    expect(c.met).toBe(false);
    expect(c.detail).toContain('1 of 3 Ages');
  });

  it('Graduate preparation needs calibrated judgement as well as evaluation in three Ages', () => {
    const g = fakeGame();
    // Foundational
    show(g, 'chronology', 'recall', FOUR);
    show(g, 'source-criticism', 'recall', FOUR);
    retain(g, 15);
    // Undergraduate
    show(g, 'source-criticism', 'application', FOUR);
    show(g, 'causal-inference', 'application', FOUR);
    show(g, 'chronology', 'application', FOUR);
    for (const d of ['archaeological-reasoning', 'political-history', 'economic-history', 'intellectual-history', 'historical-geography', 'quantitative-reasoning'] as Discipline[]) show(g, d, 'application', [5, 6]);
    expect(tierOf(g)).toBe('undergraduate');
    // Advanced undergraduate
    show(g, 'comparative-history', 'comparison', FOUR);
    show(g, 'historiography', 'evaluation', FOUR);
    show(g, 'argumentation', 'evaluation', FOUR);
    show(g, 'source-criticism', 'application', [7, 8], { transfer: true, tag: 'transfer' });
    calibrate(g, 12);
    expect(tierOf(g)).toBe('advanced-undergraduate');
    // Graduate preparation, all but calibration
    show(g, 'source-criticism', 'evaluation', FOUR);
    show(g, 'causal-inference', 'evaluation', FOUR);
    show(g, 'research-methodology', 'application', [9, 10]);
    show(g, 'historical-writing', 'evaluation', [9, 10]);
    // Overconfident: always "sure", right three times in four.
    for (let i = 0; i < 20; i++) record(g, { discipline: 'chronology', level: 'recognition', ok: i % 4 !== 0, context: `bad${i}`, confidence: 0.95 }, { persist: false });
    expect(tierOf(g)).toBe('advanced-undergraduate');
    const unmet = checkTier(g, 'graduate-preparation').filter((c) => !c.met);
    expect(unmet.map((c) => c.req.kind)).toEqual(['calibration']);
    // Recover calibration with honest, accurate certainty.
    calibrate(g, 150);
    expect(tierOf(g)).toBe('graduate-preparation');
    expect(hasTier(g, 'undergraduate')).toBe(true);
    expect(hasTier(g, 'research-preparation')).toBe(false);
  });
});
