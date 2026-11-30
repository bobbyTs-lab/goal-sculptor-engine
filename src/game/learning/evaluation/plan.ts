/**
 * What each evaluation sitting contains, and how its results are recorded.
 *
 *  - Starting check (diagnostic, optional, about ten minutes): one form,
 *    drawn across Ages, method-heavy, with a writing sample at the end.
 *  - Post-chapter check (optional, about four minutes): the chapter's Age,
 *    a second form, plus unfamiliar evidence from another Age.
 *  - Delayed retention check (a week later, only with consent): the same
 *    Age, the third form.
 *
 * Sittings never reuse an item already taken in an earlier sitting.
 */
import { AGES } from '../../content';
import { hash, rng } from '../../engine/rng';
import { record } from '../model';
import type { GameLike, TaskType } from '../types';
import { formItems, type EvalItem, type Form } from './items';
import { logEvent, study, type Phase } from './study';

export interface ItemResult {
  /** null when skipped or not scorable (a writing sample). */
  ok: boolean | null;
  confidence?: number;
  /** Response time, ms. */
  rt: number;
  self?: boolean;
  text?: string;
  /** Writing: rubric points ticked. */
  rubric?: number;
  skipped?: boolean;
  /** Classification / ordering: parts right out of total. */
  parts?: { right: number; total: number };
}

function seeded<T>(list: T[], seed: string): T[] {
  const r = rng(hash(seed));
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r.next() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Item ids the player has already taken in any sitting (from the save, not the optional log). */
function takenIds(game: GameLike): Set<string> {
  return new Set(study(game).taken);
}

export function markTaken(game: GameLike, ids: string[]) {
  const st = study(game);
  st.taken = [...new Set([...st.taken, ...ids])];
}

/** Was the item's source met in play (so a gain may reflect practice, not transfer)? */
export function seenInPlay(game: GameLike, it: EvalItem): boolean {
  if (it.kind === 'choice') return !!(it.ref && game.save.answers[it.ref]);
  if (it.kind === 'recall') return !!(it.ref && game.save.srs[it.ref]);
  if (it.kind === 'caveat' || it.kind === 'write') return !!(it.ref && game.save.cards[it.ref]);
  if (it.kind === 'classify' && it.source === 'v3') return !!(it.ref && game.save.stationsDone[it.ref]);
  return false;
}

export function diagnosticItems(game: GameLike, form: Form): EvalItem[] {
  const seed = `${study(game).pid}:diag`;
  const pool = formItems(form);
  const pick = (k: EvalItem['kind'], n: number, f: (x: EvalItem) => boolean = () => true) => seeded(pool.filter((x) => x.kind === k && f(x)), `${seed}:${k}`).slice(0, n);
  const spread = (k: EvalItem['kind'], ages: number[]) =>
    ages.map((a, i) => seeded(pool.filter((x) => x.kind === k && x.age === a), `${seed}:${k}:${i}`)[0]).filter((x): x is EvalItem => !!x);
  const out: EvalItem[] = [
    ...pick('order', 1),
    ...spread('choice', [2, 6, 10]),
    ...pick('classify', 1, (x) => x.source === 'new'),
    ...pick('classify', 1, (x) => x.source === 'v3' && x.discipline === 'causal-inference'),
    ...pick('classify', 1, (x) => x.source === 'v3' && x.discipline === 'historiography'),
    ...spread('caveat', [4, 8]),
    ...spread('write', [11]),
  ];
  return out;
}

export function checkItems(game: GameLike, age: number, form: Form, phase: 'post' | 'delayed'): EvalItem[] {
  const seed = `${study(game).pid}:${phase}:${age}`;
  const taken = takenIds(game);
  const pool = formItems(form).filter((x) => !taken.has(x.id));
  const here = (k: EvalItem['kind']) => seeded(pool.filter((x) => x.kind === k && x.age === age), `${seed}:${k}`);
  const out: EvalItem[] = [...here('choice').slice(0, 2), ...here('recall').slice(0, 1)];
  const cls = here('classify')[0] || seeded(pool.filter((x) => x.kind === 'order' || (x.kind === 'classify' && x.source === 'new')), `${seed}:x`)[0];
  if (cls) out.push(cls);
  // Unfamiliar evidence: from an Age the player has not completed, if there is one.
  const done = new Set(AGES.filter((a) => game.save.ageDone?.[a.id]).map((a) => a.num));
  const others = pool.filter((x) => x.kind === 'caveat' && x.age !== age);
  const unfamiliar = others.filter((x) => !done.has(x.age!) && !seenInPlay(game, x));
  const cav = seeded(unfamiliar.length ? unfamiliar : others, `${seed}:cv`)[0];
  if (cav) out.push(cav);
  const wr = seeded(pool.filter((x) => x.kind === 'write' && x.age === age && x.id !== `wr:${cav?.ref}`), `${seed}:wr`)[0];
  if (wr) out.push(wr);
  return out;
}

const TASK: Record<EvalItem['kind'], TaskType> = {
  choice: 'choice',
  recall: 'recall',
  order: 'construct',
  classify: 'judgement',
  caveat: 'explain',
  write: 'writing',
};

/**
 * Record one item's result: into the mastery model (as genuine evidence,
 * in a context named for the sitting) and, with consent, into the study log.
 * Skipped and unscored items add no evidence.
 */
export function recordItemResult(game: GameLike, it: EvalItem, r: ItemResult, phase: Phase, form: Form) {
  const seen = seenInPlay(game, it);
  const transfer = it.kind === 'caveat' ? !seen : it.source === 'new';
  const ctx = phase === 'diagnostic' ? 'eval:diagnostic' : `eval:${phase}${it.age ? `:age:${it.age}` : ''}`;
  const label = phase === 'diagnostic' ? 'The starting check' : phase === 'post' ? 'A post-chapter check' : 'A retention check';
  if (r.ok !== null && !r.skipped) {
    record(
      game,
      {
        discipline: it.discipline,
        level: it.level,
        ok: r.ok,
        context: ctx,
        item: it.id,
        age: it.age,
        task: TASK[it.kind],
        confidence: r.confidence,
        selfAssessed: r.self,
        transfer,
        label,
        source: `eval-${phase}`,
      },
      { persist: false },
    );
  }
  if (it.kind === 'write' && !r.skipped && r.rubric !== undefined) {
    // Self-rated against the rubric: weak evidence, recorded as such.
    record(
      game,
      { discipline: 'historical-writing', level: 'explanation', ok: r.rubric >= 3, context: ctx, item: it.id, age: it.age, task: 'writing', selfAssessed: true, label: `${label} · writing sample`, source: `eval-${phase}` },
      { persist: false },
    );
  }
  logEvent(game, {
    phase,
    item: it.id,
    form,
    kind: it.kind,
    age: it.age,
    discipline: it.discipline,
    level: it.level,
    ok: r.ok,
    confidence: r.confidence ?? null,
    rt: Math.round(r.rt),
    seen,
    self: r.self || undefined,
    transfer: transfer || undefined,
    rubric: r.rubric,
    skipped: r.skipped || undefined,
    text: r.text,
  });
}
