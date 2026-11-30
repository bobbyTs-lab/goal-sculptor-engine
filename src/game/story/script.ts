/**
 * CHRONICLE v4 — the script. Every authored scene, and the API that picks
 * one for a moment in the game.
 *
 * Triggers:
 *   'prologue'          first launch
 *   'before-age-N'      before chapter N's investigation (N = 1–12)
 *   'after-age-N'       after chapter N is completed
 *   'viva-before'       the night before the Viva
 *   'finale'            after the Viva: the Council's decision and epilogue
 */
import { THREAD_NEEDED, prepareFinale } from './endings';
import { NOTES, THREAD_NOTES } from './notes';
import { CHAPTERS_1_4 } from './scenes/chapters1to4';
import { CHAPTERS_5_8 } from './scenes/chapters5to8';
import { CHAPTERS_9_12 } from './scenes/chapters9to12';
import { FINALE, VIVA_BEFORE } from './scenes/finale';
import { PROLOGUE } from './scenes/prologue';
import { applyEffects, storyState, storyTier } from './state';
import type { Scene, StoryHost } from './types';

export const SCENES: Scene[] = [PROLOGUE, ...CHAPTERS_1_4, ...CHAPTERS_5_8, ...CHAPTERS_9_12, VIVA_BEFORE, FINALE];

export const SCENE_BY_ID: Record<string, Scene> = Object.fromEntries(SCENES.map((s) => [s.id, s]));

export type StoryTrigger = 'prologue' | 'viva-before' | 'finale' | `before-age-${number}` | `after-age-${number}`;

export const TRIGGERS: StoryTrigger[] = [
  'prologue',
  ...Array.from({ length: 12 }, (_, i) => `before-age-${i + 1}` as StoryTrigger),
  ...Array.from({ length: 12 }, (_, i) => `after-age-${i + 1}` as StoryTrigger),
  'viva-before',
  'finale',
];

/** Story order, for the chapter list. */
export const STORY_ORDER: string[] = [
  'prologue',
  ...Array.from({ length: 12 }, (_, i) => [`before-age-${i + 1}`, `after-age-${i + 1}`]).flat(),
  'viva-before',
  'finale',
];

/**
 * The scene for a moment in the game, or undefined if there is none.
 * For 'finale' this also decides the ending and records it in the flags.
 * For an 'after' scene it deciphers any shorthand notes the reader can now read.
 */
export function sceneFor(trigger: string, game: StoryHost): Scene | undefined {
  return prepareScene(trigger, game).scene;
}

/** sceneFor, also reporting the shorthand notes that became legible (the overlay announces them). */
export function prepareScene(trigger: string, game: StoryHost): { scene?: Scene; deciphered: string[] } {
  const scene = SCENE_BY_ID[trigger];
  if (!scene) return { deciphered: [] };
  const deciphered = scene.phase === 'after' || scene.phase === 'finale' ? decipherNotes(game) : [];
  if (scene.id === 'after-age-12') storyState(game).flags.threadReady = threadCount(game) >= THREAD_NEEDED;
  if (scene.phase === 'finale') prepareFinale(game);
  return { scene, deciphered };
}

/** Through-line notes collected (of 12). */
export function threadCount(game: StoryHost): number {
  const st = storyState(game);
  return THREAD_NOTES.filter((n) => st.notes[n.id]).length;
}

export function hasSeen(game: StoryHost, id: string): boolean {
  return !!storyState(game).seen[id];
}

export function markSeen(game: StoryHost, id: string) {
  storyState(game).seen[id] = Date.now();
}

/**
 * Shorthand notes become legible as the reader's tier rises, once their
 * chapter has been reached. Returns the ids newly added.
 */
export function decipherNotes(game: StoryHost): string[] {
  const st = storyState(game);
  const tier = storyTier(game);
  const fresh: string[] = [];
  for (const n of NOTES) {
    if (n.found !== 'decipher' || st.notes[n.id]) continue;
    const reached = !!st.seen[`before-age-${n.chapter}`] || !!st.seen[`after-age-${n.chapter}`];
    if (reached && tier >= (n.shorthand ?? 0)) fresh.push(...applyEffects(st, { note: n.id }));
  }
  return fresh;
}

/**
 * Add a marginal note from outside a scene: an investigation calls this when
 * the player examines the right hotspot. Returns true if it was new.
 */
export function collectNote(game: StoryHost, id: string): boolean {
  if (!NOTES.some((n) => n.id === id)) return false;
  const fresh = applyEffects(storyState(game), { note: id });
  if (fresh.length) game.persist?.();
  return fresh.length > 0;
}
