/**
 * CHRONICLE v4 — investigation schema.
 *
 * An investigation is an authored historical mystery played in an explorable
 * reconstruction (a "town"). Knowledge is the progression: the player gathers
 * sources, questions people, links evidence on a board, and the breakthroughs
 * those links produce open new places, topics and sources. It ends with a
 * deduction, calibrated conclusions, a seminar, and a transfer task on a
 * document the player has never seen.
 *
 * Content is separated from presentation: the town map supplies coordinates
 * for named anchors; content refers only to anchor ids.
 */

import type { Look, SkillId } from '../content/types';

/* ------------------------------ evidence base ------------------------------ */

/** How firmly the historical record supports a statement. */
export type ClaimStatus = 'consensus' | 'strong' | 'disputed' | 'uncertain' | 'minority' | 'fiction';

export interface Citation {
  /** Author(s) or editor(s), as on the title page. */
  author: string;
  /** Exact title of a real work. Never invented. */
  work: string;
  year: number;
  /** Page, chapter, catalogue number or stable URL, when known. */
  locator?: string;
}

/** One historical assertion the game makes, traced to scholarship. */
export interface Claim {
  /** c-<quest>-<slug> */
  id: string;
  text: string;
  status: ClaimStatus;
  sources: Citation[];
  /** What is uncertain, or how a fictional element departs from the record. */
  note?: string;
}

/* --------------------------------- sources -------------------------------- */

export type SourceKind = 'letter' | 'record' | 'legal' | 'inscription' | 'object' | 'testimony' | 'map' | 'data' | 'scholarship' | 'image';

/**
 * authentic-verbatim: quoted from a named translation.
 * authentic-paraphrase: a real document, paraphrased.
 * composite: a teaching document modelled on real ones (says so in the game).
 * object: a description of a material thing.
 * scholarship: what a historian argued.
 */
export type Authenticity = 'authentic-verbatim' | 'authentic-paraphrase' | 'composite' | 'object' | 'scholarship';

export interface SourceDoc {
  /** s-<quest>-<slug> */
  id: string;
  title: string;
  kind: SourceKind;
  authenticity: Authenticity;
  creator: string;
  date: string;
  place: string;
  /** Who it was written for. */
  audience?: string;
  /** Why it was made. */
  purpose?: string;
  /** How it survived and reached us. */
  provenance: string;
  /** Translation used, or "modelled on …" for composites. */
  translation?: string;
  /** The document itself, or a description of the object. */
  text: string;
  /**
   * Questions the player can put to the source. Answers reveal limitations
   * and context that are NOT shown up front: the player discovers why a
   * source may be unreliable.
   */
  probes: { id: string; question: string; answer: string; gives?: string[] }[];
  /** Clue ids learned on reading it. */
  gives?: string[];
  /** Claim ids for the historical background this source relies on. */
  claims?: string[];
}

/** A keyword the player learns; used as a token in deductions. */
export interface Clue {
  /** k-<quest>-<slug> */
  id: string;
  label: string;
  /** Deduction blanks accept clues of a matching category. */
  category: 'person' | 'place' | 'thing' | 'time' | 'action' | 'cause' | 'institution' | 'quantity';
}

/* ------------------------------ people & talk ------------------------------ */

export interface DialogueLine {
  /** Character id, 'player', 'minerva' or 'narrator'. */
  who: string;
  text: string;
}

export interface Topic {
  id: string;
  /** What the player asks about, as shown in the topic list. */
  label: string;
  /** Clue, source or breakthrough ids that must be known before the topic appears. */
  requires?: string[];
  lines: DialogueLine[];
  /** Source, clue or breakthrough ids gained. */
  gives?: string[];
}

export interface Presentation {
  /** The source the player presents. */
  source: string;
  lines: DialogueLine[];
  gives?: string[];
}

export interface Character {
  /** p-<quest>-<slug> */
  id: string;
  name: string;
  /** e.g. "Agent of the merchants' warehouse" */
  role: string;
  /** Imagined composite of attested types (shown in the game), or a real person. */
  composite: boolean;
  look: Look;
  /** Map anchor where they stand or wander. */
  anchor: string;
  /** What they know, want, fear and hide: guides consistent writing. */
  brief: string;
  greeting: DialogueLine[];
  topics: Topic[];
  /** Reactions to specific evidence. */
  present: Presentation[];
  /** Said when presented with something irrelevant. */
  shrug: string;
  /** Shown by the bubble over their head when they have something new. */
  barks?: string[];
}

/* ------------------------------ places & things ----------------------------- */

export interface Hotspot {
  /** Map anchor id. */
  anchor: string;
  label: string;
  requires?: string[];
  /** Narration on examining it. */
  lines: DialogueLine[];
  gives?: string[];
}

/* -------------------------------- reasoning -------------------------------- */

export interface Hypothesis {
  /** h-<quest>-<slug> */
  id: string;
  statement: string;
  /** Who in the story holds it, if anyone. */
  heldBy?: string;
}

export type LinkType = 'supports' | 'undermines' | 'corroborates' | 'contradicts' | 'dates' | 'explains';

/** An evidential relation the authors recognise. Only these score on the board. */
export interface Relation {
  /** Source id. */
  a: string;
  /** Source or hypothesis id. */
  b: string;
  type: LinkType;
  /** Shown when the player makes the link: why it holds. */
  why: string;
}

/** Knowledge that unlocks new possibilities when its conditions are met. */
export interface Breakthrough {
  /** b-<quest>-<slug> */
  id: string;
  title: string;
  /** The insight, in a sentence or two. */
  text: string;
  /** Relations (by "a|b|type") or ids of clues/sources/breakthroughs. */
  when: string[];
  gives?: string[];
  /** Map regions that resolve from sketch to full reconstruction. */
  resolves?: string[];
}

/** Golden-Idol-style statement: fill each blank with a clue the player has. */
export interface Deduction {
  id: string;
  title: string;
  /** Text with blanks written as {0}, {1}, … */
  template: string;
  blanks: { accept: string[]; category: Clue['category'] }[];
  /** Must be unlocked by these ids. */
  requires?: string[];
  /** Explanation shown once solved. */
  solved: string;
}

/** A conclusion the player must state with appropriate confidence. */
export interface Judgement {
  id: string;
  statement: string;
  /** The defensible level(s). */
  accept: Certainty[];
  why: string;
}

export type Certainty = 'established' | 'strong' | 'plausible' | 'uncertain' | 'unsupported';

/* --------------------------------- seminar --------------------------------- */

export type Move = 'concede' | 'qualify' | 'counterexample' | 'distinguish' | 'evidence' | 'restate' | 'dismiss' | 'clarify';

export interface SeminarRound {
  /** Speaker id (a scholar of the Archive). */
  by: string;
  objection: string;
  /** Optional new evidence introduced with the objection (source id). */
  evidence?: string;
  responses: {
    move: Move;
    text: string;
    /** 0 = poor, 1 = adequate, 2 = strong. */
    quality: 0 | 1 | 2;
    reply: string;
    /** If the response revises the player's position, the new position id. */
    revise?: string;
  }[];
}

export interface Seminar {
  id: string;
  title: string;
  question: string;
  briefing: string[];
  /** Positions the player may open with; several can be defensible. */
  positions: { id: string; text: string; defensible: boolean; note: string }[];
  rounds: SeminarRound[];
  /** Feedback lines keyed by reasoning skill, assembled from the player's moves. */
  synthesis: string[];
  scholars: { name: string; work: string; year: number; position: string }[];
}

/* ------------------------------ transfer task ------------------------------ */

/** A held-out document: apply the method to something never seen. */
export interface TransferTask {
  id: string;
  title: string;
  source: SourceDoc;
  /** Statements about the new document, each judged for certainty. */
  judgements: Judgement[];
  /** The best next step for a historian, as options with feedback. */
  nextStep: { text: string; best: boolean; feedback: string }[];
}

/* -------------------------------- the quest -------------------------------- */

export interface Investigation {
  id: string;
  title: string;
  /** Age number this investigation belongs to. */
  age: number;
  /** Town map id, e.g. 'age06-fustat'. */
  map: string;
  /**
   * Places the map must provide, with what stands there. Map builders place
   * them; content refers to them by id. 'spawn' and 'archive-door' are implied.
   */
  anchors: { id: string; describe: string }[];
  /** Regions that start as sketches and resolve through breakthroughs. */
  sketchRegions: string[];
  /** Art direction for the map: architecture, materials, light, time of day, people. */
  artDirection: string;
  /** e.g. "Fustat (Old Cairo) · 1140s" */
  setting: string;
  /** The hook: what the player is asked to find out. */
  premise: DialogueLine[];
  /** Short goals shown in the journal, in order; each with the id that completes it. */
  goals: { text: string; done: string }[];
  skills: SkillId[];
  claims: Claim[];
  sources: SourceDoc[];
  clues: Clue[];
  characters: Character[];
  hotspots: Hotspot[];
  hypotheses: Hypothesis[];
  relations: Relation[];
  breakthroughs: Breakthrough[];
  deductions: Deduction[];
  judgements: Judgement[];
  seminar: Seminar;
  transfer: TransferTask;
  /** Closing scene, and the thread that leads to the next Age. */
  epilogue: DialogueLine[];
  /** What is established, inferred, disputed or invented in this reconstruction. */
  apparatus: { established: string[]; inferred: string[]; disputed: string[]; fictional: string[] };
}

/* ---------------------------------- state ---------------------------------- */

export interface InvestigationState {
  known: string[]; // source, clue and breakthrough ids
  topicsSeen: string[];
  probesSeen: string[];
  links: { a: string; b: string; type: LinkType }[];
  wrongLinks: number;
  deductions: Record<string, (string | null)[]>;
  solved: string[];
  certainty: Record<string, Certainty>;
  seminar?: { position: string; moves: { round: number; move: Move; quality: number }[]; done: boolean };
  transfer?: { certainty: Record<string, Certainty>; step: number | null; done: boolean };
  finished: boolean;
}

export const emptyInvestigationState = (): InvestigationState => ({
  known: [],
  topicsSeen: [],
  probesSeen: [],
  links: [],
  wrongLinks: 0,
  deductions: {},
  solved: [],
  certainty: {},
  finished: false,
});
