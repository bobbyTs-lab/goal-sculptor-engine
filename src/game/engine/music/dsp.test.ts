import { describe, expect, it } from 'vitest';
import { rng } from '../rng';
import { analogPluck, footstep, impulse, ksPluck, modal, noise, piano, smoothRandom, SURFACES } from './dsp';

const peak = (d: Float32Array) => d.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
const rms = (d: Float32Array, a = 0, b = d.length) => {
  let s = 0;
  for (let i = a; i < b; i++) s += d[i] * d[i];
  return Math.sqrt(s / Math.max(1, b - a));
};
const finite = (d: Float32Array) => d.every((x) => Number.isFinite(x));

/** Estimate pitch by autocorrelation. */
function pitch(d: Float32Array, sr: number, lo = 60, hi = 2000) {
  const start = Math.floor(sr * 0.05);
  const n = Math.floor(sr * 0.08);
  let best = 0;
  let bestLag = 0;
  for (let lag = Math.floor(sr / hi); lag <= Math.floor(sr / lo); lag++) {
    let c = 0;
    for (let i = 0; i < n; i++) c += d[start + i] * d[start + i + lag];
    if (c > best) {
      best = c;
      bestLag = lag;
    }
  }
  return sr / bestLag;
}

describe('synthesised buffers', () => {
  const sr = 24000;
  it('Karplus–Strong plucks report their true pitch and decay', () => {
    for (const f of [110, 220, 440]) {
      const { data, freq } = ksPluck(sr, f, { dur: 1.5, decay: 1.2, bright: 0.6, pick: 0.15 }, rng(1));
      expect(finite(data)).toBe(true);
      expect(peak(data)).toBeLessThanOrEqual(0.86);
      expect(Math.abs(freq - f) / f).toBeLessThan(0.05);
      expect(Math.abs(pitch(data, sr) - freq) / freq).toBeLessThan(0.03);
      expect(rms(data, sr, sr + 2000)).toBeLessThan(rms(data, 0, 2000));
    }
  });
  it('modal bells, the piano and the analogue pluck are finite and normalised', () => {
    const bell = modal(sr, 440, [{ r: 1, a: 1, d: 1 }, { r: 2.76, a: 0.4, d: 0.5, beat: 0.5 }], 1.5, rng(2), { click: 0.3 });
    const p = piano(sr, 60, 2, rng(3));
    const a = analogPluck(sr, 220, 1, rng(4));
    for (const d of [bell, p, a]) {
      expect(finite(d)).toBe(true);
      expect(peak(d)).toBeGreaterThan(0.5);
      expect(peak(d)).toBeLessThanOrEqual(0.86);
    }
    expect(Math.abs(pitch(p, sr) - 261.6) / 261.6).toBeLessThan(0.04);
  });
  it('footsteps exist for every surface and differ between surfaces', () => {
    const energy: number[] = [];
    for (const s of SURFACES) {
      const d = footstep(sr, s, rng(5));
      expect(finite(d)).toBe(true);
      expect(peak(d)).toBeLessThanOrEqual(0.81);
      expect(rms(d)).toBeGreaterThan(0.01);
      energy.push(rms(d, Math.floor(sr * 0.1), Math.floor(sr * 0.3)));
    }
    // granular surfaces (gravel, snow) keep sounding after the heel; marble does not
    const idx = (s: string) => SURFACES.indexOf(s as never);
    expect(energy[idx('gravel')]).toBeGreaterThan(energy[idx('marble')]);
  });
  it('noise colours have the expected tilt', () => {
    const zc = (d: Float32Array) => d.reduce((n, x, i) => n + (i && Math.sign(x) !== Math.sign(d[i - 1]) ? 1 : 0), 0);
    const w = noise(24000, 'white', rng(6));
    const p = noise(24000, 'pink', rng(6));
    const b = noise(24000, 'brown', rng(6));
    expect(zc(w)).toBeGreaterThan(zc(p));
    expect(zc(p)).toBeGreaterThan(zc(b));
  });
  it('impulse responses are energy-normalised and longer for bigger spaces', () => {
    const small = impulse(sr, { t60: 0.6, predelay: 0.005, damp: 3000, early: 6, earlySpan: 0.03 }, rng(7));
    const big = impulse(sr, { t60: 4, predelay: 0.04, damp: 3000, early: 6, earlySpan: 0.12, flutter: 0.03 }, rng(7));
    expect(big[0].length).toBeGreaterThan(small[0].length * 3);
    const e = (ch: Float32Array[]) => ch.reduce((s, c) => s + c.reduce((a, x) => a + x * x, 0), 0) / 2;
    expect(e(small)).toBeCloseTo(1, 2);
    expect(e(big)).toBeCloseTo(1, 2);
  });
  it('smooth random modulators stay in 0–1', () => {
    const m = smoothRandom(4, 8000, 5, rng(8));
    expect(Math.min(...m)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...m)).toBeLessThanOrEqual(1);
  });
});
