/**
 * Limestone cave kit (Age I, Cueva de Ardales): cave walls hung with
 * flowstone drapery and stalactites, free-standing flowstone masses (the
 * stalagmitic dome), stalagmites and walkway railings. Registered on import.
 *
 * Forms are generic karst speleothems (flowstone curtains, stalactites,
 * stalagmites); the red marks sit in the furrows between drapes, as the
 * Ardales team describe them. Positions and shapes are illustrative.
 */
import { hex, type RGB } from '../../engine/color';
import { T, type BuildingDef, type PropDef, type StyleId, type TimeOfDay } from '../format';
import { Sprite, mat, tone, h2, vn, fn, type Mat } from './paint';
import { registerBuilding, registerProp, type ExtPropArt } from './registry';
import { bctx, spr, one, xc, INK } from './ext-shared';

const STONE: Record<string, { lime: string; flow: string; flow2: string; dark: string }> = {
  cream: { lime: '#8c8478', flow: '#d8c49a', flow2: '#c89a5a', dark: '#4a3e36' },
  grey: { lime: '#7c7a74', flow: '#c8bca0', flow2: '#a8865a', dark: '#443c36' },
  amber: { lime: '#8a7a64', flow: '#e0b878', flow2: '#b87838', dark: '#4a3a2e' },
  outside: { lime: '#b4ab98', flow: '#cfc4a8', flow2: '#a89878', dark: '#4a4438' },
};

/** Ochre mark: dots, short strokes and smears, the way the Ardales red sits in the furrows. */
function ochre(s: Sprite, x: number, y: number, k: number, seed: number) {
  const red = mat('#9a3424');
  const kind = Math.floor(h2(k, 3, seed) * 3);
  if (kind === 0) {
    for (let i = 0; i < 3; i++) s.p(x, y + i * 3, tone(red, 2 + h2(i, k, seed) * 0.8, x, y));
  } else if (kind === 1) {
    for (let i = 0; i < 5; i++) s.p(x + (i > 2 ? 1 : 0), y + i, tone(red, 1.8 + (i % 2) * 0.5, x, y));
  } else {
    s.p(x, y, tone(red, 2.2, 0, 0));
    s.p(x + 1, y, tone(red, 1.8, 0, 0));
    s.p(x, y + 1, tone(red, 1.6, 0, 0));
  }
}

/**
 * Cave wall: a limestone face hung with flowstone drapes and a fringe of
 * stalactites, with the rock mass above it. opts: tone, drapes (0–1),
 * marks (count), vein (tile offset), scar (tile offset), niche [offset, w],
 * casts (in the niche), outside (sunlit crag with scrub), rough (erode ends).
 */
function caveWall(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const o = b.opts ?? {};
  const mouth = o.mouth as 'l' | 'r' | undefined;
  const c = bctx(b, kit, env, mouth ? 16 : 2, 10);
  const s = c.s;
  const outside = !!o.outside;
  const pal = STONE[outside ? 'outside' : ((o.tone as string) ?? 'cream')] ?? STONE.cream;
  const lime = mat(pal.lime);
  const flow = mat(pal.flow);
  const flow2 = mat(pal.flow2);
  const dark = mat(pal.dark);
  const x0 = c.pad;
  const x1 = c.pad + c.FW;
  const seed = c.seed;
  const drapes = (o.drapes as number) ?? 0.55;
  // ceiling lip: an undulating line where the face meets the rock mass
  const lip = (x: number) => c.fTop + Math.round((fn(x, 0, 18, seed) - 0.5) * 10);
  const topEdge = (x: number) => c.rTop - 8 + Math.round(fn(x, 1, 26, seed + 5) * 12);
  const rough = o.rough !== false;
  const erode = (x: number, y: number) => {
    if (!rough) return false;
    const dl = x - x0;
    const dr = x1 - 1 - x;
    const d = Math.min(dl, dr);
    if (d > 6) return false;
    return h2(Math.floor(y / 5), d, seed) * 6 > d + (y - c.rTop) / (c.base - c.rTop) * 3;
  };
  // rock mass above
  for (let x = x0; x < x1; x++) {
    const te = topEdge(x);
    const lp = lip(x);
    for (let y = te; y < lp; y++) {
      if (erode(x, y)) continue;
      if (outside) {
        // the hill above the crag: scrub along the lip, bare rock further in (the cave roof)
        const t = (y - te) / Math.max(1, lp - te) + (vn(x, y, 6, seed + 6) - 0.5) * 0.5;
        if (t > 0.5) {
          const g = mat('#7a7a42');
          const v = 2.1 + (vn(x * 2, y * 2, 4, seed) - 0.5) * 1.3;
          s.p(x, y, tone(vn(x, y, 7, seed + 3) > 0.6 ? mat('#4e5e34') : g, v, x, y));
        } else {
          const v = 1 + t * 1.6 + (fn(x, y, 6, seed + 2) - 0.5) * 0.9;
          s.p(x, y, tone(mat('#5a5448'), v, x, y));
        }
      } else {
        const t = (y - te) / Math.max(1, lp - te);
        const lump = vn(x, y, 6, seed + 2);
        const lumpL = vn(x - 2, y - 2, 6, seed + 2);
        const v = 1.1 + t * 0.6 + (lump - 0.5) * 1.2 + (lump - lumpL) * 5 + (y === te ? 0.8 : 0);
        s.p(x, y, tone(dark, v, x, y));
      }
    }
  }
  // the face
  // facets: the face is broken into blocky buttresses and recesses, each lit differently
  const facets: { x: number; lit: number }[] = [];
  for (let x = x0, k = 0; x < x1; k++) {
    facets.push({ x, lit: (h2(k, 13, seed) - 0.5) * (outside ? 1.6 : 1) + (k % 2 ? 0.25 : -0.15) });
    x += 10 + Math.floor(h2(k, 14, seed) * (outside ? 18 : 12));
  }
  const facetAt = (x: number, y: number) => {
    const sh = Math.round((y - c.fTop) * 0.18 * (h2(Math.floor(x / 30), 15, seed) - 0.5));
    let f = facets[0];
    for (const ff of facets) if (ff.x <= x + sh) f = ff;
    return { f, edge: x + sh - f.x };
  };
  const ledgeY = [0.3, 0.55, 0.78].map((t, i) => c.fTop + Math.round(b.h * (t + (h2(i, 16, seed) - 0.5) * 0.12)));
  const faceTex = (x: number, y: number) => {
    const strata = Math.sin((y + fn(x, y, 22, seed) * 12) * 0.5) * 0.3;
    const pit = vn(x, y, 4, seed + 3) > 0.8 ? -0.9 : vn(x, y, 3, seed + 8) > 0.86 ? 0.7 : 0;
    const { f, edge } = facetAt(x, y);
    let v = 2.1 + strata + (fn(x, y, 9, seed + 1) - 0.5) * 0.8 + pit + f.lit;
    if (edge === 0 && h2(Math.floor(y / 7), f.x, seed) > 0.35) v = 0.7;
    else if (edge === 1) v += 0.7;
    for (const ly of ledgeY) {
      const yy = ly + Math.round((fn(x, ly, 16, seed) - 0.5) * 6);
      if (y === yy) v += 1.1;
      else if (y === yy + 1) v -= 0.9;
      else if (y === yy + 2) v -= 0.4;
    }
    return v;
  };
  for (let x = x0; x < x1; x++) {
    const lp = lip(x);
    for (let y = lp; y < c.base; y++) {
      if (erode(x, y)) continue;
      const fall = (y - lp) / Math.max(1, c.base - lp);
      let v = faceTex(x, y) + 0.2 - fall * 0.5;
      if (y < lp + 3) v -= 1.1 - (y - lp) * 0.3; // shadow under the lip
      s.p(x, y, tone(lime, v, x, y));
    }
  }
  // flowstone drapes: vertical folded curtains hanging from the lip
  const nDr = Math.round((c.FW / 10) * drapes);
  for (let k = 0; k < nDr; k++) {
    const cx = x0 + 4 + h2(k, 1, seed) * (c.FW - 8);
    const half = 3 + h2(k, 2, seed) * 7;
    const len = (0.35 + h2(k, 4, seed) * 0.65) * (c.base - c.fTop);
    const m = h2(k, 5, seed) > 0.55 ? flow2 : flow;
    for (let x = Math.floor(cx - half); x <= cx + half; x++) {
      if (x < x0 || x >= x1) continue;
      const u = (x - cx) / half;
      const lp = lip(x);
      const myLen = len * (1 - u * u * 0.5) + Math.sin(x * 0.9 + k) * 3;
      for (let y = lp; y < Math.min(c.base, lp + myLen); y++) {
        if (erode(x, y)) continue;
        const fold = Math.sin(x * 1.25 + k * 2) ;
        let v = 2.4 + fold * 0.7 - Math.abs(u) * 0.5 - ((y - lp) / myLen) * 0.3;
        if (fold > 0.85 && h2(x, y >> 2, seed) > 0.4) v = 3.7; // wet glint
        if (fold < -0.75) v -= 0.6; // furrow
        s.p(x, y, tone(m, v, x, y));
      }
      // rounded drip edge at the bottom
      const by = Math.round(lp + myLen);
      if (by < c.base) s.p(x, by, tone(m, 1.2, x, by));
    }
  }
  // stalactites along the lip
  for (let x = x0 + 1; x < x1 - 1; x++) {
    if (h2(x, 7, seed) < 0.72) continue;
    const len = 2 + Math.floor(h2(x, 8, seed) * (outside ? 3 : 9));
    const lp = lip(x);
    for (let i = 0; i < len; i++) {
      s.p(x, lp + i, tone(flow, 3 - i * 0.2, x, lp + i));
      if (i < len / 3) s.p(x + 1, lp + i, tone(flow, 1.8, x, lp + i));
    }
  }
  // natural iron seam (rust red, mottled, diagonal)
  if (o.vein !== undefined) {
    const vx = x0 + (o.vein as number) * T;
    const rust = mat('#9a4a2a');
    for (let y = c.fTop; y < c.base - 2; y++) {
      const cx = vx + (y - c.fTop) * 0.45 + Math.sin(y * 0.3) * 2;
      for (let x = Math.floor(cx - 3); x < cx + 3; x++) if (h2(x, y, seed + 11) > 0.25) s.p(x, y, tone(rust, 1.8 + (vn(x * 2, y, 4, seed) - 0.5) * 1.4 + (x < cx ? 0.4 : 0), x, y));
    }
  }
  // ochre marks in the furrows between drapes
  const marks = (o.marks as number) ?? 0;
  for (let k = 0; k < marks; k++) {
    const x = Math.round(x0 + 6 + h2(k, 21, seed) * (c.FW - 12));
    const y = Math.round(c.fTop + 8 + h2(k, 22, seed) * (b.h - 22));
    ochre(s, x, y, k, seed);
  }
  // sampling scar: pale stepped squares in the crust
  if (o.scar !== undefined) {
    const sx = x0 + (o.scar as number) * T + 2;
    const sy = c.fTop + Math.round(b.h * 0.35);
    const pale = mat('#ece6d8');
    for (let i = 0; i < 4; i++) {
      const xx = sx + i * 4;
      const yy = sy + i * 2;
      s.fill(xx, yy, 3, 3, pale, (x, y) => 3.4 - (y - yy) * 0.3 - (x - xx) * 0.1);
      s.p(xx + 1, yy + 2, tone(mat('#b0483a'), 2, 0, 0));
    }
    s.hl(sx - 1, sx + 16, sy - 1, tone(pale, 2.6, 0, 0));
    // sampler's notebook on a peg
    s.fill(sx + 18, sy + 2, 5, 6, mat('#d8a830'), (x) => 2.6 - (x - sx - 18) * 0.15);
    s.p(sx + 20, sy + 1, hex('#2a2a2a'));
  }
  // a niche (alcove), optionally fitted with the Archive's casts
  if (Array.isArray(o.niche)) {
    const [off, nw] = o.niche as number[];
    const nx = x0 + off * T;
    const nwp = nw * T;
    const top = c.fTop + Math.round(b.h * 0.25);
    for (let y = top; y < c.base - 2; y++)
      for (let x = nx; x < nx + nwp; x++) {
        const ux = (x - nx) / nwp - 0.5;
        const arch = top + Math.round(ux * ux * 22);
        if (y < arch) continue;
        s.p(x, y, tone(dark, 1.3 + (y - top) * 0.02 + (h2(x, y, 4) - 0.5) * 0.3, x, y));
      }
    if (o.casts) {
      const panel = mat('#c8bca4');
      const red = mat('#a83a2a');
      const p1 = nx + 4;
      const p2 = nx + nwp - 18;
      for (const px of [p1, p2]) s.fill(px, top + 10, 14, 18, panel, (x, y) => 2.6 + (fn(x, y, 6, seed) - 0.5) * 0.6 + (y === top + 10 ? 0.8 : 0));
      // the red ladder-like sign (La Pasiega cast)
      for (const dx of [3, 9]) s.vl(p1 + dx, top + 13, top + 25, tone(red, 2.2, 0, 0));
      for (let y = top + 14; y < top + 25; y += 3) s.hl(p1 + 4, p1 + 8, y, tone(red, 2, 0, 0));
      // the hand stencil half under white crust (Maltravieso cast)
      for (let y = top + 13; y < top + 26; y++)
        for (let x = p2 + 2; x < p2 + 12; x++) {
          const hx = x - (p2 + 7);
          const hy = y - (top + 20);
          const palm = hx * hx / 9 + hy * hy / 12 < 1;
          const finger = hy < -2 && hy > -7 && Math.abs(hx) < 4 && (hx + 8) % 2 === 0;
          if (!palm && !finger) {
            if (Math.abs(hx) < 6 && Math.abs(hy + 1) < 7) s.p(x, y, tone(red, 1.6 + h2(x, y, 9) * 0.6, x, y));
          }
          if (y > top + 20 && h2(x, y, 2) > 0.3) s.p(x, y, tone(mat('#ece8dc'), 3.2, x, y));
        }
      // small sample labels
      s.fill(p1 + 2, top + 30, 6, 2, mat('#f0ece0'), () => 3.4);
      s.fill(p2 + 2, top + 30, 6, 2, mat('#f0ece0'), () => 3.4);
    }
  }
  // foot of the wall: rubble and a damp dark margin
  for (let x = x0; x < x1; x++) {
    if (erode(x, c.base - 1)) continue;
    for (let y = c.base - 4; y < c.base; y++) if (h2(x, y, seed + 30) > 0.4) s.p(x, y, tone(outside ? lime : dark, 1.4 + (h2(x >> 1, y, seed) - 0.5) * 1.2, x, y));
  }
  if (outside) {
    // scrub and tufts along the top edge, lichen on the face
    for (let x = x0; x < x1; x++) {
      const lp = lip(x);
      if (h2(x, 40, seed) > 0.55) for (let k = 0; k < 3; k++) s.p(x, lp - 1 - k, tone(mat('#6a7a3a'), 2.6 - k * 0.4, x, k));
    }
    for (let i = 0; i < c.FW / 3; i++) {
      const x = x0 + Math.floor(h2(i, 41, seed) * c.FW);
      const y = c.fTop + Math.floor(h2(i, 42, seed) * b.h * 0.8);
      if (s.has(x, y)) s.p(x, y, tone(mat('#b8b07a'), 2.8, x, y));
    }
  }
  // the mouth: the inner cheek in shadow and a rock lip overhanging the cleft
  if (mouth) {
    const side = mouth === 'l' ? -1 : 1;
    const ex = side < 0 ? x0 : x1 - 1;
    for (let y = c.fTop; y < c.base; y++)
      for (let k = 0; k < 14; k++) {
        const x = ex - side * k;
        if (s.has(x, y)) s.tint(x, y, 1, 1, hex('#0e0a0c'), 0.6 * (1 - k / 14));
      }
    const lipTop = c.fTop - 6;
    const lipBot = c.fTop + Math.round(b.h * 0.42);
    for (let k = 1; k <= 15; k++) {
      const x = ex + side * k;
      const reach = lipBot - Math.round((k / 15) ** 1.6 * (lipBot - c.fTop - 4)) + Math.round((h2(k, 50, seed) - 0.5) * 4);
      for (let y = lipTop + Math.round(h2(k, 51, seed) * 3); y < reach; y++) {
        const under = y > reach - 5;
        s.p(x, y, under ? tone(mat('#2a2420'), 1 + (reach - y) * 0.2, x, y) : tone(lime, 1.7 + (fn(x, y, 6, seed) - 0.5) * 0.9 - k * 0.03, x, y));
      }
      for (let i = 0; i < 2 + (k % 3); i++) s.p(x, reach + i, tone(lime, 1.4, x, reach));
    }
  }
  // lit left edge, shadowed right edge
  s.tint(x0, c.fTop, 2, b.h, hex('#fff4d8'), 0.1);
  s.tint(x1 - 3, c.fTop, 3, b.h, hex('#140c10'), 0.3);
  s.outline(INK, 0.45);
  return s;
}

/**
 * Free-standing flowstone mass (the stalagmitic dome): lobed silhouette,
 * cloth-like folds in cream, honey and amber, red marks in the furrows.
 * opts: marks, lobes, scar (tile offset), amber (0–1).
 */
function flowstone(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = bctx(b, kit, env, 8, 18);
  const s = c.s;
  const o = b.opts ?? {};
  const seed = c.seed;
  const cream = mat('#e2d2ac');
  const honey = mat('#d8b070');
  const amber = mat('#b8844a');
  const amberAmt = (o.amber as number) ?? 0.35;
  const x0 = c.pad - 6;
  const x1 = c.pad + c.FW + 6;
  const lobes = (o.lobes as number) ?? Math.max(2, Math.round(c.FW / 22));
  const fullH = c.base - c.rTop + 4;
  const lobeH: number[] = [];
  for (let k = 0; k < lobes; k++) lobeH.push(0.55 + h2(k, 1, seed) * 0.45);
  // silhouette: a dome envelope with rounded lobes on top
  const topAt = (x: number) => {
    const u = (x - x0) / (x1 - x0);
    const env2 = Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2));
    let lobe = 0;
    for (let k = 0; k < lobes; k++) {
      const du = (u - (k + 0.5) / lobes) / (0.62 / lobes);
      if (Math.abs(du) < 1) lobe = Math.max(lobe, lobeH[k] * Math.sqrt(1 - du * du));
    }
    return Math.round(c.base - fullH * env2 * (0.45 + 0.55 * lobe) + (vn(x, 0, 4, seed) - 0.5) * 3);
  };
  for (let x = x0; x < x1; x++) {
    const top = topAt(x);
    const u = (x - x0) / (x1 - x0);
    for (let y = Math.max(0, top); y < c.base; y++) {
      const fy = (y - top) / Math.max(1, c.base - top);
      // cloth-like folds: broad, sinuous, deepening toward the foot
      const fold = Math.sin(x * 0.75 + Math.sin(y * 0.06 + x * 0.04) * 2.4);
      const streak = vn(x * 0.7, y * 0.12, 9, seed + 4);
      const m = streak < amberAmt * 0.6 ? amber : streak < amberAmt ? honey : cream;
      let v = 2.35 + fold * 0.55 + (0.5 - u) * 1.1 + (fy < 0.1 ? 0.7 : 0) - fy * 0.55;
      if (fold > 0.92 && h2(x, y >> 1, seed) > 0.4) v = 3.9;
      if (fold < -0.82) v -= 0.6;
      s.p(x, y, tone(m, v, x, y));
    }
    // flared, rimstone foot
    for (let y = c.base - 4; y < c.base; y++) if (h2(x, y, seed + 7) > 0.15) s.p(x, y, tone(cream, 1.4 + (y - c.base + 4) * -0.1 + (h2(x, y, 3) - 0.5), x, y));
  }
  // red marks in the furrows: dot rows, short strokes, smears
  const marks = (o.marks as number) ?? 0;
  const red = mat('#9a2418');
  for (let k = 0; k < marks; k++) {
    let x = Math.round(x0 + 10 + h2(k, 31, seed) * (x1 - x0 - 20));
    // nudge into the nearest furrow
    for (let i = 0; i < 5 && Math.sin(x * 0.75) > -0.4; i++) x++;
    const top = topAt(x);
    const y = Math.round(top + 8 + h2(k, 32, seed) * (c.base - top - 16));
    if (y > c.base - 8) continue;
    const kind = Math.floor(h2(k, 33, seed) * 4);
    if (kind === 0) for (let i = 0; i < 4; i++) s.p(x, y + i * 3, tone(red, 2.2 + h2(i, k, seed) * 0.8, x, y));
    else if (kind === 1) for (let i = 0; i < 6; i++) s.p(x + (i > 3 ? 1 : 0), y + i, tone(red, 2 + (i % 2) * 0.5, x, y));
    else if (kind === 2) {
      s.fill(x - 1, y, 3, 3, red, (xx, yy) => 2.1 + (h2(xx, yy, 5) - 0.5));
      s.p(x, y + 3, tone(red, 1.8, 0, 0));
    } else ochre(s, x, y, k, seed + 5);
  }
  if (o.scar !== undefined) {
    const sx = c.pad + (o.scar as number) * T;
    const sy = c.base - 26;
    for (let i = 0; i < 3; i++) s.fill(sx + i * 4, sy + i * 2, 3, 3, mat('#f0ece0'), (x, y) => 3.4 - (y - sy - i * 2) * 0.3);
  }
  s.outline(INK, 0.45);
  return s;
}

/**
 * Rock mass seen from above (the solid rock between chambers): lumpy, dark,
 * with an eroded outline and an optional low face. opts: tone, face (px).
 */
function rockMass(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = bctx(b, kit, env, 3, 6);
  const s = c.s;
  const seed = c.seed;
  const dark = mat(((b.opts?.tone as string) ?? '#4a3e36'));
  const x0 = c.pad - 3;
  const x1 = c.pad + c.FW + 3;
  const top0 = c.rTop - 4;
  const inside = (x: number, y: number) => {
    const ex = Math.min(x - x0, x1 - 1 - x);
    const ey = Math.min(y - top0, c.fTop - 1 - y);
    const e = Math.min(ex, ey);
    return e > fn(x, y, 9, seed) * 11 - 2;
  };
  for (let y = top0; y < c.fTop; y++)
    for (let x = x0; x < x1; x++) {
      if (!inside(x, y)) continue;
      const lump = vn(x, y, 6, seed + 2);
      const lumpL = vn(x - 2, y - 2, 6, seed + 2);
      let v = 1.5 + (lump - 0.5) * 1.4 + (lump - lumpL) * 6 + (h2(x, y, seed) - 0.5) * 0.3;
      if (!inside(x, y + 1)) v -= 0.6;
      if (!inside(x - 1, y) || !inside(x, y - 1)) v += 0.7;
      s.p(x, y, tone(dark, v, x, y));
    }
  // low face along the south edge
  for (let x = x0; x < x1; x++) {
    let ty = c.fTop - 1;
    while (ty > top0 && !inside(x, ty)) ty--;
    if (ty <= top0) continue;
    for (let y = ty + 1; y < Math.min(c.base, ty + 1 + b.h); y++) s.p(x, y, tone(dark, 1.6 - (y - ty) * 0.06 + (fn(x, y, 5, seed + 4) - 0.5) * 0.8, x, y));
  }
  s.outline(hex('#08060a'), 0.6);
  return s;
}

/* ---------------------------------- props ---------------------------------- */

function stalagmite(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const H = (c.o.h as number) ?? 14 + Math.floor(c.R.next() * 22);
  const n = (c.o.n as number) ?? 1 + Math.floor(c.R.next() * 2);
  const m = mat(((c.o.tone as string) ?? (c.R.next() > 0.5 ? '#d4bc90' : '#c8b088')));
  if (c.o.column) {
    // a floor-to-ceiling column: flared foot, waisted shaft, flaring into the dark above
    const cs = spr(26, H + 4);
    const base = cs.h - 1;
    for (let y = 0; y < H; y++) {
      const t = y / H;
      const w = 3.2 + (1 - t) ** 3 * 7 + t ** 4 * 8 + Math.sin(y * 0.5) * 0.5;
      for (let x = Math.floor(13 - w); x <= 13 + w; x++) {
        const u = (x + 0.5 - 13) / w;
        const fold = Math.sin(x * 1.3 + y * 0.05);
        let v = 2.3 - u * 1 + fold * 0.35 - t * 0.5;
        if (fold > 0.9 && h2(x, y >> 1, c.seed) > 0.5) v = 3.6;
        cs.p(x, base - y, tone(m, v, x, y));
      }
    }
    // fade into the dark at the top
    cs.tint(0, 0, 26, 12, hex('#141010'), (_x, y) => 0.8 - y * 0.06);
    cs.ellipse(13, cs.h - 2, 9, 2, (x, y) => tone(mat('#6a6458'), 1.5 + (x < 13 ? 0.6 : 0), x, y));
    return one(cs, 0.4);
  }
  const s = spr(20, H + 4);
  for (let k = 0; k < n; k++) {
    const hh = k === 0 ? H : Math.round(H * (0.35 + c.R.next() * 0.35));
    const cx = 10 + (k === 0 ? 0 : (k % 2 ? -5 : 5) + Math.round((c.R.next() - 0.5) * 2));
    const base = s.h - 1 - (k === 0 ? 0 : 1);
    const bw = 3 + hh * 0.12;
    for (let y = 0; y < hh; y++) {
      const t = y / hh;
      const w = Math.max(0.6, bw * (1 - t) ** 0.8 + Math.sin(y * 0.7 + k) * 0.4);
      for (let x = Math.floor(cx - w); x <= cx + w; x++) {
        const u = (x + 0.5 - cx) / w;
        const ring = y % 5 === 0 ? -0.3 : 0;
        s.p(x, base - y, tone(m, 2.3 - u * 0.9 + ring + (t > 0.85 ? 0.6 : 0), x, y));
      }
    }
    s.p(Math.round(cx - 1), base - hh + 2, tone(m, 3.8, 0, 0));
  }
  // drip pool at the foot
  s.ellipse(10, s.h - 2, 5, 1.5, (x, y) => tone(mat('#6a6458'), 1.6 + (x < 10 ? 0.6 : 0), x, y));
  return one(s, 0.4);
}

function rail(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const w = ((c.o.w as number) ?? 3) * T;
  const s = spr(w, 18, w / 2);
  const steel: Mat = mat((c.o.color as string) ?? '#6a6e78');
  for (let x = 1; x < w - 1; x += 8) s.fill(x, 4, 2, 14, steel, (xx) => (xx === x ? 3 : 1.6));
  s.fill(w - 3, 4, 2, 14, steel, (xx) => (xx === w - 3 ? 3 : 1.6));
  s.hl(0, w - 1, 3, tone(steel, 3.3, 0, 0));
  s.hl(0, w - 1, 4, tone(steel, 1.6, 0, 0));
  s.hl(0, w - 1, 10, tone(steel, 2.6, 0, 0));
  return one(s, 0.35);
}

function caveGate(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(20, 34);
  const steel = mat('#3a3e46');
  const flip = !!c.o.flip;
  // a barred gate leaf swung back against the rock (drawn foreshortened)
  for (let i = 0; i < 6; i++) {
    const x = flip ? 17 - i * 2 : 2 + i * 2;
    const y0 = 4 + i;
    s.vl(x, y0, 32 - i, tone(steel, 2.4 - i * 0.1, 0, 0));
  }
  s.line(flip ? 18 : 1, 4, flip ? 7 : 12, 9, tone(steel, 3, 0, 0));
  s.line(flip ? 18 : 1, 18, flip ? 7 : 12, 20, tone(steel, 2.6, 0, 0));
  s.line(flip ? 18 : 1, 32, flip ? 7 : 12, 27, tone(steel, 2, 0, 0));
  s.fill(flip ? 17 : 0, 2, 3, 32, steel, (x) => 1.6 + (x === (flip ? 17 : 0) ? 1 : 0));
  return one(s, 0.35);
}

registerBuilding('cave-wall', caveWall);
registerBuilding('flowstone', flowstone);
registerBuilding('rock-mass', rockMass);
registerProp('cave-gate', { fw: 1, fd: 1, solid: true, layer: 'object', note: 'steel cave gate swung open: opts {flip}', kits: '*' }, caveGate);
registerProp('stalagmite', { fw: 1, fd: 1, solid: true, layer: 'object', note: 'stalagmite (cluster): opts {h, n, tone}', kits: '*' }, stalagmite);
registerProp('rail', { fw: 3, fd: 1, solid: false, layer: 'object', note: 'steel walkway railing: opts {w (tiles), color}', kits: '*' }, rail);

export type { RGB };
