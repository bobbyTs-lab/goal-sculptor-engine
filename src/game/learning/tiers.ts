/**
 * Five descriptive tiers of demonstrated capability. They are descriptions
 * of work the player has shown in the game, never accredited qualifications,
 * and the game says so wherever they appear.
 *
 * A tier is reached when every one of its requirements, and every lower
 * tier's, is met. Requirements count distinct situations and Ages, never
 * volume, and each needs the model's estimate to agree (≥ 0.5) so a single
 * lucky success among many failures does not count.
 */
import { calibration, isCalibrated } from './calibration';
import { cellKey, cellsAtLeast, isSecure, learning, setTierWatcher, successContexts } from './model';
import type { Discipline, GameLike, Level, Milestone } from './types';
import { DISCIPLINES, DISCIPLINE_INFO, LEVELS, LEVEL_INFO, levelIndex } from './types';
import { concepts } from './retrieval';

export const TIERS = ['foundational', 'undergraduate', 'advanced-undergraduate', 'graduate-preparation', 'research-preparation'] as const;
export type TierId = (typeof TIERS)[number];

export const TIER_INFO: Record<TierId, { name: string; blurb: string }> = {
  foundational: { name: 'Foundational', blurb: 'You place events in time, ask who made a source and why, and hold on to what you learn.' },
  undergraduate: { name: 'Undergraduate', blurb: 'You apply historical method to material you have not met, and explain your reasoning.' },
  'advanced-undergraduate': { name: 'Advanced undergraduate', blurb: 'You compare cases, weigh interpretations and argue from evidence.' },
  'graduate-preparation': { name: 'Graduate preparation', blurb: 'You judge sources and scholarship across periods, and you know how sure to be.' },
  'research-preparation': { name: 'Research preparation', blurb: 'You synthesise across disciplines and Ages, and revise your views in the light of evidence.' },
};

export const TIER_DISCLAIMER = 'A description of work you have shown in CHRONICLE, not a qualification. No institution awards or recognises it.';

export type Requirement =
  /** Success at `level` or above in a discipline, in N distinct Ages and/or contexts. */
  | { kind: 'evidence'; discipline: Discipline; level: Level; ages?: number; contexts?: number }
  /** N disciplines with any success at `level` or above. */
  | { kind: 'breadth'; level: Level; count: number }
  /** N disciplines secure (mastered) at `level` or above. */
  | { kind: 'secure'; level: Level; count: number }
  /** Success at `level` or above on unfamiliar material, in N distinct contexts. */
  | { kind: 'transfer'; level: Level; contexts: number }
  /** Confidence calibration over enough rated answers. */
  | { kind: 'calibration'; minItems: number; maxBrier: number; maxBias?: number; maxJudgementOff?: number }
  /** N concepts retained over spaced reviews. */
  | { kind: 'retention'; concepts: number };

const REQS: Record<TierId, Requirement[]> = {
  foundational: [
    { kind: 'evidence', discipline: 'chronology', level: 'recall', contexts: 2 },
    { kind: 'evidence', discipline: 'source-criticism', level: 'recall', contexts: 2 },
    { kind: 'breadth', level: 'recall', count: 4 },
    { kind: 'retention', concepts: 5 },
  ],
  undergraduate: [
    { kind: 'evidence', discipline: 'source-criticism', level: 'application', ages: 3 },
    { kind: 'evidence', discipline: 'causal-inference', level: 'application', ages: 2 },
    { kind: 'evidence', discipline: 'chronology', level: 'application', contexts: 2 },
    { kind: 'breadth', level: 'application', count: 6 },
    { kind: 'secure', level: 'recall', count: 2 },
    { kind: 'retention', concepts: 15 },
  ],
  'advanced-undergraduate': [
    { kind: 'evidence', discipline: 'comparative-history', level: 'comparison', ages: 2 },
    { kind: 'evidence', discipline: 'historiography', level: 'evaluation', ages: 2 },
    { kind: 'evidence', discipline: 'argumentation', level: 'evaluation', contexts: 2 },
    { kind: 'transfer', level: 'application', contexts: 2 },
    { kind: 'secure', level: 'application', count: 3 },
    { kind: 'breadth', level: 'application', count: 8 },
    { kind: 'calibration', minItems: 12, maxBrier: 0.25 },
  ],
  'graduate-preparation': [
    { kind: 'evidence', discipline: 'source-criticism', level: 'evaluation', ages: 3 },
    { kind: 'evidence', discipline: 'historiography', level: 'evaluation', ages: 3 },
    { kind: 'calibration', minItems: 25, maxBrier: 0.2, maxBias: 0.1, maxJudgementOff: 0.75 },
    { kind: 'evidence', discipline: 'causal-inference', level: 'evaluation', ages: 2 },
    { kind: 'evidence', discipline: 'research-methodology', level: 'application', contexts: 2 },
    { kind: 'evidence', discipline: 'historical-writing', level: 'evaluation', contexts: 2 },
    { kind: 'secure', level: 'evaluation', count: 2 },
    { kind: 'breadth', level: 'application', count: 10 },
  ],
  'research-preparation': [
    { kind: 'breadth', level: 'synthesis', count: 3 },
    { kind: 'evidence', discipline: 'argumentation', level: 'synthesis', contexts: 3 },
    { kind: 'evidence', discipline: 'research-methodology', level: 'evaluation', contexts: 2 },
    { kind: 'evidence', discipline: 'historical-writing', level: 'synthesis', contexts: 2 },
    { kind: 'evidence', discipline: 'quantitative-reasoning', level: 'application', contexts: 2 },
    { kind: 'transfer', level: 'evaluation', contexts: 3 },
    { kind: 'calibration', minItems: 40, maxBrier: 0.18, maxBias: 0.08, maxJudgementOff: 0.6 },
    { kind: 'secure', level: 'evaluation', count: 5 },
    { kind: 'breadth', level: 'application', count: 12 },
  ],
};

/** The explicit requirements of one tier (not including lower tiers'). */
export function requirementsFor(tier: TierId): Requirement[] {
  return REQS[tier];
}

const lv = (l: Level) => LEVEL_INFO[l].name.toLowerCase();
const dn = (d: Discipline) => DISCIPLINE_INFO[d].name;
const levelPhrase = (l: Level) => (l === 'synthesis' ? 'synthesis' : `${lv(l)}-level`);

export function describeRequirement(r: Requirement): string {
  switch (r.kind) {
    case 'evidence': {
      const where = [r.ages ? `${r.ages} different Ages` : '', r.contexts ? `${r.contexts} different situations` : ''].filter(Boolean).join(' and ');
      return `${levelPhrase(r.level)[0].toUpperCase()}${levelPhrase(r.level).slice(1)} evidence in ${dn(r.discipline).toLowerCase()}, in ${where}`;
    }
    case 'breadth':
      return `${levelPhrase(r.level)[0].toUpperCase()}${levelPhrase(r.level).slice(1)} evidence in ${r.count} of the 14 disciplines`;
    case 'secure':
      return `${r.count} ${r.count === 1 ? 'discipline' : 'disciplines'} secure at ${lv(r.level)} or above (shown across varied situations and kinds of task)`;
    case 'transfer':
      return `${levelPhrase(r.level)[0].toUpperCase()}${levelPhrase(r.level).slice(1)} success on unfamiliar material, in ${r.contexts} different situations`;
    case 'calibration':
      return r.maxBias !== undefined
        ? `Calibrated judgement: over at least ${r.minItems} answers with your certainty marked, a Brier score of ${r.maxBrier} or less and confidence within ${Math.round(r.maxBias * 100)} points of accuracy`
        : `Certainty marked on at least ${r.minItems} answers, scoring better than an even guess (Brier ${r.maxBrier} or less)`;
    case 'retention':
      return `${r.concepts} things you have learned, still recalled after spaced reviews`;
  }
}

export interface RequirementCheck {
  req: Requirement;
  text: string;
  met: boolean;
  have: number;
  need: number;
  detail?: string;
}

const MIN_P = 0.5;

function evidenceCount(game: GameLike, d: Discipline, l: Level, by: 'ages' | 'contexts', transferOnly = false): number {
  const cells = cellsAtLeast(game, d, l);
  if (!cells.some((c) => c.p >= MIN_P)) return 0;
  const set = new Set<string>();
  for (const c of cells)
    for (const [ctx, x] of successContexts(c)) {
      if (transferOnly && !x.transfer) continue;
      if (by === 'ages') {
        if (x.age) set.add(String(x.age));
      } else set.add(ctx);
    }
  return set.size;
}

function disciplinesWith(game: GameLike, l: Level, test: 'any' | 'secure'): Discipline[] {
  const st = learning(game);
  return DISCIPLINES.filter((d) => {
    const cells = LEVELS.filter((x) => levelIndex(x) >= levelIndex(l)).map((x) => st.cells[cellKey(d, x)]);
    return test === 'secure' ? cells.some((c) => isSecure(c)) : cells.some((c) => c && c.ok > 0 && c.p >= MIN_P);
  });
}

function transferContexts(game: GameLike, l: Level): number {
  const set = new Set<string>();
  for (const d of DISCIPLINES)
    for (const c of cellsAtLeast(game, d, l)) {
      if (c.p < MIN_P) continue;
      for (const [ctx, x] of successContexts(c)) if (x.transfer) set.add(ctx);
    }
  return set.size;
}

/** Concepts with at least two reviews, more successes than lapses, and stability of two days or more. */
export function retainedConcepts(game: GameLike): number {
  return concepts(game).filter((c) => c.state && c.state.reps >= 2 && c.state.lapses * 2 < c.state.reps && c.state.s >= 2).length;
}

export function checkRequirement(game: GameLike, r: Requirement): RequirementCheck {
  const text = describeRequirement(r);
  switch (r.kind) {
    case 'evidence': {
      const parts: { have: number; need: number; what: string }[] = [];
      if (r.ages) parts.push({ have: evidenceCount(game, r.discipline, r.level, 'ages'), need: r.ages, what: 'Ages' });
      if (r.contexts) parts.push({ have: evidenceCount(game, r.discipline, r.level, 'contexts'), need: r.contexts, what: 'situations' });
      const met = parts.every((p) => p.have >= p.need);
      const have = parts.reduce((s, p) => s + Math.min(p.have, p.need), 0);
      const need = parts.reduce((s, p) => s + p.need, 0);
      return { req: r, text, met, have, need, detail: parts.map((p) => `${Math.min(p.have, p.need)} of ${p.need} ${p.what}`).join(', ') };
    }
    case 'breadth': {
      const have = disciplinesWith(game, r.level, 'any').length;
      return { req: r, text, met: have >= r.count, have: Math.min(have, r.count), need: r.count, detail: `${have} of ${r.count} disciplines` };
    }
    case 'secure': {
      const ds = disciplinesWith(game, r.level, 'secure');
      return { req: r, text, met: ds.length >= r.count, have: Math.min(ds.length, r.count), need: r.count, detail: ds.length ? `secure so far: ${ds.map((d) => dn(d).toLowerCase()).join(', ')}` : 'none secure yet' };
    }
    case 'transfer': {
      const have = transferContexts(game, r.level);
      return { req: r, text, met: have >= r.contexts, have: Math.min(have, r.contexts), need: r.contexts, detail: `${have} of ${r.contexts}` };
    }
    case 'calibration': {
      const c = calibration(game);
      const met = isCalibrated(c, r);
      const n = c.confidence.n;
      const detail = n
        ? `${n} rated so far; Brier ${c.confidence.brier.toFixed(2)}, confidence ${c.confidence.bias >= 0 ? '+' : ''}${Math.round(c.confidence.bias * 100)} points against accuracy`
        : 'no rated answers yet';
      return { req: r, text, met, have: met ? r.minItems : Math.min(n, r.minItems - 1), need: r.minItems, detail };
    }
    case 'retention': {
      const have = retainedConcepts(game);
      return { req: r, text, met: have >= r.concepts, have: Math.min(have, r.concepts), need: r.concepts, detail: `${have} of ${r.concepts}` };
    }
  }
}

export function checkTier(game: GameLike, tier: TierId): RequirementCheck[] {
  return requirementsFor(tier).map((r) => checkRequirement(game, r));
}

/** The highest tier whose requirements, and all lower tiers' requirements, are met; null before Foundational. */
export function tierOf(game: GameLike): TierId | null {
  let reached: TierId | null = null;
  for (const t of TIERS) {
    if (checkTier(game, t).every((c) => c.met)) reached = t;
    else break;
  }
  return reached;
}

/** True when the player has reached `tier` or higher. For gating advanced content. */
export function hasTier(game: GameLike, tier: TierId): boolean {
  const t = tierOf(game);
  return t !== null && TIERS.indexOf(t) >= TIERS.indexOf(tier);
}

export function nextTier(game: GameLike): TierId | null {
  const t = tierOf(game);
  const i = t === null ? 0 : TIERS.indexOf(t) + 1;
  return TIERS[i] ?? null;
}

// Let record() add a history line when a new tier is reached.
setTierWatcher((game): Milestone | null => {
  const st = learning(game);
  const t = tierOf(game);
  if (t === st.tier) return null;
  const rose = t !== null && (st.tier === null || TIERS.indexOf(t) > TIERS.indexOf(st.tier as TierId));
  st.tier = t;
  return rose ? { at: Date.now(), kind: 'tier', text: `Reading at ${TIER_INFO[t!].name} level: every requirement shown.` } : null;
});
