/**
 * Pure prop metadata: footprint, solidity, draw layer and built-in light.
 * Painters live in props.ts; this table has no DOM dependency so collision
 * and validation can be unit-tested.
 *
 * Footprint convention: a prop at tile (x, y) occupies fw tiles centred on x
 * (extra tile to the right when even) and fd rows ending at row y.
 */
export interface PropMeta {
  fw: number;
  fd: number;
  solid: boolean;
  /** floor: baked into the ground; object: depth-sorted; overhead: drawn above actors. */
  layer: 'floor' | 'object' | 'overhead';
  /** A light the prop carries (relative to its ground point; z = height in px). */
  light?: { z: number; r: number; color: string; i?: number; flicker?: number; dx?: number };
  /** Sits on water (boats): reflected, bobs. */
  water?: boolean;
  /** Free-standing frames animate (vegetation sway, flames). */
  anim?: 'sway' | 'flame' | 'portal' | 'globe' | 'owl' | 'flag' | 'smoke';
  /** Short description for MAPS.md listings. */
  note: string;
  /** Kits it suits best ('*' = any). */
  kits: string;
}

const FLAME = '#ffb35a';
const CANDLE = '#ffc878';

export const PROP_META: Record<string, PropMeta> = {
  /* ---------------- light sources ---------------- */
  'lamp-post': { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 26, r: 64, color: FLAME, flicker: 0.12 }, anim: 'flame', note: 'oil/gas lamp on a post', kits: '*' },
  'lamp-bracket': { fw: 1, fd: 1, solid: false, layer: 'object', light: { z: 30, r: 58, color: FLAME, flicker: 0.15 }, anim: 'flame', note: 'oil lamp on an iron bracket; place on the tile just in front of a facade', kits: 'fustat,mesopotamia,polis,port' },
  torch: { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 22, r: 60, color: '#ff9a40', flicker: 0.25 }, anim: 'flame', note: 'torch on a stake', kits: '*' },
  brazier: { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 12, r: 70, color: '#ff9040', flicker: 0.22 }, anim: 'flame', note: 'iron brazier with embers', kits: '*' },
  hearth: { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 6, r: 84, color: '#ff8a3a', i: 1.15, flicker: 0.28 }, anim: 'flame', note: 'open hearth ringed with stones', kits: 'palaeo,neolithic' },
  candles: { fw: 1, fd: 1, solid: false, layer: 'object', light: { z: 10, r: 34, color: CANDLE, i: 0.8, flicker: 0.18 }, anim: 'flame', note: 'cluster of candles (on a table or floor)', kits: 'archive,fustat,port' },
  candelabra: { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 26, r: 60, color: CANDLE, flicker: 0.15 }, anim: 'flame', note: 'standing candelabrum', kits: 'archive,polis' },
  'floor-lamp': { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 30, r: 62, color: '#ffd28a', flicker: 0.03 }, note: 'reading lamp with a green shade', kits: 'archive,civic20' },
  'paper-lantern': { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 24, r: 56, color: '#ff7a4a', flicker: 0.1 }, anim: 'flame', note: 'red paper lantern on a post', kits: 'han' },
  'gas-lamp': { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 34, r: 72, color: '#ffe0a0', flicker: 0.04 }, note: 'cast-iron gas lamp', kits: 'industrial,port' },
  'street-lamp': { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 40, r: 80, color: '#fff0d0', flicker: 0.02 }, note: 'electric street lamp', kits: 'civic20' },
  'lantern-string': { fw: 1, fd: 1, solid: false, layer: 'overhead', note: 'string of lanterns across a lane: opts {x2, y2, z}', kits: '*' },
  bunting: { fw: 1, fd: 1, solid: false, layer: 'overhead', note: 'cloth pennants across a lane: opts {x2, y2, z, colors}', kits: '*' },

  /* ---------------- vegetation ---------------- */
  palm: { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'sway', note: 'date palm', kits: 'fustat,mesopotamia,sahel' },
  tree: { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'sway', note: 'broadleaf tree', kits: '*' },
  cypress: { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'sway', note: 'Mediterranean cypress', kits: 'polis,port' },
  pine: { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'sway', note: 'pine', kits: 'han,palaeo' },
  baobab: { fw: 2, fd: 1, solid: true, layer: 'object', note: 'baobab', kits: 'sahel' },
  shrub: { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'sway', note: 'shrub', kits: '*' },
  reeds: { fw: 1, fd: 1, solid: false, layer: 'object', anim: 'sway', note: 'papyrus / reed clump at a waterline', kits: 'fustat,mesopotamia,neolithic' },
  tuft: { fw: 1, fd: 1, solid: false, layer: 'floor', note: 'grass tuft (floor decal)', kits: '*' },
  flowers: { fw: 1, fd: 1, solid: false, layer: 'floor', note: 'flower patch (floor decal)', kits: '*' },
  'pot-plant': { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'sway', note: 'potted plant', kits: '*' },
  agave: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'agave', kits: 'andes' },
  rock: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'rock', kits: '*' },
  boulder: { fw: 2, fd: 1, solid: true, layer: 'object', note: 'boulder', kits: 'palaeo,andes' },

  /* ---------------- market & work ---------------- */
  stall: { fw: 3, fd: 2, solid: true, layer: 'object', light: { z: 18, r: 56, color: '#ffb060', i: 0.75, flicker: 0.08 }, note: 'market stall: opts {goods: spice|cloth|pots|fruit|books|fish|bread, awning: [hex...], keeper: bool}', kits: '*' },
  sacks: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'open sacks of goods: opts {colors}', kits: '*' },
  jars: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'cluster of storage jars', kits: '*' },
  bale: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'corded bales of cloth/pepper', kits: '*' },
  crate: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'wooden crates', kits: 'port,industrial,civic20,archive' },
  barrel: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'barrels', kits: 'port,industrial' },
  basket: { fw: 1, fd: 1, solid: false, layer: 'object', note: 'basket', kits: '*' },
  scales: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'merchant balance on a stand', kits: 'fustat,polis,port' },
  cart: { fw: 2, fd: 1, solid: true, layer: 'object', note: 'hand cart', kits: '*' },
  bench: { fw: 2, fd: 1, solid: true, layer: 'object', note: 'bench', kits: '*' },
  rug: { fw: 3, fd: 2, solid: false, layer: 'floor', note: 'patterned rug (floor): opts {color, w, d}', kits: '*' },
  mat: { fw: 2, fd: 1, solid: false, layer: 'floor', note: 'woven mat (floor)', kits: '*' },
  well: { fw: 2, fd: 2, solid: true, layer: 'object', note: 'well with wellhead', kits: '*' },
  ladder: { fw: 1, fd: 1, solid: false, layer: 'object', note: 'ladder leaning on a wall: opts {h}', kits: '*' },
  'scribe-stall': { fw: 2, fd: 2, solid: true, layer: 'object', note: 'scribe at a low desk under a cloth shade', kits: 'fustat' },
  'mooring-post': { fw: 1, fd: 1, solid: true, layer: 'object', note: 'mooring post', kits: '*' },
  boat: { fw: 4, fd: 1, solid: true, layer: 'object', water: true, note: 'boat on water: opts {rig: lateen|skiff|junk|reed|square, flip}', kits: '*' },
  'hide-rack': { fw: 2, fd: 1, solid: true, layer: 'object', note: 'hides drying on a pole frame', kits: 'palaeo' },
  'bone-pile': { fw: 1, fd: 1, solid: false, layer: 'object', note: 'bones and antler', kits: 'palaeo' },
  oven: { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 6, r: 40, color: '#ff8a3a', i: 0.7, flicker: 0.2 }, note: 'domed clay oven', kits: 'neolithic,mesopotamia,sahel,fustat' },
  quern: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'saddle quern', kits: 'neolithic,mesopotamia' },
  haystack: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'haystack', kits: 'neolithic,port' },
  amphora: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'amphorae in a rack', kits: 'polis' },
  herm: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'herm / statue on plinth', kits: 'polis' },
  'stone-lion': { fw: 1, fd: 1, solid: true, layer: 'object', note: 'guardian lion', kits: 'han' },
  crane: { fw: 2, fd: 2, solid: true, layer: 'object', note: 'treadwheel quay crane', kits: 'port' },
  pump: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'cast-iron water pump', kits: 'industrial' },
  kiosk: { fw: 2, fd: 1, solid: true, layer: 'object', light: { z: 18, r: 48, color: '#fff0c0', i: 0.8 }, note: 'newspaper kiosk', kits: 'civic20' },
  flagpole: { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'flag', note: 'flagpole: opts {color}', kits: 'civic20,port' },
  bicycle: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'bicycle', kits: 'civic20,industrial' },
  chimney: { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'smoke', note: 'tall factory chimney', kits: 'industrial' },

  /* ---------------- archive interior ---------------- */
  bookcase: { fw: 2, fd: 1, solid: true, layer: 'object', note: 'free-standing bookcase: opts {h}', kits: 'archive' },
  desk: { fw: 2, fd: 1, solid: true, layer: 'object', note: 'writing desk: opts {mess: tidy|messy|study}', kits: 'archive,civic20' },
  chair: { fw: 1, fd: 1, solid: false, layer: 'object', note: 'chair: opts {dir}', kits: 'archive,civic20,port' },
  armchair: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'leather armchair', kits: 'archive' },
  'atlas-table': { fw: 5, fd: 3, solid: true, layer: 'object', light: { z: 36, r: 120, color: '#6ac8ff', i: 0.85, flicker: 0.06 }, anim: 'globe', note: 'the great Atlas table with the glowing globe', kits: 'archive' },
  lectern: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'lectern with an open book', kits: 'archive' },
  chalkboard: { fw: 2, fd: 1, solid: true, layer: 'object', note: 'chalkboard on an easel', kits: 'archive' },
  portal: { fw: 3, fd: 1, solid: true, layer: 'object', light: { z: 26, r: 110, color: '#b48cff', i: 1.2, flicker: 0.1 }, anim: 'portal', note: 'arch of swirling light', kits: 'archive' },
  perch: { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'owl', note: "Minerva's perch with the owl: opts {owl:false} for an empty perch", kits: 'archive' },
  'book-stack': { fw: 1, fd: 1, solid: true, layer: 'object', note: 'stacks of books', kits: 'archive' },
  'map-chest': { fw: 2, fd: 1, solid: true, layer: 'object', note: 'plan chest with map drawers', kits: 'archive' },
  bust: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'marble bust on a pedestal', kits: 'archive,polis' },
  clock: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'longcase clock', kits: 'archive' },
  'lab-bench': { fw: 3, fd: 1, solid: true, layer: 'object', light: { z: 16, r: 46, color: '#bfe8ff', i: 0.8 }, note: 'conservation bench: lightbox, microscope, jars', kits: 'archive' },
  globe: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'small globe on a stand', kits: 'archive' },
  column: { fw: 1, fd: 1, solid: true, layer: 'object', note: 'column: opts {h}', kits: 'archive,polis,fustat' },
  'seminar-chairs': { fw: 4, fd: 2, solid: true, layer: 'object', note: 'arc of seminar chairs around a low table', kits: 'archive' },
  'reading-table': { fw: 3, fd: 1, solid: true, layer: 'object', light: { z: 14, r: 44, color: '#ffd28a', i: 0.8, flicker: 0.03 }, note: 'long reading table with green lamps', kits: 'archive' },
};

export function propMeta(kind: string): PropMeta {
  return PROP_META[kind] ?? { fw: 1, fd: 1, solid: true, layer: 'object', note: 'unknown', kits: '*' };
}

/** Tile rectangle a prop occupies. */
export function propFootprint(p: { kind: string; x: number; y: number; opts?: Record<string, unknown> }): { x: number; y: number; w: number; h: number } {
  const m = propMeta(p.kind);
  const fw = (p.opts?.w as number) ?? m.fw;
  const fd = (p.opts?.d as number) ?? m.fd;
  const tx = Math.round(p.x);
  const ty = Math.round(p.y);
  return { x: tx - Math.floor((fw - 1) / 2), y: ty - fd + 1, w: fw, h: fd };
}
