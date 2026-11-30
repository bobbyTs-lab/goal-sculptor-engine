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

/**
 * What to ask yourself when a thread does not hold, by the kind of link
 * tried. Questions, not answers: none says which link is right.
 */
export const WRONG_LINK_HINT: Record<LinkType, string> = {
  supports: 'Support means one makes the other more likely. Does this really bear on that claim, or only sit near it?',
  undermines: 'To undermine, it must make the other less likely. Does it cut against it, or talk about something else?',
  corroborates: 'Corroboration needs independent witnesses: do these two share an origin or an author?',
  contradicts: 'A contradiction means both cannot be true. Could these two be right at once?',
  dates: 'Does one of these actually fix the other’s date? The first card should be the one that dates.',
  explains: 'Does one give the reason for the other, or do they only turn up together?',
};

/** The hint for a failed link, sharpened when the cards themselves show why (two sources by one author). */
export function wrongLinkHint(type: LinkType, a?: { creator?: string }, b?: { creator?: string }): string {
  const ca = a?.creator?.trim().toLowerCase();
  if (type === 'corroborates' && ca && ca === b?.creator?.trim().toLowerCase())
    return 'These two come from the same author, so they are not independent witnesses. Corroboration needs two.';
  return WRONG_LINK_HINT[type];
}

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

/**
 * The reasoning moves. The label and its plain explanation are shown only
 * after the player has answered: shown beforehand, they give the answer away.
 * Each gloss says what the move does, not whether it was the right one.
 */
export const MOVE_META: Record<Move, { label: string; gloss: string }> = {
  concede: { label: 'Concede', gloss: 'grant the objector’s point and give ground.' },
  qualify: { label: 'Qualify', gloss: 'narrow your claim to what you can defend.' },
  counterexample: { label: 'Counterexample', gloss: 'offer a case that cuts against the objection.' },
  distinguish: { label: 'Distinguish', gloss: 'separate what the objection runs together: two cases, or what a source shows and what is claimed for it.' },
  evidence: { label: 'Evidence', gloss: 'answer with a source rather than an assertion.' },
  restate: { label: 'Restate', gloss: 'say your claim again without new support.' },
  dismiss: { label: 'Dismiss', gloss: 'wave the objection away instead of engaging with it.' },
  clarify: { label: 'Clarify', gloss: 'define your terms so that the claim can be tested.' },
};

/** "Distinguish: separate what …" — the move named, then explained. */
export function moveExplained(m: Move): string {
  const x = MOVE_META[m];
  return `${x.label}: ${x.gloss}`;
}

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

/** End a piece of prose with one full stop: never none, never two. */
export function sentence(t: string): string {
  const s = t.trim().replace(/(?<!\.)\.{2}(?!\.)/g, '.');
  if (!s) return '';
  return /[.!?…]["”’)\]]*$/.test(s) ? s : `${s}.`;
}

/** Sentences joined with single spaces, each ending once. */
export function sentences(...parts: (string | undefined | false)[]): string {
  return parts
    .map((p) => (p ? sentence(p) : ''))
    .filter(Boolean)
    .join(' ');
}

/** "Composite teaching document modelled on X" → "Modelled on X", so it is not said twice. */
export function modelledOn(t: string): string {
  const s = t.replace(/^composite teaching (document|object)[,:]?\s*/i, '');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** The source's own note says it is in English and was not translated. */
export const ENGLISH_ORIGINAL = /\bno translation\b|\boriginal english\b|\benglish original\b|\bwritten in english\b|\bnot translated\b/i;

/**
 * The plain note under a source's authenticity stamp, composed so it never
 * contradicts itself: an English original is not "quoted in translation",
 * and a paraphrase note is not labelled a translation.
 */
export function authenticityNote(src: { authenticity: Authenticity; translation?: string }): string {
  const note = (src.translation || '').trim();
  switch (src.authenticity) {
    case 'composite':
      return sentences(AUTH_META.composite.plain, note && modelledOn(note));
    case 'object':
      return sentences(AUTH_META.object.plain);
    case 'authentic-verbatim':
      if (ENGLISH_ORIGINAL.test(note)) return 'A real document, quoted in the original English.';
      if (!note) return 'A real document, quoted word for word.';
      return sentences(AUTH_META['authentic-verbatim'].plain, `Translation: ${note}`);
    case 'authentic-paraphrase':
      if (ENGLISH_ORIGINAL.test(note)) return sentences(AUTH_META['authentic-paraphrase'].plain, 'The original is in English');
      return sentences(AUTH_META['authentic-paraphrase'].plain, note && `Note on the text: ${note}`);
    default:
      return sentences(AUTH_META[src.authenticity]?.plain || '', note && `Note on the text: ${note}`);
  }
}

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

/**
 * Names for map regions whose id would read badly when humanised (proper
 * nouns, abbreviations). Anything else is humanised by `regionName`.
 */
const REGION_NAMES: Record<string, string> = {
  atlas: 'the Atlas',
  'bagh-entrance': 'the entrance to the Bagh',
  'bagh-ground': 'the ground of the Bagh',
  'caja-real': 'the royal treasury',
  'enclosure-d': 'Enclosure D',
  'erudites-hall': 'the hall of the court erudites',
  geniza: 'the Geniza',
  'han-annex': 'the Han annex',
  hanslope: 'Hanslope Park',
  kew: 'Kew',
  'medinet-habu': 'Medinet Habu',
  'moon-harbour': 'the Moon Harbour',
  nairobi: 'Nairobi',
  'notary-table': 'the notary’s table',
  'painters-alcove': 'the painters’ alcove',
  parian: 'the Parián',
  'plain-camps': 'the camps on the plain',
  'qarafa-camp': 'the Qarafa camp',
  qollqa: 'the qollqa storehouses',
  ramesseum: 'the Ramesseum',
  'rect-buildings': 'the rectangular buildings',
  'vizier-office': 'the vizier’s office',
  westminster: 'Westminster',
};

/** Fallback when an id cannot be turned into a sensible name. */
export const SOME_REGION = 'another part of the reconstruction';

/**
 * A map region's id as words for the player: 'region-spice-market' → 'the
 * spice market'. Never prints a raw id; unreadable ids become SOME_REGION.
 */
export function regionName(id: string): string {
  const key = String(id || '')
    .trim()
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/^r-[^-]+-(?=.)/, '') // an older 'r-<quest>-' prefix
    .replace(/^region[-_]+(?=.)/, '')
    .replace(/^[a-z]+\d+[-_]+(?=.)/, '') // a quest prefix such as 'age06-'
    .replace(/_/g, '-');
  if (REGION_NAMES[key]) return REGION_NAMES[key];
  const words = key.split(/-+/).filter(Boolean);
  // Ids made of codes, numbers or single letters do not make a name.
  if (!words.length || !words.some((w) => /^[a-z]{3,}$/.test(w)) || words.some((w) => /\d/.test(w))) return SOME_REGION;
  const t = words.map((w) => (w.length === 1 ? w.toUpperCase() : w)).join(' ');
  return /^the /.test(t) ? t : `the ${t}`;
}

export function listJoin(xs: string[]): string {
  if (xs.length <= 1) return xs.join('');
  return `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
}
