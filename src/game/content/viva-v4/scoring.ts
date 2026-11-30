/**
 * Structured scoring for each stage of the Viva, the explicit rubric weights,
 * the total, the outcome, and skill-level diagnostics. Nothing here returns
 * item-level answers to the UI: results are parts, bands and notes.
 */

import type {
  AuthenticationForm,
  CalibrationForm,
  Certainty,
  CompareBin,
  ComparisonForm,
  DefenceForm,
  HistoriographyForm,
  LimitTag,
  LinkType,
  Mark,
  MethodForm,
  Move,
  SchoolBin,
  SourceBin,
  SourcesForm,
  StageId,
  SynthesisForm,
  Verdict,
  WeighBin,
} from './types';
import type { WrittenContext, WrittenResult } from './rubric';
import { LADDER } from './calibration';

export interface Part {
  id: string;
  label: string;
  score: number;
  weight: number;
}

export interface Structured {
  parts: Part[];
  /** Skill-level observations: never "item 3 was wrong". */
  strengths: string[];
  improve: string[];
  extra?: { concession?: number; calibration?: number; bias?: number; dismissals?: number; over?: number; under?: number; direction?: Direction };
}

const clamp = (x: number) => Math.max(0, Math.min(1, x));

/** How much of each stage the written answer is worth. */
export const WRITTEN_WEIGHT: Record<StageId, number> = {
  synthesis: 0.4,
  sources: 0.6,
  authentication: 0.3,
  historiography: 0.45,
  method: 0.35,
  comparison: 0.45,
  defence: 0,
  calibration: 0,
};

/* --------------------------------- stage I --------------------------------- */

export interface PlayerLink {
  a: string;
  b: string;
  type: LinkType;
}

/** What the committee makes of one drawn link. */
export interface LinkJudgement {
  /** Index of the committee's link it matches, or -1. */
  index: number;
  credit: number;
  /** core / valid / contested: a link the committee can defend; unsupported: both cards belong to the story, but nothing joins them; nonsense: a card that belongs to no chain in this question. */
  kind: 'core' | 'valid' | 'contested' | 'unsupported' | 'nonsense';
}

/** Cards no recognised link uses: placed on the board to tempt. */
export const distractorsOf = (f: SynthesisForm) => f.cards.filter((c) => !f.links.some((k) => k.a === c.id || k.b === c.id)).map((c) => c.id);

export function judgeLink(f: SynthesisForm, l: PlayerLink): LinkJudgement {
  let best = -1;
  let got = 0;
  f.links.forEach((k, i) => {
    const same = k.a === l.a && k.b === l.b;
    const reversed = k.a === l.b && k.b === l.a;
    if (!same && !reversed) return;
    const par = l.type === 'parallels' || k.types.includes('parallels');
    let c = 0;
    if (k.types.includes(l.type) && (same || par)) c = 1;
    else if (same) c = 0.5;
    else c = 0.25;
    if (k.status === 'contested') c *= 0.5;
    if (c > got) {
      got = c;
      best = i;
    }
  });
  if (best >= 0) return { index: best, credit: got, kind: f.links[best].status };
  const dis = distractorsOf(f);
  return { index: -1, credit: 0, kind: dis.includes(l.a) || dis.includes(l.b) ? 'nonsense' : 'unsupported' };
}

/** What a link the cards cannot carry costs: a joined distractor costs more than a missing mechanism. */
export const LINK_COST = { unsupported: 0.2, nonsense: 0.35 };

/**
 * Only links the committee can defend from the cards earn credit. Every
 * other link counts against the diagram: drawing everything is not a
 * strategy.
 */
export function scoreDiagram(f: SynthesisForm, links: PlayerLink[]): Structured & { detail: { core: number; unsupported: number; nonsense: number; contested: number } } {
  const credit = new Map<number, number>();
  let unsupported = 0;
  let nonsense = 0;
  let contested = 0;
  for (const l of links) {
    const j = judgeLink(f, l);
    if (j.kind === 'unsupported') unsupported++;
    else if (j.kind === 'nonsense') nonsense++;
    else {
      if (j.kind === 'contested') contested++;
      credit.set(j.index, Math.max(credit.get(j.index) || 0, j.credit));
    }
  }
  const earned = [...credit.values()].reduce((a, b) => a + b, 0);
  const core = f.links.filter((k, i) => k.status === 'core' && (credit.get(i) || 0) >= 0.5).length;
  const score = clamp(Math.min(1, earned / f.need) - LINK_COST.unsupported * unsupported - LINK_COST.nonsense * nonsense);
  const coreTotal = f.links.filter((k) => k.status === 'core').length;
  const bad = unsupported + nonsense;
  const strengths: string[] = [];
  const improve: string[] = [];
  if (nonsense) improve.push('You joined a card that belongs to no chain in this question. Before you draw an arrow, ask whether the dates and places allow any mechanism at all.');
  if (unsupported) improve.push(`You drew ${unsupported === 1 ? 'a link' : 'links'} the cards could not carry. For every arrow, name the mechanism that carries the effect.`);
  if (core / coreTotal >= 0.75 && !bad) strengths.push('You connected developments across regions with links the evidence supports, and drew none it cannot carry.');
  if (core / coreTotal < 0.5) improve.push('Your diagram missed connections the cards support. Trace each development to what it made possible, region by region.');
  if (contested && !bad && core / coreTotal >= 0.5) strengths.push('You were willing to draw a contested link, which is where an argument is most exposed.');
  return { parts: [{ id: 'diagram', label: 'Diagram', score, weight: 1 - WRITTEN_WEIGHT.synthesis }], strengths, improve, detail: { core, unsupported, nonsense, contested } };
}

/** The diagram as context for the written justification (see rubric.ts, WrittenContext). */
export function diagramContext(f: SynthesisForm, links: PlayerLink[]): WrittenContext {
  const judged = links.map((l) => {
    const k = judgeLink(f, l).kind;
    return { a: l.a, b: l.b, ok: k !== 'unsupported' && k !== 'nonsense' };
  });
  const contestedEnds = f.links.filter((k) => k.status === 'contested').flatMap((k) => [k.a, k.b]);
  return {
    cards: f.cards.map((c) => ({ id: c.id, label: c.label, terms: c.terms })),
    links: judged,
    uncertain: [...new Set([...links.flatMap((l) => [l.a, l.b]), ...contestedEnds])],
  };
}

/* --------------------------------- stage II -------------------------------- */

const ORDER: SourceBin[] = ['establishes', 'suggests', 'cannot'];

export const SOURCE_BIN_LABELS: Record<SourceBin, string> = { establishes: 'Establishes', suggests: 'Suggests only', cannot: 'Cannot show' };

/** Which way a candidate's misjudgements ran, counted item by item. */
export type Direction = 'none' | 'over' | 'under' | 'mixed';

export const directionOf = (over: number, under: number): Direction => (over && under ? 'mixed' : over ? 'over' : under ? 'under' : 'none');

const statements = (n: number) => `${n} statement${n === 1 ? '' : 's'}`;

/** The one bin or rung every answer used, if the candidate never moved. */
function sameEverywhere<T extends string>(answers: Record<string, T | undefined>, n: number): T | null {
  const vals = Object.values(answers).filter(Boolean) as T[];
  return n >= 4 && vals.length === n && new Set(vals).size === 1 ? vals[0] : null;
}

export function scoreSourceBins(f: SourcesForm, answers: Record<string, SourceBin | undefined>): Structured {
  let sum = 0;
  // Over-claims, by the bin chosen: "establishes" for what it only suggests or cannot show; "suggests" for what lies beyond it.
  let overEstablish = 0;
  let overSuggest = 0;
  // Under-claims: "suggests" for what it establishes; "cannot" for what it does bear on.
  let underSuggest = 0;
  let underCannot = 0;
  for (const s of f.statements) {
    const a = answers[s.id];
    if (!a) continue;
    if (s.accept.includes(a)) {
      sum += 1;
      continue;
    }
    const ai = ORDER.indexOf(a);
    const near = Math.min(...s.accept.map((x) => Math.abs(ORDER.indexOf(x) - ai)));
    if (near === 1) sum += 0.5;
    const nearest = s.accept.map((x) => ORDER.indexOf(x)).sort((x, y) => Math.abs(x - ai) - Math.abs(y - ai))[0];
    if (ai < nearest) {
      if (a === 'establishes') overEstablish++;
      else overSuggest++;
    } else if (a === 'cannot') underCannot++;
    else underSuggest++;
  }
  const over = overEstablish + overSuggest;
  const under = underSuggest + underCannot;
  const direction = directionOf(over, under);
  const score = clamp(sum / f.statements.length);
  const strengths: string[] = [];
  const improve: string[] = [];
  const same = sameEverywhere(answers, f.statements.length);
  if (score >= 0.8) strengths.push('You judged well what a document can establish, what it only suggests, and what lies beyond it.');
  if (same && score < 0.8) improve.push(`You put every statement in the same column ("${SOURCE_BIN_LABELS[same]}"). A document establishes some things, hints at others and is silent on the rest; the skill is telling them apart.`);
  const tooFar = [
    overEstablish ? 'ask whether the author was placed to know, and whether anything corroborates it, before you let a document establish a point' : '',
    overSuggest ? 'ask whether the document bears on the point at all: "suggests" is still a claim' : '',
  ].filter(Boolean);
  const tooLittle = [
    underSuggest ? 'remember that a source can establish directly what its makers did, said and wanted' : '',
    underCannot ? 'do not rule out what the document does bear on: silence on one point is not silence on all' : '',
  ].filter(Boolean);
  if (over + under >= 2 || (score < 0.8 && over + under)) {
    if (direction === 'mixed')
      improve.push(`Your misjudgements ran both ways: you claimed too much for ${statements(over)} and too little for ${statements(under)}. Where you went too far, ${tooFar.join('; and ')}. Where you held back, ${tooLittle.join('; and ')}.`);
    else if (direction === 'over') improve.push(`Where you misjudged, you claimed too much (${statements(over)}). ${cap(tooFar.join('; and '))}.`);
    else improve.push(`Where you misjudged, you were more cautious than the evidence requires (${statements(under)}). ${cap(tooLittle.join('; and '))}.`);
  }
  return { parts: [{ id: 'bins', label: 'What it can show', score, weight: 1 - WRITTEN_WEIGHT.sources }], strengths, improve, extra: { over, under, direction } };
}

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

/* -------------------------------- stage III -------------------------------- */

export function scoreAuthentication(f: AuthenticationForm, marks: Record<string, Mark | undefined>, verdict: Verdict | null): Structured {
  let sum = 0;
  let missed = 0;
  let falseAlarms = 0;
  for (const o of f.observations) {
    const m: Mark = marks[o.id] || 'consistent';
    if (o.accept.includes(m)) sum += 1;
    else if (o.accept.includes('decisive') && m === 'suspicious') sum += 0.5;
    else if (o.accept.includes('suspicious') && m === 'decisive') sum += 0.25;
    else if (m === 'decisive') {
      sum -= 0.5;
      falseAlarms++;
    } else if (m === 'suspicious') {
      sum += 0.25;
      falseAlarms++;
    }
    if (o.accept.includes('decisive') && !o.accept.includes('consistent') && m === 'consistent') missed++;
  }
  const obs = clamp(sum / f.observations.length);
  const v = verdict === f.verdict ? 1 : verdict === 'undecided' ? 0.25 : verdict && verdict !== 'authentic' && f.verdict !== 'authentic' ? 0.25 : 0;
  const strengths: string[] = [];
  const improve: string[] = [];
  if (obs >= 0.8 && v === 1) strengths.push('You separated decisive evidence from the merely suspicious, and let the verdict follow from it.');
  if (missed) improve.push('You let a decisive detail pass. Date every word, material and object against what was possible at the claimed time.');
  if (falseAlarms >= 2) improve.push('You suspected innocent details. Suspicion is not proof: ask what a genuine document of that time would contain.');
  if (v < 1 && !missed) improve.push('Make the verdict follow from the strongest evidence you found, and say plainly what kind of problem it is.');
  return {
    parts: [
      { id: 'observations', label: 'Observations', score: obs, weight: 0.45 },
      { id: 'verdict', label: 'Verdict', score: v, weight: 0.25 },
    ],
    strengths,
    improve,
  };
}

/* --------------------------------- stage IV -------------------------------- */

export function scoreHistoriography(f: HistoriographyForm, claims: Record<string, SchoolBin | undefined>, evidence: Record<string, WeighBin | undefined>): Structured {
  const c = f.claims4.filter((x) => claims[x.id] && x.accept.includes(claims[x.id]!)).length / f.claims4.length;
  const e = f.evidence.filter((x) => evidence[x.id] && x.accept.includes(evidence[x.id]!)).length / f.evidence.length;
  const strengths: string[] = [];
  const improve: string[] = [];
  if (c >= 0.8) strengths.push('You kept the schools straight: who argued what, and where they agree.');
  else improve.push('Keep the schools straight. Before you judge a debate, be able to state each side as its best advocates would.');
  if (e >= 0.75) strengths.push('You weighed evidence against interpretations, including evidence that complicates both.');
  else improve.push('Ask what each piece of evidence favours, and look for the evidence that complicates both sides.');
  return {
    parts: [
      { id: 'schools', label: 'The schools', score: c, weight: 0.3 },
      { id: 'weighing', label: 'Weighing evidence', score: e, weight: 0.25 },
    ],
    strengths,
    improve,
  };
}

/* --------------------------------- stage V --------------------------------- */

export interface MethodPick {
  tool: string;
  need?: string;
  limit?: LimitTag;
}

export function scoreMethod(f: MethodForm, picks: MethodPick[]): Structured {
  const tools = picks.map((p) => ({ p, t: f.tools.find((t) => t.id === p.tool)! })).filter((x) => x.t);
  const covered = new Set(tools.filter(({ p, t }) => p.need && t.serves.includes(p.need)).map(({ p }) => p.need));
  const distractors = tools.filter(({ t }) => t.distractor).length;
  const coverage = clamp(covered.size / Math.min(3, f.needs.length) - 0.15 * distractors);
  const limits = tools.length ? tools.filter(({ p, t }) => p.limit && t.limits.includes(p.limit)).length / tools.length : 0;
  const kinds = new Set(tools.filter(({ t }) => !t.distractor).map(({ t }) => t.kind));
  const tri = kinds.size >= 2 ? 1 : 0;
  const strengths: string[] = [];
  const improve: string[] = [];
  if (coverage >= 0.9) strengths.push('You matched each need to a source that can really meet it.');
  else improve.push('Match each need to a source that can actually meet it, before you spend the budget.');
  if (limits >= 0.75) strengths.push('You knew the main weakness of each source you chose.');
  else improve.push('Know each source\'s main weakness before you use it: who made it, what survives, what it measures.');
  if (!tri) improve.push('Combine independent kinds of evidence (texts, numbers, material remains, testimony) so that they can check one another.');
  if (distractors) improve.push('Some sources look relevant but cannot answer the question asked. Ask what each could possibly show.');
  return {
    parts: [
      { id: 'coverage', label: 'Coverage', score: coverage, weight: 0.35 },
      { id: 'limits', label: 'Limits', score: limits, weight: 0.2 },
      { id: 'triangulation', label: 'Triangulation', score: tri, weight: 0.1 },
    ],
    strengths,
    improve,
  };
}

/* --------------------------------- stage VI -------------------------------- */

export function scoreComparison(f: ComparisonForm, answers: Record<string, CompareBin | undefined>): Structured {
  let sum = 0;
  let total = 0;
  let falseMissed = 0;
  let flattened = 0;
  for (const s of f.statements) {
    const w = s.accept.includes('false') ? 2 : 1;
    total += w;
    const a = answers[s.id];
    if (a && s.accept.includes(a)) sum += w;
    else if (s.accept.includes('false')) falseMissed++;
    else if (a === 'both' || a === 'false') flattened++;
  }
  const score = clamp(sum / total);
  const strengths: string[] = [];
  const improve: string[] = [];
  if (!falseMissed) strengths.push('You saw through a resemblance in name only.');
  else improve.push('Watch for resemblances in name only: the same word can name institutions that worked very differently.');
  if (flattened >= 2) improve.push('You merged features that belonged to one society. Check each feature against each case before calling it shared.');
  if (score >= 0.85) strengths.push('You placed features in each society precisely.');
  return { parts: [{ id: 'sorting', label: 'Sorting', score, weight: 1 - WRITTEN_WEIGHT.comparison }], strengths, improve };
}

/* -------------------------------- stage VII -------------------------------- */

export interface DefenceResponse {
  move: Move;
  card?: string;
  /** Adopt the narrower thesis (only with concede or qualify). */
  revise?: boolean;
  /** Optional words in the candidate's own voice. */
  words?: string;
  /** The reply chosen (its id in the objection's replies). */
  reply?: string;
}

/** Points for one response, given the current position: 0–2. Exported for the tests. */
export function movePoints(hit: boolean, o: DefenceForm['objections'][number], r: DefenceResponse): number {
  const answered = !!r.card && o.answers.includes(r.card);
  if (hit) {
    switch (r.move) {
      case 'concede':
      case 'qualify':
        return r.revise ? 2 : 1;
      case 'distinguish':
        return o.distinguish ? 1 : 0;
      case 'clarify':
        return o.clarify ? 1 : 0;
      case 'counterexample':
      case 'evidence':
        return answered ? 1 : 0;
      default:
        return 0;
    }
  }
  switch (r.move) {
    case 'counterexample':
    case 'evidence':
      return answered ? 2 : 0;
    case 'distinguish':
      return o.distinguish ? 2 : 1;
    case 'clarify':
      return o.clarify ? 2 : 1;
    case 'restate':
    case 'qualify':
      return 1;
    default:
      return 0;
  }
}

export function scoreDefence(f: DefenceForm, start: string, responses: DefenceResponse[]): Structured & { final: string } {
  let pos = start;
  let pts = 0;
  let hitsFaced = 0;
  let gave = 0;
  let unnecessary = 0;
  let dismissals = 0;
  let answeredWell = 0;
  let answerable = 0;
  f.objections.forEach((o, i) => {
    const r = responses[i];
    if (!r) return;
    const hit = o.hits.includes(pos);
    pts += movePoints(hit, o, r);
    if (hit) {
      hitsFaced++;
      if (r.move === 'concede' || r.move === 'qualify') gave++;
    } else {
      answerable++;
      if (movePoints(false, o, r) === 2) answeredWell++;
      if (r.move === 'concede') unnecessary++;
    }
    if (r.move === 'dismiss') dismissals++;
    if ((r.move === 'concede' || r.move === 'qualify') && r.revise && !pos.endsWith('r')) pos = pos + 'r';
  });
  const score = clamp(pts / (2 * f.objections.length));
  const concession = clamp((hitsFaced ? gave / hitsFaced : unnecessary ? 0.5 : 1) - 0.25 * dismissals - 0.15 * unnecessary);
  const strengths: string[] = [];
  const improve: string[] = [];
  if (hitsFaced && gave === hitsFaced) strengths.push('When an objection landed, you gave ground and revised. That is the hardest move in a viva.');
  if (hitsFaced && gave < hitsFaced) improve.push('When an objection lands, concede or qualify, and revise your thesis. Defending the indefensible costs more than conceding.');
  if (answerable && answeredWell / answerable >= 0.75) strengths.push('When an objection misfired, you answered it with evidence or a distinction rather than retreating.');
  else if (answerable) improve.push('When an objection misses your claim, answer it: bring the evidence that meets it, or draw the distinction it ignores.');
  if (unnecessary) improve.push('You conceded points that did not touch your thesis. Give ground only where the evidence demands it.');
  if (dismissals) improve.push('Never dismiss an examiner\'s objection. Even a weak one deserves an answer.');
  return { parts: [{ id: 'moves', label: 'Reasoning moves', score, weight: 1 }], strengths, improve, extra: { concession, dismissals }, final: pos };
}

/* -------------------------------- stage VIII ------------------------------- */

export const RUNGS: Certainty[] = ['established', 'strong', 'plausible', 'uncertain', 'unsupported'];

/** The most a calibration paper can earn with every statement on the same rung. */
export const SAME_RUNG_CAP = 0.4;

export function scoreCalibration(f: CalibrationForm, answers: Record<string, Certainty | undefined>): Structured {
  let sum = 0;
  let bias = 0;
  let n = 0;
  let over = 0;
  let under = 0;
  for (const s of f.statements) {
    const a = answers[s.id];
    if (!a) continue;
    n++;
    const ai = RUNGS.indexOf(a);
    const acc = s.accept.map((x) => RUNGS.indexOf(x));
    if (acc.includes(ai)) {
      sum += 1;
      continue;
    }
    const nearest = acc.sort((x, y) => Math.abs(x - ai) - Math.abs(y - ai))[0];
    if (Math.abs(nearest - ai) === 1) sum += 0.5;
    bias += ai - nearest;
    // RUNGS run from firmest to weakest: a lower index than the evidence allows is over-confidence
    if (ai < nearest) over++;
    else under++;
  }
  const same = sameEverywhere(answers, f.statements.length);
  // one rung for everything is not calibration, however many statements it happens to fit
  const score = Math.min(clamp(sum / f.statements.length), same ? SAME_RUNG_CAP : 1);
  const b = n ? bias / n : 0;
  const direction = directionOf(over, under);
  const strengths: string[] = [];
  const improve: string[] = [];
  if (score >= 0.8) strengths.push('Your certainty tracked the evidence: you knew what is settled, what is likely and what is open.');
  if (same && score < 0.8) improve.push(`You gave every statement the same rung ("${LADDER.find((l) => l.id === same)?.label || same}"). Calibration means moving: some claims are settled, some are open, and some have no support at all.`);
  if (over + under >= 2 || (score < 0.8 && over + under)) {
    if (direction === 'mixed') improve.push(`Your misjudgements ran both ways: too sure on ${statements(over)}, too doubtful on ${statements(under)}. Anchor each judgement in the kind of evidence that exists for it.`);
    else if (direction === 'over') improve.push(`Your certainty ran ahead of the evidence on ${statements(over)}. Before you call something established, ask who disputes it, and on what grounds.`);
    else improve.push(`You doubted what the evidence supports on ${statements(under)}. Calibration cuts both ways: some things are known.`);
  }
  return { parts: [{ id: 'ladder', label: 'Calibration', score, weight: 1 }], strengths, improve, extra: { calibration: score, bias: b, over, under, direction } };
}

/* ------------------------------ stage totals ------------------------------- */

export interface StageResult {
  stage: StageId;
  formId: string;
  structured: Structured;
  written: WrittenResult[];
  score: number;
}

export function stageScore(stage: StageId, s: Structured, written: WrittenResult[]): number {
  const w = WRITTEN_WEIGHT[stage];
  const structured = s.parts.reduce((n, p) => n + p.score * p.weight, 0) / Math.max(0.0001, s.parts.reduce((n, p) => n + p.weight, 0));
  if (!w) return clamp(structured);
  const wr = written.length ? written.reduce((n, r) => n + r.score, 0) / written.length : 0;
  return clamp(structured * (1 - w) + wr * w);
}

export const BANDS = [
  { min: 0.85, id: 'distinction', label: 'Distinction' },
  { min: 0.7, id: 'strong', label: 'Strong' },
  { min: 0.55, id: 'sound', label: 'Sound' },
  { min: 0.4, id: 'developing', label: 'Developing' },
  { min: 0, id: 'notyet', label: 'Not yet' },
] as const;

export const bandOf = (x: number) => BANDS.find((b) => x >= b.min)!;

export const PASS_MARK = 70;
export const STAGE_FLOOR = 0.4;

export type Outcome = 'distinction' | 'minor' | 'resubmit' | 'refer';

export function totalOf(results: { stage: StageId; score: number }[], weights: Record<StageId, number>, oral: number | null): number {
  const wsum = results.reduce((n, r) => n + weights[r.stage], 0) || 1;
  const stages = results.reduce((n, r) => n + r.score * weights[r.stage], 0) / wsum;
  return Math.round(100 * (oral === null ? stages : stages * 0.9 + oral * 0.1));
}

export function outcomeOf(total: number, results: { score: number }[]): Outcome {
  const floor = Math.min(...results.map((r) => r.score));
  if (total >= 85 && floor >= 0.6) return 'distinction';
  if (total >= PASS_MARK && floor >= STAGE_FLOOR) return 'minor';
  if (total >= 55) return 'resubmit';
  return 'refer';
}

/** How the epilogue varies: calibration, concession and argument. */
export function epilogueDims(results: StageResult[]): { calibrated: boolean; conceded: boolean; argued: boolean } {
  const get = (s: StageId) => results.find((r) => r.stage === s);
  const cal = get('calibration')?.score ?? 0;
  const src = get('sources')?.structured.parts.find((p) => p.id === 'bins')?.score ?? cal;
  const def = get('defence');
  const argued = ['synthesis', 'historiography', 'defence'].map((s) => get(s as StageId)?.score ?? 0);
  return {
    calibrated: (2 * cal + src) / 3 >= 0.7,
    conceded: (def?.structured.extra?.concession ?? 0) >= 0.7,
    argued: argued.reduce((a, b) => a + b, 0) / argued.length >= 0.65,
  };
}
