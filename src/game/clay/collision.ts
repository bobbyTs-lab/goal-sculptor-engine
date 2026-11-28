/**
 * Minimal kinematic collision for a capsule-ish puppet against props.
 * Props are vertical prisms (circles or oriented boxes) with a walkable top.
 */
export interface CircleCollider {
  kind: 'circle';
  x: number;
  z: number;
  r: number;
  /** World Y of the walkable top. Infinity = wall you can't stand on. */
  top: number;
}

export interface BoxCollider {
  kind: 'box';
  x: number;
  z: number;
  hw: number;
  hd: number;
  rot: number;
  top: number;
}

export type Collider = CircleCollider | BoxCollider;

export interface ResolveResult {
  x: number;
  z: number;
  /** Highest walkable prop surface under the puppet, or -Infinity. */
  support: number;
}

/** How far below a top the feet may be and still "step up" onto it. */
export const STEP_UP = 0.14;

export function resolveCollisions(
  px: number,
  pz: number,
  feetY: number,
  radius: number,
  colliders: ReadonlyArray<Collider>,
): ResolveResult {
  let x = px, z = pz, support = -Infinity;
  for (let iter = 0; iter < 3; iter++) {
    let moved = false;
    support = -Infinity;
    for (const c of colliders) {
      const above = feetY >= c.top - STEP_UP;
      if (c.kind === 'circle') {
        const dx = x - c.x, dz = z - c.z;
        const d = Math.hypot(dx, dz);
        if (above) {
          if (d < c.r + radius * 0.35) support = Math.max(support, c.top);
          continue;
        }
        const min = c.r + radius;
        if (d < min) {
          const nx = d > 1e-6 ? dx / d : 1, nz = d > 1e-6 ? dz / d : 0;
          x = c.x + nx * min;
          z = c.z + nz * min;
          moved = true;
        }
      } else {
        const cs = Math.cos(c.rot), sn = Math.sin(c.rot);
        // world -> local (rotation about Y by -rot)
        const dx = x - c.x, dz = z - c.z;
        const lx = dx * cs - dz * sn;
        const lz = dx * sn + dz * cs;
        if (above) {
          if (Math.abs(lx) < c.hw + radius * 0.35 && Math.abs(lz) < c.hd + radius * 0.35) support = Math.max(support, c.top);
          continue;
        }
        const qx = Math.max(-c.hw, Math.min(c.hw, lx));
        const qz = Math.max(-c.hd, Math.min(c.hd, lz));
        let ox = lx - qx, oz = lz - qz;
        const d = Math.hypot(ox, oz);
        let nlx = lx, nlz = lz;
        if (d > 1e-6) {
          if (d < radius) {
            ox /= d;
            oz /= d;
            nlx = qx + ox * radius;
            nlz = qz + oz * radius;
          } else continue;
        } else {
          // centre inside the box: exit along the axis of least penetration
          const px2 = c.hw - Math.abs(lx), pz2 = c.hd - Math.abs(lz);
          if (px2 < pz2) nlx = Math.sign(lx || 1) * (c.hw + radius);
          else nlz = Math.sign(lz || 1) * (c.hd + radius);
        }
        // local -> world (rotation about Y by +rot)
        x = c.x + nlx * cs + nlz * sn;
        z = c.z - nlx * sn + nlz * cs;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return { x, z, support };
}

/** Keep the puppet inside a circle of radius maxR around the origin. */
export function clampToRadius(x: number, z: number, maxR: number): [number, number] {
  const d = Math.hypot(x, z);
  if (d <= maxR) return [x, z];
  return [(x / d) * maxR, (z / d) * maxR];
}
