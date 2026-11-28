/**
 * A hand-built proportional bitmap font in the spirit of 16-bit RPG text.
 * Cell: 2px accent margin + 7px cap height + 2px descender = 11px.
 * Diacritics are drawn as pixel marks over/under the base glyph, so any
 * NFD-decomposable Latin letter renders correctly.
 */

const G: Record<string, string> = {
  A: '.###.|#...#|#...#|#####|#...#|#...#|#...#',
  B: '####.|#...#|#...#|####.|#...#|#...#|####.',
  C: '.###.|#...#|#....|#....|#....|#...#|.###.',
  D: '####.|#...#|#...#|#...#|#...#|#...#|####.',
  E: '#####|#....|#....|####.|#....|#....|#####',
  F: '#####|#....|#....|####.|#....|#....|#....',
  G: '.###.|#...#|#....|#.###|#...#|#...#|.####',
  H: '#...#|#...#|#...#|#####|#...#|#...#|#...#',
  I: '###|.#.|.#.|.#.|.#.|.#.|###',
  J: '....#|....#|....#|....#|#...#|#...#|.###.',
  K: '#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#',
  L: '#....|#....|#....|#....|#....|#....|#####',
  M: '#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#',
  N: '#...#|##..#|#.#.#|#..##|#...#|#...#|#...#',
  O: '.###.|#...#|#...#|#...#|#...#|#...#|.###.',
  P: '####.|#...#|#...#|####.|#....|#....|#....',
  Q: '.###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#',
  R: '####.|#...#|#...#|####.|#.#..|#..#.|#...#',
  S: '.####|#....|#....|.###.|....#|....#|####.',
  T: '#####|..#..|..#..|..#..|..#..|..#..|..#..',
  U: '#...#|#...#|#...#|#...#|#...#|#...#|.###.',
  V: '#...#|#...#|#...#|#...#|#...#|.#.#.|..#..',
  W: '#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.',
  X: '#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#',
  Y: '#...#|#...#|.#.#.|..#..|..#..|..#..|..#..',
  Z: '#####|....#|...#.|..#..|.#...|#....|#####',
  a: '....|....|.##.|...#|.###|#..#|.###',
  b: '#...|#...|###.|#..#|#..#|#..#|###.',
  c: '...|...|.##|#..|#..|#..|.##',
  d: '...#|...#|.###|#..#|#..#|#..#|.###',
  e: '....|....|.##.|#..#|####|#...|.###',
  f: '.##|#..|#..|###|#..|#..|#..',
  g: '....|....|.###|#..#|#..#|#..#|.###|...#|.##.',
  h: '#...|#...|###.|#..#|#..#|#..#|#..#',
  i: '#|.|#|#|#|#|#',
  j: '.#|..|.#|.#|.#|.#|.#|.#|#.',
  k: '#...|#...|#..#|#.#.|##..|#.#.|#..#',
  l: '#.|#.|#.|#.|#.|#.|.#',
  m: '.....|.....|####.|#.#.#|#.#.#|#.#.#|#.#.#',
  n: '....|....|###.|#..#|#..#|#..#|#..#',
  o: '....|....|.##.|#..#|#..#|#..#|.##.',
  p: '....|....|###.|#..#|#..#|#..#|###.|#...|#...',
  q: '....|....|.###|#..#|#..#|#..#|.###|...#|...#',
  r: '...|...|#.#|##.|#..|#..|#..',
  s: '....|....|.###|#...|.##.|...#|###.',
  t: '.#.|.#.|###|.#.|.#.|.#.|..#',
  u: '....|....|#..#|#..#|#..#|#..#|.###',
  v: '.....|.....|#...#|#...#|#...#|.#.#.|..#..',
  w: '.....|.....|#...#|#...#|#.#.#|#.#.#|.#.#.',
  x: '....|....|#..#|#..#|.##.|#..#|#..#',
  y: '....|....|#..#|#..#|#..#|#..#|.###|...#|.##.',
  z: '....|....|####|...#|.##.|#...|####',
  'ı': '.|.|#|#|#|#|#',
  '0': '.###.|#...#|#..##|#.#.#|##..#|#...#|.###.',
  '1': '.#.|##.|.#.|.#.|.#.|.#.|###',
  '2': '.###.|#...#|....#|...#.|..#..|.#...|#####',
  '3': '####.|....#|....#|.###.|....#|....#|####.',
  '4': '...#.|..##.|.#.#.|#..#.|#####|...#.|...#.',
  '5': '#####|#....|####.|....#|....#|#...#|.###.',
  '6': '.###.|#....|#....|####.|#...#|#...#|.###.',
  '7': '#####|....#|...#.|..#..|.#...|.#...|.#...',
  '8': '.###.|#...#|#...#|.###.|#...#|#...#|.###.',
  '9': '.###.|#...#|#...#|.####|....#|....#|.###.',
  ' ': '...|...|...|...|...|...|...',
  '.': '.|.|.|.|.|.|#',
  ',': '..|..|..|..|..|..|.#|#.',
  '!': '#|#|#|#|#|.|#',
  '?': '.###.|#...#|....#|...#.|..#..|.....|..#..',
  ':': '.|.|#|.|.|.|#',
  ';': '..|..|.#|..|..|..|.#|#.',
  "'": '#|#|.|.|.|.|.',
  '"': '#.#|#.#|...|...|...|...|...',
  '-': '...|...|...|###|...|...|...',
  '_': '....|....|....|....|....|....|####',
  '–': '....|....|....|####|....|....|....',
  '—': '......|......|......|######|......|......|......',
  '(': '.#|#.|#.|#.|#.|#.|.#',
  ')': '#.|.#|.#|.#|.#|.#|#.',
  '[': '##|#.|#.|#.|#.|#.|##',
  ']': '##|.#|.#|.#|.#|.#|##',
  '/': '..#|..#|.#.|.#.|.#.|#..|#..',
  '\\': '#..|#..|.#.|.#.|.#.|..#|..#',
  '+': '...|...|.#.|###|.#.|...|...',
  '=': '...|...|###|...|###|...|...',
  '*': '...|#.#|.#.|#.#|...|...|...',
  '%': '##..#|##.#.|..#..|.#...|#.##.|..##.|.....',
  '&': '.##..|#..#.|#.#..|.#...|#.#.#|#..#.|.##.#',
  '<': '...|..#|.#.|#..|.#.|..#|...',
  '>': '...|#..|.#.|..#|.#.|#..|...',
  '#': '.#.#.|#####|.#.#.|.#.#.|#####|.#.#.|.....',
  '$': '..#..|.####|#.#..|.###.|..#.#|####.|..#..',
  '£': '..##.|.#..#|.#...|###..|.#...|.#...|#####',
  '€': '..###|.#...|####.|.#...|####.|.#...|..###',
  '@': '.###.|#...#|#.###|#.#.#|#.##.|#....|.###.',
  '~': '....|....|.#.#|#.#.|....|....|....',
  '^': '.#.|#.#|...|...|...|...|...',
  '`': '#.|.#|..|..|..|..|..',
  '|': '#|#|#|#|#|#|#',
  '·': '.|.|.|#|.|.|.',
  '…': '.....|.....|.....|.....|.....|.....|#.#.#',
  '×': '...|...|#.#|.#.|#.#|...|...',
  '°': '###|#.#|###|...|...|...|...',
  '−': '....|....|....|####|....|....|....',
  'ß': '.##.|#..#|#..#|#.#.|#..#|#..#|#.#.',
  'æ': '......|......|.####.|...#.#|.#####|#..#..|.##.##',
  'Æ': '.####|#.#..|#.#..|####.|#.#..|#.#..|#.###',
  'œ': '......|......|.##.#.|#..#.#|#..###|#..#..|.##.##',
  'Œ': '.####|#.#..|#.#..|#.##.|#.#..|#.#..|.####',
  'ʿ': '##|#.|..|..|..|..|..',
  'ʾ': '##|.#|..|..|..|..|..',
};

const MAP: Record<string, string> = {
  '‘': "'",
  '’': "'",
  '“': '"',
  '”': '"',
  '½': '1/2',
  ø: 'o',
  Ø: 'O',
  ł: 'l',
  Ł: 'L',
};

interface Glyph {
  w: number;
  rows: number; // number of rows defined
  bits: boolean[][];
}

const glyphs = new Map<string, Glyph>();
for (const [ch, s] of Object.entries(G)) {
  const rows = s.split('|');
  glyphs.set(ch, { w: rows[0].length, rows: rows.length, bits: rows.map((r) => [...r].map((c) => c === '#')) });
}

export const LINE_H = 11;
export const TOP = 2; // accent margin

type Mark = 'acute' | 'grave' | 'circ' | 'tilde' | 'macron' | 'breve' | 'diaer' | 'ring' | 'caron' | 'dot' | 'cedilla' | 'dotbelow' | 'ogonek' | 'macbelow' | 'slash' | 'stroke';

const COMBINING: Record<string, Mark> = {
  '́': 'acute',
  '̀': 'grave',
  '̂': 'circ',
  '̃': 'tilde',
  '̄': 'macron',
  '̆': 'breve',
  '̈': 'diaer',
  '̊': 'ring',
  '̌': 'caron',
  '̇': 'dot',
  '̧': 'cedilla',
  '̣': 'dotbelow',
  '̨': 'ogonek',
  '̱': 'macbelow',
};

interface Cell {
  base: string;
  marks: Mark[];
}

/** Break a string into drawable cells (base glyph + marks). */
function cells(text: string): Cell[] {
  const out: Cell[] = [];
  for (const raw of text) {
    let ch = raw;
    const extra: Mark[] = [];
    if (ch === 'ø' || ch === 'Ø') extra.push('slash');
    if (ch === 'ł' || ch === 'Ł') extra.push('stroke');
    if (MAP[ch]) {
      const m = MAP[ch];
      if (m.length > 1) {
        for (const c of m) out.push({ base: c, marks: [] });
        continue;
      }
      ch = m;
    }
    if (glyphs.has(ch)) {
      out.push({ base: ch, marks: extra });
      continue;
    }
    const nfd = ch.normalize('NFD');
    const base = nfd[0];
    const marks = [...nfd.slice(1)].map((c) => COMBINING[c]).filter(Boolean) as Mark[];
    if (glyphs.has(base)) {
      const b = base === 'i' && marks.some((m) => m !== 'cedilla' && m !== 'dotbelow' && m !== 'ogonek' && m !== 'macbelow') ? 'ı' : base;
      out.push({ base: b, marks: [...marks, ...extra] });
    } else {
      out.push({ base: '?', marks: [] });
    }
  }
  return out;
}

export function measure(text: string): number {
  let w = 0;
  for (const c of cells(text)) w += (glyphs.get(c.base)?.w ?? 3) + 1;
  return Math.max(0, w - 1);
}

/** Truncate to a pixel width, adding an ellipsis when cut. */
export function ellipsize(text: string, maxW: number): string {
  if (measure(text) <= maxW) return text;
  let t = text;
  while (t.length > 1 && measure(t + '…') > maxW) t = t.slice(0, -1);
  return t.trimEnd() + '…';
}

/** Greedy word wrap to a pixel width. Honours '\n'. */
export function wrap(text: string, maxW: number): string[] {
  const out: string[] = [];
  for (const para of text.split('\n')) {
    const words = para.split(' ');
    let line = '';
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (measure(test) <= maxW || !line) line = test;
      else {
        out.push(line);
        line = w;
      }
    }
    out.push(line);
  }
  return out;
}

const cache = new Map<string, HTMLCanvasElement>();

function isUpper(ch: string) {
  return /[A-Z0-9ÆŒ]/.test(ch) || 'bdfhklt'.includes(ch);
}

function markPixels(m: Mark, w: number, upper: boolean): [number, number][] {
  const cx = Math.floor((w - 1) / 2);
  // rows relative to cell top (TOP = 2 accent rows)
  const a0 = upper ? 0 : 2;
  const a1 = upper ? 1 : 3;
  switch (m) {
    case 'acute':
      return [[cx + 1, a0], [cx, a1]];
    case 'grave':
      return [[cx - 1, a0], [cx, a1]];
    case 'circ':
      return [[cx - 1, a1], [cx, a0], [cx + 1, a1]];
    case 'caron':
    case 'breve':
      return [[cx - 1, a0], [cx, a1], [cx + 1, a0]];
    case 'tilde':
      return [[cx - 1, a1], [cx, a0], [cx + 1, a1], [cx + 2, a0]];
    case 'macron':
      return [[cx - 1, a1], [cx, a1], [cx + 1, a1]];
    case 'diaer':
      return [[Math.max(0, cx - 1), a1], [Math.min(w - 1, cx + 1), a1]];
    case 'ring':
      return [[cx, a0], [cx - 1, a1], [cx + 1, a1]];
    case 'dot':
      return [[cx, a1]];
    case 'cedilla':
      return [[cx, TOP + 7], [cx - 1, TOP + 8]];
    case 'dotbelow':
      return [[cx, TOP + 8]];
    case 'ogonek':
      return [[w - 1, TOP + 7], [w, TOP + 8]];
    case 'macbelow':
      return [[cx - 1, TOP + 8], [cx, TOP + 8], [cx + 1, TOP + 8]];
    case 'slash':
      return [[w - 1, TOP + 2], [0, TOP + 6]];
    case 'stroke':
      return [[1, TOP + 3], [-1, TOP + 4]];
  }
}

function cellCanvas(cell: Cell, color: string): HTMLCanvasElement {
  const key = cell.base + cell.marks.join(',') + color;
  const hit = cache.get(key);
  if (hit) return hit;
  const g = glyphs.get(cell.base)!;
  const cv = document.createElement('canvas');
  cv.width = g.w + 2;
  cv.height = LINE_H;
  const ctx = cv.getContext('2d')!;
  ctx.fillStyle = color;
  g.bits.forEach((row, y) => row.forEach((on, x) => on && ctx.fillRect(x + 1, y + TOP, 1, 1)));
  const up = isUpper(cell.base);
  for (const m of cell.marks) for (const [x, y] of markPixels(m, g.w, up)) ctx.fillRect(x + 1, y, 1, 1);
  cache.set(key, cv);
  return cv;
}

export interface TextOpts {
  shadow?: string;
  /** Only draw the first n visible characters (typewriter effect). */
  limit?: number;
  align?: 'left' | 'center' | 'right';
}

/** Draws text with its cell top at (x, y). Returns the drawn width. */
export function drawText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color: string, opts: TextOpts = {}): number {
  const cs = cells(text);
  const w = measure(text);
  let cx = Math.round(opts.align === 'center' ? x - w / 2 : opts.align === 'right' ? x - w : x);
  const n = opts.limit ?? cs.length;
  for (let i = 0; i < cs.length && i < n; i++) {
    const c = cs[i];
    const g = glyphs.get(c.base)!;
    if (c.base !== ' ') {
      if (opts.shadow) ctx.drawImage(cellCanvas(c, opts.shadow), cx, y + 1);
      ctx.drawImage(cellCanvas(c, color), cx - 1, y);
    }
    cx += g.w + 1;
  }
  return w;
}

/** Number of drawable cells — used to drive typewriter effects. */
export function cellCount(text: string): number {
  return cells(text).length;
}

/** Big title text: each font pixel drawn as an s×s block with a vertical gradient. */
export function drawTitle(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, s: number, grad: string[], shadow: string, outline?: string) {
  const cs = cells(text);
  const w = (measure(text) + 0) * s;
  let cx = Math.round(x - w / 2);
  const paint = (ox: number, oy: number, fill: (row: number) => string) => {
    let px = cx;
    for (const c of cs) {
      const g = glyphs.get(c.base)!;
      g.bits.forEach((row, ry) =>
        row.forEach((on, rx) => {
          if (!on) return;
          ctx.fillStyle = fill(ry);
          ctx.fillRect(px + rx * s + ox, y + ry * s + oy, s, s);
        }),
      );
      px += (g.w + 1) * s;
    }
  };
  if (outline)
    for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) paint(ox, oy, () => outline);
  paint(Math.max(1, s >> 1), Math.max(1, s >> 1), () => shadow);
  paint(0, 0, (ry) => grad[Math.min(grad.length - 1, Math.floor((ry / 7) * grad.length))]);
  cx = 0;
}
