import { PixBuf } from './pixbuf';
import { RGB, hex, shade, mix } from './color';
import type { Look, HatKind, PropKind } from '../content/types';

/**
 * Parametric sprite painter. Characters are assembled from part masks, lit
 * from the upper-left with hue-shifted ramps, then given selective outlines
 * (each outline pixel is a deep shade of the colour it borders, not black).
 */

type Part = { id: number; color: RGB; pts: Set<number> };

class Rig {
  w: number;
  h: number;
  parts: Part[] = [];
  owner: Int16Array;
  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.owner = new Int16Array(w * h).fill(-1);
  }
  part(color: RGB): Part {
    const p = { id: this.parts.length, color, pts: new Set<number>() };
    this.parts.push(p);
    return p;
  }
  set(p: Part, x: number, y: number) {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const k = y * this.w + x;
    const prev = this.owner[k];
    if (prev >= 0) this.parts[prev].pts.delete(k);
    this.owner[k] = p.id;
    p.pts.add(k);
  }
  erase(x: number, y: number) {
    const k = y * this.w + x;
    const prev = this.owner[k];
    if (prev >= 0) this.parts[prev].pts.delete(k);
    this.owner[k] = -1;
  }
  rect(p: Part, x: number, y: number, w: number, h: number) {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.set(p, xx, yy);
  }
  disc(p: Part, cx: number, cy: number, r: number, clip?: (x: number, y: number) => boolean) {
    for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++)
      for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
        const dx = x + 0.5 - cx;
        const dy = y + 0.5 - cy;
        if (dx * dx + dy * dy <= r * r && (!clip || clip(x, y))) this.set(p, x, y);
      }
  }
  poly(p: Part, pts: [number, number][]) {
    let minY = Infinity;
    let maxY = -Infinity;
    pts.forEach(([, y]) => ((minY = Math.min(minY, y)), (maxY = Math.max(maxY, y))));
    for (let y = Math.floor(minY); y <= maxY; y++) {
      const xs: number[] = [];
      const yc = y + 0.5;
      for (let i = 0; i < pts.length; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[(i + 1) % pts.length];
        if ((y0 <= yc && y1 > yc) || (y1 <= yc && y0 > yc)) xs.push(x0 + ((yc - y0) / (y1 - y0)) * (x1 - x0));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.set(p, x, y);
    }
  }
  line(p: Part, x0: number, y0: number, x1: number, y1: number, thick = 1) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n;
      const y = y0 + ((y1 - y0) * i) / n;
      for (let t = 0; t < thick; t++) this.set(p, x + t, y);
    }
  }
  has(p: Part, x: number, y: number) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return false;
    return this.owner[y * this.w + x] === p.id;
  }
  /** Rasterise with directional lighting and selective outline. */
  render(opts: { flat?: Set<number>; noOutline?: boolean; light?: number } = {}): PixBuf {
    const b = new PixBuf(this.w, this.h);
    for (const p of this.parts) {
      const lit = shade(p.color, 1, 8);
      const dk = shade(p.color, -1, 10);
      const dk2 = shade(p.color, -2, 12);
      for (const k of p.pts) {
        const x = k % this.w;
        const y = (k / this.w) | 0;
        let c = p.color;
        if (!opts.flat?.has(p.id)) {
          const ul = !this.has(p, x - 1, y - 1) && (!this.has(p, x, y - 1) || !this.has(p, x - 1, y));
          const dr = !this.has(p, x + 1, y + 1) || !this.has(p, x + 1, y);
          const dr2 = p.pts.size > 30 && (!this.has(p, x + 2, y) || !this.has(p, x, y + 2));
          if (dr) c = dk;
          else if (dr2) c = mix(p.color, dk, 0.5);
          if (ul && !dr) c = lit;
          if (!this.has(p, x, y + 1) && !this.has(p, x + 1, y)) c = dk2;
        }
        b.px(x, y, c);
      }
    }
    if (!opts.noOutline) {
      const marks: [number, number, RGB][] = [];
      for (let y = 0; y < this.h; y++)
        for (let x = 0; x < this.w; x++) {
          if (this.owner[y * this.w + x] >= 0) continue;
          let best: Part | null = null;
          for (const [dx, dy] of [[0, 1], [-1, 0], [1, 0], [0, -1]]) {
            const xx = x + dx;
            const yy = y + dy;
            if (xx < 0 || yy < 0 || xx >= this.w || yy >= this.h) continue;
            const o = this.owner[yy * this.w + xx];
            if (o >= 0) {
              best = this.parts[o];
              break;
            }
          }
          if (best) marks.push([x, y, shade(best.color, -3, 14)]);
        }
      // darken outlines further toward a common ink so silhouettes read
      const ink: RGB = [26, 20, 38];
      for (const [x, y, c] of marks) b.px(x, y, mix(c, ink, 0.55));
    }
    return b;
  }
}

/* ------------------------------------------------------------------ */
/* Player — the Apprentice (side view, facing right)                    */
/* ------------------------------------------------------------------ */

export const APPRENTICE = {
  cloak: hex('#2f6e78'),
  trim: hex('#e2b25c'),
  scarf: hex('#b23a44'),
  skin: hex('#f2c8a0'),
  hair: hex('#3b2418'),
  trousers: hex('#3b3554'),
  boots: hex('#6a4430'),
  satchel: hex('#8f5c3a'),
};

/** frame: 0 stand, 1 step, 2 pass, 3 step (other leg). flutter: scarf phase. */
export function paintApprentice(frame: number, flutter: number, moving: boolean): PixBuf {
  const P = APPRENTICE;
  const r = new Rig(22, 26);
  const ox = 9; // body anchor
  const bob = frame === 1 || frame === 3 ? 1 : 0;
  const legs = r.part(P.trousers);
  const boots = r.part(P.boots);
  const satchel = r.part(P.satchel);
  const cloak = r.part(P.cloak);
  const trim = r.part(P.trim);
  const scarf = r.part(P.scarf);
  const skin = r.part(P.skin);
  const hair = r.part(P.hair);
  const eye = r.part(hex('#241a30'));

  // legs
  const swing = [0, 2, 0, -2][frame];
  const legY0 = 18 + bob;
  r.line(legs, ox + 1, legY0, ox + 1 - swing, 23, 2);
  r.line(legs, ox + 3, legY0, ox + 3 + swing, 23, 2);
  // boots (pointing right)
  r.rect(boots, ox + 1 - swing - 0, 23, 3, 2);
  r.rect(boots, ox + 3 + swing, 23, 3, 2);

  // satchel behind
  r.rect(satchel, ox - 2, 13 + bob, 3, 4);

  // cloak body
  const hem = 20 + bob + (moving ? (frame % 2) : 0);
  r.poly(cloak, [
    [ox, 9 + bob],
    [ox + 6, 9 + bob],
    [ox + 7.5, hem],
    [ox - 2.5 - (moving ? 1 : 0), hem],
  ]);
  // hem trim
  for (let x = ox - 3; x <= ox + 8; x++) if (r.has(cloak, x, hem - 1)) r.set(trim, x, hem - 1);
  // front closure
  r.line(trim, ox + 5, 11 + bob, ox + 6, hem - 2);
  // arm (front) — swings opposite to front leg
  const arm = [0, -1, 0, 1][frame];
  r.line(cloak, ox + 3, 11 + bob, ox + 3 + arm, 16 + bob, 2);
  r.set(skin, ox + 3 + arm, 17 + bob);
  r.set(skin, ox + 4 + arm, 17 + bob);
  // strap
  r.line(satchel, ox + 5, 10 + bob, ox, 14 + bob);

  // head: hood + face
  const hx = ox + 3.4;
  const hy = 5.2 + bob;
  r.disc(cloak, hx, hy, 4.7);
  r.disc(skin, hx + 1.6, hy + 0.9, 3.1, (x) => x >= Math.round(hx + 0.4));
  // hair fringe under the hood rim
  r.set(hair, Math.round(hx + 0.6), Math.round(hy - 1.6));
  r.set(hair, Math.round(hx + 1.6), Math.round(hy - 1.9));
  r.set(hair, Math.round(hx + 0.4), Math.round(hy - 0.6));
  // hood rim overhang
  for (let x = Math.round(hx); x <= Math.round(hx + 3.8); x++) r.set(cloak, x, Math.round(hy - 2.6));
  // eye
  r.set(eye, Math.round(hx + 2.7), Math.round(hy + 0.1));

  // scarf: wraps the neck and streams behind
  r.rect(scarf, ox + 0, 8 + bob, 6, 2);
  const len = moving ? 7 : 4;
  for (let i = 0; i < len; i++) {
    const x = ox - 1 - i;
    const y = 9 + bob + Math.round(Math.sin(flutter + i * 0.9) * (moving ? 1.1 : 0.6) + i * (moving ? 0.25 : 0.75));
    r.set(scarf, x, y);
    if (i < len - 2) r.set(scarf, x, y + 1);
  }
  return r.render({ flat: new Set([eye.id]) });
}

/* ------------------------------------------------------------------ */
/* NPCs (front view)                                                    */
/* ------------------------------------------------------------------ */

function hatOn(r: Rig, hat: HatKind, look: Look, hx: number, hy: number, hairPart: Part, robe: RGB, trimC: RGB) {
  const hair = hairPart;
  switch (hat) {
    case 'hood': {
      const p = r.part(robe);
      r.disc(p, hx, hy - 0.3, 4.6, (x, y) => !(y >= hy - 1.5 && y <= hy + 3 && Math.abs(x + 0.5 - hx) < 3));
      r.rect(p, Math.round(hx - 5), Math.round(hy + 2), 2, 4);
      r.rect(p, Math.round(hx + 3), Math.round(hy + 2), 2, 4);
      break;
    }
    case 'turban': {
      const p = r.part(hex('#efe6d2'));
      r.disc(p, hx, hy - 2.2, 4.2, (_x, y) => y <= hy - 1);
      const t = r.part(trimC);
      for (let x = Math.round(hx - 3); x <= Math.round(hx + 3); x++) r.set(t, x, Math.round(hy - 2 + ((x % 2) ? 0 : -1)));
      break;
    }
    case 'cap': {
      const p = r.part(trimC);
      r.rect(p, Math.round(hx - 3), Math.round(hy - 4), 7, 2);
      break;
    }
    case 'crown': {
      const p = r.part(hex('#e8c050'));
      r.rect(p, Math.round(hx - 3), Math.round(hy - 4), 7, 2);
      for (const dx of [-3, 0, 3]) r.set(p, Math.round(hx + dx), Math.round(hy - 5));
      const g = r.part(hex('#c8463a'));
      r.set(g, Math.round(hx), Math.round(hy - 3.5));
      break;
    }
    case 'veil': {
      const p = r.part(hex(look.trim));
      r.disc(p, hx, hy - 0.5, 4.5, (x, y) => !(y >= hy - 2 && Math.abs(x + 0.5 - hx) < 3));
      r.poly(p, [[hx - 4.5, hy], [hx - 2.5, hy], [hx - 3, hy + 9], [hx - 6, hy + 9]]);
      r.poly(p, [[hx + 2.5, hy], [hx + 4.5, hy], [hx + 6, hy + 9], [hx + 3, hy + 9]]);
      break;
    }
    case 'helmet': {
      const p = r.part(hex('#9aa3ad'));
      r.disc(p, hx, hy - 1.2, 4.2, (_x, y) => y <= hy - 1);
      r.rect(p, Math.round(hx), Math.round(hy - 1), 1, 3);
      break;
    }
    case 'topknot': {
      r.disc(hair, hx, hy - 5, 1.8);
      const t = r.part(trimC);
      r.set(t, Math.round(hx), Math.round(hy - 3.6));
      break;
    }
    case 'feather': {
      const band = r.part(trimC);
      r.rect(band, Math.round(hx - 3), Math.round(hy - 3), 7, 1);
      const f1 = r.part(hex('#2f9a6a'));
      const f2 = r.part(hex('#e0b040'));
      r.line(f1, Math.round(hx - 1), Math.round(hy - 4), Math.round(hx - 2), Math.round(hy - 9));
      r.line(f2, Math.round(hx + 1), Math.round(hy - 4), Math.round(hx + 2), Math.round(hy - 8));
      r.line(f1, Math.round(hx), Math.round(hy - 4), Math.round(hx), Math.round(hy - 10));
      break;
    }
    case 'brimmed': {
      const p = r.part(hex('#6a5038'));
      r.rect(p, Math.round(hx - 5), Math.round(hy - 3), 11, 1);
      r.rect(p, Math.round(hx - 2), Math.round(hy - 6), 5, 3);
      break;
    }
    case 'tophat': {
      const p = r.part(hex('#2a2630'));
      r.rect(p, Math.round(hx - 4), Math.round(hy - 3), 9, 1);
      r.rect(p, Math.round(hx - 2), Math.round(hy - 9), 5, 6);
      const b = r.part(trimC);
      r.rect(b, Math.round(hx - 2), Math.round(hy - 5), 5, 1);
      break;
    }
    case 'scarf': {
      const p = r.part(hex(look.trim));
      r.disc(p, hx, hy - 0.6, 4.3, (_x, y) => y <= hy - 1.5);
      r.rect(p, Math.round(hx - 4), Math.round(hy - 1), 1, 4);
      r.rect(p, Math.round(hx + 4), Math.round(hy - 1), 1, 4);
      break;
    }
    case 'wrap': {
      const p = r.part(hex(look.trim));
      r.disc(p, hx, hy - 3, 4.2, (_x, y) => y <= hy - 1.5);
      r.disc(p, hx + 2, hy - 6, 2.2);
      break;
    }
    default:
      break;
  }
}

function propOn(r: Rig, prop: PropKind, x: number, y: number, bob: number) {
  const wood = hex('#7a5232');
  switch (prop) {
    case 'staff': {
      const p = r.part(wood);
      r.line(p, x, y - 12 + bob, x, y + 8);
      break;
    }
    case 'spear': {
      const p = r.part(wood);
      r.line(p, x, y - 12 + bob, x, y + 8);
      const t = r.part(hex('#b8c0c8'));
      r.set(t, x, y - 13 + bob);
      r.set(t, x, y - 14 + bob);
      r.set(t, x - 1, y - 12 + bob);
      r.set(t, x + 1, y - 12 + bob);
      break;
    }
    case 'scroll': {
      const p = r.part(hex('#efe0b8'));
      r.rect(p, x - 1, y - 1, 3, 3);
      break;
    }
    case 'tablet': {
      const p = r.part(hex('#b8946a'));
      r.rect(p, x - 1, y - 2, 3, 4);
      break;
    }
    case 'book': {
      const p = r.part(hex('#8a2f38'));
      r.rect(p, x - 1, y - 2, 3, 4);
      break;
    }
    case 'basket': {
      const p = r.part(hex('#b08a4a'));
      r.rect(p, x - 2, y, 5, 3);
      break;
    }
    case 'lamp': {
      const p = r.part(hex('#d8a040'));
      r.rect(p, x - 1, y + 1, 3, 2);
      const f = r.part(hex('#fff0a0'));
      r.set(f, x, y);
      break;
    }
    case 'brush':
    case 'quill': {
      const p = r.part(prop === 'quill' ? hex('#f0f0e8') : wood);
      r.line(p, x, y - 4, x + 1, y + 1);
      break;
    }
    case 'sickle': {
      const p = r.part(hex('#b8c0c8'));
      r.set(p, x, y - 3);
      r.set(p, x + 1, y - 3);
      r.set(p, x + 2, y - 2);
      r.set(p, x + 2, y - 1);
      const h = r.part(wood);
      r.line(h, x, y - 2, x, y + 1);
      break;
    }
    case 'pick': {
      const h = r.part(wood);
      r.line(h, x, y - 4, x, y + 3);
      const p = r.part(hex('#9aa3ad'));
      r.line(p, x - 2, y - 4, x + 2, y - 4);
      break;
    }
  }
}

/** frame: 0/1 breathing, 2 blink, 3 speaking gesture. gaze: -1 left, 0 ahead, 1 right. */
export function paintNpc(look: Look, frame: number, gaze = 0): PixBuf {
  const r = new Rig(20, 30);
  const robe = hex(look.robe);
  const trimC = hex(look.trim);
  const skinC = hex(look.skin);
  const hairC = look.elder ? hex('#c8c4c0') : hex(look.hair);
  const bob = frame === 1 ? 1 : 0;
  const cx = 10;
  const top = 6;

  const legs = r.part(shade(robe, -2));
  const robeP = r.part(robe);
  const trimP = r.part(trimC);
  const skin = r.part(skinC);
  const hair = r.part(hairC);
  const eye = r.part(hex('#241a30'));

  // Body type follows what the person carries and wears.
  const body: 'robe' | 'tunic' | 'coat' | 'gown' =
    look.hat === 'helmet' || look.prop === 'spear' || look.prop === 'pick' || look.prop === 'sickle'
      ? 'tunic'
      : look.hat === 'tophat' || look.hat === 'brimmed'
        ? 'coat'
        : look.hat === 'veil' || look.hat === 'scarf' || look.hat === 'wrap'
          ? 'gown'
          : 'robe';
  const hemY = body === 'tunic' ? top + 17 : body === 'coat' ? top + 19 : top + 22;
  const hemW = body === 'gown' ? 6.5 : body === 'tunic' ? 4.5 : 5.5;
  if (body === 'tunic' || body === 'coat') {
    const trousers = r.part(mix(robe, hex('#2a2430'), 0.65));
    r.rect(trousers, cx - 3, hemY, 2, top + 22 - hemY);
    r.rect(trousers, cx + 1, hemY, 2, top + 22 - hemY);
  }
  // feet
  r.rect(legs, cx - 3, top + 22, 2, 2);
  r.rect(legs, cx + 1, top + 22, 2, 2);
  // body
  r.poly(robeP, [
    [cx - 3.5, top + 9 + bob],
    [cx + 3.5, top + 9 + bob],
    [cx + hemW, hemY],
    [cx - hemW, hemY],
  ]);
  if (body === 'coat') {
    // open front below the waist, with lapels
    for (let y = top + 15; y < hemY; y++) r.erase(cx, y);
    r.line(trimP, cx - 2, top + 9 + bob, cx, top + 13 + bob);
    r.line(trimP, cx + 2, top + 9 + bob, cx, top + 13 + bob);
    r.set(trimP, cx - 1, top + 15 + bob);
    r.set(trimP, cx - 1, top + 17 + bob);
  }
  // trim: hem, belt and centre line
  const beltY = body === 'gown' ? top + 13 + bob : top + 14 + bob;
  for (let x = cx - 7; x <= cx + 7; x++) {
    if (r.has(robeP, x, hemY - 1)) r.set(trimP, x, hemY - 1);
    if (body === 'gown' && r.has(robeP, x, hemY - 3) && x % 2 === 0) r.set(trimP, x, hemY - 3);
    if (body !== 'coat' && r.has(robeP, x, beltY)) r.set(trimP, x, beltY);
  }
  if (body === 'robe' || body === 'tunic') r.line(trimP, cx, top + 9 + bob, cx, top + 13 + bob);
  // sleeves + hands (frame 3 raises the near hand, as if speaking)
  const speak = frame === 3;
  r.line(robeP, cx - 4, top + 10 + bob, cx - 5, top + 15 + bob, 2);
  r.rect(skin, cx - 5, top + 16 + bob, 2, 1);
  if (speak && gaze !== 0) {
    const sx = gaze > 0 ? 1 : -1;
    r.line(robeP, cx + 3 * sx, top + 10, cx + 6 * sx, top + 8, 2);
    r.rect(skin, cx + (sx > 0 ? 7 : -8), top + 6, 2, 2);
  } else {
    r.line(robeP, cx + 3, top + 10 + bob, cx + 4, top + 15 + bob, 2);
    r.rect(skin, cx + 4, top + 16 + bob, 2, 1);
  }
  // neck
  r.rect(skin, cx - 1, top + 8 + bob, 2, 1);
  // head
  const hx = cx;
  const hy = top + 4 + bob;
  r.disc(skin, hx, hy, 3.6);
  // hair: cap over top and sides
  if (look.hat !== 'helmet' && look.hat !== 'turban' && look.hat !== 'hood' && look.hat !== 'veil' && look.hat !== 'scarf' && look.hat !== 'wrap') {
    r.disc(hair, hx, hy - 0.6, 3.9, (_x, y) => y <= hy - 1.6);
    r.set(hair, Math.round(hx - 4), Math.round(hy - 1));
    r.set(hair, Math.round(hx + 3), Math.round(hy - 1));
    r.set(hair, Math.round(hx - 4), Math.round(hy));
    r.set(hair, Math.round(hx + 3), Math.round(hy));
  }
  if (look.elder) {
    // beard / grey hair hint
    r.set(hair, Math.round(hx - 1), Math.round(hy + 3));
    r.set(hair, Math.round(hx), Math.round(hy + 3));
  }
  hatOn(r, look.hat || 'none', look, hx, hy, hair, robe, trimC);
  // eyes (blink on frame 2)
  if (frame !== 2) {
    const g = gaze > 0 ? 1 : 0;
    const gl = gaze < 0 ? -1 : 0;
    r.set(eye, Math.round(hx - 2) + g + gl, Math.round(hy));
    r.set(eye, Math.round(hx + 1) + g + gl, Math.round(hy));
  }
  if (speak) {
    const mouth = r.part(shade(skinC, -2));
    r.set(mouth, Math.round(hx - 1) + (gaze > 0 ? 1 : gaze < 0 ? -1 : 0), Math.round(hy + 2));
  }
  propOn(r, look.prop || 'none', cx + 6, top + 15, bob);
  return r.render({ flat: new Set([eye.id]) });
}

/* ------------------------------------------------------------------ */
/* Portraits (32×32) for dialogue boxes                                 */
/* ------------------------------------------------------------------ */

export function paintPortrait(look: Look): PixBuf {
  const r = new Rig(32, 32);
  const skinC = hex(look.skin);
  const hairC = look.elder ? hex('#c8c4c0') : hex(look.hair);
  const robe = hex(look.robe);
  const trimC = hex(look.trim);
  const robeP = r.part(robe);
  const trimP = r.part(trimC);
  const skin = r.part(skinC);
  const hair = r.part(hairC);
  const cx = 16;
  const cy = 14;
  // shoulders
  r.poly(robeP, [[4, 32], [8, 24], [24, 24], [28, 32]]);
  r.line(trimP, 12, 24, 16, 30, 1);
  r.line(trimP, 20, 24, 16, 30, 1);
  // neck
  r.rect(skin, 13, 21, 6, 4);
  // face
  for (let y = 4; y < 24; y++)
    for (let x = 6; x < 26; x++) {
      const dx = (x + 0.5 - cx) / 7.2;
      const dy = (y + 0.5 - cy) / 8.6;
      if (dx * dx + dy * dy <= 1) r.set(skin, x, y);
    }
  const covered = look.hat === 'turban' || look.hat === 'helmet' || look.hat === 'hood' || look.hat === 'veil' || look.hat === 'scarf' || look.hat === 'wrap';
  if (!covered) {
    for (let y = 3; y < 12; y++)
      for (let x = 6; x < 26; x++) {
        const dx = (x + 0.5 - cx) / 8;
        const dy = (y + 0.5 - (cy - 1)) / 9.5;
        if (dx * dx + dy * dy <= 1 && (y < 8 || x < 9 || x > 22)) r.set(hair, x, y);
      }
    r.rect(hair, 7, 8, 2, 8);
    r.rect(hair, 23, 8, 2, 8);
  }
  if (look.elder) {
    for (let x = 11; x <= 21; x++) for (let y = 19; y <= 22 + (x > 13 && x < 19 ? 2 : 0); y++) r.set(hair, x, y);
  }
  // headwear
  const wear = (c: RGB) => r.part(c);
  switch (look.hat) {
    case 'hood': {
      const p = wear(robe);
      for (let y = 1; y < 26; y++)
        for (let x = 3; x < 29; x++) {
          const dx = (x + 0.5 - cx) / 11;
          const dy = (y + 0.5 - cy) / 12;
          const inFace = ((x + 0.5 - cx) / 6.6) ** 2 + ((y + 0.5 - (cy + 1.5)) / 8) ** 2 <= 1;
          if (dx * dx + dy * dy <= 1 && !inFace) r.set(p, x, y);
        }
      break;
    }
    case 'turban':
    case 'wrap': {
      const p = wear(look.hat === 'turban' ? hex('#efe6d2') : trimC);
      for (let y = 0; y < 10; y++) for (let x = 5; x < 27; x++) if (((x + 0.5 - cx) / 11) ** 2 + ((y + 0.5 - 9) / 9) ** 2 <= 1) r.set(p, x, y);
      const t = wear(look.hat === 'turban' ? trimC : shade(trimC, -1));
      for (let x = 6; x < 26; x++) r.set(t, x, 7 - Math.round(Math.abs(x - 16) / 5));
      break;
    }
    case 'veil':
    case 'scarf': {
      const p = wear(trimC);
      for (let y = 0; y < 32; y++)
        for (let x = 2; x < 30; x++) {
          const out = ((x + 0.5 - cx) / 10.5) ** 2 + ((y + 0.5 - cy) / 11.5) ** 2 <= 1;
          const inFace = ((x + 0.5 - cx) / 6.4) ** 2 + ((y + 0.5 - (cy + 1.5)) / 7.6) ** 2 <= 1;
          if ((out || (look.hat === 'veil' && y > 18 && (x < 9 || x > 23))) && !inFace) r.set(p, x, y);
        }
      break;
    }
    case 'helmet': {
      const p = wear(hex('#9aa3ad'));
      for (let y = 1; y < 12; y++) for (let x = 5; x < 27; x++) if (((x + 0.5 - cx) / 10.5) ** 2 + ((y + 0.5 - 11) / 10) ** 2 <= 1) r.set(p, x, y);
      r.rect(p, 15, 11, 2, 6);
      break;
    }
    case 'crown': {
      const p = wear(hex('#e8c050'));
      r.rect(p, 7, 3, 18, 3);
      for (const x of [7, 12, 16, 20, 24]) r.rect(p, x, 1, 1, 2);
      const g = wear(hex('#c8463a'));
      r.rect(g, 15, 4, 2, 1);
      break;
    }
    case 'cap': {
      const p = wear(trimC);
      r.rect(p, 7, 2, 18, 4);
      break;
    }
    case 'brimmed': {
      const p = wear(hex('#6a5038'));
      r.rect(p, 2, 6, 28, 2);
      r.rect(p, 9, 0, 14, 6);
      break;
    }
    case 'tophat': {
      const p = wear(hex('#2a2630'));
      r.rect(p, 4, 5, 24, 2);
      r.rect(p, 9, 0, 14, 5);
      break;
    }
    case 'topknot': {
      const p = wear(hairC);
      for (let y = 0; y < 5; y++) for (let x = 13; x < 19; x++) r.set(p, x, y);
      break;
    }
    case 'feather': {
      const band = wear(trimC);
      r.rect(band, 7, 5, 18, 2);
      const f = wear(hex('#2f9a6a'));
      r.line(f, 16, 4, 16, 0);
      r.line(f, 13, 4, 11, 0);
      const f2 = wear(hex('#e0b040'));
      r.line(f2, 19, 4, 21, 0);
      break;
    }
  }
  const base = r.render();
  // features drawn flat on top
  const ink: RGB = [36, 26, 48];
  const white: RGB = [240, 236, 226];
  const skinDk = shade(skinC, -1);
  const skinDk2 = shade(skinC, -2);
  base.px(12, 14, white);
  base.px(13, 14, ink);
  base.px(13, 13, ink);
  base.px(12, 13, ink);
  base.px(19, 14, ink);
  base.px(20, 14, white);
  base.px(19, 13, ink);
  base.px(20, 13, ink);
  // brows
  const brow = shade(hairC, -1);
  base.hline(11, 13, 11, brow);
  base.hline(19, 21, 11, brow);
  // nose & mouth
  base.px(16, 16, skinDk);
  base.px(16, 17, skinDk);
  base.px(17, 17, skinDk);
  base.hline(14, 18, 20, skinDk2);
  // cheek warmth
  base.px(10, 17, mix(skinC, hex('#e07060'), 0.3));
  base.px(22, 17, mix(skinC, hex('#e07060'), 0.3));
  return base;
}

/* ------------------------------------------------------------------ */
/* Minerva — the owl mentor                                              */
/* ------------------------------------------------------------------ */

export function paintOwl(frame: number): PixBuf {
  const r = new Rig(14, 14);
  const body = r.part(hex('#8a6a4a'));
  const belly = r.part(hex('#e8d2a8'));
  const face = r.part(hex('#f2e4c4'));
  const wing = r.part(hex('#6a4c34'));
  const beak = r.part(hex('#e8a040'));
  const eyes = r.part(hex('#f8d060'));
  const pupil = r.part(hex('#241a30'));
  const flap = frame % 2 === 1;
  r.disc(body, 7, 8, 4.6);
  r.disc(body, 7, 4.5, 3.6);
  // ear tufts
  r.set(body, 4, 1);
  r.set(body, 10, 1);
  r.disc(belly, 7, 9.5, 2.6);
  r.rect(face, 5, 3, 5, 3);
  r.set(eyes, 5, 4);
  r.set(eyes, 9, 4);
  r.set(pupil, 6, 4);
  r.set(pupil, 8, 4);
  r.set(beak, 7, 5);
  if (flap) {
    r.line(wing, 2, 7, 0, 4, 2);
    r.line(wing, 11, 7, 13, 4, 1);
  } else {
    r.line(wing, 2, 6, 2, 10, 2);
    r.line(wing, 11, 6, 11, 10, 1);
  }
  return r.render({ flat: new Set([pupil.id, eyes.id]) });
}

export function paintOwlPortrait(): PixBuf {
  const r = new Rig(32, 32);
  const body = r.part(hex('#8a6a4a'));
  const belly = r.part(hex('#e8d2a8'));
  const face = r.part(hex('#f2e4c4'));
  r.disc(body, 16, 21, 12);
  r.disc(body, 16, 13, 10);
  r.poly(body, [[6, 2], [11, 6], [7, 9]]);
  r.poly(body, [[26, 2], [21, 6], [25, 9]]);
  r.disc(face, 11.5, 13, 5);
  r.disc(face, 20.5, 13, 5);
  r.disc(belly, 16, 25, 7);
  const base = r.render();
  const gold = hex('#f8d060');
  const ink: RGB = [36, 26, 48];
  base.disc(11.5, 13, 3.2, gold);
  base.disc(20.5, 13, 3.2, gold);
  base.disc(12, 13, 1.6, ink);
  base.disc(21, 13, 1.6, ink);
  base.px(11, 12, [255, 255, 240]);
  base.px(20, 12, [255, 255, 240]);
  base.poly([[14.5, 16], [17.5, 16], [16, 20]], hex('#e8a040'));
  // breast speckles
  for (const [x, y] of [[13, 24], [16, 23], [19, 24], [14, 27], [18, 27]]) base.px(x, y, hex('#b89870'));
  return base;
}

/* ------------------------------------------------------------------ */
/* Station objects                                                     */
/* ------------------------------------------------------------------ */

/** A stone plinth with a floating relic. kind decides the relic. */
export function paintPlinth(stone: RGB): PixBuf {
  const r = new Rig(18, 14);
  const s = r.part(stone);
  r.rect(s, 3, 3, 12, 2);
  r.rect(s, 5, 5, 8, 6);
  r.rect(s, 2, 11, 14, 3);
  return r.render();
}

export function paintRelic(kind: 'source' | 'challenge' | 'seminar'): PixBuf {
  const r = new Rig(14, 14);
  if (kind === 'seminar') {
    // an open book, with a speech mark rising from each page: two voices
    const cover = r.part(hex('#7a2f3a'));
    const page = r.part(hex('#f4e8c8'));
    const ink = r.part(hex('#6a4a3a'));
    const voice = r.part(hex('#9ad0f0'));
    r.poly(cover, [[1, 8], [7, 9], [13, 8], [13, 12], [7, 13], [1, 12]]);
    r.poly(page, [[2, 7], [6.5, 8], [6.5, 11.5], [2, 10.5]]);
    r.poly(page, [[7.5, 8], [12, 7], [12, 10.5], [7.5, 11.5]]);
    r.line(ink, 3, 9, 5, 9.5);
    r.line(ink, 9, 9.5, 11, 9);
    r.rect(voice, 2, 2, 3, 2);
    r.set(voice, 3, 4);
    r.rect(voice, 9, 1, 3, 2);
    r.set(voice, 10, 3);
    return r.render({ flat: new Set([ink.id]) });
  }
  if (kind === 'source') {
    const paper = r.part(hex('#f0e0b4'));
    const rod = r.part(hex('#a8743a'));
    r.rect(paper, 3, 3, 8, 8);
    r.rect(rod, 2, 2, 10, 1);
    r.rect(rod, 2, 11, 10, 1);
    const ink = r.part(hex('#6a4a3a'));
    for (let y = 5; y <= 9; y += 2) r.line(ink, 4, y, 9 - (y % 3), y);
    return r.render({ flat: new Set([ink.id]) });
  }
  // hourglass for challenges
  const frame = r.part(hex('#c08a40'));
  const glass = r.part(hex('#bfe6f0'));
  const sand = r.part(hex('#f0c060'));
  r.rect(frame, 2, 1, 10, 2);
  r.rect(frame, 2, 11, 10, 2);
  r.poly(glass, [[3, 3], [11, 3], [7.5, 7], [6.5, 7]]);
  r.poly(glass, [[6.5, 7], [7.5, 7], [11, 11], [3, 11]]);
  r.poly(sand, [[5, 9], [9, 9], [11, 11], [3, 11]]);
  r.set(sand, 7, 7);
  r.set(sand, 7, 8);
  return r.render();
}

/** The Historian's Gate — an arch whose runes glow once it is unlocked. */
export function paintGate(stone: RGB, open: boolean, glow: RGB): PixBuf {
  const b = new PixBuf(40, 56);
  const dk = shade(stone, -1);
  const dk2 = shade(stone, -2);
  const lt = shade(stone, 1);
  // pillars
  b.rect(2, 14, 8, 40, stone);
  b.rect(30, 14, 8, 40, stone);
  b.rect(8, 14, 2, 40, dk);
  b.rect(36, 14, 2, 40, dk);
  b.rect(2, 14, 1, 40, lt);
  b.rect(30, 14, 1, 40, lt);
  // arch
  for (let y = 0; y < 20; y++)
    for (let x = 0; x < 40; x++) {
      const d = Math.hypot(x + 0.5 - 20, y + 0.5 - 20);
      if (d <= 19 && d >= 11 && y < 20) b.px(x, y, d > 17.5 ? lt : d < 12.5 ? dk : stone);
    }
  // keystone
  b.rect(17, 0, 6, 5, lt);
  b.rect(18, 1, 4, 3, open ? glow : dk);
  // base steps
  b.rect(0, 52, 40, 4, dk);
  b.rect(1, 52, 38, 1, stone);
  // inside the arch
  const inner = open ? glow : dk2;
  for (let y = 9; y < 52; y++)
    for (let x = 10; x < 30; x++) {
      const inArch = y >= 20 || Math.hypot(x + 0.5 - 20, y + 0.5 - 20) < 11;
      if (!inArch) continue;
      if (open) {
        const t = (y - 9) / 43;
        b.px(x, y, mix(glow, shade(glow, -2), t));
      } else b.px(x, y, inner);
    }
  // runes on pillars
  for (let i = 0; i < 5; i++) {
    const c = open ? shade(glow, 1) : dk2;
    b.rect(5, 20 + i * 7, 2, 3, c);
    b.rect(33, 20 + i * 7, 2, 3, c);
  }
  return b;
}
