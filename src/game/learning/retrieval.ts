/**
 * Retrieval in context: per-concept memory strength, what is due, and which
 * earlier concepts to weave into a new situation.
 *
 * Memory uses the same FSRS-style scheduler as the v3 deck (state/srs.ts):
 * v3 cards keep their state in save.srs, so the classic review and in-world
 * recollections share one memory; everything else lives in the learning slice.
 *
 * Principles (see docs/CHRONICLE.md for the evidence base):
 *  - delayed retrieval: nothing touched in the last half hour is offered;
 *  - spacing: due concepts and low retrievability come first;
 *  - cumulative review: earlier Ages stay in the pool and are favoured;
 *  - interleaving: consecutive suggestions come from different disciplines
 *    and Ages where possible;
 *  - varied examples: method concepts rotate through different worked
 *    examples, and prompts rotate between variants.
 *  - never unbidden mid-exploration: offers happen only at natural pauses
 *    (an overlay closing, a chapter starting), at most once every few minutes.
 */
import { DAY, retrievability, review, type CardState, type Grade } from '../state/srs';
import { conceptCatalogue, conceptDef, holdsCard, keywords, roman, type ConceptDef, type Example } from './catalogue';
import { learning } from './model';
import type { ConceptState, GameLike } from './types';

export interface ConceptView extends Omit<ConceptDef, 'tracked'> {
  tracked: boolean;
  state?: ConceptState | CardState;
  /** Probability of recall now (0–1); 0 when not yet tracked. */
  strength: number;
  dueAt?: number;
}

export function conceptState(game: GameLike, def: ConceptDef): ConceptState | CardState | undefined {
  return def.v3 ? game.save.srs[def.id] : learning(game).concepts[def.id];
}

function view(game: GameLike, def: ConceptDef, now: number): ConceptView {
  const tracked = def.tracked(game);
  const state = conceptState(game, def);
  const { tracked: _t, ...rest } = def;
  return { ...rest, tracked, state, strength: state ? retrievability(state, now) : 0, dueAt: state?.due };
}

/**
 * Concepts in the player's memory, with their retrieval strength. Untracked
 * concepts (not met yet) are left out unless `all` is set.
 */
export function concepts(game: GameLike, opts: { all?: boolean; now?: number } = {}): ConceptView[] {
  const now = opts.now ?? Date.now();
  return conceptCatalogue()
    .map((d) => view(game, d, now))
    .filter((c) => opts.all || c.tracked);
}

/** A tracked concept that has never been scheduled is due at once (once it is older than the delay). */
function isDue(c: ConceptView, now: number) {
  return c.tracked && (!c.state || c.state.due <= now);
}

/** Concepts due for retrieval now, most overdue first, interleaved by discipline and Age. */
export function due(game: GameLike, now = Date.now()): ConceptView[] {
  const list = concepts(game, { now })
    .filter((c) => isDue(c, now))
    .sort((a, b) => (a.state?.due ?? 0) - (b.state?.due ?? 0));
  return interleaveBy(list);
}

export function interleaveBy(list: ConceptView[]): ConceptView[] {
  const out: ConceptView[] = [];
  const rest = [...list];
  while (rest.length) {
    const prev = out[out.length - 1];
    let i = prev ? rest.findIndex((c) => c.discipline !== prev.discipline && c.age !== prev.age) : 0;
    if (i < 0) i = rest.findIndex((c) => c.discipline !== prev!.discipline);
    if (i < 0) i = 0;
    out.push(rest.splice(i, 1)[0]);
  }
  return out;
}

/* -------------------------------- callbacks ------------------------------- */

/** Nothing retrieved or met in the last half hour is offered: retrieval should be effortful. */
export const MIN_DELAY_MS = 30 * 60_000;

export function normaliseTags(tags: string[]): Set<string> {
  const out = new Set<string>();
  for (const t of tags) {
    if (!t) continue;
    if (/^(age|discipline|kind|kw|skill):/.test(t)) out.add(t.toLowerCase());
    else keywords(t).forEach((k) => out.add(`kw:${k}`));
  }
  return out;
}

export interface Callback {
  concept: ConceptView;
  score: number;
  /** Why this concept, in a few words (shown as the "this reminds you of…" hook). */
  reason: string;
}

/**
 * Earlier concepts to weave into a new situation. `contextTags` may be
 * structured ('age:6', 'discipline:source-criticism') or plain words
 * ('pepper', 'monsoon letters').
 */
export function suggestCallbacks(game: GameLike, contextTags: string[], opts: { limit?: number; now?: number } = {}): Callback[] {
  const now = opts.now ?? Date.now();
  const limit = opts.limit ?? 3;
  const tags = normaliseTags(contextTags);
  const here = [...tags].find((t) => t.startsWith('age:'));
  const hereAge = here ? Number(here.slice(4)) : undefined;
  const scored: Callback[] = [];
  for (const c of concepts(game, { now })) {
    // Delayed retrieval: a concept noticed for the first time starts its delay now.
    if (!c.state) {
      markSeen(game, c.id, now);
      continue;
    }
    const last = c.state.last ?? 0;
    const seen = (c.state as ConceptState).seen ?? 0;
    if (last && now - last < MIN_DELAY_MS) continue;
    if (!last && seen && now - seen < MIN_DELAY_MS) continue;
    const shared = c.tags.filter((t) => tags.has(t) && !t.startsWith('kind:'));
    const kw = shared.filter((t) => t.startsWith('kw:'));
    const dueNow = isDue(c, now);
    let score = shared.length * 1.5 + kw.length * 0.5 + (dueNow ? 2 : 0) + (1 - (c.state.reps ? c.strength : 0.5)) * 1.5;
    if (hereAge && c.age && c.age < hereAge) score += 0.6; // cumulative: reach back
    if (hereAge && c.age === hereAge) score -= 0.4; // what was just met is least in need
    const overdueDays = (now - c.state.due) / DAY;
    if (overdueDays > 0) score += Math.min(1, overdueDays / 7);
    const reason = kw.length
      ? `It touches on ${kw
          .slice(0, 2)
          .map((t) => t.slice(3))
          .join(' and ')}`
      : dueNow
        ? c.age
          ? `From Age ${roman(c.age)}, and due to be recalled`
          : 'Due to be recalled'
        : c.age && hereAge && c.age < hereAge
          ? `Something from an earlier Age`
          : 'Something from your notes';
    scored.push({ concept: c, score, reason });
  }
  scored.sort((a, b) => b.score - a.score);
  // Interleave: avoid two from the same discipline or Age in a row.
  const out: Callback[] = [];
  const rest = [...scored];
  while (out.length < limit && rest.length) {
    const prev = out[out.length - 1]?.concept;
    let i = prev ? rest.findIndex((x) => x.concept.discipline !== prev.discipline && x.concept.age !== prev.age && x.score >= rest[0].score - 1.5) : 0;
    if (i < 0) i = 0;
    out.push(rest.splice(i, 1)[0]);
  }
  return out;
}

/* ------------------------------- variants ------------------------------- */

export type RecallMode = 'recall' | 'example' | 'order';

export interface Prompt {
  mode: RecallMode;
  prompt: string;
  answer: string;
  /** For method concepts: the worked example to reason about. */
  example?: Example;
  /** For chronology: the items to order (a varied subset), correct order by key. */
  events?: { label: string; key: number; when: string }[];
}

/**
 * The prompt for this retrieval. Varies examples and subsets between visits
 * so the player retrieves the idea, not the wording of one card.
 */
export function promptFor(game: GameLike, c: ConceptView | ConceptDef, seed = Date.now()): Prompt {
  const st = learning(game).concepts[c.id];
  const variant = (st?.variant ?? -1) + 1;
  if (c.kind === 'method' && c.examples?.length) {
    const held = c.examples.filter((x) => holdsCard(game, x));
    const pool = held.length ? held : c.examples;
    // A different Age from last time where possible.
    const lastAge = pool.find((x) => x.id === st?.example)?.age;
    const fresh = pool.filter((x) => x.id !== st?.example && x.age !== lastAge);
    const from = fresh.length ? fresh : pool;
    const example = from[(variant + Math.floor(seed / 1000)) % from.length];
    return { mode: 'example', prompt: c.prompt, answer: example.card.caveat, example };
  }
  if (c.kind === 'chronology' && c.events && c.events.length >= 3) {
    const sorted = [...c.events].sort((a, b) => a.key - b.key);
    const n = Math.min(4, sorted.length);
    let set = sorted;
    if (sorted.length > n) {
      // Varied subsets: a sliding window on even visits, alternate items on odd ones.
      if (variant % 2 === 0) {
        const start = (variant / 2) % (sorted.length - n + 1);
        set = sorted.slice(start, start + n);
      } else {
        const off = ((variant - 1) / 2) % 2;
        set = sorted.filter((_, i) => i % 2 === off).slice(0, n);
        if (set.length < 3) set = sorted.slice(0, n);
      }
    }
    return { mode: 'order', prompt: c.prompt, answer: set.map((e) => `${e.label} (${e.when})`).join('; '), events: set };
  }
  return { mode: 'recall', prompt: c.prompt, answer: c.answer };
}

/* ------------------------------- scheduling ------------------------------ */

/**
 * Reschedule a concept after a retrieval (grade 1 forgot … 4 easy). v3 cards
 * update save.srs, so the classic review sees the same memory. Does not persist.
 */
export function reschedule(game: GameLike, conceptId: string, grade: Grade, opts: { now?: number; example?: string } = {}): ConceptState | CardState | undefined {
  const def = conceptDef(conceptId);
  if (!def) return undefined;
  const now = opts.now ?? Date.now();
  if (def.v3) {
    const next = review(game.save.srs[def.id], grade, now);
    game.save.srs[def.id] = next;
    const st = learning(game);
    st.srsSeen[def.id] = [next.reps, next.lapses];
    const meta = (st.concepts[def.id] = { ...(st.concepts[def.id] || next), variant: ((st.concepts[def.id]?.variant ?? -1) + 1) % 1000 });
    meta.last = now;
    return next;
  }
  const st = learning(game);
  const prev = st.concepts[def.id];
  const next = review(prev && prev.reps ? prev : undefined, grade, now) as ConceptState;
  next.seen = prev?.seen ?? now;
  next.variant = ((prev?.variant ?? -1) + 1) % 1000;
  next.example = opts.example ?? prev?.example;
  st.concepts[def.id] = next;
  return next;
}

/** Note that a concept was met (starts the delay before its first retrieval). */
export function markSeen(game: GameLike, conceptId: string, now = Date.now()) {
  const st = learning(game);
  const c = st.concepts[conceptId];
  if (c) c.seen = c.seen ?? now;
  else st.concepts[conceptId] = { s: 1, d: 5, due: now + MIN_DELAY_MS, last: 0, reps: 0, lapses: 0, seen: now };
}
