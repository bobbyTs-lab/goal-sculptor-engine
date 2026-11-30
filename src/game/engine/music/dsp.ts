/**
 * CHRONICLE audio: offline DSP that synthesises sample buffers in plain JS
 * (Karplus–Strong plucks, modal bells and drums, an additive piano,
 * footsteps, noise, reverb impulses). No recordings: every buffer is
 * computed at runtime and cached by the caller. Pure and deterministic
 * given the Rng, so it can be unit-tested without WebAudio.
 */
import type { Rng } from '../rng';

const TAU = Math.PI * 2;

/** RBJ biquad for offline filtering. */
export class Biquad {
  private b0 = 1;
  private b1 = 0;
  private b2 = 0;
  private a1 = 0;
  private a2 = 0;
  private x1 = 0;
  private x2 = 0;
  private y1 = 0;
  private y2 = 0;
  constructor(type: 'lowpass' | 'highpass' | 'bandpass', f: number, q: number, sr: number) {
    this.set(type, f, q, sr);
  }
  set(type: 'lowpass' | 'highpass' | 'bandpass', f: number, q: number, sr: number) {
    const w = (TAU * Math.min(f, sr * 0.45)) / sr;
    const cw = Math.cos(w);
    const al = Math.sin(w) / (2 * Math.max(0.05, q));
    const a0 = 1 + al;
    let b0: number, b1: number, b2: number;
    if (type === 'lowpass') {
      b0 = (1 - cw) / 2;
      b1 = 1 - cw;
      b2 = (1 - cw) / 2;
    } else if (type === 'highpass') {
      b0 = (1 + cw) / 2;
      b1 = -(1 + cw);
      b2 = (1 + cw) / 2;
    } else {
      b0 = al;
      b1 = 0;
      b2 = -al;
    }
    this.b0 = b0 / a0;
    this.b1 = b1 / a0;
    this.b2 = b2 / a0;
    this.a1 = (-2 * cw) / a0;
    this.a2 = (1 - al) / a0;
  }
  run(x: number) {
    const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
    this.x2 = this.x1;
    this.x1 = x;
    this.y2 = this.y1;
    this.y1 = y;
    return y;
  }
}

export function normalise(d: Float32Array, peak = 0.9): Float32Array {
  let m = 0;
  for (let i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i]));
  if (m > 0) {
    const k = peak / m;
    for (let i = 0; i < d.length; i++) d[i] *= k;
  }
  return d;
}

/** Short fades at both ends so buffers never click. */
export function fadeEdges(d: Float32Array, sr: number, inMs = 0.5, outMs = 30) {
  const a = Math.min(d.length, Math.floor((sr * inMs) / 1000));
  const b = Math.min(d.length, Math.floor((sr * outMs) / 1000));
  for (let i = 0; i < a; i++) d[i] *= i / a;
  for (let i = 0; i < b; i++) d[d.length - 1 - i] *= i / b;
  return d;
}

export function noise(n: number, color: 'white' | 'pink' | 'brown', R: Rng): Float32Array {
  const d = new Float32Array(n);
  let b0 = 0,
    b1 = 0,
    b2 = 0,
    last = 0;
  for (let i = 0; i < n; i++) {
    const w = R.next() * 2 - 1;
    if (color === 'white') d[i] = w;
    else if (color === 'pink') {
      // Paul Kellet's economical pink filter
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.963 * b1 + w * 0.2965164;
      b2 = 0.57 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.25;
    } else {
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.5;
    }
  }
  return normalise(d, 0.8);
}

/** A smooth random envelope (0–1) at `rate` Hz, used to modulate gains (syllables, gusts, bubbles). */
export function smoothRandom(seconds: number, sr: number, rate: number, R: Rng, pauses = 0.2): Float32Array {
  const n = Math.max(1, Math.floor(seconds * sr));
  const pts = Math.ceil(seconds * rate) + 3;
  const v = Array.from({ length: pts }, () => (R.chance(pauses) ? 0 : 0.25 + 0.75 * R.next()));
  // make it loop seamlessly
  v[pts - 1] = v[0];
  v[pts - 2] = v[pts - 3] * 0.5 + v[0] * 0.5;
  const d = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i / n) * (pts - 1);
    const k = Math.floor(x);
    const f = x - k;
    const a = v[k];
    const b = v[Math.min(pts - 1, k + 1)];
    const t = f * f * (3 - 2 * f);
    d[i] = a + (b - a) * t;
  }
  return d;
}

/* ------------------------------- plucked ------------------------------- */

export interface PluckOpts {
  dur: number;
  /** Seconds to fall 60 dB. */
  decay: number;
  /** 0 = dark and soft, 1 = bright and twangy. */
  bright: number;
  /** Plucking position (0–0.5 of the string). */
  pick: number;
  /** Extra body resonance, Hz (0 = none). */
  body?: number;
  /** Mix of a buzzing nonlinearity (sitar-like jawari), 0–1. */
  buzz?: number;
}

/** Karplus–Strong plucked string. Returns the buffer and its true pitch. */
export function ksPluck(sr: number, f: number, o: PluckOpts, R: Rng): { data: Float32Array; freq: number } {
  const s = 0.5 - 0.42 * o.bright; // damping filter weight (0.5 = darkest)
  const N = Math.max(2, Math.floor(sr / f - s));
  const freq = sr / (N + s);
  const len = Math.floor(sr * o.dur);
  const out = new Float32Array(len);
  const buf = new Float32Array(N);
  let lp = 0;
  const a = 0.15 + 0.8 * o.bright;
  for (let i = 0; i < N; i++) {
    lp += a * (R.next() * 2 - 1 - lp);
    buf[i] = lp;
  }
  // plucking position: comb out the harmonics with a node there
  const P = Math.max(1, Math.round(N * o.pick));
  const tmp = Float32Array.from(buf);
  let mean = 0;
  for (let i = 0; i < N; i++) {
    buf[i] = tmp[i] - 0.9 * tmp[(i - P + N) % N];
    mean += buf[i];
  }
  mean /= N;
  for (let i = 0; i < N; i++) buf[i] -= mean;
  const g = Math.pow(10, -3 / (freq * o.decay));
  let idx = 0;
  const body = o.body ? new Biquad('bandpass', o.body, 1.2, sr) : null;
  const buzz = o.buzz ?? 0;
  for (let n = 0; n < len; n++) {
    const cur = buf[idx];
    const nxt = buf[(idx + 1) % N];
    let v = g * ((1 - s) * cur + s * nxt);
    if (buzz) v = v * (1 - buzz) + buzz * Math.tanh(v * 3) * 0.6;
    buf[idx] = v;
    idx = (idx + 1) % N;
    out[n] = body ? cur + 0.5 * body.run(cur) : cur;
  }
  fadeEdges(out, sr, 0.2, 40);
  return { data: normalise(out, 0.85), freq };
}

/* -------------------------------- modal -------------------------------- */

export interface Partial {
  /** Frequency ratio to the fundamental. */
  r: number;
  /** Amplitude. */
  a: number;
  /** Seconds to fall 60 dB. */
  d: number;
  /** Beating detune in Hz (adds a second, slightly detuned mode). */
  beat?: number;
}

/** Sum of exponentially decaying sinusoids (bells, bars, stones, gongs). */
export function modal(sr: number, f: number, partials: Partial[], dur: number, R: Rng, o: { click?: number; clickHz?: number; bend?: number } = {}): Float32Array {
  const len = Math.floor(sr * dur);
  const out = new Float32Array(len);
  for (const p of partials) {
    const freqs = p.beat ? [f * p.r - p.beat / 2, f * p.r + p.beat / 2] : [f * p.r];
    for (const fr of freqs) {
      if (fr >= sr * 0.45) continue;
      const amp = p.a / freqs.length;
      const r = Math.pow(10, -3 / (p.d * sr));
      if (o.bend) {
        // pitch settles from slightly sharp (as struck gongs and drums do)
        let ph = R.next() * 0.2;
        let env = amp;
        for (let n = 0; n < len; n++) {
          const bend = 1 + o.bend * Math.exp(-n / (sr * 0.06));
          ph += (TAU * fr * bend) / sr;
          out[n] += env * Math.sin(ph);
          env *= r;
          if (env < 1e-5) break;
        }
        continue;
      }
      const w = (TAU * fr) / sr;
      const c = 2 * r * Math.cos(w);
      const r2 = r * r;
      let y1 = 0;
      let y2 = 0;
      // impulse into a damped resonator: y[n] = c*y[n-1] - r^2*y[n-2]
      let y = amp * Math.sin(w);
      for (let n = 0; n < len; n++) {
        out[n] += y;
        y2 = y1;
        y1 = y;
        y = c * y1 - r2 * y2;
        if (n > 64 && Math.abs(y1) < 1e-6 && Math.abs(y2) < 1e-6) break;
      }
    }
  }
  if (o.click) {
    const bp = new Biquad('bandpass', o.clickHz ?? 3000, 0.8, sr);
    const n = Math.floor(sr * 0.012);
    for (let i = 0; i < n && i < len; i++) out[i] += o.click * bp.run(R.next() * 2 - 1) * (1 - i / n);
  }
  fadeEdges(out, sr, 0.2, 30);
  return normalise(out, 0.85);
}

/** Additive piano with inharmonic partials, two-stage decay and a hammer thump. */
export function piano(sr: number, midi: number, dur: number, R: Rng): Float32Array {
  const f = 440 * Math.pow(2, (midi - 69) / 12);
  const B = 0.00012 * Math.pow(2, (midi - 48) / 20);
  const t60 = Math.max(1.2, 9 * Math.pow(2, -(midi - 48) / 16));
  const parts: Partial[] = [];
  for (let n = 1; n <= 16; n++) {
    const r = n * Math.sqrt(1 + B * n * n);
    if (f * r > sr * 0.42) break;
    const a = Math.exp(-(n - 1) * 0.32) / Math.sqrt(n);
    const d = t60 / (1 + 0.55 * (n - 1));
    parts.push({ r, a: a * 0.7, d, beat: 0.25 + 0.1 * n });
    parts.push({ r, a: a * 0.35, d: d * 0.18 });
  }
  const out = modal(sr, f, parts, dur, R);
  const lp = new Biquad('lowpass', Math.min(4000, f * 6), 0.7, sr);
  const n = Math.floor(sr * 0.01);
  for (let i = 0; i < n; i++) out[i] += 0.12 * lp.run(R.next() * 2 - 1) * (1 - i / n);
  return normalise(out, 0.85);
}

/* -------------------------------- drums -------------------------------- */

const MEMBRANE = [1, 1.594, 2.136, 2.296, 2.653, 2.918, 3.156, 3.501];

export interface DrumOpts {
  f: number;
  dur: number;
  /** Mode amplitudes for MEMBRANE ratios (centre strike = strong fundamental). */
  amps: number[];
  decay: number;
  /** Slap / skin noise amount and band. */
  noise: number;
  noiseHz: number;
  noiseDecay: number;
  bend: number;
}

export function membrane(sr: number, o: DrumOpts, R: Rng): Float32Array {
  const parts: Partial[] = o.amps.map((a, i) => ({ r: MEMBRANE[i] ?? 1 + i * 0.5, a, d: o.decay / (1 + i * 0.35) }));
  const out = modal(sr, o.f, parts, o.dur, R, { bend: o.bend });
  if (o.noise) {
    const bp = new Biquad('bandpass', o.noiseHz, 0.9, sr);
    const nd = Math.floor(sr * o.noiseDecay * 3);
    for (let i = 0; i < nd && i < out.length; i++) out[i] += o.noise * bp.run(R.next() * 2 - 1) * Math.exp(-i / (sr * o.noiseDecay));
  }
  fadeEdges(out, sr, 0.2, 20);
  return normalise(out, 0.85);
}

/** Noise bursts through a band: shakers, rattles, jingles, brushes. */
export function grains(sr: number, dur: number, count: number, spread: number, hz: number, q: number, grainMs: number, R: Rng, metallic = 0): Float32Array {
  const len = Math.floor(sr * dur);
  const out = new Float32Array(len);
  const bp = new Biquad('bandpass', hz, q, sr);
  const g = Math.floor((sr * grainMs) / 1000);
  for (let k = 0; k < count; k++) {
    const at = Math.floor(R.next() * spread * sr * (k / count) + (k / count) * spread * sr * 0.3);
    const amp = 0.4 + 0.6 * R.next();
    for (let i = 0; i < g && at + i < len; i++) out[at + i] += amp * (R.next() * 2 - 1) * Math.exp(-i / (g * 0.3));
  }
  for (let i = 0; i < len; i++) out[i] = bp.run(out[i]);
  if (metallic) {
    // jingles: add short inharmonic rings at each grain
    const ring = modal(sr, hz * 0.8, [
      { r: 1, a: 1, d: 0.2 },
      { r: 1.41, a: 0.6, d: 0.15 },
      { r: 2.13, a: 0.4, d: 0.1 },
    ], 0.3, R);
    for (let k = 0; k < count; k += 2) {
      const at = Math.floor((k / count) * spread * sr);
      for (let i = 0; i < ring.length && at + i < len; i++) out[at + i] += metallic * ring[i] * 0.3;
    }
  }
  fadeEdges(out, sr, 0.2, 20);
  return normalise(out, 0.8);
}

/* ------------------------------- footsteps ------------------------------ */

export type Surface = 'stone' | 'cobble' | 'paving' | 'marble' | 'tile' | 'wood' | 'boards' | 'sand' | 'earth' | 'grass' | 'gravel' | 'snow' | 'rock' | 'water' | 'carpet' | 'metal' | 'reed';

interface StepSpec {
  heelHz: number;
  heelQ: number;
  heelMs: number;
  thumpHz: number;
  thump: number;
  crunch: number;
  crunchHz: number;
  crunchMs: number;
  ring?: Partial[];
  ringHz?: number;
  splash?: number;
  bright: number;
}

const STEPS: Record<Surface, StepSpec> = {
  stone: { heelHz: 2400, heelQ: 0.9, heelMs: 18, thumpHz: 110, thump: 0.4, crunch: 0.05, crunchHz: 3500, crunchMs: 40, bright: 0.7 },
  cobble: { heelHz: 1900, heelQ: 0.8, heelMs: 22, thumpHz: 120, thump: 0.45, crunch: 0.18, crunchHz: 2800, crunchMs: 60, bright: 0.6 },
  paving: { heelHz: 2200, heelQ: 1, heelMs: 18, thumpHz: 100, thump: 0.4, crunch: 0.08, crunchHz: 3000, crunchMs: 40, bright: 0.65 },
  marble: { heelHz: 3200, heelQ: 1.2, heelMs: 14, thumpHz: 140, thump: 0.3, crunch: 0, crunchHz: 3000, crunchMs: 20, bright: 0.9 },
  tile: { heelHz: 2800, heelQ: 1.1, heelMs: 15, thumpHz: 160, thump: 0.3, crunch: 0.03, crunchHz: 4000, crunchMs: 20, bright: 0.8 },
  wood: { heelHz: 900, heelQ: 1.4, heelMs: 25, thumpHz: 150, thump: 0.8, crunch: 0.03, crunchHz: 2000, crunchMs: 30, bright: 0.45 },
  boards: { heelHz: 700, heelQ: 1.6, heelMs: 30, thumpHz: 120, thump: 1, crunch: 0.05, crunchHz: 1800, crunchMs: 40, ring: [{ r: 1, a: 1, d: 0.18 }, { r: 2.3, a: 0.4, d: 0.1 }], ringHz: 180, bright: 0.4 },
  sand: { heelHz: 1500, heelQ: 0.5, heelMs: 40, thumpHz: 80, thump: 0.15, crunch: 0.7, crunchHz: 2500, crunchMs: 140, bright: 0.3 },
  earth: { heelHz: 600, heelQ: 0.7, heelMs: 30, thumpHz: 85, thump: 0.6, crunch: 0.2, crunchHz: 1500, crunchMs: 70, bright: 0.3 },
  grass: { heelHz: 3000, heelQ: 0.5, heelMs: 40, thumpHz: 80, thump: 0.25, crunch: 0.55, crunchHz: 4500, crunchMs: 150, bright: 0.4 },
  gravel: { heelHz: 2000, heelQ: 0.6, heelMs: 30, thumpHz: 90, thump: 0.3, crunch: 1, crunchHz: 3200, crunchMs: 160, bright: 0.6 },
  snow: { heelHz: 1200, heelQ: 0.6, heelMs: 40, thumpHz: 70, thump: 0.25, crunch: 0.9, crunchHz: 1800, crunchMs: 180, bright: 0.25 },
  rock: { heelHz: 1800, heelQ: 0.8, heelMs: 20, thumpHz: 95, thump: 0.5, crunch: 0.25, crunchHz: 3000, crunchMs: 60, bright: 0.55 },
  water: { heelHz: 900, heelQ: 0.5, heelMs: 40, thumpHz: 70, thump: 0.2, crunch: 0.2, crunchHz: 1600, crunchMs: 120, splash: 1, bright: 0.5 },
  carpet: { heelHz: 400, heelQ: 0.6, heelMs: 30, thumpHz: 80, thump: 0.5, crunch: 0.08, crunchHz: 1200, crunchMs: 60, bright: 0.1 },
  metal: { heelHz: 2600, heelQ: 1, heelMs: 15, thumpHz: 200, thump: 0.3, crunch: 0, crunchHz: 3000, crunchMs: 20, ring: [{ r: 1, a: 1, d: 0.35 }, { r: 2.76, a: 0.5, d: 0.25 }, { r: 5.4, a: 0.25, d: 0.15 }], ringHz: 620, bright: 0.8 },
  reed: { heelHz: 1600, heelQ: 0.6, heelMs: 35, thumpHz: 140, thump: 0.5, crunch: 0.5, crunchHz: 2400, crunchMs: 100, bright: 0.4 },
};

export const SURFACES = Object.keys(STEPS) as Surface[];

/** One footstep (heel then toe) on a surface. */
export function footstep(sr: number, surface: Surface, R: Rng): Float32Array {
  const s = STEPS[surface];
  const dur = 0.42;
  const len = Math.floor(sr * dur);
  const out = new Float32Array(len);
  const strike = (at: number, amp: number, hz: number) => {
    const bp = new Biquad('bandpass', hz * (0.85 + 0.3 * R.next()), s.heelQ, sr);
    const n = Math.floor((sr * s.heelMs) / 1000);
    for (let i = 0; i < n * 4 && at + i < len; i++) out[at + i] += amp * bp.run(R.next() * 2 - 1) * Math.exp(-i / n);
    // body thump
    const w = (TAU * s.thumpHz * (0.9 + 0.2 * R.next())) / sr;
    for (let i = 0; i < sr * 0.08 && at + i < len; i++) out[at + i] += amp * s.thump * Math.sin(w * i) * Math.exp(-i / (sr * 0.018));
  };
  const toeAt = Math.floor(sr * (0.05 + 0.03 * R.next()));
  strike(0, 1, s.heelHz);
  strike(toeAt, 0.55, s.heelHz * 1.2);
  if (s.crunch) {
    const bp = new Biquad('bandpass', s.crunchHz, 1.2, sr);
    const n = Math.floor((sr * s.crunchMs) / 1000);
    const grainsN = Math.floor(12 + 30 * s.crunch);
    for (let k = 0; k < grainsN; k++) {
      const at = Math.floor(R.next() * n);
      const a = s.crunch * (0.2 + 0.5 * R.next()) * (1 - at / n);
      const g = Math.floor(sr * 0.002);
      for (let i = 0; i < g && at + i < len; i++) out[at + i] += a * (R.next() * 2 - 1) * (1 - i / g);
    }
    for (let i = 0; i < len; i++) out[i] = out[i] * 0.6 + bp.run(out[i]) * 0.8;
  }
  if (s.ring && s.ringHz) {
    const ring = modal(sr, s.ringHz * (0.9 + 0.2 * R.next()), s.ring, 0.4, R);
    for (let i = 0; i < ring.length && i < len; i++) out[i] += ring[i] * 0.25;
  }
  if (s.splash) {
    const bp = new Biquad('bandpass', 1200, 0.7, sr);
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      bp.set('bandpass', 700 + 2500 * Math.min(1, t * 8), 0.8, sr);
      out[i] += s.splash * 0.5 * bp.run(R.next() * 2 - 1) * Math.exp(-t / 0.09);
    }
    // a few bubbles
    for (let k = 0; k < 3; k++) {
      const at = Math.floor(sr * (0.05 + 0.15 * R.next()));
      const f0 = 600 + 900 * R.next();
      for (let i = 0; i < sr * 0.03 && at + i < len; i++) {
        const t = i / sr;
        out[at + i] += 0.15 * Math.sin(TAU * f0 * (1 + 4 * t) * t) * Math.exp(-t / 0.01);
      }
    }
  }
  // darker surfaces lose their top end
  if (s.bright < 0.6) {
    const lp = new Biquad('lowpass', 1500 + 6000 * s.bright, 0.7, sr);
    for (let i = 0; i < len; i++) out[i] = lp.run(out[i]);
  }
  fadeEdges(out, sr, 0.1, 30);
  return normalise(out, 0.8);
}

/* -------------------------------- reverb -------------------------------- */

export interface SpaceOpts {
  /** Seconds to fall 60 dB. */
  t60: number;
  predelay: number;
  /** Tail low-pass at the end of the decay, Hz. */
  damp: number;
  /** Number of discrete early reflections. */
  early: number;
  /** Spread of early reflections, seconds. */
  earlySpan: number;
  /** Periodic flutter echo period (cave walls), seconds; 0 = none. */
  flutter?: number;
  /** Decorrelation between channels, 0–1. */
  width?: number;
}

/** A stereo impulse response: early reflections plus a damped noise tail. */
export function impulse(sr: number, o: SpaceOpts, R: Rng): [Float32Array, Float32Array] {
  const len = Math.floor(sr * Math.min(6, o.predelay + o.t60 * 1.1 + 0.05));
  const L = new Float32Array(len);
  const Rr = new Float32Array(len);
  const pre = Math.floor(sr * o.predelay);
  const width = o.width ?? 0.8;
  for (const ch of [L, Rr]) {
    let lp = 0;
    const shared = ch === L ? 0 : 1;
    for (let i = pre; i < len; i++) {
      const t = (i - pre) / sr;
      const env = Math.exp((-6.9 * t) / o.t60);
      const cutoff = o.damp + (16000 - o.damp) * Math.exp((-3 * t) / o.t60);
      const a = 1 - Math.exp((-TAU * cutoff) / sr);
      const n = R.next() * 2 - 1;
      lp += a * (n - lp);
      ch[i] = lp * env * (shared ? width + (1 - width) * 0.5 : 1);
    }
  }
  for (let k = 0; k < o.early; k++) {
    const at = pre + Math.floor(sr * (0.002 + o.earlySpan * Math.pow(R.next(), 1.4)));
    const amp = 0.9 * (1 - k / (o.early + 1)) * (R.chance(0.5) ? 1 : -1);
    if (at < len) (k % 2 ? L : Rr)[at] += amp;
    if (at + 7 < len) (k % 2 ? Rr : L)[at + 7] += amp * 0.6;
  }
  if (o.flutter) {
    const p = Math.floor(sr * o.flutter);
    for (let k = 1, at = pre + p; at < len && k < 40; k++, at += p) {
      const amp = 0.6 * Math.exp((-6.9 * (at - pre)) / sr / (o.t60 * 0.5));
      L[at] += amp;
      if (at + 3 < len) Rr[at + 3] += amp * 0.9;
    }
  }
  // normalise energy so different spaces sit at comparable loudness
  let e = 0;
  for (let i = 0; i < len; i++) e += L[i] * L[i] + Rr[i] * Rr[i];
  const k = 1 / Math.sqrt(Math.max(1e-9, e / 2));
  for (let i = 0; i < len; i++) {
    L[i] *= k;
    Rr[i] *= k;
  }
  return [L, Rr];
}

/* ---------------------------- analogue pluck ---------------------------- */

const polyBlep = (t: number, dt: number) => {
  if (t < dt) {
    const x = t / dt;
    return x + x - x * x - 1;
  }
  if (t > 1 - dt) {
    const x = (t - 1) / dt;
    return x * x + x + x + 1;
  }
  return 0;
};

/** Two detuned band-limited saws through a resonant low-pass that snaps shut: an analogue-synth pluck. */
export function analogPluck(sr: number, f: number, dur: number, R: Rng): Float32Array {
  const len = Math.floor(sr * dur);
  const out = new Float32Array(len);
  const lp = new Biquad('lowpass', 4000, 2.2, sr);
  const dts = [(f * Math.pow(2, -6 / 1200)) / sr, (f * Math.pow(2, 6 / 1200)) / sr];
  const ph = [R.next(), R.next()];
  for (let n = 0; n < len; n++) {
    const t = n / sr;
    if (n % 32 === 0) lp.set('lowpass', Math.min(sr * 0.45, f * 1.2 + 5200 * Math.exp(-t / 0.11)), 2.2, sr);
    let v = 0;
    for (let k = 0; k < 2; k++) {
      ph[k] += dts[k];
      if (ph[k] >= 1) ph[k] -= 1;
      v += 2 * ph[k] - 1 - polyBlep(ph[k], dts[k]);
    }
    out[n] = lp.run(v * 0.5) * Math.exp(-t / 0.45);
  }
  fadeEdges(out, sr, 0.3, 40);
  return normalise(out, 0.85);
}
