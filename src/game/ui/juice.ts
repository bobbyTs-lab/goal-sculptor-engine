/** A short burst of pixel confetti at a screen point — a reward for a good answer. */
export function burst(x?: number, y?: number, palette = ['#ffe08a', '#fff4c8', '#a8f0b8', '#a8d8ff', '#f8b048']) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  if (document.querySelector('.cx-root.cx-calm')) return;
  const cx = x ?? window.innerWidth / 2;
  const cy = y ?? window.innerHeight / 3;
  const cv = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = window.innerWidth * dpr;
  cv.height = window.innerHeight * dpr;
  Object.assign(cv.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: '9999' });
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d')!;
  const ps = Array.from({ length: 46 }, () => {
    const a = Math.random() * Math.PI * 2;
    const v = 120 + Math.random() * 260;
    return { x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 140, s: 3 + Math.floor(Math.random() * 3), c: palette[Math.floor(Math.random() * palette.length)] };
  });
  const start = performance.now();
  let last = start;
  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = (now - start) / 1000;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.globalAlpha = Math.max(0, 1 - t / 0.9);
    for (const p of ps) {
      p.vy += 520 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      ctx.fillStyle = p.c;
      ctx.fillRect(Math.round(p.x * dpr), Math.round(p.y * dpr), p.s * dpr, p.s * dpr);
    }
    if (t < 0.9) requestAnimationFrame(step);
    else cv.remove();
  };
  requestAnimationFrame(step);
}

/** Centre of an element, for anchoring a burst. */
export function centreOf(el: Element | null | undefined): [number, number] | [] {
  if (!el) return [];
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
}
