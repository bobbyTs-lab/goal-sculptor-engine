/**
 * Confidence calibration: does the player's stated certainty match how often
 * they are right?
 *
 *  - Brier score (Brier 1950): the mean squared gap between stated
 *    probability and outcome. 0 is perfect; always saying 50% scores 0.25.
 *  - Bias: mean confidence minus accuracy. Positive = overconfident.
 *  - Murphy's (1973) partition of the Brier score into reliability (how far
 *    each confidence level is from its hit rate; lower is better), resolution
 *    (how much the levels separate right from wrong; higher is better) and
 *    uncertainty (set by the base rate).
 *  - Certainty judgements in investigations are ordinal, so they are kept
 *    apart: the signed number of steps between the level chosen and the
 *    nearest defensible one.
 */
import { CERTAINTY_ORDER } from '../investigation/controller';
import type { Certainty } from '../investigation/types';
import { learning } from './model';
import type { CalibrationPoint, Discipline, GameLike, JudgementPoint } from './types';
import { DISCIPLINE_INFO } from './types';

export interface Bin {
  lo: number;
  hi: number;
  n: number;
  meanP: number;
  hitRate: number;
}

export interface CalibrationSummary {
  n: number;
  brier: number;
  /** Mean stated confidence minus accuracy. */
  bias: number;
  meanConfidence: number;
  accuracy: number;
  reliability: number;
  resolution: number;
  uncertainty: number;
  bins: Bin[];
  /** Share of answers marked 75% or surer that were wrong. */
  overconfidentRate: number;
  /** Share of answers marked 50% or less that were right. */
  underconfidentRate: number;
  sure: { n: number; right: number };
  unsure: { n: number; right: number };
}

export function brier(points: { p: number; o: number }[]): number {
  if (!points.length) return NaN;
  return points.reduce((s, x) => s + (x.p - x.o) ** 2, 0) / points.length;
}

/** Confidence bins used for the reliability table: the four labels the game offers sit one per bin. */
export const BIN_EDGES = [0, 0.4, 0.6, 0.85, 1.0001];

export function summarise(points: { p: number; o: number }[], edges = BIN_EDGES): CalibrationSummary {
  const n = points.length;
  const accuracy = n ? points.reduce((s, x) => s + x.o, 0) / n : NaN;
  const meanConfidence = n ? points.reduce((s, x) => s + x.p, 0) / n : NaN;
  const bins: Bin[] = [];
  for (let i = 0; i < edges.length - 1; i++) {
    const inBin = points.filter((x) => x.p >= edges[i] && x.p < edges[i + 1]);
    if (!inBin.length) continue;
    bins.push({
      lo: edges[i],
      hi: Math.min(1, edges[i + 1]),
      n: inBin.length,
      meanP: inBin.reduce((s, x) => s + x.p, 0) / inBin.length,
      hitRate: inBin.reduce((s, x) => s + x.o, 0) / inBin.length,
    });
  }
  const reliability = n ? bins.reduce((s, b) => s + b.n * (b.meanP - b.hitRate) ** 2, 0) / n : NaN;
  const resolution = n ? bins.reduce((s, b) => s + b.n * (b.hitRate - accuracy) ** 2, 0) / n : NaN;
  const sureP = points.filter((x) => x.p >= 0.75);
  const unsureP = points.filter((x) => x.p <= 0.5);
  return {
    n,
    brier: brier(points),
    bias: meanConfidence - accuracy,
    meanConfidence,
    accuracy,
    reliability,
    resolution,
    uncertainty: n ? accuracy * (1 - accuracy) : NaN,
    bins,
    overconfidentRate: sureP.length ? sureP.filter((x) => !x.o).length / sureP.length : NaN,
    underconfidentRate: unsureP.length ? unsureP.filter((x) => x.o).length / unsureP.length : NaN,
    sure: { n: sureP.length, right: sureP.filter((x) => x.o).length },
    unsure: { n: unsureP.length, right: unsureP.filter((x) => x.o).length },
  };
}

/** Signed distance from the nearest defensible certainty (positive = overclaiming). */
export function judgementOffset(picked: Certainty, accept: Certainty[]): number {
  const pi = CERTAINTY_ORDER.indexOf(picked);
  let best = Infinity;
  for (const a of accept) {
    const d = pi - CERTAINTY_ORDER.indexOf(a);
    if (Math.abs(d) < Math.abs(best)) best = d;
  }
  return Number.isFinite(best) ? best : 0;
}

/** Record an ordinal certainty judgement (no persist; callers batch). */
export function recordJudgementPoint(game: GameLike, picked: Certainty, accept: Certainty[], at = Date.now(), transfer = false): JudgementPoint {
  const pt: JudgementPoint = { off: judgementOffset(picked, accept), at, transfer: transfer || undefined };
  const st = learning(game);
  st.cal.judge.push(pt);
  if (st.cal.judge.length > 600) st.cal.judge.splice(0, st.cal.judge.length - 600);
  return pt;
}

export interface JudgementSummary {
  n: number;
  /** Mean signed offset in steps. */
  bias: number;
  /** Mean absolute offset in steps. */
  meanAbs: number;
  exact: number;
  over: number;
  under: number;
}

export function summariseJudgements(points: JudgementPoint[]): JudgementSummary {
  const n = points.length;
  return {
    n,
    bias: n ? points.reduce((s, x) => s + x.off, 0) / n : NaN,
    meanAbs: n ? points.reduce((s, x) => s + Math.abs(x.off), 0) / n : NaN,
    exact: points.filter((x) => x.off === 0).length,
    over: points.filter((x) => x.off > 0).length,
    under: points.filter((x) => x.off < 0).length,
  };
}

export interface Calibration {
  confidence: CalibrationSummary;
  judgements: JudgementSummary;
  byDiscipline: { discipline: Discipline; n: number; bias: number; brier: number }[];
  /** Enough evidence to say anything at all. */
  enough: boolean;
}

export const MIN_POINTS = 6;

export function calibration(game: GameLike): Calibration {
  const st = learning(game);
  const conf = st.cal.conf;
  const by = new Map<Discipline, CalibrationPoint[]>();
  for (const x of conf) if (x.d) by.set(x.d, [...(by.get(x.d) || []), x]);
  return {
    confidence: summarise(conf),
    judgements: summariseJudgements(st.cal.judge),
    byDiscipline: [...by.entries()].map(([discipline, pts]) => {
      const s = summarise(pts);
      return { discipline, n: s.n, bias: s.bias, brier: s.brier };
    }),
    enough: conf.length >= MIN_POINTS || st.cal.judge.length >= MIN_POINTS,
  };
}

/** Is the player's judgement calibrated, by the given standard? */
export function isCalibrated(c: Calibration, std: { minItems: number; maxBrier: number; maxBias?: number; maxJudgementOff?: number }): boolean {
  const s = c.confidence;
  if (s.n < std.minItems) return false;
  if (!(s.brier <= std.maxBrier)) return false;
  if (std.maxBias !== undefined && !(Math.abs(s.bias) <= std.maxBias)) return false;
  if (std.maxJudgementOff !== undefined && c.judgements.n >= MIN_POINTS && !(c.judgements.meanAbs <= std.maxJudgementOff)) return false;
  return true;
}

const pct = (x: number) => `${Math.round(x * 100)}%`;
const times = (right: number, n: number) => `${right} of ${n}`;

/**
 * What to tell the player: kind, specific and honest. Never invents a
 * pattern from too little evidence.
 */
export function calibrationMessages(c: Calibration): string[] {
  const s = c.confidence;
  const j = c.judgements;
  const out: string[] = [];
  if (s.n < MIN_POINTS && j.n < MIN_POINTS) {
    const need = MIN_POINTS - Math.max(s.n, j.n);
    out.push(
      s.n + j.n === 0
        ? 'When a task asks how sure you are, answer honestly: the Ledger will then show how well your certainty tracks your accuracy. There is no penalty for saying you are unsure.'
        : `A few more answers with your certainty marked (about ${need}) and the Ledger can tell you something reliable about your judgement.`,
    );
    return out;
  }
  if (s.n >= MIN_POINTS) {
    if (s.bias > 0.1) {
      out.push(
        s.sure.n >= 3
          ? `When you said you were sure, you were right ${times(s.sure.right, s.sure.n)} times. Your knowledge is real; your certainty runs a little ahead of it. Before marking "sure", ask what would change your mind.`
          : `On average you felt ${pct(s.meanConfidence)} sure and were right ${pct(s.accuracy)} of the time: a little ahead of the evidence. Before committing, ask what would change your mind.`,
      );
    } else if (s.bias < -0.1) {
      out.push(
        s.unsure.n >= 3
          ? `You undersell yourself: of the ${s.unsure.n} answers you marked unsure or guessed, ${s.unsure.right} were right. You know more than you think; trust what you have worked out.`
          : `On average you felt ${pct(s.meanConfidence)} sure but were right ${pct(s.accuracy)} of the time. You know more than you give yourself credit for.`,
      );
    } else {
      out.push(`Your certainty tracks your accuracy well: you felt ${pct(s.meanConfidence)} sure on average and were right ${pct(s.accuracy)} of the time. That is the habit the Archive's examiners prize most.`);
    }
    const worst = c.byDiscipline.filter((d) => d.n >= 4 && Math.abs(d.bias) > 0.2).sort((a, b) => Math.abs(b.bias) - Math.abs(a.bias))[0];
    if (worst)
      out.push(
        worst.bias > 0
          ? `The gap is widest in ${DISCIPLINE_INFO[worst.discipline].name.toLowerCase()}: there, slow down before you commit.`
          : `In ${DISCIPLINE_INFO[worst.discipline].name.toLowerCase()} you are surer of the right answers than you let yourself say.`,
      );
  }
  if (j.n >= MIN_POINTS) {
    if (j.bias > 0.35) out.push(`In your certainty judgements you often claim a little more than the sources allow (${j.over} of ${j.n} were above the defensible level). "Plausible" is a respectable thing to say.`);
    else if (j.bias < -0.35) out.push(`In your certainty judgements you are often more cautious than the evidence requires (${j.under} of ${j.n} were below it). When sources agree and are independent, you may say so firmly.`);
    else out.push(`Your certainty judgements sit close to what the evidence supports: ${j.exact} of ${j.n} were exactly defensible.`);
  }
  return out;
}
