import { BuiltScene } from './build';
import { W, H, PropDef } from './scenes';
import { RGB, hex, css, mix, shade } from '../engine/color';
import { rng, noise2D } from '../engine/rng';
import { PixBuf } from '../engine/pixbuf';
import { paintLandmark } from './landmarks';

/** Set from the player's Reduce motion setting: no lightning flashes. */
export const motion = { reduced: false };

interface P {
  kind: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  s: number;
  ph: number;
  c: string;
}

const R = rng(1234);

function mkCanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export class SceneRuntime {
  b: BuiltScene;
  t = 0;
  ps: P[] = [];
  cap: HTMLCanvasElement;
  capCtx: CanvasRenderingContext2D;
  mists: { canvas: HTMLCanvasElement; def: NonNullable<BuiltScene['def']['mists']>[number] }[] = [];
  sprites = new Map<string, HTMLCanvasElement>();
  flash = 0;
  bolt: [number, number][] | null = null;
  nextBolt = 3;
  lastCam = 0;
  calm = 0;
  smokePuffs: P[] = [];
  walkers: { x: number; v: number; ph: number }[] = [];

  constructor(b: BuiltScene) {
    this.b = b;
    this.cap = mkCanvas(W, H);
    this.capCtx = this.cap.getContext('2d')!;
    for (const md of b.def.mists || []) this.mists.push({ canvas: this.mistTexture(md.h, md.color), def: md });
    for (const pd of b.def.particles) for (let i = 0; i < pd.count; i++) this.ps.push(this.spawn(pd.kind, pd.color, true));
    const wk = b.def.walkers;
    if (wk && b.ranges[wk.range]) {
      const w = b.ranges[wk.range].canvas.width;
      const p = b.ranges[wk.range].p;
      for (let i = 0; i < wk.count; i++) this.walkers.push({ x: R.range(0, w), v: (R.chance(0.5) ? 1 : -1) * R.range(2, 5) * Math.max(0.4, p * 1.6), ph: R.range(0, 6.3) });
    }
    this.prepSprites();
  }

  private mistTexture(h: number, color: string): HTMLCanvasElement {
    const w = W * 2;
    const b = new PixBuf(w, h);
    const n = noise2D(h * 31 + color.length);
    const c = hex(color);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const edge = Math.sin((y / h) * Math.PI);
        const v = n(x / 22, y / 6) * 0.7 + n(x / 7, y / 3) * 0.3;
        const a = Math.max(0, (v - 0.35) * 1.8) * edge;
        if (a > 0.05) b.px(x, y, c, Math.round(Math.min(1, a) * 255));
      }
    // make it wrap seamlessly by cross-fading the ends
    return b.toCanvas();
  }

  private prepSprites() {
    const def = this.b.def;
    // felucca
    {
      const pb = new PixBuf(20, 22);
      const hull = hex('#3a2230');
      const sail = mix(hex('#f0d8b0'), hex(def.sunColor), 0.3);
      pb.poly([[1, 17], [19, 17], [16, 20], [4, 20]], hull);
      pb.vline(9, 3, 17, hull);
      pb.poly([[10, 2], [10, 15], [18, 15]], sail);
      pb.line(5, 6, 16, 1, hull);
      pb.poly([[9, 5], [9, 15], [3, 15]], shade(sail, -1));
      this.sprites.set('boat', pb.toCanvas());
    }
    // canoe
    {
      const pb = new PixBuf(18, 10);
      const hull = hex('#3a2a34');
      pb.poly([[0, 7], [18, 7], [15, 9], [3, 9]], hull);
      pb.rect(7, 2, 2, 5, hull);
      pb.disc(8, 2, 1.4, hull);
      pb.line(10, 1, 13, 9, hex('#5a4a40'));
      this.sprites.set('canoe', pb.toCanvas());
    }
    // camel
    {
      const pb = new PixBuf(18, 14);
      const c = hex('#141634');
      pb.rect(4, 5, 9, 4, c);
      pb.disc(8, 5, 2.5, c);
      pb.rect(12, 2, 2, 5, c);
      pb.rect(13, 1, 3, 2, c);
      for (const x of [4, 6, 10, 12]) pb.vline(x, 9, 13, c);
      this.sprites.set('camel', pb.toCanvas());
    }
    // galleon
    const g = def.props?.find((p) => p.kind === 'galleon-prop');
    if (g) {
      const s = g.s || 40;
      const pb = new PixBuf(s * 1.7, s * 1.3);
      const base = hex('#3a2630');
      paintLandmark(pb, 'galleon', Math.round(s * 0.8), Math.round(s * 1.25), s, { base, lit: mix(hex('#d8ccb0'), hex(def.sunColor), 0.12), dark: shade(base, -1), accent: hex('#c89048'), light: def.light }, 7);
      this.sprites.set('galleon', pb.toCanvas());
    }
  }

  spawn(kind: string, color: string | undefined, initial = false): P {
    const c = color || '#ffffff';
    const p: P = { kind, x: R.range(0, W), y: R.range(0, H), vx: 0, vy: 0, life: 0, max: 1, s: 1, ph: R.range(0, 6.28), c };
    switch (kind) {
      case 'embers': {
        const fire = this.b.def.props?.find((q) => q.kind === 'fire');
        p.x = (fire?.x ?? 100) + R.range(-4, 4);
        p.y = (fire?.y ?? 150) - R.range(4, 10);
        p.vx = R.range(-4, 4);
        p.vy = -R.range(10, 26);
        p.max = R.range(1.2, 2.8);
        p.life = initial ? R.range(0, p.max) : 0;
        p.c = R.pick(['#ffd060', '#ffa040', '#ff7030']);
        break;
      }
      case 'fireflies':
        p.y = R.range(100, 160);
        p.max = R.range(4, 9);
        p.life = R.range(0, p.max);
        break;
      case 'dust':
      case 'motes':
        p.y = R.range(20, 170);
        p.vx = R.range(-2, 3);
        p.vy = R.range(-3, 1.5);
        p.max = R.range(5, 12);
        p.life = R.range(0, p.max);
        p.s = kind === 'motes' ? R.pick([1, 1, 2]) : 1;
        break;
      case 'snow':
        p.y = initial ? R.range(0, H) : -4;
        p.s = R.chance(0.25) ? 2 : 1;
        p.vy = p.s === 2 ? R.range(16, 26) : R.range(8, 15);
        p.vx = R.range(-3, 3);
        break;
      case 'rain':
        p.y = initial ? R.range(0, H) : R.range(-20, 0);
        p.vy = R.range(170, 230);
        p.vx = -p.vy * 0.22;
        p.s = R.pick([3, 4, 5]);
        break;
      case 'sand':
        p.y = R.range(118, 172);
        p.vx = R.range(40, 80);
        p.s = R.pick([2, 3, 4]);
        p.max = R.range(1, 2.5);
        p.life = initial ? R.range(0, p.max) : 0;
        break;
      case 'petals':
      case 'leaves':
        p.y = initial ? R.range(0, H) : -4;
        p.vy = R.range(8, 16);
        p.vx = R.range(4, 12);
        break;
      case 'ash':
        p.y = initial ? R.range(0, H) : -4;
        p.vy = R.range(4, 9);
        p.vx = R.range(-2, 4);
        break;
      case 'birds':
        p.x = initial ? R.range(0, W) : -10;
        p.y = R.range(18, 80);
        p.vx = R.range(8, 16);
        p.s = R.pick([1, 1, 2]);
        break;
      case 'spray':
        p.y = this.b.def.ground.y - 1;
        p.max = R.range(0.4, 0.9);
        p.life = initial ? R.range(0, p.max) : 0;
        p.vy = -R.range(8, 18);
        p.vx = R.range(-6, 6);
        break;
      case 'shooting-stars':
        p.x = R.range(40, W);
        p.y = R.range(6, 50);
        p.vx = -R.range(120, 180);
        p.vy = R.range(30, 60);
        p.max = R.range(0.5, 0.8);
        p.life = initial ? -R.range(2, 8) : -R.range(4, 12);
        break;
    }
    return p;
  }

  update(dt: number, cam: number, calm: number) {
    this.calm += (calm - this.calm) * Math.min(1, dt * 4);
    const k = 1 - this.calm * 0.9;
    const sdt = dt * k;
    this.t += sdt;
    const dcam = cam - this.lastCam;
    this.lastCam = cam;
    const wk = this.b.def.walkers;
    if (wk && this.b.ranges[wk.range]) {
      const w = this.b.ranges[wk.range].canvas.width;
      for (const m of this.walkers) {
        m.x += m.v * sdt;
        if (m.x < 2) m.x += w - 4;
        if (m.x > w - 2) m.x -= w - 4;
      }
    }
    for (let i = 0; i < this.ps.length; i++) {
      const p = this.ps[i];
      p.life += sdt;
      switch (p.kind) {
        case 'embers':
          p.x += (p.vx + Math.sin(this.t * 3 + p.ph) * 6) * sdt;
          p.y += p.vy * sdt;
          if (p.life > p.max) this.ps[i] = this.spawn('embers', p.c);
          break;
        case 'fireflies':
          p.x += Math.sin(this.t * 0.6 + p.ph) * 6 * sdt - dcam;
          p.y += Math.cos(this.t * 0.8 + p.ph * 1.3) * 4 * sdt;
          if (p.x < -10) p.x += W + 20;
          if (p.x > W + 10) p.x -= W + 20;
          break;
        case 'dust':
        case 'motes':
          p.x += (p.vx + Math.sin(this.t * 0.4 + p.ph) * 2) * sdt - dcam * 0.6;
          p.y += (p.vy + Math.cos(this.t * 0.5 + p.ph) * 1.5) * sdt;
          if (p.life > p.max || p.x < -6 || p.x > W + 6 || p.y < -6) Object.assign(p, this.spawn(p.kind, p.c), { life: 0 });
          break;
        case 'snow':
        case 'petals':
        case 'leaves':
        case 'ash':
          p.x += (p.vx + Math.sin(this.t * 1.2 + p.ph) * (p.kind === 'snow' ? 6 : 10)) * sdt - dcam * (p.s === 2 ? 1.2 : 0.8);
          p.y += p.vy * sdt;
          if (p.y > H + 4) Object.assign(p, this.spawn(p.kind, p.c));
          if (p.x < -6) p.x += W + 12;
          if (p.x > W + 6) p.x -= W + 12;
          break;
        case 'rain':
          p.x += p.vx * sdt - dcam;
          p.y += p.vy * sdt;
          if (p.y > H) Object.assign(p, this.spawn('rain', p.c));
          if (p.x < -6) p.x += W + 12;
          if (p.x > W + 6) p.x -= W + 12;
          break;
        case 'sand':
          p.x += p.vx * sdt - dcam;
          if (p.life > p.max || p.x > W + 6) Object.assign(p, this.spawn('sand', p.c), { x: R.range(-20, W * 0.6) });
          break;
        case 'birds':
          p.x += p.vx * sdt - dcam * 0.1;
          p.y += Math.sin(this.t * 0.7 + p.ph) * 3 * sdt;
          if (p.x > W + 12) Object.assign(p, this.spawn('birds', p.c));
          break;
        case 'spray':
          p.vy += 40 * sdt;
          p.x += p.vx * sdt - dcam;
          p.y += p.vy * sdt;
          if (p.life > p.max) Object.assign(p, this.spawn('spray', p.c), { x: R.range(0, W) });
          break;
        case 'shooting-stars':
          if (p.life > 0) {
            p.x += p.vx * sdt;
            p.y += p.vy * sdt;
          }
          if (p.life > p.max) Object.assign(p, this.spawn('shooting-stars', p.c));
          break;
      }
    }
    // smoke
    for (const pd of this.b.def.props || []) {
      if (pd.kind !== 'smoke') continue;
      if (R.chance(sdt * 3)) {
        this.smokePuffs.push({ kind: 'smoke', x: pd.x, y: pd.y, vx: R.range(3, 8), vy: -R.range(5, 9), life: 0, max: R.range(5, 8), s: R.range(1.5, 2.5), ph: pd.p ?? 0.2, c: '' });
      }
    }
    for (const s of this.smokePuffs) {
      s.life += sdt;
      s.x += s.vx * sdt;
      s.y += s.vy * sdt;
      s.s += sdt * 1.4;
    }
    this.smokePuffs = this.smokePuffs.filter((s) => s.life < s.max);
    // lightning
    if (!motion.reduced && this.b.def.props?.some((q) => q.kind === 'lightning')) {
      this.nextBolt -= sdt;
      if (this.nextBolt <= 0) {
        this.flash = 1;
        this.nextBolt = R.range(5, 11);
        const x0 = R.range(120, 300);
        const pts: [number, number][] = [[x0, 20]];
        let x = x0;
        for (let y = 20; y < 100; y += R.range(5, 10)) {
          x += R.range(-7, 7);
          pts.push([x, y]);
        }
        this.bolt = pts;
      }
      this.flash = Math.max(0, this.flash - sdt * 3.2);
    }
  }

  /** Everything behind the characters. */
  drawBack(ctx: CanvasRenderingContext2D, cam: number) {
    const b = this.b;
    const def = b.def;
    ctx.drawImage(b.sky, 0, 0);
    // stars
    for (const s of b.stars) {
      const tw = 0.55 + 0.45 * Math.sin(this.t * (1.2 + s.b) + s.ph);
      const a = s.b * tw;
      if (a < 0.15) continue;
      ctx.fillStyle = `rgba(255,250,235,${a.toFixed(2)})`;
      const x = Math.round(s.x - cam * 0.01) % W;
      const xx = x < 0 ? x + W : x;
      ctx.fillRect(xx, Math.round(s.y), 1, 1);
      if (s.big && a > 0.6) {
        ctx.fillStyle = `rgba(255,250,235,${(a * 0.45).toFixed(2)})`;
        ctx.fillRect(xx - 1, Math.round(s.y), 3, 1);
        ctx.fillRect(xx, Math.round(s.y) - 1, 1, 3);
      }
    }
    // shooting stars
    for (const p of this.ps)
      if (p.kind === 'shooting-stars' && p.life > 0) {
        for (let i = 0; i < 10; i++) {
          ctx.fillStyle = `rgba(255,255,240,${(1 - i / 10) * (1 - p.life / p.max)})`;
          ctx.fillRect(Math.round(p.x - (p.vx * i) / 120), Math.round(p.y - (p.vy * i) / 120), 1, 1);
        }
      }
    // sun / moon
    if (b.sun && def.sun) {
      const sx = Math.round(def.sun.x - b.sun.width / 2 - cam * 0.02);
      const sy = Math.round(def.sun.y - b.sun.height / 2);
      ctx.drawImage(b.sun, sx, sy);
    }
    // clouds
    for (const c of b.clouds) {
      const wide = c.canvas.width;
      let off = (this.t * c.def.speed + cam * c.def.p) % wide;
      if (off < 0) off += wide;
      const x = -Math.round(off);
      ctx.drawImage(c.canvas, x, c.def.y - 35);
      ctx.drawImage(c.canvas, x + wide, c.def.y - 35);
    }
    // lightning
    if (this.flash > 0 && this.bolt) {
      ctx.fillStyle = `rgba(230,235,255,${(this.flash * 0.9).toFixed(2)})`;
      for (let i = 0; i + 1 < this.bolt.length; i++) {
        const [x0, y0] = this.bolt[i];
        const [x1, y1] = this.bolt[i + 1];
        const n = Math.max(Math.abs(y1 - y0), 1);
        for (let k = 0; k <= n; k++) ctx.fillRect(Math.round(x0 + ((x1 - x0) * k) / n - cam * 0.05), Math.round(y0 + ((y1 - y0) * k) / n), 1, 1);
      }
    }
    // searchlights behind the city
    for (const pd of def.props || []) if (pd.kind === 'searchlight') this.searchlight(ctx, pd, cam);
    // ranges + mists (+ waterfalls & smoke on their layers)
    b.ranges.forEach((L, i) => {
      if (def.ranges[i].front) return;
      ctx.drawImage(L.canvas, -Math.round(cam * L.p), L.y);
      for (const pd of def.props || []) {
        if (pd.kind === 'waterfall' && Math.abs((pd.p ?? 0) - L.p) < 1e-6) this.waterfall(ctx, pd, cam);
        if (pd.kind === 'camel' && Math.abs((pd.p ?? 0) - L.p) < 1e-6) {
          const sp = this.sprites.get('camel')!;
          ctx.drawImage(sp, Math.round(pd.x - cam * L.p), pd.y - sp.height);
        }
      }
      this.smokeFor(ctx, cam, L.p);
      if (def.walkers?.range === i) this.drawWalkers(ctx, cam, i);
      for (const m of this.mists) {
        if (m.def.p >= L.p && (i === b.ranges.length - 1 || m.def.p < b.ranges[i + 1].p)) this.mist(ctx, m, cam);
      }
    });
    // water
    if (def.water && b.waterTint) this.water(ctx, cam);
    b.ranges.forEach((L, i) => {
      if (def.ranges[i].front) ctx.drawImage(L.canvas, -Math.round(cam * L.p), L.y);
    });
    // ground
    ctx.drawImage(b.ground.canvas, -Math.round(cam), b.ground.y);
    // ground props
    for (const pd of def.props || []) {
      if (pd.kind === 'fire') this.fire(ctx, pd.x - cam, pd.y);
      if (pd.kind === 'lamp-glow') this.lamps(ctx, cam);
      if (pd.kind === 'candle') this.candles(ctx, cam);
    }
    // embers behind characters
    for (const p of this.ps)
      if (p.kind === 'embers') {
        const a = 1 - p.life / p.max;
        ctx.fillStyle = p.c;
        ctx.globalAlpha = Math.max(0, a);
        ctx.fillRect(Math.round(p.x - cam), Math.round(p.y), 1, 1);
        ctx.globalAlpha = 1;
      }
  }

  /** Foreground, particles and post-processing. */
  drawFront(ctx: CanvasRenderingContext2D, cam: number) {
    const b = this.b;
    const def = b.def;
    for (const L of b.fg) ctx.drawImage(L.canvas, -Math.round(cam * L.p), L.y);
    for (const p of this.ps) {
      switch (p.kind) {
        case 'fireflies': {
          const a = Math.max(0, Math.sin((p.life / p.max) * Math.PI * 2 + p.ph));
          if (a < 0.1) break;
          ctx.globalAlpha = a * 0.35;
          ctx.fillStyle = p.c;
          ctx.fillRect(Math.round(p.x) - 1, Math.round(p.y), 3, 1);
          ctx.fillRect(Math.round(p.x), Math.round(p.y) - 1, 1, 3);
          ctx.globalAlpha = a;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
          ctx.globalAlpha = 1;
          break;
        }
        case 'dust':
        case 'motes': {
          const a = Math.sin((p.life / p.max) * Math.PI);
          ctx.globalAlpha = a * (p.kind === 'motes' ? 0.9 : 0.5);
          ctx.fillStyle = p.c;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
          if (p.kind === 'motes' && p.s > 1) {
            ctx.globalAlpha = a * 0.25;
            ctx.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 4, 4);
          }
          ctx.globalAlpha = 1;
          break;
        }
        case 'snow':
          ctx.fillStyle = p.c;
          ctx.globalAlpha = p.s === 2 ? 0.95 : 0.6;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
          ctx.globalAlpha = 1;
          break;
        case 'ash':
          ctx.fillStyle = p.c;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
          break;
        case 'rain': {
          ctx.fillStyle = p.c;
          ctx.globalAlpha = 0.55;
          for (let i = 0; i < p.s; i++) ctx.fillRect(Math.round(p.x - i * 0.22), Math.round(p.y - i), 1, 1);
          ctx.globalAlpha = 1;
          break;
        }
        case 'sand': {
          const a = Math.sin((p.life / p.max) * Math.PI) * 0.5;
          ctx.globalAlpha = a;
          ctx.fillStyle = p.c;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, 1);
          ctx.globalAlpha = 1;
          break;
        }
        case 'petals':
        case 'leaves': {
          const flip = Math.sin(this.t * 4 + p.ph) > 0;
          ctx.fillStyle = flip ? p.c : css(shade(hex(p.c), -1));
          ctx.fillRect(Math.round(p.x), Math.round(p.y), flip ? 2 : 1, 1);
          break;
        }
        case 'birds': {
          const up = Math.sin(this.t * 8 + p.ph) > 0;
          ctx.fillStyle = p.c;
          const x = Math.round(p.x);
          const y = Math.round(p.y);
          ctx.fillRect(x, y, 1, 1);
          if (up) {
            ctx.fillRect(x - 1, y - 1, 1, 1);
            ctx.fillRect(x + 1, y - 1, 1, 1);
            if (p.s > 1) {
              ctx.fillRect(x - 2, y - 1, 1, 1);
              ctx.fillRect(x + 2, y - 1, 1, 1);
            }
          } else {
            ctx.fillRect(x - 1, y, 1, 1);
            ctx.fillRect(x + 1, y, 1, 1);
            if (p.s > 1) {
              ctx.fillRect(x - 2, y + 1, 1, 1);
              ctx.fillRect(x + 2, y + 1, 1, 1);
            }
          }
          break;
        }
        case 'spray': {
          const a = 1 - p.life / p.max;
          ctx.globalAlpha = a * 0.7;
          ctx.fillStyle = p.c;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
          ctx.globalAlpha = 1;
          break;
        }
      }
    }
    if (b.rays) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = (def.rays!.alpha * (0.8 + 0.2 * Math.sin(this.t * 0.5))) / 0.1;
      ctx.globalAlpha = Math.min(1, ctx.globalAlpha * 0.1);
      const ox = def.interior ? -Math.round(cam * 0.12) % 100 : -Math.round(cam * 0.02);
      ctx.drawImage(b.rays, ox, 0);
      if (def.interior) {
        ctx.drawImage(b.rays, ox + 100, 0);
        ctx.drawImage(b.rays, ox + 200, 0);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
    if (this.flash > 0) {
      ctx.fillStyle = `rgba(220,228,255,${(this.flash * 0.28).toFixed(2)})`;
      ctx.fillRect(0, 0, W, H);
    }
    if (def.grade) {
      ctx.globalCompositeOperation = def.grade.mode;
      ctx.globalAlpha = def.grade.alpha * 4;
      ctx.fillStyle = def.grade.color;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.drawImage(b.vignette, 0, 0);
  }

  private water(ctx: CanvasRenderingContext2D, cam: number) {
    const def = this.b.def;
    const wd = def.water!;
    const top = wd.top;
    const bottom = def.ground.y;
    const h = bottom - top;
    this.capCtx.clearRect(0, 0, W, H);
    this.capCtx.drawImage(ctx.canvas, 0, 0, W, H, 0, 0, W, H);
    for (let y = top; y < bottom; y++) {
      const d = y - top;
      const src = top - 1 - Math.floor(d * 1.15);
      if (src < 0) continue;
      const depth = d / h;
      const off = Math.round(Math.sin(y * 0.55 + this.t * 2.1) * wd.wave * (0.4 + depth * 1.4) + Math.sin(y * 0.13 - this.t * 0.9) * 0.6);
      ctx.drawImage(this.cap, 0, src, W, 1, off, y, W, 1);
    }
    // boat reflections before tint
    for (const pd of def.props || []) {
      if (pd.kind === 'boat' || pd.kind === 'canoe' || pd.kind === 'galleon-prop') this.boat(ctx, pd, cam, true);
    }
    ctx.drawImage(this.b.waterTint!, 0, top);
    // glints & sun column
    const gl = wd.glint;
    const sunX = def.sun ? def.sun.x - cam * 0.02 : -999;
    const step = Math.floor(this.t * 5);
    for (let y = top + 1; y < bottom; y += 2) {
      const depth = (y - top) / h;
      const spread = 3 + depth * 22;
      for (let k = 0; k < 2; k++) {
        const r = Math.sin((y * 12.9898 + k * 78.233 + step * 3.17) * 43758.5453);
        const rr = r - Math.floor(r);
        if (rr > 0.55) {
          const x = Math.round(sunX + (rr - 0.775) * 4 * spread);
          ctx.fillStyle = gl;
          ctx.globalAlpha = 0.85 - depth * 0.4;
          ctx.fillRect(x, y, Math.round(2 + rr * 4), 1);
        }
      }
      const r2 = Math.sin((y * 3.1 + step * 7.7) * 9973.13);
      const r3 = r2 - Math.floor(r2);
      if (r3 > 0.78) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = gl;
        ctx.fillRect(Math.round(r3 * 7919) % W, y, 2 + Math.round(depth * 3), 1);
      }
      ctx.globalAlpha = 1;
    }
    for (const pd of def.props || []) {
      if (pd.kind === 'boat' || pd.kind === 'canoe' || pd.kind === 'galleon-prop') this.boat(ctx, pd, cam, false);
    }
  }

  private boat(ctx: CanvasRenderingContext2D, pd: PropDef, cam: number, reflect: boolean) {
    const key = pd.kind === 'galleon-prop' ? 'galleon' : pd.kind;
    const sp = this.sprites.get(key);
    if (!sp) return;
    const p = pd.p ?? 0.4;
    const s = pd.kind === 'galleon-prop' ? 1 : pd.s ?? 1;
    const drift = pd.kind === 'galleon-prop' ? 0 : Math.sin(this.t * 0.05 + pd.x) * 20 + this.t * 1.5;
    const bob = Math.round(Math.sin(this.t * 1.6 + pd.x) * (pd.kind === 'galleon-prop' ? 0.6 : 1));
    const w = Math.round(sp.width * s);
    const hgt = Math.round(sp.height * s);
    const wrapW = this.b.worldW * p + W;
    let x = (pd.x + drift - cam * p) % wrapW;
    if (x < -w) x += wrapW;
    const y = pd.y - hgt + bob;
    if (reflect) {
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.translate(Math.round(x), pd.y + bob);
      ctx.scale(1, -1);
      ctx.filter = 'brightness(0.4)';
      ctx.drawImage(sp, 0, 0, w, hgt);
      ctx.restore();
      ctx.filter = 'none';
    } else ctx.drawImage(sp, Math.round(x), y, w, hgt);
  }

  private fire(ctx: CanvasRenderingContext2D, x: number, y: number) {
    x = Math.round(x);
    const t = this.t;
    // ground light
    const g = ctx.createRadialGradient(x, y - 4, 2, x, y - 4, 60);
    const fl = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 7.3);
    g.addColorStop(0, `rgba(255,170,80,${0.42 * fl})`);
    g.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = g;
    ctx.fillRect(x - 60, y - 64, 120, 80);
    ctx.globalCompositeOperation = 'source-over';
    // logs
    ctx.fillStyle = '#3a2220';
    ctx.fillRect(x - 6, y - 1, 12, 2);
    ctx.fillStyle = '#5a3428';
    ctx.fillRect(x - 5, y - 2, 4, 1);
    ctx.fillRect(x + 1, y - 2, 4, 1);
    // flames (palette-cycled tongues)
    const cols = ['#ffefa0', '#ffc850', '#ff8a30', '#d84a28'];
    for (let i = -3; i <= 3; i++) {
      const h = Math.round(4 + 6 * Math.abs(Math.sin(t * (5 + i) + i * 1.7)) * (1 - Math.abs(i) / 4.5));
      for (let k = 0; k < h; k++) {
        const ci = Math.min(3, Math.floor((k / h) * 3 + Math.abs(i) * 0.5));
        ctx.fillStyle = cols[3 - ci];
        ctx.fillRect(x + i + Math.round(Math.sin(t * 9 + k) * (k / 6)), y - 2 - k, 1, 1);
      }
    }
  }

  private lamps(ctx: CanvasRenderingContext2D, cam: number) {
    for (let wx = 75; wx < this.b.worldW; wx += 150) {
      const x = Math.round(wx - cam);
      if (x < -40 || x > W + 40) continue;
      const fl = 0.9 + 0.1 * Math.sin(this.t * 9 + wx);
      const g = ctx.createRadialGradient(x, 118, 1, x, 118, 34);
      g.addColorStop(0, `rgba(255,200,110,${0.5 * fl})`);
      g.addColorStop(1, 'rgba(255,160,60,0)');
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = g;
      ctx.fillRect(x - 34, 84, 68, 70);
      // pool of light on wet cobbles
      ctx.fillStyle = `rgba(255,190,100,${0.12 * fl})`;
      ctx.fillRect(x - 10, 150, 20, 2);
      ctx.fillRect(x - 6, 153, 12, 2);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#100a0e';
      ctx.fillRect(x, 120, 1, 30);
      ctx.fillRect(x - 1, 148, 3, 2);
      ctx.fillRect(x - 2, 114, 5, 6);
      ctx.fillStyle = '#ffd890';
      ctx.fillRect(x - 1, 115, 3, 4);
    }
  }

  private candles(ctx: CanvasRenderingContext2D, cam: number) {
    for (let wx = 75; wx < this.b.worldW; wx += 150) {
      const x = Math.round(wx - cam);
      if (x < -40 || x > W + 40) continue;
      const fl = 0.85 + 0.15 * Math.sin(this.t * 11 + wx) * Math.sin(this.t * 6.1);
      const g = ctx.createRadialGradient(x, 132, 1, x, 132, 30);
      g.addColorStop(0, `rgba(255,200,120,${0.4 * fl})`);
      g.addColorStop(1, 'rgba(255,160,60,0)');
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = g;
      ctx.fillRect(x - 30, 102, 60, 56);
      ctx.globalCompositeOperation = 'source-over';
      // lectern with candle
      ctx.fillStyle = '#2a1a22';
      ctx.fillRect(x - 1, 138, 3, 10);
      ctx.fillRect(x - 4, 147, 9, 1);
      ctx.fillStyle = '#4a3036';
      ctx.fillRect(x - 5, 135, 11, 3);
      ctx.fillStyle = '#e8d8c0';
      ctx.fillRect(x, 131, 1, 4);
      ctx.fillStyle = fl > 0.9 ? '#fff0a0' : '#ffc860';
      ctx.fillRect(x, 129, 1, 2);
    }
  }

  private waterfall(ctx: CanvasRenderingContext2D, pd: PropDef, cam: number) {
    const x0 = Math.round(pd.x - cam * (pd.p ?? 0.2));
    const h = pd.s ?? 50;
    const cols = ['#e8f4f0', '#b8d8d4', '#8ab8b8', '#d0e8e4'];
    for (let y = 0; y < h; y++) {
      for (let dx = 0; dx < 5; dx++) {
        const v = Math.floor(this.t * 14 + y * 0.5 + dx * 2.3) % 4;
        ctx.fillStyle = cols[(v + 4) % 4];
        ctx.fillRect(x0 + dx + Math.round((y / h) * 1.5), pd.y + y, 1, 1);
      }
    }
    // mist at base
    ctx.fillStyle = 'rgba(240,248,244,0.35)';
    for (let i = 0; i < 6; i++) {
      const r = 3 + ((this.t * 3 + i) % 4);
      ctx.fillRect(x0 - r + 2 + Math.round(Math.sin(this.t + i) * 3), pd.y + h - 2 - i, r * 2, 2);
    }
  }

  private searchlight(ctx: CanvasRenderingContext2D, pd: PropDef, cam: number) {
    const x = pd.x - cam * 0.08;
    const a = -Math.PI / 2 + Math.sin(this.t * 0.25 + pd.x) * 0.55;
    const len = 200;
    const w = 0.045;
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(x, pd.y, x + Math.cos(a) * len, pd.y + Math.sin(a) * len);
    g.addColorStop(0, 'rgba(220,230,255,0.22)');
    g.addColorStop(1, 'rgba(220,230,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, pd.y);
    ctx.lineTo(x + Math.cos(a - w) * len, pd.y + Math.sin(a - w) * len);
    ctx.lineTo(x + Math.cos(a + w) * len, pd.y + Math.sin(a + w) * len);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }

  private puff(r: number, dark: boolean): HTMLCanvasElement {
    const key = `puff${r}${dark}`;
    let c = this.sprites.get(key);
    if (c) return c;
    const pb = new PixBuf(r * 2 + 2, r * 2 + 2);
    const col: RGB = dark ? [44, 34, 38] : [232, 226, 222];
    const lit: RGB = dark ? [70, 54, 56] : [250, 246, 240];
    pb.glow(r + 1, r + 1, r * 0.6, r * 0.45, col);
    pb.disc(r + 0.3, r + 0.3, r * 0.45, lit);
    c = pb.toCanvas();
    this.sprites.set(key, c);
    return c;
  }

  private drawWalkers(ctx: CanvasRenderingContext2D, cam: number, ri: number) {
    const L = this.b.ranges[ri];
    const tops = this.b.tops[ri];
    const rd = this.b.def.ranges[ri];
    const big = L.p >= 0.35;
    ctx.fillStyle = css(mix(hex(rd.color), [10, 8, 20], 0.45));
    for (const m of this.walkers) {
      const lx = Math.round(m.x);
      const sx = lx - Math.round(cam * L.p);
      if (sx < -4 || sx > W + 4) continue;
      const feet = (tops[lx] ?? rd.top) + 1;
      const step = Math.floor(this.t * 4 + m.ph) % 2;
      if (big) {
        ctx.fillRect(sx, feet - 6, 1, 1); // head
        ctx.fillRect(sx - (m.v < 0 ? 1 : 0), feet - 5, 2, 3); // body
        ctx.fillRect(sx - (step ? 1 : 0), feet - 2, 1, 2);
        ctx.fillRect(sx + (step ? 1 : 0), feet - 2, 1, 2);
      } else {
        ctx.fillRect(sx, feet - 3, 1, 2);
        ctx.fillRect(sx + (step ? 1 : 0), feet - 1, 1, 1);
      }
    }
  }

  private smokeFor(ctx: CanvasRenderingContext2D, cam: number, p: number) {
    const def = this.b.def;
    const dark = def.id === 'industrial-night' || def.id === 'winter-ruins';
    for (const s of this.smokePuffs) {
      if (Math.abs(s.ph - p) > 1e-6) continue;
      const thin = def.props?.some((q) => q.kind === 'smoke' && q.color === 'thin');
      const a = Math.sin((s.life / s.max) * Math.PI) * (dark ? 0.6 : thin ? 0.25 : 0.45);
      const r = Math.max(2, Math.round(s.s * 1.6));
      ctx.globalAlpha = a;
      ctx.drawImage(this.puff(r, dark), Math.round(s.x - cam * p) - r, Math.round(s.y) - r);
      ctx.globalAlpha = 1;
    }
  }

  private mist(ctx: CanvasRenderingContext2D, m: SceneRuntime['mists'][number], cam: number) {
    const wide = m.canvas.width;
    let off = (this.t * m.def.speed + cam * m.def.p) % wide;
    if (off < 0) off += wide;
    ctx.globalAlpha = m.def.alpha;
    ctx.drawImage(m.canvas, -Math.round(off), m.def.y - m.def.h / 2);
    ctx.drawImage(m.canvas, -Math.round(off) + wide, m.def.y - m.def.h / 2);
    ctx.globalAlpha = 1;
  }
}

export function sceneAccent(b: BuiltScene): RGB {
  return hex(b.def.ui);
}
