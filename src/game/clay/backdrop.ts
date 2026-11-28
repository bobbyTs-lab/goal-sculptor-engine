import * as THREE from 'three';
import { mulberry32 } from './math';

/**
 * A painted sky flat, generated as layered brush strokes on a canvas.
 * Stop-motion sets are framed by hand-painted backdrops that the set lights
 * fall off across — far more convincing than a CG skybox.
 * The canvas wraps horizontally so it can line a full cyclorama.
 */
export function paintBackdrop(width = 2048, height = 768): THREE.CanvasTexture {
  const cv = document.createElement('canvas');
  cv.width = width;
  cv.height = height;
  const ctx = cv.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');
  const rng = mulberry32(90210);

  // sky gradient (top of canvas = top of backdrop)
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#5f8fc6');
  sky.addColorStop(0.45, '#93bde3');
  sky.addColorStop(0.72, '#d9e6ea');
  sky.addColorStop(0.86, '#f2e3c4');
  sky.addColorStop(1, '#e9d2a8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const wrapStroke = (x: number, draw: (x: number) => void) => {
    draw(x);
    if (x < 120) draw(x + width);
    if (x > width - 120) draw(x - width);
  };

  // broad brush strokes in sky colours
  const skyAt = (y: number) => {
    const t = y / height;
    const lerp = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
    const stops: [number, number[]][] = [
      [0, [95, 143, 198]], [0.45, [147, 189, 227]], [0.72, [217, 230, 234]], [0.86, [242, 227, 196]], [1, [233, 210, 168]],
    ];
    for (let i = 0; i < stops.length - 1; i++) {
      const [t0, c0] = stops[i], [t1, c1] = stops[i + 1];
      if (t <= t1) return lerp(c0, c1, (t - t0) / (t1 - t0));
    }
    return stops[stops.length - 1][1];
  };
  for (let i = 0; i < 5200; i++) {
    const x = rng() * width, y = rng() * height * 0.86;
    const c = skyAt(y).map((v) => v + (rng() - 0.5) * 22);
    ctx.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${0.05 + rng() * 0.09})`;
    const w = 18 + rng() * 70, h = 3 + rng() * 7, a = (rng() - 0.5) * 0.35;
    wrapStroke(x, (px) => {
      ctx.save();
      ctx.translate(px, y);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  // soft painted clouds
  for (let i = 0; i < 14; i++) {
    const cx = rng() * width, cy = height * (0.12 + rng() * 0.35);
    for (let j = 0; j < 40; j++) {
      const x = cx + (rng() - 0.5) * 220, y = cy + (rng() - 0.5) * 36;
      ctx.fillStyle = `rgba(250,248,240,${0.05 + rng() * 0.07})`;
      wrapStroke(x, (px) => {
        ctx.beginPath();
        ctx.ellipse(px, y, 22 + rng() * 40, 7 + rng() * 12, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  // distant painted hills, three layers (cooler and paler with distance)
  const layers = [
    { base: 0.78, amp: 0.06, col: [150, 182, 170], k: [2, 5, 9] },
    { base: 0.84, amp: 0.05, col: [118, 160, 128], k: [3, 7, 11] },
    { base: 0.9, amp: 0.04, col: [96, 140, 98], k: [4, 6, 13] },
  ];
  for (const L of layers) {
    const ph = [rng() * 6.28, rng() * 6.28, rng() * 6.28];
    const edge = (x: number) => {
      const u = (x / width) * Math.PI * 2;
      return height * (L.base - L.amp * (0.55 * Math.sin(u * L.k[0] + ph[0]) + 0.3 * Math.sin(u * L.k[1] + ph[1]) + 0.15 * Math.sin(u * L.k[2] + ph[2])));
    };
    ctx.fillStyle = `rgb(${L.col.join(',')})`;
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width; x += 4) ctx.lineTo(x, edge(x));
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
    // brushy edge + texture strokes
    for (let i = 0; i < 1600; i++) {
      const x = rng() * width;
      const y = edge(x) + rng() * (height - edge(x));
      const c = L.col.map((v) => v + (rng() - 0.5) * 26);
      ctx.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${0.25 + rng() * 0.3})`;
      wrapStroke(x, (px) => {
        ctx.beginPath();
        ctx.ellipse(px, y, 6 + rng() * 16, 2 + rng() * 4, (rng() - 0.5) * 0.6, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  // canvas/paper tooth
  const img = ctx.getImageData(0, 0, width, height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rng() - 0.5) * 10;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}
