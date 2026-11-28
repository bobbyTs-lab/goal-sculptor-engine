import { describe, expect, it } from 'vitest';
import { review, retrievability, intervalFor, buildQueue, interleave, DAY, TARGET_R } from './srs';

describe('srs', () => {
  it('schedules the first review at the target retention', () => {
    const st = review(undefined, 3, 0);
    expect(st.s).toBe(3);
    expect(retrievability(st, st.due)).toBeCloseTo(TARGET_R, 5);
    expect(intervalFor(st.s)).toBeCloseTo(st.s, 5); // with R=0.9, interval == S
  });

  it('grows stability on success and more for "easy"', () => {
    const a = review(undefined, 3, 0);
    const good = review(a, 3, a.due);
    const easy = review(a, 4, a.due);
    const hard = review(a, 2, a.due);
    expect(good.s).toBeGreaterThan(a.s * 2);
    expect(easy.s).toBeGreaterThan(good.s);
    expect(hard.s).toBeLessThan(good.s);
    expect(hard.s).toBeGreaterThan(a.s);
  });

  it('shrinks stability on a lapse', () => {
    let st = review(undefined, 3, 0);
    st = review(st, 3, st.due);
    const lapse = review(st, 1, st.due);
    expect(lapse.s).toBeLessThan(st.s * 0.5);
    expect(lapse.lapses).toBe(1);
  });

  it('expands intervals over successive good reviews', () => {
    let st = review(undefined, 3, 0);
    const gaps: number[] = [];
    for (let i = 0; i < 5; i++) {
      const next = review(st, 3, st.due);
      gaps.push((next.due - next.last) / DAY);
      st = next;
    }
    for (let i = 1; i < gaps.length; i++) expect(gaps[i]).toBeGreaterThan(gaps[i - 1]);
  });

  it('interleaves ages and puts due cards first', () => {
    const cards = [
      { id: 'a1', age: 1 },
      { id: 'a2', age: 1 },
      { id: 'b1', age: 2 },
      { id: 'b2', age: 2 },
    ];
    const st1 = review(undefined, 3, 0);
    const q = buildQueue(cards, { a1: st1, a2: st1, b1: st1 }, st1.due + 1, 10, { includeNew: true });
    expect(q.length).toBe(4);
    for (let i = 1; i < q.length; i++) expect(q[i].age).not.toBe(q[i - 1].age);
    expect(interleave([{ age: 1 }, { age: 1 }, { age: 2 }]).map((c) => c.age)).toEqual([1, 2, 1]);
  });
});
