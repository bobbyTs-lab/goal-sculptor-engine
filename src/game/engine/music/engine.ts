/**
 * CHRONICLE music: the engine. Renders the conductor's bar plans with the
 * synthesised orchestra, owns the stem nodes (created on demand, released
 * after their fade), the two reverb-weighted beds, ducking for stings and
 * a polyphony budget. Works with a live AudioContext or an
 * OfflineAudioContext (call pump() yourself).
 */
import { Conductor, type BarPlan, type StemSpec } from './conductor';
import type { Mood } from './moods';
import { PALETTES, paletteKey } from './palettes';
import { composeSting, type StingName } from './stings';
import { chordDegrees, degToMidi } from './theory';
import { Voices } from './voices';

export interface AudioHost {
  ctx: BaseAudioContext | null;
  /** Music volume bus (dry). */
  musicBus: GainNode;
  /** Post-volume reverb send for music. */
  musicWet: GainNode;
  muted: boolean;
  /** True when rendering into an OfflineAudioContext. */
  offline?: boolean;
  /** Create or resume the context (live hosts). */
  ensure(): void;
}

export interface MoodOptions {
  age?: number | string;
  intensity?: number;
}

interface StemNodes {
  id: string;
  inputs: AudioNode[];
  gain: GainNode;
  next: number;
  role: string;
}

interface Bed {
  input: GainNode;
  duck: GainNode;
  tone: BiquadFilterNode;
  send: GainNode;
}

/** Caps simultaneous notes; low-priority notes are dropped first. */
export class VoiceBudget {
  private ends: number[] = [];
  constructor(public max = 40) {}
  admit(t: number, end: number, priority: number): boolean {
    this.ends = this.ends.filter((e) => e > t);
    const cap = priority >= 2 ? Math.ceil(this.max * 1.2) : priority === 1 ? this.max : Math.max(1, Math.floor(this.max * 0.8));
    if (this.ends.length >= cap) return false;
    this.ends.push(end);
    return true;
  }
  get active() {
    return this.ends.length;
  }
  clear() {
    this.ends = [];
  }
}

/** Make-up gain for the score (calibrated: explore at default volume sits near -21 dBFS RMS). */
const MUSIC_TRIM = 5;

const PRIORITY: Record<string, number> = { pad: 2, bass: 2, lead: 2, pulse: 1, counter: 1, perc: 0, texture: 0 };

export class MusicEngine {
  readonly host: AudioHost;
  conductor: Conductor;
  voices: Voices | null = null;
  budget = new VoiceBudget(40);
  /** Seconds planned ahead of the clock. */
  lookahead = 0.35;
  dropped = 0;
  private ctx: BaseAudioContext | null = null;
  private stems = new Map<string, StemNodes>();
  private beds: Record<'near' | 'far', Bed> | null = null;
  private stingBus: GainNode | null = null;
  private timer: number | null = null;
  private removals: { id: string; at: number }[] = [];
  private live = true;
  private seed: number;

  constructor(host: AudioHost, seed = 1) {
    this.host = host;
    this.seed = seed;
    this.conductor = new Conductor(seed);
  }

  /** Bind to the host's context (rebinding resets the music). */
  private bind(): BaseAudioContext | null {
    const ctx = this.host.ctx;
    if (!ctx) return null;
    if (this.ctx === ctx && this.beds) return ctx;
    this.ctx = ctx;
    this.live = !this.host.offline;
    this.voices = new Voices(ctx, this.seed * 13 + 5);
    this.stems.clear();
    this.conductor.reset();
    const mk = (wet: number): Bed => {
      const input = ctx.createGain();
      const duck = ctx.createGain();
      const tone = ctx.createBiquadFilter();
      tone.type = 'lowpass';
      tone.frequency.value = 14000;
      tone.Q.value = 0.5;
      const send = ctx.createGain();
      send.gain.value = wet;
      const trim = ctx.createGain();
      trim.gain.value = MUSIC_TRIM;
      input.connect(duck).connect(tone).connect(trim);
      trim.connect(this.host.musicBus);
      trim.connect(send).connect(this.host.musicWet);
      return { input, duck, tone, send };
    };
    this.beds = { near: mk(0.18), far: mk(0.55) };
    this.stingBus = ctx.createGain();
    this.stingBus.gain.value = MUSIC_TRIM * 0.5;
    this.stingBus.connect(this.host.musicBus);
    const ss = ctx.createGain();
    ss.gain.value = 0.4;
    this.stingBus.connect(ss).connect(this.host.musicWet);
    return ctx;
  }

  get playing() {
    return this.conductor.playing;
  }

  get mood(): Mood | null {
    return this.conductor.mood;
  }

  /**
   * Change the mood. Layers crossfade over whole bars from the next bar;
   * 'breakthrough' plays a sting and then resolves into 'explore'.
   */
  setMood(mood: Mood, opts: MoodOptions = {}) {
    this.host.ensure();
    const ctx = this.bind();
    if (!ctx) return;
    const now = ctx.currentTime;
    const cue = this.conductor.setMood({ mood, age: opts.age, intensity: opts.intensity }, now);
    if (this.live) this.prewarm(mood, opts.age);
    if (cue) this.renderSting('breakthrough', cue.t, cue.until, cue.palette.id, cue.tempo);
    this.startTimer();
    this.pump();
  }

  /** Play a sting in the sounding key, quantised to the next eighth note. */
  sting(name: StingName, opts: { age?: number | string; tier?: number } = {}) {
    this.host.ensure();
    const ctx = this.bind();
    if (!ctx) return;
    const now = ctx.currentTime;
    const t = this.conductor.nextStep(now);
    const h = this.conductor.harmonyAt(t);
    const key = paletteKey(opts.age ?? undefined);
    const pal = key ? PALETTES[key] : h.palette;
    if (opts.tier !== undefined) this.conductor.setTier(opts.tier);
    const sting = composeSting(name, { palette: pal, tempo: key ? pal.tempo : h.tempo, tier: this.conductor.tier });
    this.renderSting(name, t, t + sting.dur, pal.id, key ? pal.tempo : h.tempo);
  }

  /** Queue the buffers a mood's palette will need (live contexts only; offline renders stay deterministic). */
  private prewarm(mood: Mood, age?: number | string) {
    const v = this.voices;
    if (!v) return;
    const pal = this.conductor.paletteFor(mood === 'breakthrough' ? 'explore' : mood, age);
    const notes = (lo: number, hi: number) => {
      const out: number[] = [];
      for (let m = lo; m <= hi; m++) if (pal.mode.includes((((m - pal.root) % 12) + 12) % 12)) out.push(m);
      return out;
    };
    v.warm(pal.voices.pulse, notes(52, 84));
    v.warm(pal.voices.bass, notes(33, 52));
    v.warm(pal.voices.lead, notes(pal.leadRange[0], pal.leadRange[1]));
    v.warm(pal.voices.counter, notes(48, 84));
    v.warm(pal.voices.texture, notes(72, 98));
    v.warm('piano', notes(48, 84));
  }

  setIntensity(v: number) {
    const ctx = this.ctx;
    if (!ctx) {
      this.conductor.intensity = Math.max(0, Math.min(1, v));
      return;
    }
    this.conductor.setIntensity(v, ctx.currentTime);
  }

  /** The player's expertise tier, 0 (new reader) to 4 (doctor). */
  setExpertise(tier: number) {
    this.conductor.setTier(tier);
  }

  stop() {
    const ctx = this.ctx;
    if (!ctx) return;
    this.conductor.stop(ctx.currentTime);
    this.pump();
  }

  /** The key and chord now sounding, for UI sounds that fit the score. */
  harmony(): { root: number; mode: readonly number[]; chord: number[] } {
    const t = this.ctx ? this.ctx.currentTime : 0;
    const h = this.conductor.harmonyAt(t);
    const degs = chordDegrees(h.chord, h.palette.mode);
    return { root: h.palette.root, mode: h.palette.mode, chord: degs.map((d) => degToMidi(h.palette.root, h.palette.mode, d)) };
  }

  stats() {
    return { stems: this.stems.size, sections: this.conductor.sections.length, voices: this.voices?.stats(), budget: this.budget.active, dropped: this.dropped, removals: this.removals.length, timer: this.timer !== null };
  }

  private startTimer() {
    if (this.timer !== null || !this.live || typeof window === 'undefined') return;
    this.timer = window.setInterval(() => this.pump(), 50);
  }

  private stopTimer() {
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null;
  }

  /** Plan and render everything up to `until` (default: now + lookahead). */
  pump(until?: number) {
    const ctx = this.ctx;
    if (!ctx || !this.beds) return;
    const now = ctx.currentTime;
    const hidden = typeof document !== 'undefined' && document.visibilityState === 'hidden';
    const horizon = until ?? now + (hidden ? 1.6 : this.lookahead);
    if (this.live) this.catchUp(now);
    const plans = this.conductor.planUntil(horizon);
    for (const p of plans) this.render(p);
    // release stems whose fades and tails are over
    if (this.removals.length) {
      const keep: typeof this.removals = [];
      for (const r of this.removals) {
        // offline renders keep every node until the render ends
        if (r.at <= now && this.live) this.release(r.id);
        else keep.push(r);
      }
      this.removals = keep;
    }
    if (!this.conductor.sections.length && (!this.removals.length || !this.live)) this.stopTimer();
  }

  /** After a stall (hidden tab, slow frame), skip bars that are already past. */
  private catchUp(now: number) {
    for (const s of this.conductor.sections) {
      const t = this.conductor.barTime(s, s.nextBar);
      if (t < now - 0.08) s.nextBar = Math.max(s.nextBar, this.conductor.barIndexAt(s, now) + 1);
    }
  }

  private makeStem(spec: StemSpec): StemNodes {
    const ctx = this.ctx!;
    const bed = this.beds![spec.def.space];
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(bed.input);
    const wide = spec.def.role === 'pad' || spec.def.role === 'texture';
    const inputs: AudioNode[] = [];
    for (const off of wide ? [-0.35, 0.35] : [0]) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, spec.def.pan + off));
      p.connect(gain);
      inputs.push(p);
    }
    const n: StemNodes = { id: spec.id, inputs, gain, next: 0, role: spec.def.role };
    this.stems.set(spec.id, n);
    return n;
  }

  private release(id: string) {
    const n = this.stems.get(id);
    if (!n) return;
    for (const i of n.inputs) i.disconnect();
    n.gain.disconnect();
    this.stems.delete(id);
  }

  private render(p: BarPlan) {
    const ctx = this.ctx!;
    for (const c of p.created) if (!this.stems.has(c.id)) this.makeStem(c);
    for (const g of p.gains) {
      const n = this.stems.get(g.stem);
      if (!n) continue;
      const prm = n.gain.gain;
      if (g.t0 <= ctx.currentTime) {
        prm.cancelScheduledValues(ctx.currentTime);
        prm.setValueAtTime(g.g0, ctx.currentTime);
      } else prm.setValueAtTime(g.g0, g.t0);
      prm.linearRampToValueAtTime(g.g1, g.t1);
    }
    for (const id of p.removed) this.removals.push({ id, at: p.t0 + 4 });
    if (this.beds) {
      for (const b of [this.beds.near, this.beds.far]) b.tone.frequency.setTargetAtTime(p.tone, Math.max(p.t0, ctx.currentTime), p.dur * 0.3);
    }
    if (this.host.muted && this.live) return;
    for (const e of p.events) {
      const n = this.stems.get(e.stem);
      if (!n) continue;
      const end = e.t + e.dur + 1;
      if (!this.budget.admit(e.t, end, PRIORITY[n.role] ?? 1)) {
        this.dropped++;
        continue;
      }
      const dest = n.inputs[n.next++ % n.inputs.length];
      this.voices!.play(e, dest);
    }
  }

  private renderSting(name: StingName, t: number, until: number, paletteId: string, tempo: number) {
    const ctx = this.ctx!;
    const pal = PALETTES[paletteId] ?? PALETTES.archive;
    const s = composeSting(name, { palette: pal, tempo, tier: this.conductor.tier });
    if (this.beds) {
      for (const b of [this.beds.near, this.beds.far]) {
        b.duck.gain.cancelScheduledValues(t);
        b.duck.gain.setTargetAtTime(s.duck, t - 0.02, 0.06);
        // a breakthrough hands over to explore on the bar line; other stings let the bed back in as they fade
        if (name === 'breakthrough') b.duck.gain.setTargetAtTime(1, until, 0.25);
        else b.duck.gain.setTargetAtTime(1, Math.max(until, t + s.dur * 0.6), 0.5);
      }
    }
    if (this.host.muted && this.live) return;
    for (const e of s.events) {
      if (!this.budget.admit(t + e.t, t + e.t + e.dur + 1, 3)) continue;
      this.voices!.play({ ...e, t: t + e.t }, this.stingBus!);
    }
  }
}
