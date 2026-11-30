/**
 * CHRONICLE music: the motif library.
 *
 * Every motif is a short cell of scale degrees, so it can be realised in any
 * Age's mode and recur transformed. The relationships are deliberate:
 *
 * - DISCOVERY asks a question (1-5-6: up a fifth, then a step that does not
 *   come home).
 * - BREAKTHROUGH is Discovery answered: the same opening, carried on to the
 *   octave, harmonised with a full chord that finally contains its third.
 * - THE ARCHIVE descends 5-4-3-1 and then steps past the tonic to the second:
 *   the institution's theme never quite closes, like the Unfinished Atlas.
 * - UNCERTAINTY rises a fourth and settles on the second; its harmony moves
 *   from a suspended chord to an open fifth with an added second. The bass
 *   resolves; the top voice does not.
 * - EXPERTISE starts as a bare third and gains notes, rhythm, ornament and
 *   an inverted answer as the player's tier rises.
 * - THE FINAL EXAMINATION joins the Archive's descent (augmented) to the
 *   Uncertainty cell; only the Viva-pass sting resolves it fully.
 */
import type { Chord, Motif } from './theory';
import { augment, concat, fragment, invert, ornament, transpose, diminish } from './theory';

const m = (spec: string): Motif =>
  // "deg:dur deg:dur r:dur 3+:2" — r = rest, + / - after a degree = chromatic inflection
  spec
    .trim()
    .split(/\s+/)
    .map((tok) => {
      const [d, dur] = tok.split(':');
      if (d === 'r') return { deg: 0, dur: Number(dur), rest: true };
      const acc = d.endsWith('+') ? 1 : d.endsWith('-') ? -1 : 0;
      const deg = Number(acc ? d.slice(0, -1) : d);
      return acc ? { deg, dur: Number(dur), acc } : { deg, dur: Number(dur) };
    });

export const DISCOVERY: Motif = m('0:1 4:1 5:2');
export const BREAKTHROUGH: Motif = m('0:1 4:1 5:1 7:3');
export const ARCHIVE: Motif = m('4:2 3:1 2:1 0:2 1:4');
export const UNCERTAINTY: Motif = m('0:2 3:2 1:4');
export const FINAL_EXAM: Motif = concat(augment(fragment(ARCHIVE, 0, 3), 2), m('0:2 3:2 1:4'));

/** The Uncertainty harmony: a suspension that resolves only partly. */
export const UNCERTAIN_CADENCE: Chord[] = [
  { root: 0, kind: 'sus4', bass: 4 },
  { root: 0, kind: 'add2no3', top: 1 },
];

/** Breakthrough harmony: bVI - bVII - I (in modal terms degrees 5, 6, 0) with the third present at the end. */
export const BREAKTHROUGH_CADENCE: Chord[] = [
  { root: 5, kind: 'add9' },
  { root: 6, kind: 'triad' },
  { root: 0, kind: 'add9' },
];

/** The default closing gesture of the language: plagal (IV - I). */
export const PLAGAL_CADENCE: Chord[] = [
  { root: 3, kind: 'add9' },
  { root: 0, kind: 'add9' },
];

/** A modal close: bVII - I. */
export const MODAL_CADENCE: Chord[] = [
  { root: 6, kind: 'triad' },
  { root: 0, kind: 'add9' },
];

/** The Archive cadence: ends on the second over the tonic (unfinished). */
export const ARCHIVE_CADENCE: Chord[] = [
  { root: 3, kind: 'six9' },
  { root: 0, kind: 'add2no3', top: 1 },
];

/**
 * The player's expertise, tier 0 (new reader) to 4 (doctor of the Archive).
 * Each tier keeps the previous skeleton and adds to it, so the motif is
 * heard to grow rather than change.
 */
export function expertiseMotif(tier: number): Motif {
  const t = Math.max(0, Math.min(4, Math.round(tier)));
  const seed = m('0:2 2:2'); // a bare rising third
  if (t === 0) return seed;
  const t1 = m('0:2 2:2 4:4'); // outlines the triad
  if (t === 1) return t1;
  const t2 = ornament(m('0:2 2:1 4:1 5:2 4:2'), 1); // rhythm and a passing tone
  if (t === 2) return t2;
  const t3 = concat(t2, ornament(invert(m('4:2 2:2 0:4'), 4), 1)); // answered by its inversion
  if (t === 3) return t3;
  // tier 4: the answer sequenced upwards and an ornamented close on the octave
  return concat(ornament(t2, 2), diminish(transpose(fragment(t2, 0, 3), 2)), ornament(m('5:1 6:1 7:4'), 2));
}

/** Short cells for each Age (keys 1–12) and the Archive hub ('archive'). */
export const AGE_CELLS: Record<string, Motif> = {
  // I  Deep Past: open fifths and fourths, flute-like
  '1': m('0:2 4:2 0:1 3:3'),
  // II First Farmers: stepwise and cyclical, like a furrow
  '2': m('0:1 1:1 2:2 1:1 0:3'),
  // III Rivers and Kings: a Phrygian flat-second neighbour, then up to the fifth
  '3': m('0:1 1:1 0:2 4:2 3:2'),
  // IV Axial: pentatonic, a rising gesture held at the top
  '4': m('0:2 1:1 3:1 4:4'),
  // V Classical Empires: an arch
  '5': m('0:2 2:1 4:1 5:2 4:2'),
  // VI Crossroads: a turn through the augmented second (flat 2 to 3) of a Hijaz-like mode
  '6': m('0:1 1:1 2:2 1:1 0:1 1:2'),
  // VII Mongol Storm: a quick pentatonic run and a held leap
  '7': m('0:1 1:1 2:1 4:3'),
  // VIII Sun and Stone: the raised fourth (Lydian) around the fifth
  '8': m('4:2 3:1 4:1 0:4'),
  // IX Convergence: a Mixolydian arpeggio to the flat seventh
  '9': m('0:1 2:1 4:1 6:1 5:4'),
  // X Revolutions: a repeated note, march-like
  '10': m('0:1 0:1 2:1 4:1 3:2 2:2'),
  // XI Extremes: a falling sigh (5 - flat 6 - 3)
  '11': m('4:3 5:1 2:4'),
  // XII Present: interlocking fifths, a minimalist cell
  '12': m('0:1 4:1 1:1 5:1 2:4'),
  archive: ARCHIVE,
};

export const MOTIFS = {
  discovery: DISCOVERY,
  breakthrough: BREAKTHROUGH,
  archive: ARCHIVE,
  uncertainty: UNCERTAINTY,
  final: FINAL_EXAM,
};
export type MotifName = keyof typeof MOTIFS;
