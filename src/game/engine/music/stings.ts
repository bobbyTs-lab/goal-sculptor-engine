/**
 * CHRONICLE music: stings. Short cues built from the motifs, voiced in the
 * key that is sounding, so they belong to the score rather than interrupt it.
 * Pure: returns events with times relative to the sting's start.
 */
import type { Chord, Motif } from './theory';
import { chordDegrees, degToMidi, timeline, voiceChord, transpose } from './theory';
import type { Palette, PercPiece, VoiceId } from './palettes';
import { AGE_CELLS, ARCHIVE, BREAKTHROUGH, BREAKTHROUGH_CADENCE, DISCOVERY, FINAL_EXAM, UNCERTAINTY, UNCERTAIN_CADENCE, expertiseMotif } from './motifs';
import { registerBase } from './patterns';

export type StingName = 'discovery' | 'breakthrough' | 'uncertainty' | 'archive' | 'contradiction' | 'resolved' | 'expertise' | 'chapter' | 'age' | 'final' | 'viva-pass' | 'viva-fail' | 'sealed';
export const STINGS: StingName[] = ['discovery', 'breakthrough', 'uncertainty', 'archive', 'contradiction', 'resolved', 'expertise', 'chapter', 'age', 'final', 'viva-pass', 'viva-fail', 'sealed'];

export interface StingEvent {
  t: number;
  dur: number;
  voice: VoiceId;
  midi: number;
  vel: number;
  piece?: PercPiece;
  shape?: 'swell';
}

export interface Sting {
  name: StingName;
  events: StingEvent[];
  /** Length in seconds (without the ring-out). */
  dur: number;
  /** Bed level while the sting plays (1 = no duck). */
  duck: number;
}

/** Level trims for the fullest stings (measured: they peaked near -1.5 dBFS over a quiet bed). */
const STING_GAIN: Partial<Record<StingName, number>> = { breakthrough: 0.7, final: 0.8, 'viva-pass': 0.8, chapter: 0.85, sealed: 0.85 };

export interface StingCtx {
  palette: Palette;
  tempo: number;
  tier?: number;
}

export function composeSting(name: StingName, ctx: StingCtx): Sting {
  const P = ctx.palette;
  const mode = P.mode;
  const step = 30 / ctx.tempo;
  const beat = step * 2;
  const ev: StingEvent[] = [];
  const hi = registerBase(P.root, 72);
  const mid = registerBase(P.root, 60);
  const low = registerBase(P.root, 36);
  const melody = (m: Motif, base: number, voice: VoiceId, at = 0, vel = 0.7, unit = step) => {
    for (const { note, at: a } of timeline(m)) {
      if (note.rest) continue;
      ev.push({ t: at + a * unit, dur: note.dur * unit, voice, midi: degToMidi(base, mode, note.deg, note.acc ?? 0), vel: (note.vel ?? 0.8) * vel });
    }
  };
  const chord = (c: Chord, at: number, dur: number, voice: VoiceId, vel = 0.45, lo = 50, hiR = 74, shape?: 'swell') => {
    const v = voiceChord(c, P.root, mode, lo, hiR, undefined, 4);
    for (const n of v) ev.push({ t: at, dur, voice, midi: n, vel, shape });
    if (c.bass !== undefined || voice === 'strings' || voice === 'choir') ev.push({ t: at, dur, voice: voice === 'choir' ? 'cello' : 'bowedbass', midi: degToMidi(low, mode, c.bass ?? c.root), vel: vel * 0.9 });
  };
  const gliss = (from: number, count: number, at: number, span: number, voice: VoiceId, vel = 0.4) => {
    for (let i = 0; i < count; i++) ev.push({ t: at + (i * span) / count, dur: span, voice, midi: degToMidi(mid, mode, from + i), vel: vel * (0.6 + (0.4 * i) / count) });
  };
  let dur = beat * 2;
  let duck = 0.5;
  switch (name) {
    case 'discovery': {
      melody(DISCOVERY, hi, 'bell', 0, 0.75);
      // a Lydian shimmer: the fourth raised for a moment
      const lyd: Chord = { root: 0, kind: 'add9' };
      chord(lyd, 0, beat * 3, 'glass', 0.32, 60, 84, 'swell');
      ev.push({ t: beat * 1.5, dur: beat * 2, voice: 'glass', midi: degToMidi(mid, mode, 3, mode[3] === 5 ? 1 : 0) + 12, vel: 0.25, shape: 'swell' });
      dur = beat * 3;
      duck = 0.6;
      break;
    }
    case 'breakthrough': {
      gliss(0, 12, 0, beat * 1.5, 'harp', 0.45);
      const [a, b, c] = BREAKTHROUGH_CADENCE;
      chord(a, 0, beat * 2.1, 'strings', 0.42);
      chord(b, beat * 2, beat * 2.1, 'strings', 0.46);
      chord(c, beat * 4, beat * 4.5, 'strings', 0.5);
      chord(c, beat * 4, beat * 4.5, 'choir', 0.36, 57, 81, 'swell');
      melody(BREAKTHROUGH, hi, 'bell', beat * 2, 0.7);
      melody(BREAKTHROUGH, mid + 12, 'strings', beat * 2, 0.45);
      for (let k = 0; k < 8; k++) ev.push({ t: beat * 3 + k * step * 0.5, dur: step, voice: 'timpani', midi: low + 7, vel: 0.15 + k * 0.05 });
      ev.push({ t: beat * 4, dur: beat * 2, voice: 'timpani', midi: low, vel: 0.8 });
      dur = beat * 8;
      duck = 0.22;
      break;
    }
    case 'uncertainty': {
      const [a, b] = UNCERTAIN_CADENCE;
      chord(a, 0, beat * 2.1, 'strings', 0.36);
      chord(b, beat * 2, beat * 4, 'strings', 0.32, 50, 74, 'swell');
      melody(UNCERTAINTY, mid + 12, 'piano', 0, 0.6);
      dur = beat * 6;
      duck = 0.5;
      break;
    }
    case 'archive': {
      melody(ARCHIVE, hi, 'celesta', 0, 0.7);
      chord({ root: 0, kind: 'add9' }, 0, beat * 5, 'strings', 0.3, 48, 72, 'swell');
      dur = beat * 5;
      duck = 0.5;
      break;
    }
    case 'contradiction': {
      ev.push({ t: 0, dur: beat, voice: 'pizz', midi: mid + 6, vel: 0.6 }, { t: 0, dur: beat, voice: 'pizz', midi: mid + 7, vel: 0.6 });
      ev.push({ t: step * 1.5, dur: beat, voice: 'piano', midi: mid, vel: 0.5 }, { t: step * 1.5, dur: beat, voice: 'piano', midi: mid + 6, vel: 0.45 });
      ev.push({ t: step * 3, dur: beat * 2, voice: 'piano', midi: mid, vel: 0.4 }, { t: step * 3, dur: beat * 2, voice: 'piano', midi: mid + 7, vel: 0.35 });
      ev.push({ t: 0, dur: beat, voice: 'perc', midi: 0, vel: 0.5, piece: 'handlo' });
      dur = beat * 2.5;
      duck = 0.6;
      break;
    }
    case 'resolved': {
      gliss(0, 10, 0, beat, 'harp', 0.4);
      chord({ root: 0, kind: 'six9' }, beat * 0.8, beat * 3, 'glass', 0.32, 62, 88, 'swell');
      dur = beat * 3;
      duck = 0.7;
      break;
    }
    case 'expertise': {
      const tier = ctx.tier ?? 0;
      melody(expertiseMotif(tier), hi, tier >= 3 ? 'bell' : 'celesta', 0, 0.7);
      melody(transpose(expertiseMotif(tier), -7), mid, 'piano', step, 0.35);
      chord({ root: 0, kind: tier >= 4 ? 'six9' : 'add9' }, 0, beat * 4, 'strings', 0.28, 50, 74, 'swell');
      dur = beat * 4;
      duck = 0.5;
      break;
    }
    case 'chapter': {
      melody(ARCHIVE.slice(0, 3), hi, 'bell', 0, 0.6, step * 1.5);
      melody(AGE_CELLS[P.id] ?? DISCOVERY, hi, 'strings', beat * 3, 0.45);
      chord({ root: 3, kind: 'add9' }, beat * 3, beat * 2.1, 'strings', 0.36);
      chord({ root: 0, kind: 'add9' }, beat * 5, beat * 4, 'strings', 0.4);
      chord({ root: 0, kind: 'triad' }, beat * 5, beat * 4, 'choir', 0.32, 57, 81, 'swell');
      dur = beat * 8;
      duck = 0.3;
      break;
    }
    case 'age': {
      melody(AGE_CELLS[P.id] ?? ARCHIVE, registerBase(P.root, P.leadRange[0]), P.voices.lead, 0, 0.75);
      ev.push({ t: 0, dur: beat * 6, voice: 'drone', midi: registerBase(P.root, 45), vel: 0.5 }, { t: 0, dur: beat * 6, voice: 'drone', midi: registerBase(P.root, 45) + 7, vel: 0.35 });
      dur = beat * 6;
      duck = 0.4;
      break;
    }
    case 'final': {
      melody(FINAL_EXAM, registerBase(P.root, 48), 'cello', 0, 0.7);
      chord({ root: 0, kind: 'sus4' }, 0, beat * 8, 'choir', 0.3, 55, 79, 'swell');
      ev.push({ t: 0, dur: beat * 2, voice: 'timpani', midi: low, vel: 0.7 });
      ev.push({ t: beat * 4, dur: beat * 2, voice: 'timpani', midi: low, vel: 0.5 });
      dur = beat * 8;
      duck = 0.3;
      break;
    }
    case 'viva-pass': {
      // The only perfect cadence in the score: a dominant seventh with a
      // raised leading note resolving to the tonic with a major third.
      const tonic = registerBase(P.root, 55);
      const dom = [tonic + 7 - 12, tonic + 11, tonic + 14, tonic + 17];
      const home = [tonic - 12, tonic, tonic + 4, tonic + 7, tonic + 12];
      for (const n of dom) ev.push({ t: 0, dur: beat * 2.05, voice: 'strings', midi: n, vel: 0.42 });
      for (const n of home) ev.push({ t: beat * 2, dur: beat * 6, voice: 'strings', midi: n, vel: 0.46 });
      for (const n of home.slice(1)) ev.push({ t: beat * 2, dur: beat * 6, voice: 'choir', midi: n + 12, vel: 0.32, shape: 'swell' });
      // the Archive motif finally closes: 5-4-3-2-1
      [7, 5, 4, 2, 0].forEach((iv, i) => ev.push({ t: beat * 2 + i * step, dur: i === 4 ? beat * 4 : step, voice: 'bell', midi: tonic + 24 + iv, vel: 0.6 }));
      ev.push({ t: 0, dur: beat, voice: 'timpani', midi: low + 7, vel: 0.6 }, { t: beat * 2, dur: beat * 3, voice: 'timpani', midi: low, vel: 0.85 });
      dur = beat * 8;
      duck = 0.15;
      break;
    }
    case 'viva-fail': {
      melody(UNCERTAINTY, mid + 12, 'piano', 0, 0.45);
      chord(UNCERTAIN_CADENCE[1], beat, beat * 4, 'strings', 0.26, 50, 74, 'swell');
      dur = beat * 5;
      duck = 0.5;
      break;
    }
    case 'sealed': {
      const desc: Motif = ARCHIVE.slice(0, 4);
      melody(desc, registerBase(P.root, 43), 'cello', 0, 0.7, step * 1.5);
      melody(desc, registerBase(P.root, 55), 'strings', 0, 0.4, step * 1.5);
      ev.push({ t: step * 9, dur: beat * 2, voice: 'perc', midi: 0, vel: 0.6, piece: 'bigdrum' });
      dur = beat * 6;
      duck = 0.4;
      break;
    }
  }
  ev.sort((a, b) => a.t - b.t);
  const g = STING_GAIN[name] ?? 1;
  if (g !== 1) for (const e of ev) e.vel *= g;
  return { name, events: ev, dur, duck };
}

/** The pitch classes of a sting's final sonority (for tests and the docs). */
export function finalSonority(s: Sting): number[] {
  const end = Math.max(...s.events.map((e) => e.t));
  const last = s.events.filter((e) => e.t >= end - 1e-6 || e.t + e.dur >= s.dur - 1e-3);
  return [...new Set(last.filter((e) => e.voice !== 'perc' && e.voice !== 'timpani').map((e) => ((e.midi % 12) + 12) % 12))].sort((a, b) => a - b);
}

export { chordDegrees };
