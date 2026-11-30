/**
 * CHRONICLE v4 — the Viva: a multidimensional doctoral examination before
 * the committee of the Archive's schools.
 *
 * Content (forms, held-out sources, rubrics) is separated from the overlay in
 * src/game/ui/Viva.tsx. Every stage has at least three parallel alternate
 * forms; one is drawn per attempt, preferring forms the player has not seen.
 *
 * Secure fields (marked SECURE) hold answers and model answers. They are
 * used for scoring only and are never rendered.
 */

import type { Certainty, Citation, ClaimStatus, Move } from '../../investigation/types';
import type { Look } from '../types';

export type { Certainty, Citation, ClaimStatus, Move };

export type StageId = 'synthesis' | 'sources' | 'authentication' | 'historiography' | 'method' | 'comparison' | 'defence' | 'calibration';

export type ExaminerId = 'provost' | 'okafor' | 'tavernier' | 'sato' | 'wren';

export interface Examiner {
  id: ExaminerId;
  name: string;
  short: string;
  school: string;
  motto: string;
  look: Look;
  /** All committee members are fictional characters of the Archive. */
  fictional: true;
}

/** How a claim in a form was checked (the claim register for the report). */
export type Basis = 'v3-content' | 'web-search' | 'scite' | 'unverified-hedged';

export interface ClaimNote {
  text: string;
  status: ClaimStatus;
  basis: Basis;
  sources: Citation[];
}

/* ------------------------------ written answers ----------------------------- */

export type CriterionId =
  | 'provenance'
  | 'purpose'
  | 'establish'
  | 'limits'
  | 'chain'
  | 'evidence'
  | 'historiography'
  | 'evaluation'
  | 'comparison'
  | 'mechanism'
  | 'test'
  | 'design';

/**
 * A group of interchangeable words that show an answer engages this specific
 * material. Groups, not words, are counted, so repeating terms earns nothing.
 * Terms are lower-case and matched at word starts ("inscri" matches
 * "inscribed", "inscription").
 */
export interface Anchor {
  id: string;
  terms: string[];
  /** Used by some criteria: 'provenance' (who/how it reached us), 'a'/'b' (sides of a comparison). */
  kind?: 'provenance' | 'a' | 'b';
}

/** A known error. `pattern` is a case-insensitive regular expression tested per sentence. */
export interface Misconception {
  id: string;
  pattern: string;
  /** If this also matches the sentence, the error is reported speech ("he claims…") and is not counted. */
  unless?: string;
  /** Skill-level note for the committee; never shown with the pattern. */
  note: string;
}

export interface WrittenTask {
  id: string;
  prompt: string;
  minWords: number;
  maxWords: number;
  criteria: CriterionId[];
  anchors: Anchor[];
  /** Distinct anchor groups an answer must touch to count as addressing this material. */
  minAnchors: number;
  misconceptions: Misconception[];
  /** Surnames the committee recognises for this task (added to the game's known scholars). */
  scholars?: string[];
  /** SECURE: model answers for the AI examiner. Never rendered. */
  models: string[];
}

/* --------------------------------- stage 1 --------------------------------- */

export type LinkType = 'causes' | 'enables' | 'constrains' | 'parallels';

export interface SynthesisCard {
  id: string;
  label: string;
  detail: string;
  /**
   * Words that show a sentence is about THIS card (lower-case, matched at
   * word starts, like anchor terms). Used to check that a justification
   * engages the endpoints of the links the candidate drew.
   */
  terms: string[];
  /** Layout on the diagram, 0–100 in each axis. */
  x: number;
  y: number;
}

export interface SynthesisForm {
  stage: 'synthesis';
  id: string;
  theme: string;
  title: string;
  question: string;
  cards: SynthesisCard[];
  /** SECURE: the links the committee recognises. `contested` links earn half credit. */
  links: { a: string; b: string; types: LinkType[]; status: 'core' | 'valid' | 'contested'; why: string }[];
  /** How many core links make a complete diagram. */
  need: number;
  written: WrittenTask;
  claims: ClaimNote[];
}

/* --------------------------------- stage 2 --------------------------------- */

export type SourceBin = 'establishes' | 'suggests' | 'cannot';

export interface HeldOutSource {
  id: string;
  title: string;
  creator: string;
  date: string;
  place: string;
  /** How it reached us. Shown. Purpose and audience are for the candidate to infer. */
  provenance: string;
  authenticity: 'authentic-verbatim' | 'authentic-paraphrase' | 'mixed' | 'composite';
  /** Translation used; composites say "Composite teaching document modelled on …". */
  translation: string;
  /** The text, segment by segment, each labelled verbatim or paraphrase. */
  segments: { text: string; verbatim: boolean; where?: string }[];
  citation: Citation[];
}

export interface SourcesForm {
  stage: 'sources';
  id: string;
  theme: string;
  source: HeldOutSource;
  /** Statements about what the document can show. SECURE: `accept`. */
  statements: { id: string; text: string; accept: SourceBin[] }[];
  written: WrittenTask;
  claims: ClaimNote[];
}

/* --------------------------------- stage 3 --------------------------------- */

export type Mark = 'decisive' | 'suspicious' | 'consistent';
export type Verdict = 'authentic' | 'misattributed' | 'forged' | 'undecided';

export interface AuthenticationForm {
  stage: 'authentication';
  id: string;
  theme: string;
  title: string;
  /** The exhibit as presented to the committee. */
  exhibit: string;
  authenticity: 'composite' | 'case-file';
  /** For composites: "Composite teaching document modelled on …". */
  translation?: string;
  /** Text segments (for documents) or observations (for objects). SECURE: `accept`. */
  observations: { id: string; text: string; accept: Mark[] }[];
  /** SECURE */
  verdict: Verdict;
  written: WrittenTask;
  claims: ClaimNote[];
}

/* --------------------------------- stage 4 --------------------------------- */

export type SchoolBin = 'a' | 'b' | 'both';
export type WeighBin = 'a' | 'b' | 'neither';

export interface HistoriographyForm {
  stage: 'historiography';
  id: string;
  theme: string;
  question: string;
  schools: { a: School; b: School };
  /** SECURE: `accept` */
  claims4: { id: string; text: string; accept: SchoolBin[] }[];
  /** SECURE: `accept` */
  evidence: { id: string; text: string; accept: WeighBin[] }[];
  written: WrittenTask;
  claims: ClaimNote[];
}

export interface School {
  name: string;
  scholars: Citation[];
}

/* --------------------------------- stage 5 --------------------------------- */

export type LimitTag = 'outsider' | 'survival' | 'proxy' | 'baseline' | 'resolution' | 'late' | 'access' | 'sample';

export interface MethodForm {
  stage: 'method';
  id: string;
  theme: string;
  question: string;
  context: string;
  needs: { id: string; text: string }[];
  budget: number;
  /** SECURE: `serves`, `limits`, `distractor`. */
  tools: { id: string; label: string; detail: string; cost: number; kind: 'text' | 'material' | 'number' | 'testimony'; serves: string[]; limits: LimitTag[]; distractor?: boolean }[];
  written: WrittenTask;
  claims: ClaimNote[];
}

/* --------------------------------- stage 6 --------------------------------- */

export type CompareBin = 'a' | 'b' | 'both' | 'false';

export interface ComparisonForm {
  stage: 'comparison';
  id: string;
  theme: string;
  a: { name: string; when: string };
  b: { name: string; when: string };
  framing: string;
  /** SECURE: `accept` */
  statements: { id: string; text: string; accept: CompareBin[] }[];
  written: WrittenTask;
  claims: ClaimNote[];
}

/* --------------------------------- stage 7 --------------------------------- */

export interface DefencePosition {
  id: string;
  text: string;
  /** The narrower thesis this position becomes when the candidate revises it. */
  revised?: string;
}

/**
 * A concrete reply the candidate can give. The move it makes is SECURE: it
 * is never shown before answering (labels let a player choose by vocabulary
 * instead of by reading), and is named only after the reply is given.
 */
export interface DefenceReply {
  id: string;
  text: string;
  /** SECURE until answered. */
  move: Move;
  /** For evidence and counterexample replies: the brief card the reply brings. */
  card?: string;
}

export interface Objection {
  by: Exclude<ExaminerId, 'provost'>;
  text: string;
  /** The replies offered, shown shuffled and unlabelled. */
  replies: DefenceReply[];
  /** SECURE: positions this objection soundly damages. */
  hits: string[];
  /** SECURE: cards that answer it for positions it does not damage. */
  answers: string[];
  /** SECURE: whether drawing a distinction meets it. */
  distinguish: boolean;
  /** SECURE: whether clarifying terms meets it. */
  clarify: boolean;
}

export interface DefenceForm {
  stage: 'defence';
  id: string;
  theme: string;
  question: string;
  briefing: string;
  positions: DefencePosition[];
  cards: { id: string; text: string }[];
  objections: Objection[];
  claims: ClaimNote[];
}

/* --------------------------------- stage 8 --------------------------------- */

export interface CalibrationForm {
  stage: 'calibration';
  id: string;
  theme: string;
  /** SECURE: `accept` */
  statements: { id: string; text: string; accept: Certainty[] }[];
  claims: ClaimNote[];
}

export type VivaForm = SynthesisForm | SourcesForm | AuthenticationForm | HistoriographyForm | MethodForm | ComparisonForm | DefenceForm | CalibrationForm;

export type FormOf<S extends StageId> = Extract<VivaForm, { stage: S }>;
