/**
 * CHRONICLE v4 town engine: explorable reconstructions in an HD-2D spirit,
 * rendered with Canvas 2D at TW×TH.
 *
 * Frame pipeline:
 *   backdrop → ground → animated water (ripples, reflections, foam) →
 *   sketch overlays → depth-sorted buildings / props / people (each also
 *   writing to an emissive buffer, with occlusion) → overhead strings →
 *   light map (ambient + additive lights, multiplied in) → emissive pass →
 *   bloom (down-sampled emissive) → light shafts → colour grade →
 *   particles → tilt-shift depth of field → vignette → prompts and bubbles.
 */
import { TW, TH, type TownCallbacks, type TownEngine, type TownSetup, type TownActor, type TownSpot, type TownTarget } from './types';
import type { Input } from '../engine/input';
import type { Look } from '../content/types';
import { hex } from '../engine/color';
import { drawText, measure } from '../engine/font';
import { T, anchorPx, type Rect, type TownMap } from './format';
import { moveBody, canStand, elevationAt, depthSort, tileSolid, kindAt, regionAt, type Blocker } from './logic';
import { compileMap, type Compiled, type Obj } from './compile';
import { paintChar, paintAnimal, PLAYER_LOOK, CW, CH, FOOT, DIRS, type Dir } from './chars';
import { getMap, MAPS } from './maps';
import { h2 } from './kit/paint';
import { cinematicFor, cinematicDuration, cinematicPose, letterbox, captionAlpha, lampTimes, BAR_H, LAMP_RAMP, type Cinematic, type CamKey } from './cinematics';

/* ------------------------------- characters ------------------------------- */

interface Sheet {
  col: Record<Dir, HTMLCanvasElement[]>;
  emi: Record<Dir, (HTMLCanvasElement | null)[]>;
}

const sheetCache = new Map<string, Sheet>();

function sheetFor(key: string, paint: (d: Dir, f: number) => { col: { toCanvas(): HTMLCanvasElement }; emi: { toCanvas(): HTMLCanvasElement } | null }): Sheet {
  let s = sheetCache.get(key);
  if (s) return s;
  const col = {} as Sheet['col'];
  const emi = {} as Sheet['emi'];
  for (const d of DIRS) {
    col[d] = [];
    emi[d] = [];
    for (let f = 0; f < 6; f++) {
      const p = paint(d, f);
      col[d].push(p.col.toCanvas());
      emi[d].push(p.emi ? p.emi.toCanvas() : null);
    }
  }
  s = { col, emi };
  sheetCache.set(key, s);
  return s;
}

function lookSheet(look: Look, player = false): Sheet {
  const key = `${player ? 'P' : 'L'}|${look.skin}|${look.robe}|${look.trim}|${look.hair}|${look.hat ?? ''}|${look.prop ?? ''}|${look.elder ? 1 : 0}`;
  return sheetFor(key, (d, f) => paintChar(look, d, f, { player }));
}

function animalSheet(kind: string): Sheet {
  return sheetFor(`A|${kind}`, (d, f) => paintAnimal(kind, d, f));
}

interface Body {
  id: string;
  name: string;
  kind: 'player' | 'npc' | 'extra';
  x: number;
  y: number;
  dir: Dir;
  moving: boolean;
  anim: number;
  sheet: Sheet;
  home: { x: number; y: number };
  wander: number;
  area?: Rect;
  target?: { x: number; y: number };
  wait: number;
  bubble: boolean;
  speed: number;
  lookKey: string;
  small?: boolean;
}

/* --------------------------------- lights --------------------------------- */

const lightCache = new Map<string, HTMLCanvasElement>();
function lightSprite(color: string): HTMLCanvasElement {
  let c = lightCache.get(color);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const [r, gg, b] = hex(color);
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, `rgba(${r},${gg},${b},1)`);
  grd.addColorStop(0.2, `rgba(${r},${gg},${b},0.72)`);
  grd.addColorStop(0.5, `rgba(${r},${gg},${b},0.28)`);
  grd.addColorStop(0.8, `rgba(${r},${gg},${b},0.07)`);
  grd.addColorStop(1, `rgba(${r},${gg},${b},0)`);
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  lightCache.set(color, c);
  return c;
}

const moonCache = new Map<string, HTMLCanvasElement>();
/** A pixel crescent: a disc with an offset disc cut away (transparent, no sky-coloured patch). */
function moonSprite(r: number, color: string): HTMLCanvasElement {
  const k = `${r}|${color}`;
  let c = moonCache.get(k);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = r * 2 + 2;
  const g = c.getContext('2d')!;
  const [mr, mg, mb] = hex(color);
  for (let y = 0; y < c.height; y++)
    for (let x = 0; x < c.width; x++) {
      const dx = x + 0.5 - (r + 1);
      const dy = y + 0.5 - (r + 1);
      if (dx * dx + dy * dy > r * r) continue;
      const ex = dx - r * 0.5;
      const ey = dy + r * 0.25;
      if (ex * ex + ey * ey < r * r * 0.86) continue;
      const lit = 1 - Math.max(0, -dx / r) * 0.15;
      g.fillStyle = `rgb(${Math.round(mr * lit)},${Math.round(mg * lit)},${Math.round(mb * lit)})`;
      g.fillRect(x, y, 1, 1);
    }
  moonCache.set(k, c);
  return c;
}

function mk(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

/** Feature-detect ctx.filter (Safari exposes the property but ignores it). */
function detectFilter(): boolean {
  try {
    const [c, g] = mk(8, 1);
    if (!('filter' in g)) return false;
    g.filter = 'blur(2px)';
    if (g.filter !== 'blur(2px)') return false;
    g.fillStyle = '#fff';
    g.fillRect(3, 0, 2, 1);
    const [c2, g2] = mk(8, 1);
    g2.filter = 'blur(2px)';
    g2.drawImage(c, 0, 0);
    const d = g2.getImageData(0, 0, 8, 1).data;
    return d[3] > 0 && d[3] < 255;
  } catch {
    return false;
  }
}

/* -------------------------------- particles ------------------------------- */

/** Something drawn in front of the player this frame (for the occlusion ghost). */
interface Occluder {
  img: CanvasImageSource;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Particle {
  k: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  s: number;
  ph: number;
}

const compiledCache = new Map<string, Compiled>();

/** Compile (or fetch) a map. Exposed for the dev harness and tests. */
export function compiled(id: string): Compiled | null {
  const m = getMap(id);
  if (!m) return null;
  let c = compiledCache.get(id);
  if (!c) {
    c = compileMap(m);
    compiledCache.set(id, c);
  }
  return c;
}

const PROMPT_KEY = 'Z';

/** Ground kinds → footstep surfaces reported through onStep. */
const SURFACE: Record<string, string> = {
  earth: 'sand',
  sand: 'sand',
  dust: 'sand',
  gravel: 'gravel',
  shore: 'mud',
  mud: 'mud',
  grass: 'grass',
  dry: 'grass',
  field: 'grass',
  snow: 'snow',
  rock: 'stone',
  cobble: 'stone',
  flag: 'stone',
  brick: 'stone',
  plaster: 'stone',
  stone: 'stone',
  asphalt: 'stone',
  tile: 'tile',
  wood: 'wood',
  carpet: 'carpet',
  water: 'water',
  deep: 'water',
  reeds: 'water',
};

/** Dev/QA hooks (not part of the TownEngine contract). */
export interface TownDebug {
  teleport(anchor: string): void;
  moveTo(x: number, y: number): void;
  info(): Record<string, unknown>;
  setTime(sec: number): void;
}

/**
 * Era-entry establishing sequences (see cinematics.ts). Not yet part of the
 * TownEngine interface in types.ts; the integrator adds these two members.
 */
export interface TownCinematics {
  /**
   * Play the establishing sequence for mapId (which must be the loaded map).
   * Calls onDone when it ends or is skipped (Z, Enter or Escape). Returns
   * false and calls onDone at once when there is no sequence or map, the map
   * is not the one loaded, or reduced motion is on.
   */
  playCinematic(mapId: string, onDone?: () => void): boolean;
  /** True while a sequence is playing (input is reserved for skipping). */
  readonly cinematicPlaying: boolean;
}

interface CineState {
  id: string;
  def: Cinematic;
  shots: Cinematic['shots'];
  keys: CamKey[];
  total: number;
  t: number;
  onDone?: () => void;
  /** Lights and objects → the second they come on (lamps lighting one by one). */
  lamp: Map<object, number> | null;
  crowd: Body[];
  pose: CamKey;
}

export function createTown(cb: TownCallbacks): TownEngine & TownCinematics & { __debug: TownDebug } {
  const [canvas, ctx] = mk(TW, TH);
  const [zoomC, zctx] = mk(TW, TH);
  const captionCache = new Map<string, HTMLCanvasElement>();
  ctx.imageSmoothingEnabled = false;
  const [lightC, lctx] = mk(TW, TH);
  const [emisC, ectx] = mk(TW, TH);
  // sketches keep their paper colours: drawn to an unlit layer composited after lighting
  const [unlitC, uctx] = mk(TW, TH);
  const [halfC, hctx] = mk(TW / 2, TH / 2);
  const [quarterC, qctx] = mk(TW / 4, TH / 4);
  const [eighthC, e8ctx] = mk(TW / 8, TH / 8);
  const [bandC, bctx] = mk(TW, TH);
  const [smallC, sctx] = mk(TW / 3, TH / 3);
  const [ghostC, gctx] = mk(16, 32);
  const [waterC, wctx] = mk(TW, TH);
  const [dofMask, dmctx] = mk(TW, TH);
  const [vigC, vctx] = mk(TW, TH);
  const [paperC, pctx] = mk(64, 64);
  for (const g of [hctx, qctx, e8ctx, sctx]) {
    g.imageSmoothingEnabled = true;
    (g as CanvasRenderingContext2D & { imageSmoothingQuality?: string }).imageSmoothingQuality = 'high';
  }
  const filterOK = detectFilter();

  // feathered paper glow for unresolved regions
  {
    const grd = pctx.createRadialGradient(32, 32, 10, 32, 32, 34);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    pctx.fillStyle = grd;
    pctx.fillRect(0, 0, 64, 64);
  }

  // ripple patterns for water
  const ripple = (seed: number, alpha: number) => {
    const [c, g] = mk(96, 48);
    for (let i = 0; i < 26; i++) {
      const x = Math.floor(h2(i, 1, seed) * 96);
      const y = Math.floor(h2(i, 2, seed) * 48);
      const len = 3 + Math.floor(h2(i, 3, seed) * 9);
      g.fillStyle = `rgba(255,255,255,${alpha * (0.4 + h2(i, 4, seed) * 0.6)})`;
      g.fillRect(x, y, len, 1);
      if (x + len > 96) g.fillRect(x - 96, y, len, 1);
    }
    return c;
  };
  const rippleA = ripple(3, 0.35);
  const rippleB = ripple(9, 0.22);
  let patA: CanvasPattern | null = null;
  let patB: CanvasPattern | null = null;

  // cloud shadow texture
  const [cloudC, cctx] = mk(256, 256);
  {
    const img = cctx.createImageData(256, 256);
    for (let y = 0; y < 256; y++)
      for (let x = 0; x < 256; x++) {
        let v = 0;
        let a = 1;
        let f = 1 / 64;
        for (let o = 0; o < 3; o++) {
          // tileable value noise via wrapped hash grid
          const P = 256 * f;
          const fx = x * f;
          const fy = y * f;
          const xi = Math.floor(fx);
          const yi = Math.floor(fy);
          const u = fx - xi;
          const w = fy - yi;
          const hh = (i: number, j: number) => h2(((i % P) + P) % P, ((j % P) + P) % P, 99 + o);
          const s = (t: number) => t * t * (3 - 2 * t);
          const a0 = hh(xi, yi) + (hh(xi + 1, yi) - hh(xi, yi)) * s(u);
          const a1 = hh(xi, yi + 1) + (hh(xi + 1, yi + 1) - hh(xi, yi + 1)) * s(u);
          v += (a0 + (a1 - a0) * s(w)) * a;
          a *= 0.5;
          f *= 2;
        }
        v /= 1.75;
        const k = (y * 256 + x) * 4;
        const shadow = Math.max(0, Math.min(1, (v - 0.52) * 4));
        img.data[k] = img.data[k + 1] = img.data[k + 2] = 255 - shadow * 90;
        img.data[k + 3] = 255;
      }
    cctx.putImageData(img, 0, 0);
  }
  let cloudPat: CanvasPattern | null = null;

  let cur: Compiled | null = null;
  let waterLight: HTMLCanvasElement | null = null;
  let setupS: TownSetup | null = null;
  const player: Body = {
    id: 'player',
    name: 'You',
    kind: 'player',
    x: 0,
    y: 0,
    dir: 'down',
    moving: false,
    anim: 0,
    sheet: lookSheet(PLAYER_LOOK, true),
    home: { x: 0, y: 0 },
    wander: 0,
    wait: 0,
    bubble: false,
    speed: 74,
    lookKey: 'player',
  };
  let npcs = new Map<string, Body>();
  let extras: Body[] = [];
  let spots: TownSpot[] = [];
  const resolved = new Set<string>();
  const sweeps = new Map<string, number>();
  let reduce = false;
  let paused = false;
  let t = 0;
  const cam = { x: 0, y: 0 };
  let near: { target: TownTarget; label: string; x: number; y: number } | null = null;
  let lastLabel: string | null = null;
  let lastRegion: string | null | undefined = undefined;
  let lastStep = -1;
  let particles: Particle[] = [];
  let destroyed = false;
  let unlitActive = false;
  let cine: CineState | null = null;
  const SWEEP = 1.9;

  function buildStatic() {
    // vignette
    vctx.clearRect(0, 0, TW, TH);
    const vig = cur?.pal.vignette ?? 0.6;
    const grd = vctx.createRadialGradient(TW / 2, TH / 2, TH * 0.32, TW / 2, TH / 2, TW * 0.62);
    grd.addColorStop(0, 'rgba(4,3,12,0)');
    grd.addColorStop(0.6, `rgba(4,3,12,${vig * 0.35})`);
    grd.addColorStop(1, `rgba(4,3,12,${vig})`);
    vctx.fillStyle = grd;
    vctx.fillRect(0, 0, TW, TH);
    // DOF mask: blurred top and bottom bands
    dmctx.clearRect(0, 0, TW, TH);
    const interior = !!cur?.map.interior;
    const g2 = dmctx.createLinearGradient(0, 0, 0, TH);
    g2.addColorStop(0, 'rgba(0,0,0,1)');
    g2.addColorStop(interior ? 0.1 : 0.13, 'rgba(0,0,0,0.45)');
    g2.addColorStop(interior ? 0.2 : 0.26, 'rgba(0,0,0,0)');
    g2.addColorStop(interior ? 0.82 : 0.8, 'rgba(0,0,0,0)');
    g2.addColorStop(interior ? 0.92 : 0.9, 'rgba(0,0,0,0.5)');
    g2.addColorStop(1, 'rgba(0,0,0,1)');
    dmctx.fillStyle = g2;
    dmctx.fillRect(0, 0, TW, TH);
    // water light (keeps authored night water from being darkened twice)
    waterLight = null;
    if (cur?.water) {
      const [c, g] = mk(cur.W, cur.H);
      g.drawImage(cur.water.mask, 0, 0);
      g.globalCompositeOperation = 'source-in';
      g.fillStyle = cur.map.time === 'night' ? 'rgb(150,140,96)' : cur.map.time === 'dusk' ? 'rgb(40,80,100)' : 'rgb(0,0,0)';
      g.fillRect(0, 0, cur.W, cur.H);
      waterLight = c;
    }
  }

  function anchorFeet(id: string | undefined): { x: number; y: number } {
    const m = cur!.map;
    const a = (id && m.anchors[id]) || m.anchors.spawn || { x: m.w / 2, y: m.h / 2 };
    const p = anchorPx(a);
    return { x: p.x, y: p.y + 4 };
  }

  function lookKey(l: Look) {
    return `${l.skin}|${l.robe}|${l.trim}|${l.hair}|${l.hat}|${l.prop}|${l.elder}`;
  }

  function isMinerva(a: TownActor) {
    return a.id === 'minerva' || /minerva/i.test(a.name);
  }

  function syncActors(list: TownActor[]) {
    const next = new Map<string, Body>();
    for (const a of list) {
      const prev = npcs.get(a.id);
      const key = isMinerva(a) ? 'owl' : lookKey(a.look);
      const home = anchorFeet(a.anchor);
      const anc = cur!.map.anchors[a.anchor];
      const body: Body = prev ?? {
        id: a.id,
        name: a.name,
        kind: 'npc',
        x: home.x,
        y: home.y,
        dir: 'down',
        moving: false,
        anim: h2(a.id.length, a.name.length, 3) * 4,
        sheet: isMinerva(a) ? animalSheet('owl') : lookSheet(a.look),
        home,
        wander: 0,
        wait: 1 + h2(a.id.length, 1, 1) * 3,
        bubble: false,
        speed: 22,
        lookKey: key,
      };
      if (prev && prev.lookKey !== key) {
        body.sheet = isMinerva(a) ? animalSheet('owl') : lookSheet(a.look);
        body.lookKey = key;
      }
      if (prev && (prev.home.x !== home.x || prev.home.y !== home.y)) {
        body.x = home.x;
        body.y = home.y;
        body.target = undefined;
      }
      body.name = a.name;
      body.home = home;
      body.wander = (a.wander ?? 0) * T;
      body.area = anc?.wander ? { x: anc.wander.x * T, y: anc.wander.y * T, w: anc.wander.w * T, h: anc.wander.h * T } : undefined;
      body.bubble = !!a.bubble;
      next.set(a.id, body);
    }
    npcs = next;
  }

  function initExtras() {
    extras = (cur!.map.extras ?? []).map((e, i) => {
      const p = anchorPx(e);
      const kind = e.kind ?? 'person';
      const sheet = kind === 'person' && e.look ? lookSheet(e.look) : animalSheet(kind === 'person' ? 'cat' : kind);
      return {
        id: `extra${i}`,
        name: '',
        kind: 'extra' as const,
        x: p.x,
        y: p.y + 4,
        dir: e.dir ?? 'down',
        moving: false,
        anim: i * 0.7,
        sheet,
        home: { x: p.x, y: p.y + 4 },
        wander: (e.wander ?? 0) * T,
        wait: 1 + i * 0.37,
        bubble: false,
        speed: kind === 'pigeon' ? 14 : kind === 'cat' ? 26 : kind === 'goat' ? 30 : 18,
        lookKey: kind,
        small: kind !== 'person' && kind !== 'donkey' && kind !== 'camel',
      };
    });
  }

  function snapCamera() {
    const tgt = camTarget();
    cam.x = tgt.x;
    cam.y = tgt.y;
  }

  function camTarget() {
    const x = player.x - TW / 2;
    let y = player.y - elevationAt(cur!.grid, player.x, player.y - 2) - TH / 2 - 8;
    const bd = cur!.backdrop;
    if (bd) {
      // near the top of the map, lift the camera so the far bank and sky come into view
      const k = Math.max(0, Math.min(1, (bd.horizon + 260 - player.y) / 140));
      y -= k * k * (3 - 2 * k) * 96;
    }
    return clampCam(x, y);
  }

  function clampCam(x: number, y: number) {
    const W = cur!.W;
    const H = cur!.H;
    x = W <= TW ? (W - TW) / 2 : Math.max(0, Math.min(W - TW, x));
    y = H <= TH ? (H - TH) / 2 : Math.max(0, Math.min(H - TH, y));
    return { x, y };
  }

  /* ------------------------------- cinematics ------------------------------ */

  function playCinematic(mapId: string, onDone?: () => void): boolean {
    if (cine) endCinematic(false);
    const def = cinematicFor(mapId);
    if (!cur || destroyed || reduce || !def || cur.map.id !== mapId) {
      onDone?.();
      return false;
    }
    const m = cur.map;
    const shots = def.shots.filter((s) => !!m.anchors[s.anchor]);
    if (!shots.length) {
      onDone?.();
      return false;
    }
    const keys: CamKey[] = shots.map((s) => {
      const p = anchorPx(m.anchors[s.anchor]);
      const c = clampCam(p.x + (s.dx ?? 0) * T - TW / 2, p.y + (s.dy ?? 0) * T - TH / 2 - 8);
      return { x: c.x, y: c.y, zoom: s.zoom ?? 1 };
    });
    const total = cinematicDuration({ shots });
    let lamp: Map<object, number> | null = null;
    if (def.lamps && m.time !== 'day') {
      lamp = new Map();
      const start = anchorPx(m.anchors[shots[0].anchor]);
      const objs = cur.objs.filter((o) => o.emis.some(Boolean));
      const pts = [...cur.lights.map((l) => ({ x: l.x, y: l.y })), ...objs.map((o) => ({ x: o.wx + o.w / 2, y: o.wy + o.ay }))];
      const times = lampTimes(pts, start, total);
      cur.lights.forEach((l, i) => lamp!.set(l, times[i]));
      objs.forEach((o, i) => lamp!.set(o, times[cur!.lights.length + i]));
    }
    const crowd: Body[] = [];
    for (const c of def.crowd ?? []) {
      const a = m.anchors[c.anchor];
      if (!a || !c.looks.length) continue;
      const p = anchorPx(a);
      const r = (c.radius ?? 3) * T;
      for (let k = 0; k < c.n; k++) {
        for (let tries = 0; tries < 24; tries++) {
          const x = p.x + (Math.random() * 2 - 1) * r;
          const y = p.y + 4 + (Math.random() * 2 - 1) * r * 0.6;
          if (!canStand(cur.grid, x, y)) continue;
          crowd.push({
            id: `cine-${c.anchor}-${k}`,
            name: '',
            kind: 'extra',
            x,
            y,
            dir: k % 2 ? 'left' : 'right',
            moving: false,
            anim: k * 0.9,
            sheet: lookSheet(c.looks[k % c.looks.length]),
            home: { x, y },
            wander: r,
            wait: 0.2 + k * 0.35,
            bubble: false,
            speed: 20 + (k % 3) * 4,
            lookKey: 'cine',
            small: false,
          });
          break;
        }
      }
    }
    extras.push(...crowd);
    cine = { id: mapId, def, shots, keys, total, t: 0, onDone, lamp, crowd, pose: { ...keys[0] } };
    cam.x = keys[0].x;
    cam.y = keys[0].y;
    near = null;
    if (lastLabel !== null) {
      lastLabel = null;
      cb.onNear?.(null);
    }
    return true;
  }

  /** Finish the sequence: drop its passers-by, hand the camera back, call onDone. */
  function endCinematic(skipped: boolean) {
    const c = cine;
    if (!c) return;
    cine = null;
    if (c.crowd.length) extras = extras.filter((e) => !c.crowd.includes(e));
    if (cur && !destroyed) {
      if (skipped) snapCamera();
      else {
        cam.x = c.pose.x;
        cam.y = c.pose.y;
      }
    }
    c.onDone?.();
  }

  function updateCinematic(dt: number, input: Input) {
    const c = cine!;
    // skip keys belong to an open overlay while the town is paused
    if (!paused && (input.hit('confirm') || input.hit('menu'))) {
      endCinematic(true);
      return;
    }
    if (!paused) c.t += dt;
    const end = camTarget();
    const pose = cinematicPose(c.shots, c.keys, { x: end.x, y: end.y, zoom: 1 }, c.t);
    c.pose = pose;
    cam.x = pose.x;
    cam.y = pose.y;
    player.moving = false;
    player.anim += dt * 1.6;
    for (const n of npcs.values()) {
      if (!paused) think(n, dt);
      n.anim += dt * (n.moving ? 7 : 1.4);
    }
    for (const e of extras) {
      if (!paused) think(e, dt);
      e.anim += dt * (e.moving ? 7 : 1.2);
    }
    for (const [r, t0] of sweeps) if (t - t0 > SWEEP) sweeps.delete(r);
    updateParticles(dt);
    if (pose.done) endCinematic(false);
  }

  /** How far a lamp or window has come on (0–1) while lamps are lighting. */
  function lampK(key: object): number {
    const on = cine?.lamp?.get(key);
    if (on === undefined) return 1;
    return Math.max(0, Math.min(1, (cine!.t - on) / LAMP_RAMP));
  }

  function captionSprite(text: string): HTMLCanvasElement {
    let c = captionCache.get(text);
    if (c) return c;
    const [cv, g] = mk(measure(text) + 4, 13);
    drawText(g, text, 2, 0, '#f6e2a8', { shadow: '#0a0814' });
    captionCache.set(text, cv);
    c = cv;
    return c;
  }

  /** Push-in, letterbox, caption and the skip hint, over the finished frame. */
  function drawCinematic() {
    const c = cine!;
    const z = Math.max(1, c.pose.zoom);
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    if (z > 1.001) {
      zctx.clearRect(0, 0, TW, TH);
      zctx.drawImage(canvas, 0, 0);
      const sw = TW / z;
      const sh = TH / z;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(zoomC, (TW - sw) / 2, (TH - sh) / 2, sw, sh, 0, 0, TW, TH);
      ctx.imageSmoothingEnabled = false;
    }
    const bar = Math.round(BAR_H * letterbox(c.t, c.total));
    if (bar > 0) {
      ctx.fillStyle = '#05040a';
      ctx.fillRect(0, 0, TW, bar);
      ctx.fillRect(0, TH - bar, TW, bar);
      ctx.fillStyle = 'rgba(232,200,120,0.28)';
      ctx.fillRect(0, bar - 1, TW, 1);
      ctx.fillRect(0, TH - bar, TW, 1);
    }
    const a = captionAlpha(c.t, c.total);
    if (a > 0.01 && bar > 12) {
      const spr = captionSprite(c.def.caption);
      const s = spr.width * 2 <= TW - 24 ? 2 : 1;
      const w = spr.width * s;
      const h = spr.height * s;
      const x = Math.round((TW - w) / 2);
      const y = Math.round(TH - bar + (bar - h) / 2) + s;
      ctx.globalAlpha = a;
      ctx.drawImage(spr, x, y, w, h);
      // flanking rules
      const ry = Math.round(TH - bar / 2);
      const rule = Math.min(46, x - 10);
      if (rule > 8) {
        ctx.fillStyle = 'rgba(232,200,120,0.55)';
        ctx.fillRect(x - rule - 6, ry, rule, 1);
        ctx.fillRect(x + w + 6, ry, rule, 1);
      }
    }
    if (bar > 12) {
      ctx.globalAlpha = Math.min(1, bar / BAR_H) * 0.75;
      drawText(ctx, 'Z  Skip', TW - 8, Math.round((bar - 11) / 2), '#b8ac90', { align: 'right' });
    }
    ctx.restore();
  }

  /* --------------------------------- setup --------------------------------- */

  function setup(s: TownSetup) {
    const def: TownMap | undefined = getMap(s.map) ?? MAPS.archive ?? Object.values(MAPS)[0];
    if (!def) return;
    const changed = !cur || cur.map.id !== def.id;
    reduce = !!s.reduceMotion;
    if (cine && (changed || reduce)) endCinematic(true);
    if (changed) {
      cur = compiled(def.id);
      if (!cur) return;
      patA = patB = cloudPat = null;
      buildStatic();
      const sp = anchorFeet(s.spawn ?? 'spawn');
      player.x = sp.x;
      player.y = sp.y;
      player.dir = 'down';
      // nudge off solid ground if an anchor sits on an edge
      if (!canStand(cur.grid, player.x, player.y)) {
        for (let r = 2; r < 40; r += 2) {
          const opts = [[0, r], [0, -r], [r, 0], [-r, 0]];
          const ok = opts.find(([dx, dy]) => canStand(cur!.grid, player.x + dx, player.y + dy));
          if (ok) {
            player.x += ok[0];
            player.y += ok[1];
            break;
          }
        }
      }
      resolved.clear();
      sweeps.clear();
      for (const r of s.resolved) resolved.add(r);
      npcs = new Map();
      initExtras();
      particles = [];
      near = null;
      lastRegion = undefined;
      snapCamera();
    } else {
      for (const r of s.resolved)
        if (!resolved.has(r)) {
          resolved.add(r);
          if (cur!.map.sketch?.[r]) sweeps.set(r, t);
        }
      for (const r of [...resolved]) if (!s.resolved.includes(r)) resolved.delete(r);
    }
    setupS = s;
    syncActors(s.actors);
    spots = s.spots.filter((sp) => !!cur!.map.anchors[sp.anchor]);
  }

  /* --------------------------------- update -------------------------------- */

  /** Footstep surface under the player, for audio. */
  function surfaceAt(x: number, y: number): string {
    const g = cur!.grid;
    const tx = Math.floor(x / T);
    const ty = Math.floor(y / T);
    const st = g.stairs.find((s) => tx >= s.x && tx < s.x + s.w && ty >= s.y && ty < s.y + s.d);
    if (st) return st.material === 'wood' ? 'wood' : 'stone';
    return SURFACE[kindAt(g, tx, ty)] ?? 'stone';
  }

  function blockersFor(b: Body): Blocker[] {
    const out: Blocker[] = [];
    if (b !== player) out.push({ x: player.x, y: player.y, r: 8 });
    for (const n of npcs.values()) if (n !== b) out.push({ x: n.x, y: n.y, r: 7 });
    for (const e of extras) if (e !== b && !e.small) out.push({ x: e.x, y: e.y, r: 6 });
    return out;
  }

  function faceToward(b: Body, x: number, y: number) {
    const dx = x - b.x;
    const dy = y - b.y;
    b.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
  }

  function think(b: Body, dt: number) {
    const g = cur!.grid;
    const dp = Math.hypot(player.x - b.x, player.y - b.y);
    if (b.kind === 'npc' && dp < 30) {
      b.moving = false;
      b.target = undefined;
      faceToward(b, player.x, player.y);
      return;
    }
    if (b.kind === 'extra' && b.small && dp < 18 && b.wander > 0) {
      // animals scatter from the player
      const a = Math.atan2(b.y - player.y, b.x - player.x);
      b.target = { x: b.x + Math.cos(a) * 24, y: b.y + Math.sin(a) * 24 };
    }
    if (!b.wander || reduce && b.kind === 'extra') {
      b.moving = false;
      return;
    }
    if (!b.target) {
      b.wait -= dt;
      b.moving = false;
      if (b.wait > 0) return;
      for (let i = 0; i < 8; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * b.wander;
        let tx = b.home.x + Math.cos(a) * r;
        let ty = b.home.y + Math.sin(a) * r;
        if (b.area) {
          tx = Math.max(b.area.x + 4, Math.min(b.area.x + b.area.w - 4, tx));
          ty = Math.max(b.area.y + 6, Math.min(b.area.y + b.area.h - 2, ty));
        }
        if (canStand(g, tx, ty)) {
          b.target = { x: tx, y: ty };
          break;
        }
      }
      b.wait = 1.5 + Math.random() * 3.5;
      return;
    }
    const dx = b.target.x - b.x;
    const dy = b.target.y - b.y;
    const d = Math.hypot(dx, dy);
    if (d < 1.5) {
      b.target = undefined;
      b.moving = false;
      return;
    }
    const step = Math.min(d, b.speed * dt);
    const np = moveBody(g, b, (dx / d) * step, (dy / d) * step, blockersFor(b));
    const moved = Math.hypot(np.x - b.x, np.y - b.y);
    b.moving = moved > 0.05;
    if (!b.moving) b.target = undefined;
    b.x = np.x;
    b.y = np.y;
    faceToward(b, b.x + dx, b.y + dy);
  }

  function computeNear() {
    let best: typeof near = null;
    let bestScore = Infinity;
    const fx = player.dir === 'left' ? -1 : player.dir === 'right' ? 1 : 0;
    const fy = player.dir === 'up' ? -1 : player.dir === 'down' ? 1 : 0;
    const consider = (target: TownTarget, label: string, x: number, y: number, radius: number) => {
      const dx = x - player.x;
      const dy = y - player.y;
      const d = Math.hypot(dx, dy);
      if (d > radius) return;
      const facing = d > 0 ? (dx * fx + dy * fy) / d : 1;
      const score = d - facing * 8;
      if (score < bestScore) {
        bestScore = score;
        best = { target, label, x, y };
      }
    };
    for (const n of npcs.values()) consider({ kind: 'npc', id: n.id }, `Talk to ${n.name}`, n.x, n.y, 26);
    for (const s of spots) {
      const p = anchorFeet(s.anchor);
      consider({ kind: 'anchor', id: s.anchor }, s.label, p.x, p.y, 22);
    }
    return best;
  }

  function update(dt: number, input: Input) {
    if (!cur || destroyed) return;
    dt = Math.max(0, Math.min(dt || 0, 0.05));
    t += dt;
    if (cine) {
      updateCinematic(dt, input);
      return;
    }
    const g = cur.grid;
    if (!paused) {
      let dx = 0;
      let dy = 0;
      if (input.held('left')) dx -= 1;
      if (input.held('right')) dx += 1;
      if (input.held('up')) dy -= 1;
      if (input.held('down')) dy += 1;
      if (dx || dy) {
        const l = Math.hypot(dx, dy);
        const np = moveBody(g, player, (dx / l) * player.speed * dt, (dy / l) * player.speed * dt, blockersFor(player));
        player.moving = Math.hypot(np.x - player.x, np.y - player.y) > 0.01;
        player.x = np.x;
        player.y = np.y;
        if (Math.abs(dx) > 0 && Math.abs(dy) === 0) player.dir = dx < 0 ? 'left' : 'right';
        else if (Math.abs(dy) > 0 && Math.abs(dx) === 0) player.dir = dy < 0 ? 'up' : 'down';
        else if (player.dir === 'up' || player.dir === 'down') player.dir = dy < 0 ? 'up' : 'down';
        else player.dir = dx < 0 ? 'left' : 'right';
        if (!player.moving) player.moving = true; // walk in place against walls reads as effort
      } else player.moving = false;
    } else player.moving = false;
    const prevAnim = player.anim;
    player.anim += dt * (player.moving ? 9 : 1.6);
    if (player.moving) {
      // a footstep lands on walk frames 0 and 2 of the cycle
      const step = Math.floor(player.anim / 2);
      if (step !== Math.floor(prevAnim / 2) && step !== lastStep) {
        lastStep = step;
        cb.onStep?.(surfaceAt(player.x, player.y - 2));
      }
    }
    const region = regionAt(cur.map, Math.floor(player.x / T), Math.floor((player.y - 2) / T));
    if (region !== lastRegion) {
      lastRegion = region;
      cb.onRegion?.(region);
    }
    for (const n of npcs.values()) {
      if (!paused) think(n, dt);
      else n.moving = false;
      n.anim += dt * (n.moving ? 7 : 1.4);
    }
    for (const e of extras) {
      if (!paused) think(e, dt);
      e.anim += dt * (e.moving ? 7 : 1.2);
    }
    // what is the player next to?
    const nn = paused ? near : computeNear();
    near = nn;
    const label = nn ? nn.label : null;
    if (label !== lastLabel) {
      lastLabel = label;
      cb.onNear?.(label);
    }
    if (!paused && nn && input.hit('confirm')) {
      if (nn.target.kind === 'npc') {
        const b = npcs.get(nn.target.id);
        if (b) faceToward(b, player.x, player.y);
        faceToward(player, nn.x, nn.y);
      }
      cb.onInteract(nn.target);
    }
    // camera
    const tgt = camTarget();
    const k = 1 - Math.exp(-dt * (reduce ? 14 : 6));
    cam.x += (tgt.x - cam.x) * k;
    cam.y += (tgt.y - cam.y) * k;
    for (const [r, t0] of sweeps) if (t - t0 > (reduce ? 0.5 : SWEEP)) sweeps.delete(r);
    updateParticles(dt);
  }

  /* ------------------------------- particles ------------------------------- */

  function updateParticles(dt: number) {
    const atm = cur!.map.atmosphere ?? {};
    const kinds = atm.particles ?? [];
    const dens = atm.density ?? 1;
    const vx0 = cam.x;
    const vy0 = cam.y;
    const want = (k: string) => {
      if (reduce) return k === 'motes' ? 6 : 0;
      const base: Record<string, number> = { motes: 34, dust: 40, embers: 0, fireflies: 16, rain: 160, duststorm: 120, snow: 90, smoke: 0 };
      return Math.round((base[k] ?? 0) * dens);
    };
    const count: Record<string, number> = {};
    for (const p of particles) count[p.k] = (count[p.k] ?? 0) + 1;
    for (const k of kinds) {
      const n = want(k) - (count[k] ?? 0);
      for (let i = 0; i < n; i++) particles.push(spawn(k, vx0, vy0, true));
    }
    // embers from fires, smoke from chimneys
    if (!reduce) {
      if (kinds.includes('embers'))
        for (const h of cur!.hotspots)
          if (h.kind === 'fire' && h.x > vx0 - 20 && h.x < vx0 + TW + 20 && h.y > vy0 - 20 && h.y < vy0 + TH + 40 && Math.random() < dt * 1.6)
            particles.push({ k: 'ember', x: h.x + (Math.random() - 0.5) * 4, y: h.y, vx: (Math.random() - 0.5) * 8, vy: -14 - Math.random() * 14, life: 0, max: 1.4 + Math.random() * 1.4, s: 1, ph: Math.random() * 6 });
      for (const s of cur!.smoke) if (Math.random() < dt * 3) particles.push({ k: 'smokep', x: s.x, y: s.y, vx: 4 + Math.random() * 4, vy: -10 - Math.random() * 6, life: 0, max: 3 + Math.random() * 2, s: 2, ph: Math.random() * 6 });
    }
    const keep: Particle[] = [];
    for (const p of particles) {
      p.life += dt;
      if (p.k === 'fireflies') {
        p.vx += (Math.random() - 0.5) * 30 * dt;
        p.vy += (Math.random() - 0.5) * 30 * dt;
        p.vx *= 0.98;
        p.vy *= 0.98;
      }
      if (p.k === 'motes' || p.k === 'dust') {
        p.vx += Math.sin(t * 0.7 + p.ph) * 2 * dt;
      }
      if (!reduce || p.k === 'motes') {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
      const screen = p.k === 'rain' || p.k === 'duststorm' || p.k === 'snow';
      const sx = screen ? p.x : p.x - vx0;
      const sy = screen ? p.y : p.y - vy0;
      const out = sx < -40 || sx > TW + 40 || sy < -60 || sy > TH + 40;
      if (p.life < p.max && !out) keep.push(p);
      else if (kinds.includes(p.k as never) && !out && p.life >= p.max) keep.push(spawn(p.k, vx0, vy0, false));
    }
    particles = keep;
  }

  function spawn(k: string, vx0: number, vy0: number, anywhere: boolean): Particle {
    const r = Math.random;
    switch (k) {
      case 'rain':
        return { k, x: r() * (TW + 80) - 40, y: anywhere ? r() * TH : -10, vx: -60, vy: 320 + r() * 80, life: 0, max: 2, s: 1, ph: r() };
      case 'snow':
        return { k, x: r() * TW, y: anywhere ? r() * TH : -6, vx: -8 + r() * 6, vy: 14 + r() * 10, life: 0, max: 30, s: r() < 0.3 ? 2 : 1, ph: r() * 6 };
      case 'duststorm':
        return { k, x: anywhere ? r() * TW : TW + 20, y: r() * TH, vx: -160 - r() * 120, vy: (r() - 0.5) * 10, life: 0, max: 5, s: 2 + Math.floor(r() * 6), ph: r() };
      case 'fireflies': {
        const greens = cur!.hotspots.filter((h) => h.kind === 'green');
        const h = greens.length ? greens[Math.floor(r() * greens.length)] : { x: vx0 + r() * TW, y: vy0 + r() * TH };
        return { k, x: h.x + (r() - 0.5) * 40, y: h.y + (r() - 0.5) * 30, vx: 0, vy: 0, life: 0, max: 4 + r() * 5, s: 1, ph: r() * 6 };
      }
      case 'dust':
      case 'motes':
      default:
        return { k, x: vx0 + r() * TW, y: vy0 + r() * TH, vx: (r() - 0.3) * 4, vy: -2 - r() * 3, life: anywhere ? r() * 6 : 0, max: 6 + r() * 6, s: 1, ph: r() * 6 };
    }
  }

  /* --------------------------------- render -------------------------------- */

  function regionState(id: string | null): 'none' | 'sketch' | 'sweep' {
    if (!id) return 'none';
    if (sweeps.has(id)) return 'sweep';
    return resolved.has(id) ? 'none' : 'sketch';
  }

  function sweepFront(id: string): number {
    const t0 = sweeps.get(id);
    if (t0 === undefined) return 0;
    return Math.min(1, (t - t0) / (reduce ? 0.5 : SWEEP));
  }

  /** Clip to the not-yet-revealed part of a sweeping region (screen space). */
  function clipUnrevealed(g: CanvasRenderingContext2D, id: string, cx: number, cy: number) {
    const r = cur!.regions[id];
    const p = sweepFront(id);
    const len = r.w + r.h * 0.6;
    const front = p * (len + 40) - 20;
    const x0 = r.x - cx;
    const y0 = r.y - cy;
    const lineX = (y: number) => x0 + front - (y - y0) * 0.6;
    g.beginPath();
    g.moveTo(lineX(y0 - 10), y0 - 10);
    g.lineTo(x0 + r.w + 40, y0 - 10);
    g.lineTo(x0 + r.w + 40, y0 + r.h + 10);
    g.lineTo(lineX(y0 + r.h + 10), y0 + r.h + 10);
    g.closePath();
    g.clip();
  }

  function drawSketchOver(g: CanvasRenderingContext2D, id: string, cx: number, cy: number, draw: () => void) {
    const st = regionState(id);
    if (st === 'none') return;
    g.save();
    if (st === 'sweep') {
      if (reduce) g.globalAlpha = 1 - sweepFront(id);
      else clipUnrevealed(g, id, cx, cy);
    }
    draw();
    g.restore();
  }

  function frameOf(o: Obj): number {
    if (o.frames.length <= 1 || !o.fps) return 0;
    if (reduce && o.type === 'prop' && !o.emis.some(Boolean)) return 0;
    return Math.abs(Math.floor((t + o.phase) * o.fps)) % o.frames.length;
  }

  function drawBackdrop(cx: number, cy: number) {
    const bd = cur!.backdrop;
    const pal = cur!.pal;
    ctx.fillStyle = pal.void;
    ctx.fillRect(0, 0, TW, TH);
    if (!bd) return;
    const hz = bd.horizon - cy;
    if (hz > 0) {
      ctx.drawImage(bd.sky, 0, 0, 1, bd.skyH, 0, hz - bd.skyH, TW, bd.skyH);
      ctx.fillStyle = cur!.pal.sky[0];
      if (hz - bd.skyH > 0) ctx.fillRect(0, 0, TW, hz - bd.skyH);
    }
    for (const L of bd.layers) {
      const lx = Math.round(L.pl.ox - cx * L.pl.layer.parallax - (L.pl.ox === 0 ? 120 : 0));
      const ly = Math.round((L.pl.layer.y ?? bd.horizon) - cy - L.pl.base);
      ctx.drawImage(L.col, lx, ly);
    }
  }

  function drawSkyLights(cx: number, cy: number) {
    const bd = cur!.backdrop;
    if (!bd) return;
    const hz = bd.horizon - cy;
    if (hz <= 0) return;
    // stars
    for (const s of bd.stars) {
      const sx = Math.round(((s.x - cx * 0.05) % TW + TW) % TW);
      const sy = Math.round(hz - bd.skyH + s.y);
      if (sy > hz - 6 || sy < 0) continue;
      const tw = reduce ? 1 : 0.6 + 0.4 * Math.sin(t * 2 + s.ph);
      ctx.fillStyle = `rgba(230,236,255,${(s.b * tw).toFixed(2)})`;
      ctx.fillRect(sx, sy, 1, 1);
    }
    if (bd.moon) {
      const mx = Math.round(bd.moon.x - cx * 0.08);
      const my = Math.round(hz - bd.moon.y);
      const prev = ctx.globalCompositeOperation;
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.5;
      ctx.drawImage(lightSprite('#8090c8'), mx - bd.moon.r * 6, my - bd.moon.r * 6, bd.moon.r * 12, bd.moon.r * 12);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = prev;
      ctx.drawImage(moonSprite(bd.moon.r, bd.moon.color), mx - bd.moon.r - 1, my - bd.moon.r - 1);
    }
    for (const L of bd.layers) {
      if (!L.emi) continue;
      const lx = Math.round(L.pl.ox - cx * L.pl.layer.parallax - (L.pl.ox === 0 ? 120 : 0));
      const ly = Math.round((L.pl.layer.y ?? bd.horizon) - cy - L.pl.base);
      ectx.drawImage(L.emi, lx, ly);
    }
  }

  function drawWater(cx: number, cy: number) {
    const w = cur!.water;
    if (!w) return;
    const bb = w.bbox;
    if (bb.x - cx > TW || bb.y - cy > TH || bb.x + bb.w - cx < 0 || bb.y + bb.h - cy < 0) return;
    const pal = cur!.pal;
    wctx.globalCompositeOperation = 'source-over';
    wctx.clearRect(0, 0, TW, TH);
    if (!patA) patA = wctx.createPattern(rippleA, 'repeat');
    if (!patB) patB = wctx.createPattern(rippleB, 'repeat');
    const tt = reduce ? 0 : t;
    // ripples: two layers drifting against each other
    wctx.save();
    wctx.globalAlpha = 0.55;
    wctx.translate(Math.round(-cx + tt * 6) % 96, Math.round(-cy) % 48);
    wctx.fillStyle = patA!;
    wctx.fillRect(-96, -48, TW + 192, TH + 96);
    wctx.restore();
    wctx.save();
    wctx.globalAlpha = 0.45;
    wctx.translate(Math.round(-cx - tt * 4) % 96, Math.round(-cy + 17) % 48);
    wctx.fillStyle = patB!;
    wctx.fillRect(-96, -48, TW + 192, TH + 96);
    wctx.restore();
    const bd = cur!.backdrop;
    // far bank reflected in the river
    if (bd) {
      const hz = bd.horizon - cy;
      for (const L of bd.layers) {
        const lx = Math.round(L.pl.ox - cx * L.pl.layer.parallax - (L.pl.ox === 0 ? 120 : 0));
        const ly = Math.round((L.pl.layer.y ?? bd.horizon) - cy);
        const h = Math.min(L.flip.height, 60);
        wctx.globalAlpha = 0.42;
        for (let y = 0; y < h; y += 2) {
          const wob = reduce ? 0 : Math.round(Math.sin(t * 2 + y * 0.6) * (1 + y / 30));
          const srcY = L.flip.height - 1 - L.pl.base + y;
          if (srcY + 2 > L.flip.height) break;
          wctx.drawImage(L.flip, 0, srcY, L.flip.width, 2, lx + wob, ly + y, L.flip.width, 2);
        }
        wctx.globalAlpha = 1;
      }
      // moon column
      if (bd.moon) {
        const mx = Math.round(bd.moon.x - cx * 0.08);
        wctx.globalCompositeOperation = 'lighter';
        for (let y = Math.max(0, hz + 2); y < Math.min(TH, hz + 140); y += 2) {
          const k = (y - hz) / 140;
          const half = 2 + k * 9 + (reduce ? 0 : Math.sin(t * 3 + y * 0.9) * 2);
          const a = (1 - k) * 0.5 * (0.6 + 0.4 * h2(y, Math.floor(t * 6), 2));
          wctx.fillStyle = `rgba(230,230,200,${a.toFixed(2)})`;
          wctx.fillRect(Math.round(mx - half), y, Math.round(half * 2 * (0.3 + h2(y, 3, Math.floor(t * 4)) * 0.7)), 1);
        }
        wctx.globalCompositeOperation = 'source-over';
      }
    }
    // reflections of boats
    for (const o of cur!.objs) {
      if (!o.water) continue;
      const sx = o.wx - cx;
      const sy = o.wy - cy;
      if (sx > TW || sx + o.w < 0 || sy > TH + 40 || sy + o.h < -80) continue;
      const fr = o.frames[frameOf(o)];
      const wl = o.ay - 6;
      wctx.globalAlpha = 0.35;
      for (let y = 0; y < Math.min(wl, 64); y += 2) {
        const wob = reduce ? 0 : Math.round(Math.sin(t * 2.2 + y * 0.5 + o.phase) * (1 + y / 24));
        wctx.drawImage(fr, 0, wl - y - 2, o.w, 2, Math.round(sx) + wob, Math.round(sy + wl + y), o.w, 2);
      }
      wctx.globalAlpha = 1;
    }
    // light streaks under lamps that stand over water
    wctx.globalCompositeOperation = 'lighter';
    for (const l of cur!.lights) {
      const tx = Math.floor(l.x / T);
      const ty = Math.floor(l.y / T);
      const below = ty + 1 < cur!.grid.h && cur!.grid.kind[(ty + 1) * cur!.grid.w + tx] === 'water';
      const on = cur!.grid.kind[ty * cur!.grid.w + tx] === 'water';
      if (!below && !on) continue;
      if (regionState(l.region) === 'sketch') continue;
      const sx = l.x - cx;
      const sy = l.y - cy;
      if (sx < -20 || sx > TW + 20 || sy < -40 || sy > TH + 80) continue;
      const [r, g, b] = hex(l.color);
      for (let y = 0; y < 40; y += 2) {
        const a = (1 - y / 40) * 0.55 * l.i;
        const half = 1 + (reduce ? 0 : Math.sin(t * 4 + y + l.phase) * 1.5) + y * 0.08;
        wctx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(2)})`;
        wctx.fillRect(Math.round(sx - half), Math.round(sy + y), Math.max(1, Math.round(half * 2)), 1);
      }
    }
    // far-bank lamps streak too
    if (bd)
      for (const L of bd.layers)
        for (const lp of L.pl.lamps) {
          const sx = Math.round(L.pl.ox - cx * L.pl.layer.parallax - (L.pl.ox === 0 ? 120 : 0) + lp.x);
          const sy = Math.round((L.pl.layer.y ?? bd.horizon) - cy + (L.pl.base - lp.y));
          if (sx < -10 || sx > TW + 10) continue;
          const [r, g, b] = hex(lp.color);
          for (let y = 0; y < 26; y += 2) {
            const a = (1 - y / 26) * 0.5;
            const half = 1 + (reduce ? 0 : Math.sin(t * 4 + y + lp.x) * 1);
            wctx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(2)})`;
            wctx.fillRect(Math.round(sx - half), sy + y, Math.max(1, Math.round(half * 2)), 1);
          }
        }
    wctx.globalCompositeOperation = 'source-over';
    // foam
    const ff = reduce ? 0 : Math.abs(Math.floor(t * 3)) % w.foam.length;
    wctx.drawImage(w.foam[ff], bb.x - cx, bb.y - cy);
    // keep it to the water
    wctx.globalCompositeOperation = 'destination-in';
    wctx.drawImage(w.mask, -cx, -cy);
    wctx.globalCompositeOperation = 'source-over';
    void pal;
    ctx.drawImage(waterC, 0, 0);
  }

  function drawBody(b: Body, cx: number, cy: number) {
    const g = cur!.grid;
    const e = elevationAt(g, b.x, b.y - 2);
    const sx = Math.round(b.x - cx);
    const sy = Math.round(b.y - cy - e);
    if (sx < -30 || sx > TW + 30 || sy < -10 || sy > TH + 40) return;
    // soft contact shadow
    ctx.fillStyle = 'rgba(12,8,24,0.42)';
    ctx.beginPath();
    ctx.ellipse(sx, sy - 1, b.small ? 4 : 6, b.small ? 1.6 : 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
    const frames = b.sheet.col[b.dir];
    const fi = b.moving ? 2 + (Math.floor(b.anim) % 4) : Math.floor(b.anim) % 2;
    const img = frames[fi];
    const x = sx - CW / 2;
    const y = sy - FOOT - 1;
    ctx.drawImage(img, x, y);
    ectx.globalCompositeOperation = 'destination-out';
    ectx.drawImage(img, x, y);
    ectx.globalCompositeOperation = 'source-over';
    if (unlitActive) {
      uctx.globalCompositeOperation = 'destination-out';
      uctx.drawImage(img, x, y);
      uctx.globalCompositeOperation = 'source-over';
    }
    const em = b.sheet.emi[b.dir][fi];
    if (em) ectx.drawImage(em, x, y);
  }

  function drawObj(o: Obj, cx: number, cy: number) {
    const sx = Math.round(o.wx - cx);
    const sy = Math.round(o.wy - o.elev - cy);
    if (sx > TW || sx + o.w < 0 || sy > TH || sy + o.h < 0) return;
    const fi = frameOf(o);
    const img = o.frames[fi];
    const st = regionState(o.region);
    if (st === 'sketch' && o.sketch) {
      // the scene gets the silhouette (for occlusion), the unlit layer gets the drawing
      ctx.drawImage(img, sx, sy);
      ectx.globalCompositeOperation = 'destination-out';
      ectx.drawImage(o.sketch, sx, sy);
      ectx.globalCompositeOperation = 'source-over';
      uctx.drawImage(o.sketch, sx, sy);
      return;
    }
    ctx.drawImage(img, sx, sy);
    ectx.globalCompositeOperation = 'destination-out';
    ectx.drawImage(img, sx, sy);
    ectx.globalCompositeOperation = 'source-over';
    if (unlitActive) {
      uctx.globalCompositeOperation = 'destination-out';
      uctx.drawImage(img, sx, sy);
      uctx.globalCompositeOperation = 'source-over';
    }
    const em = o.emis[fi];
    if (em) {
      const k = cine?.lamp ? lampK(o) : 1;
      if (k >= 1) ectx.drawImage(em, sx, sy);
      else if (k > 0) {
        ectx.globalAlpha = k;
        ectx.drawImage(em, sx, sy);
        ectx.globalAlpha = 1;
      }
    }
    if (st === 'sweep' && o.sketch) {
      drawSketchOver(uctx, o.region!, cx, cy, () => uctx.drawImage(o.sketch!, sx, sy));
      drawSketchOver(ectx, o.region!, cx, cy, () => {
        ectx.globalCompositeOperation = 'destination-out';
        ectx.drawImage(o.sketch!, sx, sy);
      });
    }
  }

  function render() {
    if (!cur || destroyed) return;
    const pal = cur.pal;
    let cx = cam.x;
    let cy = cam.y;
    if (!reduce && !player.moving && !cine) {
      // a slow, tiny drift keeps the diorama alive
      cx += Math.sin(t * 0.21) * 0.8;
      cy += Math.sin(t * 0.17 + 1) * 0.6;
    }
    cx = Math.round(cx);
    cy = Math.round(cy);
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ectx.clearRect(0, 0, TW, TH);
    uctx.globalCompositeOperation = 'source-over';
    unlitActive = false;
    for (const id of Object.keys(cur.map.sketch ?? {})) {
      if (regionState(id) === 'none') continue;
      const r = cur.regions[id];
      if (r && r.x - cx < TW && r.y - cy < TH && r.x + r.w - cx > 0 && r.y + r.h - cy > 0) unlitActive = true;
    }
    if (unlitActive) uctx.clearRect(0, 0, TW, TH);

    drawBackdrop(cx, cy);
    ctx.drawImage(cur.ground, -cx, -cy);
    drawWater(cx, cy);
    for (const gs of cur.groundSketch) {
      const sx = gs.x - cx;
      const sy = gs.y - cy;
      if (sx > TW || sy > TH || sx + gs.c.width < 0 || sy + gs.c.height < 0) continue;
      drawSketchOver(uctx, gs.id, cx, cy, () => uctx.drawImage(gs.c, sx, sy));
    }

    // depth-sorted scene
    type D = { sort: number; layer: number; o?: Obj; b?: Body };
    const items: D[] = [];
    for (const o of cur.objs) {
      const sx = o.wx - cx;
      const sy = o.wy - o.elev - cy;
      if (sx > TW || sx + o.w < 0 || sy > TH || sy + o.h < 0) continue;
      items.push({ sort: o.sort, layer: 1, o });
    }
    items.push({ sort: player.y, layer: 2, b: player });
    for (const n of npcs.values()) items.push({ sort: n.y, layer: 2, b: n });
    for (const e of extras) items.push({ sort: e.y, layer: 2, b: e });
    // what is drawn in front of the player, for the occlusion ghost
    const occ: Occluder[] = [];
    let afterPlayer = false;
    for (const it of depthSort(items)) {
      if (it.o) {
        drawObj(it.o, cx, cy);
        if (afterPlayer) {
          const img = it.o.frames[frameOf(it.o)];
          occ.push({ img, x: Math.round(it.o.wx - cx), y: Math.round(it.o.wy - it.o.elev - cy), w: it.o.w, h: it.o.h });
        }
      } else if (it.b) {
        drawBody(it.b, cx, cy);
        if (it.b === player) afterPlayer = true;
      }
    }
    for (const o of cur.overhead) {
      const sx = o.wx - cx;
      const sy = o.wy - cy;
      if (sx > TW || sy > TH || sx + o.col.width < 0 || sy + o.col.height < 0) continue;
      if (regionState(o.region) === 'sketch') continue;
      occ.push({ img: o.col, x: sx, y: sy, w: o.col.width, h: o.col.height });
      ctx.drawImage(o.col, sx, sy);
      if (unlitActive) {
        uctx.globalCompositeOperation = 'destination-out';
        uctx.drawImage(o.col, sx, sy);
        uctx.globalCompositeOperation = 'source-over';
      }
      if (o.emi) ectx.drawImage(o.emi, sx, sy);
    }

    /* ------------------------------ lighting ------------------------------ */
    lctx.globalCompositeOperation = 'source-over';
    lctx.globalAlpha = 1;
    const [ar, ag, ab] = pal.ambient;
    lctx.fillStyle = `rgb(${ar},${ag},${ab})`;
    lctx.fillRect(0, 0, TW, TH);
    lctx.globalCompositeOperation = 'lighter';
    const bd = cur.backdrop;
    if (bd) {
      // the sky and far bank are authored in their final colours
      const hz = bd.horizon - cy;
      if (hz > 0) {
        lctx.fillStyle = '#ffffff';
        lctx.fillRect(0, 0, TW, hz);
      }
    }
    if (waterLight) lctx.drawImage(waterLight, -cx, -cy);
    if (cur.map.atmosphere?.clouds && !cur.map.interior) {
      // cloud shadows are applied later as a multiply
    }
    const lm = pal.lights;
    for (const l of cur.lights) {
      const st = regionState(l.region);
      if (st === 'sketch') continue;
      const sx = l.x - cx;
      const sy = l.y - l.z - cy;
      if (sx < -l.r || sx > TW + l.r || sy < -l.r || sy > TH + l.r + l.z) continue;
      let i = l.i * lm;
      if (l.flicker && !reduce) i *= 1 - l.flicker * (0.5 + 0.5 * Math.sin(t * 9 + l.phase) * Math.sin(t * 5.3 + l.phase * 1.7));
      if (st === 'sweep') i *= sweepFront(l.region!);
      if (cine?.lamp) {
        i *= lampK(l);
        if (i <= 0.001) continue;
      }
      const spr = lightSprite(l.color);
      lctx.globalAlpha = Math.min(1, i);
      lctx.drawImage(spr, sx - l.r, sy - l.r, l.r * 2, l.r * 2);
      if (l.z > 12) {
        // pool of light on the ground beneath a raised lamp
        lctx.globalAlpha = Math.min(1, i * 0.55);
        lctx.drawImage(spr, sx - l.r * 0.7, l.y - cy - l.r * 0.35, l.r * 1.4, l.r * 0.7);
      }
    }
    if (pal.carry.i > 0) {
      lctx.globalAlpha = pal.carry.i;
      const r = pal.carry.r;
      lctx.drawImage(lightSprite(pal.carry.color), player.x - cx - r, player.y - cy - 12 - r, r * 2, r * 2);
    }
    lctx.globalAlpha = 1;
    lctx.globalCompositeOperation = 'source-over';
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(lightC, 0, 0);
    if (cur.map.atmosphere?.clouds && !cur.map.interior) {
      if (!cloudPat) cloudPat = ctx.createPattern(cloudC, 'repeat');
      ctx.save();
      ctx.globalAlpha = cur.map.time === 'night' ? 0.35 : 0.6;
      ctx.translate(Math.round(-cx * 1 + (reduce ? 0 : t * 5)) % 256, Math.round(-cy + (reduce ? 0 : t * 2)) % 256);
      ctx.fillStyle = cloudPat!;
      ctx.fillRect(-256, -256, TW + 512, TH + 512);
      ctx.restore();
    }
    ctx.globalCompositeOperation = 'source-over';

    /* ------------------------------ sketches ------------------------------ */
    if (unlitActive) {
      // paper under night air: a faint cool cast so the drawing sits in the scene
      uctx.globalCompositeOperation = 'source-atop';
      uctx.fillStyle = cur.map.time === 'night' ? 'rgba(30,36,90,0.2)' : 'rgba(90,60,30,0.08)';
      uctx.fillRect(0, 0, TW, TH);
      uctx.globalCompositeOperation = 'source-over';
      // A ghost, not a blank: the unproven reconstruction lets a little of the
      // place show through, so the scene stays beautiful before it is resolved.
      ctx.globalAlpha = 0.8;
      ctx.drawImage(unlitC, 0, 0);
      ctx.globalAlpha = 1;
    }

    /* ------------------------- emissive and bloom ------------------------- */
    drawSkyLights(cx, cy);
    ctx.drawImage(emisC, 0, 0);
    hctx.clearRect(0, 0, TW / 2, TH / 2);
    hctx.drawImage(emisC, 0, 0, TW / 2, TH / 2);
    qctx.clearRect(0, 0, TW / 4, TH / 4);
    qctx.drawImage(halfC, 0, 0, TW / 4, TH / 4);
    e8ctx.clearRect(0, 0, TW / 8, TH / 8);
    e8ctx.drawImage(quarterC, 0, 0, TW / 8, TH / 8);
    ctx.imageSmoothingEnabled = true;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.5;
    ctx.drawImage(halfC, 0, 0, TW, TH);
    ctx.globalAlpha = 0.6;
    ctx.drawImage(quarterC, 0, 0, TW, TH);
    ctx.globalAlpha = 0.55;
    ctx.drawImage(eighthC, 0, 0, TW, TH);
    // light shafts
    for (const b of cur.beams) {
      const sx = b.wx - cx;
      const sy = b.wy - cy;
      if (sx > TW || sy > TH || sx + b.canvas.width < 0 || sy + b.canvas.height < 0) continue;
      ctx.globalAlpha = Math.min(1, b.i * (reduce ? 0.8 : 0.72 + 0.12 * Math.sin(t * 0.5 + b.wx)));
      ctx.drawImage(b.canvas, sx, sy);
    }
    ctx.globalAlpha = 1;
    ctx.imageSmoothingEnabled = false;

    /* -------------------------------- grade ------------------------------- */
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = pal.liftAmt;
    ctx.fillStyle = pal.lift;
    ctx.fillRect(0, 0, TW, TH);
    ctx.globalCompositeOperation = 'soft-light';
    ctx.globalAlpha = pal.gradeAmt;
    ctx.fillStyle = pal.grade;
    ctx.fillRect(0, 0, TW, TH);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    const haze = cur.map.atmosphere?.haze;
    if (haze) {
      const g = ctx.createLinearGradient(0, 0, 0, TH * 0.5);
      const [r, gg, b] = hex(haze);
      g.addColorStop(0, `rgba(${r},${gg},${b},0.35)`);
      g.addColorStop(1, `rgba(${r},${gg},${b},0)`);
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, TW, TH * 0.5);
      ctx.globalCompositeOperation = 'source-over';
    }

    /* ------------------------------ sweep glow ----------------------------- */
    for (const [id] of sweeps) {
      if (reduce) continue;
      const r = cur.regions[id];
      const p = sweepFront(id);
      const len = r.w + r.h * 0.6;
      const front = p * (len + 40) - 20;
      const x0 = r.x - cx;
      const y0 = r.y - cy;
      ctx.globalCompositeOperation = 'lighter';
      for (let y = Math.max(0, Math.floor(y0)); y < Math.min(TH, y0 + r.h); y++) {
        const lx = x0 + front - (y - y0) * 0.6;
        if (lx < x0 - 4 || lx > x0 + r.w + 4) continue;
        const a = 0.55 * Math.sin(p * Math.PI);
        ctx.fillStyle = `rgba(255,214,130,${a.toFixed(2)})`;
        ctx.fillRect(Math.round(lx) - 2, y, 3, 1);
        ctx.fillStyle = `rgba(255,240,200,${(a * 0.9).toFixed(2)})`;
        ctx.fillRect(Math.round(lx), y, 1, 1);
        if (Math.random() < 0.04) particles.push({ k: 'spark', x: lx + cx, y: y + cy, vx: (Math.random() - 0.5) * 20, vy: -10 - Math.random() * 20, life: 0, max: 0.8 + Math.random() * 0.6, s: 1, ph: Math.random() * 6 });
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    /* ------------------------------ particles ----------------------------- */
    drawParticles(cx, cy);

    /* ------------------------- tilt-shift and vignette ------------------------ */
    bctx.globalCompositeOperation = 'source-over';
    bctx.clearRect(0, 0, TW, TH);
    if (filterOK) {
      bctx.filter = 'blur(1.3px)';
      bctx.drawImage(canvas, 0, 0);
      bctx.filter = 'none';
    } else {
      sctx.clearRect(0, 0, TW / 3, TH / 3);
      sctx.drawImage(canvas, 0, 0, TW / 3, TH / 3);
      bctx.imageSmoothingEnabled = true;
      bctx.drawImage(smallC, 0, 0, TW, TH);
    }
    bctx.globalCompositeOperation = 'destination-in';
    bctx.drawImage(dofMask, 0, 0);
    bctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(bandC, 0, 0);
    ctx.drawImage(vigC, 0, 0);

    /* ------------------------ the player behind scenery ----------------------- */
    if (!cine) drawPlayerGhost(cx, cy, occ);

    /* --------------------------- bubbles and prompt -------------------------- */
    if (cine) drawCinematic();
    else drawUI(cx, cy);
  }

  /**
   * Where scenery in front hides the player, show the hidden pixels faintly
   * (an x-ray), so the player is never lost behind a wall or a portal.
   */
  function drawPlayerGhost(cx: number, cy: number, occ: Occluder[]) {
    if (!occ.length || !cur) return;
    const e = elevationAt(cur.grid, player.x, player.y - 2);
    const fi = player.moving ? 2 + (Math.floor(player.anim) % 4) : Math.floor(player.anim) % 2;
    const img = player.sheet.col[player.dir][fi];
    const w = img.width;
    const h = img.height;
    const x = Math.round(player.x - cx) - CW / 2;
    const y = Math.round(player.y - cy - e) - FOOT - 1;
    const hit = occ.filter((o) => o.x < x + w && o.x + o.w > x && o.y < y + h && o.y + o.h > y);
    if (!hit.length) return;
    if (ghostC.width !== w || ghostC.height !== h) {
      ghostC.width = w;
      ghostC.height = h;
    }
    gctx.globalCompositeOperation = 'source-over';
    gctx.clearRect(0, 0, w, h);
    for (const o of hit) gctx.drawImage(o.img, o.x - x, o.y - y);
    gctx.globalCompositeOperation = 'destination-in';
    gctx.drawImage(img, 0, 0);
    // x-ray: the sprite's own pixels, faint, only where they are hidden
    gctx.globalCompositeOperation = 'source-in';
    gctx.drawImage(img, 0, 0);
    gctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 0.55;
    ctx.drawImage(ghostC, x, y);
    ctx.globalAlpha = 1;
  }

  function drawParticles(cx: number, cy: number) {
    for (const p of particles) {
      const screen = p.k === 'rain' || p.k === 'duststorm' || p.k === 'snow';
      const sx = Math.round(screen ? p.x : p.x - cx);
      const sy = Math.round(screen ? p.y : p.y - cy);
      const fade = Math.min(1, p.life / 0.6, (p.max - p.life) / 0.8);
      switch (p.k) {
        case 'motes':
        case 'dust': {
          ctx.globalCompositeOperation = 'lighter';
          const tw = reduce ? 0.7 : 0.5 + 0.5 * Math.sin(t * 2 + p.ph);
          ctx.fillStyle = p.k === 'motes' ? `rgba(255,220,160,${(0.55 * fade * tw).toFixed(2)})` : `rgba(220,200,160,${(0.35 * fade).toFixed(2)})`;
          ctx.fillRect(sx, sy, 1, 1);
          break;
        }
        case 'ember':
        case 'spark': {
          ctx.globalCompositeOperation = 'lighter';
          const a = fade * (0.6 + 0.4 * Math.sin(t * 20 + p.ph));
          ctx.fillStyle = p.k === 'ember' ? `rgba(255,150,60,${a.toFixed(2)})` : `rgba(255,230,160,${a.toFixed(2)})`;
          ctx.fillRect(sx, sy, 1, 1);
          ctx.fillStyle = `rgba(255,120,40,${(a * 0.25).toFixed(2)})`;
          ctx.fillRect(sx - 1, sy - 1, 3, 3);
          break;
        }
        case 'fireflies': {
          ctx.globalCompositeOperation = 'lighter';
          const blink = Math.max(0, Math.sin(t * 2.4 + p.ph * 3));
          const a = fade * blink;
          ctx.fillStyle = `rgba(210,255,120,${a.toFixed(2)})`;
          ctx.fillRect(sx, sy, 1, 1);
          ctx.fillStyle = `rgba(180,255,90,${(a * 0.3).toFixed(2)})`;
          ctx.fillRect(sx - 1, sy - 1, 3, 3);
          break;
        }
        case 'rain': {
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = 'rgba(180,200,230,0.45)';
          for (let k = 0; k < 6; k++) ctx.fillRect(sx - Math.round(k * 0.2), sy - k, 1, 1);
          break;
        }
        case 'snow': {
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = 'rgba(240,244,255,0.8)';
          ctx.fillRect(sx + Math.round(Math.sin(t + p.ph) * 2), sy, p.s, p.s);
          break;
        }
        case 'duststorm': {
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = 'rgba(210,170,110,0.35)';
          ctx.fillRect(sx, sy, p.s * 3, 1);
          break;
        }
        case 'smokep': {
          ctx.globalCompositeOperation = 'source-over';
          const r = 2 + p.life * 3;
          ctx.fillStyle = `rgba(90,86,96,${(0.25 * fade).toFixed(2)})`;
          ctx.fillRect(sx - r, sy - r * 0.7, r * 2, r * 1.4);
          break;
        }
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    if (cur!.map.atmosphere?.particles?.includes('duststorm')) {
      ctx.fillStyle = 'rgba(200,150,90,0.18)';
      ctx.fillRect(0, 0, TW, TH);
    }
  }

  function bubble(x: number, y: number) {
    const w = 15;
    const h = 9;
    const bx = Math.round(x - w / 2);
    const by = Math.round(y - h);
    ctx.fillStyle = '#1a1424';
    ctx.fillRect(bx + 1, by - 1, w - 2, h + 2);
    ctx.fillRect(bx - 1, by + 1, w + 2, h - 2);
    ctx.fillRect(bx, by, w, h);
    ctx.fillStyle = '#f4f0e6';
    ctx.fillRect(bx + 1, by, w - 2, h);
    ctx.fillRect(bx, by + 1, w, h - 2);
    // tail
    ctx.fillStyle = '#1a1424';
    ctx.fillRect(bx + 4, by + h, 3, 2);
    ctx.fillStyle = '#f4f0e6';
    ctx.fillRect(bx + 5, by + h, 1, 1);
    ctx.fillStyle = '#3a3048';
    for (let i = 0; i < 3; i++) ctx.fillRect(bx + 4 + i * 3, by + 4, 2, 2);
  }

  function glint(x: number, y: number) {
    const s = reduce ? 2 : 2 + Math.round((Math.sin(t * 3.2) * 0.5 + 0.5) * 3);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = 'rgba(255,240,180,0.9)';
    ctx.fillRect(x, y - s, 1, s * 2 + 1);
    ctx.fillRect(x - s, y, s * 2 + 1, 1);
    ctx.fillStyle = 'rgba(255,220,120,0.5)';
    ctx.fillRect(x - 1, y - 1, 3, 3);
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawUI(cx: number, cy: number) {
    const g = cur!.grid;
    for (const s of spots) {
      if (!s.fresh) continue;
      const p = anchorFeet(s.anchor);
      const e = elevationAt(g, p.x, p.y - 2);
      const sx = Math.round(p.x - cx);
      const sy = Math.round(p.y - cy - e - 14 + (reduce ? 0 : Math.sin(t * 2) * 1.5));
      if (sx < -8 || sx > TW + 8 || sy < -8 || sy > TH + 8) continue;
      glint(sx, sy);
    }
    for (const n of npcs.values()) {
      if (!n.bubble) continue;
      const e = elevationAt(g, n.x, n.y - 2);
      const sx = Math.round(n.x - cx);
      const sy = Math.round(n.y - cy - e - FOOT - 2 + (reduce ? 0 : Math.round(Math.sin(t * 2.5 + n.anim) * 1)));
      if (sx < -10 || sx > TW + 10 || sy < -10 || sy > TH + 10) continue;
      bubble(sx + 6, sy);
    }
    if (near && !paused) {
      const e = elevationAt(g, near.x, near.y - 2);
      const isNpc = near.target.kind === 'npc';
      // never wider than the screen: long labels are shortened with an ellipsis
      let label = near.label;
      const room = TW - 6 - (measure(PROMPT_KEY) + 5) - 12;
      if (measure(label) > room) {
        while (label.length > 4 && measure(label + '...') > room) label = label.slice(0, -1);
        label = label.trimEnd() + '...';
      }
      const tw = measure(label);
      const kw = measure(PROMPT_KEY) + 5;
      const w = tw + kw + 12;
      const h = 13;
      let x = Math.round(near.x - cx - w / 2);
      let y = Math.round(near.y - cy - e - (isNpc ? FOOT + 18 : 30));
      x = Math.max(3, Math.min(TW - w - 3, x));
      y = Math.max(3, Math.min(TH - h - 3, y));
      ctx.fillStyle = 'rgba(10,8,20,0.82)';
      ctx.fillRect(x + 1, y, w - 2, h);
      ctx.fillRect(x, y + 1, w, h - 2);
      ctx.fillStyle = 'rgba(232,200,120,0.9)';
      ctx.fillRect(x + 1, y, w - 2, 1);
      ctx.fillStyle = 'rgba(232,200,120,0.35)';
      ctx.fillRect(x + 1, y + h - 1, w - 2, 1);
      // keycap
      ctx.fillStyle = '#e8e4f4';
      ctx.fillRect(x + 4, y + 2, kw, 9);
      ctx.fillStyle = '#a8a0c0';
      ctx.fillRect(x + 4, y + 10, kw, 1);
      drawText(ctx, PROMPT_KEY, x + 7, y + 1, '#1a1426');
      drawText(ctx, label, x + kw + 9, y + 1, '#fff4d8', { shadow: '#0a0814' });
    }
  }

  const debug: TownDebug = {
    teleport(id: string) {
      if (!cur) return;
      const p = anchorFeet(id);
      player.x = p.x;
      player.y = p.y;
      snapCamera();
    },
    moveTo(x: number, y: number) {
      player.x = x;
      player.y = y;
      snapCamera();
    },
    info() {
      return { map: cur?.map.id ?? null, x: player.x, y: player.y, cam: { ...cam }, near: near?.label ?? null, lights: cur?.lights.length ?? 0, objs: cur?.objs.length ?? 0, filter: filterOK, particles: particles.length, cinematic: cine ? { id: cine.id, t: cine.t, total: cine.total, shot: (cine.pose as CamKey & { shot?: number }).shot ?? 0 } : null };
    },
    setTime(sec: number) {
      t = sec;
    },
  };

  return {
    canvas,
    __debug: debug,
    setup,
    update,
    render,
    setPaused(p: boolean) {
      paused = p;
    },
    playCinematic,
    get cinematicPlaying() {
      return !!cine;
    },
    destroy() {
      destroyed = true;
      cine = null;
      npcs.clear();
      extras = [];
      particles = [];
      cur = null;
      void setupS;
    },
  };
}

/** Internal hooks for the dev harness and QA (not part of the contract). */
export const __townInternals = { compiledCache, sheetCache, tileSolid };
