import { COTTAGE, POND, WATER_Y, heightAt } from './terrain';
import type { Collider } from './collision';

/** Hand-placed set dressing. Pure data so it can be unit-tested. */

export interface RockDef { x: number; z: number; rx: number; ry: number; rz: number; rot: number; color: number; seed: number }
export interface MushroomDef { x: number; z: number; capR: number; stemH: number; color: number; seed: number }
export interface TreeDef { x: number; z: number; trunkH: number; canopyR: number; color: number; seed: number }
export interface PadDef { x: number; z: number; r: number; rot: number }
export interface StumpDef { x: number; z: number; r: number; h: number }

export const ROCKS: RockDef[] = [
  { x: 2.8, z: -3.4, rx: 0.78, ry: 0.55, rz: 0.62, rot: 0.4, color: 0x8b8f96, seed: 11 },
  { x: 5.0, z: -0.9, rx: 0.5, ry: 0.36, rz: 0.46, rot: 1.2, color: 0x9a8f84, seed: 12 },
  { x: -1.9, z: 3.2, rx: 0.36, ry: 0.22, rz: 0.3, rot: 2.1, color: 0x7d8489, seed: 13 },
  { x: -7.4, z: 1.9, rx: 0.62, ry: 0.42, rz: 0.55, rot: 0.2, color: 0x8a8378, seed: 14 },
  { x: 8.7, z: 0.6, rx: 0.7, ry: 0.5, rz: 0.6, rot: 2.6, color: 0x858a90, seed: 15 },
  { x: -2.4, z: -8.2, rx: 0.55, ry: 0.4, rz: 0.48, rot: 0.9, color: 0x938a80, seed: 16 },
  { x: 1.4, z: -8.6, rx: 0.42, ry: 0.3, rz: 0.4, rot: 1.7, color: 0x7f878d, seed: 17 },
  { x: 9.6, z: -3.4, rx: 0.5, ry: 0.36, rz: 0.44, rot: 0.5, color: 0x8e8a84, seed: 18 },
  { x: -9.4, z: 4.6, rx: 0.58, ry: 0.4, rz: 0.5, rot: 2.9, color: 0x878c92, seed: 19 },
  { x: -5.6, z: -2.2, rx: 0.4, ry: 0.28, rz: 0.36, rot: 0.1, color: 0x968c82, seed: 20 },
];

export const MUSHROOMS: MushroomDef[] = [
  { x: 6.1, z: -2.3, capR: 0.62, stemH: 0.92, color: 0xd2463a, seed: 31 },
  { x: 7.4, z: -3.5, capR: 0.48, stemH: 1.55, color: 0xc93f45, seed: 32 },
  { x: -8.3, z: -3.7, capR: 0.4, stemH: 0.5, color: 0xd9733a, seed: 33 },
  { x: -1.2, z: 8.3, capR: 0.44, stemH: 0.68, color: 0xd2463a, seed: 34 },
];

export const TREES: TreeDef[] = [
  { x: -9.3, z: -5.9, trunkH: 1.9, canopyR: 1.15, color: 0x4f8a3a, seed: 41 },
  { x: 9.1, z: -7.1, trunkH: 1.7, canopyR: 1.05, color: 0x5a9440, seed: 42 },
  { x: -3.6, z: 9.5, trunkH: 2.0, canopyR: 1.2, color: 0x467f36, seed: 43 },
  { x: 10.0, z: 4.6, trunkH: 1.8, canopyR: 1.1, color: 0x55903c, seed: 44 },
  { x: 3.0, z: 9.4, trunkH: 1.6, canopyR: 0.95, color: 0x4c8838, seed: 45 },
  { x: -10.3, z: 1.0, trunkH: 1.75, canopyR: 1.0, color: 0x5b9744, seed: 46 },
];

export const STUMP: StumpDef = { x: -8.5, z: -1.0, r: 0.42, h: 0.5 };

export const PADS: PadDef[] = [
  { x: POND.x - 1.75, z: POND.z + 0.55, r: 0.42, rot: 0.3 },
  { x: POND.x - 0.85, z: POND.z - 0.55, r: 0.45, rot: 1.9 },
  { x: POND.x + 0.1, z: POND.z + 0.25, r: 0.52, rot: 3.6 },
  { x: POND.x + 1.05, z: POND.z - 0.75, r: 0.4, rot: 5.1 },
];

export const PAD_TOP = WATER_Y + 0.035;

const groundAt = (x: number, z: number) => heightAt(x, z);
export const rockTop = (r: RockDef) => groundAt(r.x, r.z) + r.ry * 1.5;
export const mushroomTop = (m: MushroomDef) => groundAt(m.x, m.z) + m.stemH + m.capR * 0.52;
export const stumpTop = () => groundAt(STUMP.x, STUMP.z) + STUMP.h;

export interface StarDef { x: number; y: number; z: number }

/** Ten stars. y is absolute; each is placed relative to the surface below it. */
export const STARS: StarDef[] = (() => {
  const onGround = (x: number, z: number, dy: number): StarDef => ({ x, z, y: groundAt(x, z) + dy });
  const r0 = ROCKS[0], m1 = MUSHROOMS[1], pad = PADS[2];
  return [
    onGround(0.7, 2.7, 0.62),
    onGround(-2.1, -0.9, 1.22), // needs a hop
    onGround(-6.2, 5.4, 0.66), // hill top
    { x: r0.x, z: r0.z, y: rockTop(r0) + 0.6 },
    { x: m1.x, z: m1.z, y: mushroomTop(m1) + 0.6 }, // tall mushroom: spring jump
    { x: pad.x, z: pad.z, y: PAD_TOP + 0.65 }, // over the pond
    onGround(-5.9, -7.7, 0.62), // behind the cottage
    onGround(8.4, 5.9, 0.62),
    onGround(6.8, -6.2, 0.7), // small hill
    { x: STUMP.x, z: STUMP.z, y: stumpTop() + 0.6 },
  ];
})();

export function buildColliders(): Collider[] {
  const cs: Collider[] = [];
  for (const r of ROCKS) cs.push({ kind: 'circle', x: r.x, z: r.z, r: Math.min(r.rx, r.rz) * 0.92, top: rockTop(r) });
  for (const m of MUSHROOMS) cs.push({ kind: 'circle', x: m.x, z: m.z, r: m.capR * 0.9, top: mushroomTop(m) });
  for (const t of TREES) cs.push({ kind: 'circle', x: t.x, z: t.z, r: 0.3, top: Infinity });
  for (const p of PADS) cs.push({ kind: 'circle', x: p.x, z: p.z, r: p.r * 0.95, top: PAD_TOP });
  cs.push({ kind: 'circle', x: STUMP.x, z: STUMP.z, r: STUMP.r, top: stumpTop() });
  cs.push({ kind: 'box', x: COTTAGE.x, z: COTTAGE.z, hw: COTTAGE.w / 2, hd: COTTAGE.d / 2, rot: COTTAGE.rot, top: Infinity });
  return cs;
}
