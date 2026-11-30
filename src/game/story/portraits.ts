/**
 * Story portraits: the engine's 32×32 `paintPortrait` (and Minerva's owl),
 * with the eyes, brows and mouth repainted per emotion, a talking frame, and
 * each character's distinguishing marks (glasses, streak, stubble…).
 */
import { hex, mix, shade, type RGB } from '../engine/color';
import { PixBuf } from '../engine/pixbuf';
import { paintOwlPortrait, paintPortrait } from '../engine/sprites';
import { CAST, type PortraitParams } from './cast';
import type { CastId, Emotion } from './types';

const INK: RGB = [36, 26, 48];
const WHITE: RGB = [240, 236, 226];

const rgbAt = (b: PixBuf, x: number, y: number): RGB => {
  const [r, g, bl] = b.get(x, y);
  return [r, g, bl];
};

/** Paint over a feature with the skin colour sampled from a nearby row. */
function erase(b: PixBuf, x0: number, x1: number, y: number, sampleY: number) {
  for (let x = x0; x <= x1; x++) b.px(x, y, rgbAt(b, x, sampleY));
}

type BrowShape = 'flat' | 'raised' | 'up-inner' | 'down-inner' | 'low' | 'one-up';

function brows(b: PixBuf, shape: BrowShape, c: RGB, heavy: boolean) {
  // left brow spans x 11–13, right 19–21; y=11 at rest. Inner ends are 13 and 19.
  const L: [number, number][] = [];
  const R: [number, number][] = [];
  for (let i = 0; i < 3; i++) {
    const lx = 11 + i;
    const rx = 19 + i;
    let ly = 11;
    let ry = 11;
    if (shape === 'raised') ly = ry = 10;
    if (shape === 'low') ly = ry = 12;
    if (shape === 'up-inner') {
      ly = i === 2 ? 10 : 11;
      ry = i === 0 ? 10 : 11;
    }
    if (shape === 'down-inner') {
      ly = i === 2 ? 12 : 11;
      ry = i === 0 ? 12 : 11;
    }
    if (shape === 'one-up') ry = 10;
    L.push([lx, ly]);
    R.push([rx, ry]);
  }
  for (const [x, y] of [...L, ...R]) {
    b.px(x, y, c);
    if (heavy) b.px(x, y - 1, c);
  }
}

type EyeShape = 'open' | 'side' | 'wide' | 'closed' | 'lidded' | 'down';

function eyes(b: PixBuf, shape: EyeShape, lid: RGB) {
  for (const [x0, pupilRight] of [
    [12, true],
    [19, false],
  ] as [number, boolean][]) {
    const pupilX = pupilRight ? x0 + 1 : x0;
    const whiteX = pupilRight ? x0 : x0 + 1;
    if (shape === 'closed') {
      // a happy arc: ^
      b.px(x0, 13, INK);
      b.px(x0 + 1, 13, INK);
      b.px(x0 - 1, 14, INK);
      b.px(x0 + 2, 14, INK);
      continue;
    }
    if (shape === 'down') {
      b.px(x0, 14, INK);
      b.px(x0 + 1, 14, INK);
      continue;
    }
    if (shape === 'side') {
      // both pupils glance to the viewer's left and up
      b.px(x0, 13, INK);
      b.px(x0 + 1, 13, WHITE);
      b.px(x0, 14, INK);
      b.px(x0 + 1, 14, WHITE);
      continue;
    }
    if (shape === 'wide') {
      b.px(x0, 12, WHITE);
      b.px(x0 + 1, 12, WHITE);
      b.px(whiteX, 13, WHITE);
      b.px(pupilX, 13, INK);
      b.px(x0, 14, WHITE);
      b.px(x0 + 1, 14, WHITE);
      continue;
    }
    // open (the engine's own eye) and lidded (top row becomes eyelid)
    b.px(x0, 13, shape === 'lidded' ? lid : INK);
    b.px(x0 + 1, 13, shape === 'lidded' ? lid : INK);
    b.px(whiteX, 14, WHITE);
    b.px(pupilX, 14, INK);
  }
}

type MouthShape = 'flat' | 'short' | 'smile' | 'grin' | 'frown' | 'wry' | 'o' | 'firm' | 'open';

function mouth(b: PixBuf, shape: MouthShape, c: RGB, open: RGB) {
  const set = (pts: [number, number][], col = c) => pts.forEach(([x, y]) => b.px(x, y, col));
  switch (shape) {
    case 'flat':
      return set([[14, 20], [15, 20], [16, 20], [17, 20], [18, 20]]);
    case 'firm':
      return set([[13, 20], [14, 20], [15, 20], [16, 20], [17, 20], [18, 20], [19, 20]]);
    case 'short':
      return set([[15, 20], [16, 20], [17, 20]]);
    case 'smile':
      return set([[13, 19], [14, 20], [15, 20], [16, 20], [17, 20], [18, 20], [19, 19]]);
    case 'grin':
      set([[13, 19], [19, 19], [14, 20], [18, 20]]);
      return set([[15, 20], [16, 20], [17, 20], [15, 21], [16, 21], [17, 21]], open);
    case 'frown':
      return set([[13, 21], [14, 20], [15, 20], [16, 20], [17, 20], [18, 20], [19, 21]]);
    case 'wry':
      return set([[14, 20], [15, 20], [16, 20], [17, 20], [18, 19], [19, 19]]);
    case 'o':
      return set([[15, 20], [16, 20], [15, 21], [16, 21]], open);
    case 'open':
      set([[14, 20], [18, 20]]);
      return set([[15, 20], [16, 20], [17, 20], [16, 21]], open);
  }
}

interface Face {
  brow: BrowShape;
  eye: EyeShape;
  mouth: MouthShape;
}

export const FACES: Record<Emotion, Face> = {
  neutral: { brow: 'flat', eye: 'open', mouth: 'flat' },
  warm: { brow: 'flat', eye: 'open', mouth: 'smile' },
  amused: { brow: 'one-up', eye: 'open', mouth: 'smile' },
  wry: { brow: 'one-up', eye: 'lidded', mouth: 'wry' },
  thinking: { brow: 'one-up', eye: 'side', mouth: 'short' },
  surprised: { brow: 'raised', eye: 'wide', mouth: 'o' },
  concerned: { brow: 'up-inner', eye: 'open', mouth: 'short' },
  sad: { brow: 'up-inner', eye: 'down', mouth: 'frown' },
  stern: { brow: 'down-inner', eye: 'open', mouth: 'firm' },
  resolute: { brow: 'low', eye: 'open', mouth: 'firm' },
  delighted: { brow: 'raised', eye: 'closed', mouth: 'grin' },
  tired: { brow: 'flat', eye: 'lidded', mouth: 'flat' },
};

/** Distinguishing marks, drawn after the face. */
function marks(b: PixBuf, p: PortraitParams, hair: RGB, skin: RGB) {
  if (p.streak) {
    const g: RGB = [200, 196, 192];
    for (const [x, y] of [[20, 4], [21, 5], [21, 6], [22, 7], [22, 8], [23, 9], [23, 10]]) if (b.opaque(x, y)) b.px(x, y, g);
  }
  if (p.stubble) {
    const s = mix(skin, hair, 0.3);
    for (let y = 19; y <= 22; y++) for (let x = 11; x <= 21; x++) if ((x * 3 + y * 5) % 4 === 0 && b.opaque(x, y) && y !== 20) b.px(x, y, s);
  }
  if (p.glasses) {
    const f: RGB = [70, 56, 44];
    if (p.glasses === 'round') {
      for (const cx of [12.5, 19.5])
        for (let y = 10; y <= 17; y++)
          for (let x = Math.floor(cx - 4); x <= cx + 4; x++) {
            const d = Math.hypot(x + 0.5 - (cx + 0.5), y + 0.5 - 14);
            if (d > 2.4 && d <= 3.2) b.px(x, y, f);
          }
      b.hline(15, 17, 13, f);
    } else if (p.glasses === 'square') {
      for (const x0 of [10, 17]) {
        b.hline(x0, x0 + 5, 12, f);
        b.hline(x0, x0 + 5, 16, f);
        b.vline(x0, 12, 16, f);
        b.vline(x0 + 5, 12, 16, f);
      }
      b.hline(15, 17, 13, f);
    } else {
      for (const x0 of [10, 17]) {
        b.hline(x0 + 1, x0 + 4, 16, f);
        b.px(x0, 15, f);
        b.px(x0 + 5, 15, f);
      }
      b.px(16, 15, f);
    }
  }
  if (p.earring) {
    const e = hex(p.earring);
    b.px(7, 18, e);
    b.px(24, 18, e);
    b.px(24, 19, shade(e, -1));
  }
  if (p.extra === 'pen') {
    const c: RGB = [74, 176, 160];
    b.line(24, 6, 26, 12, c);
    b.px(24, 6, [230, 230, 230]);
  }
  if (p.extra === 'chain') {
    const g = hex('#e8c050');
    for (let x = 9; x <= 23; x += 2) b.px(x, 27 - Math.round(Math.abs(x - 16) / 4), g);
    b.px(16, 29, g);
    b.px(16, 30, shade(g, -1));
  }
  if (p.extra === 'mud') {
    const m: RGB = [120, 86, 52];
    b.px(22, 18, m);
    b.px(21, 19, m);
    b.px(23, 19, m);
  }
  if (p.extra === 'beads') {
    const cs = [hex('#e0a040'), hex('#c8463a'), hex('#2f9a6a')];
    let k = 0;
    for (let x = 10; x <= 22; x += 2) b.px(x, 26 - Math.round(Math.abs(x - 16) / 5), cs[k++ % 3]);
  }
}

function sepia(b: PixBuf) {
  for (let y = 0; y < b.h; y++)
    for (let x = 0; x < b.w; x++) {
      const [r, g, bl, a] = b.get(x, y);
      if (!a) continue;
      const l = 0.3 * r + 0.59 * g + 0.11 * bl;
      b.px(x, y, [Math.min(255, l * 1.08 + 18), Math.min(255, l * 0.92 + 8), Math.min(255, l * 0.7)]);
    }
}

function owlFace(b: PixBuf, emotion: Emotion, talking: boolean) {
  const body = hex('#8a6a4a');
  const lidTo = (row: number) => {
    for (const cx of [11.5, 20.5])
      for (let y = 9; y <= row; y++)
        for (let x = Math.floor(cx - 4); x <= cx + 4; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - 13) <= 3.3) b.px(x, y, body);
  };
  if (emotion === 'wry' || emotion === 'tired' || emotion === 'stern') lidTo(11);
  if (emotion === 'delighted' || emotion === 'warm' || emotion === 'amused') lidTo(emotion === 'delighted' ? 13 : 11);
  if (emotion === 'sad' || emotion === 'concerned') {
    for (const [x, y] of [[9, 10], [10, 10], [9, 11], [22, 10], [23, 10], [23, 11]]) b.px(x, y, body);
  }
  if (emotion === 'surprised') {
    const gold = hex('#f8d060');
    b.disc(12, 13, 1.6, gold);
    b.disc(21, 13, 1.6, gold);
    b.px(12, 13, INK);
    b.px(21, 13, INK);
  }
  if (emotion === 'thinking') {
    const gold = hex('#f8d060');
    b.disc(12, 13, 1.6, gold);
    b.disc(21, 13, 1.6, gold);
    b.disc(11, 12, 1.4, INK);
    b.disc(20, 12, 1.4, INK);
  }
  if (talking) b.px(16, 19, [90, 50, 30]);
}

/** Paint a cast member's portrait for an emotion. */
export function paintCastPortrait(id: CastId, emotion: Emotion = 'neutral', talking = false): PixBuf {
  const c = CAST[id];
  if (c.portrait.kind === 'owl' || !c.look) {
    const b = paintOwlPortrait();
    owlFace(b, emotion, talking);
    return b;
  }
  const look = c.look;
  const b = paintPortrait(look);
  const hair = look.elder ? hex('#c8c4c0') : hex(look.hair);
  const skin = rgbAt(b, 16, 12);
  // clear the engine's features: brows (y 10–12), eyes (13–14), mouth (19–21)
  for (const y of [10, 11]) erase(b, 10, 22, y, 12);
  for (const y of [13, 14]) {
    erase(b, 11, 14, y, 16);
    erase(b, 18, 21, y, 16);
  }
  // an elder's beard covers the mouth area, so sample the beard rather than the cheek
  for (const y of [19, 20, 21]) erase(b, 12, 20, y, look.elder ? 22 : 18);
  const f = FACES[emotion] || FACES.neutral;
  const browC = shade(hair, -1);
  // lips: darker and a touch warmer than the skin, enough to read on every skin tone
  const lum = 0.3 * skin[0] + 0.59 * skin[1] + 0.11 * skin[2];
  const lip = look.elder ? mix(hair, INK, 0.55) : lum > 140 ? mix(skin, [120, 46, 52], 0.5) : mix(skin, [28, 10, 18], 0.5);
  const open: RGB = [96, 36, 44];
  brows(b, f.brow, browC, c.portrait.brows === 'heavy');
  eyes(b, f.eye, shade(skin, -1));
  mouth(b, talking && f.mouth !== 'grin' && f.mouth !== 'o' ? 'open' : f.mouth, lip, open);
  marks(b, c.portrait, hair, skin);
  if (c.portrait.kind === 'sepia') sepia(b);
  return b;
}

const cache = new Map<string, string>();

/** A portrait as a data URL (cached). Empty where canvas is unavailable, e.g. in tests. */
export function portraitURL(id: CastId, emotion: Emotion = 'neutral', talking = false): string {
  const key = `${id}|${emotion}|${talking ? 1 : 0}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  let url = '';
  try {
    url = paintCastPortrait(id, emotion, talking).toCanvas().toDataURL();
  } catch {
    url = '';
  }
  cache.set(key, url);
  return url;
}
