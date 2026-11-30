/**
 * Procedural pixel backdrops for story scenes (320×180), in the engine's
 * SNES-style palette: banded, dithered skies, warm lamp glows, stone and
 * oak. Each returns the window rectangles so the overlay can run rain down
 * the glass (and only the glass) indoors.
 */
import { bayer, hex, mix, shade, type RGB } from '../engine/color';
import { PixBuf } from '../engine/pixbuf';
import { hash, rng } from '../engine/rng';
import type { SettingId, Weather } from './types';

export const BW = 320;
export const BH = 180;

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Backdrop {
  buf: PixBuf;
  /** Where rain shows: window glass indoors, the whole sky outdoors. */
  glass: Rect[];
  /** True when the scene is outside, under the weather. */
  outdoor: boolean;
}

interface Sky {
  top: RGB;
  bottom: RGB;
  stars?: boolean;
  glow?: RGB;
}

function skyFor(setting: SettingId, weather: Weather): Sky {
  if (setting === 'dawn') return weather === 'clear' ? { top: hex('#5a6ab0'), bottom: hex('#f8c890'), glow: hex('#fff0b0') } : { top: hex('#6a6a98'), bottom: hex('#e8b088'), glow: hex('#ffe8b0') };
  if (weather === 'sunshower') return { top: hex('#7aa0d0'), bottom: hex('#f0e0b0'), glow: hex('#fff4c0') };
  if (weather === 'clear') return { top: hex('#0c1030'), bottom: hex('#2a3060'), stars: true };
  if (setting === 'cloister' || setting === 'roof') return { top: hex('#1e2440'), bottom: hex('#4a4a6a') };
  return { top: hex('#141a30'), bottom: hex('#34405a') };
}

/** A vertical gradient in hard bands, dithered only at the seams. */
function vgrad(b: PixBuf, r: Rect, top: RGB, bottom: RGB, bands = 7, mask?: (x: number, y: number) => boolean) {
  for (let y = r.y; y < r.y + r.h; y++) {
    const t = (y - r.y) / Math.max(1, r.h - 1);
    const k = Math.min(bands - 1, Math.floor(t * bands));
    const frac = t * bands - k;
    const c0 = mix(top, bottom, k / (bands - 1));
    const c1 = mix(top, bottom, Math.min(1, (k + 1) / (bands - 1)));
    for (let x = r.x; x < r.x + r.w; x++) {
      if (mask && !mask(x, y)) continue;
      b.px(x, y, frac > 0.75 && bayer(x, y) < (frac - 0.75) * 4 ? c1 : c0);
    }
  }
}

/** A warm light pool, blended and dithered at the edge. */
function lampGlow(b: PixBuf, cx: number, cy: number, r: number, c: RGB, strength = 0.55) {
  for (let y = Math.floor(cy - r); y <= cy + r; y++)
    for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.15) / r;
      if (d > 1) continue;
      const a = (1 - d) * (1 - d) * strength;
      if (a < 0.02) continue;
      // eight alpha steps, ordered-dithered between neighbours so the pool has no rings
      const lo = Math.floor(a * 8) / 8;
      const frac = a * 8 - Math.floor(a * 8);
      const alpha = bayer(x, y) < frac ? lo + 1 / 8 : lo;
      if (alpha > 0) b.px(x, y, c, Math.min(255, alpha * 255));
    }
}

function archMask(r: Rect) {
  const rad = r.w / 2;
  const cx = r.x + rad;
  const cy = r.y + rad;
  return (x: number, y: number) => y >= cy || Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= rad;
}

/** A tall arched window: sky inside, mullions, stone frame and a sill. */
function archWindow(b: PixBuf, r: Rect, sky: Sky, stone: RGB, R: ReturnType<typeof rng>, weather: Weather) {
  const outer: Rect = { x: r.x - 3, y: r.y - 3, w: r.w + 6, h: r.h + 5 };
  const om = archMask(outer);
  for (let y = outer.y; y < outer.y + outer.h; y++) for (let x = outer.x; x < outer.x + outer.w; x++) if (om(x, y)) b.px(x, y, shade(stone, 1));
  const m = archMask(r);
  vgrad(b, r, sky.top, sky.bottom, 6, m);
  if (sky.stars) for (let i = 0; i < r.w * r.h * 0.02; i++) {
    const x = R.int(r.x, r.x + r.w - 1);
    const y = R.int(r.y, r.y + Math.floor(r.h * 0.7));
    if (m(x, y)) b.px(x, y, [230, 230, 255], R.int(120, 255));
  }
  if (sky.glow) lampGlow(b, r.x + r.w / 2, r.y + r.h, r.w * 0.9, sky.glow, 0.6);
  // static rain streaks so the glass reads as wet even without motion
  if (weather === 'rain' || weather === 'drizzle' || weather === 'sunshower') {
    const n = weather === 'rain' ? r.w * r.h * 0.025 : r.w * r.h * 0.01;
    for (let i = 0; i < n; i++) {
      const x = R.int(r.x, r.x + r.w - 1);
      const y = R.int(r.y, r.y + r.h - 4);
      for (let k = 0; k < 3; k++) if (m(x, y + k)) b.px(x, y + k, [200, 210, 235], 70);
    }
  }
  const lead = shade(stone, -2);
  b.vline(Math.floor(r.x + r.w / 2), r.y, r.y + r.h - 1, lead);
  for (let y = r.y + Math.floor(r.w / 2) + 6; y < r.y + r.h; y += 14) for (let x = r.x; x < r.x + r.w; x++) if (m(x, y)) b.px(x, y, lead);
  b.rect(outer.x - 2, r.y + r.h, outer.w + 4, 3, shade(stone, 2));
  b.hline(outer.x - 2, outer.x + outer.w + 1, r.y + r.h + 3, shade(stone, -2));
}

const SPINES = ['#7a2a2a', '#2a4a6a', '#5a6a2a', '#6a4a1a', '#3a2a5a', '#8a6a2a', '#2a5a5a', '#5a2a4a', '#9a8a6a'].map(hex);

function shelves(b: PixBuf, r: Rect, wood: RGB, R: ReturnType<typeof rng>, dim = 0) {
  b.rect(r.x, r.y, r.w, r.h, shade(wood, -2));
  for (let y = r.y + 2; y < r.y + r.h - 4; y += 13) {
    let x = r.x + 2;
    while (x < r.x + r.w - 3) {
      const w = R.int(2, 4);
      const h = R.int(8, 11);
      const c = shade(R.pick(SPINES), -dim + (R.chance(0.2) ? 1 : 0));
      if (R.chance(0.08)) {
        x += w + 1;
        continue;
      }
      b.rect(x, y + 11 - h, w, h, c);
      b.vline(x, y + 11 - h, y + 10, shade(c, 1));
      if (R.chance(0.3)) b.hline(x, x + w - 1, y + 13 - h, shade(c, 2));
      x += w;
    }
    b.rect(r.x, y + 11, r.w, 2, wood);
    b.hline(r.x, r.x + r.w - 1, y + 11, shade(wood, 1));
  }
  b.rect(r.x - 2, r.y - 3, r.w + 4, 3, wood);
  b.vline(r.x - 1, r.y, r.y + r.h, shade(wood, -1));
  b.vline(r.x + r.w, r.y, r.y + r.h, shade(wood, -1));
}

function greenLamp(b: PixBuf, x: number, y: number, warm: RGB) {
  const brass = hex('#c8a048');
  b.vline(x, y - 8, y, brass);
  b.rect(x - 2, y, 5, 1, brass);
  b.rect(x - 5, y - 11, 11, 3, hex('#2a7a4a'));
  b.hline(x - 5, x + 5, y - 11, hex('#4aaa6a'));
  b.hline(x - 4, x + 4, y - 8, warm);
}

function floorBoards(b: PixBuf, y0: number, wood: RGB) {
  vgrad(b, { x: 0, y: y0, w: BW, h: BH - y0 }, shade(wood, -2), shade(wood, 0), 4);
  for (let y = y0 + 4; y < BH; y += 5 + Math.floor((y - y0) / 8)) b.hline(0, BW - 1, y, shade(wood, -3));
}

function desk(b: PixBuf, y0: number, wood: RGB) {
  b.rect(0, y0, BW, BH - y0, shade(wood, -1));
  b.rect(0, y0, BW, 3, shade(wood, 1));
  b.hline(0, BW - 1, y0, shade(wood, 2));
  for (let x = 0; x < BW; x += 23) b.vline(x, y0 + 3, BH - 1, shade(wood, -2));
}

function wall(b: PixBuf, top: RGB, bottom: RGB) {
  vgrad(b, { x: 0, y: 0, w: BW, h: BH }, top, bottom, 6);
}

function readingRoom(b: PixBuf, sky: Sky, weather: Weather, dawn: boolean): Rect[] {
  const R = rng(hash('reading-room'));
  const stone = dawn ? hex('#8a7a78') : hex('#4a4258');
  wall(b, dawn ? hex('#6a5a70') : hex('#1c1828'), dawn ? hex('#9a8070') : hex('#3a3040'));
  const wins: Rect[] = [
    { x: 40, y: 14, w: 34, h: 70 },
    { x: 143, y: 10, w: 34, h: 74 },
    { x: 246, y: 14, w: 34, h: 70 },
  ];
  for (const w of wins) archWindow(b, w, sky, stone, R, weather);
  const wood = dawn ? hex('#7a5232') : hex('#4a3020');
  for (const x of [0, 92, 195, 298]) shelves(b, { x: x + 4, y: 30, w: x === 298 ? 22 : 40, h: 86 }, wood, R, dawn ? 0 : 1);
  b.rect(0, 116, BW, 6, shade(wood, -1));
  floorBoards(b, 122, wood);
  desk(b, 146, wood);
  const warm = hex('#ffd890');
  if (!dawn) {
    for (const x of [60, 160, 262]) {
      greenLamp(b, x, 146, warm);
      lampGlow(b, x, 140, 46, warm, 0.5);
    }
  } else {
    // shafts of morning light
    for (const w of wins)
      for (let y = w.y + w.h; y < BH; y++) {
        const spread = (y - w.y - w.h) * 0.45;
        for (let x = Math.floor(w.x - spread); x < w.x + w.w + spread; x++) if (bayer(x, y) < 0.35) b.px(x, y, hex('#fff0c0'), 60);
      }
  }
  // a reader's book and an inkwell on the desk
  b.rect(118, 150, 26, 4, hex('#e8dcc0'));
  b.rect(130, 150, 2, 4, hex('#b8a888'));
  b.rect(200, 148, 4, 6, hex('#20203a'));
  return wins;
}

function greatHall(b: PixBuf, sky: Sky, weather: Weather, viva: boolean): Rect[] {
  const R = rng(hash('great-hall'));
  const stone = hex('#5a5068');
  wall(b, hex('#1a1626'), hex('#3a3046'));
  const wins: Rect[] = [];
  for (let i = 0; i < 5; i++) wins.push({ x: 22 + i * 62, y: 8, w: 26, h: 66 });
  for (const w of wins) archWindow(b, w, sky, stone, R, weather);
  // banners of the schools between the windows
  const banners = ['#c8463a', '#2a9a8a', '#7a4ab0', '#d8a030', '#4a8ad8', '#c8463a'].map(hex);
  for (let i = 0; i < 6; i++) {
    const x = 2 + i * 62 - 6;
    if (x < 0) continue;
    const c = banners[i];
    b.rect(x, 20, 12, 52, c);
    b.vline(x, 20, 71, shade(c, 1));
    b.vline(x + 11, 20, 71, shade(c, -1));
    b.poly([[x, 72], [x + 6, 78], [x + 12, 72]], c);
    b.disc(x + 6, 36, 3, hex('#e8d8a8'));
    b.hline(x - 1, x + 12, 19, hex('#c8a048'));
  }
  floorBoards(b, 100, hex('#3a2a20'));
  // benches in rows
  for (let row = 0; row < 4; row++) {
    const y = 108 + row * 16;
    const inset = 18 - row * 4;
    for (const [x0, x1] of [
      [inset, 130 - row * 2],
      [190 + row * 2, BW - inset],
    ]) {
      b.rect(x0, y, x1 - x0, 5, hex('#4a3020'));
      b.hline(x0, x1 - 1, y, hex('#6a4a30'));
      b.rect(x0, y + 5, x1 - x0, 3, hex('#2a1a12'));
    }
  }
  if (viva) {
    // the committee's long table, green baize
    b.rect(60, 96, 200, 12, hex('#2a5a3a'));
    b.hline(60, 259, 96, hex('#4a8a5a'));
    b.rect(60, 108, 200, 4, hex('#1a3a24'));
    for (let x = 80; x < 250; x += 34) {
      b.rect(x, 82, 14, 14, hex('#5a2a2a'));
      b.hline(x, x + 13, 82, hex('#7a4a3a'));
    }
    lampGlow(b, 160, 96, 70, hex('#ffe0a0'), 0.35);
  } else {
    // lectern
    b.rect(152, 84, 16, 22, hex('#5a3a22'));
    b.poly([[148, 84], [172, 84], [168, 78], [152, 78]], hex('#7a5232'));
    lampGlow(b, 160, 80, 50, hex('#ffe0a0'), 0.4);
  }
  // chandeliers
  for (const x of [80, 240]) {
    b.vline(x, 0, 6, hex('#8a7a5a'));
    b.hline(x - 8, x + 8, 7, hex('#c8a048'));
    for (const dx of [-8, -3, 3, 8]) b.px(x + dx, 6, hex('#fff0b0'));
    lampGlow(b, x, 8, 26, hex('#ffe0a0'), 0.35);
  }
  return wins;
}

function atlasDesk(b: PixBuf): Rect[] {
  const R = rng(hash('atlas-desk'));
  wall(b, hex('#120e1a'), hex('#2a2030'));
  shelves(b, { x: 10, y: 10, w: 300, h: 70 }, hex('#3a2418'), R, 2);
  desk(b, 84, hex('#4a2c1a'));
  // the Atlas, open
  const page = hex('#e8dcb8');
  b.poly([[60, 172], [158, 162], [158, 98], [74, 104]], page);
  b.poly([[162, 162], [262, 172], [248, 104], [162, 98]], shade(page, -1));
  b.vline(160, 98, 164, hex('#9a8a6a'));
  const ink = hex('#7a5a3a');
  // sepia map lines on the left page
  for (let i = 0; i < 6; i++) {
    let x = 80 + R.int(0, 10);
    let y = 112 + i * 9;
    for (let k = 0; k < 12; k++) {
      const nx = x + R.int(4, 7);
      const ny = y + R.int(-2, 2);
      b.line(x, y, nx, ny, ink);
      x = nx;
      y = ny;
    }
  }
  // marginalia on the right page
  for (let y = 108; y < 160; y += 5) {
    const x0 = 170 + R.int(0, 6);
    const len = R.int(30, 70);
    for (let x = x0; x < x0 + len; x++) if (R.chance(0.7)) b.px(x, y, hex('#5a4a6a'));
  }
  b.disc(230, 120, 6, hex('#b89a70'), 90);
  // lamp, inkwell, quill
  greenLamp(b, 286, 96, hex('#ffd890'));
  lampGlow(b, 262, 112, 110, hex('#ffd890'), 0.32);
  b.rect(28, 140, 10, 10, hex('#1a1a30'));
  b.line(34, 140, 48, 112, hex('#f0ece0'));
  b.line(35, 140, 49, 112, hex('#c8c0b0'));
  return [];
}

function cloister(b: PixBuf, sky: Sky): Rect[] {
  const R = rng(hash('cloister'));
  const glass: Rect = { x: 0, y: 0, w: BW, h: 70 };
  vgrad(b, glass, sky.top, sky.bottom, 6);
  if (sky.glow) lampGlow(b, 160, 70, 140, sky.glow, 0.4);
  // far wall and roofline across the garden
  b.rect(0, 46, BW, 30, hex('#4a4458'));
  for (let x = 0; x < BW; x += 18) {
    b.rect(x + 4, 52, 8, 14, hex('#2a2a40'));
    b.disc(x + 8, 52, 4, hex('#2a2a40'));
    if (R.chance(0.4)) b.rect(x + 6, 56, 4, 8, hex('#ffd890'), 160);
  }
  b.poly([[0, 46], [BW, 46], [BW, 40], [0, 40]], hex('#3a3448'));
  // garden
  vgrad(b, { x: 0, y: 76, w: BW, h: 40 }, hex('#2a4a2a'), hex('#3a5a2a'), 4);
  for (let i = 0; i < 40; i++) b.px(R.int(0, BW), R.int(80, 112), hex('#6a8a3a'));
  b.rect(120, 84, 80, 14, hex('#4a3a24'));
  for (let x = 124; x < 196; x += 3) b.vline(x, 80, 84, hex('#c8b060'));
  // the arcade in front
  const stone = hex('#7a7088');
  b.rect(0, 0, BW, 10, shade(stone, -1));
  for (let i = 0; i <= 5; i++) {
    const x = i * 64;
    b.rect(x - 6, 0, 12, 130, stone);
    b.vline(x - 6, 0, 129, shade(stone, 1));
    b.vline(x + 5, 0, 129, shade(stone, -2));
    b.rect(x - 8, 118, 16, 12, shade(stone, -1));
  }
  for (let i = 0; i < 5; i++) {
    const cx = i * 64 + 32;
    for (let y = 10; y < 34; y++)
      for (let x = cx - 26; x <= cx + 26; x++) if (Math.hypot(x + 0.5 - cx, (y + 0.5 - 34) * 1.1) > 26) b.px(x, y, stone);
  }
  floorBoards(b, 130, hex('#5a5060'));
  return [glass, { x: 0, y: 70, w: BW, h: 48 }];
}

function roof(b: PixBuf, sky: Sky): Rect[] {
  const R = rng(hash('roof'));
  vgrad(b, { x: 0, y: 0, w: BW, h: 120 }, sky.top, sky.bottom, 7);
  if (sky.stars) for (let i = 0; i < 80; i++) b.px(R.int(0, BW), R.int(0, 80), [230, 230, 255], R.int(120, 255));
  // the city beyond
  let x = 0;
  while (x < BW) {
    const w = R.int(10, 26);
    const h = R.int(14, 40);
    b.rect(x, 110 - h, w, h, hex('#262238'));
    for (let wy = 112 - h; wy < 106; wy += 5) for (let wx = x + 2; wx < x + w - 2; wx += 4) if (R.chance(0.25)) b.px(wx, wy, hex('#ffd890'));
    x += w + R.int(0, 4);
  }
  b.disc(230, 84, 18, hex('#2e2a42'));
  b.rect(212, 84, 36, 26, hex('#2e2a42'));
  // lead roof slopes
  b.poly([[0, 120], [BW, 104], [BW, BH], [0, BH]], hex('#5a6070'));
  for (let i = 0; i < 16; i++) b.line(i * 22, 120 - i * 1.1, i * 22 - 10, BH, hex('#4a5060'));
  b.rect(40, 90, 12, 30, hex('#6a4a3a'));
  b.rect(38, 88, 16, 4, hex('#7a5a4a'));
  b.rect(270, 82, 14, 28, hex('#6a4a3a'));
  return [{ x: 0, y: 0, w: BW, h: BH }];
}

function geniza(b: PixBuf): Rect[] {
  const R = rng(hash('geniza'));
  wall(b, hex('#1a140e'), hex('#3a2a1a'));
  // stone courses
  for (let y = 4; y < 130; y += 9) {
    b.hline(0, BW - 1, y, hex('#2a2016'));
    for (let x = (y / 9) % 2 ? 0 : 14; x < BW; x += 28) b.vline(x, y, y + 8, hex('#2a2016'));
  }
  // niches stuffed with paper
  for (let i = 0; i < 6; i++) {
    const x = 14 + i * 52;
    b.rect(x, 26, 36, 70, hex('#120c08'));
    b.disc(x + 18, 26, 18, hex('#120c08'));
    for (let k = 0; k < 40; k++) {
      const px = x + R.int(2, 32);
      const py = R.int(30, 92);
      const c = mix(hex('#c8b088'), hex('#e8dcc0'), R.next());
      b.rect(px, py, R.int(3, 7), R.int(1, 3), c);
    }
  }
  floorBoards(b, 130, hex('#4a3a28'));
  for (let i = 0; i < 30; i++) b.rect(R.int(0, BW), R.int(134, 176), R.int(3, 8), 2, hex('#c8b088'));
  // an oil lamp
  b.poly([[150, 124], [170, 124], [166, 130], [154, 130]], hex('#8a5a2a'));
  b.disc(160, 120, 2, hex('#ffe080'));
  lampGlow(b, 160, 118, 110, hex('#ffc870'), 0.6);
  return [];
}

const cacheB = new Map<string, Backdrop>();

/** Paint (and cache) a backdrop. */
export function paintBackdrop(setting: SettingId, weather: Weather): Backdrop {
  const key = `${setting}|${weather}`;
  const hit = cacheB.get(key);
  if (hit) return hit;
  const b = new PixBuf(BW, BH);
  const sky = skyFor(setting, weather);
  let glass: Rect[] = [];
  let outdoor = false;
  switch (setting) {
    case 'reading-room':
      glass = readingRoom(b, sky, weather, false);
      break;
    case 'dawn':
      glass = readingRoom(b, sky, weather, true);
      break;
    case 'great-hall':
      glass = greatHall(b, sky, weather, false);
      break;
    case 'viva-hall':
      glass = greatHall(b, sky, weather, true);
      break;
    case 'atlas-desk':
      glass = atlasDesk(b);
      break;
    case 'cloister':
      glass = cloister(b, sky);
      outdoor = true;
      break;
    case 'roof':
      glass = roof(b, sky);
      outdoor = true;
      break;
    case 'geniza':
      glass = geniza(b);
      break;
  }
  const out = { buf: b, glass, outdoor };
  cacheB.set(key, out);
  return out;
}

const urlCache = new Map<string, string>();

export function backdropURL(setting: SettingId, weather: Weather): string {
  const key = `${setting}|${weather}`;
  const hit = urlCache.get(key);
  if (hit !== undefined) return hit;
  let url = '';
  try {
    url = paintBackdrop(setting, weather).buf.toCanvas().toDataURL();
  } catch {
    url = '';
  }
  urlCache.set(key, url);
  return url;
}
