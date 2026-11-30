/**
 * CHRONICLE music: the conductor. Pure scheduling logic, no WebAudio.
 *
 * Time is divided into sections (one key, tempo and palette each) and bars.
 * A mood change is applied at the next bar that has not been planned yet:
 * stems the two moods share change level, others fade in or out over the
 * mood's `fadeBars`. A change of key or tempo is a segue: the old section
 * fades over two of its bars while the new one starts a bar later. Bars are
 * planned just ahead of time and returned as timed events plus gain ramps,
 * which the engine renders.
 */
import { hash, rng } from '../rng';
import type { Chord } from './theory';
import { chordDegrees, hasThird } from './theory';
import { ARCHIVE_CADENCE, MODAL_CADENCE, PLAGAL_CADENCE, UNCERTAIN_CADENCE } from './motifs';
import { MOOD_DEFS, stemKey, type Mood, type MoodDef, type StemDef } from './moods';
import { PALETTES, paletteKey, type Palette, type PercPiece, type VoiceId } from './palettes';
import { LETTERS, PHRASE_BARS, colourKind, stemBar, type StemMemory } from './patterns';

export interface TimedEvent {
  t: number;
  dur: number;
  voice: VoiceId;
  midi: number;
  vel: number;
  stem: string;
  piece?: PercPiece;
  glide?: number;
  shape?: 'swell';
}

export interface GainCmd {
  stem: string;
  t0: number;
  g0: number;
  t1: number;
  g1: number;
}

export interface StemSpec {
  id: string;
  def: StemDef;
  voice: VoiceId;
  section: number;
}

export interface BarPlan {
  section: number;
  bar: number;
  t0: number;
  dur: number;
  chord: Chord;
  events: TimedEvent[];
  gains: GainCmd[];
  created: StemSpec[];
  /** Stems whose fade-out has finished; safe to release after `t0` plus tails. */
  removed: string[];
  /** Bed low-pass for this mood, applied from t0. */
  tone: number;
}

interface StemRT {
  id: string;
  key: string;
  def: StemDef;
  voice: VoiceId;
  from: number;
  to: number;
  rampStart: number;
  rampBars: number;
  mem: StemMemory;
  seen?: boolean;
}

export interface Section {
  id: number;
  palette: Palette;
  moodName: Exclude<Mood, 'breakthrough'>;
  mood: MoodDef;
  tempo: number;
  steps: number;
  stepDur: number;
  barDur: number;
  origin: number;
  seed: number;
  nextBar: number;
  endBar: number;
  stems: Map<string, StemRT>;
  breakthroughFrom: number;
  /** Bar where the current phrase grid starts (a breakthrough restarts it). */
  phraseOrigin: number;
}

export interface MoodRequest {
  mood: Mood;
  age?: number | string;
  intensity?: number;
}

export interface StingCue {
  name: string;
  t: number;
  palette: Palette;
  tempo: number;
  /** Bar boundary after which the music returns to full level. */
  until: number;
}

const BREAKTHROUGH_BARS = PHRASE_BARS;

export const stemGainAt = (s: { from: number; to: number; rampStart: number; rampBars: number }, barPos: number) => {
  if (barPos <= s.rampStart) return s.from;
  if (barPos >= s.rampStart + s.rampBars) return s.to;
  return s.from + ((s.to - s.from) * (barPos - s.rampStart)) / s.rampBars;
};

export function intensityScale(d: StemDef, intensity: number) {
  const w = d.intensityWeight ?? 0.4;
  return 1 - w + w * (0.3 + 0.7 * intensity);
}

/** Chord for a bar: the palette's progression, the mood's colour and cadence. */
export function chordFor(sec: Pick<Section, 'palette' | 'mood' | 'seed'>, bar: number): Chord {
  const P = sec.palette;
  const M = sec.mood;
  const phrase = Math.floor(bar / PHRASE_BARS);
  const pb = ((bar % PHRASE_BARS) + PHRASE_BARS) % PHRASE_BARS;
  const prog = P.progs[(phrase + (sec.seed % P.progs.length)) % P.progs.length];
  const R = rng(hash(`${sec.seed}:chord:${bar}`));
  const units = Math.max(1, Math.round(PHRASE_BARS / M.hr));
  const unit = Math.floor(pb / M.hr);
  const n = P.mode.length;
  const cadenceAt = (cad: Chord[]) => (pb >= PHRASE_BARS - cad.length ? cad[pb - (PHRASE_BARS - cad.length)] : null);
  let cad: Chord | null = null;
  switch (M.cadence) {
    case 'cycle':
      if (phrase % 2 === 1) cad = cadenceAt(Math.floor(phrase / 2) % 2 ? MODAL_CADENCE : PLAGAL_CADENCE);
      break;
    case 'uncertain':
      cad = cadenceAt(UNCERTAIN_CADENCE);
      break;
    case 'plagal':
      cad = cadenceAt(PLAGAL_CADENCE);
      break;
    case 'archive':
      cad = cadenceAt(ARCHIVE_CADENCE);
      break;
    case 'pedal':
      if (pb >= PHRASE_BARS - 2) cad = { root: 0, kind: pb === PHRASE_BARS - 1 ? 'open5' : 'sus4' };
      break;
  }
  if (cad) return { ...cad, root: cad.root % n, bass: cad.bass !== undefined ? cad.bass % n : undefined, top: cad.top !== undefined ? cad.top % n : undefined };
  const root = prog[unit % prog.length] % n;
  const kind = colourKind(M.colour, root, R);
  const chord: Chord = { root, kind };
  if (M.cadence === 'pedal') chord.bass = 0;
  // the last chord of an open phrase hangs on a suspension
  if (M.cadence === 'cycle' && phrase % 2 === 0 && unit === units - 1 && pb === PHRASE_BARS - 1) chord.kind = 'sus4';
  return chord;
}

export class Conductor {
  sections: Section[] = [];
  mood: Mood | null = null;
  ageKey: string | null = null;
  intensity = 0.6;
  tier = 0;
  private seed: number;
  private counter = 0;
  private pending: (MoodRequest & { now: number; breakthrough?: boolean }) | null = null;
  /** Phrase-local bar index for a section bar. */
  local(s: Section, bar: number) {
    return bar - s.phraseOrigin;
  }
  private stopping = false;

  constructor(seed = 1) {
    this.seed = seed >>> 0;
  }

  get current(): Section | null {
    return this.sections[this.sections.length - 1] ?? null;
  }

  get playing(): boolean {
    return this.sections.length > 0 && !this.stopping;
  }

  /** Resolve the palette a mood would play in. */
  paletteFor(mood: Exclude<Mood, 'breakthrough'>, age?: number | string): Palette {
    const def = MOOD_DEFS[mood];
    if (def.palette !== 'age') return PALETTES[def.palette];
    const key = paletteKey(age ?? undefined) ?? this.ageKey ?? 'archive';
    return PALETTES[key] ?? PALETTES.archive;
  }

  /**
   * Request a mood. Returns a sting cue for 'breakthrough' (which then
   * resolves into 'explore'), otherwise null.
   */
  setMood(req: MoodRequest, now: number): StingCue | null {
    if (req.intensity !== undefined) this.intensity = Math.max(0, Math.min(1, req.intensity));
    const key = paletteKey(req.age ?? undefined);
    if (key && key !== 'archive') this.ageKey = key;
    this.stopping = false;
    if (req.mood === 'breakthrough') {
      const cur = this.current;
      const palette = cur ? cur.palette : this.paletteFor('explore', req.age);
      const tempo = cur ? cur.tempo : palette.tempo;
      const t = this.nextStep(now);
      const beat = 60 / tempo;
      // the sting's tonic chord arrives four beats in; explore enters on the next bar line
      const tonicAt = t + beat * 4;
      const until = cur ? this.barTime(cur, Math.ceil((tonicAt - cur.origin) / cur.barDur - 0.02)) : tonicAt;
      this.pending = { mood: 'explore', age: req.age ?? (cur && cur.palette.id !== 'archive' && cur.palette.id !== 'viva' ? cur.palette.id : undefined), intensity: req.intensity, now: until - 0.01, breakthrough: true };
      this.mood = 'breakthrough';
      if (!cur) this.applyPending(now);
      return { name: 'breakthrough', t, palette, tempo, until };
    }
    this.pending = { ...req, now };
    this.mood = req.mood;
    if (!this.current) this.applyPending(now);
    return null;
  }

  setIntensity(v: number, now: number) {
    if (!this.mood || this.mood === 'breakthrough') {
      this.intensity = Math.max(0, Math.min(1, v));
      return;
    }
    this.setMood({ mood: this.mood, intensity: v }, now);
  }

  setTier(t: number) {
    this.tier = Math.max(0, Math.min(4, Math.round(t)));
  }

  /** Fade everything out over one bar from the next boundary. */
  stop(now: number) {
    this.pending = null;
    this.mood = null;
    this.stopping = true;
    for (const s of this.sections) {
      const b = Math.max(s.nextBar, this.barIndexAt(s, now) + 1);
      for (const st of s.stems.values()) this.retarget(s, st, 0, b, 1);
      s.endBar = Math.min(s.endBar, b + 1);
    }
  }

  /** Drop all state immediately (no fade). */
  reset() {
    this.sections = [];
    this.pending = null;
    this.mood = null;
    this.stopping = false;
  }

  barTime(s: Section, bar: number) {
    return s.origin + bar * s.barDur;
  }

  barIndexAt(s: Section, t: number) {
    return Math.floor((t - s.origin) / s.barDur);
  }

  /** The next eighth-note boundary of the current section (for stings). */
  nextStep(now: number): number {
    const s = this.current;
    const t = now + 0.04;
    if (!s) return t;
    const k = Math.ceil((t - s.origin) / s.stepDur);
    return s.origin + Math.max(0, k) * s.stepDur;
  }

  /** The harmony now sounding: for UI sounds and stings. */
  harmonyAt(t: number): { palette: Palette; chord: Chord; tempo: number } {
    const s = this.current;
    if (!s) return { palette: PALETTES.archive, chord: { root: 0, kind: 'add9' }, tempo: PALETTES.archive.tempo };
    const bar = Math.max(0, this.barIndexAt(s, t));
    return { palette: s.palette, chord: chordFor(s, this.local(s, bar)), tempo: s.tempo };
  }

  private newSection(palette: Palette, moodName: Exclude<Mood, 'breakthrough'>, origin: number): Section {
    const mood = MOOD_DEFS[moodName];
    const tempo = palette.tempo * mood.tempo;
    const stepDur = 30 / tempo;
    const steps = palette.meter * 2;
    const id = ++this.counter;
    return {
      id,
      palette,
      moodName,
      mood,
      tempo,
      steps,
      stepDur,
      barDur: stepDur * steps,
      origin,
      seed: hash(`${this.seed}:${id}:${palette.id}`),
      nextBar: 0,
      endBar: Infinity,
      stems: new Map(),
      breakthroughFrom: -1,
      phraseOrigin: 0,
    };
  }

  private retarget(s: Section, st: StemRT, to: number, bar: number, bars: number) {
    st.from = stemGainAt(st, bar);
    st.to = to;
    st.rampStart = bar;
    st.rampBars = Math.max(0.001, bars);
  }

  private stemsFor(s: Section, def: MoodDef): { key: string; d: StemDef; voice: VoiceId; gain: number }[] {
    return def.stems.map((d) => {
      const voice: VoiceId = d.voice.startsWith('@') ? s.palette.voices[d.voice.slice(1) as keyof Palette['voices']] : (d.voice as VoiceId);
      return { key: stemKey(d, voice), d, voice, gain: d.gain * intensityScale(d, this.intensity) };
    });
  }

  /** Apply the mood to section `s` from bar `bar`. */
  private applyMood(s: Section, moodName: Exclude<Mood, 'breakthrough'>, bar: number, fadeBars?: number) {
    const def = MOOD_DEFS[moodName];
    const fade = fadeBars ?? def.fadeBars;
    const want = this.stemsFor(s, def);
    const keys = new Set(want.map((w) => w.key));
    for (const st of s.stems.values()) if (!keys.has(st.key)) this.retarget(s, st, 0, bar, fade);
    for (const w of want) {
      const id = `${s.id}/${w.key}`;
      const st = s.stems.get(id);
      if (st) {
        st.def = w.d;
        this.retarget(s, st, w.gain, bar, st.to === w.gain ? 0.001 : fade);
      } else {
        s.stems.set(id, { id, key: w.key, def: w.d, voice: w.voice, from: 0, to: w.gain, rampStart: bar, rampBars: fade, mem: {} });
      }
    }
    s.moodName = moodName;
    s.mood = def;
  }

  private applyPending(now: number) {
    const p = this.pending;
    if (!p) return;
    this.pending = null;
    const moodName = (p.mood === 'breakthrough' ? 'explore' : p.mood) as Exclude<Mood, 'breakthrough'>;
    this.mood = moodName;
    const palette = this.paletteFor(moodName, p.age);
    const tempo = palette.tempo * MOOD_DEFS[moodName].tempo;
    const cur = this.current;
    if (!cur) {
      const s = this.newSection(palette, moodName, now + 0.1);
      this.applyMood(s, moodName, 0, p.breakthrough ? 1 : Math.max(1, MOOD_DEFS[moodName].fadeBars));
      if (p.breakthrough) s.breakthroughFrom = 0;
      this.sections.push(s);
      return;
    }
    if (cur.nextBar === 0) {
      // nothing of the current section has been planned yet: replace it
      // rather than chaining another segue a bar later
      this.sections.pop();
      const s = this.newSection(palette, moodName, cur.origin);
      this.applyMood(s, moodName, 0, 1);
      if (p.breakthrough) s.breakthroughFrom = 0;
      this.sections.push(s);
      return;
    }
    const b = cur.nextBar;
    if (cur.palette.id === palette.id && Math.abs(cur.tempo - tempo) < 0.5) {
      // a request after stop() revives the section that was fading out
      cur.endBar = Infinity;
      this.applyMood(cur, moodName, b, p.breakthrough ? 1 : undefined);
      if (p.breakthrough) {
        // the resolution starts a new phrase on the tonic
        cur.breakthroughFrom = b;
        cur.phraseOrigin = b;
      }
      return;
    }
    // segue: the old section fades over two bars; the new one enters a bar later.
    // Anything still fading from an earlier segue is cut short (one bar).
    for (const older of this.sections) {
      if (older === cur) continue;
      const ob = older.nextBar;
      for (const st of older.stems.values()) if (st.to !== 0 || st.rampStart + st.rampBars > ob + 1) this.retarget(older, st, 0, ob, 1);
      older.endBar = Math.min(older.endBar, ob + 1);
    }
    for (const st of cur.stems.values()) this.retarget(cur, st, 0, b, 2);
    cur.endBar = b + 2;
    const s = this.newSection(palette, moodName, this.barTime(cur, b + 1));
    this.applyMood(s, moodName, 0, 1);
    if (p.breakthrough) s.breakthroughFrom = 0;
    this.sections.push(s);
  }

  /** Plan every bar that starts before `until`. */
  planUntil(until: number): BarPlan[] {
    const out: BarPlan[] = [];
    for (let guard = 0; guard < 512; guard++) {
      const cur = this.current;
      if (this.pending && cur && this.barTime(cur, cur.nextBar) >= this.pending.now) this.applyPending(this.pending.now);
      let pick: Section | null = null;
      for (const s of this.sections) {
        if (s.nextBar >= s.endBar) continue;
        const t = this.barTime(s, s.nextBar);
        if (t < until && (!pick || t < this.barTime(pick, pick.nextBar))) pick = s;
      }
      if (!pick) break;
      out.push(this.planBar(pick));
    }
    // a section that has played its last bar releases whatever stems remain
    for (const s of this.sections) {
      if (s.nextBar < s.endBar || !s.stems.size) continue;
      const t0 = this.barTime(s, s.nextBar);
      out.push({ section: s.id, bar: s.nextBar, t0, dur: 0, chord: { root: 0, kind: 'open5' }, events: [], gains: [], created: [], removed: [...s.stems.keys()], tone: s.mood.tone });
      s.stems.clear();
    }
    this.sections = this.sections.filter((s) => s.nextBar < s.endBar);
    return out;
  }

  private planBar(s: Section): BarPlan {
    const bar = s.nextBar++;
    const t0 = this.barTime(s, bar);
    const lb = this.local(s, bar);
    const chord = chordFor(s, lb);
    const next = chordFor(s, lb + 1);
    const pb = ((lb % PHRASE_BARS) + PHRASE_BARS) % PHRASE_BARS;
    const hr = s.mood.hr;
    const chordStart = pb % hr === 0 || bar === 0 || s.stems.size === 0;
    const plan: BarPlan = { section: s.id, bar, t0, dur: s.barDur, chord, events: [], gains: [], created: [], removed: [], tone: s.mood.tone };
    const bt = s.breakthroughFrom >= 0 && bar - s.breakthroughFrom < BREAKTHROUGH_BARS && bar >= s.breakthroughFrom ? bar - s.breakthroughFrom : -1;
    const phrase = Math.floor(lb / PHRASE_BARS);
    const letter = LETTERS[((phrase % LETTERS.length) + LETTERS.length) % LETTERS.length];
    const swing = s.palette.swing ?? 0;
    for (const st of [...s.stems.values()]) {
      const g0 = stemGainAt(st, bar);
      const g1 = stemGainAt(st, bar + 1);
      if (st.to === 0 && bar >= st.rampStart + st.rampBars) {
        s.stems.delete(st.id);
        plan.removed.push(st.id);
        continue;
      }
      if (!st.seen) {
        st.seen = true;
        plan.created.push({ id: st.id, def: st.def, voice: st.voice, section: s.id });
      }
      if (g0 !== g1 || bar === st.rampStart || bar === 0) plan.gains.push({ stem: st.id, t0, g0, t1: t0 + s.barDur, g1 });
      if (g0 <= 0.001 && g1 <= 0.001) continue;
      const R = rng(hash(`${s.seed}:${bar}:${st.key}`));
      const evs = stemBar(st.def, st.voice, { palette: s.palette, mood: s.mood, moodName: s.moodName, bar, phraseBar: pb, phrase, letter, steps: s.steps, chord, nextChord: next, chordStart: chordStart || (st.from === 0 && st.rampStart === bar), chordBars: Math.min(hr - (pb % hr), PHRASE_BARS - pb) || 1, intensity: this.intensity, tier: this.tier, breakthroughBar: bt, R }, st.mem);
      for (const e of evs) {
        const swung = swing && Math.abs(e.step % 2 - 1) < 1e-6 ? e.step + swing * 2 : e.step;
        const voice: VoiceId = e.piece ? 'perc' : st.def.role === 'perc' && s.palette.kit === 'timpani' ? 'timpani' : st.voice;
        plan.events.push({ t: t0 + swung * s.stepDur, dur: e.dur * s.stepDur, voice, midi: e.midi, vel: e.vel, stem: st.id, piece: e.piece, glide: e.glide, shape: e.shape });
      }
    }
    plan.events.sort((a, b) => a.t - b.t);
    return plan;
  }
}

/** True when a chord resolves fully (has a third and its bass is the tonic). */
export function resolvesFully(c: Chord, mode: readonly number[]): boolean {
  return (c.bass ?? c.root) % mode.length === 0 && c.root % mode.length === 0 && hasThird(c, mode);
}

export { chordDegrees };
