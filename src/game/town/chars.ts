/**
 * Top-down chibi characters for the towns, generated from the content `Look`
 * (skin, robe, trim, hair, hat, prop, elder) so every investigation's people
 * work without hand-made sprites. Four directions; two idle and four walk
 * frames. Parts are lit from the upper left with hue-shifted ramps and get a
 * selective outline (each outline pixel is a deep shade of what it borders).
 */
import { hex, mix, shade, type RGB } from '../engine/color';
import { PixBuf } from '../engine/pixbuf';
import type { Look } from '../content/types';

export type Dir = 'down' | 'left' | 'right' | 'up';
export const DIRS: Dir[] = ['down', 'left', 'right', 'up'];
export const CW = 20;
export const CH = 30;
/** Feet row inside the cell. */
export const FOOT = 28;

type Part = { color: RGB; pts: Set<number>; flat?: boolean; glow?: boolean };

class Rig {
  parts: Part[] = [];
  owner = new Int16Array(CW * CH).fill(-1);
  part(color: RGB, flat = false): Part {
    const p: Part = { color, pts: new Set(), flat };
    this.parts.push(p);
    return p;
  }
  set(p: Part, x: number, y: number) {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= CW || y >= CH) return;
    const k = y * CW + x;
    const prev = this.owner[k];
    if (prev >= 0) this.parts[prev].pts.delete(k);
    this.owner[k] = this.parts.indexOf(p);
    p.pts.add(k);
  }
  rect(p: Part, x: number, y: number, w: number, h: number) {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.set(p, xx, yy);
  }
  ell(p: Part, cx: number, cy: number, rx: number, ry: number, clip?: (x: number, y: number) => boolean) {
    for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++)
      for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
        const dx = (x + 0.5 - cx) / rx;
        const dy = (y + 0.5 - cy) / ry;
        if (dx * dx + dy * dy <= 1 && (!clip || clip(x, y))) this.set(p, x, y);
      }
  }
  /** Trapezoid rows y0..y1 with x range lerped from [a0,b0] to [a1,b1]. */
  trap(p: Part, y0: number, y1: number, a0: number, b0: number, a1: number, b1: number) {
    for (let y = y0; y <= y1; y++) {
      const t = y1 === y0 ? 0 : (y - y0) / (y1 - y0);
      const a = Math.round(a0 + (a1 - a0) * t);
      const b = Math.round(b0 + (b1 - b0) * t);
      for (let x = a; x <= b; x++) this.set(p, x, y);
    }
  }
  line(p: Part, x0: number, y0: number, x1: number, y1: number) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) this.set(p, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n);
  }
  has(p: Part, x: number, y: number) {
    if (x < 0 || y < 0 || x >= CW || y >= CH) return false;
    return this.owner[y * CW + x] === this.parts.indexOf(p);
  }
  render(): { col: PixBuf; emi: PixBuf | null } {
    const b = new PixBuf(CW, CH);
    let emi: PixBuf | null = null;
    this.parts.forEach((p) => {
      const lit = shade(p.color, 1, 8);
      const dk = shade(p.color, -1, 10);
      const dk2 = shade(p.color, -2, 12);
      for (const k of p.pts) {
        const x = k % CW;
        const y = (k / CW) | 0;
        let c = p.color;
        if (!p.flat) {
          const ul = !this.has(p, x - 1, y) || !this.has(p, x, y - 1);
          const dr = !this.has(p, x + 1, y) || !this.has(p, x, y + 1);
          if (dr) c = dk;
          if (ul && !dr) c = lit;
          if (!this.has(p, x + 1, y) && !this.has(p, x, y + 1)) c = dk2;
        }
        b.px(x, y, c);
        if (p.glow) {
          if (!emi) emi = new PixBuf(CW, CH);
          emi.px(x, y, c);
        }
      }
    });
    const ink: RGB = [20, 14, 30];
    const marks: [number, number, RGB][] = [];
    for (let y = 0; y < CH; y++)
      for (let x = 0; x < CW; x++) {
        if (this.owner[y * CW + x] >= 0) continue;
        for (const [dx, dy] of [[0, 1], [-1, 0], [1, 0], [0, -1]]) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= CW || yy >= CH) continue;
          const o = this.owner[yy * CW + xx];
          if (o >= 0) {
            marks.push([x, y, mix(shade(this.parts[o].color, -3, 14), ink, 0.6)]);
            break;
          }
        }
      }
    for (const [x, y, c] of marks) b.px(x, y, c);
    return { col: b, emi };
  }
}

const EYE = hex('#241a30');

interface Pose {
  dir: Dir;
  frame: number;
  walking: boolean;
}

/** Body type follows what the person carries and wears. */
function bodyOf(look: Look): 'robe' | 'tunic' | 'coat' | 'gown' {
  if (look.hat === 'helmet' || look.prop === 'spear' || look.prop === 'pick' || look.prop === 'sickle') return 'tunic';
  if (look.hat === 'tophat' || look.hat === 'brimmed' || look.hat === 'cap') return 'coat';
  if (look.hat === 'veil' || look.hat === 'scarf' || look.hat === 'wrap') return 'gown';
  return 'robe';
}

export interface CharOpts {
  /** Extra accessories for the player. */
  player?: boolean;
}

/** Paint one frame. frame: 0–1 idle, 2–5 walk. */
export function paintChar(look: Look, dir: Dir, frame: number, opts: CharOpts = {}): { col: PixBuf; emi: PixBuf | null } {
  const flip = dir === 'right';
  const d: Dir = flip ? 'left' : dir;
  const walking = frame >= 2;
  const wf = walking ? frame - 2 : 0;
  const pose: Pose = { dir: d, frame: wf, walking };
  const r = new Rig();
  const robe = hex(look.robe);
  const trimC = hex(look.trim);
  const skinC = hex(look.skin);
  const hairC = look.elder ? hex('#c8c4c0') : hex(look.hair);
  const body = bodyOf(look);
  const bob = walking && (wf === 1 || wf === 3) ? -1 : 0;
  const breathe = !walking && frame === 1 ? 1 : 0;
  const hy = bob + breathe; // head offset
  const by = bob; // body offset

  const trouser = r.part(mix(robe, hex('#2a2430'), 0.6));
  const shoe = r.part(opts.player ? hex('#6a4430') : mix(robe, hex('#3a2a20'), 0.7));
  const robeP = r.part(robe);
  const robeDk = r.part(shade(robe, -1, 10));
  const trimP = r.part(trimC);
  const skin = r.part(skinC);
  const hair = r.part(hairC);
  const eye = r.part(EYE, true);
  const blush = r.part(mix(skinC, hex('#e05a5a'), 0.35), true);

  const hem = (body === 'tunic' ? 21 : body === 'coat' ? 23 : body === 'gown' ? 26 : 25) + by;
  const step = walking ? [1, 0, -1, 0][wf] : 0; // +1 left foot forward

  /* --------------------------- legs and feet --------------------------- */
  if (d === 'down' || d === 'up') {
    const lf = d === 'down' ? step : -step;
    const lY = FOOT - 1 + (lf < 0 ? -1 : 0);
    const rY = FOOT - 1 + (lf > 0 ? -1 : 0);
    if (body === 'tunic' || body === 'coat') {
      r.rect(trouser, 6, hem, 3, lY - hem);
      r.rect(trouser, 11, hem, 3, rY - hem);
    }
    r.rect(shoe, 6, lY, 3, 2);
    r.rect(shoe, 11, rY, 3, 2);
  } else {
    // side view: feet point left
    const fx = walking ? [-2, 0, 2, 0][wf] : 0;
    const legTop = hem;
    if (body === 'tunic' || body === 'coat') {
      r.line(trouser, 9, legTop, 9 + fx, FOOT - 1);
      r.line(trouser, 10, legTop, 10 + fx, FOOT - 1);
      r.line(trouser, 10, legTop, 10 - fx, FOOT - 1);
      r.line(trouser, 11, legTop, 11 - fx, FOOT - 1);
    }
    r.rect(shoe, 7 + fx, FOOT - 1, 4, 2);
    r.rect(shoe, 9 - fx, FOOT - 1 - (walking && wf !== 1 && wf !== 3 ? 1 : 0), 4, 2);
  }

  /* -------------------------------- body ------------------------------- */
  const top = 14 + by;
  if (d === 'down' || d === 'up') {
    const wide = body === 'gown' ? 1 : 0;
    r.trap(robeP, top, hem - 1, 6, 13, 5 - wide, 14 + wide);
    // trim: hem band, belt, collar
    for (let x = 4; x <= 15; x++) if (r.has(robeP, x, hem - 1)) r.set(trimP, x, hem - 1);
    if (body !== 'gown') for (let x = 5; x <= 14; x++) if (r.has(robeP, x, 19 + by)) r.set(trimP, x, 19 + by);
    if (d === 'down') {
      r.set(trimP, 8, top);
      r.set(trimP, 11, top);
      r.set(trimP, 9, top + 1);
      r.set(trimP, 10, top + 1);
      if (body === 'coat') {
        r.line(trimP, 9, top + 1, 9, hem - 2);
        r.set(robeDk, 10, top + 3);
      } else if (body === 'robe') r.line(robeDk, 10, top + 2, 10, hem - 2);
    }
  } else {
    r.trap(robeP, top, hem - 1, 7, 12, 6 - (body === 'gown' ? 1 : 0), 13 + (body === 'gown' ? 1 : 0));
    for (let x = 4; x <= 15; x++) if (r.has(robeP, x, hem - 1)) r.set(trimP, x, hem - 1);
    if (body !== 'gown') for (let x = 6; x <= 13; x++) if (r.has(robeP, x, 19 + by)) r.set(trimP, x, 19 + by);
  }

  /* ------------------------------ satchel ------------------------------ */
  if (opts.player) {
    const satchel = r.part(hex('#8f5c3a'));
    if (d === 'down') {
      r.line(satchel, 7, top, 12, top + 5);
      r.rect(satchel, 12, top + 5, 3, 3);
    } else if (d === 'up') {
      r.line(satchel, 12, top, 7, top + 5);
    } else r.rect(satchel, 11, top + 4, 3, 4);
  }

  /* -------------------------------- arms ------------------------------- */
  const swing = walking ? [1, 0, -1, 0][wf] : 0;
  if (d === 'down' || d === 'up') {
    const la = d === 'down' ? swing : -swing;
    r.rect(robeDk, 4, top + 1, 2, 6 + la);
    r.rect(robeDk, 14, top + 1, 2, 6 - la);
    if (d === 'down') {
      r.rect(skin, 4, top + 7 + la, 2, 1);
      r.rect(skin, 14, top + 7 - la, 2, 1);
    }
  } else {
    const ax = 9 + swing * 2;
    r.line(robeDk, 9, top + 1, ax, top + 6);
    r.line(robeDk, 10, top + 1, ax + 1, top + 6);
    r.set(skin, ax, top + 7);
    r.set(skin, ax + 1, top + 7);
  }

  /* -------------------------------- head ------------------------------- */
  const hcx = 10;
  const hcy = 8 + hy;
  if (d === 'down') {
    r.ell(skin, hcx, hcy, 6, 5.8);
    // hair: crown and side locks, fringe
    r.ell(hair, hcx, hcy - 0.6, 6.2, 5.6, (x, y) => y < hcy - 1.5 || x < 5 || x > 14);
    for (let x = 5; x <= 14; x++) if ((x + (look.elder ? 1 : 0)) % 3 !== 0) r.set(hair, x, Math.round(hcy - 2));
    for (const x of [5, 6, 13, 14]) r.set(hair, x, Math.round(hcy - 1));
    // face
    r.set(eye, 7, Math.round(hcy + 1));
    r.set(eye, 7, Math.round(hcy + 2));
    r.set(eye, 12, Math.round(hcy + 1));
    r.set(eye, 12, Math.round(hcy + 2));
    r.set(blush, 6, Math.round(hcy + 3));
    r.set(blush, 13, Math.round(hcy + 3));
    if (look.elder && look.hat !== 'veil' && look.hat !== 'scarf') {
      const beard = r.part(hairC);
      r.trap(beard, Math.round(hcy + 4), Math.round(hcy + 6), 7, 12, 8, 11);
    }
  } else if (d === 'up') {
    r.ell(hair, hcx, hcy, 6.2, 5.9);
    const hl = r.part(shade(hairC, 1, 8), true);
    for (let x = 7; x <= 11; x++) r.set(hl, x, Math.round(hcy - 3));
  } else {
    r.ell(skin, hcx - 0.5, hcy, 5.6, 5.8);
    r.ell(hair, hcx - 0.5, hcy - 0.5, 5.9, 5.6, (x, y) => y < hcy - 1.5 || x > 10);
    r.set(skin, 3, Math.round(hcy + 1)); // nose
    r.set(skin, 10, Math.round(hcy + 1)); // ear
    r.set(eye, 6, Math.round(hcy + 1));
    r.set(eye, 6, Math.round(hcy + 2));
    r.set(blush, 6, Math.round(hcy + 3));
    if (look.elder && look.hat !== 'veil' && look.hat !== 'scarf') {
      const beard = r.part(hairC);
      r.rect(beard, 4, Math.round(hcy + 4), 4, 2);
    }
  }

  /* -------------------------------- hats ------------------------------- */
  const hatP = (c: RGB) => r.part(c);
  switch (look.hat) {
    case 'turban': {
      const t = hatP(hex('#ece4d2'));
      r.ell(t, hcx - (d === 'left' ? 0.5 : 0), hcy - 3.2, 6.6, 3.8, (_x, y) => y <= hcy - 1);
      const band = r.part(trimC, true);
      for (let x = 4; x <= 16; x++) if (r.has(t, x, Math.round(hcy - 2)) && x % 2 === 0) r.set(band, x, Math.round(hcy - 2));
      if (d !== 'down') for (let x = 6; x <= 13; x += 3) r.set(band, x, Math.round(hcy - 4));
      break;
    }
    case 'hood': {
      const h = hatP(robe);
      if (d === 'down') r.ell(h, hcx, hcy - 0.4, 6.8, 6.4, (x, y) => !(y >= hcy - 1.6 && x >= 6 && x <= 13));
      else if (d === 'up') r.ell(h, hcx, hcy, 6.8, 6.4);
      else r.ell(h, hcx - 0.5, hcy - 0.4, 6.4, 6.4, (x, y) => !(y >= hcy - 1.6 && x <= 8));
      break;
    }
    case 'cap': {
      const h = hatP(trimC);
      r.ell(h, hcx - (d === 'left' ? 0.5 : 0), hcy - 4.2, 5, 2.4);
      if (d === 'left') r.rect(h, 3, Math.round(hcy - 3), 3, 1);
      break;
    }
    case 'crown': {
      const h = hatP(hex('#e8c050'));
      r.rect(h, 5, Math.round(hcy - 6), 10, 2);
      for (const x of [5, 9, 10, 14]) r.set(h, x, Math.round(hcy - 7));
      if (d === 'down') r.set(r.part(hex('#c8463a'), true), 9, Math.round(hcy - 5));
      break;
    }
    case 'veil':
    case 'scarf': {
      const h = hatP(trimC);
      const long = look.hat === 'veil';
      if (d === 'down') {
        r.ell(h, hcx, hcy - 0.6, 6.8, 6.4, (x, y) => !(y >= hcy - 2 && x >= 6 && x <= 13));
        r.rect(h, 3, Math.round(hcy + 2), 2, long ? 9 : 4);
        r.rect(h, 15, Math.round(hcy + 2), 2, long ? 9 : 4);
      } else if (d === 'up') {
        r.ell(h, hcx, hcy - 0.2, 6.8, 6.4);
        r.trap(h, Math.round(hcy + 4), Math.round(hcy + (long ? 11 : 6)), 5, 14, 4, 15);
      } else {
        r.ell(h, hcx - 0.5, hcy - 0.4, 6.4, 6.4, (x, y) => !(y >= hcy - 2 && x <= 7));
        r.trap(h, Math.round(hcy + 3), Math.round(hcy + (long ? 11 : 6)), 9, 14, 10, 15);
      }
      break;
    }
    case 'helmet': {
      const h = hatP(hex('#9aa3ad'));
      r.ell(h, hcx - (d === 'left' ? 0.5 : 0), hcy - 1.8, 6.3, 4.6, (_x, y) => y <= hcy - 1);
      if (d === 'down') r.rect(h, 9, Math.round(hcy - 1), 2, 3);
      break;
    }
    case 'topknot': {
      r.ell(hair, hcx + (d === 'left' ? 1 : 0), hcy - 7, 2.2, 2);
      r.set(r.part(trimC, true), hcx, Math.round(hcy - 5.4));
      break;
    }
    case 'feather': {
      const band = hatP(trimC);
      r.rect(band, 4, Math.round(hcy - 3), 12, 1);
      const f1 = r.part(hex('#2f9a6a'));
      const f2 = r.part(hex('#e0b040'));
      r.line(f1, 9, Math.round(hcy - 4), 8, Math.round(hcy - 10));
      r.line(f2, 11, Math.round(hcy - 4), 12, Math.round(hcy - 9));
      break;
    }
    case 'brimmed': {
      const h = hatP(hex('#6a5038'));
      r.ell(h, hcx - (d === 'left' ? 0.5 : 0), hcy - 3, 8.5, 2.4);
      r.ell(h, hcx - (d === 'left' ? 0.5 : 0), hcy - 5.5, 4.5, 2.6);
      break;
    }
    case 'tophat': {
      const h = hatP(hex('#2a2630'));
      r.ell(h, hcx, hcy - 3.5, 7.5, 1.8);
      r.rect(h, 6, Math.round(hcy - 11), 8, 7);
      r.rect(r.part(trimC, true), 6, Math.round(hcy - 6), 8, 1);
      break;
    }
    case 'wrap': {
      const h = hatP(trimC);
      r.ell(h, hcx - (d === 'left' ? 0.5 : 0), hcy - 4, 6.4, 4, (_x, y) => y <= hcy - 1.5);
      r.ell(h, hcx + 1, hcy - 8, 4, 3);
      break;
    }
    default:
      break;
  }

  /* -------------------------------- props ------------------------------ */
  const prop = look.prop ?? 'none';
  const handX = d === 'down' ? 15 : d === 'up' ? 4 : 9 + swing * 2;
  const handY = top + 7;
  const wood = hex('#7a5232');
  if (d !== 'up' || prop === 'staff' || prop === 'spear') {
    switch (prop) {
      case 'staff':
      case 'spear': {
        const p = r.part(wood);
        const sx = d === 'left' ? 6 : 16;
        r.line(p, sx, 3 + hy, sx, FOOT);
        if (prop === 'spear') {
          const t = r.part(hex('#c8d0d8'));
          r.set(t, sx, 1 + hy);
          r.set(t, sx, 2 + hy);
        }
        break;
      }
      case 'scroll':
      case 'tablet':
      case 'book': {
        const p = r.part(prop === 'scroll' ? hex('#efe0b8') : prop === 'tablet' ? hex('#b8946a') : hex('#8a2f38'));
        if (d === 'down') r.rect(p, 8, top + 4, 4, 3);
        else r.rect(p, 5, top + 4, 3, 3);
        break;
      }
      case 'basket': {
        const p = r.part(hex('#b08a4a'));
        r.rect(p, d === 'down' ? 14 : 10, top + 5, 4, 3);
        break;
      }
      case 'lamp': {
        const p = r.part(hex('#d8a040'));
        r.rect(p, handX - 1, handY + 1, 3, 2);
        const f = r.part(hex('#fff0a0'), true);
        f.glow = true;
        r.set(f, handX, handY);
        break;
      }
      case 'brush':
      case 'quill': {
        const p = r.part(prop === 'quill' ? hex('#f0f0e8') : wood);
        r.line(p, handX, handY - 4, handX + 1, handY);
        break;
      }
      case 'sickle': {
        const p = r.part(hex('#c8d0d8'));
        r.line(p, handX, handY - 3, handX + 2, handY - 2);
        r.line(r.part(wood), handX, handY - 2, handX, handY + 1);
        break;
      }
      case 'pick': {
        r.line(r.part(wood), handX, handY - 4, handX, handY + 3);
        r.line(r.part(hex('#9aa3ad')), handX - 2, handY - 4, handX + 2, handY - 4);
        break;
      }
    }
  }
  if (opts.player) {
    // the apprentice's red scarf
    const scarf = r.part(hex('#b23a44'));
    if (d === 'down') r.rect(scarf, 6, top, 8, 2);
    else if (d === 'up') {
      r.rect(scarf, 6, top, 8, 2);
      r.rect(scarf, 11, top + 2, 2, 3 + (walking ? 1 : 0));
    } else {
      r.rect(scarf, 7, top, 5, 2);
      r.line(scarf, 12, top + 1, 14 + (walking ? 1 : 0), top + 3 + (walking ? (wf % 2) : 1));
    }
  }

  const out = r.render();
  if (flip) {
    const f = new PixBuf(CW, CH);
    f.blit(out.col, 0, 0, true);
    let fe: PixBuf | null = null;
    if (out.emi) {
      fe = new PixBuf(CW, CH);
      fe.blit(out.emi, 0, 0, true);
    }
    return { col: f, emi: fe };
  }
  return out;
}

export const PLAYER_LOOK: Look = { skin: '#f2c8a0', robe: '#2f6e78', trim: '#e2b25c', hair: '#3b2418', hat: 'none', prop: 'none' };

/* ------------------------------- animals ---------------------------------- */

/** Small animals for ambient extras and Minerva. frame 0–1 idle, 2–5 walk. */
export function paintAnimal(kind: string, dir: Dir, frame: number): { col: PixBuf; emi: PixBuf | null } {
  const r = new Rig();
  const walking = frame >= 2;
  const wf = walking ? frame - 2 : 0;
  const flip = dir === 'right';
  const side = dir === 'left' || dir === 'right';
  switch (kind) {
    case 'owl': {
      const f = r.part(hex('#8a7458'));
      const pale = r.part(hex('#d8ccb0'));
      const blink = frame === 1;
      r.ell(f, 10, 20, 5.5, 6.5);
      r.ell(pale, 10, 22, 3, 4);
      r.ell(f, 10, 13, 5, 4.5);
      r.set(f, 6, 9);
      r.set(f, 14, 9);
      const e = r.part(blink ? hex('#6a5a48') : hex('#ffc840'), true);
      if (dir !== 'up') {
        r.set(e, 8, 13);
        r.set(e, 12, 13);
        r.set(r.part(hex('#d8a040'), true), 10, 14);
      }
      r.set(r.part(hex('#d8a040'), true), 8, 27);
      r.set(r.part(hex('#d8a040'), true), 12, 27);
      break;
    }
    case 'cat': {
      const c = r.part(hex('#6a5a50'));
      if (side) {
        r.ell(c, 10, 24, 5, 2.6);
        r.ell(c, 5, 21, 2.6, 2.4);
        r.set(c, 4, 18);
        r.set(c, 6, 18);
        r.line(c, 15, 23, 17, 19 + (frame % 2));
        for (const lx of [6, 8, 12, 14]) r.rect(c, lx + (walking ? ((lx + wf) % 2) : 0), 26, 1, 2);
        r.set(r.part(hex('#c8d040'), true), 4, 21);
      } else {
        r.ell(c, 10, 24, 3.5, 3.5);
        r.ell(c, 10, 19, 3, 2.6);
        r.set(c, 8, 16);
        r.set(c, 12, 16);
        r.line(c, 13, 26, 15, 22 + (frame % 2));
        if (dir === 'down') {
          r.set(r.part(hex('#c8d040'), true), 9, 19);
          r.set(r.part(hex('#c8d040'), true), 11, 19);
        }
      }
      break;
    }
    case 'pigeon': {
      const p = r.part(hex('#8a8c9a'));
      r.ell(p, 10, 25, 3, 2);
      r.ell(p, side ? 8 : 10, 22.5, 1.6, 1.6);
      r.set(r.part(hex('#d87a4a'), true), side ? 6 : 10, 23 - (walking && wf % 2 ? 1 : 0));
      break;
    }
    case 'camel': {
      // a camel kneeling at rest, seen from the side (it does not walk)
      const c = r.part(hex('#b08a5a'));
      const dk = r.part(hex('#8a6a44'));
      r.ell(c, 10, 23, 7.5, 3.6);
      r.ell(c, 9, 19.5, 3.5, 2.6);
      r.line(c, 3, 22, 2, 15);
      r.line(c, 4, 22, 3, 15);
      r.ell(c, 2, 13.5, 2.4, 1.6);
      r.set(dk, 0, 14);
      r.rect(dk, 5, 26, 10, 2);
      r.set(r.part(hex('#2a1e18'), true), 1, 13);
      const saddle = r.part(hex('#a8382c'));
      r.rect(saddle, 7, 18, 5, 2);
      break;
    }
    case 'donkey':
    case 'goat':
    case 'dog': {
      const big = kind === 'donkey';
      const c = r.part(hex(kind === 'donkey' ? '#8a7a6c' : kind === 'goat' ? '#4a3a30' : '#8a6a48'));
      if (side) {
        const y = big ? 19 : 22;
        r.ell(c, 10, y, big ? 7 : 5, big ? 4 : 3);
        r.ell(c, big ? 2.5 : 4, y - (big ? 4 : 3), big ? 2.6 : 2.2, big ? 3 : 2.2);
        if (big) {
          r.set(c, 1, y - 8);
          r.set(c, 3, y - 8);
        }
        const legs = big ? [5, 8, 12, 15] : [6, 8, 12, 14];
        if (kind === 'goat') {
          r.line(r.part(hex('#8a7a68')), 3, y - 6, 2, y - 8);
          r.line(r.part(hex('#8a7a68')), 5, y - 6, 6, y - 8);
        }
        legs.forEach((lx, i) => r.rect(c, lx + (walking ? ((i + wf) % 2 ? 1 : -1) : 0), y + (big ? 3 : 2), 1, FOOT - y - (big ? 2 : 1)));
        if (big) {
          const pack = r.part(hex('#c8b088'));
          r.rect(pack, 7, y - 6, 7, 4);
        }
      } else {
        const y = big ? 19 : 22;
        r.ell(c, 10, y + 2, big ? 4 : 3.2, big ? 6 : 4);
        r.ell(c, 10, y - (big ? 5 : 3), big ? 3 : 2.4, big ? 3.2 : 2.4);
        r.rect(c, 7, FOOT - 3, 1, 3);
        r.rect(c, 12, FOOT - 3, 1, 3);
      }
      break;
    }
  }
  const out = r.render();
  if (flip) {
    const f = new PixBuf(CW, CH);
    f.blit(out.col, 0, 0, true);
    return { col: f, emi: null };
  }
  return out;
}
