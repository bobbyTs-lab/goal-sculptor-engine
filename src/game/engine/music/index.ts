/**
 * CHRONICLE adaptive score. Usage:
 *
 *   import { music } from './engine/music';
 *   music.setMood('investigate', { age: 6, intensity: 0.5 });
 *   music.sting('discovery');
 *   music.setExpertise(2);
 *
 * Moods: explore, investigate, dialogue, board, breakthrough (a sting that
 * resolves into explore), seminar, viva, archive, title.
 * See docs/CHRONICLE-AUDIO.md.
 */
import { audio } from '../audio';

export const music = audio.music;

export { MusicEngine, VoiceBudget, type MoodOptions } from './engine';
export { MOODS, MOOD_DEFS, type Mood } from './moods';
export { STINGS, composeSting, type StingName } from './stings';
export { PALETTES, paletteKey, type Palette } from './palettes';
export { Conductor } from './conductor';
