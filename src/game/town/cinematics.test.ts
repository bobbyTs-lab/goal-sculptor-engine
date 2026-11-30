import { describe, it, expect } from 'vitest';
import { CINEMATICS, OUTRO, cinematicDuration, cinematicPose, captionAlpha, letterbox, lampTimes, cinematicFor, type CamKey } from './cinematics';
import { ARCHIVE_ANCHORS } from './types';
import { getMap } from './maps';
import { INVESTIGATIONS } from '../investigation';

const needed = (mapId: string): Set<string> | null => {
  if (mapId === 'archive') return new Set(ARCHIVE_ANCHORS);
  const q = INVESTIGATIONS.find((x) => x.map === mapId);
  if (!q) return null;
  return new Set(['spawn', 'archive-door', ...q.anchors.map((a) => a.id), ...q.characters.map((c) => c.anchor), ...q.hotspots.map((h) => h.anchor)]);
};

describe('establishing sequences', () => {
  it('has a sequence for the Archive and for every Age', () => {
    const ids = ['archive', ...INVESTIGATIONS.map((q) => q.map)];
    expect(ids.length).toBe(13);
    for (const id of ids) expect(cinematicFor(id), id).toBeTruthy();
  });

  for (const [id, c] of Object.entries(CINEMATICS)) {
    it(`${id}: lasts 8–15 seconds, frames the map's own anchors and has a font-safe caption`, () => {
      const total = cinematicDuration(c);
      expect(total).toBeGreaterThanOrEqual(8);
      expect(total).toBeLessThanOrEqual(15);
      expect(c.shots.length).toBeGreaterThanOrEqual(3);
      for (const s of c.shots) {
        expect(s.hold).toBeGreaterThan(0);
        expect(s.pan).toBeGreaterThanOrEqual(0);
        expect(s.zoom ?? 1).toBeGreaterThanOrEqual(1);
        expect(s.zoom ?? 1).toBeLessThanOrEqual(1.12);
      }
      // every shot names an anchor the investigation (or the hub contract) requires
      const need = needed(id);
      expect(need, `${id} is not an investigation map`).toBeTruthy();
      for (const s of c.shots) expect(need!.has(s.anchor), `${id}: ${s.anchor}`).toBe(true);
      // if the map exists already, the anchors are on it
      const m = getMap(id);
      if (m) for (const s of c.shots) expect(m.anchors[s.anchor], `${id} map lacks ${s.anchor}`).toBeTruthy();
      // the canvas font draws Latin letters (accents are composed), digits, the middle dot and dashes
      const bare = c.caption.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      for (const ch of bare) expect(/[A-Za-z0-9 ,.'\u00b7\u2013-]/.test(ch), `${id}: '${ch}'`).toBe(true);
      if (id !== 'archive') expect(c.caption).toContain(' · ');
      // crowds draw on anchors the map needs too
      for (const cr of c.crowd ?? []) {
        expect(need!.has(cr.anchor)).toBe(true);
        expect(cr.looks.length).toBeGreaterThan(0);
      }
    });
  }

  it('never puts a crowd in the Jallianwala Bagh', () => {
    const c = CINEMATICS['age11-contradictory-witnesses'];
    for (const cr of c.crowd ?? []) expect(['lane-mouth', 'raised-ground', 'far-wall', 'well']).not.toContain(cr.anchor);
  });
});

describe('the camera path', () => {
  const shots = [
    { pan: 0, hold: 1.5 },
    { pan: 2.5, hold: 1 },
    { pan: 2, hold: 1.2 },
  ];
  const keys: CamKey[] = [
    { x: 0, y: 0, zoom: 1.05 },
    { x: 400, y: 100, zoom: 1 },
    { x: 200, y: 600, zoom: 1.08 },
  ];
  const end: CamKey = { x: 120, y: 300, zoom: 1 };
  const total = cinematicDuration({ shots });

  it('opens on the first shot and hands back to the player when it ends', () => {
    const p0 = cinematicPose(shots, keys, end, 0);
    expect(p0.x).toBeCloseTo(0);
    expect(p0.y).toBeCloseTo(0);
    expect(p0.done).toBe(false);
    const pe = cinematicPose(shots, keys, end, total + 0.01);
    expect(pe.done).toBe(true);
    expect(pe.x).toBeCloseTo(end.x);
    expect(pe.y).toBeCloseTo(end.y);
    expect(pe.zoom).toBeCloseTo(1);
    expect(total).toBeCloseTo(1.5 + 3.5 + 3.2 + OUTRO);
  });

  it('glides without jumps, holds nearly still and keeps the push-in subtle', () => {
    let prev = cinematicPose(shots, keys, end, 0);
    let maxStep = 0;
    for (let t = 1 / 60; t <= total + 0.02; t += 1 / 60) {
      const p = cinematicPose(shots, keys, end, t);
      maxStep = Math.max(maxStep, Math.hypot(p.x - prev.x, p.y - prev.y));
      expect(p.zoom).toBeGreaterThanOrEqual(0.99);
      expect(p.zoom).toBeLessThanOrEqual(1.12);
      prev = p;
    }
    // the fastest pan here covers about 520 px in 2 s: eased, no frame moves more than ~7 px
    expect(maxStep).toBeLessThan(8);
    // during the first hold the frame barely moves
    const a = cinematicPose(shots, keys, end, 0.2);
    const b = cinematicPose(shots, keys, end, 1.4);
    expect(Math.hypot(b.x - a.x, b.y - a.y)).toBeLessThan(5);
    expect(cinematicPose(shots, keys, end, 1.6).shot).toBe(1);
  });

  it('closes and opens the letterbox, and fades the caption in and out', () => {
    expect(letterbox(0, total)).toBe(0);
    expect(letterbox(total / 2, total)).toBeCloseTo(1);
    expect(letterbox(total, total)).toBeCloseTo(0);
    expect(captionAlpha(0, total)).toBe(0);
    expect(captionAlpha(2.5, total)).toBeGreaterThan(0.95);
    expect(captionAlpha(total - OUTRO + 0.05, total)).toBe(0);
  });

  it('lights lamps one by one, outward from the opening shot', () => {
    const pts = [
      { x: 0, y: 0 },
      { x: 100, y: 0 },
      { x: 1000, y: 0 },
    ];
    const ts = lampTimes(pts, { x: 0, y: 0 }, 12);
    expect(ts.every((v) => v >= 0.5 && v <= 12)).toBe(true);
    expect(ts[2]).toBeGreaterThan(ts[0]);
    expect(lampTimes([], { x: 0, y: 0 }, 12)).toEqual([]);
  });
});
