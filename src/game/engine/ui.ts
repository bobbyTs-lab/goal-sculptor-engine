import { drawText, measure } from './font';

/** Pixel-art window frame in the 16-bit RPG tradition. */
export function frame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, accent = '#e8c060', alpha = 0.9) {
  x = Math.round(x);
  y = Math.round(y);
  w = Math.round(w);
  h = Math.round(h);
  // fill with a subtle vertical gradient
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, `rgba(30,26,64,${alpha})`);
  g.addColorStop(1, `rgba(14,12,34,${alpha})`);
  ctx.fillStyle = g;
  ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
  // outer ink
  ctx.fillStyle = '#0a0814';
  ctx.fillRect(x + 1, y, w - 2, 1);
  ctx.fillRect(x + 1, y + h - 1, w - 2, 1);
  ctx.fillRect(x, y + 1, 1, h - 2);
  ctx.fillRect(x + w - 1, y + 1, 1, h - 2);
  // bevel border
  ctx.fillStyle = '#d8d0e8';
  ctx.fillRect(x + 2, y + 1, w - 4, 1);
  ctx.fillRect(x + 1, y + 2, 1, h - 4);
  ctx.fillStyle = '#6a6488';
  ctx.fillRect(x + 2, y + h - 2, w - 4, 1);
  ctx.fillRect(x + w - 2, y + 2, 1, h - 4);
  // inner line
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(x + 3, y + 3, w - 6, 1);
  // gilded corners
  ctx.fillStyle = accent;
  for (const [cx, cy] of [
    [x + 1, y + 1],
    [x + w - 4, y + 1],
    [x + 1, y + h - 4],
    [x + w - 4, y + h - 4],
  ]) {
    ctx.fillRect(cx, cy, 3, 1);
    ctx.fillRect(cx + (cx > x + 4 ? 2 : 0), cy, 1, 3);
    ctx.fillRect(cx + 1, cy + 1, 1, 1);
  }
}

export interface Hit {
  x: number;
  y: number;
  w: number;
  h: number;
  id: string;
}

export function button(
  ctx: CanvasRenderingContext2D,
  hits: Hit[],
  id: string,
  label: string,
  x: number,
  y: number,
  opts: { w?: number; hot?: boolean; accent?: string; dim?: boolean } = {},
) {
  const w = opts.w ?? measure(label) + 12;
  const h = 15;
  frame(ctx, x, y, w, h, opts.accent, opts.hot ? 0.98 : 0.82);
  if (opts.hot) {
    ctx.fillStyle = 'rgba(255,230,160,0.12)';
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
  }
  drawText(ctx, label, x + w / 2, y + 2, opts.dim ? '#8a84a0' : opts.hot ? '#fff4c8' : '#e8e4f4', { shadow: '#0a0814', align: 'center' });
  hits.push({ x, y, w, h, id });
  return w;
}

export function keycap(ctx: CanvasRenderingContext2D, k: string, x: number, y: number) {
  const w = measure(k) + 5;
  ctx.fillStyle = '#0a0814';
  ctx.fillRect(x, y + 1, w, 9);
  ctx.fillStyle = '#e8e4f4';
  ctx.fillRect(x, y, w, 9);
  ctx.fillStyle = '#a8a0c0';
  ctx.fillRect(x, y + 8, w, 1);
  drawText(ctx, k, x + 3, y - 1, '#1a1426');
  return w;
}
