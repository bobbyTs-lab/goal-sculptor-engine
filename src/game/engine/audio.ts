import { rng, type Rng } from './rng';
import { SCENES, type SceneDef } from '../world/scenes';
import { MusicEngine } from './music/engine';
import { Voices } from './music/voices';
import { footstep as synthFootstep, impulse, noise as makeNoise, SURFACES, type Surface } from './music/dsp';
import { degToMidi } from './music/theory';
import type { VoiceId } from './music/palettes';

/**
 * CHRONICLE audio host: the AudioContext, the volume buses (music, sound
 * effects, ambience), a shared hall reverb, a limiter, UI sounds and
 * footsteps. The adaptive score lives in ./music (see `audio.music`, also
 * exported as `music` from ./music) and the ambiences in ./soundscape.
 *
 * The v3 API is unchanged: ensure(), setVolumes(music, sfx), toggleMute(),
 * play(spec, seed), stop() and sfx(name). play() now routes the twelve
 * Ages' scene music to the adaptive score (mood 'explore', or 'archive' for
 * the Archive map) and keeps the old generator for any other spec.
 * See docs/CHRONICLE-AUDIO.md.
 */

type Music = SceneDef['music'];

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/** Ambience bus gain per unit of volume (calibrated against the score). */
const AMB_GAIN = 0.9;

export type SfxName =
  // v3 names (unchanged)
  | 'blip'
  | 'select'
  | 'confirm'
  | 'cancel'
  | 'correct'
  | 'wrong'
  | 'page'
  | 'discover'
  | 'unlock'
  | 'portal'
  | 'step'
  // v4 additions
  | 'hover'
  | 'open'
  | 'close'
  | 'link'
  | 'unlink'
  | 'contradiction'
  | 'pin'
  | 'present'
  | 'stamp'
  | 'write'
  | 'tick'
  | 'error'
  | 'reveal'
  | 'coin';

export type { Surface };
export const FOOT_SURFACES = SURFACES;

/** Scene ground kinds (SceneDef.ground.kind) map directly onto surfaces. */
export function surfaceFor(kind: string | undefined): Surface {
  return (SURFACES as string[]).includes(kind ?? '') ? (kind as Surface) : 'stone';
}

export class Audio {
  ctx: BaseAudioContext | null = null;
  master!: GainNode;
  musicBus!: GainNode;
  sfxBus!: GainNode;
  /** Ambience volume bus (soundscapes). */
  ambBus!: GainNode;
  /** Input of the shared hall reverb. */
  verbIn!: GainNode;
  /** Post-volume reverb sends (kept in step with the bus volumes). */
  musicWet!: GainNode;
  sfxWet!: GainNode;
  /** Final output after the limiter: tap it for meters or recording. */
  output!: GainNode;
  musicVol = 0.5;
  sfxVol = 0.6;
  /** Ambience volume; follows the music volume until set explicitly. */
  ambVol = 0.5;
  ambLinked = true;
  muted = false;
  /** True when attached to an OfflineAudioContext. */
  offline = false;
  readonly music: MusicEngine;
  R: Rng;
  ui: Voices | null = null;
  private timer: number | null = null;
  private spec: Music | null = null;
  private step = 0;
  private nextTime = 0;
  private motif: (number | null)[] = [];
  private motifB: (number | null)[] = [];
  private noiseBuf: AudioBuffer | null = null;
  private noises = new Map<string, AudioBuffer>();
  private feet = new Map<string, AudioBuffer[]>();
  private lastStep = 0;
  private footBus: GainNode | null = null;
  private seed = 1;

  constructor(seed = 1) {
    this.R = rng(seed * 7919 + 1);
    this.music = new MusicEngine(this, seed);
  }

  /** Create (or resume) the live AudioContext. */
  ensure() {
    if (this.ctx) {
      if (!this.offline && this.ctx.state === 'suspended') (this.ctx as AudioContext).resume();
      return;
    }
    if (typeof window === 'undefined') return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    this.attach(new AC());
  }

  /** Build the graph on any context (live or offline). */
  attach(ctx: BaseAudioContext) {
    this.ctx = ctx;
    this.offline = typeof OfflineAudioContext !== 'undefined' && ctx instanceof OfflineAudioContext;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 1;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 3;
    comp.attack.value = 0.01;
    comp.release.value = 0.25;
    const limit = ctx.createDynamicsCompressor();
    limit.threshold.value = -3;
    limit.knee.value = 0;
    limit.ratio.value = 20;
    limit.attack.value = 0.002;
    limit.release.value = 0.12;
    this.output = ctx.createGain();
    this.master.connect(comp).connect(limit).connect(this.output).connect(ctx.destination);
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.musicVol * 0.55;
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = this.sfxVol * 0.6;
    this.ambBus = ctx.createGain();
    this.ambBus.gain.value = this.ambVol * AMB_GAIN;
    this.musicBus.connect(this.master);
    this.sfxBus.connect(this.master);
    this.ambBus.connect(this.master);
    // the hall: one convolver shared by music and sound effects
    this.verbIn = ctx.createGain();
    this.verbIn.gain.value = 1;
    const hall = ctx.createConvolver();
    hall.normalize = false;
    hall.buffer = this.impulseBuffer({ t60: 2.4, predelay: 0.022, damp: 3200, early: 10, earlySpan: 0.07, width: 0.85 });
    const hallOut = ctx.createGain();
    hallOut.gain.value = 0.32;
    this.verbIn.connect(hall).connect(hallOut).connect(this.master);
    this.musicWet = ctx.createGain();
    this.musicWet.gain.value = this.musicVol * 0.55;
    this.musicWet.connect(this.verbIn);
    this.sfxWet = ctx.createGain();
    this.sfxWet.gain.value = this.sfxVol * 0.6 * 0.5;
    this.sfxWet.connect(this.verbIn);
    this.footBus = ctx.createGain();
    this.footBus.gain.value = 0.9;
    this.footBus.connect(this.sfxBus);
    const fs = ctx.createGain();
    fs.gain.value = 0.25;
    this.footBus.connect(fs).connect(this.sfxWet);
    this.noiseBuf = this.noise('white');
    this.ui = new Voices(ctx, 99, 6 * 1024 * 1024);
    this.noises.clear();
    this.noiseBuf = this.noise('white');
    this.feet.clear();
  }

  /** A stereo impulse response buffer at the context's rate. */
  impulseBuffer(o: Parameters<typeof impulse>[1], seed = 3): AudioBuffer {
    const ctx = this.ctx!;
    const [l, r] = impulse(ctx.sampleRate, o, rng(seed));
    const b = ctx.createBuffer(2, l.length, ctx.sampleRate);
    b.copyToChannel(l as Float32Array<ArrayBuffer>, 0);
    b.copyToChannel(r as Float32Array<ArrayBuffer>, 1);
    return b;
  }

  /** Shared looping noise buffers (stereo, decorrelated channels). */
  noise(color: 'white' | 'pink' | 'brown'): AudioBuffer {
    const ctx = this.ctx!;
    let b = this.noises.get(color);
    if (!b) {
      const sr = ctx.sampleRate >= 44100 ? Math.round(ctx.sampleRate / 2) : ctx.sampleRate;
      const n = sr * 4;
      b = ctx.createBuffer(2, n, sr);
      b.copyToChannel(makeNoise(n, color, rng(11 + color.length)) as Float32Array<ArrayBuffer>, 0);
      b.copyToChannel(makeNoise(n, color, rng(23 + color.length)) as Float32Array<ArrayBuffer>, 1);
      this.noises.set(color, b);
    }
    return b;
  }

  /**
   * Volumes, 0–1. The optional third argument sets the ambience volume;
   * without it the ambience follows the music volume.
   */
  setVolumes(music: number, sfx: number, ambience?: number) {
    this.musicVol = music;
    this.sfxVol = sfx;
    if (ambience !== undefined) {
      this.ambVol = ambience;
      this.ambLinked = false;
    } else if (this.ambLinked) this.ambVol = music;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.musicBus.gain.setTargetAtTime(music * 0.55, t, 0.1);
    this.musicWet.gain.setTargetAtTime(music * 0.55, t, 0.1);
    this.sfxBus.gain.setTargetAtTime(sfx * 0.6, t, 0.05);
    this.sfxWet.gain.setTargetAtTime(sfx * 0.6 * 0.5, t, 0.05);
    this.ambBus.gain.setTargetAtTime(this.ambVol * AMB_GAIN, t, 0.1);
  }

  setAmbienceVolume(v: number) {
    this.setVolumes(this.musicVol, this.sfxVol, v);
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : 1, this.ctx.currentTime, 0.05);
    return this.muted;
  }

  /* ----------------------------- music ----------------------------- */

  /** Map a v3 scene music spec to the adaptive score. */
  private sceneFor(spec: Music): string | null {
    for (const [id, def] of Object.entries(SCENES)) if (def.music === spec) return id;
    return null;
  }

  play(spec: Music, seed: number) {
    const scene = this.sceneFor(spec);
    if (scene) {
      if (this.timer !== null) this.stopLegacy();
      this.ensure();
      // the Archive map uses seed 999; Age XII's scene is also the Archive
      if (scene === 'archive' && seed === 999) this.music.setMood('archive', {});
      else this.music.setMood('explore', { age: scene === 'archive' ? 12 : scene });
      this.spec = spec;
      return;
    }
    if (this.spec === spec && this.timer !== null) return;
    this.stop();
    this.ensure();
    if (!this.ctx) return;
    this.spec = spec;
    this.seed = seed;
    const R = rng(seed);
    const phrase = () =>
      Array.from({ length: 16 }, (_, i) => {
        if (i % 4 !== 0 && R.chance(0.45)) return null;
        return R.int(0, 6);
      });
    this.motif = phrase();
    this.motifB = phrase();
    this.step = 0;
    this.nextTime = this.ctx.currentTime + 0.12;
    this.musicBus.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicBus.gain.setValueAtTime(0, this.ctx.currentTime);
    this.musicBus.gain.linearRampToValueAtTime(this.musicVol * 0.55, this.ctx.currentTime + 2.5);
    this.timer = window.setInterval(() => this.schedule(), 40);
  }

  stop() {
    this.stopLegacy();
    this.music.stop();
    this.spec = null;
  }

  private stopLegacy() {
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null;
  }

  private schedule() {
    const ctx = this.ctx;
    const spec = this.spec;
    if (!ctx || !spec) return;
    const eighth = 30 / spec.tempo;
    while (this.nextTime < ctx.currentTime + 0.25) {
      if (!this.muted) this.playStep(this.step, this.nextTime, eighth, spec);
      this.step++;
      this.nextTime += eighth;
    }
  }

  private degree(spec: Music, deg: number, oct: number): number {
    const m = spec.mode;
    const n = m.length;
    const o = Math.floor(deg / n);
    const i = ((deg % n) + n) % n;
    return spec.root + (oct + o) * 12 + m[i] - 12;
  }

  private playStep(step: number, t: number, eighth: number, spec: Music) {
    const bar = Math.floor(step / 8);
    const chordIdx = Math.floor(bar / 2) % spec.prog.length;
    const chord = spec.prog[chordIdx];
    const inBar = step % 8;
    const section = Math.floor(bar / 8) % 4; // A A' B A
    if (step % 16 === 0) {
      const tones = [0, 2, 4].map((k) => this.degree(spec, chord + k, 0));
      this.pad(spec.pad, tones, t, eighth * 16);
    }
    if (inBar === 0 || (inBar === 4 && section !== 2)) this.tone('bass', this.degree(spec, chord, -1), t, eighth * 3.5, 0.32);
    const motif = section === 2 ? this.motifB : this.motif;
    const mi = ((step % 16) + (section === 1 ? 4 : 0)) % 16;
    const md = motif[mi];
    if (md !== null && md !== undefined && (bar % 4 !== 3 || inBar < 4)) {
      const deg = chord + md;
      this.tone(spec.voice, this.degree(spec, deg, 1), t, eighth * (md % 2 ? 2 : 1.5), 0.22);
    }
    if ((section === 2 || section === 3) && step % 2 === 1) {
      const k = [0, 2, 4, 7][(step >> 1) % 4];
      this.tone('bell', this.degree(spec, chord + k, 2), t, eighth * 1.2, 0.06);
    }
    if (spec.perc === 'hand') {
      if (inBar === 0) this.drum(t, 90, 0.32);
      if (inBar === 3 || inBar === 6) this.drum(t, 140, 0.16);
      if (inBar % 2 === 1) this.hat(t, 0.03);
    } else if (spec.perc === 'soft') {
      if (inBar % 2 === 0) this.hat(t, 0.035);
      if (inBar === 0) this.drum(t, 70, 0.18);
    }
  }

  private pad(kind: Music['pad'], notes: number[], t: number, dur: number) {
    const ctx = this.ctx!;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(kind === 'drone' ? 0.09 : 0.07, t + dur * 0.25);
    g.gain.setValueAtTime(kind === 'drone' ? 0.09 : 0.07, t + dur * 0.75);
    g.gain.linearRampToValueAtTime(0, t + dur * 1.05);
    const lp = ctx.createBiquadFilter();
    lp.type = kind === 'choir' ? 'bandpass' : 'lowpass';
    lp.frequency.value = kind === 'choir' ? 900 : kind === 'glass' ? 2400 : 1100;
    lp.Q.value = kind === 'choir' ? 1.2 : 0.7;
    g.connect(lp);
    lp.connect(this.musicBus);
    lp.connect(this.musicWet);
    const list = kind === 'drone' ? [notes[0] - 12, notes[0] - 5] : notes;
    for (const n of list) {
      for (const det of kind === 'glass' ? [0] : [-6, 6]) {
        const o = ctx.createOscillator();
        o.type = kind === 'glass' ? 'sine' : 'sawtooth';
        o.frequency.value = mtof(n);
        o.detune.value = det;
        o.connect(g);
        o.start(t);
        o.stop(t + dur * 1.1);
      }
    }
  }

  private tone(voice: string, note: number, t: number, dur: number, vol: number, bus?: GainNode) {
    const ctx = this.ctx!;
    const out = bus ?? this.musicBus;
    const g = ctx.createGain();
    const f = mtof(note);
    g.connect(out);
    g.connect(out === this.sfxBus ? this.sfxWet : this.musicWet);
    const env = (a: number, d: number, s: number, r: number) => {
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + a);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * s), t + a + d);
      g.gain.setValueAtTime(Math.max(0.0001, vol * s), t + Math.max(a + d, dur));
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(a + d, dur) + r);
    };
    const osc = (type: OscillatorType, freq: number, dest: AudioNode = g) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq;
      o.connect(dest);
      o.start(t);
      o.stop(t + dur + 1.6);
      return o;
    };
    switch (voice) {
      case 'harp':
        env(0.005, 0.5, 0.15, 0.8);
        osc('triangle', f);
        osc('sine', f * 2).detune.value = 4;
        break;
      case 'pluck': {
        env(0.003, 0.25, 0.08, 0.5);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(f * 8, t);
        lp.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.3);
        lp.connect(g);
        osc('square', f, lp);
        break;
      }
      case 'bell':
        env(0.002, 0.9, 0.05, 1.2);
        osc('sine', f);
        break;
      case 'piano':
        env(0.004, 0.8, 0.1, 0.9);
        osc('triangle', f);
        osc('sine', f * 2).detune.value = -3;
        break;
      case 'bass':
        env(0.01, 0.3, 0.5, 0.25);
        osc('triangle', f);
        break;
      default:
        env(0.05, 0.2, 0.6, 0.3);
        osc(voice === 'flute' ? 'sine' : 'sawtooth', f);
    }
  }

  private drum(t: number, freq: number, vol: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq * 1.8, t);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.08);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(g).connect(this.musicBus);
    o.start(t);
    o.stop(t + 0.4);
  }

  private hat(t: number, vol: number) {
    const ctx = this.ctx!;
    if (!this.noiseBuf) return;
    const s = ctx.createBufferSource();
    s.buffer = this.noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6000;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    s.connect(hp).connect(g).connect(this.musicBus);
    s.start(t, this.R.next() * 0.5, 0.08);
  }

  /* ------------------------------ sfx ------------------------------ */

  /** The key now sounding (so UI sounds agree with the score). */
  private key(): { root: number; mode: readonly number[]; chord: number[] } {
    if (this.music.playing) return this.music.harmony();
    const mode = [0, 2, 3, 5, 7, 9, 10];
    return { root: 62, mode, chord: [62, 69, 76] };
  }

  private note(voice: VoiceId, midi: number, t: number, dur: number, vel: number) {
    this.ui?.play({ t, dur, voice, midi, vel }, this.sfxBus);
  }

  private noiseSweep(t: number, from: number, to: number, len: number, vol: number, q = 1.2) {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = this.noise('pink');
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = q;
    bp.frequency.setValueAtTime(from, t);
    bp.frequency.exponentialRampToValueAtTime(to, t + len * 0.8);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + len * 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(bp).connect(g).connect(this.sfxBus);
    s.start(t, this.R.next() * 3, len + 0.05);
  }

  sfx(name: SfxName) {
    this.ensure();
    const ctx = this.ctx;
    if (!ctx || this.muted) return;
    const t = ctx.currentTime + 0.01;
    const k = this.key();
    const hi = (deg: number, oct = 1) => degToMidi(k.root + 12 * oct, k.mode, deg);
    const top = k.chord[k.chord.length - 1] ?? k.root;
    const up = (n: number) => {
      let m = n;
      while (m < 72) m += 12;
      while (m > 90) m -= 12;
      return m;
    };
    switch (name) {
      case 'blip':
        this.note('celesta', up(top) + 12, t, 0.02, 0.07);
        break;
      case 'hover':
        this.note('celesta', up(top) + 12, t, 0.02, 0.04);
        break;
      case 'select':
        this.note('harp', up(top), t, 0.08, 0.35);
        break;
      case 'confirm':
        this.note('bell', hi(4), t, 0.1, 0.32);
        this.note('bell', hi(7), t + 0.07, 0.2, 0.3);
        break;
      case 'cancel':
        this.note('harp', hi(4), t, 0.06, 0.3);
        this.note('harp', hi(0), t + 0.06, 0.1, 0.28);
        break;
      case 'correct':
        k.chord.slice(0, 3).concat([k.chord[0] + 12]).forEach((n, i) => this.note('bell', up(n) + (i === 3 ? 12 : 0), t + i * 0.07, 0.25, 0.3));
        break;
      case 'wrong':
        // a soft unresolved rub, never a buzzer
        this.note('piano', hi(1, -1), t, 0.3, 0.32);
        this.note('piano', hi(3, -1), t + 0.03, 0.3, 0.22);
        break;
      case 'error':
        this.note('pizz', hi(0, -1), t, 0.15, 0.5);
        this.note('pizz', hi(0, -1) + 1, t + 0.05, 0.15, 0.4);
        break;
      case 'page':
        this.noiseSweep(t, 900, 3600, 0.22, 0.22);
        this.noiseSweep(t + 0.09, 2500, 5000, 0.08, 0.06, 2);
        break;
      case 'write':
        // a quill or pen: short scratches
        for (let i = 0; i < 5; i++) this.noiseSweep(t + i * 0.06 + this.R.next() * 0.02, 2500 + this.R.next() * 1500, 4200, 0.05, 0.3, 2);
        break;
      case 'discover':
        [0, 4, 5].forEach((d, i) => this.note('bell', hi(d, 1) + 12, t + i * 0.06, 0.3, 0.22));
        break;
      case 'reveal':
        [0, 2, 4, 6, 8].forEach((d, i) => this.note('glock', hi(d), t + i * 0.045, 0.4, 0.18));
        break;
      case 'unlock':
        [0, 2, 4, 7, 9, 11, 14].forEach((d, i) => this.note('harp', hi(d, 0), t + i * 0.06, 0.5, 0.35));
        break;
      case 'portal':
        k.chord.forEach((n) => this.note('bell', up(n) - 12, t, 1.4, 0.2));
        this.noiseSweep(t, 300, 2400, 1.2, 0.08, 0.7);
        break;
      case 'open':
        this.noiseSweep(t, 400, 1600, 0.18, 0.07, 0.8);
        this.note('harp', up(k.chord[0]), t + 0.02, 0.2, 0.25);
        break;
      case 'close':
        this.noiseSweep(t, 1600, 400, 0.16, 0.06, 0.8);
        this.note('harp', up(k.chord[0]) - 12, t + 0.02, 0.15, 0.22);
        break;
      case 'link':
        this.note('harp', up(k.chord[0]), t, 0.15, 0.3);
        this.note('harp', up(k.chord[0]) + 7, t + 0.08, 0.3, 0.32);
        break;
      case 'unlink':
        this.note('harp', up(k.chord[0]) + 7, t, 0.12, 0.25);
        this.note('harp', up(k.chord[0]), t + 0.07, 0.2, 0.22);
        break;
      case 'contradiction':
        this.note('pizz', up(k.chord[0]), t, 0.2, 0.45);
        this.note('pizz', up(k.chord[0]) + 1, t, 0.2, 0.4);
        break;
      case 'pin':
        this.ui?.play({ t, dur: 0.05, voice: 'perc', midi: 0, vel: 0.6, piece: 'wood' }, this.sfxBus);
        this.note('celesta', up(top) + 12, t + 0.02, 0.1, 0.12);
        break;
      case 'present':
        [0, 2, 4].forEach((d, i) => this.note('lyre', hi(d), t + i * 0.05, 0.2, 0.3));
        break;
      case 'stamp':
        this.ui?.play({ t, dur: 0.2, voice: 'perc', midi: 0, vel: 0.8, piece: 'handlo' }, this.sfxBus);
        this.noiseSweep(t, 2000, 800, 0.12, 0.08, 0.7);
        break;
      case 'tick':
        this.ui?.play({ t, dur: 0.03, voice: 'perc', midi: 0, vel: 0.5, piece: 'tick' }, this.sfxBus);
        break;
      case 'coin':
        this.note('glock', 96, t, 0.1, 0.18);
        this.note('glock', 103, t + 0.05, 0.15, 0.14);
        break;
      case 'step':
        this.footstep('stone', { gain: 0.6 });
        break;
    }
  }

  /** Play a sting from the score (see music/stings.ts). */
  sting(name: Parameters<MusicEngine['sting']>[0], opts?: Parameters<MusicEngine['sting']>[1]) {
    this.music.sting(name, opts);
  }

  /* ---------------------------- footsteps ---------------------------- */

  /**
   * One footstep on a surface. Four synthesised variants per surface are
   * cached and played with small changes in pitch and level. `pan` places
   * the step (-1..1); `gain` scales it (e.g. 0.5 for walking, 1 for running).
   */
  footstep(surface: Surface | string = 'stone', opts: { gain?: number; pan?: number; rate?: number } = {}) {
    this.ensure();
    const ctx = this.ctx;
    if (!ctx || this.muted || !this.footBus) return;
    const now = ctx.currentTime;
    if (now - this.lastStep < 0.06) return;
    this.lastStep = now;
    const s = surfaceFor(surface);
    let set = this.feet.get(s);
    if (!set) {
      const sr = ctx.sampleRate >= 44100 ? Math.round(ctx.sampleRate / 2) : ctx.sampleRate;
      set = [0, 1, 2, 3].map((v) => {
        const d = synthFootstep(sr, s, rng(500 + v * 17 + s.length * 3));
        const b = ctx.createBuffer(1, d.length, sr);
        b.copyToChannel(d as Float32Array<ArrayBuffer>, 0);
        return b;
      });
      this.feet.set(s, set);
    }
    const src = ctx.createBufferSource();
    src.buffer = set[Math.floor(this.R.next() * set.length)];
    src.playbackRate.value = (opts.rate ?? 1) * (0.92 + 0.16 * this.R.next());
    const g = ctx.createGain();
    g.gain.value = 0.32 * (opts.gain ?? 0.7) * (0.8 + 0.4 * this.R.next());
    let head: AudioNode = g;
    if (opts.pan) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, opts.pan));
      g.connect(p);
      head = p;
    }
    src.connect(g);
    head.connect(this.footBus);
    src.start(now + 0.005);
  }
}

export const audio = new Audio();
