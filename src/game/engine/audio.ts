import { rng } from './rng';
import type { SceneDef } from '../world/scenes';

/**
 * A small generative score in the spirit of SNES sample-based music:
 * pads, a melodic voice, a bass line, sparkling arpeggios and hand
 * percussion, all through a feedback-delay "reverb". Each Age has its own
 * mode, progression, tempo and timbre (see SceneDef.music).
 */

type Music = SceneDef['music'];

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export class Audio {
  ctx: AudioContext | null = null;
  master!: GainNode;
  musicBus!: GainNode;
  sfxBus!: GainNode;
  verbIn!: GainNode;
  musicVol = 0.5;
  sfxVol = 0.6;
  muted = false;
  private timer: number | null = null;
  private spec: Music | null = null;
  private step = 0;
  private nextTime = 0;
  private motif: (number | null)[] = [];
  private motifB: (number | null)[] = [];
  private noiseBuf: AudioBuffer | null = null;
  private seed = 1;

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 1;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.musicVol * 0.55;
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = this.sfxVol * 0.6;
    this.musicBus.connect(this.master);
    this.sfxBus.connect(this.master);
    // feedback-delay reverb
    this.verbIn = ctx.createGain();
    this.verbIn.gain.value = 0.55;
    const out = ctx.createGain();
    out.gain.value = 0.5;
    for (const [t, fb] of [
      [0.137, 0.42],
      [0.211, 0.38],
      [0.317, 0.33],
    ]) {
      const d = ctx.createDelay(1);
      d.delayTime.value = t;
      const g = ctx.createGain();
      g.gain.value = fb;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2600;
      this.verbIn.connect(d);
      d.connect(lp).connect(g).connect(d);
      lp.connect(out);
    }
    out.connect(this.master);
    const len = ctx.sampleRate;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
  }

  setVolumes(music: number, sfx: number) {
    this.musicVol = music;
    this.sfxVol = sfx;
    if (!this.ctx) return;
    this.musicBus.gain.setTargetAtTime(music * 0.55, this.ctx.currentTime, 0.1);
    this.sfxBus.gain.setTargetAtTime(sfx * 0.6, this.ctx.currentTime, 0.05);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : 1, this.ctx.currentTime, 0.05);
    return this.muted;
  }

  /* ----------------------------- music ----------------------------- */

  play(spec: Music, seed: number) {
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
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null;
    this.spec = null;
  }

  private schedule() {
    const ctx = this.ctx;
    const spec = this.spec;
    if (!ctx || !spec) return;
    const eighth = 30 / spec.tempo;
    while (this.nextTime < ctx.currentTime + 0.25) {
      this.playStep(this.step, this.nextTime, eighth, spec);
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
    // pad on chord change
    if (step % 16 === 0) {
      const tones = [0, 2, 4].map((k) => this.degree(spec, chord + k, 0));
      this.pad(spec.pad, tones, t, eighth * 16);
    }
    // bass
    if (inBar === 0 || (inBar === 4 && section !== 2)) this.tone('bass', this.degree(spec, chord, -1), t, eighth * 3.5, 0.32);
    // melody
    const motif = section === 2 ? this.motifB : this.motif;
    const mi = (step % 16 + (section === 1 ? 4 : 0)) % 16;
    const md = motif[mi];
    if (md !== null && md !== undefined && (bar % 4 !== 3 || inBar < 4)) {
      const deg = chord + md;
      this.tone(spec.voice, this.degree(spec, deg, 1), t, eighth * (md % 2 ? 2 : 1.5), 0.22);
    }
    // sparkle arpeggio, quieter, every other 8th in B sections and occasionally elsewhere
    if ((section === 2 || section === 3) && step % 2 === 1) {
      const k = [0, 2, 4, 7][(step >> 1) % 4];
      this.tone('bell', this.degree(spec, chord + k, 2), t, eighth * 1.2, 0.06);
    }
    // percussion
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
    lp.connect(this.verbIn);
    const list = kind === 'drone' ? [notes[0] - 12, notes[0] - 5] : notes;
    for (const n of list) {
      for (const det of kind === 'glass' ? [0] : [-6, 6]) {
        const o = ctx.createOscillator();
        o.type = kind === 'glass' ? 'sine' : kind === 'choir' ? 'sawtooth' : 'sawtooth';
        o.frequency.value = mtof(n);
        o.detune.value = det;
        if (kind === 'choir') {
          const lfo = ctx.createOscillator();
          const lg = ctx.createGain();
          lfo.frequency.value = 4.8;
          lg.gain.value = 6;
          lfo.connect(lg).connect(o.detune);
          lfo.start(t);
          lfo.stop(t + dur * 1.1);
        }
        o.connect(g);
        o.start(t);
        o.stop(t + dur * 1.1);
      }
      if (kind === 'glass') {
        const o2 = ctx.createOscillator();
        o2.type = 'triangle';
        o2.frequency.value = mtof(n + 12);
        o2.connect(g);
        o2.start(t);
        o2.stop(t + dur * 1.1);
      }
    }
  }

  private tone(voice: string, note: number, t: number, dur: number, vol: number, bus?: GainNode) {
    const ctx = this.ctx!;
    const out = bus ?? this.musicBus;
    const g = ctx.createGain();
    const f = mtof(note);
    g.connect(out);
    g.connect(this.verbIn);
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
      case 'bell': {
        env(0.002, 0.9, 0.05, 1.2);
        osc('sine', f);
        const m = osc('sine', f * 2.76);
        const mg = ctx.createGain();
        mg.gain.value = 0.3;
        m.disconnect();
        m.connect(mg).connect(g);
        break;
      }
      case 'flute': {
        env(0.08, 0.2, 0.7, 0.35);
        const o = osc('sine', f);
        const lfo = ctx.createOscillator();
        const lg = ctx.createGain();
        lfo.frequency.value = 5.2;
        lg.gain.value = f * 0.008;
        lfo.connect(lg).connect(o.frequency);
        lfo.start(t + 0.15);
        lfo.stop(t + dur + 1);
        osc('triangle', f * 2).disconnect();
        break;
      }
      case 'reed': {
        env(0.05, 0.2, 0.6, 0.3);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = f * 2.2;
        bp.Q.value = 1.5;
        bp.connect(g);
        const o = osc('sawtooth', f, bp);
        const lfo = ctx.createOscillator();
        const lg = ctx.createGain();
        lfo.frequency.value = 5.6;
        lg.gain.value = f * 0.01;
        lfo.connect(lg).connect(o.frequency);
        lfo.start(t + 0.1);
        lfo.stop(t + dur + 1);
        break;
      }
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
        env(0.01, 0.2, 0.3, 0.3);
        osc('square', f);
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
    s.start(t, Math.random() * 0.5, 0.08);
  }

  /* ------------------------------ sfx ------------------------------ */

  sfx(name: 'blip' | 'select' | 'confirm' | 'cancel' | 'correct' | 'wrong' | 'page' | 'discover' | 'unlock' | 'portal' | 'step') {
    this.ensure();
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + 0.01;
    const B = this.sfxBus;
    switch (name) {
      case 'blip':
        this.tone('pluck', 84, t, 0.02, 0.04, B);
        break;
      case 'select':
        this.tone('pluck', 79, t, 0.04, 0.1, B);
        break;
      case 'confirm':
        this.tone('bell', 76, t, 0.08, 0.12, B);
        this.tone('bell', 83, t + 0.07, 0.1, 0.12, B);
        break;
      case 'cancel':
        this.tone('pluck', 74, t, 0.04, 0.1, B);
        this.tone('pluck', 67, t + 0.06, 0.06, 0.1, B);
        break;
      case 'correct':
        [72, 76, 79, 84].forEach((n, i) => this.tone('bell', n, t + i * 0.07, 0.2, 0.13, B));
        break;
      case 'wrong':
        this.tone('piano', 50, t, 0.25, 0.16, B);
        this.tone('piano', 51, t + 0.02, 0.25, 0.1, B);
        break;
      case 'page': {
        if (!this.noiseBuf) break;
        const s = ctx.createBufferSource();
        s.buffer = this.noiseBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(800, t);
        bp.frequency.exponentialRampToValueAtTime(3200, t + 0.18);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.12, t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        s.connect(bp).connect(g).connect(B);
        s.start(t, 0, 0.25);
        break;
      }
      case 'discover':
        [84, 88, 91, 96].forEach((n, i) => this.tone('bell', n, t + i * 0.05, 0.3, 0.08, B));
        break;
      case 'unlock':
        [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => this.tone('harp', n, t + i * 0.06, 0.4, 0.12, B));
        break;
      case 'portal':
        [48, 55, 60, 64, 67].forEach((n) => this.tone('bell', n + 12, t, 1.2, 0.07, B));
        break;
      case 'step':
        this.hat(t, 0.015);
        break;
    }
  }
}

export const audio = new Audio();
