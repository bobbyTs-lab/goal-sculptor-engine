/**
 * The Library's saved state: one slice of the game save, `ext.library`.
 */
import { getExt, type SaveData } from '../state/save';
import type { Certainty, Move } from '../investigation/types';
import type { Doc } from './doc';

export interface NoteAttach {
  kind: 'record' | 'age' | 'investigation' | 'none';
  /** Catalogue record id, Age number (as a string) or investigation id. */
  ref?: string;
  label?: string;
}

export interface Note {
  id: string;
  title: string;
  text: string;
  tags: string[];
  attach: NoteAttach;
  /** Catalogue records the note cites; they go into the bibliography. */
  cites: string[];
  created: number;
  updated: number;
}

export type Severity = 'minor' | 'significant' | 'serious';

export interface Report {
  id: string;
  /** Catalogue record id the report concerns. */
  ref: string;
  refTitle: string;
  /** The passage in question, copied from the record. */
  quote: string;
  problem: string;
  suggestion: string;
  /** Where the reporter's evidence comes from (their citation). */
  evidence: string;
  severity: Severity;
  created: number;
  status: 'pending historian review';
}

export type Stance = 'supports' | 'challenges' | 'frames';
export type Column = 'supports' | 'complicates' | 'context';

export interface ResearchState {
  practice: boolean;
  step: number;
  field?: string;
  question: string;
  significance: string;
  sources: { id: string; why: string }[];
  scholarship: { id: string; stance: Stance; note: string }[];
  /** How the player filed each bibliography entry: primary, secondary, or not a real source. */
  bibClass: Record<string, 'primary' | 'secondary' | 'invented'>;
  explanations: Record<
    string,
    {
      verdict: 'supported' | 'complicated' | 'untested';
      source?: string;
      note: string;
    }
  >;
  board: Record<string, Column>;
  thesis: string;
  certainty?: Certainty;
  criticisms: Record<string, { move: Move; text: string; cite?: string }>;
  ai: Record<string, string>;
  started: number;
  finished?: number;
}

export interface Dossier {
  id: string;
  practice: boolean;
  title: string;
  field: string;
  at: number;
  doc: Doc;
}

export interface LibraryState {
  v: 1;
  notes: Note[];
  reports: Report[];
  lessons: Record<string, { done: boolean; at: number; answer?: string }>;
  recent: string[];
  campaign?: ResearchState;
  practice?: ResearchState;
  dossiers: Dossier[];
}

export const initLibrary = (): LibraryState => ({
  v: 1,
  notes: [],
  reports: [],
  lessons: {},
  recent: [],
  dossiers: [],
});

export function libState(save: SaveData): LibraryState {
  const s = getExt<LibraryState>(save, 'library', initLibrary);
  // Fill any fields added after the slice was first created.
  s.notes = s.notes || [];
  s.reports = s.reports || [];
  s.lessons = s.lessons || {};
  s.recent = s.recent || [];
  s.dossiers = s.dossiers || [];
  return s;
}

export const freshResearch = (practice: boolean): ResearchState => ({
  practice,
  step: 0,
  question: '',
  significance: '',
  sources: [],
  scholarship: [],
  bibClass: {},
  explanations: {},
  board: {},
  thesis: '',
  criticisms: {},
  ai: {},
  started: Date.now(),
});

export function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/** The research campaign opens once Age XII is complete; practice is always open. */
export function campaignUnlocked(save: SaveData): boolean {
  return !!save.ageDone?.['present'] || (save.unlocked || 0) > 12 || !!save.viva?.passed;
}

/**
 * Investigation states from the investigations module's save slice. Its
 * shape belongs to that module; this accepts either a map of id → state or
 * { states: map }, and never creates the slice.
 */
export function investigationStates(save: SaveData): Record<string, { known?: string[]; finished?: boolean } & Record<string, unknown>> {
  const raw = (save.ext || {})['investigations'] as Record<string, unknown> | undefined;
  if (!raw || typeof raw !== 'object') return {};
  const m = (raw as { states?: unknown }).states && typeof (raw as { states?: unknown }).states === 'object' ? (raw as { states: Record<string, unknown> }).states : raw;
  const out: Record<string, { known?: string[]; finished?: boolean }> = {};
  for (const [k, v] of Object.entries(m)) if (v && typeof v === 'object' && ('known' in (v as object) || 'finished' in (v as object))) out[k] = v as { known?: string[]; finished?: boolean };
  return out;
}
