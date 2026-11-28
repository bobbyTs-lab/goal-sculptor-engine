import { describe, expect, it } from 'vitest';
import { PipController, TUNING, jumpApex, type ControlInput, type PipEvent, type WorldQuery } from '../controller';
import { STARS, buildColliders, PADS, PAD_TOP } from '../layout';
import { heightAt, waterDepthAt, WATER_Y, WALK_RADIUS, POND } from '../terrain';
import { mulberry32 } from '../math';
import type { Collider } from '../collision';

const flatWorld = (colliders: Collider[] = []): WorldQuery => ({
  ground: () => 0,
  waterDepth: () => 0,
  waterY: -10,
  colliders,
  walkRadius: 50,
});

const realWorld = (): WorldQuery => ({
  ground: heightAt,
  waterDepth: waterDepthAt,
  waterY: WATER_Y,
  colliders: buildColliders(),
  walkRadius: WALK_RADIUS,
});

const idle = (): ControlInput => ({ wishX: 0, wishZ: 0, run: false, jumpPressed: false, jumpHeld: false, crouchHeld: false, crouchPressed: false });

function run(ctrl: PipController, world: WorldQuery, seconds: number, input: (t: number) => Partial<ControlInput>, events: PipEvent[] = []) {
  const dt = 1 / 120;
  let maxY = -Infinity;
  for (let t = 0; t < seconds; t += dt) {
    ctrl.update(dt, { ...idle(), ...input(t) }, world, events);
    maxY = Math.max(maxY, ctrl.y);
  }
  return maxY;
}

/** Highest point the collect sphere (body centre + radius) can reach above a standing surface. */
const COLLECT_REACH = jumpApex(TUNING.springV) + 0.5 + 0.62;

describe('PipController', () => {
  it('stays put and grounded with no input', () => {
    const c = new PipController(mulberry32(1));
    const w = flatWorld();
    c.reset(0, 0, 0, w);
    run(c, w, 2, () => ({}));
    expect(c.onGround).toBe(true);
    expect(Math.hypot(c.x, c.z)).toBeLessThan(1e-6);
  });

  it('jumps close to the designed apex, and the spring jump goes higher', () => {
    const w = flatWorld();
    const a = new PipController(mulberry32(1));
    a.reset(0, 0, 0, w);
    const apex = run(a, w, 1.5, (t) => ({ jumpPressed: t < 0.01, jumpHeld: true }));
    expect(apex).toBeGreaterThan(jumpApex(TUNING.jumpV) * 0.9);
    expect(apex).toBeLessThan(jumpApex(TUNING.jumpV) * 1.05);

    const b = new PipController(mulberry32(1));
    b.reset(0, 0, 0, w);
    const spring = run(b, w, 2, (t) => ({ crouchHeld: t < 0.4, jumpPressed: t >= 0.4 && t < 0.41, jumpHeld: true }));
    expect(spring).toBeGreaterThan(apex * 1.4);
  });

  it('a tapped jump is shorter than a held one', () => {
    const w = flatWorld();
    const a = new PipController(mulberry32(1));
    a.reset(0, 0, 0, w);
    const tapped = run(a, w, 1.5, (t) => ({ jumpPressed: t < 0.01, jumpHeld: t < 0.05 }));
    expect(tapped).toBeLessThan(jumpApex(TUNING.jumpV) * 0.8);
  });

  it('walking emits alternating footsteps at a plausible cadence', () => {
    const c = new PipController(mulberry32(1));
    const w = flatWorld();
    c.reset(0, 0, 0, w);
    const ev: PipEvent[] = [];
    run(c, w, 3, () => ({ wishZ: 1 }), ev);
    const steps = ev.filter((e) => e.type === 'step') as Extract<PipEvent, { type: 'step' }>[];
    expect(steps.length).toBeGreaterThan(4);
    expect(steps.length).toBeLessThan(14);
    for (let i = 1; i < steps.length; i++) expect(steps[i].side).toBe(-steps[i - 1].side as 1 | -1);
    expect(c.z).toBeGreaterThan(TUNING.walk * 2.5);
  });

  it('ground-pound emits a pound event on landing', () => {
    const c = new PipController(mulberry32(1));
    const w = flatWorld();
    c.reset(0, 0, 0, w);
    const ev: PipEvent[] = [];
    run(c, w, 1.5, (t) => ({ jumpPressed: t < 0.01, jumpHeld: true, crouchPressed: t > 0.3 && t < 0.31 }), ev);
    expect(ev.some((e) => e.type === 'pound')).toBe(true);
  });

  it('cannot walk through a wall', () => {
    const wall: Collider = { kind: 'circle', x: 0, z: 2, r: 0.5, top: Infinity };
    const c = new PipController(mulberry32(1));
    const w = flatWorld([wall]);
    c.reset(0, 0, 0, w);
    run(c, w, 3, () => ({ wishZ: 1 }));
    expect(Math.hypot(c.x, c.z - 2)).toBeGreaterThanOrEqual(0.5 + TUNING.radius - 1e-3);
  });

  it('wades slowly through the pond', () => {
    const w = realWorld();
    const c = new PipController(mulberry32(1));
    c.reset(POND.x + 0.4, POND.z + 1.2, Math.PI, w);
    c.update(1 / 120, idle(), w, []);
    expect(waterDepthAt(c.x, c.z)).toBeGreaterThan(0.05);
    run(c, w, 1, () => ({ wishX: 1 }));
    expect(c.speed).toBeLessThan(TUNING.walk * 0.6);
  });
});

describe('level design', () => {
  const colliders = buildColliders();

  it('has ten stars, all inside the walkable area', () => {
    expect(STARS).toHaveLength(10);
    for (const s of STARS) expect(Math.hypot(s.x, s.z)).toBeLessThan(WALK_RADIUS);
  });

  it('every star is within reach of the surface beneath it', () => {
    for (const s of STARS) {
      let surface = heightAt(s.x, s.z);
      for (const c of colliders) {
        if (c.kind !== 'circle' || !Number.isFinite(c.top)) continue;
        if (Math.hypot(s.x - c.x, s.z - c.z) < c.r && c.top < s.y) surface = Math.max(surface, c.top);
      }
      if (waterDepthAt(s.x, s.z) > 0) surface = Math.max(surface, PAD_TOP);
      const above = s.y - surface;
      expect(above).toBeGreaterThan(0.3);
      expect(above).toBeLessThan(COLLECT_REACH);
    }
  });

  it('no star is buried inside a solid prop', () => {
    for (const s of STARS) {
      for (const c of colliders) {
        if (c.kind === 'circle' && Math.hypot(s.x - c.x, s.z - c.z) < c.r) expect(s.y).toBeGreaterThan(c.top);
      }
    }
  });

  it('lily pads float on the pond', () => {
    for (const p of PADS) expect(waterDepthAt(p.x, p.z)).toBeGreaterThan(0);
    expect(PAD_TOP).toBeGreaterThan(WATER_Y);
  });
});
