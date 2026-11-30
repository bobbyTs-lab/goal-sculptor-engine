/**
 * CHRONICLE music: per-Age palettes (key, mode, tempo, progressions and
 * instrumentation). Each palette is *inspired by* timbres associated with a
 * place and period; none claims to reconstruct historical music. The
 * reasoning and sources for every choice are in docs/CHRONICLE-AUDIO.md.
 */
import type { ModeSteps } from './theory';

export type VoiceId =
  // sustained voices (oscillators)
  | 'strings'
  | 'choir'
  | 'hum'
  | 'synthpad'
  | 'glass'
  | 'organ'
  | 'drone'
  | 'overtone'
  | 'flute'
  | 'boneflute'
  | 'ney'
  | 'ocarina'
  | 'panpipe'
  | 'reed'
  | 'aulos'
  | 'bowed'
  | 'cello'
  | 'brass'
  | 'theremin'
  | 'synthlead'
  | 'bowedbass'
  | 'synthbass'
  // struck and plucked voices (synthesised buffers)
  | 'lute'
  | 'harp'
  | 'lyre'
  | 'zither'
  | 'qanun'
  | 'guitar'
  | 'harpsichord'
  | 'pizz'
  | 'piano'
  | 'pluckbass'
  | 'arp'
  | 'bell'
  | 'celesta'
  | 'glock'
  | 'bronze'
  | 'gong'
  | 'lithophone'
  | 'marimba'
  | 'slit'
  | 'timpani'
  // unpitched percussion (piece chosen per event)
  | 'perc';

export type PercPiece =
  | 'doum'
  | 'tek'
  | 'ka'
  | 'hand'
  | 'handlo'
  | 'clap'
  | 'stone'
  | 'shaker'
  | 'rattle'
  | 'jingle'
  | 'tick'
  | 'tock'
  | 'wood'
  | 'anvil'
  | 'kick'
  | 'hat'
  | 'snap'
  | 'brush'
  | 'bigdrum'
  | 'clave';

export type Kit = 'none' | 'stones' | 'frame' | 'sistrum' | 'woodblock' | 'lyre' | 'riq' | 'gallop' | 'huehuetl' | 'harbour' | 'mill' | 'distant' | 'electro' | 'clock' | 'timpani';

export type Slot = 'pad' | 'pad2' | 'bass' | 'pulse' | 'lead' | 'counter' | 'texture' | 'drone';

export interface Palette {
  id: string;
  name: string;
  /** MIDI note of the tonic in the lead's register. */
  root: number;
  mode: ModeSteps;
  tempo: number;
  /** Beats per bar (quarter notes). */
  meter: 3 | 4;
  /** Swing of off-beat eighths, 0–0.3. */
  swing?: number;
  /** Chord-root progressions, one chord per harmonic unit (degrees). */
  progs: number[][];
  voices: Record<Slot, VoiceId>;
  kit: Kit;
  /** Lowest and highest MIDI for the lead line. */
  leadRange: [number, number];
  /** Two-line summary of the timbral influences (full notes in the docs). */
  influences: string;
}

export const MODES = {
  dorian: [0, 2, 3, 5, 7, 9, 10],
  aeolian: [0, 2, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  ionian: [0, 2, 4, 5, 7, 9, 11],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  pentatonic: [0, 2, 4, 7, 9],
  minorPentatonic: [0, 3, 5, 7, 10],
  /** Hijaz-like: flat 2nd, major 3rd (an augmented second between them), in equal temperament. */
  hijaz: [0, 1, 4, 5, 7, 8, 10],
} as const;

const P = (p: Palette) => p;

export const PALETTES: Record<string, Palette> = {
  '1': P({
    id: '1',
    name: 'The Deep Past',
    root: 57,
    mode: MODES.dorian,
    tempo: 66,
    meter: 4,
    progs: [
      [0, 3, 4, 0],
      [0, 6, 3, 0],
      [0, 4, 6, 0],
    ],
    voices: { pad: 'hum', pad2: 'strings', bass: 'drone', pulse: 'lithophone', lead: 'boneflute', counter: 'boneflute', texture: 'glass', drone: 'drone' },
    kit: 'stones',
    leadRange: [69, 93],
    influences: 'Breathy end-blown flute after the Palaeolithic bone and ivory flutes of the Swabian Jura; struck stone; a hummed pad.',
  }),
  '2': P({
    id: '2',
    name: 'Seeds and Settlements',
    root: 62,
    mode: MODES.mixolydian,
    tempo: 76,
    meter: 4,
    progs: [
      [0, 6, 3, 0],
      [0, 3, 6, 0],
      [0, 4, 6, 0],
    ],
    voices: { pad: 'strings', pad2: 'hum', bass: 'drone', pulse: 'marimba', lead: 'reed', counter: 'flute', texture: 'glass', drone: 'drone' },
    kit: 'frame',
    leadRange: [62, 86],
    influences: 'A simple reed pipe and frame drum, both easy to make and widely attested later in south-west Asia; seed-pod rattles.',
  }),
  '3': P({
    id: '3',
    name: 'Rivers and Kings',
    root: 60,
    mode: MODES.phrygian,
    tempo: 70,
    meter: 4,
    progs: [
      [0, 1, 0, 6],
      [0, 5, 1, 0],
      [0, 3, 1, 0],
    ],
    voices: { pad: 'drone', pad2: 'strings', bass: 'drone', pulse: 'harp', lead: 'lyre', counter: 'aulos', texture: 'glock', drone: 'drone' },
    kit: 'sistrum',
    leadRange: [60, 84],
    influences: 'Arched harp and lyre (the Lyres of Ur, c. 2550–2450 BCE; Egyptian arched harps from the Old Kingdom); sistrum-like jingles.',
  }),
  '4': P({
    id: '4',
    name: 'The Axial Age',
    root: 62,
    mode: MODES.pentatonic,
    tempo: 60,
    meter: 4,
    progs: [
      [0, 3, 1, 0],
      [0, 4, 3, 0],
      [0, 2, 3, 0],
    ],
    voices: { pad: 'glass', pad2: 'strings', bass: 'bowedbass', pulse: 'bronze', lead: 'zither', counter: 'flute', texture: 'bronze', drone: 'drone' },
    kit: 'woodblock',
    leadRange: [62, 88],
    influences: 'A long-sustaining plucked zither with slides (after the qin); two-tone bronze bells (after the bianzhong of Marquis Yi, 433 BCE).',
  }),
  '5': P({
    id: '5',
    name: 'Empires of the Classical World',
    root: 64,
    mode: MODES.ionian,
    tempo: 80,
    meter: 4,
    progs: [
      [0, 5, 3, 4],
      [0, 3, 4, 0],
      [0, 5, 1, 4],
    ],
    voices: { pad: 'strings', pad2: 'organ', bass: 'pluckbass', pulse: 'lyre', lead: 'aulos', counter: 'harp', texture: 'glock', drone: 'drone' },
    kit: 'lyre',
    leadRange: [64, 88],
    influences: 'A paired double-reed pipe with its own drone (after the aulos) and a plucked concert lyre (after the kithara).',
  }),
  '6': P({
    id: '6',
    name: 'Crossroads of Faith and Trade',
    root: 59,
    mode: MODES.hijaz,
    tempo: 72,
    meter: 4,
    progs: [
      [0, 1, 0, 6],
      [0, 6, 5, 0],
      [0, 3, 1, 0],
    ],
    voices: { pad: 'drone', pad2: 'strings', bass: 'pluckbass', pulse: 'lute', lead: 'ney', counter: 'qanun', texture: 'qanun', drone: 'drone' },
    kit: 'riq',
    leadRange: [59, 86],
    influences: 'A fretless short-necked lute (after the oud), an end-blown reed flute (after the ney), a plucked zither (after the qanun), frame and goblet drums.',
  }),
  '7': P({
    id: '7',
    name: 'The Mongol Storm',
    root: 57,
    mode: MODES.minorPentatonic,
    tempo: 88,
    meter: 4,
    swing: 0.12,
    progs: [
      [0, 0, 3, 4],
      [0, 2, 4, 0],
      [0, 4, 3, 0],
    ],
    voices: { pad: 'overtone', pad2: 'strings', bass: 'bowedbass', pulse: 'pluckbass', lead: 'bowed', counter: 'flute', texture: 'overtone', drone: 'drone' },
    kit: 'gallop',
    leadRange: [57, 81],
    influences: 'A bowed two-string fiddle voice (after the morin khuur) over a drone whose filtered harmonics sing a melody (after khöömei).',
  }),
  '8': P({
    id: '8',
    name: 'Empires of Sun and Stone',
    root: 62,
    mode: MODES.lydian,
    tempo: 72,
    meter: 4,
    progs: [
      [0, 1, 4, 0],
      [0, 1, 0, 4],
      [0, 5, 1, 0],
    ],
    voices: { pad: 'glass', pad2: 'hum', bass: 'drone', pulse: 'slit', lead: 'ocarina', counter: 'panpipe', texture: 'marimba', drone: 'drone' },
    kit: 'huehuetl',
    leadRange: [62, 88],
    influences: 'A two-tone wooden slit drum (after the teponaztli) and upright drum (after the huehuetl); clay flute; paired panpipes that interlock (after the siku).',
  }),
  '9': P({
    id: '9',
    name: 'The Great Convergence',
    root: 60,
    mode: MODES.mixolydian,
    tempo: 84,
    meter: 3,
    progs: [
      [0, 6, 3, 4],
      [0, 6, 3, 0],
      [0, 4, 6, 0],
    ],
    voices: { pad: 'strings', pad2: 'organ', bass: 'pluckbass', pulse: 'guitar', lead: 'flute', counter: 'gong', texture: 'harpsichord', drone: 'drone' },
    kit: 'harbour',
    leadRange: [64, 88],
    influences: 'Iberian plucked strings meet bossed gong-chimes of maritime Southeast Asia (after the kulintang): a meeting of timbres, not a documented ensemble.',
  }),
  '10': P({
    id: '10',
    name: 'Revolutions',
    root: 55,
    mode: MODES.aeolian,
    tempo: 92,
    meter: 4,
    progs: [
      [0, 5, 3, 4],
      [0, 6, 5, 4],
      [0, 3, 6, 0],
    ],
    voices: { pad: 'strings', pad2: 'organ', bass: 'pluckbass', pulse: 'piano', lead: 'brass', counter: 'cello', texture: 'harpsichord', drone: 'drone' },
    kit: 'mill',
    leadRange: [62, 86],
    influences: 'A cornet-like brass voice (after the northern brass bands), a parlour piano, and a percussion ostinato shaped like machinery.',
  }),
  '11': P({
    id: '11',
    name: 'The Age of Extremes',
    root: 57,
    mode: MODES.aeolian,
    tempo: 58,
    meter: 4,
    progs: [
      [0, 5, 2, 6],
      [0, 3, 5, 4],
      [0, 5, 3, 0],
    ],
    voices: { pad: 'choir', pad2: 'strings', bass: 'bowedbass', pulse: 'piano', lead: 'theremin', counter: 'cello', texture: 'glass', drone: 'drone' },
    kit: 'distant',
    leadRange: [64, 88],
    influences: 'A theremin-like gliding lead (after the theremin, c. 1920, and the ondes Martenot, 1928) over sparse piano, strings and choir.',
  }),
  '12': P({
    id: '12',
    name: 'The Present as History',
    root: 60,
    mode: MODES.dorian,
    tempo: 84,
    meter: 4,
    progs: [
      [0, 5, 3, 4],
      [0, 3, 6, 0],
      [0, 1, 3, 0],
    ],
    voices: { pad: 'synthpad', pad2: 'glass', bass: 'synthbass', pulse: 'arp', lead: 'synthlead', counter: 'piano', texture: 'glass', drone: 'drone' },
    kit: 'electro',
    leadRange: [64, 88],
    influences: 'Analogue-synth colours (after voltage-controlled synthesisers from 1964 on) and the repeating cells of minimalism.',
  }),
  archive: P({
    id: 'archive',
    name: 'The Archive',
    root: 62,
    mode: MODES.dorian,
    tempo: 66,
    meter: 4,
    progs: [
      [0, 3, 6, 0],
      [0, 5, 3, 0],
      [0, 1, 3, 0],
      [0, 4, 3, 0],
    ],
    voices: { pad: 'choir', pad2: 'strings', bass: 'bowedbass', pulse: 'celesta', lead: 'flute', counter: 'piano', texture: 'bell', drone: 'drone' },
    kit: 'clock',
    leadRange: [62, 88],
    influences: 'The house sound: choir and strings, celesta and piano, a clock. The Archive motif lives here.',
  }),
  viva: P({
    id: 'viva',
    name: 'The Viva',
    root: 62,
    mode: MODES.aeolian,
    tempo: 72,
    meter: 4,
    progs: [
      [0, 5, 6, 0],
      [0, 3, 5, 6],
      [0, 6, 3, 0],
    ],
    voices: { pad: 'choir', pad2: 'strings', bass: 'cello', pulse: 'pizz', lead: 'strings', counter: 'piano', texture: 'bell', drone: 'drone' },
    kit: 'timpani',
    leadRange: [57, 81],
    influences: 'Low string ostinato, timpani and choir over a tonic pedal: the Final Examination motif in full.',
  }),
};

/** Normalise an `age` option to a palette id: 1–12, an Age id, a scene id, or 'archive'. */
const AGE_IDS: Record<string, string> = {
  'deep-past': '1',
  'first-farmers': '2',
  'rivers-kings': '3',
  axial: '4',
  'classical-empires': '5',
  crossroads: '6',
  'mongol-storm': '7',
  'sun-and-stone': '8',
  convergence: '9',
  revolutions: '10',
  extremes: '11',
  present: '12',
  // scene ids
  'coast-cave': '1',
  'neolithic-hills': '2',
  'nile-sunset': '3',
  'misty-mountains': '4',
  mediterranean: '5',
  'desert-night': '6',
  'steppe-storm': '7',
  'lake-city': '8',
  harbor: '9',
  'industrial-night': '10',
  'winter-ruins': '11',
  // places
  fustat: '6',
  archive: 'archive',
  hub: 'archive',
};

const ROMAN: Record<string, string> = { i: '1', ii: '2', iii: '3', iv: '4', v: '5', vi: '6', vii: '7', viii: '8', ix: '9', x: '10', xi: '11', xii: '12' };

export function paletteKey(age: number | string | undefined | null): string | null {
  if (age === undefined || age === null || age === '') return null;
  if (typeof age === 'number') return age >= 1 && age <= 12 ? String(Math.round(age)) : null;
  const s = String(age).toLowerCase().trim();
  if (PALETTES[s]) return s;
  if (AGE_IDS[s]) return AGE_IDS[s];
  if (ROMAN[s]) return ROMAN[s];
  const n = Number(s.replace(/^age[-_ ]?/, ''));
  if (n >= 1 && n <= 12) return String(n);
  return null;
}
