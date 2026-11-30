/**
 * Attempts, alternate forms and diagnostics. Saved under
 * getExt(save, 'viva4', initVivaState).
 *
 * Integrity comes from alternate forms and from never revealing secure
 * answers, not from waiting: there is no cooldown. Forms the candidate has
 * seen are tracked, and unseen forms are drawn first.
 */

import { AGES } from '../index';
import type { Age } from '../types';
import { FORMS, STAGE_ORDER } from './bank';
import { STAGES } from './committee';
import type { Outcome } from './scoring';
import type { StageId, VivaForm } from './types';

export const VIVA_EXT_KEY = 'viva4';

export interface AttemptRecord {
  at: number;
  forms: Partial<Record<StageId, string>>;
  /** Bands only: no item-level detail is kept. */
  bands: Partial<Record<StageId, string>>;
  total: number;
  outcome: Outcome | 'withdrawn';
  oral: boolean;
}

export interface InProgress {
  startedAt: number;
  forms: Record<StageId, string>;
  /** Index of the next stage to sit. */
  next: number;
  /** Serialised results of finished stages (see Viva.tsx). */
  done: unknown[];
}

export interface VivaState {
  /** Form ids shown, per stage, oldest first. */
  seen: Record<StageId, string[]>;
  attempts: AttemptRecord[];
  current?: InProgress;
}

export const initVivaState = (): VivaState => ({
  seen: Object.fromEntries(STAGE_ORDER.map((s) => [s, []])) as Record<StageId, string[]>,
  attempts: [],
});

/** Make an old or partial save slice safe to use. */
export function repairState(v: Partial<VivaState> | undefined): VivaState {
  const base = initVivaState();
  if (!v || typeof v !== 'object') return base;
  for (const s of STAGE_ORDER) base.seen[s] = Array.isArray(v.seen?.[s]) ? v.seen![s].filter((x) => typeof x === 'string') : [];
  base.attempts = Array.isArray(v.attempts) ? v.attempts : [];
  if (v.current && typeof v.current === 'object' && v.current.forms) base.current = v.current;
  return base;
}

/**
 * Draw one form per stage. Unseen forms first; once all are seen, the
 * least-used, avoiding the most recent attempt's form; and, where possible,
 * no two stages on the same theme.
 */
export function drawForms(state: VivaState, rand: () => number = Math.random): Record<StageId, string> {
  const uses = new Map<string, number>();
  for (const a of state.attempts) for (const id of Object.values(a.forms)) if (id) uses.set(id, (uses.get(id) || 0) + 1);
  for (const s of STAGE_ORDER) for (const id of state.seen[s] || []) uses.set(id, Math.max(uses.get(id) || 0, 1));
  const last = state.attempts[state.attempts.length - 1]?.forms || {};
  const themes = new Set<string>();
  const out = {} as Record<StageId, string>;
  const order = [...STAGE_ORDER].sort(() => rand() - 0.5);
  for (const s of order) {
    const forms = FORMS[s] as VivaForm[];
    const min = Math.min(...forms.map((f) => uses.get(f.id) || 0));
    let pool = forms.filter((f) => (uses.get(f.id) || 0) === min);
    if (pool.length > 1) pool = pool.filter((f) => f.id !== last[s]).length ? pool.filter((f) => f.id !== last[s]) : pool;
    const fresh = pool.filter((f) => !themes.has(f.theme));
    if (fresh.length) pool = fresh;
    const pick = pool[Math.floor(rand() * pool.length) % pool.length];
    out[s] = pick.id;
    themes.add(pick.theme);
  }
  return out;
}

export function markSeen(state: VivaState, stage: StageId, formId: string) {
  const list = state.seen[stage] || (state.seen[stage] = []);
  const i = list.indexOf(formId);
  if (i >= 0) list.splice(i, 1);
  list.push(formId);
}

/** How many forms of each stage remain unseen (for the intro). */
export function unseenCount(state: VivaState): number {
  return STAGE_ORDER.reduce((n, s) => n + (FORMS[s] as VivaForm[]).filter((f) => !(state.seen[s] || []).includes(f.id)).length, 0);
}

/* --------------------------------- gating ---------------------------------- */

/** The existing rule: a C or better (0.55) at every Historian's Gate, after the twelfth Age. */
export function gateStatus(save: { gateScores: Record<string, number>; ageDone: Record<string, boolean> }, ages: Age[] = AGES, pass = 0.55) {
  const weak = ages.filter((a) => {
    const g = a.stations.find((s) => s.kind === 'debate');
    return !g || (save.gateScores[g.id] ?? -1) < pass;
  });
  const last = ages[ages.length - 1];
  return { weak: weak.map((a) => a.num), finished: !!(last && save.ageDone[last.id]), eligible: !!(last && save.ageDone[last.id]) && !weak.length };
}

/* ------------------------------- practice --------------------------------- */

export interface Practice {
  label: string;
  /** A v3 overlay the UI can open directly. */
  overlay?: 'comps' | 'mistakes' | 'review' | 'casebook' | 'codex';
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

function stationsOf(types: string[], kinds: string[], ages: Age[], max = 2): Practice[] {
  const out: Practice[] = [];
  for (const a of ages) {
    for (const s of a.stations) {
      const ok = kinds.includes(s.kind) || (s.kind === 'challenge' && types.includes(s.challenge.type));
      if (!ok) continue;
      const title = 'title' in s && s.title ? s.title : s.kind === 'challenge' ? s.challenge.title : s.kind === 'source' ? s.source.title : '';
      out.push({ label: `Age ${ROMAN[a.num] || a.num} · ${title}` });
      if (out.length >= max) return out;
      break;
    }
  }
  return out;
}

/** Where to practise each skill: Classic Archive stations, v4 investigations and Archive tools. */
export function practiceFor(stage: StageId, ages: Age[] = AGES): Practice[] {
  const pick = (xs: Age[]) => xs;
  switch (stage) {
    case 'synthesis':
      return [{ label: 'The Comprehensive Examination (Comps), in the Archive', overlay: 'comps' }, ...stationsOf(['causes'], [], pick(ages))];
    case 'sources':
      return [{ label: 'The transfer task of "The Pepper of Mangalore" (Age VI investigation): a held-out letter' }, ...stationsOf([], ['source'], pick(ages.filter((a) => a.num === 3 || a.num === 9)))];
    case 'authentication':
      return stationsOf(['anachronism', 'crossexam'], [], pick(ages), 3);
    case 'historiography':
      return [{ label: 'The Historian\'s Gates: revisit the debates and write your own position' }, ...stationsOf([], ['seminar'], pick(ages.filter((a) => a.num >= 7)))];
    case 'method':
      return stationsOf(['archive', 'excavation'], [], pick(ages), 3);
    case 'comparison':
      return [{ label: 'Age IX, The Great Convergence: comparison is its skill' }, ...stationsOf(['perspective'], [], pick(ages))];
    case 'defence':
      return [{ label: 'The seminars of the v4 investigations: argue, concede and revise' }, { label: 'Your mistakes, mended', overlay: 'mistakes' }];
    case 'calibration':
      return [{ label: 'Certainty calibration in the v4 investigations' }, ...stationsOf(['myth'], [], pick(ages)), { label: 'Spaced review in the Archive', overlay: 'review' }];
  }
}

/* --------------------------- material for the AI --------------------------- */

/** What the candidate saw, as plain text, for the AI examiner. */
export function materialOf(f: VivaForm): string {
  switch (f.stage) {
    case 'synthesis':
      return `${f.question}\nCards:\n${f.cards.map((c) => `- ${c.label}: ${c.detail}`).join('\n')}`;
    case 'sources':
      return `${f.source.title}\nCreator: ${f.source.creator}\nDate: ${f.source.date}\nPlace: ${f.source.place}\nHow it reached us: ${f.source.provenance}\nTranslation: ${f.source.translation}\nText:\n${f.source.segments.map((s) => `${s.verbatim ? '[verbatim]' : '[paraphrase]'} ${s.text}`).join('\n')}`;
    case 'authentication':
      return `${f.title}\n${f.exhibit}${f.translation ? `\n(${f.translation})` : ''}\nObservations:\n${f.observations.map((o) => `- ${o.text}`).join('\n')}`;
    case 'historiography':
      return `${f.question}\nSchool A, ${f.schools.a.name}: ${f.schools.a.scholars.map((s) => `${s.author}, ${s.work} (${s.year})`).join('; ')}\nSchool B, ${f.schools.b.name}: ${f.schools.b.scholars.map((s) => `${s.author}, ${s.work} (${s.year})`).join('; ')}\nClaims:\n${f.claims4.map((c) => `- ${c.text}`).join('\n')}\nEvidence:\n${f.evidence.map((e) => `- ${e.text}`).join('\n')}`;
    case 'method':
      return `${f.question}\n${f.context}\nSources available:\n${f.tools.map((t) => `- ${t.label}: ${t.detail}`).join('\n')}`;
    case 'comparison':
      return `${f.a.name} (${f.a.when}) and ${f.b.name} (${f.b.when}). ${f.framing}\nFeatures:\n${f.statements.map((s) => `- ${s.text}`).join('\n')}`;
    case 'defence':
      return `${f.question}\n${f.briefing}`;
    case 'calibration':
      return '';
  }
}

export const stageWeights = Object.fromEntries(STAGES.map((s) => [s.id, s.weight])) as Record<StageId, number>;
