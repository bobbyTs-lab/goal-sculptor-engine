/**
 * Bridges from older records into the mastery model, so existing players
 * keep their progress and v4 investigations feed it as they are played.
 *
 *  - v3 answers (save.answers): first-try correctness only. A later correct
 *    answer after feedback is not evidence of knowledge.
 *  - v3 deck (save.srs): self-graded recall, counted from the reviews done.
 *  - v3 written Gate arguments (save.essays): writing and argument.
 *  - v4 investigations: live through onInvestigationEvent, and from saved
 *    state for progress made before the engine was connected.
 *
 * Every bridged record is keyed, so running a bridge twice adds nothing.
 *
 * Investigation mapping:
 *   link (board)          -> source criticism @ application (construct);
 *                            'dates' links also chronology; links touching a
 *                            data, map or object source also quantitative
 *                            reasoning, historical geography or archaeology
 *   deduction             -> causal inference @ application, or @ evaluation
 *                            when the deduction needs a breakthrough first
 *   judgements (committed)-> calibration (signed steps from the defensible level)
 *   seminar move          -> argumentation and historiography @ evaluation
 *                            (ok if adequate or strong); concede, qualify or a
 *                            revision also @ synthesis (ok if strong)
 *   transfer (done)       -> source criticism @ application in a new context
 *                            per judgement, plus calibration; the next step ->
 *                            research methodology @ application
 */
import type { SkillId } from '../content/types';
import type { Grade } from '../state/srs';
import { investigationById } from '../investigation';
import type { Certainty, Investigation, InvestigationState, LinkType, Move } from '../investigation/types';
import type { InvestigationEvent as SessionEvent } from '../investigation/session';
import { onInvestigationEvent } from '../investigation/session';
import { conceptDef, mapV3Answer, roman, v3Station } from './catalogue';
import { judgementOffset, recordJudgementPoint } from './calibration';
import { learning, note, record } from './model';
import type { Discipline, EvidenceInput, GameLike, Level } from './types';

/* ---------------------------------- v3 ---------------------------------- */

/** Record a v3 answer the first time it is given. Call from Game.recordAnswer. */
export function fromV3Answer(game: GameLike, qid: string, correct: boolean, skill: SkillId, opts: { persist?: boolean; at?: number } = {}) {
  const st = learning(game);
  const key = `a:${qid}`;
  if (st.bridged[key]) return null;
  st.bridged[key] = 1;
  const m = mapV3Answer(qid, skill);
  return record(game, { discipline: m.discipline, level: m.level, ok: correct, context: m.context, item: m.item, age: m.age, task: m.task, label: m.label, source: 'v3', at: opts.at }, { persist: opts.persist });
}

function reviewEvidence(game: GameLike, cardId: string, ok: boolean, at: number): EvidenceInput {
  const def = conceptDef(cardId);
  const age = def?.age;
  return {
    discipline: def?.discipline || 'historiography',
    level: 'recall',
    ok,
    context: `v3:review${age ? `:age:${age}` : ''}`,
    concept: cardId,
    item: cardId,
    age,
    task: 'recall',
    selfAssessed: true,
    label: age ? `Archive review · Age ${roman(age)}` : 'Archive review',
    source: 'v3',
    at,
  };
}

/** Record one v3 deck review. Call from Game.gradeCard after the review. */
export function fromV3Review(game: GameLike, cardId: string, grade: Grade, opts: { persist?: boolean } = {}) {
  const st = learning(game);
  const s = game.save.srs[cardId];
  if (s) st.srsSeen[cardId] = [s.reps, s.lapses];
  return record(game, reviewEvidence(game, cardId, grade >= 3, Date.now()), opts);
}

function bridgeEssays(game: GameLike, at: number) {
  const st = learning(game);
  for (const [gateId, e] of Object.entries(game.save.essays || {})) {
    const key = `e:${gateId}`;
    if (st.bridged[key] || typeof e?.score !== 'number') continue;
    st.bridged[key] = 1;
    const w = v3Station(gateId);
    const base = { context: `v3:${gateId}`, item: `essay:${gateId}`, age: w?.age, task: 'writing' as const, label: w ? `${w.label} · written argument` : 'A written argument', source: 'v3-essay', at: e.at || at };
    record(game, { ...base, discipline: 'historical-writing', level: 'evaluation', ok: e.score >= 8 }, { persist: false });
    record(game, { ...base, discipline: 'argumentation', level: 'evaluation', ok: e.score >= 8 }, { persist: false });
    if (e.score >= 10) record(game, { ...base, discipline: 'historical-writing', level: 'synthesis', ok: true }, { persist: false });
  }
}

/**
 * Bring every older record into the model: v3 answers, deck reviews, essays
 * and saved investigation progress. Idempotent; safe to call at every launch.
 * Returns the number of evidence events added.
 */
export function bridgeV3(game: GameLike, opts: { persist?: boolean } = {}): number {
  const st = learning(game);
  const before = Object.values(st.cells).reduce((s, c) => s + c.n, 0);
  const at = game.save.updated || game.save.created || Date.now();
  for (const [qid, a] of Object.entries(game.save.answers || {})) {
    if (!a || st.bridged[`a:${qid}`]) continue;
    fromV3Answer(game, qid, !!a.firstCorrect, a.skill, { persist: false, at });
  }
  for (const [id, s] of Object.entries(game.save.srs || {})) {
    if (!s || !s.reps) continue;
    const [r0, l0] = st.srsSeen[id] || [0, 0];
    if (s.reps <= r0) continue;
    const reps = s.reps - r0;
    const lapses = Math.max(0, s.lapses - l0);
    st.srsSeen[id] = [s.reps, s.lapses];
    // Reviews since the last bridge, summarised as one observation: recalled more often than not.
    record(game, reviewEvidence(game, id, lapses * 2 < reps, s.last || at), { persist: false });
  }
  bridgeEssays(game, at);
  bridgeInvestigations(game, { persist: false });
  const added = Object.values(st.cells).reduce((s, c) => s + c.n, 0) - before;
  if (opts.persist !== false && added) game.persist?.();
  return added;
}

/* ----------------------------- investigations ---------------------------- */

/** The learning engine's own view of an investigation event (a superset of the session's). */
export type InvestigationEvent = SessionEvent;

const invStates = (game: GameLike) => (game.save.ext?.investigations || {}) as Record<string, InvestigationState | undefined>;

const ctxOf = (q: Investigation | undefined, quest: string, transfer = false) => `${transfer ? 'transfer' : 'inv'}:${quest}${q ? `|age:${q.age}` : ''}`;

function linkEvidence(game: GameLike, q: Investigation | undefined, quest: string, a: string, b: string, type: LinkType, ok: boolean, at: number) {
  const base = { level: 'application' as Level, ok, context: ctxOf(q, quest), item: `link:${a}|${b}|${type}`, age: q?.age, task: 'construct' as const, label: q ? `${q.title} · evidence board` : 'An evidence board', source: 'investigation', at };
  const ds = new Set<Discipline>(['source-criticism']);
  if (type === 'dates') ds.add('chronology');
  const kinds = [a, b].map((id) => q?.sources.find((s) => s.id === id)?.kind);
  if (kinds.includes('data')) ds.add('quantitative-reasoning');
  if (kinds.includes('map')) ds.add('historical-geography');
  if (kinds.includes('object')) ds.add('archaeological-reasoning');
  for (const d of ds) record(game, { ...base, discipline: d }, { persist: false });
}

function deductionLevel(q: Investigation | undefined, id: string): Level {
  const d = q?.deductions.find((x) => x.id === id);
  return d?.requires?.some((r) => r.startsWith('b-')) ? 'evaluation' : 'application';
}

function deductionEvidence(game: GameLike, q: Investigation | undefined, quest: string, id: string, solved: boolean, at: number) {
  record(
    game,
    { discipline: 'causal-inference', level: deductionLevel(q, id), ok: solved, context: ctxOf(q, quest), item: `ded:${id}`, age: q?.age, task: 'deduction', label: q ? `${q.title} · deduction` : 'A deduction', source: 'investigation', at },
    { persist: false },
  );
}

const SYNTH: Move[] = ['concede', 'qualify'];

function seminarEvidence(game: GameLike, q: Investigation | undefined, quest: string, round: number, move: Move, quality: number, at: number) {
  const resp = q?.seminar.rounds[round]?.responses.find((r) => r.move === move && r.quality === quality);
  const base = { context: ctxOf(q, quest), item: `sem:${round}`, age: q?.age, task: 'argument' as const, label: q ? `${q.title} · seminar` : 'A seminar', source: 'investigation', at };
  for (const d of ['argumentation', 'historiography'] as Discipline[]) {
    record(game, { ...base, discipline: d, level: 'evaluation', ok: quality >= 1 }, { persist: false });
    if (SYNTH.includes(move) || resp?.revise) record(game, { ...base, discipline: d, level: 'synthesis', ok: quality >= 2 }, { persist: false });
  }
}

function judgementCalibration(game: GameLike, q: Investigation, picks: Record<string, Certainty>, at: number) {
  for (const j of q.judgements) {
    const p = picks[j.id];
    if (p) recordJudgementPoint(game, p, j.accept, at);
  }
}

function transferEvidence(game: GameLike, q: Investigation, s: NonNullable<InvestigationState['transfer']>, at: number) {
  const context = ctxOf(q, q.id, true);
  const label = `${q.title} · held-out document`;
  for (const j of q.transfer.judgements) {
    const p = s.certainty[j.id];
    if (!p) continue;
    recordJudgementPoint(game, p, j.accept, at, true);
    record(
      game,
      { discipline: 'source-criticism', level: 'application', ok: judgementOffset(p, j.accept) === 0, context, item: `tj:${j.id}`, age: q.age, task: 'judgement', transfer: true, label, source: 'investigation', at },
      { persist: false },
    );
  }
  if (s.step != null) {
    const step = q.transfer.nextStep[s.step];
    record(
      game,
      { discipline: 'research-methodology', level: 'application', ok: !!step?.best, context, item: `ts:${q.transfer.id}`, age: q.age, task: 'choice', transfer: true, label, source: 'investigation', at },
      { persist: false },
    );
  }
}

/**
 * Map one investigation event into evidence. This is what the live
 * subscription calls; exported so others (and tests) can feed events directly.
 */
export function ingestInvestigationEvent(game: GameLike, e: InvestigationEvent, opts: { persist?: boolean; quest?: Investigation } = {}) {
  const st = learning(game);
  const q = opts.quest || investigationById(e.quest);
  const at = Date.now();
  const s = invStates(game)[e.quest];
  switch (e.type) {
    case 'link':
      linkEvidence(game, q, e.quest, e.a, e.b, e.link, e.ok, at);
      if (e.ok) st.bridged[`inv:${e.quest}:link:${e.a}|${e.b}|${e.link}`] = 1;
      break;
    case 'deduction':
      if (e.solved && st.bridged[`inv:${e.quest}:ded:${e.id}`]) break;
      deductionEvidence(game, q, e.quest, e.id, e.solved, at);
      if (e.solved) st.bridged[`inv:${e.quest}:ded:${e.id}`] = 1;
      break;
    case 'judgement':
      if (!e.committed || !q || !s || st.bridged[`inv:${e.quest}:judge`]) break;
      st.bridged[`inv:${e.quest}:judge`] = 1;
      judgementCalibration(game, q, s.certainty || {}, at);
      break;
    case 'seminar':
      if (e.phase !== 'move' || e.round == null || !e.move) break;
      seminarEvidence(game, q, e.quest, e.round, e.move, e.quality ?? 0, at);
      st.bridged[`inv:${e.quest}:sem:${e.round}`] = 1;
      break;
    case 'transfer':
      if (e.phase !== 'step' || !e.done || !q || !s?.transfer || st.bridged[`inv:${e.quest}:transfer`]) break;
      st.bridged[`inv:${e.quest}:transfer`] = 1;
      transferEvidence(game, q, s.transfer, at);
      break;
    case 'finished':
      if (q && !st.bridged[`inv:${e.quest}:finished`]) {
        st.bridged[`inv:${e.quest}:finished`] = 1;
        note(game, `Closed the case: ${q.title} (Age ${roman(q.age)}).`, at);
      }
      break;
    default:
      return;
  }
  if (opts.persist !== false) game.persist?.();
}

/** Evidence from saved investigation progress not yet recorded (idempotent). */
export function bridgeInvestigations(game: GameLike, opts: { persist?: boolean; quests?: Investigation[] } = {}) {
  const st = learning(game);
  const at = game.save.updated || Date.now();
  for (const [quest, s] of Object.entries(invStates(game))) {
    if (!s) continue;
    const q = opts.quests?.find((x) => x.id === quest) || investigationById(quest);
    for (const l of s.links || []) {
      const key = `inv:${quest}:link:${l.a}|${l.b}|${l.type}`;
      if (st.bridged[key]) continue;
      st.bridged[key] = 1;
      linkEvidence(game, q, quest, l.a, l.b, l.type, true, at);
    }
    for (const id of s.solved || []) {
      if (!q?.deductions.some((d) => d.id === id)) continue;
      const key = `inv:${quest}:ded:${id}`;
      if (st.bridged[key]) continue;
      st.bridged[key] = 1;
      deductionEvidence(game, q, quest, id, true, at);
    }
    for (const m of s.seminar?.moves || []) {
      const key = `inv:${quest}:sem:${m.round}`;
      if (st.bridged[key]) continue;
      st.bridged[key] = 1;
      seminarEvidence(game, q, quest, m.round, m.move, m.quality, at);
    }
    if (q && s.finished && Object.keys(s.certainty || {}).length && !st.bridged[`inv:${quest}:judge`]) {
      st.bridged[`inv:${quest}:judge`] = 1;
      judgementCalibration(game, q, s.certainty, at);
    }
    if (q && s.transfer?.done && !st.bridged[`inv:${quest}:transfer`]) {
      st.bridged[`inv:${quest}:transfer`] = 1;
      transferEvidence(game, q, s.transfer, at);
    }
  }
  if (opts.persist !== false) game.persist?.();
}

/* -------------------------------- connect -------------------------------- */

let unsub: (() => void) | null = null;
let connectedTo: GameLike | null = null;

/**
 * Connect the engine to a running game: bridge older records once and
 * subscribe to investigation events. Safe to call more than once.
 */
export function connectLearning(game: GameLike): () => void {
  if (connectedTo !== game) {
    unsub?.();
    connectedTo = game;
    unsub = onInvestigationEvent((e) => {
      if (connectedTo) ingestInvestigationEvent(connectedTo, e);
    });
  }
  try {
    bridgeV3(game);
  } catch (err) {
    console.error('learning: bridge failed', err);
  }
  return () => {
    unsub?.();
    unsub = null;
    connectedTo = null;
  };
}
