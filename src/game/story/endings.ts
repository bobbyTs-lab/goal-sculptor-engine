/**
 * How the finale is decided. Not good against bad: the Council's decision
 * reads how well you argued, how you calibrated, how you conceded, and which
 * way you leaned on the central question (one story, or many). Each ending
 * gains something and costs something.
 */
import { NOTES } from './notes';
import { investigationSignal } from './performance';
import { LEARNING, relationship, storyState } from './state';
import type { StoryHost } from './types';

export type EndingId = 'open' | 'annotated' | 'two-books' | 'minority' | 'sealed';

export const ENDINGS: Record<EndingId, { title: string; gist: string; cost: string }> = {
  open: {
    title: 'The Open Atlas',
    gist: 'No Canon. The Atlas is published as it is, contradictions and all, and nothing is sealed.',
    cost: 'The funding committee cuts the Archive\'s budget, and the Provost steps down from the Canon project.',
  },
  annotated: {
    title: 'The Annotated Canon',
    gist: 'One Canon under two names, with its disputes written into the text. The seal is withdrawn.',
    cost: 'The Atlas\'s strangest pages, its blanks and unresolved sketches, are trimmed to notes for print.',
  },
  'two-books': {
    title: 'Two Books, One Shelf',
    gist: 'Vance\'s Atlas and yours are published together, cross-referenced, each pointing to the other where they disagree.',
    cost: 'There is no single authority, and the public has to do the reading. The headlines are unkind.',
  },
  minority: {
    title: 'The Minority Report',
    gist: 'The Canon is adopted, but your Atlas is bound into every copy as a minority report, and its reconstructions stay open.',
    cost: 'Most readers never reach the back half of the book.',
  },
  sealed: {
    title: 'The Canon Sealed, the Atlas Kept',
    gist: 'Vance\'s Atlas becomes the Canon and the contested reconstructions are sealed. Your Atlas stays in the reading room, open to any reader who signs the register.',
    cost: 'The argument is lost for now, and handed on to whoever comes next.',
  },
};

/** External evidence of argument and calibration, supplied by other modules (the v4 Viva, the learning engine). */
export interface StorySignals {
  /** 0–1: how well the player's certainty matched the evidence. */
  calibration?: number;
  /** 0–1: the quality of the player's arguments (e.g. the Viva). */
  argument?: number;
}

type SignalFn = (game: StoryHost) => StorySignals | undefined;
const signalSources: SignalFn[] = [];

/** Let another module feed the finale. Returns a function that removes the source. */
export function addStorySignals(fn: SignalFn): () => void {
  signalSources.push(fn);
  return () => {
    const i = signalSources.indexOf(fn);
    if (i >= 0) signalSources.splice(i, 1);
  };
}

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/**
 * The learning engine's calibration, when it has enough evidence: a Brier
 * score of 0 is perfect, 0.25 is a coin toss, so 1 - 2 × Brier maps it to 0–1.
 */
const learningSignal: SignalFn = (game) => {
  const cal = LEARNING.calibration;
  if (typeof cal !== 'function') return undefined;
  const c = cal(game) as { enough?: boolean; confidence?: { brier?: number } } | undefined;
  const b = c?.confidence?.brier;
  return c?.enough && typeof b === 'number' && Number.isFinite(b) ? { calibration: clamp01(1 - 2 * b) } : undefined;
};
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : undefined);

export type Band = 'high' | 'mid' | 'low';
export type ConcessionStyle = 'balanced' | 'yielding' | 'unyielding' | 'quiet';

export interface Metrics {
  /** 0–1 */
  calibration: number;
  /** 0–1 */
  argument: number;
  concession: ConcessionStyle;
  /** Positive leans to many stories, negative to one. */
  stance: number;
  /** Hidden through-line notes collected, of 12. */
  thread: number;
}

/** Read the v3 save for argument evidence, when it exists. */
function savedArgument(game: StoryHost): number | undefined {
  const s = game.save;
  const parts: number[] = [];
  if (s.viva && typeof s.viva.score === 'number') parts.push(clamp01(s.viva.score > 1 ? s.viva.score / 100 : s.viva.score));
  const gates = mean(Object.values(s.gateScores || {}).filter((x) => typeof x === 'number'));
  if (gates !== undefined) parts.push(clamp01(gates));
  const essays = mean(Object.values(s.essays || {}).map((e) => clamp01((e?.score || 0) / 3)));
  if (essays !== undefined) parts.push(essays);
  return mean(parts);
}

export function storyMetrics(game: StoryHost): Metrics {
  const st = storyState(game);
  const c = (k: keyof typeof st.counters) => st.counters[k] || 0;
  // Denominators sit near what a thoughtful full playthrough can earn, so the
  // middle of the range is where most readers land, not the ceiling.
  const calStory = clamp01((c('calibration') - 2 * c('overclaim')) / 16);
  const nerveQ = clamp01(c('nerve') / 10);
  const candourQ = clamp01(c('candour') / 6);
  const careQ = clamp01(c('care') / 8);
  let argument = 0.4 * calStory + 0.25 * nerveQ + 0.2 * candourQ + 0.15 * careQ;
  let calibration = calStory;

  // The investigations' own record (case calibration, seminar scores) counts alongside the Viva and the learning engine.
  const ext: StorySignals[] = [learningSignal, investigationSignal, ...signalSources].map((f) => {
    try {
      return f(game) || {};
    } catch {
      return {};
    }
  });
  const extCal = mean(ext.map((e) => e.calibration).filter((x): x is number => typeof x === 'number'));
  const extArg = mean(
    [...ext.map((e) => e.argument), savedArgument(game)].filter((x): x is number => typeof x === 'number'),
  );
  if (extCal !== undefined) calibration = 0.5 * calibration + 0.5 * clamp01(extCal);
  if (extArg !== undefined) argument = 0.5 * argument + 0.5 * clamp01(extArg);

  const candour = c('candour');
  const nerve = c('nerve');
  const concession: ConcessionStyle =
    candour >= 2 && nerve >= 2 ? 'balanced' : candour >= 2 ? 'yielding' : nerve >= 2 ? 'unyielding' : 'quiet';

  const thread = NOTES.filter((n) => n.thread && n.chapter >= 1 && n.chapter <= 12 && st.notes[n.id]).length;
  return { calibration, argument, concession, stance: c('plural') - c('canon'), thread };
}

export const band = (x: number): Band => (x >= 0.6 ? 'high' : x >= 0.35 ? 'mid' : 'low');

/** The Council's decision. */
export function chooseEnding(m: Metrics, coauthor: unknown, vanceRel: number): EndingId {
  if (m.argument < 0.3) return 'sealed';
  if (coauthor === true && m.argument >= 0.45) return 'annotated';
  if (m.stance >= 3 && m.argument >= 0.55) return 'open';
  if (vanceRel >= 3 && m.argument >= 0.4) return 'two-books';
  return 'minority';
}

/** How many through-line notes unlock Halvorsen's last letter. */
export const THREAD_NEEDED = 8;

/** Decide the finale and record it in the flags, so the script can branch on it. */
export function prepareFinale(game: StoryHost): EndingId {
  const st = storyState(game);
  const m = storyMetrics(game);
  const ending = chooseEnding(m, st.flags.coauthor, relationship(game, 'vance'));
  st.flags.ending = ending;
  st.flags.finCalibration = band(m.calibration);
  st.flags.finArgument = band(m.argument);
  st.flags.finConcession = m.concession;
  st.flags.finThread = m.thread >= THREAD_NEEDED;
  st.flags.finStance = m.stance >= 3 ? 'plural' : m.stance <= -2 ? 'canon' : 'between';
  return ending;
}

/** Flags computed by code rather than set by a line (prepareFinale, and sceneFor for after-age-12). */
export const FINALE_FLAGS = ['ending', 'finCalibration', 'finArgument', 'finConcession', 'finThread', 'finStance', 'threadReady'];
