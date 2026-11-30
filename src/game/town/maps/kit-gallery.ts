/**
 * Development map: one plot per Age showing that Age's style kit, at dusk.
 * Hidden from listings (dev: true). Visit with dev.html?town=kit-gallery and
 * teleport to the 'kit-<style>' anchors.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type StyleId } from '../format';

const PW = 18;
const PH = 15;
const W = PW * 4;
const H = PH * 3 + 2;

const g = new GroundGrid(W, H, 'g');
const buildings: BuildingDef[] = [];
const props: PropDef[] = [];
const anchors: Record<string, { x: number; y: number }> = {};

interface Plot {
  kit: StyleId;
  ground: string;
  b: Omit<BuildingDef, 'x' | 'y' | 'kit'>[];
  /** building x offsets */
  bx: number[];
  props: [string, number, number, Record<string, unknown>?][];
}

const plots: Plot[] = [
  { kit: 'palaeo', ground: 'r', b: [{ type: 'shelter', w: 9, d: 3, h: 58 }, { type: 'tent', w: 3, d: 2, h: 30 }, { type: 'windbreak', w: 3, d: 1, h: 18 }], bx: [1, 11, 14], props: [['hearth', 6, 10], ['hide-rack', 12, 11], ['bone-pile', 3, 11], ['pine', 16, 9], ['boulder', 9, 12], ['torch', 2, 9]] },
  { kit: 'neolithic', ground: 'y', b: [{ type: 'house', w: 5, d: 3, h: 30 }, { type: 'house', w: 4, d: 3, h: 38, opts: { roof: 'flat' } }, { type: 'house', w: 4, d: 3, h: 26 }, { type: 'granary', w: 2, d: 2, h: 22 }], bx: [1, 6, 10, 15], props: [['oven', 3, 11], ['quern', 6, 11], ['jars', 9, 12], ['haystack', 13, 11], ['reeds', 16, 12], ['mat', 11, 10]] },
  { kit: 'mesopotamia', ground: '.', b: [{ type: 'temple', w: 8, d: 3, h: 60 }, { type: 'house', w: 4, d: 3, h: 46, opts: { door: 1 } }, { type: 'house', w: 4, d: 3, h: 38, opts: { door: 2, awning: ['#6a3a2a', '#c8b088'] } }], bx: [1, 10, 14], props: [['palm', 9, 10], ['jars', 12, 11], ['reeds', 4, 12], ['oven', 15, 11], ['sacks', 6, 11]] },
  { kit: 'polis', ground: '#', b: [{ type: 'temple', w: 8, d: 3, h: 52 }, { type: 'house', w: 4, d: 3, h: 46, opts: { door: 1 } }, { type: 'stoa', w: 5, d: 2, h: 34 }], bx: [1, 9, 13], props: [['cypress', 15, 10], ['amphora', 11, 11], ['herm', 5, 11], ['well', 7, 12]] },
  { kit: 'han', ground: '.', b: [{ type: 'hall', w: 8, d: 3, h: 46, opts: { door: 4 } }, { type: 'tower', w: 3, d: 3, h: 86, opts: { storeys: 3 } }, { type: 'house', w: 5, d: 3, h: 40, opts: { door: 2 } }], bx: [1, 10, 13], props: [['pine', 9, 9], ['paper-lantern', 4, 10], ['stone-lion', 6, 10], ['stone-lion', 2, 10], ['cart', 14, 12]] },
  { kit: 'fustat', ground: '.', b: [{ type: 'house', w: 5, d: 3, h: 86, opts: { door: 2, balcony: [2], lamps: true, band: true } }, { type: 'house', w: 4, d: 3, h: 66, opts: { door: 1, awning: ['#a8382c', '#e4d4ac'] } }, { type: 'house', w: 6, d: 3, h: 74, opts: { door: 3, balcony: [1, 4] } }], bx: [1, 6, 10], props: [['palm', 16, 10], ['stall', 5, 12, { goods: 'spice' }], ['sacks', 9, 12], ['jars', 13, 12]] },
  { kit: 'sahel', ground: 's', b: [{ type: 'mosque', w: 8, d: 3, h: 52 }, { type: 'house', w: 4, d: 3, h: 42, opts: { door: 1 } }, { type: 'granary', w: 2, d: 2, h: 26 }], bx: [1, 10, 15], props: [['baobab', 15, 11], ['jars', 4, 12], ['mat', 7, 11], ['oven', 12, 12]] },
  { kit: 'andes', ground: 'g', b: [{ type: 'temple', w: 7, d: 3, h: 46 }, { type: 'house', w: 4, d: 3, h: 40, opts: { door: 1 } }, { type: 'storehouse', w: 2, d: 2, h: 26 }, { type: 'storehouse', w: 2, d: 2, h: 26 }], bx: [1, 9, 13, 15], props: [['agave', 3, 11], ['boulder', 7, 12], ['agave', 12, 12], ['torch', 8, 10]] },
  { kit: 'port', ground: 'c', b: [{ type: 'house', w: 4, d: 3, h: 72, opts: { door: 1 } }, { type: 'warehouse', w: 5, d: 3, h: 80, opts: { door: 2 } }, { type: 'house', w: 4, d: 3, h: 64, opts: { door: 2, awning: ['#2a5a3a', '#e8dcc0'] } }, { type: 'house', w: 3, d: 3, h: 58, opts: { door: 1 } }], bx: [1, 5, 10, 14], props: [['crane', 8, 12], ['barrel', 3, 12], ['crate', 12, 12], ['gas-lamp', 15, 11]] },
  { kit: 'industrial', ground: 'c', b: [{ type: 'mill', w: 8, d: 3, h: 92, opts: { door: 4 } }, { type: 'house', w: 4, d: 3, h: 54, opts: { door: 1, roof: 'slate' } }, { type: 'house', w: 4, d: 3, h: 54, opts: { door: 2, roof: 'slate' } }], bx: [1, 9, 13], props: [['chimney', 16, 7], ['gas-lamp', 8, 11], ['pump', 11, 11], ['cart', 4, 12], ['barrel', 14, 12]] },
  { kit: 'civic20', ground: 'a', b: [{ type: 'civic', w: 8, d: 3, h: 66 }, { type: 'block', w: 6, d: 3, h: 84, opts: { storeys: 4 } }], bx: [1, 10], props: [['street-lamp', 9, 11], ['kiosk', 4, 12], ['flagpole', 2, 10], ['bicycle', 13, 12], ['tree', 16, 12], ['bench', 7, 12]] },
  { kit: 'archive', ground: 'w', b: [{ type: 'shelves', w: 6, d: 2, h: 90, opts: { gallery: 46, ladders: [2] } }, { type: 'doors', w: 4, d: 2, h: 90, opts: { kind: 'council' } }, { type: 'board', w: 6, d: 2, h: 90 }], bx: [1, 7, 11], props: [['desk', 4, 11, { mess: 'study' }], ['globe', 8, 11], ['candelabra', 10, 11], ['bookcase', 14, 12], ['armchair', 6, 12], ['floor-lamp', 2, 11]] },
];

plots.forEach((p, i) => {
  const ox = (i % 4) * PW;
  const oy = Math.floor(i / 4) * PH + 1;
  g.rect(ox, oy, PW, PH, p.ground);
  p.b.forEach((b, k) => {
    const d = b.d;
    buildings.push({ ...b, kit: p.kit, x: ox + p.bx[k], y: oy + 8 - d, seed: i * 10 + k });
  });
  for (const [kind, x, y, opts] of p.props) props.push({ kind, x: ox + x, y: oy + y, kit: p.kit, opts });
  anchors[`kit-${p.kit}`] = { x: ox + 8, y: oy + 9 };
});
anchors.spawn = { ...anchors['kit-fustat'] };

export default defineMap({
  id: 'kit-gallery',
  name: 'Kit gallery',
  dev: true,
  w: W,
  h: H,
  style: 'fustat',
  time: 'dusk',
  seed: 7,
  ground: g.build(),
  buildings,
  props,
  anchors,
  atmosphere: { particles: ['motes'], clouds: true },
});
