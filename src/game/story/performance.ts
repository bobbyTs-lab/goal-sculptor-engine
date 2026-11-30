/**
 * How the reader actually did in each chapter's investigation, read from the
 * save (`getExt(save, 'investigations', …)`, the same state the case report
 * reads). The story's conditions use it (`Cond.did`), so the after-chapter
 * scenes can answer the reader's real seminar and calibration, and the finale
 * can weigh them.
 *
 * Nothing here writes to the save.
 */
import { CERTAINTY_ORDER, InvestigationController } from '../investigation/controller';
import { INVESTIGATIONS } from '../investigation';
import type { Certainty, Investigation, InvestigationState, Judgement } from '../investigation/types';
import { getExt } from '../state/save';
import type { StoryHost } from './types';

/** Strong: B or better (≥ 0.7, as the case report grades) in both the seminar and the case's calibration. Weak: either below 0.5. */
export type Standing = 'strong' | 'fair' | 'weak';
/** Which way the reader's misjudged certainties leaned. 'good': almost none missed. 'none': nothing judged. */
export type Lean = 'over' | 'under' | 'good' | 'mixed' | 'none';

export interface ChapterResult {
  age: number;
  /** The seminar was finished (or the case closed). Before that the standing is 'fair'. */
  played: boolean;
  seminar: number;
  calibration: number;
  transfer: number;
  deductions: number;
  /** Certainties set above every accepted level (over-claiming), below every one, and in all. */
  over: number;
  under: number;
  judged: number;
  standing: Standing;
  lean: Lean;
}

export const STRONG = 0.7;
export const WEAK = 0.5;

/** Count over- and under-claims among the certainties a reader set. */
export function leanOf(judgements: Judgement[], picks: Record<string, Certainty>): { over: number; under: number; judged: number; lean: Lean } {
  let over = 0;
  let under = 0;
  let judged = 0;
  for (const j of judgements) {
    const p = picks[j.id];
    if (!p || !j.accept.length) continue;
    judged++;
    const pi = CERTAINTY_ORDER.indexOf(p);
    const idx = j.accept.map((a) => CERTAINTY_ORDER.indexOf(a));
    if (pi > Math.max(...idx)) over++;
    else if (pi < Math.min(...idx)) under++;
  }
  const misses = over + under;
  const lean: Lean = !judged
    ? 'none'
    : misses <= Math.max(1, Math.floor(judged / 6))
      ? 'good'
      : over >= 2 && over > under
        ? 'over'
        : under >= 2 && under > over
          ? 'under'
          : 'mixed';
  return { over, under, judged, lean };
}

export function standingOf(played: boolean, seminar: number, calibration: number): Standing {
  if (!played) return 'fair';
  if (seminar >= STRONG && calibration >= STRONG) return 'strong';
  if (seminar < WEAK || calibration < WEAK) return 'weak';
  return 'fair';
}

/** The result for one investigation and its saved state. */
export function resultOf(q: Investigation, s: InvestigationState): ChapterResult {
  const ctl = new InvestigationController(q, s);
  const r = ctl.report();
  const played = !!(s.finished || s.seminar?.done);
  const l = leanOf([...q.judgements, ...q.transfer.judgements], { ...(s.transfer?.certainty || {}), ...(s.certainty || {}) });
  return {
    age: q.age,
    played,
    seminar: r.seminar,
    calibration: r.calibration,
    transfer: r.transfer,
    deductions: r.deductions,
    over: l.over,
    under: l.under,
    judged: l.judged,
    standing: standingOf(played, r.seminar, r.calibration),
    lean: l.lean,
  };
}

/** Every chapter the reader has started, by Age. A chapter with no saved state is absent. */
export function chapterResults(game: StoryHost, quests: Investigation[] = INVESTIGATIONS): Record<number, ChapterResult> {
  const store = getExt<Record<string, InvestigationState>>(game.save, 'investigations', () => ({}));
  const out: Record<number, ChapterResult> = {};
  for (const q of quests) {
    const s = store[q.id];
    if (!s) continue;
    try {
      out[q.age] = resultOf(q, { ...s, certainty: s.certainty || {}, links: s.links || [], known: s.known || [], solved: s.solved || [], wrongLinks: s.wrongLinks || 0 });
    } catch {
      /* an old or partial save: the story falls back to its default lines */
    }
  }
  return out;
}

/** The investigations' evidence for the finale: mean calibration and seminar score over the chapters played. */
export function investigationSignal(game: StoryHost): { calibration?: number; argument?: number } | undefined {
  const played = Object.values(chapterResults(game)).filter((r) => r.played);
  if (!played.length) return undefined;
  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  return { calibration: mean(played.map((r) => r.calibration)), argument: mean(played.map((r) => r.seminar)) };
}
