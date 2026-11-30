import type { SkillId } from '../content/types';
import type { CardState } from './srs';

/** Persisted under `telos_chronicle`, following the app's telos_ key convention. */
export const SAVE_KEY = 'telos_chronicle';

export interface Settings {
  music: number;
  sfx: number;
  textSpeed: number; // chars per second
  readableFont: boolean;
  scanlines: boolean;
  reduceMotion: boolean;
  /** Overlay text scale, 0.85–1.6. */
  textScale: number;
  /** 'calm' hides academic detail during exploration; 'detailed' shows it. */
  density: 'calm' | 'detailed';
  /** Ambience volume; undefined follows the music volume. */
  ambience?: number;
}

export interface AnswerRecord {
  attempts: number;
  firstCorrect: boolean;
  correct: boolean;
  skill: SkillId;
}

export interface SaveData {
  version: 1;
  created: number;
  /** Last change, epoch ms (used to reconcile local and account saves). */
  updated?: number;
  unlocked: number; // highest Age number the player may enter
  ageDone: Record<string, boolean>;
  stationsDone: Record<string, boolean>;
  introSeen: Record<string, boolean>;
  gateSeen: Record<string, boolean>; // memory-gate review completed before an Age
  codex: Record<string, boolean>;
  answers: Record<string, AnswerRecord>;
  srs: Record<string, CardState>;
  /** Evidence cards collected into the Casebook. */
  cards: Record<string, boolean>;
  /** Curiosities discovered. */
  curios: Record<string, boolean>;
  /** Written Gate arguments and their feedback. */
  essays: Record<string, { text: string; score: number; feedback: string; at: number }>;
  /** Missed questions later answered correctly first time on a revisit. */
  mended: Record<string, boolean>;
  /** Sourcing predictions written before reading each source. */
  predictions: Record<string, string>;
  /** Best score (0–1) at each Historian's Gate: first-try duel rounds and questions. */
  gateScores: Record<string, number>;
  insight: number;
  viva?: { passed: boolean; score: number; at: number };
  /** The dissertation topic of the last failed Viva; it is rested for the next attempt. */
  vivaLastTopic?: string;
  /** v4 module state, one slice per module (atlas, learning, labs, library, investigations…). */
  ext?: Record<string, unknown>;
  settings: Settings;
  lastAge?: string;
  days: string[]; // ISO dates the player studied
}

export const DEFAULT_SETTINGS: Settings = {
  music: 0.5,
  sfx: 0.6,
  textSpeed: 45,
  readableFont: false,
  scanlines: false,
  reduceMotion: false,
  textScale: 1,
  density: 'calm',
};

export function freshSave(): SaveData {
  return {
    version: 1,
    created: Date.now(),
    unlocked: 1,
    ageDone: {},
    stationsDone: {},
    introSeen: {},
    gateSeen: {},
    codex: {},
    answers: {},
    srs: {},
    cards: {},
    curios: {},
    essays: {},
    mended: {},
    predictions: {},
    gateScores: {},
    insight: 0,
    settings: { ...DEFAULT_SETTINGS },
    days: [],
  };
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return freshSave();
    const d = JSON.parse(raw);
    return { ...freshSave(), ...d, settings: { ...DEFAULT_SETTINGS, ...(d.settings || {}) } };
  } catch {
    return freshSave();
  }
}

export function writeSave(d: SaveData) {
  try {
    const json = JSON.stringify(d);
    localStorage.setItem(SAVE_KEY, json);
    // a daily backup, so one bad session can be undone
    const day = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem(SAVE_KEY + '_backup_day') !== day) {
      const prev = localStorage.getItem(SAVE_KEY);
      if (prev) localStorage.setItem(SAVE_KEY + '_backup', prev);
      localStorage.setItem(SAVE_KEY + '_backup_day', day);
    }
  } catch {
    /* storage may be unavailable (private mode); the game still runs */
  }
}

/** The save as a downloadable JSON string. */
export function exportSave(d: SaveData): string {
  return JSON.stringify({ format: 'chronicle-save', version: 4, exported: new Date().toISOString(), data: d }, null, 1);
}

/** Parse an exported save; throws on anything that is not one. */
export function importSave(text: string): SaveData {
  const o = JSON.parse(text);
  const d = o && o.format === 'chronicle-save' ? o.data : o;
  if (!d || typeof d !== 'object' || !('stationsDone' in d) || !('settings' in d)) throw new Error('Not a CHRONICLE save file.');
  return { ...freshSave(), ...d, settings: { ...DEFAULT_SETTINGS, ...(d.settings || {}) } };
}

/** Yesterday's (or older) automatic backup, if any. */
export function backupSave(): SaveData | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY + '_backup');
    return raw ? importSave(raw) : null;
  } catch {
    return null;
  }
}

export function resetSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    /* ignore */
  }
}

export const RANKS = [
  { min: 0, title: 'Apprentice' },
  { min: 3, title: 'Bachelor of the Archive' },
  { min: 6, title: 'Master of the Archive' },
  { min: 9, title: 'Doctoral Candidate' },
];

export const GATE_PASS = 0.55;

export function gradeOf(score: number | undefined): string {
  if (score === undefined) return '–';
  return score >= 0.85 ? 'A' : score >= 0.7 ? 'B' : score >= GATE_PASS ? 'C' : 'D';
}

export function rankOf(d: SaveData): string {
  if (d.viva?.passed) return 'Doctor of the Archive';
  const done = Object.values(d.ageDone).filter(Boolean).length;
  let t = RANKS[0].title;
  for (const r of RANKS) if (done >= r.min) t = r.title;
  return t;
}

/** Read a module's save slice, creating it with `init` the first time. */
export function getExt<T>(d: SaveData, key: string, init: () => T): T {
  d.ext = d.ext || {};
  if (d.ext[key] === undefined) d.ext[key] = init();
  return d.ext[key] as T;
}
