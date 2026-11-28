import { describe, expect, it, beforeEach } from 'vitest';
import { StopMotionClock } from '../stopMotion';
import { resolveCollisions, clampToRadius, type Collider } from '../collision';
import { POND, WATER_Y, WATER_RADIUS, COTTAGE, COTTAGE_BASE_Y, heightAt, waterDepthAt, toCottageLocal } from '../terrain';
import { angleDelta, mulberry32, valueNoise3 } from '../math';
import { formatTime, loadSave, recordTime, sanitizeSettings, writeSave, DEFAULT_SETTINGS, STORAGE_KEY } from '../settings';

describe('StopMotionClock', () => {
  it('commits every 5th display frame on twos at 60 Hz (12 poses/s)', () => {
    const c = new StopMotionClock(12);
    const commits: number[] = [];
    for (let i = 0; i < 60; i++) if (c.tick(1 / 60)) commits.push(i);
    expect(commits.length).toBe(12);
    for (let i = 1; i < commits.length; i++) expect(commits[i] - commits[i - 1]).toBe(5);
  });

  it('holds each pose for a whole number of frames at 144 Hz', () => {
    const c = new StopMotionClock(12);
    let n = 0;
    for (let i = 0; i < 144; i++) if (c.tick(1 / 144)) n++;
    expect(n).toBe(12);
  });

  it('commits every frame when smooth', () => {
    const c = new StopMotionClock(0);
    let n = 0;
    for (let i = 0; i < 10; i++) if (c.tick(1 / 60)) n++;
    expect(n).toBe(10);
    expect(c.holdTime).toBe(0);
  });

  it('drops frames after a hitch instead of bursting catch-up poses', () => {
    const c = new StopMotionClock(12);
    expect(c.tick(2)).toBe(true);
    expect(c.tick(1 / 60)).toBe(false);
  });
});

describe('math', () => {
  it('seeded RNG is deterministic', () => {
    const a = mulberry32(5), b = mulberry32(5);
    for (let i = 0; i < 5; i++) expect(a()).toBe(b());
  });
  it('angleDelta takes the short way round', () => {
    expect(angleDelta(0.1, Math.PI * 2 - 0.1)).toBeCloseTo(-0.2);
    expect(angleDelta(-3, 3)).toBeCloseTo(6 - Math.PI * 2);
  });
  it('value noise is bounded and continuous', () => {
    for (let i = 0; i < 200; i++) {
      const x = i * 0.137, n = valueNoise3(x, 1.3, -2.1, 4);
      expect(Math.abs(n)).toBeLessThanOrEqual(1);
      expect(Math.abs(valueNoise3(x + 1e-4, 1.3, -2.1, 4) - n)).toBeLessThan(1e-2);
    }
  });
});

describe('terrain', () => {
  it('is finite and continuous across the set', () => {
    for (let x = -12; x <= 12; x += 0.7) {
      for (let z = -12; z <= 12; z += 0.7) {
        const h = heightAt(x, z);
        expect(Number.isFinite(h)).toBe(true);
        expect(Math.abs(heightAt(x + 0.01, z) - h)).toBeLessThan(0.05);
      }
    }
  });

  it('pond holds water: centre submerged, bank ring above the waterline', () => {
    expect(waterDepthAt(POND.x, POND.z)).toBeGreaterThan(0.2);
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      expect(heightAt(POND.x + Math.cos(a) * WATER_RADIUS, POND.z + Math.sin(a) * WATER_RADIUS)).toBeGreaterThan(WATER_Y);
    }
  });

  it('cottage stands on a flattened pad', () => {
    for (const [lx, lz] of [[-1, -1], [1, 1], [0.5, -0.8], [-1.2, 0.9]]) {
      const c = Math.cos(COTTAGE.rot), s = Math.sin(COTTAGE.rot);
      const x = COTTAGE.x + lx * c + lz * s, z = COTTAGE.z - lx * s + lz * c;
      const [bx, bz] = toCottageLocal(x, z);
      expect(bx).toBeCloseTo(lx);
      expect(bz).toBeCloseTo(lz);
      expect(heightAt(x, z)).toBeCloseTo(COTTAGE_BASE_Y, 2);
    }
  });
});

describe('collisions', () => {
  const rock: Collider = { kind: 'circle', x: 0, z: 0, r: 0.5, top: 0.8 };
  const house: Collider = { kind: 'box', x: 5, z: 5, hw: 1, hd: 0.5, rot: 0.6, top: Infinity };

  it('pushes the puppet out of a prop it walks into', () => {
    const r = resolveCollisions(0.3, 0, 0, 0.25, [rock]);
    expect(Math.hypot(r.x, r.z)).toBeCloseTo(0.75);
    expect(r.support).toBe(-Infinity);
  });

  it('lets the puppet stand on top once its feet are above the top', () => {
    const r = resolveCollisions(0.3, 0, 0.8, 0.25, [rock]);
    expect(r.x).toBe(0.3);
    expect(r.support).toBe(0.8);
  });

  it('handles rotated boxes, including a centre inside the box', () => {
    for (const [px, pz] of [[5.2, 5.1], [5, 5], [6.1, 5.3]]) {
      const r = resolveCollisions(px, pz, 0, 0.25, [house]);
      const dx = r.x - 5, dz = r.z - 5;
      const lx = dx * Math.cos(0.6) - dz * Math.sin(0.6), lz = dx * Math.sin(0.6) + dz * Math.cos(0.6);
      const outside = Math.abs(lx) >= 1 + 0.25 - 1e-6 || Math.abs(lz) >= 0.5 + 0.25 - 1e-6 ||
        Math.hypot(Math.max(Math.abs(lx) - 1, 0), Math.max(Math.abs(lz) - 0.5, 0)) >= 0.25 - 1e-6;
      expect(outside).toBe(true);
    }
  });

  it('clamps to the walkable radius', () => {
    const [x, z] = clampToRadius(30, 40, 10);
    expect(Math.hypot(x, z)).toBeCloseTo(10);
  });
});

describe('settings', () => {
  beforeEach(() => localStorage.clear());

  it('sanitises junk', () => {
    const s = sanitizeSettings({ cadence: 'nope', boil: 99, quality: 'ultra', film: 'yes', camera: 'purist' });
    expect(s.cadence).toBe(DEFAULT_SETTINGS.cadence);
    expect(s.boil).toBe(2);
    expect(s.quality).toBe(null);
    expect(s.film).toBe(true);
    expect(s.camera).toBe('purist');
  });

  it('survives corrupt storage', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadSave().settings).toEqual(DEFAULT_SETTINGS);
  });

  it('records only improving times and keeps settings', () => {
    writeSave({ settings: { ...DEFAULT_SETTINGS, cadence: 'ones' }, bestTimeMs: null });
    expect(recordTime(90000)).toBe(true);
    expect(recordTime(95000)).toBe(false);
    expect(recordTime(80000)).toBe(true);
    const s = loadSave();
    expect(s.bestTimeMs).toBe(80000);
    expect(s.settings.cadence).toBe('ones');
  });

  it('formats times as m:ss.s', () => {
    expect(formatTime(0)).toBe('0:00.0');
    expect(formatTime(83456)).toBe('1:23.5');
  });
});
