/**
 * Development harness: mounts a town map on a canvas with sample people and
 * every anchor as a hotspot, so maps can be walked and screenshotted before
 * the engine is wired into Game.ts.
 *
 * Keys: arrows/WASD move, Z interacts, R resolves the next sketch region,
 * B toggles reduced motion, C toggles speech bubbles.
 */
import { Input } from '../engine/input';
import type { Look } from '../content/types';
import { createTown } from './engine';
import { getMap, MAPS } from './maps';
import type { TownActor, TownSetup } from './types';
import { TW, TH } from './types';

const SAMPLE_LOOKS: Look[] = [
  { skin: '#c8956a', robe: '#3a5a7a', trim: '#e8d8b0', hair: '#2a1a14', hat: 'turban', prop: 'scroll' },
  { skin: '#a8754a', robe: '#7a3a2a', trim: '#d8b860', hair: '#1a1210', hat: 'turban', prop: 'none', elder: true },
  { skin: '#d8a880', robe: '#2f5a4a', trim: '#c8a050', hair: '#3a2418', hat: 'veil', prop: 'basket' },
  { skin: '#b07a50', robe: '#e0d4b8', trim: '#3a6a8a', hair: '#1e1410', hat: 'cap', prop: 'quill' },
  { skin: '#c89068', robe: '#5a3a6a', trim: '#e8c060', hair: '#2a1a10', hat: 'scarf', prop: 'lamp' },
  { skin: '#9a6a44', robe: '#8a6a3a', trim: '#e8e0d0', hair: '#141010', hat: 'wrap', prop: 'none' },
  { skin: '#e0b090', robe: '#2a3a5a', trim: '#b8b8c8', hair: '#5a3a24', hat: 'hood', prop: 'book' },
];

export interface TownDevHandle {
  destroy(): void;
}

export function mountTownDev(container: HTMLElement, mapId: string): TownDevHandle {
  const map = getMap(mapId) ?? MAPS.archive;
  const input = new Input();
  input.attach();
  const log = document.createElement('div');
  log.style.cssText = 'position:fixed;left:8px;bottom:8px;color:#e8e0c8;font:12px monospace;background:rgba(0,0,0,.55);padding:4px 8px;pointer-events:none;max-width:60vw';
  const town = createTown({
    onInteract: (t) => {
      log.textContent = `interact: ${t.kind} ${t.id}`;
    },
    onNear: (label) => {
      if (label) log.textContent = `near: ${label}`;
    },
  });
  const anchors = Object.keys(map.anchors).filter((a) => a !== 'spawn');
  const actorAnchors = anchors.filter((a, i) => i % 3 === 1).slice(0, 6);
  let bubbles = true;
  const actors = (): TownActor[] =>
    actorAnchors.map((a, i) => ({ id: `npc-${a}`, name: `${['Abu', 'Sitt', 'Hasan', 'Maimon', 'Nahray', 'Yusuf', 'Halfon'][i % 7]} (${a})`, look: SAMPLE_LOOKS[i % SAMPLE_LOOKS.length], anchor: a, wander: 1, bubble: bubbles && i % 2 === 0 }));
  const regions = Object.keys(map.sketch ?? {});
  const resolved: string[] = [];
  let reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = new URLSearchParams(location.search);
  if (q.get('resolved') === 'all') resolved.push(...regions);
  if (q.get('reduce') === '1') reduce = true;
  const setup = (): TownSetup => ({
    map: map.id,
    actors: actors(),
    spots: anchors.filter((a) => !actorAnchors.includes(a)).map((a, i) => ({ anchor: a, label: a === 'archive-door' ? 'Return to the Archive' : `Examine the ${a.replace(/-/g, ' ')}`, fresh: i % 2 === 0 })),
    resolved: [...resolved],
    reduceMotion: reduce,
    spawn: q.get('spawn') ?? undefined,
  });
  town.setup(setup());
  const cv = town.canvas;
  cv.style.imageRendering = 'pixelated';
  cv.setAttribute('aria-label', `Town: ${map.name}`);
  const fit = () => {
    const s = Math.max(1, Math.floor(Math.min(window.innerWidth / TW, window.innerHeight / TH)));
    cv.style.width = `${TW * s}px`;
    cv.style.height = `${TH * s}px`;
  };
  fit();
  window.addEventListener('resize', fit);
  container.appendChild(cv);
  container.appendChild(log);
  // frame statistics for performance measurement
  const stats = { frames: 0, cpu: [] as number[], dt: [] as number[] };
  let last = performance.now();
  let raf = 0;
  const loop = (now: number) => {
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    stats.dt.push(now - last);
    last = now;
    const t0 = performance.now();
    if (input.hit('review') && resolved.length < regions.length) {
      resolved.push(regions[resolved.length]);
      town.setup(setup());
    }
    if (input.hit('casebook')) {
      reduce = !reduce;
      town.setup(setup());
      log.textContent = `reduced motion: ${reduce}`;
    }
    if (input.hit('codex')) {
      bubbles = !bubbles;
      town.setup(setup());
    }
    town.update(dt, input);
    town.render();
    stats.cpu.push(performance.now() - t0);
    if (stats.cpu.length > 600) {
      stats.cpu.shift();
      stats.dt.shift();
    }
    stats.frames++;
    input.endFrame();
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  const w = window as unknown as Record<string, unknown>;
  w.__town = {
    town,
    stats,
    resolve: (id: string) => {
      if (!resolved.includes(id)) resolved.push(id);
      town.setup(setup());
    },
    resolveAll: () => {
      for (const r of regions) if (!resolved.includes(r)) resolved.push(r);
      town.setup(setup());
    },
    setReduce: (v: boolean) => {
      reduce = v;
      town.setup(setup());
    },
    input,
  };
  return {
    destroy() {
      cancelAnimationFrame(raf);
      input.detach();
      window.removeEventListener('resize', fit);
      town.destroy();
      cv.remove();
      log.remove();
    },
  };
}
