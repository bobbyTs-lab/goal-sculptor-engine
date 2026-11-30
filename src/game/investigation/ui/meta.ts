/**
 * Presentation vocabulary for the investigation UI: labels, glyphs and line
 * patterns. No rules live here; those are in ../controller.ts.
 */
import type { Authenticity, Certainty, ClaimStatus, Clue, LinkType, Move, SourceKind } from '../types';
import { CERTAINTY_ORDER } from '../controller';

/* ---------------------------------- links ---------------------------------- */

export interface LinkMeta {
  label: string;
  /** Verb used in "A supports B". */
  verb: string;
  hint: string;
  colour: string;
  /** SVG stroke-dasharray in board units (em); '' = solid. */
  dash: string;
  /** Drawn as a double line. */
  double?: boolean;
  /** Round dots rather than dashes. */
  dots?: boolean;
  /** Has a direction (A → B) rather than being mutual. */
  directed: boolean;
}

export const LINK_TYPES: LinkType[] = ['supports', 'undermines', 'corroborates', 'contradicts', 'dates', 'explains'];

/** Colour, line pattern and label together: colour is never the only cue. */
export const LINK_META: Record<LinkType, LinkMeta> = {
  supports: { label: 'Supports', verb: 'supports', hint: 'makes it more likely', colour: '#2d6a33', dash: '', directed: true },
  undermines: { label: 'Undermines', verb: 'undermines', hint: 'makes it less likely', colour: '#a02a20', dash: '0.7 0.45', directed: true },
  corroborates: { label: 'Corroborates', verb: 'corroborates', hint: 'agrees with it independently', colour: '#24568c', dash: '', double: true, directed: false },
  contradicts: { label: 'Contradicts', verb: 'contradicts', hint: 'cannot be true alongside it', colour: '#7b2a7d', dash: '0.01 0.42', dots: true, directed: false },
  dates: { label: 'Dates', verb: 'dates', hint: 'fixes when it happened', colour: '#8f5f0c', dash: '0.9 0.3 0.2 0.3', directed: true },
  explains: { label: 'Explains', verb: 'explains', hint: 'gives the reason for it', colour: '#1a6a61', dash: '1.3 0.35', directed: true },
};

/* -------------------------------- certainty -------------------------------- */

export interface CertaintyMeta {
  label: string;
  gloss: string;
  /** Filled pips out of five: a second cue beside the words. */
  pips: number;
}

export const CERTAINTY_META: Record<Certainty, CertaintyMeta> = {
  established: { label: 'Established', gloss: 'Beyond reasonable doubt on this evidence.', pips: 5 },
  strong: { label: 'Strongly supported', gloss: 'Good evidence; small doubts remain.', pips: 4 },
  plausible: { label: 'Plausible', gloss: 'Fits the evidence, but so do other readings.', pips: 3 },
  uncertain: { label: 'Uncertain', gloss: 'The evidence points both ways, or barely bears on it.', pips: 2 },
  unsupported: { label: 'Unsupported by the evidence', gloss: 'Nothing here shows it.', pips: 1 },
};

/** The ladder from most to least certain. */
export const LADDER: Certainty[] = [...CERTAINTY_ORDER].reverse();

/** How far a pick sits from the nearest defensible level: >0 over-confident, <0 under-confident. */
export function calibrationOffset(pick: Certainty | undefined, accept: Certainty[]): number | null {
  if (!pick) return null;
  const pi = CERTAINTY_ORDER.indexOf(pick);
  let best: number | null = null;
  for (const a of accept) {
    const d = pi - CERTAINTY_ORDER.indexOf(a);
    if (best === null || Math.abs(d) < Math.abs(best)) best = d;
  }
  return best;
}

export function calibrationVerdict(off: number | null): string {
  if (off === null) return 'Not judged';
  if (off === 0) return 'Well calibrated';
  const n = Math.abs(off);
  const steps = n === 1 ? 'One step' : n === 2 ? 'Two steps' : `${n} steps`;
  return `${steps} ${off > 0 ? 'over-confident' : 'under-confident'}`;
}

/* --------------------------------- seminar --------------------------------- */

export const MOVE_META: Record<Move, { label: string; gloss: string }> = {
  concede: { label: 'Concede', gloss: 'Grant the point.' },
  qualify: { label: 'Qualify', gloss: 'Narrow your claim.' },
  counterexample: { label: 'Counterexample', gloss: 'Offer a case that cuts the other way.' },
  distinguish: { label: 'Distinguish', gloss: 'Separate cases that look alike.' },
  evidence: { label: 'Evidence', gloss: 'Answer with a source.' },
  restate: { label: 'Restate', gloss: 'Say it again.' },
  dismiss: { label: 'Dismiss', gloss: 'Wave the objection away.' },
  clarify: { label: 'Clarify', gloss: 'Define your terms.' },
};

/** Moves that never earn a positive reaction, whatever the content says. */
export const UNREWARDED: Move[] = ['dismiss', 'restate'];

/* --------------------------------- sources --------------------------------- */

export type DocArt = 'letter' | 'record' | 'object' | 'book';

export const KIND_META: Record<SourceKind, { label: string; art: DocArt; icon: string }> = {
  letter: { label: 'Letter', art: 'letter', icon: 'letter' },
  testimony: { label: 'Testimony', art: 'letter', icon: 'letter' },
  record: { label: 'Record', art: 'record', icon: 'record' },
  legal: { label: 'Legal document', art: 'record', icon: 'record' },
  data: { label: 'Data', art: 'record', icon: 'record' },
  inscription: { label: 'Inscription', art: 'object', icon: 'object' },
  object: { label: 'Object', art: 'object', icon: 'object' },
  image: { label: 'Image', art: 'object', icon: 'object' },
  map: { label: 'Map', art: 'object', icon: 'object' },
  scholarship: { label: 'Scholarship', art: 'book', icon: 'book' },
};

export const AUTH_META: Record<Authenticity, { stamp: string; plain: string }> = {
  composite: {
    stamp: 'Composite',
    plain: 'This is a composite teaching document, written for CHRONICLE. It is not a quotation from any real document.',
  },
  'authentic-verbatim': { stamp: 'Authentic · verbatim', plain: 'A real document, quoted in translation.' },
  'authentic-paraphrase': { stamp: 'Authentic · paraphrased', plain: 'A real document, paraphrased rather than quoted.' },
  object: { stamp: 'Object · described', plain: 'A description of a material object, not a text.' },
  scholarship: { stamp: 'Scholarship', plain: 'What a historian argued: an interpretation, not a primary source.' },
};

export const CATEGORY_META: Record<Clue['category'], { label: string; icon: string }> = {
  person: { label: 'Person', icon: 'person' },
  place: { label: 'Place', icon: 'place' },
  thing: { label: 'Thing', icon: 'thing' },
  time: { label: 'Time', icon: 'time' },
  action: { label: 'Action', icon: 'action' },
  cause: { label: 'Cause', icon: 'cause' },
  institution: { label: 'Institution', icon: 'institution' },
  quantity: { label: 'Quantity', icon: 'quantity' },
};

export const CATEGORY_ORDER: Clue['category'][] = ['person', 'place', 'thing', 'time', 'action', 'cause', 'institution', 'quantity'];

export const STATUS_META: Record<ClaimStatus, { label: string; gloss: string }> = {
  consensus: { label: 'Consensus', gloss: 'Historians broadly agree.' },
  strong: { label: 'Strong interpretation', gloss: 'Well supported, with some debate.' },
  disputed: { label: 'Disputed', gloss: 'Scholars disagree.' },
  uncertain: { label: 'Uncertain', gloss: 'The evidence is thin.' },
  minority: { label: 'Minority view', gloss: 'Held by some scholars, not most.' },
  fiction: { label: 'Fiction', gloss: 'Invented for the game.' },
};

/** 'spice-market' → 'the spice market'. */
export function regionName(id: string): string {
  const t = id.replace(/^r-[^-]+-/, '').replace(/[-_]+/g, ' ').trim();
  return /^the /i.test(t) ? t : `the ${t}`;
}

export function listJoin(xs: string[]): string {
  if (xs.length <= 1) return xs.join('');
  return `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
}
