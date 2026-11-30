/**
 * The story's saved state and the rules that read it: flags, relationships,
 * the profile counters, marginal notes, and the learning tier.
 */
import { getExt } from '../state/save';
import { chapterResults, type ChapterResult } from './performance';
import type { CastId, Cond, Counter, Effects, FlagValue, StoryHost, StoryState } from './types';

export const STORY_KEY = 'story';

export const freshStory = (): StoryState => ({ flags: {}, rel: {}, counters: {}, notes: {}, read: {}, seen: {} });

/** The story slice of the save: getExt(save, 'story', freshStory), filled in if an older save lacks a field. */
export function storyState(game: StoryHost): StoryState {
  const s = getExt<StoryState>(game.save, STORY_KEY, freshStory);
  s.flags = s.flags || {};
  s.rel = s.rel || {};
  s.counters = s.counters || {};
  s.notes = s.notes || {};
  s.read = s.read || {};
  s.seen = s.seen || {};
  return s;
}

/** The flags store. */
export function storyFlags(game: StoryHost): Record<string, FlagValue> {
  return storyState(game).flags;
}

export const REL_MIN = -5;
export const REL_MAX = 5;

/** How the player stands with a character, from -5 (cold) to +5 (close). 0 is a stranger. */
export function relationship(game: StoryHost, id: CastId): number {
  return storyState(game).rel[id] || 0;
}

export function relationshipLabel(v: number): string {
  if (v >= 4) return 'close';
  if (v >= 2) return 'warm';
  if (v >= 1) return 'friendly';
  if (v <= -3) return 'cold';
  if (v <= -1) return 'wary';
  return 'cordial';
}

export function counter(game: StoryHost, c: Counter): number {
  return storyState(game).counters[c] || 0;
}

export function playerName(game: StoryHost): string {
  return storyState(game).name || 'Reader';
}

/* ------------------------------- the tier ------------------------------- */

export const TIER_NAMES = ['novice', 'apprentice', 'journeyman', 'scholar'] as const;

type TierFn = (game: unknown) => unknown;
let injectedTier: TierFn | null = null;

/** Let the learning engine (or a test) supply the tier directly. */
export function setTierSource(fn: TierFn | null) {
  injectedTier = fn;
}

// The learning engine is being built alongside this module. If it exists and
// exports tierOf(game), use it; until then, estimate a tier from the save.
const learningModules = import.meta.glob(['../learning/index.ts', '../learning/tier.ts', '../learning/tiers.ts'], { eager: true }) as Record<
  string,
  Record<string, unknown>
>;
/** Whatever the learning engine exports (empty until it exists). */
export const LEARNING: Record<string, unknown> = Object.assign({}, ...Object.values(learningModules));
const learningTier = (typeof LEARNING.tierOf === 'function' ? LEARNING.tierOf : undefined) as TierFn | undefined;

/** The learning engine's tier ids, mapped onto the story's four tiers. */
const ENGINE_TIERS: Record<string, number> = {
  foundational: 1,
  undergraduate: 1,
  'advanced-undergraduate': 2,
  'graduate-preparation': 3,
  'research-preparation': 3,
};

/** Normalise whatever a tier source returns to 0–3. */
export function normaliseTier(v: unknown): number | null {
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    return normaliseTier(o.tier ?? o.level ?? o.index ?? o.name ?? o.id);
  }
  if (typeof v === 'number' && Number.isFinite(v)) return Math.max(0, Math.min(3, Math.round(v)));
  if (typeof v === 'string') {
    const s = v.toLowerCase();
    if (ENGINE_TIERS[s] !== undefined) return ENGINE_TIERS[s];
    const known: Record<string, number> = {
      novice: 0, beginner: 0, newcomer: 0, reader: 0,
      apprentice: 1, student: 1, developing: 1, bachelor: 1,
      journeyman: 2, practitioner: 2, competent: 2, proficient: 2, master: 2,
      scholar: 3, expert: 3, advanced: 3, doctoral: 3, historian: 3,
    };
    for (const k of Object.keys(known)) if (s.includes(k)) return known[k];
    const n = Number(s);
    if (Number.isFinite(n)) return normaliseTier(n);
  }
  return null;
}

/** A fallback tier from the v3 save: chapters completed, adjusted by first-try accuracy. */
export function estimateTier(game: StoryHost): number {
  const save = game.save;
  const done = Object.values(save.ageDone || {}).filter(Boolean).length;
  let t = done >= 10 ? 3 : done >= 6 ? 2 : done >= 3 ? 1 : 0;
  const answers = Object.values(save.answers || {});
  if (answers.length >= 30) {
    const first = answers.filter((a) => a.firstCorrect).length / answers.length;
    if (first >= 0.8) t += 1;
    else if (first < 0.4) t -= 1;
  }
  if (save.viva?.passed) t = 3;
  return Math.max(0, Math.min(3, t));
}

/** The learning tier, 0 novice … 3 scholar. Conversations grow more sophisticated with it. */
export function storyTier(game: StoryHost): number {
  for (const f of [injectedTier, learningTier]) {
    if (!f) continue;
    try {
      const t = normaliseTier(f(game));
      if (t !== null) return t;
    } catch {
      /* the learning engine may not be ready for this save; fall through */
    }
  }
  return estimateTier(game);
}

/* ---------------------------- conditions ---------------------------- */

export interface EvalCtx {
  state: StoryState;
  tier: number;
  /** How the reader did in each chapter's investigation, by Age (performance.ts). */
  results?: Record<number, ChapterResult>;
  /** The chapter of the scene being played, for `did` without an age. */
  age?: number;
}

export function ctxFor(game: StoryHost): EvalCtx {
  return { state: storyState(game), tier: storyTier(game), results: chapterResults(game) };
}

const oneOf = <T>(want: T | T[] | undefined, got: T) => want === undefined || (Array.isArray(want) ? want.includes(got) : want === got);

/** Whether a numeric flag compares as asked with a number or another flag. */
function compares(f: Record<string, FlagValue>, [k, op, rhs]: NonNullable<Cond['cmp']>): boolean {
  const a = Number(f[k]) || 0;
  const b = typeof rhs === 'number' ? rhs : Number(f[rhs]) || 0;
  return op === '>' ? a > b : op === '>=' ? a >= b : op === '<' ? a < b : op === '<=' ? a <= b : a === b;
}

export function holds(c: Cond | undefined, x: EvalCtx): boolean {
  if (!c) return true;
  const f = x.state.flags;
  if (c.flag !== undefined && !f[c.flag]) return false;
  if (c.not !== undefined && f[c.not]) return false;
  if (c.eq && f[c.eq[0]] !== c.eq[1]) return false;
  if (c.ne && f[c.ne[0]] === c.ne[1]) return false;
  if (c.tier !== undefined && x.tier < c.tier) return false;
  if (c.tierBelow !== undefined && x.tier >= c.tierBelow) return false;
  if (c.rel && (x.state.rel[c.rel[0]] || 0) < c.rel[1]) return false;
  if (c.relBelow && (x.state.rel[c.relBelow[0]] || 0) >= c.relBelow[1]) return false;
  if (c.count && (x.state.counters[c.count[0]] || 0) < c.count[1]) return false;
  if (c.seen !== undefined && !x.state.seen[c.seen]) return false;
  if (c.notSeen !== undefined && x.state.seen[c.notSeen]) return false;
  if (c.hasNote !== undefined && !x.state.notes[c.hasNote]) return false;
  if (c.noNote !== undefined && x.state.notes[c.noNote]) return false;
  if (c.did) {
    const r = x.results?.[c.did.age ?? x.age ?? 0];
    if (!oneOf(c.did.standing, r?.standing ?? 'fair')) return false;
    if (!oneOf(c.did.lean, r?.lean ?? 'none')) return false;
  }
  if (c.cmp && !compares(f, c.cmp)) return false;
  if (c.any && !c.any.some((k) => holds(k, x))) return false;
  if (c.all && !c.all.every((k) => holds(k, x))) return false;
  return true;
}

/* ------------------------------ effects ------------------------------ */

export function applyEffects(s: StoryState, e: Effects): string[] {
  const newNotes: string[] = [];
  if (e.set) for (const [k, v] of Object.entries(e.set)) s.flags[k] = v;
  if (e.inc) for (const [k, v] of Object.entries(e.inc)) s.flags[k] = (Number(s.flags[k]) || 0) + v;
  if (e.add) for (const [k, v] of Object.entries(e.add)) s.counters[k as Counter] = (s.counters[k as Counter] || 0) + (v || 0);
  if (e.rel)
    for (const [k, v] of Object.entries(e.rel))
      s.rel[k as CastId] = Math.max(REL_MIN, Math.min(REL_MAX, (s.rel[k as CastId] || 0) + (v || 0)));
  if (e.note && !s.notes[e.note]) {
    s.notes[e.note] = Date.now();
    newNotes.push(e.note);
  }
  return newNotes;
}
