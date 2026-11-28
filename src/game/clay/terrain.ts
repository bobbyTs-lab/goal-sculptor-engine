import { clamp, distToSegment, fbm3, smoothstep, lerp } from './math';

/**
 * The set: a round tabletop diorama. 1 world unit ≈ 20 cm on a real stage,
 * so Pip (≈1.1 units) is a ~22 cm puppet and the whole set is ~5 m across —
 * the size of a feature-film stop-motion stage.
 */
export const SET_RADIUS = 12.6;
/** Invisible boundary keeping the puppet off the backdrop. */
export const WALK_RADIUS = 11.0;

export const POND = { x: 4.6, z: 2.8, r: 2.4 } as const;
export const COTTAGE = { x: -4.2, z: -5.2, rot: 0.35, w: 2.6, d: 2.2, wallH: 1.45 } as const;
export const SPAWN = { x: 0.8, z: 4.9, heading: Math.PI } as const;

/** Trodden clay path from the cottage door toward the pond. */
export const PATH_POINTS: ReadonlyArray<readonly [number, number]> = [
  [-3.78, -4.1],
  [-3.0, -2.6],
  [-1.6, -1.3],
  [0.0, -0.4],
  [1.3, 0.6],
  [2.1, 1.6],
];
export const PATH_WIDTH = 0.48;

function baseHeight(x: number, z: number): number {
  const g = (cx: number, cz: number, s: number, a: number) =>
    a * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (2 * s * s));
  let h =
    0.13 * Math.sin(x * 0.42 + 1.3) * Math.cos(z * 0.37 - 0.7) +
    0.07 * Math.sin(x * 0.83 + z * 0.61 + 2.1) +
    0.04 * Math.sin(z * 1.3 - x * 0.4);
  h += g(-6.2, 5.4, 2.3, 1.5); // the big hill
  h += g(6.8, -6.2, 1.7, 0.8); // small hill
  h += g(-8.5, -1.0, 1.5, 0.45);
  // hand-pressed unevenness (low amplitude, it's a sculpted slab)
  h += 0.05 * fbm3(x * 0.35, 0.0, z * 0.35, 7, 3);
  return h;
}

const COTTAGE_Y = baseHeight(COTTAGE.x, COTTAGE.z);

/** Point in the cottage's local frame (x across, z toward the door). */
export function toCottageLocal(x: number, z: number): [number, number] {
  const dx = x - COTTAGE.x, dz = z - COTTAGE.z;
  const c = Math.cos(-COTTAGE.rot), s = Math.sin(-COTTAGE.rot);
  return [dx * c + dz * s, -dx * s + dz * c];
}

function cottagePadBlend(x: number, z: number): number {
  const [lx, lz] = toCottageLocal(x, z);
  const qx = Math.abs(lx) - COTTAGE.w / 2, qz = Math.abs(lz) - COTTAGE.d / 2;
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0);
  return 1 - smoothstep(0.5, 1.8, outside);
}

/** 1 on the path centreline, 0.5 at its edge, 0 well away from it. */
export function pathField(x: number, z: number): number {
  let d = Infinity;
  for (let i = 0; i < PATH_POINTS.length - 1; i++) {
    const [ax, az] = PATH_POINTS[i];
    const [bx, bz] = PATH_POINTS[i + 1];
    d = Math.min(d, distToSegment(x, z, ax, az, bx, bz));
  }
  return clamp(1 - d / (2 * PATH_WIDTH), 0, 1);
}

/** Low-frequency field used to split the ground into pressed-together clay patches. */
export function patchField(x: number, z: number): number {
  return fbm3(x * 0.16 + 3.1, 1.7, z * 0.16 - 2.3, 21, 3) * 1.6;
}

/** Height of the sculpted clay floor (world Y of the surface) at (x, z). */
export function heightAt(x: number, z: number): number {
  let h = baseHeight(x, z);
  const pd = Math.hypot(x - POND.x, z - POND.z);
  h -= 0.62 * smoothstep(POND.r + 0.7, POND.r - 1.0, pd);
  h -= 0.025 * smoothstep(0.35, 0.65, pathField(x, z));
  h = lerp(h, COTTAGE_Y, cottagePadBlend(x, z));
  const r = Math.hypot(x, z);
  const cove = smoothstep(SET_RADIUS - 2.0, SET_RADIUS + 0.3, r);
  h += 0.7 * cove * cove;
  return h;
}

export const COTTAGE_BASE_Y = COTTAGE_Y;

/** Water radius: the resin disc is hidden under the clay bank at its edge. */
export const WATER_RADIUS = POND.r + 0.25;

/** Water surface height — just below the lowest point of the bank ring. */
export const WATER_Y = (() => {
  let lo = Infinity;
  for (let i = 0; i < 128; i++) {
    const a = (i / 128) * Math.PI * 2;
    lo = Math.min(lo, heightAt(POND.x + Math.cos(a) * WATER_RADIUS, POND.z + Math.sin(a) * WATER_RADIUS));
  }
  return lo - 0.03;
})();

export function waterDepthAt(x: number, z: number): number {
  if (Math.hypot(x - POND.x, z - POND.z) > WATER_RADIUS) return 0;
  return Math.max(0, WATER_Y - heightAt(x, z));
}

/** Analytic surface normal by central differences. */
export function normalAt(x: number, z: number, out: [number, number, number] = [0, 1, 0]): [number, number, number] {
  const e = 0.02;
  const dx = (heightAt(x + e, z) - heightAt(x - e, z)) / (2 * e);
  const dz = (heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
  const len = Math.hypot(dx, 1, dz);
  out[0] = -dx / len;
  out[1] = 1 / len;
  out[2] = -dz / len;
  return out;
}
