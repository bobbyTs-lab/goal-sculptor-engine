/**
 * Pure town logic: the walk grid, elevation, collision, depth sorting and map
 * validation. No DOM, so it is unit-tested directly.
 */
import { T, DEFAULT_LEGEND, UNWALKABLE, anchorPx, type GroundKind, type Rect, type Stair, type TownMap } from './format';
import { propFootprint, propMeta } from './kit/meta';

export interface Grid {
  w: number;
  h: number;
  kind: GroundKind[];
  /** 1 = blocked. */
  solid: Uint8Array;
  /** Elevation of each tile in pixels (terraces). */
  height: Float32Array;
  stairs: Stair[];
}

export function legendOf(m: TownMap): Record<string, GroundKind> {
  return { ...DEFAULT_LEGEND, ...(m.legend ?? {}) };
}

export function kindAt(g: Grid, tx: number, ty: number): GroundKind {
  if (tx < 0 || ty < 0 || tx >= g.w || ty >= g.h) return 'void';
  return g.kind[ty * g.w + tx];
}

function fill(g: Grid, r: Rect, v: number) {
  for (let y = Math.max(0, Math.floor(r.y)); y < Math.min(g.h, Math.ceil(r.y + r.h)); y++)
    for (let x = Math.max(0, Math.floor(r.x)); x < Math.min(g.w, Math.ceil(r.x + r.w)); x++) g.solid[y * g.w + x] = v;
}

/** Build the walk grid from ground, buildings, props, terraces and overrides. */
export function buildGrid(m: TownMap): Grid {
  const legend = legendOf(m);
  const n = m.w * m.h;
  const g: Grid = { w: m.w, h: m.h, kind: new Array(n), solid: new Uint8Array(n), height: new Float32Array(n), stairs: m.stairs ?? [] };
  for (let y = 0; y < m.h; y++) {
    const row = m.ground[y] ?? '';
    for (let x = 0; x < m.w; x++) {
      const k = legend[row[x] ?? ' '] ?? 'void';
      g.kind[y * m.w + x] = k;
      g.solid[y * m.w + x] = UNWALKABLE.has(k) ? 1 : 0;
    }
  }
  for (const t of m.terraces ?? []) {
    for (let y = t.y; y < t.y + t.d; y++)
      for (let x = t.x; x < t.x + t.w; x++) {
        if (x < 0 || y < 0 || x >= g.w || y >= g.h) continue;
        g.height[y * g.w + x] = t.h;
        if (t.top) {
          g.kind[y * g.w + x] = t.top;
          g.solid[y * g.w + x] = UNWALKABLE.has(t.top) ? 1 : 0;
        }
      }
  }
  for (const b of m.buildings) {
    if (b.solid === false) continue;
    fill(g, { x: b.x, y: b.y, w: b.w, h: b.d }, 1);
    for (const p of b.opts?.passage ?? []) fill(g, { x: b.x + p, y: b.y, w: 1, h: b.d }, 0);
  }
  for (const p of m.props) {
    const meta = propMeta(p.kind);
    const solid = p.solid ?? meta.solid;
    if (!solid || meta.layer !== 'object') continue;
    fill(g, propFootprint(p), 1);
  }
  for (const r of m.collision?.block ?? []) fill(g, r, 1);
  for (const r of m.collision?.open ?? []) fill(g, r, 0);
  return g;
}

export function tileSolid(g: Grid, tx: number, ty: number): boolean {
  if (tx < 0 || ty < 0 || tx >= g.w || ty >= g.h) return true;
  return g.solid[ty * g.w + tx] === 1;
}

function stairAt(g: Grid, px: number, py: number): Stair | null {
  for (const s of g.stairs) {
    if (px >= s.x * T && px < (s.x + s.w) * T && py >= s.y * T && py < (s.y + s.d) * T) return s;
  }
  return null;
}

/** Ground elevation (pixels) at a world point: terraces are flat, stairs ramp. */
export function elevationAt(g: Grid, px: number, py: number): number {
  const s = stairAt(g, px, py);
  if (s) {
    const x0 = s.x * T;
    const y0 = s.y * T;
    const w = s.w * T;
    const d = s.d * T;
    let t: number;
    if (s.dir === 'n') t = 1 - (py - y0) / d;
    else if (s.dir === 's') t = (py - y0) / d;
    else if (s.dir === 'e') t = (px - x0) / w;
    else t = 1 - (px - x0) / w;
    return s.from + (s.to - s.from) * Math.max(0, Math.min(1, t));
  }
  const tx = Math.floor(px / T);
  const ty = Math.floor(py / T);
  if (tx < 0 || ty < 0 || tx >= g.w || ty >= g.h) return 0;
  return g.height[ty * g.w + tx];
}

/** Half-width and height of an actor's feet box (pixels). */
export const FEET = { hw: 4, h: 4 };
/** Largest elevation change a step may make (pixels). */
export const STEP = 6;

/** Can an actor's feet stand at (px, py), coming from elevation `from`? */
export function canStand(g: Grid, px: number, py: number, from?: number): boolean {
  const pts: [number, number][] = [
    [px - FEET.hw, py - FEET.h],
    [px + FEET.hw, py - FEET.h],
    [px - FEET.hw, py - 0.5],
    [px + FEET.hw, py - 0.5],
    [px, py - 2],
  ];
  const ref = from ?? elevationAt(g, px, py - 2);
  for (const [x, y] of pts) {
    if (tileSolid(g, Math.floor(x / T), Math.floor(y / T))) return false;
    if (Math.abs(elevationAt(g, x, y) - ref) > STEP) return false;
  }
  return true;
}

export interface Blocker {
  x: number;
  y: number;
  r: number;
}

function hitsBlocker(x: number, y: number, bl: Blocker[] | undefined, ox: number, oy: number): boolean {
  if (!bl) return false;
  for (const b of bl) {
    const d2 = (x - b.x) ** 2 + (y - b.y) ** 2;
    if (d2 < b.r * b.r) {
      // allow moving away from a blocker we already overlap
      const d2o = (ox - b.x) ** 2 + (oy - b.y) ** 2;
      if (d2 <= d2o) return true;
    }
  }
  return false;
}

/**
 * Move a body by (dx, dy) with wall sliding and corner nudging. Returns the
 * new position. Each axis is resolved separately so walls slide.
 */
export function moveBody(g: Grid, pos: { x: number; y: number }, dx: number, dy: number, blockers?: Blocker[]): { x: number; y: number } {
  let { x, y } = pos;
  const e0 = elevationAt(g, x, y - 2);
  const free = (nx: number, ny: number) => canStand(g, nx, ny, e0) && !hitsBlocker(nx, ny, blockers, x, y);
  // sub-step large moves so fast bodies never tunnel
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 3));
  const sx = dx / steps;
  const sy = dy / steps;
  for (let i = 0; i < steps; i++) {
    if (sx) {
      if (free(x + sx, y)) x += sx;
      else if (!sy) {
        // corner nudge: slip around an edge if a few pixels up or down are open
        for (const n of [1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) {
          if (free(x + sx, y + n) && free(x, y + Math.sign(n))) {
            y += Math.sign(n) * Math.min(1, Math.abs(sx));
            break;
          }
        }
      }
    }
    if (sy) {
      if (free(x, y + sy)) y += sy;
      else if (!sx) {
        for (const n of [1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) {
          if (free(x + n, y + sy) && free(x + Math.sign(n), y)) {
            x += Math.sign(n) * Math.min(1, Math.abs(sy));
            break;
          }
        }
      }
    }
  }
  return { x, y };
}

/* -------------------------------- depth sort -------------------------------- */

export interface Sortable {
  /** World y of the ground line where the thing meets the floor. */
  sort: number;
  /** Tie-break: lower draws first (0 floor decals, 1 objects, 2 actors). */
  layer: number;
}

/** Painter's order: by ground line, then layer, stable. */
export function depthSort<S extends Sortable>(items: S[]): S[] {
  return items
    .map((it, i) => ({ it, i }))
    .sort((a, b) => a.it.sort - b.it.sort || a.it.layer - b.it.layer || a.i - b.i)
    .map((x) => x.it);
}

/** Ground line of a building (its south edge) in world pixels. */
export function buildingSort(b: { y: number; d: number }): number {
  return (b.y + b.d) * T - 0.5;
}

/** Ground line of a prop (south edge of its footprint). */
export function propSort(p: { kind: string; x: number; y: number; opts?: Record<string, unknown> }): number {
  const f = propFootprint(p);
  return (f.y + f.h) * T - 0.5;
}

/* --------------------------------- regions ---------------------------------- */

export function regionAt(m: TownMap, tx: number, ty: number): string | null {
  for (const [id, rects] of Object.entries(m.sketch ?? {})) {
    for (const r of rects) if (tx >= r.x && tx < r.x + r.w && ty >= r.y && ty < r.y + r.h) return id;
  }
  return null;
}

/* -------------------------------- validation -------------------------------- */

/** Tiles reachable from a start tile, respecting walls and elevation steps. */
export function reachableFrom(g: Grid, sx: number, sy: number): Uint8Array {
  const seen = new Uint8Array(g.w * g.h);
  if (tileSolid(g, sx, sy)) return seen;
  const q: number[] = [sy * g.w + sx];
  seen[q[0]] = 1;
  // walk the straight line between tile centres, as movement would, step by step
  const passable = (x0: number, y0: number, x1: number, y1: number) => {
    let prev = elevationAt(g, x0 * T + T / 2, y0 * T + T / 2);
    for (let i = 1; i <= 8; i++) {
      const e = elevationAt(g, (x0 + ((x1 - x0) * i) / 8) * T + T / 2, (y0 + ((y1 - y0) * i) / 8) * T + T / 2);
      if (Math.abs(e - prev) > STEP) return false;
      prev = e;
    }
    return true;
  };
  while (q.length) {
    const k = q.pop()!;
    const x = k % g.w;
    const y = (k / g.w) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const ny = y + dy;
      if (tileSolid(g, nx, ny)) continue;
      const nk = ny * g.w + nx;
      if (seen[nk]) continue;
      if (!passable(x, y, nx, ny)) continue;
      seen[nk] = 1;
      q.push(nk);
    }
  }
  return seen;
}

export interface ValidateOpts {
  /** Anchors the map must define. */
  required?: string[];
  /** Region ids the map must define. */
  regions?: string[];
}

/** Returns a list of problems (empty when the map is valid). */
export function validateMap(m: TownMap, opts: ValidateOpts = {}): string[] {
  const err: string[] = [];
  const legend = legendOf(m);
  if (m.ground.length !== m.h) err.push(`${m.id}: ground has ${m.ground.length} rows, expected ${m.h}`);
  m.ground.forEach((row, y) => {
    if (row.length !== m.w) err.push(`${m.id}: ground row ${y} has ${row.length} columns, expected ${m.w}`);
    for (const ch of row) if (!(ch in legend)) err.push(`${m.id}: unknown ground character '${ch}' in row ${y}`);
  });
  const inB = (x: number, y: number) => x >= 0 && y >= 0 && x < m.w && y < m.h;
  const ids = new Set<string>();
  for (const b of m.buildings) {
    if (!inB(b.x, b.y) || !inB(b.x + b.w - 1, b.y + b.d - 1)) err.push(`${m.id}: building ${b.id ?? b.type} at ${b.x},${b.y} is out of bounds`);
    if (b.id) {
      if (ids.has(b.id)) err.push(`${m.id}: duplicate building id ${b.id}`);
      ids.add(b.id);
    }
  }
  for (const p of m.props) if (!inB(Math.round(p.x), Math.round(p.y))) err.push(`${m.id}: prop ${p.kind} at ${p.x},${p.y} is out of bounds`);
  for (const [id, rects] of Object.entries(m.sketch ?? {}))
    for (const r of rects) if (!inB(r.x, r.y) || !inB(r.x + r.w - 1, r.y + r.h - 1)) err.push(`${m.id}: sketch region ${id} is out of bounds`);
  for (const id of opts.regions ?? []) if (!m.sketch?.[id]) err.push(`${m.id}: missing sketch region ${id}`);
  for (const id of opts.required ?? []) if (!m.anchors[id]) err.push(`${m.id}: missing anchor ${id}`);
  const g = buildGrid(m);
  const spawn = m.anchors.spawn;
  let reach: Uint8Array | null = null;
  if (spawn) {
    const p = anchorPx(spawn);
    reach = reachableFrom(g, Math.floor(p.x / T), Math.floor(p.y / T));
  } else err.push(`${m.id}: missing anchor spawn`);
  for (const [id, a] of Object.entries(m.anchors)) {
    const p = anchorPx(a);
    const tx = Math.floor(p.x / T);
    const ty = Math.floor(p.y / T);
    if (!inB(tx, ty)) {
      err.push(`${m.id}: anchor ${id} is out of bounds`);
      continue;
    }
    if (!canStand(g, p.x, p.y + 4)) err.push(`${m.id}: anchor ${id} at ${a.x},${a.y} is not walkable`);
    else if (reach && !reach[ty * g.w + tx]) err.push(`${m.id}: anchor ${id} is not reachable from spawn`);
    if (a.wander && (!inB(a.wander.x, a.wander.y) || !inB(a.wander.x + a.wander.w - 1, a.wander.y + a.wander.h - 1))) err.push(`${m.id}: anchor ${id} wander area out of bounds`);
  }
  return err;
}
