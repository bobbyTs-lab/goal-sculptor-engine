import { describe, it, expect } from 'vitest';
import { ARCHIVE_ANCHORS } from './types';
import { MAPS, getMap, listMaps } from './maps';
import { T, anchorPx, defineMap, GroundGrid, type TownMap } from './format';
import { buildGrid, canStand, moveBody, elevationAt, depthSort, buildingSort, propSort, validateMap, reachableFrom, regionAt, tileSolid } from './logic';
import { STYLES } from './kit/styles';
import { PROP_META, propFootprint } from './kit/meta';

const FUSTAT_ANCHORS = ['spawn', 'archive-door', 'quay', 'wakala', 'wakala-yard', 'synagogue', 'geniza', 'court', 'mosque', 'spice-market', 'scribe', 'house', 'roof', 'nilometer-view', 'lane-1', 'lane-2', 'square'];

function tiny(over: Partial<TownMap> = {}): TownMap {
  const g = new GroundGrid(10, 8, '.');
  g.rect(0, 0, 10, 1, '~');
  return defineMap({
    id: 'tiny',
    name: 'Tiny',
    w: 10,
    h: 8,
    style: 'fustat',
    time: 'night',
    ground: g.build(),
    buildings: [{ type: 'house', x: 4, y: 2, w: 3, d: 2, h: 40 }],
    props: [{ kind: 'jars', x: 1, y: 6 }],
    anchors: { spawn: { x: 1, y: 3 }, door: { x: 5, y: 4 } },
    ...over,
  });
}

describe('town maps', () => {
  it('discovers the Archive and Fustat maps', () => {
    expect(getMap('archive')).toBeTruthy();
    expect(getMap('age06-fustat')).toBeTruthy();
    expect(listMaps().some((m) => m.dev)).toBe(false);
  });

  for (const m of Object.values(MAPS)) {
    it(`${m.id}: is valid, and every anchor is walkable and reachable from spawn`, () => {
      expect(validateMap(m)).toEqual([]);
    });
  }

  it('the Archive defines every hub anchor', () => {
    expect(validateMap(getMap('archive')!, { required: ARCHIVE_ANCHORS })).toEqual([]);
  });

  it('Fustat defines its anchors and sketch regions', () => {
    expect(validateMap(getMap('age06-fustat')!, { required: FUSTAT_ANCHORS, regions: ['wakala', 'quay', 'geniza', 'court'] })).toEqual([]);
  });

  it('every building and prop kind used by a map is known to the kit', () => {
    for (const m of Object.values(MAPS)) {
      for (const p of m.props) expect(PROP_META[p.kind], `${m.id}: ${p.kind}`).toBeTruthy();
      for (const b of m.buildings) expect(STYLES[b.kit ?? m.style], `${m.id}: ${b.kit ?? m.style}`).toBeTruthy();
    }
  });

  it('there is a style kit for each of the twelve Ages', () => {
    const ages = Object.values(STYLES).map((s) => s.age).sort((a, b) => a - b);
    expect(ages).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    for (const s of Object.values(STYLES)) {
      expect(s.attested.length).toBeGreaterThan(10);
      expect(s.inferred.length).toBeGreaterThan(10);
    }
  });
});

describe('validation catches broken maps', () => {
  it('flags an anchor inside a building', () => {
    const errs = validateMap(tiny({ anchors: { spawn: { x: 1, y: 3 }, bad: { x: 5, y: 3 } } }));
    expect(errs.some((e) => e.includes('bad') && e.includes('not walkable'))).toBe(true);
  });
  it('flags an anchor in water', () => {
    const errs = validateMap(tiny({ anchors: { spawn: { x: 1, y: 3 }, wet: { x: 2, y: 0 } } }));
    expect(errs.some((e) => e.includes('wet'))).toBe(true);
  });
  it('flags an unreachable anchor', () => {
    const errs = validateMap(tiny({ collision: { block: [{ x: 0, y: 5, w: 10, h: 1 }] }, anchors: { spawn: { x: 1, y: 3 }, far: { x: 1, y: 7 } } }));
    expect(errs.some((e) => e.includes('far') && e.includes('reachable'))).toBe(true);
  });
  it('flags ragged ground rows and unknown characters', () => {
    const m = tiny();
    m.ground = [...m.ground.slice(0, 7), '..Q'];
    const errs = validateMap(m);
    expect(errs.some((e) => e.includes('row 7'))).toBe(true);
    expect(errs.some((e) => e.includes("'Q'"))).toBe(true);
  });
  it('flags missing required anchors and regions', () => {
    const errs = validateMap(tiny(), { required: ['quay'], regions: ['geniza'] });
    expect(errs).toContain('tiny: missing anchor quay');
    expect(errs).toContain('tiny: missing sketch region geniza');
  });
});

describe('collision', () => {
  const m = tiny();
  const g = buildGrid(m);

  it('blocks water, building footprints and solid props', () => {
    expect(tileSolid(g, 3, 0)).toBe(true);
    expect(tileSolid(g, 5, 3)).toBe(true);
    const f = propFootprint(m.props[0]);
    expect(tileSolid(g, f.x, f.y)).toBe(true);
    expect(tileSolid(g, 1, 3)).toBe(false);
    expect(tileSolid(g, -1, 3)).toBe(true);
  });

  it('opens building passages and honours collision overrides', () => {
    const g2 = buildGrid(tiny({ buildings: [{ type: 'wall', x: 0, y: 4, w: 10, d: 1, h: 20, opts: { passage: [5] } }], collision: { block: [{ x: 8, y: 6, w: 1, h: 1 }], open: [{ x: 2, y: 0, w: 1, h: 1 }] } }));
    expect(tileSolid(g2, 4, 4)).toBe(true);
    expect(tileSolid(g2, 5, 4)).toBe(false);
    expect(tileSolid(g2, 8, 6)).toBe(true);
    expect(tileSolid(g2, 2, 0)).toBe(false);
  });

  it('stops a body at a wall and slides along it', () => {
    const start = { x: 3 * T + 4, y: 3 * T + 10 };
    // walk right into the house: x is clamped short of its west face
    let p = start;
    for (let i = 0; i < 40; i++) p = moveBody(g, p, 2, 0);
    expect(p.x).toBeLessThan(4 * T);
    expect(p.x).toBeGreaterThan(3 * T);
    // diagonal into the wall slides vertically
    const q = moveBody(g, p, 2, 3);
    expect(q.y).toBeGreaterThan(p.y);
    expect(q.x).toBeLessThan(4 * T);
  });

  it('cannot walk into water', () => {
    let p = { x: 2 * T + 8, y: 2 * T + 8 };
    for (let i = 0; i < 40; i++) p = moveBody(g, p, 0, -2);
    expect(p.y).toBeGreaterThan(T);
  });

  it('is blocked by other bodies but may move away from them', () => {
    const p = { x: 2 * T, y: 5 * T };
    const blocker = [{ x: 2 * T + 8, y: 5 * T, r: 7 }];
    expect(moveBody(g, p, 4, 0, blocker).x).toBe(p.x);
    expect(moveBody(g, p, -4, 0, blocker).x).toBeLessThan(p.x);
  });

  it('climbs stairs onto a terrace but not its face', () => {
    const tm = tiny({
      buildings: [],
      props: [],
      terraces: [{ x: 4, y: 3, w: 4, d: 2, h: 24 }],
      stairs: [{ x: 4, y: 3, w: 1, d: 2, from: 0, to: 24, dir: 'n' }],
      anchors: { spawn: { x: 4, y: 6 }, top: { x: 6, y: 3 } },
    });
    const tg = buildGrid(tm);
    expect(elevationAt(tg, 4 * T + 8, 5 * T - 0.1)).toBeLessThan(1);
    expect(elevationAt(tg, 4 * T + 8, 3 * T + 0.1)).toBeGreaterThan(23);
    expect(elevationAt(tg, 6 * T + 8, 4 * T)).toBe(24);
    // straight up the face of the terrace: refused
    expect(canStand(tg, 6 * T + 8, 4 * T + 15, 0)).toBe(false);
    // up the stairs and across: allowed
    let p = { x: 4 * T + 8, y: 5 * T + 12 };
    for (let i = 0; i < 60; i++) p = moveBody(tg, p, 0, -1);
    expect(elevationAt(tg, p.x, p.y - 2)).toBeGreaterThan(18);
    for (let i = 0; i < 20; i++) p = moveBody(tg, p, 1, 0);
    expect(p.x).toBeGreaterThan(5 * T);
    expect(validateMap(tm)).toEqual([]);
    const reach = reachableFrom(tg, 4, 6);
    expect(reach[3 * tg.w + 6]).toBe(1);
  });
});

describe('depth sorting', () => {
  it('orders by ground line, then layer, stably', () => {
    const items = [
      { id: 'b', sort: 50, layer: 1 },
      { id: 'a', sort: 10, layer: 2 },
      { id: 'actor-front', sort: 50, layer: 2 },
      { id: 'floor', sort: 50, layer: 0 },
      { id: 'c', sort: 50, layer: 1 },
    ];
    expect(depthSort(items).map((i) => i.id)).toEqual(['a', 'floor', 'b', 'c', 'actor-front']);
  });

  it('draws an actor behind a building when north of its base, in front when south', () => {
    const b = { y: 4, d: 2 };
    const base = buildingSort(b);
    const behind = depthSort([{ k: 'house', sort: base, layer: 1 }, { k: 'actor', sort: 5 * T, layer: 2 }]);
    expect(behind.map((i) => i.k)).toEqual(['actor', 'house']);
    const front = depthSort([{ k: 'house', sort: base, layer: 1 }, { k: 'actor', sort: 6 * T + 2, layer: 2 }]);
    expect(front.map((i) => i.k)).toEqual(['house', 'actor']);
  });

  it('puts a prop ground line at the south edge of its footprint', () => {
    expect(propSort({ kind: 'stall', x: 5, y: 7 })).toBeCloseTo(8 * T - 0.5);
    expect(propSort({ kind: 'jars', x: 2, y: 3 })).toBeCloseTo(4 * T - 0.5);
  });
});

describe('regions and anchors', () => {
  it('maps tiles to sketch regions', () => {
    const m = tiny({ sketch: { yard: [{ x: 0, y: 5, w: 3, h: 2 }] } });
    expect(regionAt(m, 1, 6)).toBe('yard');
    expect(regionAt(m, 4, 6)).toBe(null);
  });
  it('places anchors at tile centres', () => {
    expect(anchorPx({ x: 2, y: 3 })).toEqual({ x: 2 * T + 8, y: 3 * T + 8 });
  });
});
