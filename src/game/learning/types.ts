/**
 * CHRONICLE v4: the learning engine's vocabulary.
 *
 * A player's progress is described as demonstrated capability: evidence of
 * success in a discipline, at a cognitive level, across distinct situations.
 * Nothing here is a qualification; tiers are descriptions of work shown.
 */
import type { SaveData } from '../state/save';

export const DISCIPLINES = [
  'chronology',
  'source-criticism',
  'archaeological-reasoning',
  'comparative-history',
  'economic-history',
  'political-history',
  'intellectual-history',
  'historical-geography',
  'quantitative-reasoning',
  'historiography',
  'argumentation',
  'research-methodology',
  'causal-inference',
  'historical-writing',
] as const;
export type Discipline = (typeof DISCIPLINES)[number];

/** Ordered from least to most demanding. */
export const LEVELS = ['recognition', 'recall', 'explanation', 'application', 'comparison', 'evaluation', 'synthesis'] as const;
export type Level = (typeof LEVELS)[number];

export const levelIndex = (l: Level) => LEVELS.indexOf(l);
export const atLeast = (l: Level, min: Level) => levelIndex(l) >= levelIndex(min);

/**
 * The shape of the task that produced the evidence. Different shapes have
 * different chances of a lucky success, so the model trusts them differently.
 */
export type TaskType = 'choice' | 'judgement' | 'construct' | 'recall' | 'explain' | 'writing' | 'argument' | 'deduction';

export const DISCIPLINE_INFO: Record<Discipline, { name: string; blurb: string }> = {
  chronology: { name: 'Chronology', blurb: 'Placing things in time, and knowing what a date measures and how sure it is.' },
  'source-criticism': { name: 'Source criticism', blurb: 'Asking who made a source, when, for whom and why, and what it cannot show.' },
  'archaeological-reasoning': { name: 'Archaeological reasoning', blurb: 'Reading objects, sites and layers as evidence.' },
  'comparative-history': { name: 'Comparative history', blurb: 'Comparing societies and tracing their connections without ranking them.' },
  'economic-history': { name: 'Economic history', blurb: 'Prices, wages, trade and the material conditions of life.' },
  'political-history': { name: 'Political history', blurb: 'Power, institutions, law and the state.' },
  'intellectual-history': { name: 'Intellectual history', blurb: 'Ideas in the world that made them.' },
  'historical-geography': { name: 'Historical geography', blurb: 'Place, distance, climate and route as historical forces.' },
  'quantitative-reasoning': { name: 'Quantitative reasoning', blurb: 'What numbers measure, and what they leave out.' },
  historiography: { name: 'Historiography', blurb: 'How interpretations were made, by whom, and why they changed.' },
  argumentation: { name: 'Argumentation', blurb: 'Building a defensible case and meeting the best objection.' },
  'research-methodology': { name: 'Research methodology', blurb: 'Framing questions and finding the records that can answer them.' },
  'causal-inference': { name: 'Causal inference', blurb: 'Separating structure, contingency and trigger; resisting single causes.' },
  'historical-writing': { name: 'Historical writing', blurb: 'Saying clearly what the evidence shows, and how sure you are.' },
};

export const LEVEL_INFO: Record<Level, { name: string; blurb: string }> = {
  recognition: { name: 'Recognition', blurb: 'Knowing it when you see it.' },
  recall: { name: 'Recall', blurb: 'Bringing it back unprompted.' },
  explanation: { name: 'Explanation', blurb: 'Saying why, in your own words.' },
  application: { name: 'Application', blurb: 'Using it on material you have not met.' },
  comparison: { name: 'Comparison', blurb: 'Setting cases side by side to learn from both.' },
  evaluation: { name: 'Evaluation', blurb: 'Weighing evidence and interpretations.' },
  synthesis: { name: 'Synthesis', blurb: 'Building something new from many parts, and revising it.' },
};

/** One piece of evidence about what the player can do. */
export interface EvidenceInput {
  discipline: Discipline;
  level: Level;
  ok: boolean;
  /**
   * The situation: a station, investigation, check or recollection. Mastery
   * counts distinct contexts, so the same situation repeated adds little.
   * Conventions: 'v3:<station id>', 'inv:<quest id>', 'eval:post:6',
   * 'recollection:<concept id>'. Include 'age:N' anywhere to set the Age.
   */
  context: string;
  /** A concept id from `concepts()`, when the evidence is about one. */
  concept?: string;
  /** The player's stated probability (0–1) that this answer is right. */
  confidence?: number;
  /** The Age (1–12) the context belongs to; inferred from the context when omitted. */
  age?: number;
  /** Defaults to 'choice'. */
  task?: TaskType;
  /** The item answered, so a repeated item counts for less. */
  item?: string;
  /** Material the player had not met before (a transfer task). */
  transfer?: boolean;
  /** The player marked their own answer against a model answer. */
  selfAssessed?: boolean;
  /** A human label for the context, for the Ledger's history. */
  label?: string;
  /** Which module recorded it, e.g. 'v3', 'investigation', 'recollection'. */
  source?: string;
  /** Epoch ms; defaults to now. */
  at?: number;
}

/** What the model keeps per context inside a cell. */
export interface CellContext {
  n: number;
  ok: number;
  age?: number;
  transfer?: boolean;
  /** Task types that succeeded here. */
  tasks: TaskType[];
}

/** One discipline at one level. */
export interface CellState {
  /** Posterior probability that the capability is in place (knowledge-tracing estimate). */
  p: number;
  n: number;
  ok: number;
  ctx: Record<string, CellContext>;
  items: Record<string, number>;
  last: number;
}

export interface Milestone {
  at: number;
  kind: 'first' | 'secure' | 'tier' | 'note';
  text: string;
  discipline?: Discipline;
  level?: Level;
  context?: string;
}

export interface CalibrationPoint {
  /** Stated probability of being right. */
  p: number;
  /** 1 if right. */
  o: 0 | 1;
  d?: Discipline;
  self?: boolean;
  at: number;
}

export interface JudgementPoint {
  /** Signed steps from the nearest defensible certainty: positive = claimed more than the evidence allows. */
  off: number;
  at: number;
  transfer?: boolean;
}

export interface ConceptState {
  s: number;
  d: number;
  due: number;
  last: number;
  reps: number;
  lapses: number;
  /** First time the concept was met. */
  seen?: number;
  /** Which prompt variant was used last, so examples vary. */
  variant?: number;
  /** The last example shown (for method concepts). */
  example?: string;
}

export interface LearningState {
  v: 1;
  cells: Record<string, CellState>;
  /** Retrieval state for concepts not held in the v3 deck (save.srs). */
  concepts: Record<string, ConceptState>;
  cal: { conf: CalibrationPoint[]; judge: JudgementPoint[] };
  /** Evidence already taken from older records (v3 answers, cards, essays, investigations). */
  bridged: Record<string, 1>;
  /** v3 deck cards already bridged: [reps, lapses] at the time. */
  srsSeen: Record<string, [number, number]>;
  history: Milestone[];
  /** The most recent evidence, newest last. */
  recent: (EvidenceInput & { at: number })[];
  offers: { lastAt: number; snoozeUntil: number; count: number };
  prefs: { density: 'summary' | 'detail'; recollections: boolean };
  tier: string | null;
}

/** Anything with a save; the Game satisfies it. */
export interface GameLike {
  save: SaveData;
  persist?: () => void;
}
