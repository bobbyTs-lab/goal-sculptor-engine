/**
 * CHRONICLE audio QA: deterministic offline renders and signal metrics.
 * Used by the Playwright verification script (dev only; the game never
 * imports this file).
 */
import { Audio } from '../audio';
import { Soundscape, type SoundscapeKind } from '../soundscape';
import type { Mood } from './moods';
import type { StingName } from './stings';

export interface RenderSpec {
  /** Music, sound-effect and ambience volumes (defaults 0.5, 0.6, follows music). */
  volumes?: [number, number, number?];
  mood?: Mood;
  age?: number | string;
  intensity?: number;
  tier?: number;
  /** Change to this mood at `at` seconds (tests transitions). */
  then?: { mood: Mood; age?: number | string; at: number };
  sting?: { name: StingName; at: number };
  soundscape?: SoundscapeKind;
  night?: boolean;
  emitters?: { id: string; type: 'fountain' | 'forge' | 'machine' | 'water' | 'crowd' | 'drip' | 'fire' | 'clock'; x: number; y: number }[];
  listener?: { x: number; y: number };
  footsteps?: { surface: string; every: number };
  /** Arbitrary timed calls (sfx, stings, footsteps) against the offline host. */
  at?: { t: number; run: (a: Audio, s: Soundscape | null) => void }[];
}

export async function renderOffline(spec: RenderSpec, seconds: number, sampleRate = 48000, seed = 1): Promise<AudioBuffer> {
  const ctx = new OfflineAudioContext(2, Math.ceil(seconds * sampleRate), sampleRate);
  const a = new Audio(seed);
  if (spec.volumes) a.setVolumes(spec.volumes[0], spec.volumes[1], spec.volumes[2]);
  a.attach(ctx);
  const firstUntil = spec.then ? spec.then.at : seconds;
  if (spec.mood) {
    if (spec.tier !== undefined) a.music.setExpertise(spec.tier);
    a.music.setMood(spec.mood, { age: spec.age, intensity: spec.intensity });
    a.music.pump(firstUntil + (spec.then ? 0.35 : 0));
  }
  let s: Soundscape | null = null;
  if (spec.soundscape) {
    s = new Soundscape(a, seed);
    s.set(spec.soundscape, { intensity: spec.intensity ?? 0.5, night: spec.night, fade: 0.5 });
    if (spec.emitters) s.place(spec.emitters);
    if (spec.listener) s.listen(spec.listener.x, spec.listener.y);
    s.pump(seconds);
  }
  const q = (t: number) => Math.floor((t * sampleRate) / 128) * (128 / sampleRate);
  const used = new Set<number>();
  const suspend = (t0: number, f: () => void) => {
    let t = q(t0);
    while (used.has(t)) t += 128 / sampleRate;
    used.add(t);
    return ctx.suspend(t).then(() => {
      f();
      ctx.resume();
    });
  };
  if (spec.then) {
    const th = spec.then;
    suspend(th.at, () => {
      a.music.setMood(th.mood, { age: th.age });
      a.music.pump(seconds);
    });
  }
  if (spec.sting) {
    const st = spec.sting;
    suspend(st.at, () => {
      a.music.sting(st.name);
      a.music.pump(seconds);
    });
  }
  for (const c of spec.at ?? []) suspend(c.t, () => c.run(a, s));
  if (spec.footsteps) {
    const fs = spec.footsteps;
    for (let t = 0.5; t < seconds - 0.5; t += fs.every) {
      suspend(t, () => a.footstep(fs.surface, { gain: 0.8 }));
    }
  }
  return ctx.startRendering();
}

/* --------------------------------- metrics -------------------------------- */

function fft(re: Float32Array, im: Float32Array) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wr = Math.cos(ang);
    const wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1;
      let ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const ar = re[i + k];
        const ai = im[i + k];
        const br = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci;
        const bi = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr;
        re[i + k] = ar + br;
        im[i + k] = ai + bi;
        re[i + k + len / 2] = ar - br;
        im[i + k + len / 2] = ai - bi;
        const t = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = t;
      }
    }
  }
}

export interface Metrics {
  seconds: number;
  rmsDb: number;
  peakDb: number;
  peak: number;
  clipped: number;
  /** Short-term (400 ms) loudness range, dB (10th to 95th percentile). */
  rangeDb: number;
  /** Fraction of 400 ms windows quieter than -60 dBFS. */
  silentFrac: number;
  centroidHz: number;
  centroidSdHz: number;
  flatness: number;
  /** Mean normalised spectral flux between frames (change over time). */
  flux: number;
  /** Energy share per band: <250, 250–2k, 2k–6k, >6k Hz. */
  bands: number[];
  stereoCorr: number;
  hash: string;
}

const db = (x: number) => (x > 0 ? 20 * Math.log10(x) : -120);

export function analyse(buf: AudioBuffer, skip = 0.5): Metrics {
  const sr = buf.sampleRate;
  const L = buf.getChannelData(0);
  const R = buf.numberOfChannels > 1 ? buf.getChannelData(1) : L;
  const start = Math.floor(skip * sr);
  let sum = 0;
  let peak = 0;
  let clipped = 0;
  let lr = 0;
  let ll = 0;
  let rr = 0;
  let h = 2166136261;
  for (let i = start; i < L.length; i++) {
    const a = L[i];
    const b = R[i];
    sum += a * a + b * b;
    const p = Math.max(Math.abs(a), Math.abs(b));
    if (p > peak) peak = p;
    if (p >= 0.999) clipped++;
    lr += a * b;
    ll += a * a;
    rr += b * b;
    if (i % 97 === 0) h = Math.imul(h ^ Math.round(a * 1e6), 16777619);
  }
  const n = Math.max(1, L.length - start);
  const win = Math.floor(sr * 0.4);
  const st: number[] = [];
  for (let i = start; i + win <= L.length; i += win) {
    let s = 0;
    for (let k = i; k < i + win; k++) s += L[k] * L[k] + R[k] * R[k];
    st.push(db(Math.sqrt(s / (2 * win))));
  }
  const sorted = [...st].sort((a, b) => a - b);
  const pct = (p: number) => (sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))] : -120);
  // spectra
  const N = 2048;
  const re = new Float32Array(N);
  const im = new Float32Array(N);
  const cents: number[] = [];
  let flat = 0;
  let frames = 0;
  let flux = 0;
  const bands = [0, 0, 0, 0];
  let prev: Float32Array | null = null;
  const hop = Math.floor(sr * 0.1);
  for (let i = start; i + N <= L.length; i += hop) {
    for (let k = 0; k < N; k++) {
      const w = 0.5 - 0.5 * Math.cos((2 * Math.PI * k) / (N - 1));
      re[k] = (L[i + k] + R[i + k]) * 0.5 * w;
      im[k] = 0;
    }
    fft(re, im);
    const mag = new Float32Array(N / 2);
    let tot = 0;
    let wsum = 0;
    let logSum = 0;
    for (let k = 1; k < N / 2; k++) {
      const m = Math.hypot(re[k], im[k]);
      mag[k] = m;
      const f = (k * sr) / N;
      tot += m;
      wsum += m * f;
      logSum += Math.log(m + 1e-12);
      const e = m * m;
      bands[f < 250 ? 0 : f < 2000 ? 1 : f < 6000 ? 2 : 3] += e;
    }
    if (tot < 1e-6) continue;
    cents.push(wsum / tot);
    flat += Math.exp(logSum / (N / 2 - 1)) / (tot / (N / 2 - 1));
    if (prev) {
      let d = 0;
      let s = 0;
      for (let k = 1; k < N / 2; k++) {
        d += Math.abs(mag[k] - prev[k]);
        s += mag[k] + prev[k];
      }
      flux += s > 0 ? d / s : 0;
    }
    prev = mag;
    frames++;
  }
  const mean = cents.reduce((a, b) => a + b, 0) / Math.max(1, cents.length);
  const sd = Math.sqrt(cents.reduce((a, b) => a + (b - mean) * (b - mean), 0) / Math.max(1, cents.length));
  const bt = bands.reduce((a, b) => a + b, 0) || 1;
  return {
    seconds: L.length / sr,
    rmsDb: db(Math.sqrt(sum / (2 * n))),
    peakDb: db(peak),
    peak,
    clipped,
    rangeDb: pct(0.95) - pct(0.1),
    silentFrac: st.filter((x) => x < -60).length / Math.max(1, st.length),
    centroidHz: mean,
    centroidSdHz: sd,
    flatness: flat / Math.max(1, frames),
    flux: flux / Math.max(1, frames - 1),
    bands: bands.map((b) => b / bt),
    stereoCorr: lr / Math.sqrt(Math.max(1e-12, ll * rr)),
    hash: (h >>> 0).toString(16),
  };
}

/** 16-bit PCM WAV, base64 (so a test harness can save it). */
export function wavBase64(buf: AudioBuffer, maxSeconds = 12): string {
  const sr = buf.sampleRate;
  const ch = Math.min(2, buf.numberOfChannels);
  const n = Math.min(buf.length, Math.floor(maxSeconds * sr));
  const bytes = new Uint8Array(44 + n * ch * 2);
  const v = new DataView(bytes.buffer);
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF');
  v.setUint32(4, 36 + n * ch * 2, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, ch, true);
  v.setUint32(24, sr, true);
  v.setUint32(28, sr * ch * 2, true);
  v.setUint16(32, ch * 2, true);
  v.setUint16(34, 16, true);
  str(36, 'data');
  v.setUint32(40, n * ch * 2, true);
  const data = [buf.getChannelData(0), buf.getChannelData(ch - 1)];
  let o = 44;
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < ch; c++) {
      const x = Math.max(-1, Math.min(1, data[c][i]));
      v.setInt16(o, x < 0 ? x * 0x8000 : x * 0x7fff, true);
      o += 2;
    }
  }
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
