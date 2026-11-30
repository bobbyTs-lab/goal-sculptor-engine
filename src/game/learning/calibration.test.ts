import { describe, expect, it } from 'vitest';
import { brier, calibration, calibrationMessages, isCalibrated, judgementOffset, recordJudgementPoint, summarise, summariseJudgements } from './calibration';
import { record } from './model';
import { fakeGame } from './testkit';

describe('calibration maths', () => {
  it('computes the Brier score', () => {
    expect(brier([{ p: 1, o: 1 }])).toBe(0);
    expect(brier([{ p: 0.5, o: 1 }, { p: 0.5, o: 0 }])).toBeCloseTo(0.25);
    expect(brier([{ p: 0.9, o: 0 }])).toBeCloseTo(0.81);
    expect(Number.isNaN(brier([]))).toBe(true);
  });

  it('measures bias: positive when overconfident, negative when underconfident', () => {
    const over = summarise(Array.from({ length: 10 }, (_, i) => ({ p: 0.95, o: i < 5 ? 1 : 0 })));
    expect(over.bias).toBeCloseTo(0.45);
    expect(over.overconfidentRate).toBeCloseTo(0.5);
    const under = summarise(Array.from({ length: 10 }, (_, i) => ({ p: 0.5, o: i < 9 ? 1 : 0 })));
    expect(under.bias).toBeCloseTo(-0.4);
    expect(under.underconfidentRate).toBeCloseTo(0.9);
  });

  it("satisfies Murphy's partition when each bin holds one forecast value", () => {
    const pts = [
      ...Array.from({ length: 8 }, (_, i) => ({ p: 0.25, o: i < 2 ? 1 : 0 })),
      ...Array.from({ length: 6 }, (_, i) => ({ p: 0.5, o: i < 4 ? 1 : 0 })),
      ...Array.from({ length: 9 }, (_, i) => ({ p: 0.75, o: i < 6 ? 1 : 0 })),
      ...Array.from({ length: 7 }, (_, i) => ({ p: 0.95, o: i < 7 ? 1 : 0 })),
    ];
    const s = summarise(pts);
    expect(s.bins).toHaveLength(4);
    expect(s.brier).toBeCloseTo(s.reliability - s.resolution + s.uncertainty, 10);
  });

  it('scores certainty judgements as signed steps from the defensible level', () => {
    expect(judgementOffset('established', ['plausible'])).toBe(2);
    expect(judgementOffset('uncertain', ['strong', 'plausible'])).toBe(-1);
    expect(judgementOffset('strong', ['strong', 'plausible'])).toBe(0);
    const s = summariseJudgements([{ off: 1, at: 0 }, { off: 0, at: 0 }, { off: -1, at: 0 }, { off: 2, at: 0 }]);
    expect(s.bias).toBeCloseTo(0.5);
    expect(s.meanAbs).toBeCloseTo(1);
    expect([s.exact, s.over, s.under]).toEqual([1, 2, 1]);
  });

  it('judges calibration against a standard, needing enough items', () => {
    const g = fakeGame();
    for (let i = 0; i < 10; i++) record(g, { discipline: 'chronology', level: 'recall', ok: i < 8, context: `c${i}`, confidence: 0.8 }, { persist: false });
    const c = calibration(g);
    expect(isCalibrated(c, { minItems: 10, maxBrier: 0.2, maxBias: 0.1 })).toBe(true);
    expect(isCalibrated(c, { minItems: 25, maxBrier: 0.2 })).toBe(false);
    for (let i = 0; i < 6; i++) recordJudgementPoint(g, 'established', ['uncertain']);
    expect(isCalibrated(calibration(g), { minItems: 10, maxBrier: 0.2, maxJudgementOff: 0.75 })).toBe(false);
  });
});

describe('what the player is told', () => {
  it('says nothing about a pattern it has too little evidence for', () => {
    const g = fakeGame();
    expect(calibrationMessages(calibration(g))[0]).toMatch(/no penalty/);
    record(g, { discipline: 'chronology', level: 'recall', ok: true, context: 'a', confidence: 0.95 }, { persist: false });
    const m = calibrationMessages(calibration(g));
    expect(m).toHaveLength(1);
    expect(m[0]).toMatch(/A few more answers/);
  });

  it('is specific and kind about overconfidence', () => {
    const g = fakeGame();
    for (let i = 0; i < 10; i++) record(g, { discipline: 'historiography', level: 'evaluation', ok: i < 5, context: `c${i}`, confidence: 0.95 }, { persist: false });
    const m = calibrationMessages(calibration(g));
    expect(m[0]).toContain('right 5 of 10 times');
    expect(m[0]).toMatch(/Your knowledge is real/);
    expect(m.join(' ')).toMatch(/historiography/);
  });

  it('is specific and kind about underconfidence', () => {
    const g = fakeGame();
    for (let i = 0; i < 8; i++) record(g, { discipline: 'chronology', level: 'recall', ok: i < 7, context: `c${i}`, confidence: 0.5 }, { persist: false });
    expect(calibrationMessages(calibration(g))[0]).toMatch(/of the 8 answers you marked unsure or guessed, 7 were right/);
  });
});
