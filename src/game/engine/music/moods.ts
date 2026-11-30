/**
 * CHRONICLE music: adaptive moods. A mood is a set of stems (role + pattern
 * style + voice) with target gains. Moving between moods crossfades the
 * stems over whole bars; stems that two moods share simply change level.
 */
import type { Slot, VoiceId } from './palettes';

export type Mood = 'explore' | 'investigate' | 'dialogue' | 'board' | 'breakthrough' | 'seminar' | 'viva' | 'archive' | 'title';
export const MOODS: Mood[] = ['explore', 'investigate', 'dialogue', 'board', 'breakthrough', 'seminar', 'viva', 'archive', 'title'];

export type Role = 'pad' | 'bass' | 'pulse' | 'lead' | 'counter' | 'perc' | 'texture';

export type Style =
  // pad
  | 'sustain'
  | 'swell'
  // bass
  | 'root'
  | 'walk'
  | 'pedal'
  | 'ostinato'
  | 'drone'
  // pulse
  | 'arp'
  | 'pizz'
  | 'process'
  | 'strum'
  | 'tick'
  | 'bells'
  // lead
  | 'theme'
  | 'fragments'
  | 'answer'
  | 'exam'
  | 'motto'
  // counter
  | 'expertise'
  | 'canon'
  | 'held'
  | 'reply'
  // perc
  | 'kit'
  | 'soft'
  | 'clock'
  // texture
  | 'sparkle'
  | 'shimmer';

export interface StemDef {
  role: Role;
  style: Style;
  /** A palette slot ('@lead') or a fixed voice. */
  voice: `@${Slot}` | VoiceId;
  gain: number;
  /** 'far' stems get more reverb. */
  space: 'near' | 'far';
  /** Stereo position, -1..1. */
  pan: number;
  /** How much intensity scales this stem (0 = not at all). */
  intensityWeight?: number;
}

export type Colour = 'bright' | 'inquiry' | 'still' | 'process' | 'chamber' | 'tension' | 'hall';
export type CadenceKind = 'cycle' | 'uncertain' | 'plagal' | 'archive' | 'pedal';

export interface MoodDef {
  /** Which palette the mood plays in. 'age' follows the Age option. */
  palette: 'age' | 'archive' | 'viva';
  /** Tempo multiplier on the palette's tempo. */
  tempo: number;
  /** Bars per chord. */
  hr: number;
  colour: Colour;
  cadence: CadenceKind;
  /** Bars over which stems crossfade when this mood is entered. */
  fadeBars: number;
  /** Low-pass on the whole bed, Hz (dialogue sits under speech). */
  tone: number;
  stems: StemDef[];
}

const S = (role: Role, style: Style, voice: StemDef['voice'], gain: number, space: 'near' | 'far', pan = 0, intensityWeight = 0.4): StemDef => ({ role, style, voice, gain, space, pan, intensityWeight });

export const MOOD_DEFS: Record<Exclude<Mood, 'breakthrough'>, MoodDef> = {
  explore: {
    palette: 'age',
    tempo: 1,
    hr: 2,
    colour: 'bright',
    cadence: 'cycle',
    fadeBars: 2,
    tone: 14000,
    stems: [
      S('pad', 'sustain', '@pad', 0.5, 'far', 0, 0.2),
      S('bass', 'root', '@bass', 0.55, 'near', 0, 0.3),
      S('pulse', 'arp', '@pulse', 0.5, 'near', -0.3, 0.5),
      S('lead', 'theme', '@lead', 0.55, 'far', 0.15, 0.3),
      S('counter', 'expertise', '@counter', 0.32, 'far', 0.35, 0.3),
      S('perc', 'kit', 'perc', 0.5, 'near', 0.1, 1),
      S('texture', 'sparkle', '@texture', 0.22, 'far', 0.45, 0.6),
    ],
  },
  investigate: {
    palette: 'age',
    tempo: 1,
    hr: 2,
    colour: 'inquiry',
    cadence: 'uncertain',
    fadeBars: 2,
    tone: 9000,
    stems: [
      S('pad', 'sustain', '@pad', 0.42, 'far', 0, 0.2),
      S('bass', 'pedal', '@bass', 0.45, 'near', 0, 0.2),
      S('pulse', 'pizz', '@pulse', 0.45, 'near', -0.3, 0.6),
      S('lead', 'fragments', '@lead', 0.42, 'far', 0.15, 0.4),
      S('perc', 'soft', 'perc', 0.3, 'near', 0.1, 1),
      S('texture', 'sparkle', '@texture', 0.16, 'far', 0.45, 0.6),
    ],
  },
  dialogue: {
    palette: 'age',
    tempo: 1,
    hr: 2,
    colour: 'still',
    cadence: 'plagal',
    fadeBars: 1,
    tone: 2600,
    stems: [
      S('pad', 'sustain', '@pad', 0.34, 'far', 0, 0),
      S('bass', 'pedal', '@bass', 0.3, 'near', 0, 0),
      S('pulse', 'pizz', '@pulse', 0.2, 'near', -0.3, 0.5),
    ],
  },
  board: {
    palette: 'age',
    tempo: 1,
    hr: 2,
    colour: 'process',
    cadence: 'uncertain',
    fadeBars: 2,
    tone: 8000,
    stems: [
      S('pad', 'sustain', '@pad', 0.32, 'far', 0, 0.2),
      S('bass', 'pedal', '@bass', 0.38, 'near', 0, 0.2),
      S('pulse', 'process', '@pulse', 0.5, 'near', -0.25, 0.4),
      S('counter', 'canon', '@counter', 0.26, 'far', 0.35, 0.5),
      S('perc', 'clock', 'perc', 0.22, 'near', 0.15, 0.8),
      S('texture', 'shimmer', 'glass', 0.18, 'far', 0.5, 0.6),
    ],
  },
  seminar: {
    palette: 'age',
    tempo: 0.88,
    hr: 2,
    colour: 'chamber',
    cadence: 'plagal',
    fadeBars: 2,
    tone: 7000,
    stems: [
      S('pad', 'sustain', 'strings', 0.42, 'far', 0, 0.2),
      S('bass', 'walk', 'cello', 0.4, 'near', -0.1, 0.2),
      S('lead', 'answer', '@lead', 0.42, 'far', -0.3, 0.3),
      S('counter', 'reply', 'piano', 0.4, 'near', 0.3, 0.3),
      S('pulse', 'pizz', 'pizz', 0.22, 'near', 0.2, 0.6),
    ],
  },
  viva: {
    palette: 'viva',
    tempo: 1,
    hr: 2,
    colour: 'tension',
    cadence: 'pedal',
    fadeBars: 2,
    tone: 12000,
    stems: [
      S('pad', 'swell', '@pad', 0.42, 'far', 0, 0.3),
      S('bass', 'ostinato', '@bass', 0.55, 'near', -0.1, 0.4),
      S('pulse', 'tick', '@pulse', 0.32, 'near', 0.3, 0.5),
      S('lead', 'exam', '@lead', 0.5, 'far', 0.1, 0.3),
      S('counter', 'held', '@counter', 0.3, 'far', -0.35, 0.4),
      S('perc', 'kit', 'perc', 0.5, 'near', 0, 1),
    ],
  },
  archive: {
    palette: 'archive',
    tempo: 1,
    hr: 2,
    colour: 'hall',
    cadence: 'archive',
    fadeBars: 2,
    tone: 12000,
    stems: [
      S('pad', 'sustain', '@pad', 0.4, 'far', 0, 0.2),
      S('bass', 'root', '@bass', 0.42, 'near', 0, 0.2),
      S('pulse', 'bells', '@pulse', 0.42, 'far', -0.35, 0.5),
      S('lead', 'motto', '@lead', 0.42, 'far', 0.2, 0.3),
      S('counter', 'expertise', '@counter', 0.34, 'near', 0.35, 0.3),
      S('perc', 'kit', 'perc', 0.2, 'near', 0.2, 0.8),
      S('texture', 'sparkle', '@texture', 0.16, 'far', 0.5, 0.6),
    ],
  },
  title: {
    palette: 'archive',
    tempo: 0.82,
    hr: 2,
    colour: 'hall',
    cadence: 'archive',
    fadeBars: 2,
    tone: 14000,
    stems: [
      S('pad', 'swell', 'choir', 0.42, 'far', 0, 0.2),
      S('bass', 'drone', 'bowedbass', 0.4, 'near', 0, 0.2),
      S('pulse', 'arp', 'harp', 0.3, 'far', -0.35, 0.4),
      S('lead', 'motto', 'piano', 0.5, 'near', 0.15, 0.2),
      S('counter', 'held', 'strings', 0.3, 'far', 0.3, 0.3),
      S('texture', 'sparkle', 'celesta', 0.18, 'far', 0.5, 0.6),
    ],
  },
};

/** The stem key identifies "the same stem" across moods within one section. */
export const stemKey = (d: StemDef, voice: VoiceId) => `${d.role}:${d.style}:${voice}`;
