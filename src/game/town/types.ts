/**
 * CHRONICLE v4 — explorable reconstructions ("towns").
 *
 * A top-down three-quarter view in the spirit of HD-2D: pixel-art buildings
 * and characters, layered depth, dynamic lights, bloom, depth-of-field and
 * atmosphere, rendered with Canvas 2D at TW×TH and scaled up crisply.
 *
 * The town engine knows nothing about history. Content refers to named
 * anchors; the map gives them coordinates. The game tells the engine who
 * stands where and which hotspots are live, and the engine reports what the
 * player interacts with.
 */
import type { Look } from '../content/types';
import type { Input } from '../engine/input';

export const TW = 480;
export const TH = 270;

export type TownTarget = { kind: 'npc'; id: string } | { kind: 'anchor'; id: string };

export interface TownCallbacks {
  /** The player pressed confirm at an NPC or hotspot anchor. */
  onInteract(target: TownTarget): void;
  /** What the player is next to, for the prompt and screen readers (null when nothing). */
  onNear?(label: string | null): void;
  /** A footstep landed on a surface (e.g. 'stone', 'sand', 'wood', 'grass', 'water'), for audio. */
  onStep?(surface: string): void;
  /** The player entered a named map region (or left all regions: null), for ambience. */
  onRegion?(id: string | null): void;
}

export interface TownActor {
  id: string;
  name: string;
  look: Look;
  /** Map anchor to stand at or wander around. */
  anchor: string;
  /** Wander radius in tiles (0 = stand still). */
  wander?: number;
  /** Show a speech bubble: they have something new to say. */
  bubble?: boolean;
}

export interface TownSpot {
  anchor: string;
  label: string;
  /** Glint to draw attention (unexamined). */
  fresh?: boolean;
}

export interface TownSetup {
  map: string;
  actors: TownActor[];
  spots: TownSpot[];
  /** Map regions resolved from sketch to full reconstruction. */
  resolved: string[];
  reduceMotion: boolean;
  /** Optional spawn anchor (default 'spawn'). */
  spawn?: string;
}

export interface TownEngine {
  readonly canvas: HTMLCanvasElement;
  /** Load a map, or refresh actors, spots and resolved regions on the current one. */
  setup(s: TownSetup): void;
  update(dt: number, input: Input): void;
  render(): void;
  /** Freeze movement (while an overlay is open). */
  setPaused(p: boolean): void;
  /**
   * Play the loaded map's establishing sequence; onDone fires when it ends or
   * is skipped (at once if none, or under reduced motion). Returns whether it plays.
   */
  playCinematic(mapId: string, onDone?: () => void): boolean;
  readonly cinematicPlaying: boolean;
  destroy(): void;
}

/**
 * Anchors the Archive hub map must define. Investigation maps must define
 * every anchor their investigation lists (see Investigation.anchors), plus
 * 'spawn' and 'archive-door'.
 */
export const ARCHIVE_ANCHORS = ['spawn', 'atlas', 'board', 'library', 'seminar', 'portal', 'minerva', 'rival', 'classic', 'council', 'labs', 'study'];
