/**
 * A small force-directed layout, anchored in time: each node is pulled
 * towards a column for its Age, so the graph reads left (deep past) to
 * right (present) while connections pull related ideas together.
 */
import type { KEdge, KNode } from './types';
import { hash, rng } from '../engine/rng';

export interface Pos {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export const COL_W = 120;

export function layout(nodes: KNode[], edges: KEdge[], prev?: Map<string, Pos>, iterations = 260, opts: { anchor?: number; gravity?: number } = {}): Map<string, Pos> {
  const anchor = opts.anchor ?? 0.03;
  const gravity = opts.gravity ?? 0.004;
  const pos = new Map<string, Pos>();
  for (const n of nodes) {
    const p = prev?.get(n.id);
    if (p) pos.set(n.id, { ...p });
    else {
      const r = rng(hash(n.id));
      pos.set(n.id, { x: (n.age - 6.5) * COL_W + (r.next() - 0.5) * 60, y: (r.next() - 0.5) * 520, vx: 0, vy: 0 });
    }
  }
  const ids = nodes.map((n) => n.id);
  const age = new Map(nodes.map((n) => [n.id, n.age]));
  const E = edges.filter((e) => pos.has(e.a) && pos.has(e.b));
  for (let it = 0; it < iterations; it++) {
    const cool = 1 - it / iterations;
    // repulsion
    for (let i = 0; i < ids.length; i++) {
      const a = pos.get(ids[i])!;
      for (let j = i + 1; j < ids.length; j++) {
        const b = pos.get(ids[j])!;
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) {
          dx = (hash(ids[i] + ids[j]) % 7) - 3 || 1;
          dy = 1;
          d2 = dx * dx + dy * dy;
        }
        if (d2 > 90000) continue;
        const f = 1400 / d2;
        const d = Math.sqrt(d2);
        a.vx += (dx / d) * f;
        a.vy += (dy / d) * f;
        b.vx -= (dx / d) * f;
        b.vy -= (dy / d) * f;
      }
    }
    // springs
    for (const e of E) {
      const a = pos.get(e.a)!;
      const b = pos.get(e.b)!;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 1;
      const L = 70 - e.strength * 8;
      const k = 0.012 * e.strength;
      const f = (d - L) * k;
      a.vx += (dx / d) * f;
      a.vy += (dy / d) * f;
      b.vx -= (dx / d) * f;
      b.vy -= (dy / d) * f;
    }
    // time anchor and gentle gravity
    for (const id of ids) {
      const p = pos.get(id)!;
      p.vx += ((age.get(id)! - 6.5) * COL_W - p.x) * anchor;
      p.vy += -p.y * gravity;
      p.vx *= 0.6;
      p.vy *= 0.6;
      const m = Math.hypot(p.vx, p.vy);
      const cap = 18 * cool + 1;
      if (m > cap) {
        p.vx = (p.vx / m) * cap;
        p.vy = (p.vy / m) * cap;
      }
      p.x += p.vx;
      p.y += p.vy;
    }
  }
  return pos;
}
