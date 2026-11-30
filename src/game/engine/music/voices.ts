/**
 * CHRONICLE audio: the synthesised orchestra. Sustained voices are
 * oscillators with custom periodic waves; plucked, struck and percussive
 * voices play buffers synthesised once in JS (see dsp.ts) and cached under
 * a byte budget. Each note costs 2–5 nodes and frees itself when it ends.
 */
import { rng, type Rng } from '../rng';
import { mtof } from './theory';
import type { PercPiece, VoiceId } from './palettes';
import { analogPluck, grains, ksPluck, membrane, modal, normalise, noise, piano, type Partial as Mode, type PluckOpts } from './dsp';

export interface NoteEvent {
  t: number;
  dur: number;
  voice: VoiceId;
  midi: number;
  vel: number;
  piece?: PercPiece;
  glide?: number;
  shape?: 'swell';
}

interface OscSpec {
  kind: 'osc';
  wave: string;
  /** Detune spread in cents for a pair of oscillators (0 = one oscillator). */
  spread: number;
  a: number;
  d: number;
  s: number;
  r: number;
  gain: number;
  vib?: [rate: number, cents: number, delay: number];
  filter?: { type: BiquadFilterType; mult?: number; hz?: number; q: number; min?: number; max?: number; env?: [from: number, peak: number, time: number] };
  breath?: number;
  glide?: number;
  overtone?: boolean;
}

interface BufSpec {
  kind: 'buf';
  make: (sr: number, midi: number, R: Rng) => { data: Float32Array; freq: number };
  /** Cache a root every `step` semitones and repitch the rest. */
  step: number;
  gain: number;
  /** Minimum ring after the nominal duration, seconds. */
  ring: number;
  release: number;
}

type Spec = OscSpec | BufSpec;

const ks = (o: PluckOpts) => (sr: number, midi: number, R: Rng) => ksPluck(sr, mtof(midi), o, R);
const md = (partials: Mode[], dur: number, extra: { click?: number; clickHz?: number; bend?: number } = {}) => (sr: number, midi: number, R: Rng) => ({ data: modal(sr, mtof(midi), partials, dur, R, extra), freq: mtof(midi) });

const SPECS: Record<Exclude<VoiceId, 'perc'>, Spec> = {
  strings: { kind: 'osc', wave: 'bowed', spread: 9, a: 0.35, d: 0.3, s: 0.85, r: 0.9, gain: 0.16, vib: [5.2, 7, 0.3], filter: { type: 'lowpass', mult: 9, q: 0.5, min: 1200, max: 8000 } },
  cello: { kind: 'osc', wave: 'bowed', spread: 4, a: 0.1, d: 0.25, s: 0.9, r: 0.45, gain: 0.22, vib: [5, 9, 0.2], filter: { type: 'lowpass', mult: 8, q: 0.6, min: 600, max: 3500 } },
  choir: { kind: 'osc', wave: 'choir', spread: 11, a: 0.6, d: 0.4, s: 0.9, r: 1.2, gain: 0.13, vib: [4.6, 10, 0.4], filter: { type: 'bandpass', hz: 1050, q: 0.7 } },
  hum: { kind: 'osc', wave: 'hum', spread: 6, a: 0.5, d: 0.4, s: 0.9, r: 1, gain: 0.17, vib: [4.5, 6, 0.4], filter: { type: 'lowpass', mult: 3, q: 0.6, min: 400, max: 2000 } },
  synthpad: { kind: 'osc', wave: 'sawtooth', spread: 14, a: 0.8, d: 0.5, s: 0.85, r: 1.5, gain: 0.12, filter: { type: 'lowpass', q: 1.2, env: [350, 1900, 1.2] } },
  glass: { kind: 'osc', wave: 'glass', spread: 3, a: 0.25, d: 0.6, s: 0.7, r: 1.5, gain: 0.13 },
  organ: { kind: 'osc', wave: 'organ', spread: 2, a: 0.05, d: 0.1, s: 1, r: 0.2, gain: 0.1 },
  drone: { kind: 'osc', wave: 'bowed', spread: 5, a: 1.5, d: 1, s: 0.9, r: 2, gain: 0.14, vib: [0.3, 4, 0], filter: { type: 'lowpass', mult: 4, q: 0.5, min: 250, max: 1400 } },
  overtone: { kind: 'osc', wave: 'bright', spread: 0, a: 0.6, d: 0.4, s: 0.9, r: 1.2, gain: 0.16, overtone: true, filter: { type: 'bandpass', mult: 8, q: 14 } },
  flute: { kind: 'osc', wave: 'flute', spread: 0, a: 0.06, d: 0.2, s: 0.8, r: 0.25, gain: 0.2, vib: [5.2, 12, 0.25], breath: 0.25 },
  boneflute: { kind: 'osc', wave: 'boneflute', spread: 0, a: 0.05, d: 0.2, s: 0.75, r: 0.3, gain: 0.2, vib: [3.5, 6, 0.2], breath: 0.45 },
  ney: { kind: 'osc', wave: 'flute', spread: 0, a: 0.1, d: 0.2, s: 0.8, r: 0.3, gain: 0.19, vib: [5, 14, 0.3], breath: 0.55, glide: 0.12 },
  ocarina: { kind: 'osc', wave: 'ocarina', spread: 0, a: 0.04, d: 0.15, s: 0.8, r: 0.2, gain: 0.2, vib: [5.5, 8, 0.2], breath: 0.18 },
  panpipe: { kind: 'osc', wave: 'flute', spread: 0, a: 0.03, d: 0.15, s: 0.6, r: 0.15, gain: 0.2, breath: 0.6 },
  reed: { kind: 'osc', wave: 'reed', spread: 0, a: 0.05, d: 0.2, s: 0.75, r: 0.2, gain: 0.2, vib: [5.6, 10, 0.2], filter: { type: 'bandpass', hz: 1300, q: 0.8 } },
  aulos: { kind: 'osc', wave: 'reed', spread: 9, a: 0.05, d: 0.2, s: 0.8, r: 0.2, gain: 0.17, vib: [5.8, 8, 0.25], filter: { type: 'bandpass', hz: 1600, q: 0.7 } },
  bowed: { kind: 'osc', wave: 'bowed', spread: 3, a: 0.12, d: 0.25, s: 0.85, r: 0.3, gain: 0.2, vib: [4.8, 14, 0.25], glide: 0.1, breath: 0.08, filter: { type: 'lowpass', mult: 5, q: 0.7, min: 800, max: 4500 } },
  brass: { kind: 'osc', wave: 'sawtooth', spread: 0, a: 0.04, d: 0.2, s: 0.8, r: 0.2, gain: 0.14, vib: [5.5, 6, 0.3], filter: { type: 'lowpass', q: 1, env: [1.5, 6, 0.08], mult: 4 } },
  theremin: { kind: 'osc', wave: 'theremin', spread: 0, a: 0.15, d: 0.2, s: 1, r: 0.4, gain: 0.17, vib: [6.2, 25, 0.1], glide: 0.18 },
  synthlead: { kind: 'osc', wave: 'square', spread: 6, a: 0.01, d: 0.2, s: 0.7, r: 0.25, gain: 0.1, vib: [5.5, 6, 0.4], filter: { type: 'lowpass', q: 2, env: [2, 8, 0.06], mult: 3 } },
  bowedbass: { kind: 'osc', wave: 'bowed', spread: 0, a: 0.08, d: 0.3, s: 0.9, r: 0.3, gain: 0.3, filter: { type: 'lowpass', mult: 6, q: 0.6, min: 200, max: 1200 } },
  synthbass: { kind: 'osc', wave: 'sawtooth', spread: 0, a: 0.005, d: 0.25, s: 0.6, r: 0.15, gain: 0.22, filter: { type: 'lowpass', q: 3, env: [8, 8, 0.01], mult: 2 } },
  lute: { kind: 'buf', make: ks({ dur: 1.8, decay: 1.4, bright: 0.75, pick: 0.12, body: 300, buzz: 0.05 }), step: 3, gain: 0.5, ring: 0.6, release: 0.15 },
  harp: { kind: 'buf', make: ks({ dur: 3, decay: 2.8, bright: 0.45, pick: 0.25 }), step: 3, gain: 0.45, ring: 2, release: 0.4 },
  lyre: { kind: 'buf', make: ks({ dur: 2.4, decay: 2, bright: 0.55, pick: 0.2, body: 420 }), step: 3, gain: 0.45, ring: 1.4, release: 0.3 },
  zither: { kind: 'buf', make: ks({ dur: 3.5, decay: 3.5, bright: 0.4, pick: 0.1 }), step: 3, gain: 0.5, ring: 2.5, release: 0.4 },
  qanun: { kind: 'buf', make: ks({ dur: 2, decay: 1.6, bright: 0.82, pick: 0.15 }), step: 3, gain: 0.38, ring: 1, release: 0.2 },
  guitar: { kind: 'buf', make: ks({ dur: 2.5, decay: 2.2, bright: 0.5, pick: 0.18, body: 220 }), step: 3, gain: 0.45, ring: 1.2, release: 0.25 },
  harpsichord: { kind: 'buf', make: ks({ dur: 2, decay: 1.6, bright: 0.95, pick: 0.08 }), step: 3, gain: 0.28, ring: 0.8, release: 0.08 },
  pizz: { kind: 'buf', make: ks({ dur: 0.8, decay: 0.5, bright: 0.3, pick: 0.3, body: 250 }), step: 3, gain: 0.5, ring: 0.4, release: 0.1 },
  pluckbass: { kind: 'buf', make: ks({ dur: 1.8, decay: 1.5, bright: 0.3, pick: 0.2 }), step: 3, gain: 0.7, ring: 0.3, release: 0.12 },
  arp: { kind: 'buf', make: (sr, midi, R) => ({ data: analogPluck(sr, mtof(midi), 1.2, R), freq: mtof(midi) }), step: 2, gain: 0.38, ring: 0.3, release: 0.1 },
  piano: { kind: 'buf', make: (sr, midi, R) => ({ data: piano(sr, midi, 3.2, R), freq: mtof(midi) }), step: 3, gain: 0.45, ring: 1.2, release: 0.35 },
  bell: { kind: 'buf', make: md([{ r: 0.5, a: 0.25, d: 3 }, { r: 1, a: 1, d: 2.8 }, { r: 1.19, a: 0.35, d: 2 }, { r: 1.5, a: 0.25, d: 1.6 }, { r: 2, a: 0.4, d: 1.4 }, { r: 2.52, a: 0.15, d: 1 }, { r: 3, a: 0.12, d: 0.8 }], 3.5, { click: 0.2, clickHz: 3000 }), step: 4, gain: 0.32, ring: 3, release: 0.5 },
  celesta: { kind: 'buf', make: md([{ r: 1, a: 1, d: 1.4 }, { r: 4, a: 0.15, d: 0.4 }, { r: 10, a: 0.03, d: 0.15 }], 1.8, { click: 0.3, clickHz: 4000 }), step: 4, gain: 0.4, ring: 1.4, release: 0.3 },
  glock: { kind: 'buf', make: md([{ r: 1, a: 1, d: 2 }, { r: 2.76, a: 0.3, d: 0.8 }, { r: 5.4, a: 0.12, d: 0.4 }, { r: 8.93, a: 0.05, d: 0.25 }], 2.2, { click: 0.2, clickHz: 5000 }), step: 4, gain: 0.32, ring: 1.6, release: 0.3 },
  bronze: { kind: 'buf', make: md([{ r: 1, a: 1, d: 2.6, beat: 0.7 }, { r: 1.19, a: 0.25, d: 1.6 }, { r: 2, a: 0.35, d: 1.2 }, { r: 2.81, a: 0.2, d: 0.8 }, { r: 4.07, a: 0.1, d: 0.4 }], 3, { click: 0.4, clickHz: 2500 }), step: 4, gain: 0.4, ring: 2.4, release: 0.5 },
  gong: { kind: 'buf', make: md([{ r: 1, a: 1, d: 2.8, beat: 0.5 }, { r: 2, a: 0.3, d: 1.6, beat: 0.8 }, { r: 2.92, a: 0.2, d: 1 }, { r: 4.2, a: 0.08, d: 0.6 }], 3, { bend: 0.015 }), step: 4, gain: 0.45, ring: 2.4, release: 0.5 },
  lithophone: { kind: 'buf', make: md([{ r: 1, a: 1, d: 0.7 }, { r: 2.32, a: 0.5, d: 0.4 }, { r: 3.9, a: 0.3, d: 0.25 }, { r: 5.4, a: 0.2, d: 0.15 }], 1, { click: 0.5, clickHz: 3000 }), step: 4, gain: 0.5, ring: 0.7, release: 0.2 },
  marimba: { kind: 'buf', make: md([{ r: 1, a: 1, d: 0.9 }, { r: 3.93, a: 0.25, d: 0.35 }, { r: 9.2, a: 0.05, d: 0.1 }], 1.2, { click: 0.15, clickHz: 2000 }), step: 4, gain: 0.5, ring: 0.8, release: 0.2 },
  slit: { kind: 'buf', make: md([{ r: 1, a: 1, d: 0.45 }, { r: 2.4, a: 0.3, d: 0.2 }, { r: 4.1, a: 0.12, d: 0.1 }], 0.8, { click: 0.4, clickHz: 1800 }), step: 5, gain: 0.55, ring: 0.5, release: 0.15 },
  timpani: { kind: 'buf', make: md([{ r: 1, a: 1, d: 2.2 }, { r: 1.5, a: 0.5, d: 1.6 }, { r: 1.98, a: 0.3, d: 1.2 }, { r: 2.44, a: 0.15, d: 0.8 }], 2.5, { bend: 0.02, click: 0.3, clickHz: 600 }), step: 5, gain: 0.6, ring: 2, release: 0.4 },
};

/** Unpitched percussion pieces: synthesised once, three variants each. */
const PERC: Record<PercPiece, (sr: number, R: Rng) => Float32Array> = {
  doum: (sr, R) => membrane(sr, { f: 95, dur: 0.7, amps: [1, 0.15, 0.08, 0.05], decay: 0.5, noise: 0.1, noiseHz: 800, noiseDecay: 0.01, bend: 0.06 }, R),
  tek: (sr, R) => membrane(sr, { f: 320, dur: 0.3, amps: [0.2, 0.6, 0.5, 0.5, 0.4, 0.4, 0.3, 0.3], decay: 0.12, noise: 0.5, noiseHz: 3500, noiseDecay: 0.006, bend: 0.02 }, R),
  ka: (sr, R) => membrane(sr, { f: 300, dur: 0.15, amps: [0.1, 0.3, 0.3, 0.3, 0.3], decay: 0.05, noise: 0.6, noiseHz: 2500, noiseDecay: 0.004, bend: 0 }, R),
  hand: (sr, R) => membrane(sr, { f: 190, dur: 0.35, amps: [0.6, 0.5, 0.3, 0.2], decay: 0.18, noise: 0.25, noiseHz: 1800, noiseDecay: 0.006, bend: 0.04 }, R),
  handlo: (sr, R) => membrane(sr, { f: 85, dur: 0.6, amps: [1, 0.25, 0.1], decay: 0.4, noise: 0.1, noiseHz: 600, noiseDecay: 0.01, bend: 0.08 }, R),
  clap: (sr, R) => grains(sr, 0.2, 4, 0.03, 1400, 0.8, 6, R),
  stone: (sr, R) => modal(sr, 1900, [{ r: 1, a: 1, d: 0.05 }, { r: 1.7, a: 0.6, d: 0.04 }, { r: 2.6, a: 0.4, d: 0.03 }], 0.12, R, { click: 0.6, clickHz: 3000 }),
  shaker: (sr, R) => grains(sr, 0.12, 30, 0.06, 5000, 1.2, 3, R),
  rattle: (sr, R) => grains(sr, 0.18, 40, 0.1, 3500, 1, 4, R),
  jingle: (sr, R) => grains(sr, 0.3, 10, 0.06, 6000, 2, 2, R, 0.8),
  tick: (sr, R) => modal(sr, 2600, [{ r: 1, a: 1, d: 0.03 }, { r: 2.3, a: 0.5, d: 0.02 }], 0.06, R, { click: 0.5, clickHz: 5000 }),
  tock: (sr, R) => modal(sr, 1500, [{ r: 1, a: 1, d: 0.05 }, { r: 2.1, a: 0.4, d: 0.03 }], 0.08, R, { click: 0.4, clickHz: 3000 }),
  wood: (sr, R) => modal(sr, 900, [{ r: 1, a: 1, d: 0.12 }, { r: 2.6, a: 0.3, d: 0.06 }], 0.2, R, { click: 0.3, clickHz: 2500 }),
  anvil: (sr, R) => modal(sr, 850, [{ r: 1, a: 1, d: 1 }, { r: 2.76, a: 0.5, d: 0.6 }, { r: 5.4, a: 0.25, d: 0.3 }, { r: 8.9, a: 0.1, d: 0.2 }], 1.2, R, { click: 0.4, clickHz: 4000 }),
  kick: (sr, R) => membrane(sr, { f: 50, dur: 0.5, amps: [1], decay: 0.35, noise: 0.05, noiseHz: 1000, noiseDecay: 0.003, bend: 1.4 }, R),
  hat: (sr, R) => grains(sr, 0.06, 6, 0.005, 8000, 0.7, 4, R),
  snap: (sr, R) => grains(sr, 0.15, 3, 0.02, 2000, 0.9, 5, R),
  brush: (sr, R) => grains(sr, 0.35, 60, 0.25, 3000, 0.6, 3, R),
  bigdrum: (sr, R) => membrane(sr, { f: 60, dur: 1.2, amps: [1, 0.3, 0.15, 0.1], decay: 0.9, noise: 0.08, noiseHz: 400, noiseDecay: 0.01, bend: 0.05 }, R),
  clave: (sr, R) => modal(sr, 2400, [{ r: 1, a: 1, d: 0.08 }], 0.12, R, { click: 0.2, clickHz: 4000 }),
};

const PERC_GAIN: Partial<Record<PercPiece, number>> = { doum: 0.55, handlo: 0.7, bigdrum: 0.75, kick: 0.6, tek: 0.45, ka: 0.35, hand: 0.5, jingle: 0.3, shaker: 0.28, rattle: 0.3, hat: 0.2, tick: 0.3, tock: 0.3, anvil: 0.28, brush: 0.25, clave: 0.35, snap: 0.3, clap: 0.4, stone: 0.4, wood: 0.4 };

/** Harmonic amplitudes for the custom periodic waves. */
const WAVES: Record<string, number[]> = {
  bowed: Array.from({ length: 32 }, (_, i) => ((i + 1) % 2 ? 1 : 0.75) / (i + 1) * Math.exp(-(i + 1) / 18)),
  choir: [1, 0.55, 0.62, 0.35, 0.22, 0.16, 0.24, 0.12, 0.06, 0.05, 0.04, 0.03],
  hum: [1, 0.22, 0.08, 0.05, 0.02],
  glass: [1, 0.35, 0, 0.12, 0, 0, 0, 0.05],
  organ: [1, 0.5, 0.3, 0.2, 0, 0.1, 0, 0.1],
  bright: Array.from({ length: 40 }, (_, i) => 1 / Math.pow(i + 1, 0.7)),
  flute: [1, 0.3, 0.12, 0.05, 0.02],
  boneflute: [1, 0.12, 0.05, 0.02],
  ocarina: [1, 0.04, 0.1, 0.01],
  reed: [1, 0.8, 0.7, 0.6, 0.45, 0.3, 0.25, 0.18, 0.12, 0.1, 0.08, 0.06, 0.04],
  theremin: [1, 0.08, 0.04],
};

const NATIVE: Record<string, OscillatorType> = { sawtooth: 'sawtooth', square: 'square', sine: 'sine', triangle: 'triangle' };

class BufferCache {
  private map = new Map<string, { buf: AudioBuffer; freq: number; bytes: number }>();
  private bytes = 0;
  constructor(private budget: number) {}
  get(key: string) {
    const v = this.map.get(key);
    if (v) {
      this.map.delete(key);
      this.map.set(key, v);
    }
    return v;
  }
  set(key: string, buf: AudioBuffer, freq: number) {
    const bytes = buf.length * buf.numberOfChannels * 4;
    this.map.set(key, { buf, freq, bytes });
    this.bytes += bytes;
    for (const [k, v] of this.map) {
      if (this.bytes <= this.budget) break;
      if (k === key) continue;
      this.map.delete(k);
      this.bytes -= v.bytes;
    }
  }
  get size() {
    return this.map.size;
  }
  get used() {
    return this.bytes;
  }
}

export class Voices {
  readonly ctx: BaseAudioContext;
  private R: Rng;
  private waves = new Map<string, PeriodicWave>();
  private cache: BufferCache;
  private vibCurves = new Map<string, Float32Array>();
  readonly bufRate: number;
  private breath: AudioBuffer | null = null;
  active = 0;

  constructor(ctx: BaseAudioContext, seed = 7, budgetBytes = 24 * 1024 * 1024) {
    this.ctx = ctx;
    this.R = rng(seed);
    this.cache = new BufferCache(budgetBytes);
    this.bufRate = ctx.sampleRate >= 44100 ? Math.round(ctx.sampleRate / 2) : ctx.sampleRate;
  }

  private warmQueue: { voice: Exclude<VoiceId, 'perc'>; midi: number }[] = [];
  private warming = false;

  /** True for voices played from synthesised buffers. */
  static isBuffered(v: VoiceId) {
    return v !== 'perc' && SPECS[v as Exclude<VoiceId, 'perc'>]?.kind === 'buf';
  }

  /**
   * Synthesise buffers ahead of need, a few milliseconds at a time when the
   * main thread is idle, so a new palette's first bar does not stall a frame.
   */
  warm(voice: VoiceId, midis: number[]) {
    if (!Voices.isBuffered(voice)) return;
    for (const m of midis) this.warmQueue.push({ voice: voice as Exclude<VoiceId, 'perc'>, midi: m });
    if (this.warming || typeof window === 'undefined') return;
    this.warming = true;
    const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const later = (f: () => void) => (idle ? idle(f, { timeout: 500 }) : window.setTimeout(f, 30));
    const step = () => {
      const t0 = performance.now();
      while (this.warmQueue.length && performance.now() - t0 < 6) {
        const { voice: v, midi } = this.warmQueue.shift()!;
        this.buffer(v, midi);
      }
      if (this.warmQueue.length) later(step);
      else this.warming = false;
    };
    later(step);
  }

  stats() {
    return { buffers: this.cache.size, bufferBytes: this.cache.used, active: this.active };
  }

  private wave(name: string): PeriodicWave {
    let w = this.waves.get(name);
    if (!w) {
      const amps = WAVES[name] ?? [1];
      const real = new Float32Array(amps.length + 1);
      const imag = new Float32Array(amps.length + 1);
      amps.forEach((a, i) => (imag[i + 1] = a));
      w = this.ctx.createPeriodicWave(real, imag);
      this.waves.set(name, w);
    }
    return w;
  }

  private setWave(o: OscillatorNode, name: string) {
    if (NATIVE[name]) o.type = NATIVE[name];
    else o.setPeriodicWave(this.wave(name));
  }

  /** A vibrato curve in cents (cached by rate, depth and length bucket). */
  private vibCurve(rate: number, cents: number, len: number): Float32Array {
    const secs = Math.max(0.25, Math.ceil(len * 4) / 4);
    const key = `${rate}:${cents}:${secs}`;
    let c = this.vibCurves.get(key);
    if (!c) {
      const n = Math.max(8, Math.floor(secs * 48));
      c = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const t = (i / (n - 1)) * secs;
        const fadeIn = Math.min(1, t / 0.4);
        c[i] = cents * fadeIn * Math.sin(2 * Math.PI * rate * t);
      }
      this.vibCurves.set(key, c);
      if (this.vibCurves.size > 96) this.vibCurves.delete(this.vibCurves.keys().next().value as string);
    }
    return c;
  }

  private breathBuf(): AudioBuffer {
    if (!this.breath) {
      const sr = this.bufRate;
      const b = this.ctx.createBuffer(1, sr * 2, sr);
      b.copyToChannel(noise(sr * 2, 'white', this.R) as Float32Array<ArrayBuffer>, 0);
      this.breath = b;
    }
    return this.breath;
  }

  private buffer(voice: Exclude<VoiceId, 'perc'>, midi: number): { buf: AudioBuffer; freq: number } {
    const spec = SPECS[voice] as BufSpec;
    const root = Math.round(midi) - (((Math.round(midi) % spec.step) + spec.step) % spec.step);
    const key = `${voice}:${root}`;
    const hit = this.cache.get(key);
    if (hit) return hit;
    const sr = this.bufRate;
    const { data, freq } = spec.make(sr, root, rng((this.R.next() * 1e9) | 0));
    const buf = this.ctx.createBuffer(1, data.length, sr);
    buf.copyToChannel(data as Float32Array<ArrayBuffer>, 0);
    this.cache.set(key, buf, freq);
    return { buf, freq };
  }

  private percBuf(piece: PercPiece, variant: number): AudioBuffer {
    const key = `perc:${piece}:${variant}`;
    const hit = this.cache.get(key);
    if (hit) return hit.buf;
    const sr = this.bufRate;
    const data = PERC[piece](sr, rng(1000 + variant * 31 + piece.length * 7));
    const buf = this.ctx.createBuffer(1, data.length, sr);
    buf.copyToChannel(normalise(data, 0.85) as Float32Array<ArrayBuffer>, 0);
    this.cache.set(key, buf, 0);
    return buf;
  }

  /** Synthesise one note into `dest`. Returns the time it finishes, or null if skipped. */
  play(ev: NoteEvent, dest: AudioNode): number | null {
    const ctx = this.ctx;
    const t = Math.max(ev.t, ctx.currentTime);
    if (ev.voice === 'perc') {
      if (!ev.piece) return null;
      const buf = this.percBuf(ev.piece, Math.floor(this.R.next() * 3));
      const s = ctx.createBufferSource();
      s.buffer = buf;
      s.playbackRate.value = 0.96 + 0.08 * this.R.next();
      const g = ctx.createGain();
      g.gain.value = ev.vel * (PERC_GAIN[ev.piece] ?? 0.4);
      s.connect(g).connect(dest);
      s.start(t);
      const end = t + buf.duration;
      this.track(s, end);
      return end;
    }
    const spec = SPECS[ev.voice];
    if (!spec) return null;
    return spec.kind === 'buf' ? this.playBuf(ev, spec, t, dest) : this.playOsc(ev, spec, t, dest);
  }

  private track(src: AudioScheduledSourceNode, end: number) {
    this.active++;
    let done = false;
    const fin = () => {
      if (done) return;
      done = true;
      this.active--;
    };
    src.onended = fin;
    // safety net when onended never fires (e.g. a closed offline context)
    void end;
  }

  private playBuf(ev: NoteEvent, spec: BufSpec, t: number, dest: AudioNode): number {
    const ctx = this.ctx;
    const { buf, freq } = this.buffer(ev.voice as Exclude<VoiceId, 'perc'>, ev.midi);
    const s = ctx.createBufferSource();
    s.buffer = buf;
    const rate = mtof(ev.midi) / freq;
    if (ev.glide) {
      s.playbackRate.setValueAtTime(rate * Math.pow(2, ev.glide / 12), t);
      s.playbackRate.exponentialRampToValueAtTime(rate, t + 0.09);
    } else s.playbackRate.value = rate;
    const g = ctx.createGain();
    const peak = ev.vel * spec.gain;
    g.gain.setValueAtTime(peak, t);
    const natural = buf.duration / rate;
    const end = Math.min(natural, Math.max(ev.dur, 0.05) + spec.ring);
    if (end < natural) g.gain.setTargetAtTime(0, t + end, spec.release / 4);
    s.connect(g).connect(dest);
    s.start(t);
    const stop = t + Math.min(natural, end + spec.release * 1.5);
    s.stop(stop);
    this.track(s, stop);
    return stop;
  }

  private playOsc(ev: NoteEvent, spec: OscSpec, t: number, dest: AudioNode): number {
    const ctx = this.ctx;
    const f = mtof(ev.midi);
    const dur = Math.max(0.05, ev.dur);
    const g = ctx.createGain();
    const peak = ev.vel * spec.gain;
    const A = Math.min(spec.a, dur * 0.5);
    g.gain.setValueAtTime(0, t);
    if (ev.shape === 'swell') {
      g.gain.linearRampToValueAtTime(peak, t + dur * 0.6);
    } else {
      g.gain.linearRampToValueAtTime(peak, t + A);
      g.gain.setTargetAtTime(peak * spec.s, t + A, Math.max(0.01, spec.d / 3));
    }
    const tEnd = t + dur;
    g.gain.setTargetAtTime(0, tEnd, spec.r / 5);
    const stop = tEnd + spec.r * 1.25;
    let head: AudioNode = g;
    if (spec.filter) {
      const fl = ctx.createBiquadFilter();
      fl.type = spec.filter.type;
      fl.Q.value = spec.filter.q;
      const base = spec.filter.hz ?? f * (spec.filter.mult ?? 4);
      const clampF = (x: number) => Math.max(spec.filter.min ?? 40, Math.min(spec.filter.max ?? 16000, x));
      if (spec.filter.env) {
        const [from, pk, time] = spec.filter.env;
        const abs = (x: number) => (x < 50 ? f * x : x);
        fl.frequency.setValueAtTime(clampF(abs(from)), t);
        fl.frequency.exponentialRampToValueAtTime(clampF(abs(pk)), t + time);
        fl.frequency.setTargetAtTime(clampF(base), t + time, 0.15);
      } else if (spec.overtone) {
        // a melody of harmonics over the drone, after overtone singing
        const harm = [8, 9, 10, 12, 10, 9, 8, 6, 8, 10];
        const n = Math.max(4, Math.floor(dur * 2));
        const curve = new Float32Array(n);
        const off = Math.floor(this.R.next() * harm.length);
        for (let i = 0; i < n; i++) curve[i] = Math.min(ctx.sampleRate * 0.4, f * harm[(i + off) % harm.length]);
        fl.frequency.setValueCurveAtTime(curve, t, dur);
      } else fl.frequency.value = clampF(base);
      g.connect(fl);
      head = fl;
    }
    head.connect(dest);
    const oscs = spec.spread ? [-spec.spread / 2, spec.spread / 2] : [0];
    for (const det of oscs) {
      const o = ctx.createOscillator();
      this.setWave(o, spec.wave);
      const glide = ev.glide !== undefined ? ev.glide : undefined;
      if (glide && spec.glide) {
        o.frequency.setValueAtTime(f * Math.pow(2, glide / 12), t);
        o.frequency.exponentialRampToValueAtTime(f, t + spec.glide);
      } else o.frequency.value = f;
      o.detune.value = det;
      if (spec.vib && dur > spec.vib[2] + 0.2) {
        const vlen = dur - spec.vib[2];
        const curve = this.vibCurve(spec.vib[0], spec.vib[1], vlen);
        const c = det ? Float32Array.from(curve, (x) => x + det) : curve;
        o.detune.setValueCurveAtTime(c, t + spec.vib[2], vlen);
      }
      o.connect(g);
      o.start(t);
      o.stop(stop);
      this.track(o, stop);
    }
    if (spec.breath) {
      const s = ctx.createBufferSource();
      s.buffer = this.breathBuf();
      s.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = Math.min(9000, f * 2);
      bp.Q.value = 1.8;
      const ng = ctx.createGain();
      ng.gain.value = spec.breath * 0.9;
      s.connect(bp).connect(ng).connect(g);
      s.start(t, this.R.next() * 1.5);
      s.stop(stop);
    }
    return stop;
  }
}

export const VOICE_IDS = Object.keys(SPECS) as Exclude<VoiceId, 'perc'>[];
export const PERC_PIECES = Object.keys(PERC) as PercPiece[];
