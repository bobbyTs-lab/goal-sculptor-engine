/**
 * CHRONICLE v4 — the story layer's schema.
 *
 * A Scene is a short, authored conversation in the Archive frame. Lines play
 * in order. A line may be conditional (`if`), may carry choices, and may
 * apply effects when it is shown. A choice applies its own effects, then
 * either plays its reply lines (`then`) and continues after the choice
 * line, jumps to a label in the scene (`goto`), or ends the scene (`end`).
 */
import type { SaveData } from '../state/save';
import type { Lean, Standing } from './performance';

/** Everyone who can speak. 'narrator' has no portrait; 'note' is Halvorsen's hand in a margin; 'player' is you. */
export type CastId =
  | 'minerva'
  | 'halvorsen'
  | 'vance'
  | 'okafor'
  | 'tavernier'
  | 'sato'
  | 'wren'
  | 'abara'
  | 'raman'
  | 'mwangi';

export type SpeakerId = CastId | 'narrator' | 'note' | 'player';

export type Emotion =
  | 'neutral'
  | 'warm'
  | 'amused'
  | 'wry'
  | 'thinking'
  | 'surprised'
  | 'concerned'
  | 'sad'
  | 'stern'
  | 'resolute'
  | 'delighted'
  | 'tired';

/** Where a scene is staged. Each is a procedural pixel backdrop. */
export type SettingId =
  | 'reading-room' // the Archive's reading room by night: high windows, lamps, stacks
  | 'great-hall' // the Council's hall: banners, benches, a lectern
  | 'atlas-desk' // close on the Atlas, under a lamp
  | 'cloister' // the arcade round the Archive's garden
  | 'roof' // the leads above the reading room
  | 'geniza' // the reconstruction's storeroom of papers
  | 'viva-hall' // the great hall laid out for the Viva
  | 'dawn'; // the reading room at first light

export type Weather = 'rain' | 'drizzle' | 'clear' | 'sunshower';

export type FlagValue = boolean | number | string;

/**
 * The profile the story keeps. These are not scores with a right answer:
 * the finale reads their balance.
 *  - candour: conceding fair points, owning limits
 *  - nerve: holding a well-founded position under pressure
 *  - calibration: matching certainty to evidence
 *  - overclaim: claiming more than the evidence will carry
 *  - plural / canon: leaning to many stories, or to one
 *  - care: handling suffering and people with care
 */
export type Counter = 'candour' | 'nerve' | 'calibration' | 'overclaim' | 'plural' | 'canon' | 'care';

export interface Cond {
  /** Flag is truthy. */
  flag?: string;
  /** Flag is falsy or unset. */
  not?: string;
  /** Flag equals this value. */
  eq?: [string, FlagValue];
  /** Flag does not equal this value (unset counts as not equal). */
  ne?: [string, FlagValue];
  /** Learning tier at least / below (0 novice … 3 scholar). */
  tier?: number;
  tierBelow?: number;
  /** Relationship at least / below. */
  rel?: [CastId, number];
  relBelow?: [CastId, number];
  /** Counter at least. */
  count?: [Counter, number];
  /** A scene has been finished / not yet finished. */
  seen?: string;
  notSeen?: string;
  /** A margin note has been collected / not yet collected. */
  hasNote?: string;
  noNote?: string;
  /**
   * How the reader did in a chapter's investigation (performance.ts): this
   * scene's chapter unless `age` is given. A chapter not yet played counts as
   * standing 'fair' and lean 'none', so the default lines are those for 'fair'.
   */
  did?: { age?: number; standing?: Standing | Standing[]; lean?: Lean | Lean[] };
  /** Compare a numeric flag (unset is 0) with a number or with another numeric flag. */
  cmp?: [string, '>' | '>=' | '<' | '<=' | '=', string | number];
  /** Any of these holds. */
  any?: Cond[];
  /** All of these hold. */
  all?: Cond[];
}

export interface Effects {
  /** Flags to set. */
  set?: Record<string, FlagValue>;
  /** Numeric flags to increase (Vance's score card, for one). */
  inc?: Record<string, number>;
  /** Counters to change. */
  add?: Partial<Record<Counter, number>>;
  /** Relationship changes. */
  rel?: Partial<Record<CastId, number>>;
  /** A Halvorsen marginal note to add to the Atlas. */
  note?: string;
}

export interface Choice extends Effects {
  /** Shown on the button: what you say or do. */
  text: string;
  /** Offered only when this holds. */
  if?: Cond;
  /** Reply lines, then the scene continues after the choice line. */
  then?: Line[];
  /** Jump to a top-level label instead of continuing. */
  goto?: string;
  /** End the scene after `then`. */
  end?: boolean;
}

export interface Line extends Effects {
  who: SpeakerId;
  text: string;
  emotion?: Emotion;
  /** Shown only when this holds. */
  if?: Cond;
  /** A target for `goto`. Labels live on top-level lines only. */
  label?: string;
  /** After this line, jump to a label. */
  goto?: string;
  choices?: Choice[];
  /** Ask for the reader's name (the register). */
  input?: 'name';
  /** Change the stage from this line on. */
  setting?: SettingId;
  weather?: Weather;
  /** Who is on stage from this line on (portraits). */
  stage?: SpeakerId[];
}

export type ScenePhase = 'prologue' | 'before' | 'after' | 'viva' | 'finale' | 'hub';

export interface Scene {
  id: string;
  phase: ScenePhase;
  /** Chapter number 1–12 for before/after scenes. */
  age?: number;
  kicker: string;
  title: string;
  setting: SettingId;
  weather: Weather;
  /** Who is on stage at the start. */
  stage: SpeakerId[];
  /** One sentence for the story-so-far recap. */
  recap: string;
  /** The thematic question this scene turns over. */
  theme?: ThemeId;
  lines: Line[];
}

export type ThemeId = 'who-writes' | 'power' | 'collapse' | 'technology' | 'agency' | 'patterns' | 'decisions';

/** One of Halvorsen's marginal notes. */
export interface MarginNote {
  id: string;
  /** 0 = the prologue, 1–12 chapters, 13 = the finale. */
  chapter: number;
  /** Where in the Atlas it sits. */
  page: string;
  text: string;
  /** A later correction in a different ink, when she revised herself. */
  revised?: string;
  /** Part of the hidden through-line (the Concordance). */
  thread?: boolean;
  /** Written in her shorthand: legible only from this learning tier. */
  shorthand?: number;
  /** How it is found: in a scene, by a curious choice, or deciphered. */
  found: 'scene' | 'choice' | 'decipher' | 'explore';
}

/** The story's saved slice: getExt(save, 'story', freshStory). */
export interface StoryState {
  flags: Record<string, FlagValue>;
  rel: Partial<Record<CastId, number>>;
  counters: Partial<Record<Counter, number>>;
  /** Marginal notes collected, with the time found. */
  notes: Record<string, number>;
  /** Notes the reader has opened in the Atlas. */
  read: Record<string, boolean>;
  /** Scenes finished. */
  seen: Record<string, number>;
  /** The name signed in the register. */
  name?: string;
}

/** What the story needs from the game. The real Game satisfies it. */
export interface StoryHost {
  save: SaveData;
  persist?: () => void;
}
