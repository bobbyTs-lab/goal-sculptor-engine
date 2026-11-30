/**
 * The mastery model.
 *
 * Each (discipline, level) cell holds a Bayesian knowledge-tracing estimate
 * (Corbett & Anderson 1994): the probability that the capability is in
 * place, updated after every observed success or failure, with guess and slip
 * rates set by the task's shape (a lucky pick is likelier in multiple choice
 * than in a typed recall or an ordering).
 *
 * Two rules stop volume from standing in for capability:
 *  1. Repetition is discounted. Evidence from a context already seen in this
 *     cell moves the estimate by half as much each time, and a repeated item
 *     by a quarter, so grinding one station cannot push the estimate past
 *     about 0.8.
 *  2. "Secure" needs diversity as well as a high estimate: success in at
 *     least three distinct contexts, through at least two kinds of task.
 */
import { getExt } from '../state/save';
import type {
  CellState,
  Discipline,
  EvidenceInput,
  GameLike,
  LearningState,
  Level,
  Milestone,
  TaskType,
} from './types';
import { DISCIPLINES, DISCIPLINE_INFO, LEVELS, LEVEL_INFO, levelIndex } from './types';

export const SLICE = 'learning';

export const freshLearning = (): LearningState => ({
  v: 1,
  cells: {},
  concepts: {},
  cal: { conf: [], judge: [] },
  bridged: {},
  srsSeen: {},
  history: [],
  recent: [],
  offers: { lastAt: 0, snoozeUntil: 0, count: 0 },
  prefs: { density: 'summary', recollections: true },
  tier: null,
});

/** The learning slice of a save, created and back-filled on first use. */
export function learning(game: GameLike): LearningState {
  const st = getExt<LearningState>(game.save, SLICE, freshLearning);
  const f = freshLearning();
  for (const k of Object.keys(f) as (keyof LearningState)[]) if (st[k] === undefined) (st as unknown as Record<string, unknown>)[k] = f[k];
  st.cal.conf = st.cal.conf || [];
  st.cal.judge = st.cal.judge || [];
  return st;
}

/* ------------------------------ parameters ------------------------------ */

/** Guess = chance of success without the capability; slip = chance of failure with it. */
export const TASK_PARAMS: Record<TaskType, { guess: number; slip: number }> = {
  choice: { guess: 0.3, slip: 0.1 },
  judgement: { guess: 0.25, slip: 0.12 },
  argument: { guess: 0.25, slip: 0.1 },
  construct: { guess: 0.12, slip: 0.1 },
  deduction: { guess: 0.08, slip: 0.1 },
  recall: { guess: 0.08, slip: 0.12 },
  explain: { guess: 0.08, slip: 0.15 },
  writing: { guess: 0.05, slip: 0.15 },
};

/** Prior probability that a capability is already in place, before any evidence. */
export const P_INIT: Record<Level, number> = {
  recognition: 0.2,
  recall: 0.15,
  explanation: 0.1,
  application: 0.1,
  comparison: 0.08,
  evaluation: 0.06,
  synthesis: 0.05,
};

/** Chance of learning from one opportunity. */
export const P_LEARN = 0.1;

export const SECURE = { p: 0.95, contexts: 3, tasks: 2 };
export const DEVELOPING = { p: 0.6, contexts: 2 };

export const cellKey = (d: Discipline, l: Level) => `${d}|${l}`;

export function emptyCell(l: Level): CellState {
  return { p: P_INIT[l], n: 0, ok: 0, ctx: {}, items: {}, last: 0 };
}

/** Pure BKT step: posterior after one observation, then the learning transition. */
export function bktStep(p: number, ok: boolean, task: TaskType): number {
  const { guess: g, slip: s } = TASK_PARAMS[task];
  const post = ok ? (p * (1 - s)) / (p * (1 - s) + (1 - p) * g) : (p * s) / (p * s + (1 - p) * (1 - g));
  return post + (1 - post) * P_LEARN;
}

/** How much a new observation counts, given what this cell has already seen. */
export function evidenceWeight(cell: CellState, context: string, item?: string, selfAssessed?: boolean): number {
  const k = cell.ctx[context]?.n || 0;
  const j = item ? cell.items[item] || 0 : 0;
  return Math.pow(0.5, k) * Math.pow(0.25, j) * (selfAssessed ? 0.6 : 1);
}

/** Update a cell with one observation (mutates and returns it). */
export function observe(cell: CellState, e: EvidenceInput, age: number | undefined, at: number): CellState {
  const task = e.task || 'choice';
  const w = evidenceWeight(cell, e.context, e.item, e.selfAssessed);
  const next = bktStep(cell.p, e.ok, task);
  cell.p = Math.min(0.999, Math.max(0.001, cell.p + w * (next - cell.p)));
  cell.n++;
  if (e.ok) cell.ok++;
  const c = (cell.ctx[e.context] = cell.ctx[e.context] || { n: 0, ok: 0, tasks: [] });
  c.n++;
  if (age) c.age = age;
  if (e.transfer) c.transfer = true;
  if (e.ok) {
    c.ok++;
    if (!c.tasks.includes(task)) c.tasks.push(task);
  }
  if (e.item) cell.items[e.item] = (cell.items[e.item] || 0) + 1;
  cell.last = at;
  return cell;
}

/* -------------------------------- status -------------------------------- */

export type CellStatus = 'unseen' | 'attempted' | 'emerging' | 'developing' | 'secure';

export function successContexts(cell: CellState | undefined) {
  return cell ? Object.entries(cell.ctx).filter(([, c]) => c.ok > 0) : [];
}

export function successTasks(cell: CellState | undefined): TaskType[] {
  const s = new Set<TaskType>();
  for (const [, c] of successContexts(cell)) c.tasks.forEach((t) => s.add(t));
  return [...s];
}

export function successAges(cell: CellState | undefined): number[] {
  return [...new Set(successContexts(cell).map(([, c]) => c.age).filter((a): a is number => !!a))];
}

export function isSecure(cell: CellState | undefined): boolean {
  return !!cell && cell.p >= SECURE.p && successContexts(cell).length >= SECURE.contexts && successTasks(cell).length >= SECURE.tasks;
}

export function cellStatus(cell: CellState | undefined): CellStatus {
  if (!cell || cell.n === 0) return 'unseen';
  if (cell.ok === 0) return 'attempted';
  if (isSecure(cell)) return 'secure';
  if (cell.p >= DEVELOPING.p && successContexts(cell).length >= DEVELOPING.contexts) return 'developing';
  return 'emerging';
}

export const STATUS_WORDS: Record<CellStatus, string> = {
  unseen: 'no evidence yet',
  attempted: 'attempted, not yet shown',
  emerging: 'first evidence',
  developing: 'developing',
  secure: 'secure',
};

export function cell(game: GameLike, d: Discipline, l: Level): CellState | undefined {
  return learning(game).cells[cellKey(d, l)];
}

/** Every cell at `min` level or above in one discipline. */
export function cellsAtLeast(game: GameLike, d: Discipline, min: Level): CellState[] {
  const st = learning(game);
  return LEVELS.filter((l) => levelIndex(l) >= levelIndex(min))
    .map((l) => st.cells[cellKey(d, l)])
    .filter((c): c is CellState => !!c);
}

/* -------------------------------- record -------------------------------- */

/** The Age a context string refers to, if it says. */
export function ageOfContext(context: string): number | undefined {
  const m = context.match(/(?:^|[:|])age:?(\d{1,2})(?:\b|$)/) || context.match(/(?:^|:)(?:[dhce]|hs)(\d{1,2})-/) || context.match(/^comps-(\d{1,2})-/);
  const n = m ? Number(m[1]) : NaN;
  return n >= 1 && n <= 12 ? n : undefined;
}

export interface RecordResult {
  before: CellStatus;
  after: CellStatus;
  p: number;
  milestones: Milestone[];
}

const MAX_RECENT = 300;
const MAX_HISTORY = 240;
const MAX_CAL = 600;

type RecordListener = (game: GameLike, e: EvidenceInput & { at: number; age?: number }, r: RecordResult) => void;
const recordListeners = new Set<RecordListener>();

/** Be told about every piece of evidence recorded (the study log uses this). Returns an unsubscribe. */
export function onRecord(fn: RecordListener): () => void {
  recordListeners.add(fn);
  return () => {
    recordListeners.delete(fn);
  };
}

/** Tier hook, set by tiers.ts so record() can note a new tier without a cycle. */
let tierWatcher: ((game: GameLike) => Milestone | null) | null = null;
export function setTierWatcher(fn: (game: GameLike) => Milestone | null) {
  tierWatcher = fn;
}

/**
 * Record one piece of evidence. Updates the cell, calibration and history,
 * then persists (pass { persist: false } when recording a batch).
 */
export function record(game: GameLike, e: EvidenceInput, opts: { persist?: boolean } = {}): RecordResult {
  if (!DISCIPLINES.includes(e.discipline) || !LEVELS.includes(e.level)) throw new Error(`learning.record: unknown discipline or level ${e.discipline}/${e.level}`);
  const st = learning(game);
  const at = e.at ?? Date.now();
  const age = e.age ?? ageOfContext(e.context);
  const key = cellKey(e.discipline, e.level);
  const c = (st.cells[key] = st.cells[key] || emptyCell(e.level));
  const before = cellStatus(c);
  observe(c, e, age, at);
  const after = cellStatus(c);

  if (typeof e.confidence === 'number' && Number.isFinite(e.confidence)) {
    st.cal.conf.push({ p: Math.max(0, Math.min(1, e.confidence)), o: e.ok ? 1 : 0, d: e.discipline, self: e.selfAssessed || undefined, at });
    if (st.cal.conf.length > MAX_CAL) st.cal.conf.splice(0, st.cal.conf.length - MAX_CAL);
  }

  st.recent.push({ ...e, age, at });
  if (st.recent.length > MAX_RECENT) st.recent.splice(0, st.recent.length - MAX_RECENT);

  const milestones: Milestone[] = [];
  const where = e.label ? ` (${e.label})` : '';
  const name = `${DISCIPLINE_INFO[e.discipline].name} at ${LEVEL_INFO[e.level].name.toLowerCase()}`;
  if (e.ok && c.ok === 1) milestones.push({ at, kind: 'first', text: `First evidence: ${name}${where}.`, discipline: e.discipline, level: e.level, context: e.context });
  if (after === 'secure' && before !== 'secure' && !st.history.some((h) => h.kind === 'secure' && h.discipline === e.discipline && h.level === e.level))
    milestones.push({ at, kind: 'secure', text: `Secure: ${name}, shown in ${successContexts(c).length} situations.`, discipline: e.discipline, level: e.level, context: e.context });
  st.history.push(...milestones);
  const t = tierWatcher?.(game);
  if (t) {
    st.history.push(t);
    milestones.push(t);
  }
  if (st.history.length > MAX_HISTORY) st.history.splice(0, st.history.length - MAX_HISTORY);

  const result = { before, after, p: c.p, milestones };
  for (const fn of recordListeners) {
    try {
      fn(game, { ...e, age, at }, result);
    } catch (err) {
      console.error('learning: record listener failed', err);
    }
  }
  if (opts.persist !== false) game.persist?.();
  return result;
}

/** A note in the history of demonstrated work (e.g. "Completed the starting check"). */
export function note(game: GameLike, text: string, at = Date.now()) {
  learning(game).history.push({ at, kind: 'note', text });
}

/* ------------------------------- summaries ------------------------------ */

export interface DisciplineSummary {
  discipline: Discipline;
  /** Highest level with any success. */
  reached: Level | null;
  /** Highest level that is secure. */
  secure: Level | null;
  /** Mean estimate over attempted cells, weighted toward higher levels. */
  strength: number;
  attempts: number;
  successes: number;
}

export function disciplineSummary(game: GameLike, d: Discipline): DisciplineSummary {
  const st = learning(game);
  let reached: Level | null = null;
  let secure: Level | null = null;
  let num = 0;
  let den = 0;
  let attempts = 0;
  let successes = 0;
  for (const l of LEVELS) {
    const c = st.cells[cellKey(d, l)];
    if (!c || !c.n) continue;
    attempts += c.n;
    successes += c.ok;
    if (c.ok) reached = l;
    if (isSecure(c)) secure = l;
    const w = 1 + levelIndex(l) * 0.5;
    num += c.p * w;
    den += w;
  }
  return { discipline: d, reached, secure, strength: den ? num / den : 0, attempts, successes };
}
