import { PixBuf } from './pixbuf';
import { RGB, hex, shade, mix, bayer } from './color';
import { rng, hash } from './rng';

/**
 * Pixel illustrations for primary sources, chosen from the source's kind:
 * a clay tablet, a stele, an oracle bone, a scroll, a cave wall, a manuscript,
 * a letter, a printed page, a typed document or a photograph.
 */
type Art = 'tablet' | 'stele' | 'bone' | 'scroll' | 'cave' | 'object' | 'manuscript' | 'letter' | 'print' | 'typed' | 'photo';

export function artFor(kind: string): Art {
  const k = kind.toLowerCase();
  if (/paint|cave|wall|rock art/.test(k)) return 'cave';
  if (/tablet|cuneiform|clay/.test(k)) return 'tablet';
  if (/oracle|bone|plastron|shell/.test(k)) return 'bone';
  if (/^object|flake|artefact|artifact|bead|figurine|coin|carving/.test(k)) return 'object';
  if (/stele|stela|edict|inscription|rock|stone|cylinder/.test(k)) return 'stele';
  if (/papyrus|scroll|log/.test(k)) return 'scroll';
  if (/photo|film/.test(k)) return 'photo';
  if (/minutes|typescript|memorandum|report|file|protocol|transcript|telegram/.test(k)) return 'typed';
  if (/newspaper|pamphlet|print|declaration|treaty|constitution|broadside|law|ordinance|statute/.test(k)) return 'print';
  if (/letter|epistle|correspondence|petition/.test(k)) return 'letter';
  if (/object|flake|artefact|artifact|bead|figurine|drawing|coin|carving|engraving/.test(k)) return 'object';
  return 'manuscript';
}

const W = 96;
const H = 64;

function rows(b: PixBuf, x0: number, x1: number, y0: number, y1: number, c: RGB, gap: number, R: ReturnType<typeof rng>, dash = false) {
  for (let y = y0; y < y1; y += gap) {
    let x = x0;
    const end = x1 - R.int(0, 10);
    while (x < end) {
      const w = dash ? R.int(1, 3) : R.int(3, 9);
      b.hline(x, Math.min(end, x + w - 1), y, c);
      x += w + R.int(1, 3);
    }
  }
}

export function paintSourceArt(kind: string, title: string): HTMLCanvasElement {
  const art = artFor(kind);
  const R = rng(hash(title));
  const b = new PixBuf(W, H);
  const ink: RGB = [42, 28, 24];
  // a soft vignette ground
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const d = Math.hypot((x - W / 2) / W, (y - H / 2) / H);
      b.px(x, y, bayer(x, y) < d * 1.4 ? hex('#1a1630') : hex('#2a2450'));
    }
  const shadow = (x: number, y: number, w: number, h: number) => b.rect(x + 3, y + 3, w, h, [12, 10, 24], 160);
  switch (art) {
    case 'tablet': {
      const c = hex('#b8946a');
      shadow(28, 8, 40, 48);
      for (let y = 0; y < 48; y++)
        for (let x = 0; x < 40; x++) {
          const edge = Math.min(x, y, 39 - x, 47 - y);
          if (edge < 2 && (x + y) % 3 === 0 && edge === 0) continue;
          b.px(28 + x, 8 + y, edge === 0 ? shade(c, -1) : x < 2 || y < 2 ? shade(c, 1) : c);
        }
      for (let y = 13; y < 52; y += 5)
        for (let x = 32; x < 64; x += R.int(3, 6)) {
          b.px(x, y, shade(c, -2));
          b.px(x + 1, y, shade(c, -2));
          b.px(x, y + 1, shade(c, -1));
        }
      break;
    }
    case 'stele': {
      const c = hex('#5a5a6a');
      shadow(32, 4, 32, 56);
      b.rect(32, 10, 32, 50, c);
      b.disc(48, 12, 16, c);
      for (let y = 0; y < H; y++) for (let x = 32; x < 64; x++) if (b.get(x, y)[3] && y < 12 && Math.hypot(x - 48, y - 12) > 16) b.clear(x, y);
      b.rect(35, 8, 26, 14, shade(c, 1));
      b.disc(48, 13, 5, shade(c, -1));
      rows(b, 36, 60, 26, 58, shade(c, -2), 3, R, true);
      b.vline(32, 12, 59, shade(c, 1));
      break;
    }
    case 'bone': {
      const c = hex('#e8d8b0');
      shadow(18, 10, 60, 44);
      for (let y = 0; y < 44; y++)
        for (let x = 0; x < 60; x++) {
          const e = ((x - 30) / 30) ** 2 + ((y - 22) / 22) ** 2;
          if (e < 1) b.px(18 + x, 10 + y, e > 0.85 ? shade(c, -1) : c);
        }
      for (let i = 0; i < 6; i++) {
        const cx = 28 + i * 8;
        const cy = 18 + (i % 2) * 14;
        b.vline(cx, cy, cy + 6, shade(c, -3));
        b.line(cx, cy + 3, cx + 3, cy + 1, shade(c, -3));
      }
      rows(b, 26, 70, 22, 46, mix(ink, c, 0.2), 4, R, true);
      break;
    }
    case 'scroll': {
      const c = hex('#e6d098');
      shadow(14, 14, 68, 36);
      b.rect(18, 16, 60, 32, c);
      for (const x of [14, 76]) {
        b.rect(x, 12, 6, 40, hex('#8a5a32'));
        b.rect(x + 1, 12, 2, 40, hex('#a8743a'));
      }
      rows(b, 22, 72, 20, 46, mix(ink, c, 0.25), 4, R);
      break;
    }
    case 'cave': {
      const c = hex('#8a6a5a');
      for (let y = 4; y < 60; y++)
        for (let x = 6; x < 90; x++) {
          const v = Math.sin(x * 0.3 + y * 0.2) * 0.5 + Math.sin(x * 0.07 - y * 0.11);
          b.px(x, y, v > 0.6 ? shade(c, 1) : v < -0.8 ? shade(c, -1) : c);
        }
      const red = hex('#b0402a');
      b.rect(52, 28, 18, 8, red);
      b.disc(70, 30, 4, red);
      for (const x of [54, 58, 64, 68]) b.vline(x, 36, 42, red);
      for (const x of [26, 34, 42]) {
        b.vline(x, 26, 40, red);
        b.disc(x, 24, 2, red);
        b.line(x, 30, x + 4, 27, red);
      }
      // hand stencil
      b.disc(16, 50, 4, mix(red, c, 0.4));
      for (const fx of [12, 15, 18, 21]) b.vline(fx, 42, 47, mix(red, c, 0.4));
      break;
    }
    case 'object': {
      const cloth = hex('#3a5a4a');
      b.rect(10, 40, 76, 18, cloth);
      for (let x = 10; x < 86; x += 4) b.vline(x, 40, 57, shade(cloth, -1));
      const st = hex('#a88a6a');
      shadow(34, 20, 28, 24);
      b.poly([[36, 40], [34, 28], [44, 20], [60, 22], [62, 36], [54, 44]], st);
      for (let i = 0; i < 6; i++) b.line(38 + i * 3, 26, 44 + i * 3, 40, hex('#b0402a'));
      b.line(36, 30, 60, 34, hex('#b0402a'));
      b.line(36, 35, 60, 38, hex('#b0402a'));
      break;
    }
    case 'manuscript': {
      const c = hex('#efe0b8');
      shadow(22, 4, 52, 56);
      b.rect(22, 4, 52, 56, c);
      b.rect(26, 8, 12, 12, hex('#8a2f38'));
      b.rect(28, 10, 8, 8, hex('#e8c050'));
      rows(b, 40, 70, 9, 20, mix(ink, c, 0.2), 3, R);
      rows(b, 26, 70, 23, 56, mix(ink, c, 0.2), 3, R);
      b.vline(73, 4, 59, shade(c, -1));
      break;
    }
    case 'letter': {
      const c = hex('#f0e6cc');
      shadow(18, 8, 60, 48);
      b.rect(18, 8, 60, 48, c);
      b.hline(18, 77, 24, shade(c, -1));
      b.hline(18, 77, 40, shade(c, -1));
      rows(b, 22, 72, 12, 52, mix(ink, c, 0.35), 4, R);
      b.disc(66, 48, 5, hex('#a82a2a'));
      b.disc(65, 47, 2, hex('#d84a3a'));
      break;
    }
    case 'print': {
      const c = hex('#ece4d0');
      shadow(20, 4, 56, 56);
      b.rect(20, 4, 56, 56, c);
      b.rect(26, 8, 44, 6, ink);
      b.hline(24, 71, 17, ink);
      for (const col of [24, 49]) rows(b, col, col + 22, 21, 56, mix(ink, c, 0.3), 3, R);
      break;
    }
    case 'typed': {
      const c = hex('#e8e8dc');
      shadow(22, 4, 52, 56);
      b.rect(22, 4, 52, 56, c);
      rows(b, 26, 70, 10, 56, hex('#3a3a48'), 3, R, true);
      // a stamp
      for (let a = 0; a < Math.PI * 2; a += 0.08) b.px(Math.round(60 + Math.cos(a) * 8), Math.round(46 + Math.sin(a) * 8), hex('#a82a3a'));
      b.hline(54, 66, 46, hex('#a82a3a'));
      break;
    }
    case 'photo': {
      shadow(18, 6, 60, 52);
      b.rect(18, 6, 60, 52, hex('#f0ece0'));
      for (let y = 10; y < 48; y++)
        for (let x = 22; x < 74; x++) {
          const v = 0.5 + 0.3 * Math.sin(x * 0.15) * Math.cos(y * 0.2) + (y - 10) / 80;
          const g = Math.round(60 + 120 * Math.min(1, v));
          b.px(x, y, bayer(x, y) < 0.5 ? [g, g - 6, g - 14] : [g - 10, g - 16, g - 24]);
        }
      b.rect(40, 26, 6, 18, [40, 34, 30]);
      b.disc(43, 23, 3, [40, 34, 30]);
      b.rect(54, 30, 5, 14, [50, 44, 40]);
      b.disc(56, 28, 2.5, [50, 44, 40]);
      break;
    }
  }
  return b.toCanvas();
}
