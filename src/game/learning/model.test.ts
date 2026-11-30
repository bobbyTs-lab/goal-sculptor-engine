import { describe, expect, it } from 'vitest';
import { ageOfContext, bktStep, cell, cellStatus, evidenceWeight, emptyCell, isSecure, learning, record, SECURE } from './model';
import type { EvidenceInput, TaskType } from './types';
import { fakeGame } from './testkit';

const ev = (over: Partial<EvidenceInput>): EvidenceInput => ({ discipline: 'source-criticism', level: 'application', ok: true, context: 'v3:x', ...over });

describe('mastery model', () => {
  it('starts every cell at its prior, with no evidence', () => {
    const g = fakeGame();
    expect(cell(g, 'chronology', 'recall')).toBeUndefined();
    expect(cellStatus(undefined)).toBe('unseen');
  });

  it('volume without diversity does not reach mastery: 60 successes in one context', () => {
    const g = fakeGame();
    for (let i = 0; i < 60; i++) record(g, ev({ item: `q${i % 3}` }), { persist: false });
    const c = cell(g, 'source-criticism', 'application')!;
    expect(c.n).toBe(60);
    expect(c.p).toBeLessThan(SECURE.p); // repetition is discounted, so the estimate is bounded
    expect(isSecure(c)).toBe(false);
    expect(cellStatus(c)).not.toBe('secure');
  });

  it('many contexts but one kind of task is not enough either', () => {
    const g = fakeGame();
    for (let i = 0; i < 10; i++) record(g, ev({ context: `v3:station-${i}`, task: 'choice' }), { persist: false });
    const c = cell(g, 'source-criticism', 'application')!;
    expect(c.p).toBeGreaterThan(0.95);
    expect(isSecure(c)).toBe(false);
  });

  it('diverse success reaches mastery: four situations, two kinds of task', () => {
    const g = fakeGame();
    const tasks: TaskType[] = ['choice', 'construct', 'choice', 'construct'];
    tasks.forEach((task, i) => record(g, ev({ context: `inv:case-${i}`, task }), { persist: false }));
    const c = cell(g, 'source-criticism', 'application')!;
    expect(c.p).toBeGreaterThanOrEqual(SECURE.p);
    expect(isSecure(c)).toBe(true);
    expect(cellStatus(c)).toBe('secure');
    expect(learning(g).history.some((h) => h.kind === 'secure')).toBe(true);
  });

  it('a failure after mastery is taken seriously', () => {
    const g = fakeGame();
    ['choice', 'construct', 'choice', 'construct'].forEach((task, i) => record(g, ev({ context: `c${i}`, task: task as TaskType }), { persist: false }));
    expect(isSecure(cell(g, 'source-criticism', 'application'))).toBe(true);
    record(g, ev({ context: 'c9', ok: false, task: 'construct' }), { persist: false });
    expect(isSecure(cell(g, 'source-criticism', 'application'))).toBe(false);
  });

  it('discounts a repeated context and a repeated item', () => {
    const c = emptyCell('application');
    expect(evidenceWeight(c, 'a', 'x')).toBe(1);
    c.ctx.a = { n: 2, ok: 2, tasks: ['choice'] };
    c.items.x = 1;
    expect(evidenceWeight(c, 'a', 'x')).toBeCloseTo(0.25 * 0.25);
    expect(evidenceWeight(c, 'b', 'y', true)).toBeCloseTo(0.6);
  });

  it('a lucky multiple-choice pick moves the estimate less than a constructed success', () => {
    expect(bktStep(0.1, true, 'choice')).toBeLessThan(bktStep(0.1, true, 'construct'));
    expect(bktStep(0.5, false, 'choice')).toBeLessThan(0.5);
  });

  it('records calibration, recent evidence and first-evidence history; persists unless batching', () => {
    const g = fakeGame();
    record(g, ev({ confidence: 0.75, label: 'Age VI · A test' }));
    expect(g.persisted).toBe(1);
    record(g, ev({ context: 'other' }), { persist: false });
    expect(g.persisted).toBe(1);
    const st = learning(g);
    expect(st.cal.conf).toEqual([expect.objectContaining({ p: 0.75, o: 1, d: 'source-criticism' })]);
    expect(st.recent).toHaveLength(2);
    expect(st.history[0].text).toContain('First evidence');
  });

  it('rejects unknown disciplines and levels', () => {
    const g = fakeGame();
    expect(() => record(g, ev({ discipline: 'astrology' as never }))).toThrow();
  });

  it('reads the Age from context strings', () => {
    expect(ageOfContext('v3:d6-donation')).toBe(6);
    expect(ageOfContext('v3:d10-gate')).toBe(10);
    expect(ageOfContext('inv:pepper|age:6')).toBe(6);
    expect(ageOfContext('eval:post:age:12')).toBe(12);
    expect(ageOfContext('v3:hs3-1')).toBe(3);
    expect(ageOfContext('recollection:m-text')).toBeUndefined();
    expect(ageOfContext('v3:viva')).toBeUndefined();
  });
});
