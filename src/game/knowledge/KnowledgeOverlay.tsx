import { useEffect, useMemo, useRef, useState } from 'react';
import type { ModuleOverlayProps } from '../ui/registry';
import type { Game } from '../Game';
import type { EdgeType, KEdge, KNode, NodeType } from './types';
import { EDGES, EDGE_TYPES, NODES, NODE_BY_ID, NODE_TYPES, edgesOf, other } from './graph';
import { hiddenCount, knowledgeOf, syncKnowledge } from './state';
import { layout, COL_W, type Pos } from './layout';
import { citeText } from '../atlas/bib';
import { featuresForNode, firstPeriodOf } from '../atlas/query';
import { drawText, measure } from '../engine/font';
import { useKeys } from '../ui/hooks';
import './knowledge.css';

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export const TYPE_COL: Record<NodeType, string> = {
  person: '#f0c890',
  event: '#f07a5a',
  institution: '#c8a0f0',
  technology: '#8ad0e0',
  idea: '#f8e070',
  economy: '#e8b040',
  religion: '#f0a0c0',
  region: '#8ae0a0',
  movement: '#a0c0ff',
  culture: '#d8b890',
  debate: '#ff8a8a',
  source: '#f4e8c8',
};

const EDGE_COL: Record<EdgeType, string> = {
  causal: '#f08a3a',
  chronological: '#8a84b8',
  thematic: '#c8b878',
  geographical: '#6ab08a',
  intellectual: '#7aa0f0',
};

/* 7×7 icons: '#' fill, 'o' outline. Shape, not only colour, tells the type. */
const ICONS: Record<NodeType, string[]> = {
  person: ['..ooo..', '.o###o.', '.o###o.', '..ooo..', '.o###o.', 'o#####o', 'o#####o'],
  event: ['...o...', '..o#o..', '.o###o.', 'o#####o', '.o###o.', '..o#o..', '...o...'],
  institution: ['...o...', '..o#o..', 'ooooooo', 'o#o#o#o', 'o#o#o#o', 'o#o#o#o', 'ooooooo'],
  technology: ['.o.o.o.', 'o#####o', '.##o##.', 'o#o.o#o', '.##o##.', 'o#####o', '.o.o.o.'],
  idea: ['..ooo..', '.o###o.', 'o#####o', 'o#####o', '.o###o.', '..o#o..', '..ooo..'],
  economy: ['..ooo..', '.o###o.', 'o##o##o', 'o#o#o#o', 'o##o##o', '.o###o.', '..ooo..'],
  religion: ['...o...', '..o#o..', '..o#o..', '.o###o.', 'o##o##o', 'o#####o', '.ooooo.'],
  region: ['..ooo..', '.o###o.', 'o##o##o', 'o#####o', '.o###o.', '..o#o..', '...o...'],
  movement: ['...o...', '...oo..', 'ooo##o.', 'o#####o', 'ooo##o.', '...oo..', '...o...'],
  culture: ['.ooooo.', '..o#o..', '.o###o.', 'o#####o', 'o#####o', '.o###o.', '..ooo..'],
  debate: ['##...##', '###.###', '.##.##.', '...#...', '.##.##.', '###.###', '##...##'],
  source: ['ooooooo', 'o#####o', '.o###o.', '.o#o#o.', '.o###o.', 'o#####o', 'ooooooo'],
};

function drawIcon(ctx: CanvasRenderingContext2D, t: NodeType, x: number, y: number, col: string, ghost = false) {
  const rows = ICONS[t];
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 7; c++) {
      const ch = rows[r][c];
      if (ch === '.') continue;
      ctx.fillStyle = ghost ? (ch === '#' ? '#3a3660' : '#5a5688') : ch === '#' ? col : '#0a0814';
      ctx.fillRect(x - 3 + c, y - 3 + r, 1, 1);
    }
}

function line(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, pat: (k: number) => boolean) {
  x0 = Math.round(x0);
  y0 = Math.round(y0);
  x1 = Math.round(x1);
  y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  if (dx > 3000 || -dy > 3000) return;
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  let k = 0;
  for (;;) {
    if (pat(k++)) ctx.fillRect(x0, y0, 1, 1);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) {
      err += dy;
      x0 += sx;
    }
    if (e2 <= dx) {
      err += dx;
      y0 += sy;
    }
  }
}

const PAT: Record<EdgeType, (k: number) => boolean> = {
  causal: () => true,
  chronological: (k) => k % 3 === 0,
  thematic: (k) => k % 2 === 0,
  geographical: (k) => k % 6 < 4,
  intellectual: (k) => k % 5 !== 2 && k % 5 !== 3,
};

export function KnowledgeOverlay({ game, done, props }: ModuleOverlayProps) {
  // sync before the first render so a focus target unlocked by play is shown at once
  const [synced] = useState(() => syncKnowledge(game, false));
  const tick = synced.length;
  useEffect(() => {
    if (synced.length) game.persist();
  }, [synced, game]);
  const k = knowledgeOf(game.save);
  const reveal = !!props?.reveal;
  const unlocked = useMemo(() => {
    const u: Record<string, number> = { ...k.unlocked };
    if (reveal) for (const n of NODES) u[n.id] ||= 1;
    return u;
  }, [k.unlocked, reveal, tick]); // eslint-disable-line react-hooks/exhaustive-deps

  const [types, setTypes] = useState<Set<NodeType>>(() => new Set(NODE_TYPES.map((t) => t.id)));
  const [etypes, setEtypes] = useState<Set<EdgeType>>(() => new Set(EDGE_TYPES.map((t) => t.id)));
  const [query, setQuery] = useState('');
  const focusId = props?.focus as string | undefined;
  const [selected, setSelected] = useState<string | null>(focusId && unlocked[focusId] ? focusId : null);
  const [focusMode, setFocusMode] = useState<0 | 1 | 2>(focusId ? 1 : 0);
  const [tab, setTab] = useState<'detail' | 'list' | 'filters'>(focusId ? 'detail' : 'list');
  const [hover, setHover] = useState<string | null>(null);
  const [announce, setAnnounce] = useState('');
  const reduceMotion = !!game.save.settings.reduceMotion;

  const visibleNodes = useMemo(() => {
    let ns = NODES.filter((n) => unlocked[n.id] && types.has(n.type));
    if (focusMode && selected) {
      const keep = new Set([selected]);
      let frontier = [selected];
      for (let d = 0; d < focusMode; d++) {
        const next: string[] = [];
        for (const id of frontier)
          for (const e of edgesOf(id)) {
            const o = other(e, id);
            if (!keep.has(o) && etypes.has(e.type)) {
              keep.add(o);
              next.push(o);
            }
          }
        frontier = next;
      }
      ns = ns.filter((n) => keep.has(n.id));
    }
    return ns;
  }, [unlocked, types, focusMode, selected, etypes]);
  const visSet = useMemo(() => new Set(visibleNodes.map((n) => n.id)), [visibleNodes]);
  const visibleEdges = useMemo(() => EDGES.filter((e) => etypes.has(e.type) && visSet.has(e.a) && visSet.has(e.b)), [etypes, visSet]);

  const posRef = useRef<Map<string, Pos>>(new Map());
  const positions = useMemo(() => {
    const small = visibleNodes.length < 40;
    const p = layout(visibleNodes, visibleEdges, small ? undefined : posRef.current, posRef.current.size && !small ? 140 : 300, small ? { anchor: 0.006, gravity: 0.0008 } : {});
    if (!small) posRef.current = new Map([...posRef.current, ...p]);
    return p;
  }, [visibleNodes, visibleEdges]);

  /* view & canvas */
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ w: 400, h: 260, s: 2 });
  const [view, setView] = useState({ x: 0, y: 0, z: 0.5 });
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      const s = r.width >= 1700 ? 3 : 2;
      setSize({ w: Math.max(100, Math.floor(r.width / s)), h: Math.max(80, Math.floor(r.height / s)), s });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // fit the view to the visible graph when the set changes
  const fitKey = `${visibleNodes.length}|${focusMode}|${selected && focusMode ? selected : ''}`;
  useEffect(() => {
    if (!visibleNodes.length) return;
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    for (const n of visibleNodes) {
      const p = positions.get(n.id)!;
      x0 = Math.min(x0, p.x);
      x1 = Math.max(x1, p.x);
      y0 = Math.min(y0, p.y);
      y1 = Math.max(y1, p.y);
    }
    const z = Math.min(2.2, Math.max(0.18, Math.min((size.w - 40) / Math.max(60, x1 - x0), (size.h - 40) / Math.max(60, y1 - y0))));
    setView({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, z });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitKey, size.w, size.h]);

  const toScreen = (p: { x: number; y: number }) => [size.w / 2 + (p.x - view.x) * view.z, size.h / 2 + (p.y - view.y) * view.z] as [number, number];

  // ghost (undiscovered) neighbours of the selected node, shown as silhouettes
  const ghosts = useMemo(() => {
    if (!selected || !positions.has(selected)) return [] as { id: string; x: number; y: number; type: NodeType }[];
    const p = positions.get(selected)!;
    const hidden = edgesOf(selected).filter((e) => !unlocked[other(e, selected)]);
    return hidden.slice(0, 8).map((e, i) => {
      const ang = (i / Math.max(1, hidden.length)) * Math.PI * 2 + 0.4;
      return { id: other(e, selected), x: p.x + Math.cos(ang) * 46, y: p.y + Math.sin(ang) * 46, type: NODE_BY_ID.get(other(e, selected))!.type };
    });
  }, [selected, positions, unlocked]);

  // draw
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    let raf = 0;
    const draw = (time: number) => {
      if (cv.width !== size.w || cv.height !== size.h) {
        cv.width = size.w;
        cv.height = size.h;
      }
      const ctx = cv.getContext('2d')!;
      ctx.fillStyle = '#100e26';
      ctx.fillRect(0, 0, size.w, size.h);
      // Age columns: the time axis
      for (let a = 1; a <= 12; a++) {
        const [cx] = toScreen({ x: (a - 6.5) * COL_W, y: 0 });
        const half = (COL_W * view.z) / 2;
        if (a % 2 === 0) {
          ctx.fillStyle = 'rgba(255,255,255,0.025)';
          ctx.fillRect(Math.round(cx - half), 0, Math.round(half * 2), size.h);
        }
        if (!focusMode && cx > -20 && cx < size.w + 20) drawText(ctx, ROMAN[a], Math.round(cx), 3, '#5a5490', { align: 'center' });
      }
      for (let y = 0; y < size.h; y += 6) for (let x = (y / 6) % 2 ? 3 : 0; x < size.w; x += 6) {
        ctx.fillStyle = 'rgba(160,150,220,0.08)';
        ctx.fillRect(x, y, 1, 1);
      }
      // edges
      const sel = selected;
      for (const e of visibleEdges) {
        const a = positions.get(e.a)!;
        const b = positions.get(e.b)!;
        const [ax, ay] = toScreen(a);
        const [bx, by] = toScreen(b);
        const touch = sel && (e.a === sel || e.b === sel);
        ctx.globalAlpha = sel ? (touch ? 1 : 0.18) : 0.55;
        ctx.fillStyle = EDGE_COL[e.type];
        const pat = e.type === 'causal' && e.contested ? (k: number) => k % 4 < 2 : PAT[e.type];
        line(ctx, ax, ay, bx, by, pat);
        if (e.type === 'causal') {
          // arrowhead near b
          const ang = Math.atan2(by - ay, bx - ax);
          const tx = bx - Math.cos(ang) * 6;
          const ty = by - Math.sin(ang) * 6;
          for (let s = 1; s <= 3; s++)
            for (const sd of [-1, 1]) {
              const a2 = ang + Math.PI - sd * 0.6;
              ctx.fillRect(Math.round(tx + Math.cos(a2) * s), Math.round(ty + Math.sin(a2) * s), 1, 1);
            }
          if (e.contested && touch) drawText(ctx, '?', Math.round((ax + bx) / 2), Math.round((ay + by) / 2) - 5, '#f08a3a', { shadow: '#0a0814' });
        }
        ctx.globalAlpha = 1;
      }
      // ghosts
      if (sel && positions.has(sel)) {
        const [sx, sy] = toScreen(positions.get(sel)!);
        for (const g of ghosts) {
          const [gx, gy] = toScreen(g);
          ctx.fillStyle = '#3a3660';
          line(ctx, sx, sy, gx, gy, (k) => k % 3 === 0);
          drawIcon(ctx, g.type, Math.round(gx), Math.round(gy), '#3a3660', true);
          drawText(ctx, '?', Math.round(gx) + 4, Math.round(gy) - 9, '#7a76a8');
        }
      }
      // nodes
      const neigh = new Set<string>();
      if (sel) for (const e of visibleEdges) if (e.a === sel || e.b === sel) neigh.add(other(e, sel));
      const labels: { id: string; x: number; y: number; text: string; prio: number; col: string }[] = [];
      for (const n of visibleNodes) {
        const [x, y] = toScreen(positions.get(n.id)!);
        if (x < -10 || y < -10 || x > size.w + 10 || y > size.h + 10) continue;
        const dim = sel && n.id !== sel && !neigh.has(n.id);
        ctx.globalAlpha = dim ? 0.35 : 1;
        drawIcon(ctx, n.type, Math.round(x), Math.round(y), TYPE_COL[n.type]);
        ctx.globalAlpha = 1;
        if (n.id === sel || n.id === hover) {
          const blink = reduceMotion || n.id !== sel || Math.floor(time / 400) % 2 === 0;
          if (blink) {
            ctx.fillStyle = '#ffffff';
            for (let a = 0; a < 20; a++) ctx.fillRect(Math.round(x + Math.cos((a / 20) * 6.283) * 6), Math.round(y + Math.sin((a / 20) * 6.283) * 6), 1, 1);
          }
        }
        if (!k.seen[n.id] && !reveal && unlocked[n.id] > 1) {
          ctx.fillStyle = '#ffe890';
          ctx.fillRect(Math.round(x) + 4, Math.round(y) - 5, 1, 1);
          ctx.fillRect(Math.round(x) + 5, Math.round(y) - 6, 1, 1);
        }
        const hid = reveal ? 0 : hiddenCount(unlocked, n.id);
        if (hid && (n.id === sel || n.id === hover || view.z >= 1)) drawText(ctx, `+${hid}`, Math.round(x) + 5, Math.round(y) - 3, '#9a94d8');
        const deg = edgesOf(n.id).length;
        const show = n.id === sel || n.id === hover || neigh.has(n.id) || view.z >= 1.2 || (view.z >= 0.4 && deg >= 6) || deg >= 9;
        if (show) labels.push({ id: n.id, x, y, text: n.title, prio: (n.id === sel ? 100 : n.id === hover ? 90 : neigh.has(n.id) ? 50 : 0) + deg, col: TYPE_COL[n.type] });
      }
      // labels with collision avoidance
      labels.sort((a, b) => b.prio - a.prio);
      const placed: [number, number, number, number][] = [];
      for (const l of labels) {
        const t = l.text.length > 30 ? l.text.slice(0, 28) + '…' : l.text;
        const w = measure(t) + 2;
        const x = Math.max(1, Math.min(size.w - w - 1, Math.round(l.x - w / 2)));
        const y = Math.round(l.y + 5);
        if (y + 10 > size.h) continue;
        if (placed.some(([a, b, c, d]) => x < c && x + w > a && y < d && y + 10 > b)) continue;
        placed.push([x, y, x + w, y + 10]);
        if (l.id === sel || l.id === hover) {
          ctx.fillStyle = 'rgba(16,14,38,0.9)';
          ctx.fillRect(x - 1, y + 1, w + 2, 10);
        }
        drawText(ctx, t, x + 1, y, l.id === sel ? '#ffffff' : l.col, { shadow: '#0a0814' });
      }
      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, view, visibleNodes, visibleEdges, positions, selected, hover, ghosts, reduceMotion, unlocked, focusMode]);

  const nodeAt = (cx: number, cy: number): string | null => {
    let best: string | null = null;
    let bd = 7;
    for (const n of visibleNodes) {
      const [x, y] = toScreen(positions.get(n.id)!);
      const d = Math.hypot(x - cx, y - cy);
      if (d < bd) {
        bd = d;
        best = n.id;
      }
    }
    return best;
  };
  const toInternal = (e: React.PointerEvent | React.WheelEvent) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * size.w, ((e.clientY - r.top) / r.height) * size.h] as [number, number];
  };
  const drag = useRef<{ x: number; y: number; vx: number; vy: number; moved: boolean } | null>(null);

  const choose = (id: string | null) => {
    setSelected(id);
    if (id) {
      k.seen[id] = true;
      setTab('detail');
      const n = NODE_BY_ID.get(id)!;
      setAnnounce(`${n.title}: ${n.type}, Age ${ROMAN[n.age]}. ${edgesOf(id).filter((e) => unlocked[other(e, id)]).length} known connections.`);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = 40 / view.z;
    if (e.key === '+' || e.key === '=') setView({ ...view, z: Math.min(4, view.z * 1.3) });
    else if (e.key === '-') setView({ ...view, z: Math.max(0.12, view.z / 1.3) });
    else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]!;
      if (selected && positions.has(selected)) {
        // move to the best neighbour in that direction
        const p = positions.get(selected)!;
        let best: string | null = null;
        let bs = -Infinity;
        for (const ed of visibleEdges) {
          if (ed.a !== selected && ed.b !== selected) continue;
          const o = other(ed, selected);
          const q = positions.get(o)!;
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const d = Math.hypot(dx, dy) || 1;
          const s = (dx * dir[0] + dy * dir[1]) / d - d / 2000;
          if (s > 0.3 && s > bs) {
            bs = s;
            best = o;
          }
        }
        if (best) {
          choose(best);
          const q = positions.get(best)!;
          setView({ ...view, x: q.x, y: q.y });
        }
      } else setView({ ...view, x: view.x + dir[0] * step, y: view.y + dir[1] * step });
    } else if (e.key === 'Enter' && hover) choose(hover);
    else return;
    e.preventDefault();
    e.stopPropagation();
  };

  useKeys(
    {
      Escape: () => {
        if (focusMode) setFocusMode(0);
        else if (selected) setSelected(null);
        else close();
      },
    },
    [focusMode, selected],
  );

  const close = () => {
    game.persist();
    if (props?.from === 'atlas') game.openOverlay({ kind: 'module', id: 'atlas' });
    else done(true);
  };

  const total = NODES.length;
  const found = NODES.filter((n) => k.unlocked[n.id]).length;
  const sel = selected ? NODE_BY_ID.get(selected) : null;
  const hoverNode = hover ? NODE_BY_ID.get(hover) : null;

  return (
    <div className="cx-overlay cx-kg-overlay" role="dialog" aria-modal="true" aria-label="Knowledge graph">
      <div className="cx-panel cx-kg-panel" style={{ ['--accent' as string]: '#a0c0ff' }}>
        <div className="cx-head cx-kg-head">
          <div className="cx-kg-titles">
            <div className="cx-kicker">The Archive's index · {reveal ? 'all nodes (preview)' : `${found} of ${total} discovered`}</div>
            <div className="cx-title">Knowledge graph</div>
          </div>
          <div className="cx-kg-tools">
            <input className="cx-input cx-kg-search" placeholder="Search discovered nodes" value={query} onChange={(e) => {
              setQuery(e.target.value);
              setTab('list');
            }} aria-label="Search the knowledge graph" />
            <button className={`cx-btn small ${focusMode ? 'primary' : ''}`} disabled={!selected} onClick={() => setFocusMode((f) => (f === 0 ? 1 : f === 1 ? 2 : 0))} aria-pressed={!!focusMode}>
              Focus{focusMode ? `: ${focusMode} step${focusMode > 1 ? 's' : ''}` : ''}
            </button>
            <button className="cx-btn small cx-close" onClick={close} aria-label="Close knowledge graph">
              {props?.from === 'atlas' ? 'Back to atlas' : 'Close'} <span className="cx-muted">Esc</span>
            </button>
          </div>
        </div>
        <div className="cx-kg-note">
          <b>Links are not all causes.</b> Only <span className="cx-kg-causal">orange arrows</span> claim that one thing helped bring about another; dashed ones are contested. Other links mean before and after, shared themes, shared places or arguments.
        </div>
        <div className="cx-kg-body">
          <div className="cx-kg-graph" ref={wrapRef}>
            <canvas
              ref={canvasRef}
              className="cx-kg-canvas"
              style={{ width: size.w * size.s, height: size.h * size.s }}
              tabIndex={0}
              role="img"
              aria-label={`Graph of ${visibleNodes.length} discovered nodes and ${visibleEdges.length} links, arranged by Age from left to right. Use the list for full details; arrow keys move between connected nodes.`}
              onKeyDown={onKey}
              onPointerDown={(e) => {
                (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
                drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false };
              }}
              onPointerMove={(e) => {
                const d = drag.current;
                if (d) {
                  const dx = (e.clientX - d.x) / size.s;
                  const dy = (e.clientY - d.y) / size.s;
                  if (Math.abs(dx) + Math.abs(dy) > 2) d.moved = true;
                  if (d.moved) setView({ ...view, x: d.vx - dx / view.z, y: d.vy - dy / view.z });
                  return;
                }
                const [x, y] = toInternal(e);
                const id = nodeAt(x, y);
                if (id !== hover) setHover(id);
              }}
              onPointerUp={(e) => {
                const d = drag.current;
                drag.current = null;
                if (d && !d.moved) {
                  const [x, y] = toInternal(e);
                  const id = nodeAt(x, y);
                  if (id) choose(id);
                }
              }}
              onPointerLeave={() => setHover(null)}
              onWheel={(e) => {
                const [x, y] = toInternal(e);
                const wx = view.x + (x - size.w / 2) / view.z;
                const wy = view.y + (y - size.h / 2) / view.z;
                const z = Math.min(4, Math.max(0.12, view.z * (e.deltaY > 0 ? 1 / 1.2 : 1.2)));
                setView({ z, x: wx - (x - size.w / 2) / z, y: wy - (y - size.h / 2) / z });
              }}
            />
            {hoverNode && (
              <div className="cx-kg-tip">
                <b>{hoverNode.title}</b>
                <span>
                  {NODE_TYPES.find((t) => t.id === hoverNode.type)!.label} · Age {ROMAN[hoverNode.age]} · {hoverNode.date}
                </span>
              </div>
            )}
            {!visibleNodes.length && <div className="cx-kg-empty">Nothing to show with these filters. Play the Ages and investigations to discover more of the Archive's index.</div>}
            <div className="cx-kg-legend" aria-hidden>
              {EDGE_TYPES.map((t) => (
                <span key={t.id}>
                  <i style={{ background: EDGE_COL[t.id] }} className={`cx-kg-e-${t.id}`} /> {t.label}
                </span>
              ))}
            </div>
          </div>
          <aside className="cx-kg-side" aria-label="Knowledge graph details">
            <div className="cx-kg-tabs" role="tablist">
              {(['detail', 'list', 'filters'] as const).map((t) => (
                <button key={t} role="tab" aria-selected={tab === t} className={`cx-btn small ${tab === t ? 'primary' : ''}`} onClick={() => setTab(t)}>
                  {t === 'detail' ? 'Node' : t === 'list' ? 'List' : 'Filters'}
                </button>
              ))}
            </div>
            {tab === 'detail' && (sel ? <NodeDetail game={game} n={sel} unlocked={unlocked} onPick={choose} reveal={reveal} /> : <p className="cx-muted">Select a node on the graph or in the list.</p>)}
            {tab === 'list' && <NodeList unlocked={unlocked} types={types} query={query} onPick={choose} selected={selected} />}
            {tab === 'filters' && (
              <div className="cx-kg-filters">
                <div className="cx-kicker">Node types</div>
                {NODE_TYPES.map((t) => (
                  <label key={t.id} className="cx-kg-check">
                    <input
                      type="checkbox"
                      checked={types.has(t.id)}
                      onChange={() => {
                        const n = new Set(types);
                        if (n.has(t.id)) n.delete(t.id);
                        else n.add(t.id);
                        setTypes(n);
                      }}
                    />
                    <span className="cx-kg-dot" style={{ background: TYPE_COL[t.id] }} aria-hidden /> {t.plural}
                  </label>
                ))}
                <div className="cx-kicker" style={{ marginTop: 10 }}>
                  Link types
                </div>
                {EDGE_TYPES.map((t) => (
                  <label key={t.id} className="cx-kg-check">
                    <input
                      type="checkbox"
                      checked={etypes.has(t.id)}
                      onChange={() => {
                        const n = new Set(etypes);
                        if (n.has(t.id)) n.delete(t.id);
                        else n.add(t.id);
                        setEtypes(n);
                      }}
                    />
                    <span className={`cx-kg-line cx-kg-e-${t.id}`} aria-hidden /> {t.label} <small className="cx-muted">— {t.hint}</small>
                  </label>
                ))}
              </div>
            )}
          </aside>
        </div>
        <div className="cx-sr" aria-live="polite">
          {announce}
        </div>
      </div>
    </div>
  );
}

function NodeList({ unlocked, types, query, onPick, selected }: { unlocked: Record<string, number>; types: Set<NodeType>; query: string; onPick: (id: string) => void; selected: string | null }) {
  const q = query
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
  const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const ref = useRef<HTMLDivElement>(null);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const btns = [...(ref.current?.querySelectorAll<HTMLButtonElement>('button.cx-kg-item') || [])];
    const i = btns.indexOf(document.activeElement as HTMLButtonElement);
    const n = btns[Math.max(0, Math.min(btns.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))];
    if (n) {
      e.preventDefault();
      n.focus();
    }
  };
  return (
    <div className="cx-kg-list" ref={ref} onKeyDown={onKey}>
      {Array.from({ length: 12 }, (_, i) => i + 1).map((age) => {
        const all = NODES.filter((n) => n.age === age);
        const known = all.filter((n) => unlocked[n.id] && types.has(n.type) && (!q || fold(n.title + ' ' + n.summary).includes(q)));
        const locked = all.filter((n) => !unlocked[n.id]).length;
        if (!known.length && (q || !locked)) return null;
        return (
          <div key={age}>
            <div className="cx-kg-group">
              Age {ROMAN[age]} {locked > 0 && <span className="cx-muted">· {locked} undiscovered</span>}
            </div>
            {known.map((n) => (
              <button key={n.id} className={`cx-kg-item ${n.id === selected ? 'cx-kg-sel' : ''}`} onClick={() => onPick(n.id)}>
                <span className="cx-kg-dot" style={{ background: TYPE_COL[n.type] }} aria-hidden />
                <span>
                  <span className="cx-kg-nm">{n.title}</span>
                  <span className="cx-kg-itemmeta">
                    {NODE_TYPES.find((t) => t.id === n.type)!.label} · {n.date}
                  </span>
                </span>
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function Strength({ s }: { s: number }) {
  return (
    <span className="cx-kg-strength" aria-label={`strength ${s} of 3`}>
      {'●'.repeat(s)}
      {'○'.repeat(3 - s)}
    </span>
  );
}

function NodeDetail({ game, n, unlocked, onPick, reveal }: { game: Game; n: KNode; unlocked: Record<string, number>; onPick: (id: string) => void; reveal: boolean }) {
  const es = edgesOf(n.id);
  const known = es.filter((e) => unlocked[other(e, n.id)]);
  const hidden = es.filter((e) => !unlocked[other(e, n.id)]);
  const hiddenAges = [...new Set(hidden.map((e) => NODE_BY_ID.get(other(e, n.id))!.age))].sort((a, b) => a - b);
  const feats = featuresForNode(n.id);
  const byType = EDGE_TYPES.map((t) => ({ t, list: known.filter((e) => e.type === t.id) })).filter((g) => g.list.length);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollTo?.({ top: 0 });
  }, [n.id]);
  return (
    <div className="cx-kg-detail" ref={ref}>
      <div className="cx-kicker" style={{ color: TYPE_COL[n.type] }}>
        {NODE_TYPES.find((t) => t.id === n.type)!.label} · Age {ROMAN[n.age]}
      </div>
      <h3>{n.title}</h3>
      <div className="cx-kg-meta">
        {n.date}
        {n.region ? ` · ${n.region}` : ''}
        {n.status && n.status !== 'consensus' ? <span className={`cx-kg-tag cx-kg-st-${n.status}`}>{n.status}</span> : null}
      </div>
      <p>{n.summary}</p>
      {n.detail && n.detail.length > 0 && (
        <ul className="cx-kg-detail-lines">
          {n.detail.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      )}
      {(n.sources.length > 0 || (n.cites && n.cites.length > 0)) && (
        <div className="cx-kg-sources">
          <div className="cx-kicker">Sources</div>
          <ul>
            {n.sources.map((s) => (
              <li key={s}>{citeText(s)}</li>
            ))}
            {(n.cites || []).map((c, i) => (
              <li key={`c${i}`}>
                {c.author}, {c.work} ({c.year})
              </li>
            ))}
          </ul>
        </div>
      )}
      {n.type === 'source' && !n.sources.length && <p className="cx-muted">From the Classic Archive: open the source in its Age to read it with its sourcing questions.</p>}
      {feats.length > 0 && (
        <div className="cx-kg-atlas">
          <div className="cx-kicker">On the atlas</div>
          <div className="cx-kg-chips">
            {feats.slice(0, 8).map((f) => (
              <button
                key={f.id}
                className="cx-btn small"
                onClick={() => game.openOverlay({ kind: 'module', id: 'atlas', props: { feature: f.id, focusAge: firstPeriodOf(f)?.age } })}
              >
                {f.name} ↗
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="cx-kicker" style={{ marginTop: 10 }}>
        Connections ({known.length})
      </div>
      {byType.map(({ t, list }) => (
        <div key={t.id} className="cx-kg-conn-group">
          <div className={`cx-kg-conn-type cx-kg-e-${t.id}`}>{t.label}</div>
          {list.map((e, i) => (
            <Conn key={i} e={e} from={n.id} onPick={onPick} />
          ))}
        </div>
      ))}
      {!reveal && hidden.length > 0 && (
        <div className="cx-kg-hidden">
          <b>
            {hidden.length} hidden connection{hidden.length > 1 ? 's' : ''}
          </b>{' '}
          — they lead to nodes not yet discovered, in Age{hiddenAges.length > 1 ? 's' : ''} {hiddenAges.map((a) => ROMAN[a]).join(', ')}. Keep playing to reveal them.
        </div>
      )}
    </div>
  );
}

function Conn({ e, from, onPick }: { e: KEdge; from: string; onPick: (id: string) => void }) {
  const o = NODE_BY_ID.get(other(e, from))!;
  const dir = e.type === 'causal' ? (e.a === from ? 'helped bring about →' : '← was shaped by') : '';
  return (
    <div className="cx-kg-conn">
      <button className="cx-kg-connbtn" onClick={() => onPick(o.id)}>
        {dir && <span className="cx-kg-dir">{dir} </span>}
        <b>{o.title}</b> <Strength s={e.strength} />
        {e.contested && <span className="cx-kg-tag cx-kg-st-disputed">contested</span>}
      </button>
      <div className="cx-kg-why">{e.why}</div>
      {e.caution && (
        <div className="cx-kg-caution">
          <b>Caution:</b> {e.caution}
        </div>
      )}
      {e.sources && e.sources.length > 0 && <div className="cx-kg-cite">{e.sources.map(citeText).join('; ')}</div>}
    </div>
  );
}
