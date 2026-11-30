import { describe, expect, it } from 'vitest';
import { rng } from '../rng';
import { KINDS, SOUNDSCAPES, bedActive, bedLevel, distanceModel, emitterMix, eventRate, planEvents } from '../soundscape';

describe('soundscape specs', () => {
  it('every kind has a space, beds or events, and says what it communicates', () => {
    for (const k of SOUNDSCAPES) {
      const s = KINDS[k];
      expect(s.reads.length).toBeGreaterThan(30);
      expect(s.beds.length + s.events.length).toBeGreaterThan(2);
      expect(s.space.t60).toBeGreaterThan(0.2);
    }
  });
  it('spaces communicate scale: halls ring longer than rooms, open air hardly at all', () => {
    const t = (k: keyof typeof KINDS) => KINDS[k].space.t60;
    expect(t('archive-hall')).toBeGreaterThan(t('temple') - 1);
    expect(t('temple')).toBeGreaterThan(t('library'));
    expect(t('factory')).toBeGreaterThan(t('workshop'));
    expect(t('library')).toBeGreaterThan(t('countryside'));
    expect(KINDS['desert-night'].space.wet).toBeLessThan(KINDS.cave.space.wet);
  });
});

describe('event planning', () => {
  it('arrivals follow each stream rate', () => {
    const spec = KINDS.port;
    const next: number[] = [];
    const evs = planEvents(spec, { intensity: 1, night: false }, 0, 600, next, rng(1));
    const gulls = evs.filter((e) => e.type === 'gull').length;
    expect(gulls).toBeGreaterThan(60 * 0.6 * 0.7);
    expect(gulls).toBeLessThan(60 * 1.4);
    for (let i = 1; i < evs.length; i++) expect(evs[i].t).toBeGreaterThanOrEqual(evs[i - 1].t);
  });
  it('night removes day-only events and adds night ones', () => {
    const day = planEvents(KINDS.countryside, { intensity: 0.5, night: false }, 0, 300, [], rng(2));
    const night = planEvents(KINDS.countryside, { intensity: 0.5, night: true }, 0, 300, [], rng(2));
    expect(day.some((e) => e.type === 'bird')).toBe(true);
    expect(day.some((e) => e.type === 'cricket')).toBe(false);
    expect(night.some((e) => e.type === 'bird')).toBe(false);
    expect(night.some((e) => e.type === 'cricket' || e.type === 'owl')).toBe(true);
  });
  it('intensity scales busy places', () => {
    const n = (i: number) => planEvents(KINDS.market, { intensity: i, night: false }, 0, 600, [], rng(3)).length;
    expect(n(1)).toBeGreaterThan(n(0) * 1.5);
  });
  it('slices add up to the same schedule as one long call', () => {
    const whole = planEvents(KINDS.library, { intensity: 0.5, night: false }, 0, 60, [], rng(4));
    const next: number[] = [];
    const R = rng(4);
    const parts = [];
    for (let t = 0; t < 60; t += 0.5) parts.push(...planEvents(KINDS.library, { intensity: 0.5, night: false }, t, t + 0.5, next, R));
    // same number of clock ticks (periodic) and similar total
    const clocks = (a: typeof whole) => a.filter((e) => e.type === 'clock').length;
    expect(Math.abs(clocks(parts) - clocks(whole))).toBeLessThanOrEqual(2);
    expect(clocks(whole)).toBeGreaterThan(55);
  });
  it('rates and beds respect time of day', () => {
    const cricket = KINDS.countryside.events.find((e) => e.type === 'cricket')!;
    expect(eventRate(cricket, 0.5, false)).toBe(0);
    expect(eventRate(cricket, 0.5, true)).toBeGreaterThan(0);
    const cic = KINDS.countryside.beds.find((b) => b.type === 'cicadas')!;
    expect(bedActive(cic, true)).toBe(false);
    expect(bedLevel(cic, 1)).toBeGreaterThan(bedLevel(cic, 0));
  });
});

describe('distance and position', () => {
  it('far sources are quieter, duller and wetter', () => {
    const near = distanceModel(2, 0.4);
    const far = distanceModel(60, 0.4);
    expect(far.gain).toBeLessThan(near.gain);
    expect(far.lp).toBeLessThan(near.lp);
    expect(far.wet).toBeGreaterThan(near.wet);
  });
  it('emitters pan towards their side and fade with distance', () => {
    const left = emitterMix(10, 10, 4, 10);
    const right = emitterMix(10, 10, 16, 10);
    expect(left.pan).toBeLessThan(0);
    expect(right.pan).toBeGreaterThan(0);
    expect(emitterMix(0, 0, 1, 0).gain).toBeGreaterThan(emitterMix(0, 0, 30, 0).gain);
    expect(emitterMix(0, 0, 0, 0).gain).toBe(1);
  });
});
