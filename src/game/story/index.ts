/**
 * CHRONICLE v4 — the story layer.
 *
 * Importing this module registers three overlays:
 *   story-scene   props: { scene: trigger or scene id, replay?: boolean }
 *   atlas-notes   props: { chapter?: number }
 *   chapters      chapter select and the story so far
 *
 * Integration: call openStory(game, trigger, then) at each story moment
 * (see script.ts for the triggers). It plays the scene once, and calls `then`
 * whether or not a scene played.
 */
import type { Game } from '../Game';
import { registerOverlay } from '../ui/registry';
import { hasSeen, sceneFor } from './script';
import { AtlasNotesOverlay } from './ui/AtlasNotes';
import { ChaptersOverlay } from './ui/Chapters';
import { StorySceneOverlay } from './ui/StoryScene';

registerOverlay('story-scene', StorySceneOverlay);
registerOverlay('atlas-notes', AtlasNotesOverlay);
registerOverlay('chapters', ChaptersOverlay);

export { CAST, CAST_IDS, displayName } from './cast';
export type { CastMember, PortraitParams } from './cast';
export { NOTES, NOTE_BY_ID, THREAD_NOTES } from './notes';
export { SCENES, SCENE_BY_ID, STORY_ORDER, TRIGGERS, collectNote, decipherNotes, hasSeen, markSeen, prepareScene, sceneFor, threadCount } from './script';
export type { StoryTrigger } from './script';
export { STORY_KEY, freshStory, playerName, relationship, relationshipLabel, setTierSource, storyFlags, storyState, storyTier } from './state';
export { ENDINGS, addStorySignals, prepareFinale, storyMetrics } from './endings';
export type { EndingId, StorySignals } from './endings';
export { paintCastPortrait, portraitURL } from './portraits';
export type * from './types';

/**
 * Play the story scene for a trigger if it exists and has not been seen, then
 * call `then`. Returns true if a scene opened. Pass { force: true } to replay.
 */
export function openStory(game: Game, trigger: string, then?: (played: boolean) => void, opts: { force?: boolean } = {}): boolean {
  const scene = sceneFor(trigger, game);
  if (!scene || (!opts.force && hasSeen(game, scene.id))) {
    then?.(false);
    return false;
  }
  game.afterOverlay = () => then?.(true);
  game.openOverlay({ kind: 'module', id: 'story-scene', props: { scene: scene.id } });
  return true;
}
