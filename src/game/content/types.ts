/**
 * CHRONICLE — content schema.
 *
 * Every Age is a self-contained "memory" the player walks through. Stations
 * are laid out left→right in the order given; the last station of every Age
 * is a `debate` (the Historian's Gate) that only opens once every other
 * station in the Age has been completed.
 *
 * Pedagogical contract (see docs/CHRONICLE.md):
 *  - every multiple-choice option carries its own elaborated feedback
 *  - every Age teaches exactly one named historian's skill (`skill`)
 *  - imagined voices are flagged `imagined: true` and the game says so
 *  - primary-source excerpts are verbatim from a named translation, or
 *    clearly marked `isDescription` when the "source" is an object
 */

export type SkillId =
  | 'chronology'
  | 'evidence'
  | 'sourcing'
  | 'contextualization'
  | 'corroboration'
  | 'close-reading'
  | 'causation'
  | 'perspective'
  | 'comparison'
  | 'historiography'
  | 'ethics'
  | 'argument';

export type SceneId =
  | 'coast-cave'
  | 'neolithic-hills'
  | 'nile-sunset'
  | 'misty-mountains'
  | 'mediterranean'
  | 'desert-night'
  | 'steppe-storm'
  | 'lake-city'
  | 'harbor'
  | 'industrial-night'
  | 'winter-ruins'
  | 'archive';

export interface Option {
  text: string;
  correct?: boolean;
  /** Shown when the player picks this option: why it is right or wrong. */
  feedback: string;
}

export interface Question {
  id: string;
  prompt: string;
  options: Option[];
  /** Select-all-that-apply. Otherwise exactly one option is correct. */
  multi?: boolean;
  /** The general lesson, shown after any answer. */
  explanation: string;
  skill: SkillId;
}

export interface Line {
  /** Undefined = the station's own speaker. 'Minerva' = the owl mentor. */
  who?: string;
  text: string;
}

export type HatKind =
  | 'none'
  | 'hood'
  | 'turban'
  | 'cap'
  | 'crown'
  | 'veil'
  | 'helmet'
  | 'topknot'
  | 'feather'
  | 'brimmed'
  | 'scarf'
  | 'tophat'
  | 'wrap';

export type PropKind =
  | 'none'
  | 'staff'
  | 'scroll'
  | 'spear'
  | 'basket'
  | 'tablet'
  | 'book'
  | 'lamp'
  | 'brush'
  | 'sickle'
  | 'quill'
  | 'pick';

export interface Look {
  /** Hex colours. */
  skin: string;
  robe: string;
  trim: string;
  hair: string;
  hat?: HatKind;
  prop?: PropKind;
  elder?: boolean;
}

export interface PrimarySource {
  title: string;
  creator: string;
  date: string;
  origin: string;
  /** e.g. "Law stele (basalt)", "Oracle-bone inscription", "Object" */
  kind: string;
  /** Translator & edition, for texts. */
  translation?: string;
  /** Verbatim translated excerpt — or, if isDescription, a description of an object. */
  excerpt: string;
  isDescription?: boolean;
  /** True when `excerpt` is a faithful close paraphrase rather than verbatim wording. */
  isParaphrase?: boolean;
  /** Where it was found / how it survived / where it is now. */
  provenance: string;
  /** What a historian needs to know before reading it. */
  context: string;
}

export interface Scholar {
  name: string;
  work: string;
  year: number;
  position: string;
}

export interface TimelineChallenge {
  type: 'timeline';
  title: string;
  prompt: string;
  /** `year`: negative = BCE / BP-derived. Used only for ordering; must be distinct. */
  events: { label: string; year: number; when: string }[];
  explanation: string;
  skill: SkillId;
}

export interface CausesChallenge {
  type: 'causes';
  title: string;
  prompt: string;
  factors: {
    text: string;
    role: 'structural' | 'contingent' | 'trigger' | 'red-herring';
    /** Other defensible classifications, also marked correct (causal categories are interpretive). */
    accept?: ('structural' | 'contingent' | 'trigger' | 'red-herring')[];
    note: string;
  }[];
  explanation: string;
  skill: SkillId;
}

export interface MatchChallenge {
  type: 'match';
  title: string;
  prompt: string;
  pairs: { left: string; right: string }[];
  explanation: string;
  skill: SkillId;
}

export interface AnachronismChallenge {
  type: 'anachronism';
  title: string;
  prompt: string;
  /** Concatenated in order to form the passage. Segments with `flaw` are the anachronisms. */
  segments: { text: string; flaw?: string }[];
  explanation: string;
  skill: SkillId;
}

export interface MythChallenge {
  type: 'myth';
  title: string;
  prompt: string;
  claims: { text: string; verdict: 'myth' | 'supported' | 'contested'; note: string }[];
  explanation: string;
  skill: SkillId;
}

/**
 * Cross-examination: a witness testifies statement by statement; the player
 * presses statements and presents Casebook evidence that contradicts them.
 */
export interface CrossExamChallenge {
  type: 'crossexam';
  title: string;
  prompt: string;
  /** e.g. "Hernán Cortés · Second Letter to Charles V (1520)" */
  witness: string;
  witnessLook?: Look;
  statements: {
    text: string;
    /** Evidence ids (from this or an earlier Age) that contradict the statement. Omit for statements that hold up. */
    contradicts?: string[];
    /** Shown when the statement is pressed: what it is doing, what to ask of it. */
    press: string;
    /** Shown when the contradiction is proven. */
    reveal?: string;
  }[];
  explanation: string;
  skill: SkillId;
}

/**
 * Excavation: brush down through a section layer by layer, then order the
 * finds by the law of superposition and match each to a dating method.
 */
export interface ExcavationChallenge {
  type: 'excavation';
  title: string;
  prompt: string;
  /** Top (youngest) first. */
  layers: {
    name: string;
    /** Hex colour of the sediment. */
    soil: string;
    /** What the layer contains, revealed by brushing. */
    find: string;
    /** The correct dating method for this find. */
    method: 'radiocarbon' | 'luminescence' | 'uranium-series' | 'argon-argon' | 'stratigraphy';
    /** Why that method suits it (and the others do not). */
    why: string;
    /** The resulting date, as the record would state it. */
    date: string;
  }[];
  explanation: string;
  skill: SkillId;
}

/**
 * Perspective shift: one event told by several witnesses. For each point in
 * question the player judges whose account is best placed to know, whether
 * independent accounts corroborate one another, or whether the point cannot
 * be settled from these sources. Then they choose the best reconstruction.
 */
export interface PerspectiveChallenge {
  type: 'perspective';
  title: string;
  prompt: string;
  /** e.g. "Tenochtitlan · 8 November 1519" */
  event: string;
  witnesses: {
    name: string;
    /** Who they were, when they wrote, and why. */
    role: string;
    look?: Look;
    /** Their account of the event (≤ 420 chars). */
    account: string;
    /** The account is paraphrased rather than quoted verbatim. */
    isParaphrase?: boolean;
  }[];
  points: {
    question: string;
    /** A witness index, 'agree' (independent accounts corroborate) or 'unknown' (cannot be settled from these). */
    answer: number | 'agree' | 'unknown';
    /** Why that is the right judgement. */
    why: string;
    /** A hint after a wrong judgement. */
    miss: string;
  }[];
  /** Candidate reconstructions of the event: exactly one is best. */
  reconstructions: Option[];
  explanation: string;
  skill: SkillId;
}

/**
 * Archive search: a research question, a finding aid arranged by provenance
 * (records sit with the body that created them, not by subject), and a
 * limited number of call slips.
 */
export interface ArchiveChallenge {
  type: 'archive';
  title: string;
  prompt: string;
  /** The research question the player must answer. */
  question: string;
  /** The reading room, e.g. "An imagined catalogue, modelled on ..." */
  archive: string;
  /** Call slips per visit. */
  slips: number;
  /** Useful items that must be found. */
  need: number;
  fonds: {
    /** The creating body, e.g. "Slave Compensation Commission". */
    name: string;
    /** What that body did, and so what it recorded. */
    creator: string;
    series: {
      name: string;
      /** The catalogue's scope note. */
      scope: string;
      items: {
        title: string;
        dates: string;
        /** What the document turns out to contain when delivered. */
        reveals: string;
        useful: boolean;
        /** Why it does or does not answer the question. */
        why: string;
      }[];
    }[];
  }[];
  explanation: string;
  skill: SkillId;
}

export type Challenge =
  | PerspectiveChallenge
  | ArchiveChallenge
  | ExcavationChallenge
  | CrossExamChallenge
  | TimelineChallenge
  | CausesChallenge
  | MatchChallenge
  | AnachronismChallenge
  | MythChallenge;

/** A piece of evidence the player collects into the Casebook. */
export interface EvidenceCard {
  /** e{n}-slug */
  id: string;
  title: string;
  kind: 'artefact' | 'text' | 'data' | 'testimony' | 'scholarship' | 'site';
  /** Where/who/when, e.g. "Blombos Cave, South Africa · c. 100,000 BP". */
  origin: string;
  /** What it shows (≤ 220 chars). */
  text: string;
  /** The limits of this evidence (≤ 160 chars) — the sourcing habit. */
  caveat: string;
}

/** One exchange in a Historian's Gate duel: a scholar claims, the player answers with evidence. */
export interface DuelRound {
  /** The speaker: a scholar named in the debate, or "A sceptic". */
  scholar: string;
  claim: string;
  /** rebut: present evidence that undermines the claim. support: evidence that backs it. */
  mode: 'rebut' | 'support';
  /** Evidence ids (from this Age) that answer the claim. */
  accept: string[];
  /** Why the accepted evidence answers it. */
  win: string;
  /** A hint shown when the player presents something else. */
  miss: string;
}

/** An optional hidden discovery in a scene. */
export interface Curiosity {
  /** q{n}-slug */
  id: string;
  title: string;
  text: string;
}

interface StationBase {
  id: string;
  /** Codex entry ids unlocked on completion. */
  unlocks?: string[];
  /** Evidence cards added to the Casebook on completion. */
  evidence?: EvidenceCard[];
}

export interface NpcStation extends StationBase {
  kind: 'npc';
  name: string;
  /** e.g. "Imagined echo · Blombos Cave · c. 75,000 BP" */
  role: string;
  imagined?: boolean;
  look: Look;
  lines: Line[];
  question?: Question;
}

export interface SourceStation extends StationBase {
  kind: 'source';
  source: PrimarySource;
  questions: Question[];
}

export interface ChallengeStation extends StationBase {
  kind: 'challenge';
  challenge: Challenge;
}

export interface DebateStation extends StationBase {
  kind: 'debate';
  title: string;
  question: string;
  briefing: string[];
  scholars: Scholar[];
  questions: Question[];
  synthesis: string[];
  /** The evidence duel fought before the questions. */
  duel?: DuelRound[];
}

/**
 * A seminar: a second historiographical debate in the Age, centred on Asia,
 * Africa, the Americas or Oceania. It opens at once and is not graded; the
 * Historian's Gate remains the Age's final, graded debate.
 */
export interface SeminarStation extends StationBase {
  kind: 'seminar';
  title: string;
  /** e.g. "South Asia", "West Africa", "Andes". */
  region: string;
  question: string;
  briefing: string[];
  scholars: Scholar[];
  questions: Question[];
  synthesis: string[];
}

export type Station = NpcStation | SourceStation | ChallengeStation | SeminarStation | DebateStation;

export interface CodexEntry {
  id: string;
  title: string;
  body: string[];
}

export interface Card {
  id: string;
  q: string;
  a: string;
}

export interface Reading {
  author: string;
  title: string;
  year: number;
  level: 'start' | 'core' | 'deep';
  note: string;
}

export interface Age {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  span: string;
  focus: { lon: number; lat: number; label: string };
  scene: SceneId;
  skill: SkillId;
  lesson: { title: string; lines: Line[] };
  intro: Line[];
  outro: Line[];
  stations: Station[];
  codex: CodexEntry[];
  cards: Card[];
  readings: Reading[];
  /** Hidden discoveries placed between stations. */
  curiosities?: Curiosity[];
}

/* ---------- The final examination ---------- */

export interface DissertationTopic {
  id: string;
  question: string;
  theses: Option[];
  evidence: { text: string; strong: boolean; note: string }[];
  counter: Option[];
  explanation: string;
}

export interface Viva {
  intro: Line[];
  /** Committee questions written for the Viva itself (synoptic, cross-Age). */
  questions: Question[];
  dissertations: DissertationTopic[];
  outro: Line[];
}

export const SKILLS: Record<SkillId, { name: string; blurb: string }> = {
  chronology: {
    name: 'Chronology',
    blurb: 'Placing things in time; knowing what a date measures and how certain it is.',
  },
  evidence: {
    name: 'Evidence',
    blurb: 'Reading material remains — bones, seeds, buildings — and matching claims to their strength.',
  },
  sourcing: {
    name: 'Sourcing',
    blurb: 'Before reading a text, asking who made it, when, for whom and why.',
  },
  contextualization: {
    name: 'Context',
    blurb: 'Situating a source in the world that produced it, not the world that reads it.',
  },
  corroboration: {
    name: 'Corroboration',
    blurb: 'Testing one account against others; weighing agreement and disagreement.',
  },
  'close-reading': {
    name: 'Close Reading',
    blurb: 'Attending to words, translation, genre and anachronism.',
  },
  causation: {
    name: 'Causation',
    blurb: 'Separating structure, contingency and trigger; resisting single causes.',
  },
  perspective: {
    name: 'Perspective',
    blurb: 'Recovering how people saw their own world — and noticing whose voices are missing.',
  },
  comparison: {
    name: 'Comparison',
    blurb: 'Comparing societies and tracing connections between them without ranking them.',
  },
  historiography: {
    name: 'Historiography',
    blurb: 'Knowing how interpretations were made, by whom, and why they changed.',
  },
  ethics: {
    name: 'Ethics & Memory',
    blurb: 'Judging the past responsibly; understanding how societies remember.',
  },
  argument: {
    name: 'Argument',
    blurb: 'Building a defensible thesis from evidence and meeting the best objection.',
  },
};
