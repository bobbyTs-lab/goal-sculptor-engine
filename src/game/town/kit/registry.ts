/**
 * Extension registry for the town kit. Map packs add building archetypes and
 * prop kinds here (in their own kit files) instead of editing the built-in
 * dispatch tables. Registration is a side effect of importing the kit file,
 * which a map does before it is compiled.
 *
 * Wiring (two lookups, done once by the engine owner):
 *   buildings.ts  paintBuilding(): `const ext = extBuilding(kit, b.type); if (ext) return ext(b, kit, env);`
 *   props.ts      paintProp():     `const ext = EXT_PROPS[p.kind]; if (ext) return ext(p, kit, time, mapSeed);`
 * Prop metadata (footprint, solidity, light) goes straight into PROP_META, so
 * collision, validation and lights work with or without that wiring.
 */
import type { BuildingDef, PropDef, StyleId, TimeOfDay } from '../format';
import type { Sprite } from './paint';
import { PROP_META, type PropMeta } from './meta';

export interface ExtPropArt {
  frames: Sprite[];
  fps: number;
}

export type ExtBuildingPainter = (b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }) => Sprite;
export type ExtPropPainter = (p: PropDef, kit: StyleId, time: TimeOfDay, mapSeed: number) => ExtPropArt;

/** Building painters by `kit:type`, or `*:type` for any kit. */
export const EXT_BUILDINGS: Record<string, ExtBuildingPainter> = {};
/** Prop painters by kind. */
export const EXT_PROPS: Record<string, ExtPropPainter> = {};

export function registerBuilding(type: string, paint: ExtBuildingPainter, kit: StyleId | '*' = '*') {
  EXT_BUILDINGS[`${kit}:${type}`] = paint;
}

export function registerProp(kind: string, meta: PropMeta, paint: ExtPropPainter) {
  if (!PROP_META[kind]) PROP_META[kind] = meta;
  EXT_PROPS[kind] = paint;
}

export function extBuilding(kit: StyleId, type: string): ExtBuildingPainter | undefined {
  return EXT_BUILDINGS[`${kit}:${type}`] ?? EXT_BUILDINGS[`*:${type}`];
}
