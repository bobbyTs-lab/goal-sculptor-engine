/**
 * CHRONICLE music: pure pitch, motif and chord logic (no WebAudio).
 *
 * Motifs are written in scale degrees (0 = tonic) and durations in steps
 * (one step = one eighth note), so the same cell can be realised in any
 * Age's mode and transformed (transposed, inverted, ornamented...) while
 * staying recognisable. See docs/CHRONICLE-AUDIO.md.
 */
import type { Rng } from '../rng';

export type ModeSteps = readonly number[];

export interface MNote {
  /** Scale degree, 0 = tonic. May be negative or beyond the octave. */
  deg: number;
  /** Length in steps (eighth notes). */
  dur: number;
  /** Chromatic inflection in semitones (e.g. +1 for a Lydian-raised 4th). */
  acc?: number;
  /** Rest instead of a note. */
  rest?: boolean;
  /** Relative loudness 0–1 (default 0.8). */
  vel?: number;
}

export type Motif = MNote[];

export const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/** MIDI pitch of a scale degree in a mode rooted on `root`. */
export function degToMidi(root: number, mode: ModeSteps, deg: number, acc = 0): number {
  const n = mode.length;
  const oct = Math.floor(deg / n);
  const i = ((deg % n) + n) % n;
  return root + oct * 12 + mode[i] + acc;
}

/** Nearest scale degree to a MIDI pitch (ties go down). */
export function midiToDeg(root: number, mode: ModeSteps, midi: number): number {
  const n = mode.length;
  let best = 0;
  let bestD = Infinity;
  const base = Math.floor((midi - root) / 12) * n;
  for (let d = base - n; d <= base + 2 * n; d++) {
    const dist = Math.abs(degToMidi(root, mode, d) - midi);
    if (dist < bestD) {
      bestD = dist;
      best = d;
    }
  }
  return best;
}

/* ----------------------------- transforms ----------------------------- */

const copy = (m: Motif): Motif => m.map((x) => ({ ...x }));

export const totalDur = (m: Motif) => m.reduce((s, x) => s + x.dur, 0);
export const sounding = (m: Motif) => m.filter((x) => !x.rest);

/** Diatonic transposition by `steps` scale degrees. */
export function transpose(m: Motif, steps: number): Motif {
  return copy(m).map((x) => (x.rest ? x : { ...x, deg: x.deg + steps }));
}

/** Mirror inversion about `axis` (default: the first sounding degree). */
export function invert(m: Motif, axis?: number): Motif {
  const a = axis ?? sounding(m)[0]?.deg ?? 0;
  return copy(m).map((x) => (x.rest ? x : { ...x, deg: 2 * a - x.deg, acc: x.acc ? -x.acc : undefined }));
}

/** Reverse the order of notes (each note keeps its own duration). */
export function retrograde(m: Motif): Motif {
  return copy(m).reverse();
}

/** Multiply every duration by k (augmentation). */
export function augment(m: Motif, k = 2): Motif {
  return copy(m).map((x) => ({ ...x, dur: x.dur * k }));
}

/** Divide every duration by k (diminution), never below half a step. */
export function diminish(m: Motif, k = 2): Motif {
  return copy(m).map((x) => ({ ...x, dur: Math.max(0.5, x.dur / k) }));
}

/** A slice of the motif (counting notes, rests included). */
export function fragment(m: Motif, start: number, len: number): Motif {
  return copy(m).slice(start, start + len);
}

/** The motif followed by copies transposed by `step`, `2*step`, ... */
export function sequence(m: Motif, step: number, times: number): Motif {
  const out: Motif = [];
  for (let i = 0; i < times; i++) out.push(...transpose(m, step * i));
  return out;
}

export function concat(...ms: Motif[]): Motif {
  return ms.flatMap(copy);
}

/** Pad with a rest (or trim) to exactly `len` steps. */
export function fit(m: Motif, len: number): Motif {
  const out: Motif = [];
  let t = 0;
  for (const x of m) {
    if (t >= len) break;
    const d = Math.min(x.dur, len - t);
    out.push({ ...x, dur: d });
    t += d;
  }
  if (t < len) out.push({ deg: 0, dur: len - t, rest: true });
  return out;
}

/** Shift the onset by `steps` (a leading rest), keeping the total length. */
export function displace(m: Motif, steps: number): Motif {
  if (steps <= 0) return copy(m);
  const len = totalDur(m);
  return fit([{ deg: 0, dur: steps, rest: true }, ...copy(m)], len);
}

/**
 * Ornament a motif. Level 0 returns it unchanged. Level 1 fills leaps of a
 * third or more with a passing tone; level 2 adds a lower-neighbour turn on
 * long notes; level 3 adds an anticipation of the next note. Ornaments split
 * existing durations, so the motif keeps its length and its skeleton.
 */
export function ornament(m: Motif, level: number, R?: Rng): Motif {
  if (level <= 0) return copy(m);
  const src = copy(m);
  const out: Motif = [];
  for (let i = 0; i < src.length; i++) {
    const x = src[i];
    const next = src.slice(i + 1).find((n) => !n.rest);
    if (x.rest) {
      out.push(x);
      continue;
    }
    const leap = next ? next.deg - x.deg : 0;
    const take = (p: number) => (R ? R.chance(p) : true);
    if (level >= 3 && next && x.dur >= 2 && Math.abs(leap) >= 1 && take(0.5)) {
      // anticipation: the last half-step of this note already sounds the next
      out.push({ ...x, dur: x.dur - 0.5 });
      out.push({ deg: next.deg, dur: 0.5, acc: next.acc, vel: (x.vel ?? 0.8) * 0.7 });
      continue;
    }
    if (level >= 2 && x.dur >= 3 && take(0.7)) {
      // turn: note, lower neighbour, note
      out.push({ ...x, dur: 1 });
      out.push({ deg: x.deg - 1, dur: 0.5, vel: (x.vel ?? 0.8) * 0.75 });
      out.push({ ...x, dur: x.dur - 1.5 });
      continue;
    }
    if (next && Math.abs(leap) >= 2 && x.dur >= 2 && take(0.8)) {
      // passing tone halfway towards the next note
      const pass = x.deg + Math.sign(leap) * Math.floor(Math.abs(leap) / 2);
      out.push({ ...x, dur: x.dur - 1 });
      out.push({ deg: pass, dur: 1, vel: (x.vel ?? 0.8) * 0.8 });
      continue;
    }
    out.push(x);
  }
  return out;
}

/** Onset times (in steps) of each note. */
export function timeline(m: Motif): { note: MNote; at: number }[] {
  let t = 0;
  return m.map((note) => {
    const r = { note, at: t };
    t += note.dur;
    return r;
  });
}

/** Signs of successive intervals: the motif's melodic contour. */
export function contour(m: Motif): number[] {
  const s = sounding(m);
  const out: number[] = [];
  for (let i = 1; i < s.length; i++) out.push(Math.sign(s[i].deg - s[i - 1].deg));
  return out;
}

/** A rough complexity score: notes, distinct degrees, rhythmic values, leaps. */
export function complexity(m: Motif): number {
  const s = sounding(m);
  const degs = new Set(s.map((x) => x.deg));
  const durs = new Set(s.map((x) => x.dur));
  let leaps = 0;
  for (let i = 1; i < s.length; i++) if (Math.abs(s[i].deg - s[i - 1].deg) >= 2) leaps++;
  return s.length + degs.size * 1.5 + durs.size + leaps * 0.5;
}

/* ------------------------------- chords ------------------------------- */

export type ChordKind = 'triad' | 'add9' | 'open5' | 'sus2' | 'sus4' | 'quartal' | 'seventh' | 'six9' | 'add2no3';

/**
 * Intervals (in semitones above the chord root) each chord kind aims for.
 * They are snapped to the nearest tone of the mode, so chords stay diatonic
 * in every Age: a 'triad' is major in one mode and minor in another.
 */
const KIND_TARGETS: Record<ChordKind, number[]> = {
  triad: [0, 3.5, 7],
  add9: [0, 3.5, 7, 14],
  open5: [0, 7, 12],
  sus2: [0, 2, 7],
  sus4: [0, 5, 7],
  quartal: [0, 5, 10],
  seventh: [0, 3.5, 7, 10.5],
  six9: [0, 3.5, 7, 9, 14],
  add2no3: [0, 7, 14],
};

export interface Chord {
  /** Root as a scale degree. */
  root: number;
  kind: ChordKind;
  /** Bass degree when it differs from the root (inversion or pedal). */
  bass?: number;
  /** Degree the top voice must take (e.g. the second in an unresolved close). */
  top?: number;
}

/** The chord's tones as scale degrees (relative to the tonic), lowest first. */
export function chordDegrees(c: Chord, mode: ModeSteps): number[] {
  const n = mode.length;
  const out: number[] = [];
  for (const target of KIND_TARGETS[c.kind]) {
    let best = c.root;
    let bestD = Infinity;
    for (let d = c.root; d <= c.root + 2 * n + 1; d++) {
      const semis = degToMidi(0, mode, d) - degToMidi(0, mode, c.root);
      const dist = Math.abs(semis - target);
      if (dist < bestD - 1e-9) {
        bestD = dist;
        best = d;
      }
    }
    if (!out.includes(best)) out.push(best);
  }
  return out;
}

/** Does the chord contain a third above its root (a "resolved" colour)? */
export function hasThird(c: Chord, mode: ModeSteps): boolean {
  const r = degToMidi(0, mode, c.root);
  return chordDegrees(c, mode).some((d) => {
    const iv = (((degToMidi(0, mode, d) - r) % 12) + 12) % 12;
    return iv === 3 || iv === 4;
  });
}

/**
 * Voice a chord in [low, high] with smooth voice leading from `prev`.
 * Tries every rotation in a few octaves and keeps the one that moves least,
 * with a penalty for muddy close intervals in the low register.
 */
export function voiceChord(c: Chord, root: number, mode: ModeSteps, low: number, high: number, prev?: number[], maxVoices = 4): number[] {
  const degs = chordDegrees(c, mode).slice(0, maxVoices);
  const pcs = degs.map((d) => degToMidi(root, mode, d));
  let best: number[] = [];
  let bestScore = Infinity;
  const centre = prev && prev.length ? prev.reduce((a, b) => a + b, 0) / prev.length : (low + high) / 2;
  for (let rot = 0; rot < pcs.length; rot++) {
    for (let oct = -3; oct <= 3; oct++) {
      const v: number[] = [];
      let last = -Infinity;
      for (let i = 0; i < pcs.length; i++) {
        let p = pcs[(i + rot) % pcs.length] + oct * 12;
        while (p <= last) p += 12;
        v.push(p);
        last = p;
      }
      if (v[0] < low || v[v.length - 1] > high) continue;
      let score = 0;
      if (c.top !== undefined && (((v[v.length - 1] - degToMidi(root, mode, c.top)) % 12) + 12) % 12 !== 0) score += 1000;
      if (prev && prev.length) {
        const sp = [...prev].sort((a, b) => a - b);
        for (let i = 0; i < v.length; i++) score += Math.abs(v[i] - sp[Math.min(i, sp.length - 1)]);
      } else {
        score += Math.abs(v.reduce((a, b) => a + b, 0) / v.length - centre) * 2;
      }
      for (let i = 1; i < v.length; i++) if (v[i] - v[i - 1] < 3 && v[i - 1] < 55) score += 6;
      if (score < bestScore) {
        bestScore = score;
        best = v;
      }
    }
  }
  if (!best.length) {
    // register too narrow: stack upwards from `low`
    let p = low;
    best = pcs.map((pc) => {
      let q = pc;
      while (q < p) q += 12;
      p = q + 1;
      return q;
    });
  }
  return best;
}

/** Pitch classes (0–11) of a set of MIDI notes. */
export const pcsOf = (notes: number[]) => [...new Set(notes.map((n) => ((n % 12) + 12) % 12))].sort((a, b) => a - b);
