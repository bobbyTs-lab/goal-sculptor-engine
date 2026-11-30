/**
 * CHRONICLE soundscapes: layered, procedurally varied ambiences, synthesised
 * (no recordings). Each kind combines continuous beds (wind, water, crowd,
 * room tone...) with scheduled events (gulls, hammers, page turns, drips...)
 * placed at distances and pans, inside an acoustic space (a generated
 * impulse response) that tells the player how big the place is and what it
 * is for. Optional point emitters (a fountain, a forge) follow the listener.
 *
 *   import { soundscape } from './engine/soundscape';
 *   soundscape.set('port', { intensity: 0.6, night: false });
 *   soundscape.place([{ id: 'f1', type: 'fountain', x: 12, y: 8 }]);
 *   soundscape.listen(playerX, playerY);
 *
 * See docs/CHRONICLE-AUDIO.md.
 */
import { audio, type Audio } from './audio';
import { hash, rng, type Rng } from './rng';
import { smoothRandom, type SpaceOpts } from './music/dsp';

export type SoundscapeKind = 'port' | 'market' | 'workshop' | 'library' | 'factory' | 'countryside' | 'temple' | 'courtyard' | 'desert-night' | 'cave' | 'city-street' | 'archive-hall';
export const SOUNDSCAPES: SoundscapeKind[] = ['port', 'market', 'workshop', 'library', 'factory', 'countryside', 'temple', 'courtyard', 'desert-night', 'cave', 'city-street', 'archive-hall'];

export interface SoundscapeOptions {
  /** Busyness, wind strength, crowd density: 0–1 (default 0.5). */
  intensity?: number;
  night?: boolean;
  /** Crossfade seconds (default 2.5). */
  fade?: number;
}

export type BedType = 'wind' | 'leaves' | 'water' | 'sea' | 'murmur' | 'room' | 'hum' | 'fountain' | 'traffic' | 'machinery' | 'steam' | 'cicadas' | 'sand' | 'fire';
export type EventType =
  | 'gull'
  | 'creak'
  | 'slap'
  | 'shipbell'
  | 'call'
  | 'coins'
  | 'cart'
  | 'hammer'
  | 'rasp'
  | 'page'
  | 'pen'
  | 'chair'
  | 'clock'
  | 'chime'
  | 'steps'
  | 'door'
  | 'drip'
  | 'pebble'
  | 'bird'
  | 'cricket'
  | 'owl'
  | 'dove'
  | 'tram'
  | 'car'
  | 'horn'
  | 'piston'
  | 'hiss'
  | 'camelbell'
  | 'crackle'
  | 'splash'
  | 'wings';

export interface BedSpec {
  type: BedType;
  level: number;
  when?: 'day' | 'night';
  /** How strongly intensity scales the level (0–1). */
  iw?: number;
  /** Tuning or rate parameter for the bed (e.g. hum pitch, machine tempo). */
  p?: number;
}

export interface EventSpec {
  type: EventType;
  /** Events per minute at intensity 1 (at intensity 0: rate * (1 - iw)). */
  rate: number;
  iw?: number;
  /** Distance range in metres. */
  dist: [number, number];
  level: number;
  when?: 'day' | 'night';
  /** Periodic events: seconds between events (rate ignored). */
  every?: number;
  /** Stereo spread (0 = centre, 1 = anywhere). */
  spread?: number;
}

export interface KindSpec {
  /** Overall trim for the kind (calibrated so busy places sit above quiet ones). */
  gain?: number;
  space: SpaceOpts & { wet: number };
  beds: BedSpec[];
  events: EventSpec[];
  /** What the mix should tell the player: function and scale. */
  reads: string;
}

const B = (type: BedType, level: number, o: Partial<BedSpec> = {}): BedSpec => ({ type, level, ...o });
const E = (type: EventType, rate: number, dist: [number, number], level: number, o: Partial<EventSpec> = {}): EventSpec => ({ type, rate, dist, level, spread: 0.9, ...o });

export const KINDS: Record<SoundscapeKind, KindSpec> = {
  port: {
    gain: 0.63,
    reads: 'Open air by deep water: lapping and hull slaps close, rigging creaking, gulls wheeling far off, a working crowd along the quay.',
    space: { t60: 0.7, predelay: 0.03, damp: 4000, early: 3, earlySpan: 0.12, width: 0.9, wet: 0.12 },
    beds: [B('water', 0.5), B('wind', 0.16, { iw: 0.5 }), B('murmur', 0.16, { iw: 0.8, when: 'day' }), B('sea', 0.18)],
    events: [
      E('gull', 6, [25, 90], 0.35, { when: 'day', iw: 0.3 }),
      E('creak', 7, [6, 25], 0.4, { iw: 0.3 }),
      E('slap', 9, [3, 10], 0.4, { iw: 0.2 }),
      E('shipbell', 0.6, [60, 140], 0.3),
      E('call', 3, [15, 50], 0.25, { when: 'day', iw: 0.8 }),
      E('steps', 2, [8, 25], 0.25, { iw: 0.8, when: 'day' }),
    ],
  },
  market: {
    gain: 1.12,
    reads: 'A dense, close crowd between walls: overlapping voices, vendors calling, coins, carts, all bouncing off nearby buildings.',
    space: { t60: 0.9, predelay: 0.015, damp: 3600, early: 6, earlySpan: 0.05, width: 0.85, wet: 0.18 },
    beds: [B('murmur', 0.42, { iw: 0.7 }), B('wind', 0.06)],
    events: [
      E('call', 9, [6, 30], 0.32, { iw: 0.7, when: 'day' }),
      E('call', 2, [10, 30], 0.2, { when: 'night' }),
      E('coins', 7, [2, 8], 0.3, { iw: 0.7 }),
      E('cart', 2, [8, 30], 0.3, { iw: 0.6 }),
      E('steps', 6, [2, 10], 0.25, { iw: 0.7 }),
      E('bird', 2, [15, 40], 0.12, { when: 'day' }),
      E('dove', 1.5, [10, 25], 0.15, { when: 'day' }),
    ],
  },
  workshop: {
    gain: 1,
    reads: 'A small wooden room full of work: hammering at an anvil, a file rasping, a fire breathing; the walls are near.',
    space: { t60: 0.75, predelay: 0.006, damp: 3500, early: 8, earlySpan: 0.03, width: 0.7, wet: 0.24 },
    beds: [B('room', 0.25), B('fire', 0.22)],
    events: [
      E('hammer', 7, [2.5, 6], 0.55, { iw: 0.6 }),
      E('rasp', 4, [1.5, 4], 0.35, { iw: 0.5 }),
      E('crackle', 18, [2, 4], 0.18, { iw: 0.3 }),
      E('chair', 1, [2, 5], 0.2),
      E('steps', 1, [3, 6], 0.2),
    ],
  },
  library: {
    gain: 1.26,
    reads: 'A hushed, book-lined room: pages and a pen nearby, a chair, a clock across the room; soft surfaces damp the echo.',
    space: { t60: 1.1, predelay: 0.012, damp: 2400, early: 8, earlySpan: 0.04, width: 0.8, wet: 0.22 },
    beds: [B('room', 0.2)],
    events: [
      E('page', 5, [1.5, 6], 0.4, { iw: 0.6 }),
      E('pen', 3, [1.5, 4], 0.25, { iw: 0.5 }),
      E('chair', 1, [3, 10], 0.18),
      E('clock', 0, [9, 12], 0.22, { every: 1, spread: 0.2 }),
      E('steps', 1.2, [6, 15], 0.18),
      E('door', 0.3, [12, 20], 0.18),
    ],
  },
  factory: {
    gain: 0.84,
    reads: 'A huge brick hall of machines: overlapping rhythms near and far, steam hissing, a long hard echo.',
    space: { t60: 2.3, predelay: 0.028, damp: 3000, early: 10, earlySpan: 0.1, width: 0.9, wet: 0.34 },
    beds: [B('machinery', 0.4, { p: 2.2, iw: 0.5 }), B('machinery', 0.25, { p: 1.47, iw: 0.5 }), B('steam', 0.12, { iw: 0.5 }), B('room', 0.18)],
    events: [
      E('piston', 6, [6, 30], 0.4, { iw: 0.6 }),
      E('hiss', 4, [8, 30], 0.28, { iw: 0.5 }),
      E('hammer', 2, [12, 30], 0.3, { iw: 0.5 }),
      E('steps', 1, [5, 15], 0.2),
    ],
  },
  countryside: {
    gain: 1,
    reads: 'Open fields with nothing to echo from: wind in grass, birds at many distances by day, insects and an owl by night.',
    space: { t60: 0.35, predelay: 0.02, damp: 5000, early: 1, earlySpan: 0.1, width: 0.95, wet: 0.05 },
    beds: [B('wind', 0.28, { iw: 0.7 }), B('leaves', 0.16, { iw: 0.8 }), B('cicadas', 0.08, { when: 'day', iw: 0.6 })],
    events: [
      E('bird', 14, [8, 70], 0.3, { when: 'day', iw: 0.4 }),
      E('cricket', 30, [3, 25], 0.22, { when: 'night', iw: 0.3 }),
      E('owl', 1.2, [30, 90], 0.3, { when: 'night' }),
      E('wings', 1, [5, 20], 0.2, { when: 'day' }),
    ],
  },
  temple: {
    gain: 1.12,
    reads: 'A vast stone interior: almost nothing sounds, and every small sound — a step, a distant bell, water — hangs in the air.',
    space: { t60: 3.4, predelay: 0.035, damp: 4500, early: 8, earlySpan: 0.12, width: 0.9, wet: 0.48 },
    beds: [B('room', 0.12), B('fountain', 0.1)],
    events: [
      E('steps', 2, [10, 30], 0.22),
      E('chime', 0.8, [20, 40], 0.18),
      E('splash', 3, [8, 15], 0.12),
      E('door', 0.4, [25, 40], 0.15),
      E('dove', 0.8, [15, 30], 0.12, { when: 'day' }),
    ],
  },
  courtyard: {
    gain: 0.8,
    reads: 'An open-roofed court of stone: a fountain at its centre, doves and swifts above, voices in the rooms around.',
    space: { t60: 1.8, predelay: 0.025, damp: 4500, early: 8, earlySpan: 0.08, width: 0.9, wet: 0.3 },
    beds: [B('fountain', 0.3), B('wind', 0.06), B('murmur', 0.06, { iw: 0.8, when: 'day' })],
    events: [E('dove', 3, [6, 20], 0.18, { when: 'day' }), E('bird', 5, [10, 30], 0.18, { when: 'day' }), E('cricket', 12, [4, 15], 0.15, { when: 'night' }), E('steps', 1.5, [6, 15], 0.18), E('splash', 6, [3, 8], 0.12), E('chime', 0.4, [20, 40], 0.12)],
  },
  'desert-night': {
    gain: 0.71,
    reads: 'An empty plain at night: a low wind, sand hissing, sparse insects, a campfire close by and caravan bells very far off. Space without walls.',
    space: { t60: 0.4, predelay: 0.02, damp: 4000, early: 0, earlySpan: 0.1, width: 0.95, wet: 0.04 },
    beds: [B('wind', 0.22, { iw: 0.7 }), B('sand', 0.08, { iw: 0.8 }), B('fire', 0.12)],
    events: [E('cricket', 8, [5, 40], 0.16), E('camelbell', 1.5, [60, 160], 0.22), E('crackle', 12, [2, 4], 0.14), E('owl', 0.4, [60, 120], 0.15)],
  },
  cave: {
    gain: 0.71,
    reads: 'Enclosed rock: drips at fixed points ringing in a dense, fluttering echo, a deep room tone, the sea muffled beyond.',
    space: { t60: 2.4, predelay: 0.008, damp: 2200, early: 14, earlySpan: 0.05, width: 0.8, flutter: 0.031, wet: 0.5 },
    beds: [B('room', 0.3, { p: 1 }), B('sea', 0.12)],
    events: [E('drip', 16, [2, 18], 0.3, { iw: 0.4 }), E('pebble', 1, [5, 15], 0.18), E('wings', 0.3, [10, 25], 0.12)],
  },
  'city-street': {
    gain: 1.19,
    reads: 'A twentieth-century street canyon: a constant traffic hum, cars passing, trams grinding and ringing in the distance, footsteps on pavement.',
    space: { t60: 1.0, predelay: 0.02, damp: 3500, early: 5, earlySpan: 0.09, width: 0.9, wet: 0.2 },
    beds: [B('traffic', 0.4, { iw: 0.7 }), B('murmur', 0.1, { iw: 0.7, when: 'day' }), B('wind', 0.08)],
    events: [
      E('car', 6, [6, 40], 0.35, { iw: 0.7 }),
      E('tram', 1.2, [30, 90], 0.3, { iw: 0.4 }),
      E('horn', 0.8, [30, 90], 0.15, { iw: 0.7, when: 'day' }),
      E('steps', 6, [3, 12], 0.25, { iw: 0.7 }),
      E('dove', 0.8, [8, 20], 0.12, { when: 'day' }),
    ],
  },
  'archive-hall': {
    gain: 1.41,
    reads: 'An enormous reading hall: a faint hum tuned to the score, readers far away, footsteps and doors returning from distant walls, a great slow clock.',
    space: { t60: 4.6, predelay: 0.045, damp: 3400, early: 10, earlySpan: 0.16, width: 0.95, wet: 0.56 },
    beds: [B('room', 0.14), B('hum', 0.05, { p: 38 }), B('murmur', 0.05, { iw: 0.6 })],
    events: [E('steps', 2.5, [15, 45], 0.22), E('page', 3, [6, 25], 0.2), E('door', 0.6, [30, 60], 0.18), E('clock', 0, [25, 35], 0.18, { every: 2, spread: 0.3 }), E('chair', 0.6, [10, 30], 0.12)],
  },
};

/* ------------------------------ calibration ------------------------------ */

/**
 * Measured offline (see docs/CHRONICLE-AUDIO.md): each bed type at level 1
 * renders at about -20 dBFS RMS and each event at 5 m reaches about -16 dBFS
 * peak, so the `level` numbers in KINDS are a mix in their own right.
 */
export const BED_TRIM: Record<BedType, number> = { wind: 3.9, leaves: 0.94, water: 1.36, sea: 1.48, murmur: 5.2, room: 1, hum: 0.45, fountain: 0.87, traffic: 1.19, machinery: 5.6, steam: 1.97, cicadas: 5.7, sand: 0.86, fire: 1.43 };
export const EVENT_TRIM: Record<EventType, number> = {
  gull: 2.8,
  creak: 4.2,
  slap: 0.87,
  shipbell: 5.5,
  call: 3.2,
  coins: 8,
  cart: 1.4,
  hammer: 3.3,
  rasp: 1.8,
  page: 4.7,
  pen: 6,
  chair: 7,
  clock: 6,
  chime: 8,
  steps: 2.7,
  door: 1.2,
  drip: 1.2,
  pebble: 7,
  bird: 2.1,
  cricket: 2.4,
  owl: 1.8,
  dove: 2.5,
  tram: 2.4,
  car: 1,
  horn: 1.2,
  piston: 1.7,
  hiss: 1.4,
  camelbell: 7,
  crackle: 1.5,
  splash: 3.6,
  wings: 8,
};

/* ------------------------------ pure helpers ------------------------------ */

/** Gain, low-pass and reverb send for a source `d` metres away. */
export function distanceModel(d: number, wet: number) {
  const dd = Math.max(0.5, d);
  return {
    gain: 1 / (1 + dd / 6),
    lp: Math.max(900, 18000 * Math.exp(-dd / 45)),
    wet: Math.min(0.95, wet * (0.5 + dd / 25)),
  };
}

/** Gain and pan of a point emitter for a listener (units are map units, `scale` units per metre). */
export function emitterMix(lx: number, ly: number, ex: number, ey: number, scale = 1) {
  const dx = (ex - lx) / scale;
  const dy = (ey - ly) / scale;
  const d = Math.hypot(dx, dy);
  return { gain: Math.min(1, 3 / (3 + Math.max(0, d - 1))), pan: Math.max(-0.85, Math.min(0.85, dx / 10)), dist: d };
}

export function bedActive(b: BedSpec, night: boolean) {
  return !b.when || (b.when === 'night') === night;
}

export function bedLevel(b: BedSpec, intensity: number) {
  const w = b.iw ?? 0;
  return b.level * (1 - w + w * intensity) * (BED_TRIM[b.type] ?? 1);
}

export interface PlannedEvent {
  t: number;
  type: EventType;
  dist: number;
  pan: number;
  level: number;
  spec: number;
}

/** Rate per minute for an event at this intensity (0 when out of its time of day). */
export function eventRate(e: EventSpec, intensity: number, night: boolean) {
  if (e.when && (e.when === 'night') !== night) return 0;
  if (e.every) return 60 / e.every;
  const w = e.iw ?? 0;
  return e.rate * (1 - w + w * intensity);
}

/**
 * Schedule events in [from, to): Poisson arrivals at each spec's rate, or a
 * steady period for clocks. `next` carries each stream's next time between
 * calls so scheduling can be done in small slices.
 */
export function planEvents(spec: KindSpec, opts: { intensity: number; night: boolean }, from: number, to: number, next: number[], R: Rng): PlannedEvent[] {
  const out: PlannedEvent[] = [];
  spec.events.forEach((e, i) => {
    const rate = eventRate(e, opts.intensity, opts.night);
    if (rate <= 0) {
      next[i] = to;
      return;
    }
    if (next[i] === undefined || next[i] < from - 5) next[i] = from + (e.every ? R.next() * e.every : (-Math.log(1 - R.next() * 0.999) * 60) / rate);
    while (next[i] < to) {
      const t = next[i];
      const dist = e.dist[0] + (e.dist[1] - e.dist[0]) * R.next();
      out.push({ t, type: e.type, dist, pan: (R.next() * 2 - 1) * (e.spread ?? 0.9), level: e.level * (0.75 + 0.5 * R.next()), spec: i });
      next[i] = t + (e.every ? e.every * (0.98 + 0.04 * R.next()) : (-Math.log(1 - R.next() * 0.999) * 60) / rate);
    }
  });
  return out.sort((a, b) => a.t - b.t);
}

/* --------------------------------- engine --------------------------------- */

export type EmitterType = 'fountain' | 'forge' | 'machine' | 'water' | 'crowd' | 'drip' | 'fire' | 'clock';

export interface Emitter {
  id: string;
  type: EmitterType;
  x: number;
  y: number;
  gain?: number;
}

interface BedRT {
  spec: BedSpec;
  gain: GainNode;
  nodes: AudioNode[];
  sources: AudioScheduledSourceNode[];
  /** Next time to vary this bed. */
  nextVary: number;
  /** Extra params (filters to modulate). */
  filter?: BiquadFilterNode;
  base: number;
}

interface SceneRT {
  kind: SoundscapeKind;
  spec: KindSpec;
  opts: { intensity: number; night: boolean };
  out: GainNode;
  dry: GainNode;
  wet: GainNode;
  verb: ConvolverNode;
  beds: BedRT[];
  next: number[];
  planned: number;
  R: Rng;
}

interface EmitterRT {
  e: Emitter;
  gain: GainNode;
  pan: StereoPannerNode;
  bed: BedRT | null;
  nextEvent: number;
}

const EMITTER_BED: Partial<Record<EmitterType, BedType>> = { fountain: 'fountain', water: 'water', crowd: 'murmur', fire: 'fire', machine: 'machinery', forge: 'fire' };
const EMITTER_EVENT: Partial<Record<EmitterType, { type: EventType; rate: number; level: number }>> = {
  forge: { type: 'hammer', rate: 10, level: 0.55 },
  machine: { type: 'piston', rate: 20, level: 0.4 },
  drip: { type: 'drip', rate: 24, level: 0.35 },
  clock: { type: 'clock', rate: 60, level: 0.3 },
  fountain: { type: 'splash', rate: 10, level: 0.15 },
  fire: { type: 'crackle', rate: 30, level: 0.2 },
};

export class Soundscape {
  readonly host: Audio;
  /** Map units per metre for emitters (default 1). */
  scale = 1;
  maxEvents = 14;
  private ctx: BaseAudioContext | null = null;
  private scene: SceneRT | null = null;
  private old: { scene: SceneRT; until: number }[] = [];
  private emitters = new Map<string, EmitterRT>();
  private listener = { x: 0, y: 0 };
  private timer: number | null = null;
  private activeEvents = 0;
  private mods = new Map<string, AudioBuffer>();
  private seed: number;
  private live = true;
  private spaces = new Map<string, AudioBuffer>();
  private counter = 0;

  constructor(host: Audio, seed = 5) {
    this.host = host;
    this.seed = seed;
  }

  get kind(): SoundscapeKind | null {
    return this.scene?.kind ?? null;
  }

  stats() {
    const nodes = (s: SceneRT) => 4 + s.beds.reduce((a, b) => a + b.nodes.length, 0);
    return { kind: this.kind, scenes: (this.scene ? 1 : 0) + this.old.length, events: this.activeEvents, emitters: this.emitters.size, persistentNodes: (this.scene ? nodes(this.scene) : 0) + this.old.reduce((a, o) => a + nodes(o.scene), 0) + this.emitters.size * 2 };
  }

  private bind(): BaseAudioContext | null {
    const ctx = this.host.ctx;
    if (!ctx) return null;
    if (this.ctx !== ctx) {
      this.ctx = ctx;
      this.scene = null;
      this.old = [];
      this.emitters.clear();
      this.mods.clear();
      this.spaces.clear();
      this.live = !this.host.offline;
    }
    return ctx;
  }

  /** Crossfade to a soundscape (null for silence). Changing only options updates in place. */
  set(kind: SoundscapeKind | null, opts: SoundscapeOptions = {}) {
    this.host.ensure();
    const ctx = this.bind();
    if (!ctx) return;
    const now = ctx.currentTime;
    const fade = opts.fade ?? 2.5;
    const o = { intensity: Math.max(0, Math.min(1, opts.intensity ?? this.scene?.opts.intensity ?? 0.5)), night: opts.night ?? this.scene?.opts.night ?? false };
    if (kind && this.scene && this.scene.kind === kind) {
      this.update(o);
      return;
    }
    if (this.scene) this.retire(this.scene, now, fade);
    this.scene = kind ? this.build(kind, o, now, fade) : null;
    this.afterBuild();
    this.startTimer();
    this.pump();
  }

  /** Change intensity or day/night without changing the place. */
  update(opts: { intensity?: number; night?: boolean }) {
    const s = this.scene;
    const ctx = this.ctx;
    if (!s || !ctx) return;
    const night = opts.night ?? s.opts.night;
    const intensity = Math.max(0, Math.min(1, opts.intensity ?? s.opts.intensity));
    if (night !== s.opts.night) {
      // day/night changes which beds exist: rebuild with a crossfade
      const kind = s.kind;
      this.retire(s, ctx.currentTime, 3);
      this.scene = this.build(kind, { intensity, night }, ctx.currentTime, 3);
      return;
    }
    s.opts.intensity = intensity;
    for (const b of s.beds) b.gain.gain.setTargetAtTime(bedLevel(b.spec, intensity), ctx.currentTime, 0.8);
  }

  stop(fade = 2) {
    if (!this.ctx) return;
    if (this.scene) this.retire(this.scene, this.ctx.currentTime, fade);
    this.scene = null;
    const keep = this.wanted;
    this.place([]);
    this.wanted = keep;
  }

  private wanted: Emitter[] = [];

  /** Point emitters with positions in map units (see `scale`). Kept across scene changes. */
  place(list: Emitter[]) {
    this.wanted = list.slice();
    this.syncEmitters();
  }

  private syncEmitters() {
    const ctx = this.bind();
    if (!ctx) return;
    const list = this.wanted;
    const keep = new Set(list.map((e) => e.id));
    for (const [id, em] of this.emitters) {
      if (keep.has(id)) continue;
      em.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      const t = ctx.currentTime + 2;
      this.later(t, () => this.dropEmitter(id, em));
      this.emitters.delete(id);
    }
    for (const e of list) {
      const ex = this.emitters.get(e.id);
      if (ex) {
        ex.e = e;
        continue;
      }
      if (!this.scene) continue;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const pan = ctx.createStereoPanner();
      gain.connect(pan);
      pan.connect(this.scene.dry);
      const ws = ctx.createGain();
      ws.gain.value = this.scene.spec.space.wet * 0.8;
      pan.connect(ws).connect(this.scene.wet);
      const bt = EMITTER_BED[e.type];
      const bspec: BedSpec = { type: bt, level: 0.5 * (e.gain ?? 1), p: bt === 'machinery' ? 2 : undefined };
      const bed = bt ? this.makeBed(bspec, this.scene, gain) : null;
      if (bed) bed.gain.gain.value = bedLevel(bspec, 1);
      this.emitters.set(e.id, { e, gain, pan, bed, nextEvent: ctx.currentTime + 0.5 });
    }
    this.listen(this.listener.x, this.listener.y);
  }

  /** Move the listener (the player). Cheap: call it every frame or on each step. */
  listen(x: number, y: number) {
    this.listener = { x, y };
    const ctx = this.ctx;
    if (!ctx) return;
    for (const em of this.emitters.values()) {
      const m = emitterMix(x, y, em.e.x, em.e.y, this.scale);
      em.gain.gain.setTargetAtTime(m.gain * (em.e.gain ?? 1), ctx.currentTime, 0.12);
      em.pan.pan.setTargetAtTime(m.pan, ctx.currentTime, 0.12);
    }
  }

  private pendingLater: { t: number; f: () => void }[] = [];
  private later(t: number, f: () => void) {
    this.pendingLater.push({ t, f });
  }

  private dropEmitter(id: string, em: EmitterRT) {
    em.bed?.sources.forEach((s) => {
      try {
        s.stop();
      } catch {
        /* already stopped */
      }
    });
    em.bed?.nodes.forEach((n) => n.disconnect());
    em.gain.disconnect();
    em.pan.disconnect();
    void id;
  }

  private spaceBuffer(kind: SoundscapeKind): AudioBuffer {
    let b = this.spaces.get(kind);
    if (!b) {
      const sp = KINDS[kind].space;
      b = this.host.impulseBuffer(sp, hash(kind));
      this.spaces.set(kind, b);
    }
    return b;
  }

  private build(kind: SoundscapeKind, opts: { intensity: number; night: boolean }, now: number, fade: number): SceneRT {
    const ctx = this.ctx!;
    const spec = KINDS[kind];
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, now);
    out.gain.linearRampToValueAtTime(spec.gain ?? 1, now + fade);
    out.connect(this.host.ambBus);
    const dry = ctx.createGain();
    dry.connect(out);
    const wet = ctx.createGain();
    const verb = ctx.createConvolver();
    verb.normalize = false;
    verb.buffer = this.spaceBuffer(kind);
    const vo = ctx.createGain();
    vo.gain.value = 0.9;
    wet.connect(verb).connect(vo).connect(out);
    const s: SceneRT = { kind, spec, opts: { ...opts }, out, dry, wet, verb, beds: [], next: [], planned: now, R: rng(hash(`${this.seed}:${kind}:${++this.counter}`)) };
    for (const b of spec.beds) {
      if (!bedActive(b, opts.night)) continue;
      const rt = this.makeBed(b, s, dry);
      if (rt) {
        rt.gain.gain.value = bedLevel(b, opts.intensity);
        s.beds.push(rt);
      }
    }
    // re-home emitters into the new scene
    for (const em of this.emitters.values()) {
      em.pan.disconnect();
      em.pan.connect(dry);
      const ws = ctx.createGain();
      ws.gain.value = spec.space.wet * 0.8;
      em.pan.connect(ws).connect(wet);
    }
    return s;
  }

  private afterBuild() {
    this.syncEmitters();
  }

  private retire(s: SceneRT, now: number, fade: number) {
    s.out.gain.cancelScheduledValues(now);
    s.out.gain.setValueAtTime(s.out.gain.value, now);
    s.out.gain.linearRampToValueAtTime(0, now + fade);
    this.old.push({ scene: s, until: now + fade + s.spec.space.t60 + 0.5 });
  }

  private dispose(s: SceneRT) {
    for (const b of s.beds) {
      for (const src of b.sources) {
        try {
          src.stop();
        } catch {
          /* already stopped */
        }
      }
      for (const n of b.nodes) n.disconnect();
    }
    s.dry.disconnect();
    s.wet.disconnect();
    s.verb.disconnect();
    s.out.disconnect();
    s.beds = [];
  }

  /** A looping modulation buffer (syllables, gusts, bubbles, machine chug). */
  private mod(key: string, rate: number, pauses: number, seconds = 8, shape?: 'pulse'): AudioBuffer {
    let b = this.mods.get(key);
    if (!b) {
      const ctx = this.ctx!;
      const sr = 8000;
      const R = rng(hash(key));
      let d: Float32Array;
      if (shape === 'pulse') {
        d = new Float32Array(sr * seconds);
        const period = sr / rate;
        for (let i = 0; i < d.length; i++) {
          const ph = (i % period) / period;
          const cycle = Math.floor(i / period);
          const accent = cycle % 4 === 0 ? 1 : 0.6 + 0.15 * ((cycle * 7) % 3);
          d[i] = accent * Math.exp(-ph * 9) + 0.08;
        }
      } else d = smoothRandom(seconds, sr, rate, R, pauses);
      b = ctx.createBuffer(1, d.length, sr);
      b.copyToChannel(d as Float32Array<ArrayBuffer>, 0);
      this.mods.set(key, b);
    }
    return b;
  }

  private loop(color: 'white' | 'pink' | 'brown', R: Rng): AudioBufferSourceNode {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = this.host.noise(color);
    s.loop = true;
    s.playbackRate.value = 0.97 + 0.06 * R.next();
    return s;
  }

  private makeBed(b: BedSpec, s: SceneRT, dest: AudioNode): BedRT | null {
    const ctx = this.ctx!;
    const R = s.R;
    const gain = ctx.createGain();
    gain.connect(dest);
    const nodes: AudioNode[] = [gain];
    const sources: AudioScheduledSourceNode[] = [];
    const t = ctx.currentTime;
    const filt = (type: BiquadFilterType, f: number, q: number) => {
      const fl = ctx.createBiquadFilter();
      fl.type = type;
      fl.frequency.value = f;
      fl.Q.value = q;
      nodes.push(fl);
      return fl;
    };
    const src = (color: 'white' | 'pink' | 'brown') => {
      const x = this.loop(color, R);
      sources.push(x);
      nodes.push(x);
      x.start(t, R.next() * 3.5);
      return x;
    };
    const modulated = (input: AudioNode, key: string, rate: number, pauses: number, out: AudioNode, depth = 1, shape?: 'pulse') => {
      const g = ctx.createGain();
      g.gain.value = 1 - depth;
      const m = ctx.createBufferSource();
      m.buffer = this.mod(key, rate, pauses, 8, shape);
      m.loop = true;
      const mg = ctx.createGain();
      mg.gain.value = depth;
      m.connect(mg).connect(g.gain);
      m.start(t, R.next() * 7);
      input.connect(g).connect(out);
      nodes.push(g, m, mg);
      sources.push(m);
      return g;
    };
    let filter: BiquadFilterNode | undefined;
    let base = 0;
    switch (b.type) {
      case 'wind': {
        const f = filt('bandpass', 500, 0.6);
        src('pink').connect(f);
        modulated(f, 'gust', 0.25, 0.05, gain, 0.7);
        filter = f;
        base = 500;
        break;
      }
      case 'leaves': {
        const f = filt('highpass', 2800, 0.5);
        src('white').connect(f);
        modulated(f, 'gust', 0.25, 0.05, gain, 0.85);
        break;
      }
      case 'sand': {
        const f = filt('highpass', 3500, 0.7);
        src('white').connect(f);
        modulated(f, 'gust2', 0.4, 0.1, gain, 0.8);
        break;
      }
      case 'water': {
        const f = filt('lowpass', 650, 0.7);
        src('brown').connect(f);
        modulated(f, 'lap', 0.55, 0.15, gain, 0.75);
        const f2 = filt('bandpass', 1400, 1.5);
        src('white').connect(f2);
        modulated(f2, 'lap2', 1.6, 0.4, gain, 1);
        break;
      }
      case 'sea': {
        const f = filt('lowpass', 380, 0.6);
        src('brown').connect(f);
        modulated(f, 'surf', 0.12, 0, gain, 0.6);
        break;
      }
      case 'murmur': {
        // babble: pink noise through vowel-like formant bands, each opened and closed at a syllable rate
        const n = src('pink');
        const lp = filt('lowpass', 3200, 0.5);
        lp.connect(gain);
        [
          [520, 2.2, 'syl1', 4.2],
          [1150, 2.5, 'syl2', 4.9],
          [2400, 3, 'syl3', 5.6],
        ].forEach(([f, q, key, rate]) => {
          const bp = filt('bandpass', f as number, q as number);
          n.connect(bp);
          modulated(bp, key as string, rate as number, 0.3, lp, 1);
        });
        break;
      }
      case 'room': {
        // air and distant building noise; caves add a low resonance
        const hp = filt('highpass', 45, 0.7);
        const f = filt('lowpass', b.p ? 600 : 1100, 0.5);
        src('pink').connect(hp).connect(f);
        if (b.p) {
          const pk = filt('peaking', 110, 3);
          pk.gain.value = 6;
          f.connect(pk).connect(gain);
        } else f.connect(gain);
        break;
      }
      case 'hum': {
        const f0 = 440 * Math.pow(2, ((b.p ?? 38) - 69) / 12);
        for (const [ratio, lvl, det] of [
          [1, 0.6, -3],
          [1.5, 0.3, 4],
          [2, 0.2, 1],
        ]) {
          const o = ctx.createOscillator();
          o.frequency.value = f0 * ratio;
          o.detune.value = det;
          const g = ctx.createGain();
          g.gain.value = lvl;
          o.connect(g).connect(gain);
          o.start(t);
          nodes.push(o, g);
          sources.push(o);
        }
        break;
      }
      case 'fountain': {
        const f = filt('bandpass', 2300, 0.6);
        src('white').connect(f);
        modulated(f, 'bubble', 13, 0.1, gain, 0.6);
        const lp = filt('lowpass', 520, 0.8);
        src('brown').connect(lp);
        modulated(lp, 'bubble2', 7, 0.1, gain, 0.5);
        break;
      }
      case 'traffic': {
        const f = filt('lowpass', 240, 0.7);
        src('brown').connect(f);
        modulated(f, 'traffic', 0.18, 0, gain, 0.45);
        const e = filt('bandpass', 95, 2);
        src('pink').connect(e).connect(gain);
        break;
      }
      case 'machinery': {
        const f = filt('bandpass', 170, 1.4);
        src('brown').connect(f);
        modulated(f, `chug${b.p ?? 2}`, b.p ?? 2, 0, gain, 0.9, 'pulse');
        const clank = filt('bandpass', 1900, 3);
        src('white').connect(clank);
        modulated(clank, `chug${b.p ?? 2}`, b.p ?? 2, 0, gain, 1, 'pulse');
        break;
      }
      case 'steam': {
        const f = filt('highpass', 3800, 0.7);
        src('white').connect(f);
        modulated(f, 'steam', 0.3, 0.3, gain, 0.8);
        break;
      }
      case 'cicadas': {
        const f = filt('bandpass', 5200, 5);
        src('white').connect(f);
        const am = modulated(f, 'cicada-am', 55, 0, gain, 0.9, 'pulse');
        void am;
        filter = f;
        base = 5200;
        break;
      }
      case 'fire': {
        const f = filt('lowpass', 320, 0.7);
        src('brown').connect(f);
        modulated(f, 'flame', 2.5, 0.05, gain, 0.6);
        break;
      }
    }
    return { spec: b, gain, nodes, sources, nextVary: t + 2, filter, base };
  }

  private startTimer() {
    if (this.timer !== null || !this.live || typeof window === 'undefined') return;
    this.timer = window.setInterval(() => this.pump(), 100);
  }

  /** Schedule events up to `until` (default: now + 0.5 s) and clean up retired scenes. */
  pump(until?: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const horizon = until ?? now + (typeof document !== 'undefined' && document.visibilityState === 'hidden' ? 2 : 0.5);
    const s = this.scene;
    if (s) {
      const from = Math.max(s.planned, now);
      if (horizon > from) {
        const evs = planEvents(s.spec, s.opts, from, horizon, s.next, s.R);
        s.planned = horizon;
        if (!this.host.muted || !this.live) for (const e of evs) this.fire(s, e, s.dry, s.wet);
        // slow variation of filtered beds (wind colour, cicada pitch)
        for (const b of s.beds) {
          if (!b.filter || b.nextVary > horizon) continue;
          b.filter.frequency.setTargetAtTime(b.base * (0.7 + 0.6 * s.R.next()), b.nextVary, 1.5);
          b.nextVary += 2 + 3 * s.R.next();
        }
      }
      // emitter streams
      for (const em of this.emitters.values()) {
        const ev = EMITTER_EVENT[em.e.type];
        if (!ev) continue;
        while (em.nextEvent < horizon) {
          const t = Math.max(em.nextEvent, now);
          if (!this.host.muted || !this.live) this.fire(s, { t, type: ev.type, dist: 2, pan: 0, level: ev.level * (0.8 + 0.4 * s.R.next()), spec: -1 }, em.gain, null);
          em.nextEvent = t + (ev.type === 'clock' ? 1 : (-Math.log(1 - s.R.next() * 0.999) * 60) / ev.rate);
        }
      }
    }
    if (this.old.length) {
      this.old = this.old.filter((o) => {
        if (o.until <= now || !this.live) {
          if (this.live) this.dispose(o.scene);
          return false;
        }
        return true;
      });
    }
    if (this.pendingLater.length) {
      const due = this.pendingLater.filter((p) => p.t <= now || !this.live);
      this.pendingLater = this.pendingLater.filter((p) => p.t > now && this.live);
      due.forEach((p) => p.f());
    }
    if (!this.scene && !this.old.length && !this.pendingLater.length && this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /* --------------------------------- events --------------------------------- */

  private fire(s: SceneRT, e: PlannedEvent, dry: AudioNode, wet: AudioNode | null) {
    if (this.activeEvents >= this.maxEvents) return;
    const ctx = this.ctx!;
    const dm = distanceModel(e.dist, s.spec.space.wet);
    const t = Math.max(e.t, ctx.currentTime);
    const env = ctx.createGain();
    env.gain.value = e.level * dm.gain * (EVENT_TRIM[e.type] ?? 1);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = dm.lp;
    const pan = ctx.createStereoPanner();
    pan.pan.value = e.pan;
    env.connect(lp).connect(pan);
    pan.connect(dry);
    let ws: GainNode | null = null;
    if (wet) {
      ws = ctx.createGain();
      ws.gain.value = dm.wet;
      pan.connect(ws).connect(wet);
    }
    const end = this.voice(e.type, t, env, s.R);
    this.activeEvents++;
    const done = () => {
      this.activeEvents = Math.max(0, this.activeEvents - 1);
    };
    // the last source of the event reports its end
    if (end.src) end.src.onended = done;
    else done();
  }

  /** Synthesise one event into `out`; returns the source whose end marks the event's end. */
  private voice(type: EventType, t: number, out: AudioNode, R: Rng): { src: AudioScheduledSourceNode | null } {
    const ctx = this.ctx!;
    const osc = (wave: OscillatorType, f: number, start: number, stop: number, dest: AudioNode) => {
      const o = ctx.createOscillator();
      o.type = wave;
      o.frequency.value = f;
      o.connect(dest);
      o.start(start);
      o.stop(stop);
      return o;
    };
    const gainEnv = (dest: AudioNode, pts: [number, number][], start: number) => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, start);
      for (const [dt, v] of pts) g.gain.linearRampToValueAtTime(v, start + dt);
      g.connect(dest);
      return g;
    };
    const burst = (color: 'white' | 'pink' | 'brown', ftype: BiquadFilterType, f: number, q: number, start: number, len: number, peak: number, attack = 0.005, dest: AudioNode = out) => {
      const sN = ctx.createBufferSource();
      sN.buffer = this.host.noise(color);
      const fl = ctx.createBiquadFilter();
      fl.type = ftype;
      fl.frequency.value = f;
      fl.Q.value = q;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(peak, start + attack);
      g.gain.setTargetAtTime(0, start + attack, Math.max(0.005, (len - attack) / 4));
      sN.connect(fl).connect(g).connect(dest);
      sN.start(start, R.next() * 3, len + 0.05);
      return { src: sN, fl, g };
    };
    const marker = (stop: number) => {
      const c = ctx.createConstantSource();
      c.offset.value = 0;
      c.connect(out);
      c.start(t);
      c.stop(stop);
      return c;
    };
    const ui = this.host.ui;
    const strike = (voice: Parameters<NonNullable<Audio['ui']>['play']>[0]['voice'], midi: number, at: number, vel: number, dur = 0.3, piece?: Parameters<NonNullable<Audio['ui']>['play']>[0]['piece']) => {
      ui?.play({ t: at, dur, voice, midi, vel, piece }, out);
    };
    let last: AudioScheduledSourceNode | null = null;
    switch (type) {
      case 'gull': {
        // "kee-ow": a fast rise then a falling cry, two or three times
        const n = 1 + Math.floor(R.next() * 3);
        for (let k = 0; k < n; k++) {
          const at = t + k * (0.32 + 0.1 * R.next());
          const f0 = 1100 + 500 * R.next();
          const g = gainEnv(out, [[0.03, 0.5], [0.12, 0.35], [0.3, 0]], at);
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.value = f0 * 1.8;
          bp.Q.value = 2;
          bp.connect(g);
          const o = osc('sawtooth', f0, at, at + 0.32, bp);
          o.frequency.setValueAtTime(f0 * 0.8, at);
          o.frequency.linearRampToValueAtTime(f0 * 1.5, at + 0.05);
          o.frequency.exponentialRampToValueAtTime(f0 * 0.9, at + 0.3);
          last = o;
        }
        break;
      }
      case 'creak': {
        // stick-slip: a low sawtooth stepping in pitch through a resonant band
        const len = 0.4 + 0.7 * R.next();
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 700 + 800 * R.next();
        bp.Q.value = 5;
        const g = gainEnv(out, [[0.05, 0.6], [len * 0.8, 0.4], [len, 0]], t);
        bp.connect(g);
        const o = osc('sawtooth', 40 + 50 * R.next(), t, t + len + 0.05, bp);
        for (let i = 0; i < 8; i++) o.frequency.setValueAtTime(35 + 70 * R.next(), t + (i * len) / 8);
        last = o;
        break;
      }
      case 'slap':
        last = burst('brown', 'lowpass', 500, 0.8, t, 0.25, 0.8, 0.01).src;
        osc('sine', 70 + 30 * R.next(), t, t + 0.2, gainEnv(out, [[0.005, 0.4], [0.18, 0]], t));
        break;
      case 'shipbell':
        strike('bell', 81, t, 0.5, 1.5);
        strike('bell', 81, t + 0.45, 0.4, 1.5);
        last = marker(t + 3);
        break;
      case 'call': {
        // a vendor's call, unintelligible: a voiced glide through two vowel formants
        const len = 0.6 + 0.6 * R.next();
        const f0 = 170 + 140 * R.next();
        const g = gainEnv(out, [[0.06, 0.5], [len * 0.7, 0.45], [len, 0]], t);
        const f1 = ctx.createBiquadFilter();
        f1.type = 'bandpass';
        f1.Q.value = 6;
        f1.frequency.setValueAtTime(700, t);
        f1.frequency.linearRampToValueAtTime(450, t + len);
        const f2 = ctx.createBiquadFilter();
        f2.type = 'bandpass';
        f2.Q.value = 8;
        f2.frequency.setValueAtTime(1200, t);
        f2.frequency.linearRampToValueAtTime(850, t + len);
        f1.connect(g);
        f2.connect(g);
        const o = osc('sawtooth', f0, t, t + len + 0.05, f1);
        o.connect(f2);
        o.frequency.setValueAtTime(f0, t);
        o.frequency.linearRampToValueAtTime(f0 * 1.25, t + len * 0.3);
        o.frequency.linearRampToValueAtTime(f0 * 0.8, t + len);
        last = o;
        break;
      }
      case 'coins':
        for (let k = 0; k < 2 + Math.floor(R.next() * 3); k++) strike('glock', 100 + Math.floor(R.next() * 8), t + k * (0.04 + 0.06 * R.next()), 0.12, 0.1);
        last = marker(t + 0.6);
        break;
      case 'cart': {
        const len = 2 + R.next() * 2;
        const b = burst('brown', 'lowpass', 220, 0.7, t, len, 0.7, len * 0.4);
        b.g.gain.cancelScheduledValues(t);
        b.g.gain.setValueAtTime(0, t);
        b.g.gain.linearRampToValueAtTime(0.7, t + len * 0.5);
        b.g.gain.linearRampToValueAtTime(0, t + len);
        for (let k = 0; k < 4; k++) burst('white', 'bandpass', 900 + 600 * R.next(), 6, t + (k + R.next()) * (len / 4), 0.15, 0.15, 0.02);
        last = b.src;
        break;
      }
      case 'hammer': {
        const n = 2 + Math.floor(R.next() * 5);
        const base = 79 + Math.floor(R.next() * 6);
        for (let k = 0; k < n; k++) strike('perc', 0, t + k * (0.38 + 0.08 * R.next()), 0.6 + 0.4 * R.next(), 0.3, 'anvil');
        void base;
        last = marker(t + n * 0.45 + 1);
        break;
      }
      case 'rasp': {
        const strokes = 3 + Math.floor(R.next() * 4);
        for (let k = 0; k < strokes; k++) {
          const at = t + k * 0.62;
          last = burst('white', 'bandpass', 3000 + 800 * R.next(), 1.5, at, 0.35, k % 2 ? 0.25 : 0.45, 0.15).src;
        }
        break;
      }
      case 'page': {
        const b = burst('pink', 'bandpass', 1200, 1.2, t, 0.28, 0.45, 0.06);
        b.fl.frequency.setValueAtTime(900, t);
        b.fl.frequency.exponentialRampToValueAtTime(3800, t + 0.2);
        burst('white', 'highpass', 4000, 0.7, t + 0.12, 0.08, 0.12, 0.01);
        last = b.src;
        break;
      }
      case 'pen':
        for (let k = 0; k < 6; k++) last = burst('white', 'bandpass', 4000 + 2000 * R.next(), 3, t + k * (0.07 + 0.05 * R.next()), 0.06, 0.15, 0.01).src;
        break;
      case 'chair': {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 500 + 400 * R.next();
        bp.Q.value = 6;
        const g = gainEnv(out, [[0.03, 0.4], [0.25, 0.3], [0.35, 0]], t);
        bp.connect(g);
        last = osc('sawtooth', 70 + 40 * R.next(), t, t + 0.4, bp);
        break;
      }
      case 'clock':
        strike('perc', 0, t, 0.5, 0.1, Math.round(t) % 2 ? 'tock' : 'tick');
        last = marker(t + 0.2);
        break;
      case 'chime':
        strike('bell', 84 + [0, 3, 5, 7][Math.floor(R.next() * 4)], t, 0.3, 2);
        last = marker(t + 3);
        break;
      case 'steps': {
        const n = 4 + Math.floor(R.next() * 6);
        const gap = 0.5 + 0.1 * R.next();
        for (let k = 0; k < n; k++) {
          const at = t + k * gap;
          last = burst('pink', 'bandpass', 1800 + 600 * R.next(), 1, at, 0.06, 0.5 * (k % 2 ? 0.8 : 1), 0.003).src;
          burst('brown', 'lowpass', 300, 0.8, at, 0.08, 0.3, 0.003);
        }
        break;
      }
      case 'door': {
        last = burst('brown', 'lowpass', 180, 0.8, t, 0.4, 0.9, 0.01).src;
        burst('white', 'bandpass', 2500, 4, t + 0.02, 0.05, 0.3, 0.002);
        break;
      }
      case 'drip': {
        // a drop: a sine that sweeps upward as the bubble resonates
        const f0 = 900 + 1800 * R.next();
        const g = gainEnv(out, [[0.002, 0.6], [0.06, 0]], t);
        const o = osc('sine', f0, t, t + 0.08, g);
        o.frequency.setValueAtTime(f0, t);
        o.frequency.exponentialRampToValueAtTime(f0 * 1.6, t + 0.05);
        last = o;
        break;
      }
      case 'pebble':
        for (let k = 0; k < 3 + Math.floor(R.next() * 4); k++) strike('perc', 0, t + k * (0.05 + 0.1 * R.next()), 0.3, 0.1, 'stone');
        last = marker(t + 1);
        break;
      case 'bird': {
        // song from simple parts: chirps, a trill or a whistled phrase
        const kind = Math.floor(R.next() * 3);
        let at = t;
        const notes = kind === 1 ? 8 + Math.floor(R.next() * 8) : 2 + Math.floor(R.next() * 4);
        for (let k = 0; k < notes; k++) {
          const f0 = (kind === 2 ? 1500 : 2600) + 1600 * R.next();
          const len = kind === 1 ? 0.035 : kind === 2 ? 0.18 : 0.07;
          const g = gainEnv(out, [[len * 0.2, 0.35], [len, 0]], at);
          const o = osc('sine', f0, at, at + len + 0.02, g);
          o.frequency.setValueAtTime(f0, at);
          o.frequency.exponentialRampToValueAtTime(f0 * (kind === 2 ? 1.3 : 0.75 + 0.6 * R.next()), at + len);
          last = o;
          at += len + (kind === 1 ? 0.015 : 0.06 + 0.1 * R.next());
        }
        break;
      }
      case 'cricket': {
        // three or four pulses at about 30 per second, around 4.5 kHz
        const f0 = 4200 + 600 * R.next();
        const pulses = 3 + Math.floor(R.next() * 2);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t);
        for (let k = 0; k < pulses; k++) {
          const at = t + k * 0.033;
          g.gain.setValueAtTime(0, at);
          g.gain.linearRampToValueAtTime(0.3, at + 0.004);
          g.gain.linearRampToValueAtTime(0, at + 0.022);
        }
        g.connect(out);
        last = osc('sine', f0, t, t + pulses * 0.033 + 0.03, g);
        break;
      }
      case 'owl': {
        const hoots = [0, 0.55, 0.85];
        for (const h of hoots) {
          const at = t + h;
          const g = gainEnv(out, [[0.06, 0.4], [0.22, 0.3], [0.3, 0]], at);
          const o = osc('sine', 380 + 20 * R.next(), at, at + 0.32, g);
          o.frequency.setValueAtTime(400, at);
          o.frequency.linearRampToValueAtTime(360, at + 0.3);
          last = o;
        }
        break;
      }
      case 'dove': {
        // a low "oo-OO-oo" coo
        const pat = [0, 0.35, 0.75];
        for (const p of pat) {
          const at = t + p;
          const g = gainEnv(out, [[0.05, 0.3], [0.2, 0.25], [0.28, 0]], at);
          const o = osc('triangle', 480 + 30 * R.next(), at, at + 0.3, g);
          o.frequency.setValueAtTime(440, at);
          o.frequency.linearRampToValueAtTime(520, at + 0.1);
          o.frequency.linearRampToValueAtTime(430, at + 0.28);
          last = o;
        }
        break;
      }
      case 'wings':
        for (let k = 0; k < 6; k++) last = burst('pink', 'bandpass', 600 + 300 * R.next(), 0.8, t + k * 0.09, 0.08, 0.3, 0.02).src;
        break;
      case 'tram': {
        const len = 5 + 3 * R.next();
        const rumble = burst('brown', 'lowpass', 160, 0.9, t, len, 0.9, len * 0.45);
        rumble.g.gain.cancelScheduledValues(t);
        rumble.g.gain.setValueAtTime(0, t);
        rumble.g.gain.linearRampToValueAtTime(0.9, t + len * 0.5);
        rumble.g.gain.linearRampToValueAtTime(0, t + len);
        // the wheels' squeal on a curve
        const sq = gainEnv(out, [[len * 0.3, 0], [len * 0.45, 0.05], [len * 0.65, 0]], t);
        const o = osc('sine', 2600 + 600 * R.next(), t, t + len, sq);
        o.frequency.linearRampToValueAtTime(2900 + 500 * R.next(), t + len);
        strike('bell', 90, t + len * 0.4, 0.3, 0.8);
        strike('bell', 90, t + len * 0.4 + 0.22, 0.25, 0.8);
        last = rumble.src;
        break;
      }
      case 'car': {
        const len = 2.5 + 2 * R.next();
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.6, t + len * 0.5);
        g.gain.linearRampToValueAtTime(0, t + len);
        g.connect(out);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 380;
        lp.connect(g);
        const f0 = 38 + 20 * R.next();
        const o = osc('sawtooth', f0 * 1.05, t, t + len, lp);
        // a Doppler drop as it passes
        o.frequency.setValueAtTime(f0 * 1.06, t);
        o.frequency.linearRampToValueAtTime(f0 * 0.94, t + len);
        const tyre = burst('pink', 'bandpass', 700, 0.6, t, len, 0.5, len * 0.5, g);
        tyre.g.gain.cancelScheduledValues(t);
        tyre.g.gain.setValueAtTime(0.5, t);
        last = o;
        break;
      }
      case 'horn': {
        const g = gainEnv(out, [[0.02, 0.25], [0.35, 0.22], [0.4, 0]], t);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 1200;
        lp.connect(g);
        osc('square', 330, t, t + 0.42, lp);
        last = osc('square', 415, t, t + 0.42, lp);
        break;
      }
      case 'piston': {
        // a machine's cycle: thump, clack, hiss
        const n = 4 + Math.floor(R.next() * 4);
        const per = 0.45 + 0.2 * R.next();
        for (let k = 0; k < n; k++) {
          const at = t + k * per;
          strike('perc', 0, at, 0.5, 0.3, 'handlo');
          strike('perc', 0, at + per * 0.5, 0.25, 0.1, 'wood');
        }
        last = burst('white', 'highpass', 3500, 0.7, t + n * per, 0.6, 0.15, 0.05).src;
        break;
      }
      case 'hiss': {
        const len = 0.6 + R.next();
        last = burst('white', 'highpass', 3000 + 2000 * R.next(), 0.6, t, len, 0.35, 0.05).src;
        break;
      }
      case 'camelbell': {
        const n = 2 + Math.floor(R.next() * 3);
        for (let k = 0; k < n; k++) strike('bronze', 79 + Math.floor(R.next() * 3), t + k * (0.5 + 0.3 * R.next()), 0.25, 0.8);
        last = marker(t + n * 0.8 + 2);
        break;
      }
      case 'crackle':
        for (let k = 0; k < 1 + Math.floor(R.next() * 3); k++) last = burst('white', 'highpass', 2000 + 3000 * R.next(), 0.7, t + k * 0.03 * R.next(), 0.015, 0.4, 0.001).src;
        break;
      case 'splash': {
        const b = burst('white', 'bandpass', 1500 + 1500 * R.next(), 1, t, 0.12, 0.25, 0.005);
        last = b.src;
        break;
      }
    }
    return { src: last };
  }
}

export const soundscape = new Soundscape(audio);
