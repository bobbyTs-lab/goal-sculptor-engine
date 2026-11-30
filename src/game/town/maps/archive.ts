/**
 * The Archive: the hub between chapters. A night reading room. Towering
 * shelves with a gallery and rolling ladders line the north wall between the
 * evidence board, the door to the old galleries and the Council doors; tall
 * windows let moonlight in beside the portal arch. The great Atlas table
 * stands on a dais at the centre. The seminar alcove, the player's study and
 * the laboratories lie to the south; Teodor Vance's cluttered desk is to the
 * east and Minerva keeps her perch by the dais.
 */
import { ARCHIVE_ANCHORS } from '../types';
import { defineMap, GroundGrid, type BuildingDef, type PropDef } from '../format';

const W = 44;
const H = 36;
const DY = 6;

const g = new GroundGrid(W, H, 'w');
g.rows(0, 2 + DY, '^');
g.rect(0, 0, 2, H, '^');
g.rect(42, 0, 2, H, '^');
g.rows(27 + DY, 3, '^');
g.rect(19, 14 + DY, 6, 13, 'k');
g.rect(2, 19 + DY, 8, 7, 'k');
g.rect(34, 19 + DY, 8, 7, 'n');
const ground = g.build();

const buildings: BuildingDef[] = [
  // north wall, west to east
  { id: 'board', type: 'board', x: 2, y: 8, w: 8, d: 2, h: 104, seed: 1, opts: { wall: '#2e2430' } },
  { id: 'classic', type: 'doors', x: 10, y: 8, w: 4, d: 2, h: 104, seed: 2, opts: { kind: 'gallery', wall: '#2e2430' } },
  { id: 'library', type: 'shelves', x: 14, y: 8, w: 16, d: 2, h: 122, seed: 3, opts: { gallery: 60, ladders: [3, 11] } },
  { id: 'council', type: 'doors', x: 30, y: 8, w: 4, d: 2, h: 110, seed: 4, opts: { kind: 'council', wall: '#2a2030' } },
  { id: 'windows', type: 'windows', x: 34, y: 8, w: 8, d: 2, h: 104, seed: 5, opts: { windowsAt: [0.6, 4.6], sconces: [3], wall: '#26243a' } },
  // the seminar alcove's arch and the laboratories' partition
  { id: 'seminar-arch', type: 'arch', x: 2, y: 24, w: 8, d: 1, h: 58, seed: 6, opts: { passage: [3, 4], frames: [0.3, 5.7], wall: '#2e2a3a' } },
  // a low partition, so it never hides the reader at Vance's desk
  { id: 'labs-wall', type: 'wall', x: 34, y: 24, w: 8, d: 1, h: 30, seed: 7, opts: { sconces: [1, 6], frames: [3], wall: '#24343a' } },
];

const props: PropDef[] = [
  // the dais: the great Atlas table with its globe, candelabra at the steps
  { kind: 'rug', x: 21, y: 18, opts: { color: '#6a2a2a', w: 7, d: 4 } },
  { kind: 'atlas-table', x: 21, y: 17 },
  { kind: 'candelabra', x: 17, y: 20 },
  { kind: 'candelabra', x: 26, y: 20 },
  { kind: 'map-chest', x: 16, y: 16 },
  { kind: 'globe', x: 27, y: 16 },
  // Minerva's perch beside the dais
  { kind: 'perch', x: 13, y: 14 },
  { kind: 'book-stack', x: 12, y: 14 },
  // reading tables before the shelves
  { kind: 'reading-table', x: 17, y: 12 },
  { kind: 'reading-table', x: 27, y: 12 },
  { kind: 'chair', x: 16, y: 13 },
  { kind: 'chair', x: 18, y: 13 },
  { kind: 'chair', x: 28, y: 13 },
  { kind: 'candles', x: 27, y: 12, opts: { z: 12 } },
  // portal arch of swirling light against the windows wall
  { kind: 'portal', x: 37, y: 11 },
  { kind: 'pot-plant', x: 35, y: 11 },
  { kind: 'pot-plant', x: 39, y: 11 },
  // evidence board corner
  { kind: 'lectern', x: 3, y: 11 },
  { kind: 'book-stack', x: 8, y: 11 },
  { kind: 'floor-lamp', x: 9, y: 12 },
  // Teodor Vance's cluttered desk
  { kind: 'desk', x: 36, y: 18, opts: { mess: 'messy' } },
  { kind: 'chair', x: 36, y: 19 },
  { kind: 'book-stack', x: 38, y: 18 },
  { kind: 'book-stack', x: 39, y: 19 },
  { kind: 'chalkboard', x: 40, y: 17 },
  { kind: 'crate', x: 34, y: 18 },
  { kind: 'floor-lamp', x: 34, y: 20 },
  // columns and statuary along the hall
  { kind: 'column', x: 14, y: 21, opts: { h: 70 } },
  { kind: 'column', x: 29, y: 21, opts: { h: 70 } },
  { kind: 'bust', x: 10, y: 18 },
  { kind: 'bust', x: 32, y: 16 },
  { kind: 'clock', x: 2, y: 15 },
  { kind: 'pot-plant', x: 2, y: 21 },
  { kind: 'pot-plant', x: 41, y: 15 },
  { kind: 'globe', x: 3, y: 18 },
  // seminar alcove
  { kind: 'rug', x: 5, y: 30, opts: { color: '#5a2a3a', w: 6, d: 4 } },
  { kind: 'seminar-chairs', x: 6, y: 29 },
  { kind: 'chalkboard', x: 3, y: 26 },
  { kind: 'lectern', x: 8, y: 26 },
  { kind: 'candelabra', x: 2, y: 28 },
  // the player's study
  { kind: 'rug', x: 20, y: 29, opts: { color: '#2a3a5a', w: 4, d: 3 } },
  { kind: 'desk', x: 20, y: 27, opts: { mess: 'study' } },
  { kind: 'chair', x: 20, y: 28 },
  { kind: 'armchair', x: 24, y: 28 },
  { kind: 'bookcase', x: 16, y: 26, opts: { h: 44 } },
  { kind: 'floor-lamp', x: 15, y: 28 },
  { kind: 'book-stack', x: 23, y: 26 },
  { kind: 'pot-plant', x: 26, y: 26 },
  { kind: 'candles', x: 24, y: 30 },
  // laboratories
  { kind: 'lab-bench', x: 37, y: 26 },
  { kind: 'lab-bench', x: 37, y: 30 },
  { kind: 'bookcase', x: 40, y: 28, opts: { h: 40 } },
  { kind: 'crate', x: 34, y: 28 },
  { kind: 'globe', x: 41, y: 31 },
  { kind: 'floor-lamp', x: 35, y: 31 },
  // free-standing bookcases dividing the south rooms
  { kind: 'bookcase', x: 11, y: 27, opts: { h: 52 } },
  { kind: 'bookcase', x: 11, y: 30, opts: { h: 52 } },
  { kind: 'bookcase', x: 30, y: 27, opts: { h: 52 } },
  { kind: 'bookcase', x: 30, y: 30, opts: { h: 52 } },
  { kind: 'book-stack', x: 28, y: 31 },
  { kind: 'candles', x: 13, y: 31 },
];

const anchors = {
  spawn: { x: 21, y: 22 },
  atlas: { x: 21, y: 18 },
  board: { x: 5, y: 10 },
  library: { x: 23, y: 11 },
  seminar: { x: 5, y: 31 },
  portal: { x: 37, y: 12 },
  minerva: { x: 13, y: 15 },
  rival: { x: 37, y: 20 },
  classic: { x: 12, y: 10 },
  council: { x: 32, y: 10 },
  labs: { x: 37, y: 28 },
  study: { x: 22, y: 29 },
};

// every hub anchor the contract lists must exist
for (const a of ARCHIVE_ANCHORS) if (!(a in anchors)) throw new Error(`archive map is missing anchor ${a}`);

export default defineMap({
  id: 'archive',
  name: 'The Archive',
  w: W,
  h: H,
  style: 'archive',
  time: 'night',
  interior: true,
  seed: 1900,
  ground,
  terraces: [{ x: 15, y: 15, w: 14, d: 5, h: 8, face: 'stone', top: 'stone' }],
  stairs: [{ x: 18, y: 19, w: 8, d: 1, from: 0, to: 8, dir: 'n', material: 'stone' }],
  buildings,
  props,
  lights: [
    { x: 21, y: 23, z: 30, r: 90, color: '#ffb878', i: 0.35 },
    { x: 6, y: 27, z: 30, r: 70, color: '#ffb070', i: 0.4, flicker: 0.05 },
    { x: 37, y: 28, z: 24, r: 60, color: '#bfe8ff', i: 0.35 },
    { x: 22, y: 13, z: 40, r: 80, color: '#ffc080', i: 0.35 },
  ],
  beams: [
    { x: 35.2, y: 8.6, w: 14, len: 170, slant: -0.5, color: '#9ab4ff', i: 0.95 },
    { x: 39.2, y: 8.6, w: 14, len: 170, slant: -0.5, color: '#9ab4ff', i: 0.9 },
  ],
  anchors,
  // no walking in the narrow gap between the windows wall and the portal, where the reader would vanish
  collision: { block: [{ x: 34, y: 10, w: 8, h: 1 }] },
  atmosphere: { particles: ['motes'], density: 1.4 },
  extras: [{ kind: 'cat', x: 25, y: 24, wander: 3 }],
});
