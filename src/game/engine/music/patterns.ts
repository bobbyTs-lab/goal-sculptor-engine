/**
 * CHRONICLE music: pattern generators. Each stem style turns the bar's
 * harmony, the phrase position and the motifs into note events (in steps
 * within the bar). Pure and deterministic given the Rng.
 */
import type { Rng } from '../rng';
import type { Chord, Motif } from './theory';
import { augment, chordDegrees, concat, degToMidi, diminish, fit, fragment, invert, ornament, retrograde, timeline, transpose, voiceChord, displace } from './theory';
import type { Palette, PercPiece, VoiceId } from './palettes';
import type { Colour, Mood, MoodDef, StemDef } from './moods';
import { AGE_CELLS, ARCHIVE, BREAKTHROUGH, DISCOVERY, FINAL_EXAM, UNCERTAINTY, expertiseMotif } from './motifs';

export interface PEvent {
  step: number;
  dur: number;
  midi: number;
  vel: number;
  piece?: PercPiece;
  /** Slide into the note from this many semitones away. */
  glide?: number;
  shape?: 'swell';
}

export type SectionLetter = 'A' | 'A2' | 'B' | 'A3';

export interface BarCtx {
  palette: Palette;
  mood: MoodDef;
  moodName: Mood;
  bar: number;
  /** Bar within the 8-bar phrase (0–7). */
  phraseBar: number;
  phrase: number;
  letter: SectionLetter;
  steps: number;
  chord: Chord;
  nextChord: Chord;
  /** First bar of a chord. */
  chordStart: boolean;
  /** Bars the current chord lasts from here. */
  chordBars: number;
  intensity: number;
  tier: number;
  /** Bars into a post-breakthrough phrase, or -1. */
  breakthroughBar: number;
  R: Rng;
}

export interface StemMemory {
  prev?: number[];
  plan?: { key: string; notes: { at: number; dur: number; deg: number; acc?: number; vel: number }[] };
  lastMidi?: number;
}

export const PHRASE_BARS = 8;
export const LETTERS: SectionLetter[] = ['A', 'A2', 'B', 'A3'];

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

/** Octave-shift `root` so a voice's tonic sits inside [lo, hi). */
export function registerBase(root: number, lo: number): number {
  let b = root;
  while (b < lo) b += 12;
  while (b >= lo + 12) b -= 12;
  return b;
}

/* --------------------------- harmonic colour -------------------------- */

export function colourKind(colour: Colour, root: number, R: Rng): Chord['kind'] {
  const tonic = root % 7 === 0 || root === 0;
  switch (colour) {
    case 'bright':
      return tonic ? 'add9' : R.chance(0.25) ? 'add9' : 'triad';
    case 'inquiry':
      return tonic ? 'sus2' : R.chance(0.5) ? 'sus4' : 'quartal';
    case 'still':
      return tonic ? 'add9' : 'open5';
    case 'process':
      return tonic ? 'add2no3' : 'quartal';
    case 'chamber':
      return tonic ? 'triad' : 'seventh';
    case 'tension':
      return tonic ? 'open5' : 'sus4';
    case 'hall':
      return tonic ? 'six9' : 'add9';
  }
}

/* ------------------------------ phrase plans ------------------------------ */

/** The lead's 8-bar phrase for a style, as a motif covering 8 bars. */
export function leadPhrase(style: StemDef['style'], ctx: Pick<BarCtx, 'palette' | 'letter' | 'phrase' | 'steps' | 'intensity' | 'tier' | 'breakthroughBar'>, R: Rng): Motif {
  const S = ctx.steps;
  const two = 2 * S;
  const cell = AGE_CELLS[ctx.palette.id] ?? ARCHIVE;
  const orn = ctx.intensity > 0.7 ? 2 : ctx.intensity > 0.35 ? 1 : 0;
  const rest = (n: number): Motif => [{ deg: 0, dur: n, rest: true }];
  if (ctx.breakthroughBar >= 0 && (style === 'theme' || style === 'fragments' || style === 'motto')) {
    // Discovery answered: the Breakthrough motif broadened, then the Age cell high and full
    return concat(
      fit(augment(BREAKTHROUGH, 2), two * 2),
      fit(ornament(transpose(cell, 7), orn), two),
      fit([{ deg: 9, dur: 2 }, { deg: 8, dur: 2 }, { deg: 7, dur: S * 2 - 4 }], two),
    );
  }
  switch (style) {
    case 'theme': {
      if (ctx.letter === 'B') {
        return concat(
          fit(transpose(retrograde(cell), 4), two),
          rest(two),
          fit(augment(fragment(cell, 0, 3), 2), two),
          fit(ornament(invert(DISCOVERY, 4), orn), two),
        );
      }
      const varied = ctx.letter === 'A2' ? ornament(cell, Math.max(1, orn), R) : ctx.letter === 'A3' ? ornament(cell, 2, R) : cell;
      const answer = ctx.letter === 'A2' ? invert(cell) : transpose(cell, 2);
      const tail = ctx.letter === 'A3' || ctx.phrase % 2 === 1 ? [{ deg: 1, dur: 2 }, { deg: 0, dur: S * 2 - 2 }] : [{ deg: 2, dur: 2 }, { deg: 1, dur: S * 2 - 2 }];
      return concat(fit(varied, two), fit(answer, two), fit(ornament(transpose(DISCOVERY, ctx.letter === 'A2' ? 2 : 0), orn), two), fit(concat(fragment(cell, 0, 2), tail), two));
    }
    case 'fragments': {
      const dens = ctx.intensity;
      return concat(
        rest(S),
        fit(displace(fragment(DISCOVERY, 0, 2), 2), S),
        rest(S),
        dens > 0.3 ? fit(fragment(cell, 0, 3), S) : rest(S),
        rest(S),
        fit(diminish(UNCERTAINTY), S),
        fit(UNCERTAINTY, two),
      );
    }
    case 'answer': {
      // the lead states; the counter (reply) answers in bars 2–3 and 6–7
      return concat(fit(cell, two), rest(two), fit(ornament(transpose(cell, 1), 1), two), rest(two));
    }
    case 'exam': {
      if (ctx.letter === 'B') return concat(fit(augment(UNCERTAINTY, 2), two * 2), fit(invert(fragment(ARCHIVE, 0, 3), 4), two), rest(two));
      return concat(fit(FINAL_EXAM, two * 2), fit(augment(fragment(ARCHIVE, 0, 3)), two), fit([{ deg: 1, dur: S * 2 }], two));
    }
    case 'motto': {
      const head = ctx.letter === 'B' ? transpose(ARCHIVE, 2) : ARCHIVE;
      return concat(fit(augment(head, 1.5), S * 3), rest(S), fit(ornament(DISCOVERY, orn), two), fit(fragment(ARCHIVE, 3, 2), two));
    }
    default:
      return rest(8 * S);
  }
}

/** The counter line's phrase (expertise, reply, canon). */
export function counterPhrase(style: StemDef['style'], ctx: Pick<BarCtx, 'palette' | 'letter' | 'phrase' | 'steps' | 'tier' | 'intensity'>): Motif {
  const S = ctx.steps;
  const two = 2 * S;
  const rest = (n: number): Motif => [{ deg: 0, dur: n, rest: true }];
  const cell = AGE_CELLS[ctx.palette.id] ?? ARCHIVE;
  switch (style) {
    case 'expertise': {
      const ex = expertiseMotif(ctx.tier);
      const len = ctx.tier >= 3 ? two * 2 : two;
      return concat(rest(8 * S - len), fit(ex, len));
    }
    case 'reply':
      return concat(rest(two), fit(invert(cell), two), rest(two), fit(concat(retrograde(fragment(cell, 0, 3)), [{ deg: 0, dur: 4 }]), two));
    case 'canon':
      return concat(rest(S), fit(DISCOVERY, S), rest(S), fit(transpose(DISCOVERY, 2), S), rest(S), fit(UNCERTAINTY, S * 2), rest(S));
    default:
      return rest(8 * S);
  }
}

function phraseNotes(m: Motif): { at: number; dur: number; deg: number; acc?: number; vel: number }[] {
  return timeline(m)
    .filter((x) => !x.note.rest)
    .map((x) => ({ at: x.at, dur: x.note.dur, deg: x.note.deg, acc: x.note.acc, vel: x.note.vel ?? 0.8 }));
}

/* --------------------------------- bars --------------------------------- */

const PLUCKED: VoiceId[] = ['lute', 'harp', 'lyre', 'zither', 'qanun', 'guitar', 'harpsichord', 'pizz', 'piano', 'arp', 'celesta', 'glock', 'bronze', 'gong', 'lithophone', 'marimba', 'slit', 'bell'];
export const isPlucked = (v: VoiceId) => PLUCKED.includes(v);

/** Generate one bar of events for a stem. */
export function stemBar(def: StemDef, voice: VoiceId, ctx: BarCtx, mem: StemMemory): PEvent[] {
  const { palette: P, steps: S, R } = ctx;
  const root = P.root;
  const mode = P.mode;
  const ev: PEvent[] = [];
  const I = ctx.intensity;
  const chordTones = (lo: number, hi: number, max = 4) => {
    const v = voiceChord(ctx.chord, root, mode, lo, hi, mem.prev, max);
    mem.prev = v;
    return v;
  };
  const bassOf = (c: Chord) => {
    const base = registerBase(root, 36);
    return degToMidi(base, mode, c.bass ?? c.root);
  };

  switch (def.role) {
    case 'pad': {
      if (!ctx.chordStart) return ev;
      const dur = ctx.chordBars * S + 0.5;
      if (voice === 'drone') {
        const b = registerBase(root, 45);
        ev.push({ step: 0, dur, midi: b, vel: 0.55 }, { step: 0, dur, midi: b + 7, vel: 0.4 });
        return ev;
      }
      const v = chordTones(52, 77, voice === 'overtone' ? 2 : 4);
      for (const n of v) ev.push({ step: 0, dur, midi: n, vel: 0.5, shape: def.style === 'swell' ? 'swell' : undefined });
      return ev;
    }
    case 'bass': {
      const b = bassOf(ctx.chord);
      const tonic = registerBase(root, 36);
      switch (def.style) {
        case 'root':
          ev.push({ step: 0, dur: I > 0.5 ? S / 2 - 0.3 : S - 0.3, midi: b, vel: 0.75 });
          if (I > 0.5) ev.push({ step: S / 2, dur: S / 2 - 0.3, midi: b + (R.chance(0.6) ? 7 : 12), vel: 0.55 });
          return ev;
        case 'walk': {
          const nb = bassOf(ctx.nextChord);
          const tones = [b, degToMidi(tonic, mode, (ctx.chord.root ?? 0) + 2), degToMidi(tonic, mode, (ctx.chord.root ?? 0) + 4)];
          const beats = S / 2;
          for (let k = 0; k < beats; k++) {
            const last = k === beats - 1;
            const m = last ? nb + (nb > b ? -1 : 1) * (R.chance(0.5) ? 1 : 2) : tones[k % tones.length];
            ev.push({ step: k * 2, dur: 1.8, midi: m, vel: k === 0 ? 0.7 : 0.5 });
          }
          return ev;
        }
        case 'pedal':
          if (ctx.bar % 2 === 0) ev.push({ step: 0, dur: S * 2 - 0.2, midi: tonic, vel: 0.6 });
          return ev;
        case 'ostinato': {
          // 3 + 3 + 2 accents over a tonic pedal; the chord root takes the accents
          const acc = S === 8 ? [0, 3, 6] : [0, 2, 4];
          for (let s = 0; s < S; s++) {
            const a = acc.includes(s);
            if (!a && !R.chance(0.35 + 0.5 * I)) continue;
            ev.push({ step: s, dur: 0.8, midi: a ? b : tonic, vel: a ? 0.8 : 0.4 });
          }
          return ev;
        }
        case 'drone':
          if (ctx.bar % 4 === 0) ev.push({ step: 0, dur: S * 4, midi: tonic, vel: 0.6 }, { step: 0, dur: S * 4, midi: tonic + 7, vel: 0.35 });
          return ev;
      }
      return ev;
    }
    case 'pulse': {
      const v = voiceChord(ctx.chord, root, mode, 55, 81, undefined, 4);
      switch (def.style) {
        case 'arp': {
          if (voice === 'slit') {
            // two tongues a fourth apart, played as an interlocking figure
            const lo = registerBase(root, 50);
            const pat = [0, -1, 1, 0, -1, 1, 0, 1];
            for (let s = 0; s < S; s++) {
              const p = pat[s % pat.length];
              if (p < 0 || (s % 2 && !R.chance(0.4 + 0.5 * I))) continue;
              ev.push({ step: s, dur: 1, midi: p ? lo + 5 : lo, vel: s % 4 === 0 ? 0.75 : 0.5 });
            }
            return ev;
          }
          if (voice === 'bronze') {
            // bell pairs a minor third apart, after two-tone bronze bells
            for (let s = 0; s < S; s += 4) {
              const n = v[(ctx.bar + s / 4) % v.length];
              ev.push({ step: s, dur: 4, midi: n, vel: 0.6 });
              if (R.chance(0.4 + 0.4 * I)) ev.push({ step: s + 2, dur: 3, midi: n + 3, vel: 0.4 });
            }
            return ev;
          }
          const shapes = [
            [0, 1, 2, 3, 2, 1, 0, 1],
            [0, 2, 1, 3, 0, 2, 1, 3],
            [0, 1, 2, 1, 3, 1, 2, 1],
          ];
          const shape = shapes[(ctx.phrase + (ctx.letter === 'B' ? 1 : 0)) % shapes.length];
          const sparse = voice === 'lithophone' || voice === 'marimba' || voice === 'celesta';
          for (let s = 0; s < S; s++) {
            const strong = s % 2 === 0;
            if (sparse && !strong) continue;
            if (!strong && !R.chance(0.45 + 0.5 * I)) continue;
            if (strong && s > 0 && !R.chance(0.7 + 0.3 * I)) continue;
            const n = v[shape[s % shape.length] % v.length];
            ev.push({ step: s, dur: voice === 'harp' || voice === 'zither' ? 3 : 1.5, midi: n, vel: s === 0 ? 0.75 : strong ? 0.58 : 0.42 });
          }
          if (voice === 'lute' && I > 0.45 && R.chance(0.35)) {
            // a tremolo ornament on the last beat, as lutenists decorate long notes
            const n = v[v.length - 1];
            for (let k = 0; k < 4; k++) ev.push({ step: S - 2 + k * 0.5, dur: 0.5, midi: n, vel: 0.35 });
          }
          return ev;
        }
        case 'pizz': {
          const spots = S === 8 ? [0, 3, 6] : [0, 3];
          for (const s of spots) {
            if (s > 0 && !R.chance(0.3 + 0.55 * I)) continue;
            ev.push({ step: s, dur: 1, midi: R.pick(v), vel: s === 0 ? 0.6 : 0.42 });
          }
          return ev;
        }
        case 'process': {
          // additive process: a cell that grows by one note each phrase
          const len = 3 + (ctx.phrase % 4);
          const degs = [0, 2, 4, 1, 5, 3, 6].slice(0, len);
          const pool = chordDegrees(ctx.chord, mode);
          for (let s = 0; s < S; s++) {
            const k = (ctx.bar * S + s) % len;
            const deg = pool[degs[k] % pool.length] + (degs[k] >= pool.length ? 7 : 0);
            const m = degToMidi(registerBase(root, 60), mode, deg);
            ev.push({ step: s, dur: 0.9, midi: m, vel: k === 0 ? 0.62 : 0.4 + 0.15 * I });
          }
          return ev;
        }
        case 'strum': {
          for (let s = 0; s < S; s += 2) {
            if (s && !R.chance(0.5 + 0.4 * I)) continue;
            v.forEach((n, i) => ev.push({ step: s + i * 0.08, dur: 2, midi: n, vel: (s === 0 ? 0.6 : 0.45) - i * 0.04 }));
          }
          return ev;
        }
        case 'tick': {
          const t = registerBase(root, 72);
          for (let s = 0; s < S; s++) {
            if (s % 2 && !R.chance(0.25 + 0.5 * I)) continue;
            ev.push({ step: s, dur: 0.6, midi: s % 2 ? t : t + 7, vel: s === 0 ? 0.55 : 0.3 });
          }
          return ev;
        }
        case 'bells': {
          const hi = voiceChord(ctx.chord, root, mode, 67, 91, undefined, 4);
          const spots = S === 8 ? [0, 3, 6] : [0, 2, 4];
          spots.forEach((s, i) => {
            if (i && !R.chance(0.5 + 0.4 * I)) return;
            ev.push({ step: s, dur: 3, midi: hi[(i + ctx.bar) % hi.length], vel: i === 0 ? 0.6 : 0.42 });
          });
          if (ctx.phraseBar === 5) {
            // the Archive's head (5-4-3) echoed in the bells
            const b = registerBase(root, 72);
            [4, 3, 2].forEach((d, i) => ev.push({ step: S / 2 + i, dur: 1.5, midi: degToMidi(b, mode, d), vel: 0.38 }));
          }
          return ev;
        }
      }
      return ev;
    }
    case 'lead':
    case 'counter': {
      const key = `${def.style}:${ctx.phrase}:${ctx.letter}:${ctx.breakthroughBar >= 0 ? 'bt' : ''}:${ctx.tier}`;
      if (def.role === 'counter' && def.style === 'held') return heldBar(ctx, mem, root, mode);
      if (!mem.plan || mem.plan.key !== key) {
        const motif = def.role === 'lead' ? leadPhrase(def.style, ctx, R) : counterPhrase(def.style, ctx);
        mem.plan = { key, notes: phraseNotes(motif) };
      }
      const pb = ctx.breakthroughBar >= 0 ? ctx.breakthroughBar : ctx.phraseBar;
      const from = pb * S;
      const lo = def.role === 'lead' ? P.leadRange[0] : Math.max(48, P.leadRange[0] - 9);
      const base = registerBase(root, lo);
      for (const n of mem.plan.notes) {
        if (n.at < from || n.at >= from + S) continue;
        let midi = degToMidi(base, mode, n.deg, n.acc ?? 0);
        while (midi > P.leadRange[1] + (def.role === 'counter' ? -5 : 0)) midi -= 12;
        const gl = voice === 'zither' || voice === 'theremin' || voice === 'bowed' || voice === 'ney' ? (mem.lastMidi !== undefined && Math.abs(mem.lastMidi - midi) <= 5 && R.chance(0.35) ? mem.lastMidi - midi : undefined) : undefined;
        ev.push({ step: n.at - from, dur: n.dur, midi, vel: clamp(n.vel * (0.85 + 0.15 * ctx.intensity), 0.2, 1), glide: gl });
        mem.lastMidi = midi;
      }
      return ev;
    }
    case 'perc':
      return percBar(def.style, P.kit, ctx);
    case 'texture': {
      if (def.style === 'shimmer') {
        if (!ctx.chordStart) return ev;
        const top = voiceChord(ctx.chord, root, mode, 76, 96, undefined, 3);
        ev.push({ step: 0, dur: ctx.chordBars * S, midi: top[top.length - 1], vel: 0.35, shape: 'swell' });
        return ev;
      }
      const hi = voiceChord(ctx.chord, root, mode, 74, 98, undefined, 4);
      const p = 0.1 + 0.3 * I;
      for (let s = 0; s < S; s++) {
        if (!R.chance(s % 2 ? p * 0.5 : p)) continue;
        ev.push({ step: s, dur: 2, midi: R.pick(hi), vel: 0.3 + 0.2 * R.next() });
      }
      return ev;
    }
  }
  return ev;
}

/** Suspensions: hold a chord tone over the change, then resolve down a step. */
function heldBar(ctx: BarCtx, mem: StemMemory, root: number, mode: readonly number[]): PEvent[] {
  if (!ctx.chordStart) return [];
  const S = ctx.steps;
  const degs = chordDegrees(ctx.chord, mode);
  const base = registerBase(root, 62);
  const target = degToMidi(base, mode, degs[Math.min(1, degs.length - 1)]);
  const ev: PEvent[] = [];
  if (mem.lastMidi !== undefined && Math.abs(mem.lastMidi - target) <= 2 && mem.lastMidi !== target) {
    ev.push({ step: 0, dur: 2, midi: mem.lastMidi, vel: 0.5 });
    ev.push({ step: 2, dur: ctx.chordBars * S - 2, midi: target, vel: 0.45 });
  } else {
    ev.push({ step: 0, dur: ctx.chordBars * S, midi: target, vel: 0.45 });
  }
  // prepare a suspension into the next chord: move to a note a step above its target
  const nd = chordDegrees(ctx.nextChord, mode);
  mem.lastMidi = degToMidi(base, mode, nd[Math.min(1, nd.length - 1)] + 1);
  return ev;
}

/** Percussion for a palette's kit. */
export function percBar(style: StemDef['style'], kit: Palette['kit'], ctx: BarCtx): PEvent[] {
  const { steps: S, R, intensity: I } = ctx;
  const ev: PEvent[] = [];
  const hit = (step: number, piece: PercPiece, vel: number, p = 1) => {
    if (p < 1 && !R.chance(p)) return;
    ev.push({ step, dur: 1, midi: 0, vel: vel * (0.85 + 0.3 * R.next()), piece });
  };
  const fill = ctx.phraseBar === 7 && I > 0.4;
  if (style === 'soft') {
    hit(0, 'handlo', 0.45);
    for (let s = 1; s < S; s++) hit(s, 'shaker', 0.2, 0.25 * I);
    return ev;
  }
  if (style === 'clock') {
    for (let s = 0; s < S; s += 2) hit(s, (s / 2) % 2 ? 'tock' : 'tick', 0.4);
    return ev;
  }
  switch (kit) {
    case 'none':
      return ev;
    case 'stones':
      hit(0, 'stone', 0.6);
      hit(S / 2 + 1, 'stone', 0.35, 0.3 + 0.5 * I);
      for (let s = 1; s < S; s += 2) hit(s, 'shaker', 0.18, 0.3 * I);
      if (ctx.phraseBar % 4 === 3) hit(S - 1, 'clap', 0.4, 0.5);
      return ev;
    case 'frame':
      hit(0, 'doum', 0.75);
      hit(3, 'tek', 0.5, 0.7 + 0.3 * I);
      hit(S - 2, 'tek', 0.45);
      for (let s = 1; s < S; s += 2) hit(s, 'shaker', 0.2, 0.45 * I);
      if (fill) [S - 1.5, S - 1, S - 0.5].forEach((s) => hit(s, 'ka', 0.35));
      return ev;
    case 'sistrum':
      hit(0, 'handlo', 0.6);
      hit(2, 'jingle', 0.4);
      hit(S - 2, 'jingle', 0.4);
      hit(S / 2, 'hand', 0.35, 0.5 + 0.4 * I);
      return ev;
    case 'woodblock':
      hit(0, 'wood', 0.4);
      if (ctx.bar % 2 === 1) hit(S / 2, 'wood', 0.25, 0.5 + 0.3 * I);
      return ev;
    case 'lyre':
      hit(0, 'doum', 0.5);
      hit(S / 2, 'clap', 0.28, 0.35 + 0.4 * I);
      for (let s = 2; s < S; s += 4) hit(s, 'tek', 0.25, 0.5 * I);
      return ev;
    case 'riq':
      // a doum–tek pattern in the spirit of the region's frame and goblet drumming
      hit(0, 'doum', 0.8);
      hit(2, 'tek', 0.5);
      hit(3, 'tek', 0.4, 0.6 + 0.4 * I);
      hit(4, 'doum', 0.6);
      hit(6, 'tek', 0.55);
      for (let s = 1; s < S; s += 2) hit(s, 'ka', 0.22, 0.5 * I);
      for (let s = 1; s < S; s += 2) hit(s, 'jingle', 0.18, 0.4 * I);
      if (fill) [S - 1, S - 0.5].forEach((s) => hit(s, 'tek', 0.4));
      return ev;
    case 'gallop':
      // a stylised hoofbeat: two light strokes and an accent each beat
      for (let s = 0; s < S; s += 2) {
        hit(s, 'handlo', s === 0 ? 0.75 : 0.55);
        hit(s + 0.67, 'hand', 0.3, 0.5 + 0.5 * I);
        hit(s + 1.33, 'hand', 0.4, 0.6 + 0.4 * I);
      }
      return ev;
    case 'huehuetl':
      hit(0, 'bigdrum', 0.75);
      hit(S / 2, 'bigdrum', 0.5, 0.5 + 0.4 * I);
      for (let s = 1; s < S; s += 2) hit(s, 'rattle', 0.22, 0.4 + 0.4 * I);
      return ev;
    case 'harbour':
      hit(0, 'handlo', 0.6);
      hit(S / 2 + 1, 'clave', 0.35, 0.5 + 0.4 * I);
      for (let s = 2; s < S; s += 2) hit(s, 'shaker', 0.25, 0.6 + 0.3 * I);
      return ev;
    case 'mill':
      // machinery: a tight tick, a hammer on one, a heavier stroke on three
      for (let s = 0; s < S; s++) hit(s, 'tick', s % 2 ? 0.18 : 0.28, s % 2 ? 0.4 + 0.5 * I : 1);
      hit(0, 'anvil', 0.4);
      hit(S / 2, 'handlo', 0.55);
      if (fill) hit(S - 1, 'anvil', 0.3);
      return ev;
    case 'distant':
      if (ctx.bar % 2 === 0) hit(0, 'bigdrum', 0.35);
      hit(S / 2, 'brush', 0.15, 0.3 * I);
      return ev;
    case 'electro':
      hit(0, 'kick', 0.6);
      hit(S / 2, 'kick', 0.45, 0.6 + 0.3 * I);
      for (let s = 1; s < S; s += 2) hit(s, 'hat', 0.18, 0.5 + 0.4 * I);
      hit(S / 4, 'snap', 0.22, 0.6);
      hit((3 * S) / 4, 'snap', 0.22, 0.6);
      return ev;
    case 'clock':
      for (let s = 0; s < S; s += 2) hit(s, (s / 2) % 2 ? 'tock' : 'tick', 0.35);
      return ev;
    case 'timpani': {
      const t = registerBase(ctx.palette.root, 38);
      ev.push({ step: 0, dur: 4, midi: t, vel: 0.75 });
      if (ctx.phraseBar === 7 || (I > 0.6 && ctx.phraseBar === 3)) {
        for (let k = 0; k < 8; k++) ev.push({ step: S - 4 + k * 0.5, dur: 1, midi: t + 7, vel: 0.25 + k * 0.06 });
      }
      return ev;
    }
  }
  return ev;
}
