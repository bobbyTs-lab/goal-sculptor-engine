/**
 * Study participation: consent, counterbalanced forms, local-only logging and
 * anonymised export. Nothing leaves the player's device unless they export
 * it themselves. Nothing is logged without opt-in consent, and withdrawing
 * deletes the log.
 *
 * The export holds a random participant id (never derived from the player),
 * times as days since enrolment (no calendar dates), the item-level results,
 * and a snapshot of the mastery model. Free text (writing samples, typed
 * recall) is included only if the player separately agreed to share it.
 */
import { getExt } from '../../state/save';
import { calibration } from '../calibration';
import { learning, onRecord } from '../model';
import type { Discipline, GameLike, Level } from '../types';
import { DISCIPLINES, LEVELS } from '../types';
import type { Form } from './items';

export const CONSENT_VERSION = '1';
export const STUDY_SLICE = 'learning-study';
export const RETENTION_DELAY_DAYS = 7;
const DAY = 86_400_000;

export interface Consent {
  /** Keep a local log of results for export. */
  logging: boolean;
  /** Include free text (writing samples, typed answers) in the export. */
  writing: boolean;
  /** Offer delayed retention checks a week after a chapter. */
  retention: boolean;
  at: number;
  version: string;
}

export type Phase = 'diagnostic' | 'post' | 'delayed' | 'recollection' | 'play';

export interface LogEvent {
  /** Days since enrolment. */
  t: number;
  phase: Phase;
  item?: string;
  form?: Form;
  kind?: string;
  age?: number;
  discipline?: Discipline;
  level?: Level;
  ok?: boolean | null;
  confidence?: number | null;
  /** Response time, ms. */
  rt?: number;
  /** The item (or its source question) had been met in play before. */
  seen?: boolean;
  self?: boolean;
  transfer?: boolean;
  rubric?: number;
  skipped?: boolean;
  text?: string;
}

export interface CheckRecord {
  at: number;
  form: Form;
  right: number;
  total: number;
}

export interface StudyState {
  v: 1;
  /** The first-launch invitation has been shown. */
  asked: boolean;
  consent: Consent | null;
  pid: string;
  /** Counterbalancing: which form each phase uses. */
  order: 0 | 1 | 2;
  enrolledAt: number;
  diagnostic: { status: 'none' | 'declined' | 'partial' | 'done'; form?: Form; at?: number; right?: number; total?: number };
  checks: Record<string, { post?: CheckRecord; delayed?: CheckRecord; declined?: boolean; delayedDeclined?: boolean }>;
  /** Evaluation items already taken, so later sittings never repeat one. Kept without logging consent: it is not a result. */
  taken: string[];
  log: LogEvent[];
}

/** Latin square: diagnostic, post-chapter and delayed checks each use a different form. */
export const FORM_ORDERS: [Form, Form, Form][] = [
  ['A', 'B', 'C'],
  ['B', 'C', 'A'],
  ['C', 'A', 'B'],
];

function randomId(): string {
  const bytes = new Uint8Array(8);
  try {
    crypto.getRandomValues(bytes);
  } catch {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function study(game: GameLike): StudyState {
  const st = getExt<StudyState>(game.save, STUDY_SLICE, () => {
    const pid = randomId();
    return {
      v: 1,
      asked: false,
      consent: null,
      pid,
      order: (parseInt(pid.slice(0, 2), 16) % 3) as 0 | 1 | 2,
      enrolledAt: Date.now(),
      diagnostic: { status: 'none' },
      checks: {},
      taken: [],
      log: [],
    };
  });
  st.checks = st.checks || {};
  st.taken = st.taken || [];
  st.log = st.log || [];
  st.diagnostic = st.diagnostic || { status: 'none' };
  return st;
}

export function formFor(game: GameLike, phase: 'diagnostic' | 'post' | 'delayed'): Form {
  const o = FORM_ORDERS[study(game).order];
  return phase === 'diagnostic' ? o[0] : phase === 'post' ? o[1] : o[2];
}

export function setConsent(game: GameLike, c: Omit<Consent, 'at' | 'version'>) {
  const st = study(game);
  const was = st.consent?.logging;
  st.consent = { ...c, at: Date.now(), version: CONSENT_VERSION };
  if (c.logging && !was) st.enrolledAt = Date.now();
  if (!c.logging) st.log = [];
  if (!c.writing) for (const e of st.log) delete e.text;
  game.persist?.();
}

/** Withdraw: delete the log and the consent. The game and its progress are unaffected. */
export function withdraw(game: GameLike) {
  const st = study(game);
  st.consent = null;
  st.log = [];
  game.persist?.();
}

export const logging = (game: GameLike) => !!study(game).consent?.logging;

const MAX_LOG = 5000;

/** Append to the local log, only with consent. Does not persist. */
export function logEvent(game: GameLike, e: Omit<LogEvent, 't'> & { at?: number }) {
  const st = study(game);
  if (!st.consent?.logging) return;
  const { at, text, ...rest } = e;
  const t = Math.round((((at ?? Date.now()) - st.enrolledAt) / DAY) * 1000) / 1000;
  const ev: LogEvent = { t, ...rest };
  if (text && st.consent.writing) ev.text = text.slice(0, 2000);
  st.log.push(ev);
  if (st.log.length > MAX_LOG) st.log.splice(0, st.log.length - MAX_LOG);
}

/** Log ordinary play evidence too (not evaluation items, which log themselves). */
let unsubscribe: (() => void) | null = null;
export function startPlayLogging() {
  if (unsubscribe) return;
  unsubscribe = onRecord((game, e) => {
    if (!logging(game) || (e.source && e.source.startsWith('eval'))) return;
    logEvent(game, {
      phase: e.source === 'recollection' ? 'recollection' : 'play',
      item: e.item || e.concept,
      age: e.age,
      discipline: e.discipline,
      level: e.level,
      ok: e.ok,
      confidence: e.confidence ?? null,
      self: e.selfAssessed || undefined,
      transfer: e.transfer || undefined,
      at: e.at,
    });
  });
}

/* ------------------------------ retention ------------------------------ */

/** Ages whose delayed retention check is due (only with retention consent). */
export function dueRetention(game: GameLike, now = Date.now()): number[] {
  const st = study(game);
  if (!st.consent?.retention) return [];
  return Object.entries(st.checks)
    .filter(([, c]) => c.post && !c.delayed && !c.delayedDeclined && now - c.post.at >= RETENTION_DELAY_DAYS * DAY)
    .map(([age]) => Number(age))
    .sort((a, b) => a - b);
}

/* -------------------------------- export -------------------------------- */

export function exportStudy(game: GameLike, now = Date.now()): string {
  const st = study(game);
  const L = learning(game);
  const day = (ms?: number) => (ms ? Math.round(((ms - st.enrolledAt) / DAY) * 100) / 100 : null);
  const cal = calibration(game);
  const cells = [];
  for (const d of DISCIPLINES)
    for (const l of LEVELS) {
      const c = L.cells[`${d}|${l}`];
      if (!c) continue;
      const ok = Object.values(c.ctx).filter((x) => x.ok > 0);
      cells.push({ d, l, p: Math.round(c.p * 1000) / 1000, n: c.n, ok: c.ok, contexts: ok.length, ages: new Set(ok.map((x) => x.age).filter(Boolean)).size });
    }
  const out = {
    schema: 'chronicle-study/1',
    note: 'Exported by the player from their own device. Times are days since enrolment. No names, accounts or calendar dates are included.',
    pid: st.pid,
    counterbalance: st.order,
    forms: { diagnostic: FORM_ORDERS[st.order][0], post: FORM_ORDERS[st.order][1], delayed: FORM_ORDERS[st.order][2] },
    consent: st.consent ? { version: st.consent.version, logging: st.consent.logging, writing: st.consent.writing, retention: st.consent.retention, day: day(st.consent.at) } : null,
    exportedDay: day(now),
    diagnostic: { status: st.diagnostic.status, form: st.diagnostic.form, day: day(st.diagnostic.at), right: st.diagnostic.right, total: st.diagnostic.total },
    checks: Object.fromEntries(
      Object.entries(st.checks).map(([age, c]) => [
        age,
        {
          post: c.post ? { form: c.post.form, day: day(c.post.at), right: c.post.right, total: c.post.total } : null,
          delayed: c.delayed ? { form: c.delayed.form, day: day(c.delayed.at), right: c.delayed.right, total: c.delayed.total } : null,
        },
      ]),
    ),
    events: st.consent?.writing ? st.log : st.log.map(({ text: _t, ...e }) => e),
    snapshot: {
      tier: L.tier,
      cells,
      calibration: { n: cal.confidence.n, brier: cal.confidence.brier, bias: cal.confidence.bias, judgements: cal.judgements.n, judgementBias: cal.judgements.bias },
    },
  };
  return JSON.stringify(out, (_k, v) => (typeof v === 'number' && !Number.isFinite(v) ? null : v), 2);
}
