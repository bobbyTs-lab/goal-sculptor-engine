import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ModuleOverlayProps } from '../ui/registry';
import type { Game } from '../Game';
import type { Feature, LayerId, Period, RegionId } from './types';
import { getExt } from '../state/save';
import { useKeys } from '../ui/hooks';
import {
  FEATURES, LAYERS, PERIODS, QUESTIONS, REGIONS, VIEWS, cityName, displayName, estimateFor, featureById, filtered, firstPeriodOf, fmtRange,
  isAgri, isCity, isContested, isPath, isPolity, kindLabel, namingLabel, periodById, visibleIn, type Filters,
} from './query';
import { fmtYear, periodForAge, roman } from './periods';
import { citeText } from './bib';
import { clampView, drawFlows, drawLabels, featureCentre, hitTest, renderBase, renderFeatures, unproject, type Box, type Flow, type Hit, type Label, type View } from './render';
import { isNodeUnlocked, kgNode, nodeAgeHint, syncKnowledge } from '../knowledge/state';
import './atlas.css';

interface AtlasSave {
  period: string;
  layers: LayerId[];
  seenQuestions: Record<string, boolean>;
}

const DEFAULT_LAYERS: LayerId[] = ['polities', 'cities', 'routes', 'migrations', 'diffusion', 'agriculture', 'exploration', 'infrastructure', 'environment'];

export function atlasState(game: Game): AtlasSave {
  return getExt<AtlasSave>(game.save, 'atlas', () => ({ period: 'p06', layers: DEFAULT_LAYERS, seenQuestions: {} }));
}

const STATUS_TEXT: Record<string, string> = {
  consensus: 'Consensus',
  strong: 'Strong interpretation',
  disputed: 'Disputed',
  uncertain: 'Uncertain',
  minority: 'Minority view',
  fiction: 'Fiction',
};

/* ------------------------------- map pane ------------------------------- */

interface Shared {
  view: { lon: number; lat: number; span: number };
  setView: (v: { lon: number; lat: number; span: number }) => void;
  layers: Set<LayerId>;
  selected: string | null;
  onSelect: (id: string | null) => void;
  highlight: Set<string> | null;
  reduceMotion: boolean;
}

function MapPane({ period, shared, caption, compact }: { period: Period; shared: Shared; caption?: string; compact?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ w: 480, h: 240, s: 2 });
  const [hover, setHover] = useState<{ id: string; x: number; y: number } | null>(null);
  const layerRef = useRef<{ img: HTMLCanvasElement; hits: Hit[]; labels: Label[]; flows: Flow[]; v: View; sea: Box[] } | null>(null);
  const baseRef = useRef<{ key: string; cv: HTMLCanvasElement; sea: Box[] } | null>(null);
  const drag = useRef<{ x: number; y: number; lon: number; lat: number; moved: boolean } | null>(null);
  const hoverRef = useRef<string | null>(null);
  hoverRef.current = hover?.id || null;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      const s = r.width >= 1700 ? 3 : 2;
      setSize({ w: Math.max(120, Math.floor(r.width / s)), h: Math.max(80, Math.floor(r.height / s)), s });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const view: View = useMemo(
    () => clampView({ lon: shared.view.lon, lat: shared.view.lat, dpp: shared.view.span / size.w, w: size.w, h: size.h }),
    [shared.view, size],
  );

  // rebuild base and feature layers when inputs change
  useEffect(() => {
    const key = `${period.id}|${view.lon.toFixed(3)}|${view.lat.toFixed(3)}|${view.dpp.toFixed(5)}|${view.w}x${view.h}`;
    if (!baseRef.current || baseRef.current.key !== key) {
      const cv = document.createElement('canvas');
      cv.width = view.w;
      cv.height = view.h;
      const sea = renderBase(cv.getContext('2d')!, view, period);
      baseRef.current = { key, cv, sea };
    }
    const img = document.createElement('canvas');
    img.width = view.w;
    img.height = view.h;
    const ctx = img.getContext('2d')!;
    ctx.drawImage(baseRef.current.cv, 0, 0);
    const feats = FEATURES.filter((f) => shared.layers.has(f.layer) && visibleIn(f, period));
    const out = renderFeatures(ctx, view, feats, { period, layers: shared.layers, selected: shared.selected, highlight: shared.highlight, reduceMotion: shared.reduceMotion });
    layerRef.current = { img, ...out, v: view, sea: baseRef.current.sea };
  }, [period, view, shared.layers, shared.selected, shared.highlight, shared.reduceMotion]);

  // draw loop
  useEffect(() => {
    let raf = 0;
    const draw = (time: number) => {
      const cv = canvasRef.current;
      const L = layerRef.current;
      if (cv && L) {
        if (cv.width !== L.v.w || cv.height !== L.v.h) {
          cv.width = L.v.w;
          cv.height = L.v.h;
        }
        const ctx = cv.getContext('2d')!;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(L.img, 0, 0);
        if (!shared.reduceMotion) drawFlows(ctx, L.flows, time / 1000);
        drawLabels(ctx, L.v, L.labels, { selected: shared.selected, hover: hoverRef.current, showPaths: L.v.dpp * L.v.w < 200, avoid: L.sea });
      }
      if (!shared.reduceMotion) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [shared.reduceMotion, shared.selected, hover, size, period, shared.layers, shared.highlight, view]);

  const toInternal = (e: React.PointerEvent | React.WheelEvent) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * view.w, ((e.clientY - r.top) / r.height) * view.h] as [number, number];
  };

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, lon: shared.view.lon, lat: shared.view.lat, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const dr = drag.current;
    if (dr) {
      const dx = (e.clientX - dr.x) / size.s;
      const dy = (e.clientY - dr.y) / size.s;
      if (Math.abs(dx) + Math.abs(dy) > 2) dr.moved = true;
      if (dr.moved) shared.setView({ ...shared.view, lon: dr.lon - dx * view.dpp, lat: dr.lat + dy * view.dpp });
      return;
    }
    const L = layerRef.current;
    if (!L) return;
    const [x, y] = toInternal(e);
    const id = hitTest(L.hits, x, y);
    if ((id || null) !== (hover?.id || null)) setHover(id ? { id, x: e.clientX, y: e.clientY } : null);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const dr = drag.current;
    drag.current = null;
    if (dr && !dr.moved && layerRef.current) {
      const [x, y] = toInternal(e);
      shared.onSelect(hitTest(layerRef.current.hits, x, y));
    }
  };
  const onWheel = (e: React.WheelEvent) => {
    const [x, y] = toInternal(e);
    const [lon, lat] = unproject(view, x, y);
    const k = e.deltaY > 0 ? 1.2 : 1 / 1.2;
    const span = Math.min(360, Math.max(8, shared.view.span * k));
    const dpp = span / view.w;
    shared.setView({ span, lon: lon - (x - view.w / 2) * dpp, lat: lat + (y - view.h / 2) * dpp });
  };
  const onKey = (e: React.KeyboardEvent) => {
    const step = shared.view.span / 8;
    const v = shared.view;
    const map: Record<string, () => void> = {
      ArrowLeft: () => shared.setView({ ...v, lon: v.lon - step }),
      ArrowRight: () => shared.setView({ ...v, lon: v.lon + step }),
      ArrowUp: () => shared.setView({ ...v, lat: v.lat + step / 2 }),
      ArrowDown: () => shared.setView({ ...v, lat: v.lat - step / 2 }),
      '+': () => shared.setView({ ...v, span: Math.max(8, v.span / 1.4) }),
      '=': () => shared.setView({ ...v, span: Math.max(8, v.span / 1.4) }),
      '-': () => shared.setView({ ...v, span: Math.min(360, v.span * 1.4) }),
    };
    if (map[e.key]) {
      e.preventDefault();
      e.stopPropagation();
      map[e.key]();
    }
  };

  const hoverFeature = hover ? featureById(hover.id) : null;
  const count = FEATURES.filter((f) => shared.layers.has(f.layer) && visibleIn(f, period)).length;

  return (
    <div className={`cx-atlas-pane ${compact ? 'cx-atlas-compact' : ''}`}>
      {caption && <div className="cx-atlas-caption">{caption}</div>}
      <div ref={wrapRef} className="cx-atlas-mapwrap">
        <canvas
          ref={canvasRef}
          className="cx-atlas-canvas"
          style={{ width: view.w * size.s, height: view.h * size.s }}
          tabIndex={0}
          role="img"
          aria-label={`Map of ${period.when}, ${period.label}: ${count} features shown. Use the feature list for details. Arrow keys pan, plus and minus zoom.`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={() => setHover(null)}
          onWheel={onWheel}
          onKeyDown={onKey}
        />
        {hoverFeature && hover && (
          <div className="cx-atlas-tip" style={{ left: hover.x - (wrapRef.current?.getBoundingClientRect().left || 0) + 12, top: hover.y - (wrapRef.current?.getBoundingClientRect().top || 0) + 12 }}>
            <b>{displayName(hoverFeature, period)}</b>
            <span>{kindLabel(hoverFeature)} · {hoverFeature.when}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------- overlay ------------------------------- */

export function AtlasOverlay({ game, done, props }: ModuleOverlayProps) {
  // bring knowledge-graph links up to date with play so far
  const [synced] = useState(() => syncKnowledge(game, false));
  useEffect(() => {
    if (synced.length) game.persist();
  }, [synced, game]);
  const st = atlasState(game);
  const initialPeriod = (() => {
    const fa = props?.focusAge as number | undefined;
    if (fa) return periodForAge(fa).id;
    return periodById(st.period) ? st.period : 'p06';
  })();
  const [pid, setPid] = useState(initialPeriod);
  const [cmp, setCmp] = useState<string | null>(null);
  const [flip, setFlip] = useState(false);
  const [layers, setLayers] = useState<Set<LayerId>>(() => new Set(st.layers?.length ? st.layers : DEFAULT_LAYERS));
  const [selected, setSelected] = useState<string | null>((props?.feature as string) || null);
  const [view, setView] = useState(() => {
    const f = props?.feature ? featureById(props.feature as string) : null;
    if (f) {
      const [lon, lat] = featureCentre(f);
      return { lon, lat, span: 90 };
    }
    const named = props?.view ? VIEWS[props.view as string] : null;
    return { ...(named || VIEWS.world) };
  });
  const [tab, setTab] = useState<'features' | 'layers' | 'questions'>('features');
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<RegionId | ''>('');
  const [contestedOnly, setContestedOnly] = useState(false);
  const [question, setQuestion] = useState<string | null>(null);
  const [announce, setAnnounce] = useState('');
  const [wide, setWide] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = !!game.save.settings.reduceMotion;

  const period = periodById(pid)!;
  const periodB = cmp ? periodById(cmp)! : null;
  const shownPeriod = periodB && flip ? periodB : period;
  const q = question ? QUESTIONS.find((x) => x.id === question) || null : null;
  const highlight = useMemo(() => (q ? new Set(q.highlight) : null), [q]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWide(el.getBoundingClientRect().width >= 900));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (props?.question) applyQuestion(props.question as string);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistAndClose = useCallback(() => {
    st.period = pid;
    st.layers = [...layers];
    game.persist();
    done(true);
  }, [pid, layers, st, game, done]);

  const select = (id: string | null) => {
    setSelected(id);
    if (id) {
      const f = featureById(id);
      if (f) setAnnounce(`Selected ${displayName(f, shownPeriod)}, ${kindLabel(f)}, ${f.when}.`);
    }
  };

  const goPeriod = (id: string) => {
    setPid(id);
    const p = periodById(id)!;
    setAnnounce(`${p.when}: ${p.label}.`);
    if (selected) {
      const f = featureById(selected);
      if (f && !visibleIn(f, p)) setSelected(null);
    }
  };
  const step = (d: number) => {
    const i = PERIODS.findIndex((p) => p.id === pid);
    const n = PERIODS[Math.max(0, Math.min(PERIODS.length - 1, i + d))];
    goPeriod(n.id);
  };

  function applyQuestion(id: string) {
    const qq = QUESTIONS.find((x) => x.id === id);
    if (!qq) return;
    setQuestion(id);
    setPid(qq.periods[0]);
    setCmp(qq.periods[1] || null);
    setFlip(false);
    setLayers(new Set(qq.layers));
    if (qq.view && VIEWS[qq.view]) setView({ ...VIEWS[qq.view] });
    setSelected(null);
    setTab('questions');
    st.seenQuestions[id] = true;
    setAnnounce(`Question: ${qq.title}`);
  }

  useKeys(
    {
      Escape: () => {
        if (selected) setSelected(null);
        else persistAndClose();
      },
      '[': () => step(-1),
      ']': () => step(1),
      f: () => periodB && setFlip((x) => !x),
    },
    [selected, pid, periodB, persistAndClose],
  );

  const shared: Shared = { view, setView, layers, selected, onSelect: select, highlight, reduceMotion };
  const filters: Filters = { layers, region, query, contestedOnly };
  const list = useMemo(() => filtered(shownPeriod, filters), [shownPeriod, layers, region, query, contestedOnly]); // eslint-disable-line react-hooks/exhaustive-deps
  const sel = selected ? featureById(selected) : null;

  const toggleLayer = (l: LayerId) => {
    const n = new Set(layers);
    if (n.has(l)) n.delete(l);
    else n.add(l);
    setLayers(n);
  };

  const ages = [...new Set(PERIODS.map((p) => p.age))];

  return (
    <div className={`cx-overlay cx-atlas-overlay ${reduceMotion ? 'cx-calm' : ''}`} role="dialog" aria-modal="true" aria-label="Historical atlas">
      <div ref={rootRef} className="cx-panel cx-atlas-panel" style={{ ['--accent' as string]: '#e8c060' }}>
        <div className="cx-head cx-atlas-head">
          <div className="cx-atlas-titles">
            <div className="cx-kicker">The Unfinished Atlas</div>
            <div className="cx-title">
              {shownPeriod.when} <span className="cx-atlas-plabel">· {shownPeriod.label}</span>
            </div>
          </div>
          <div className="cx-atlas-headtools">
            <label className="cx-atlas-inline">
              <span className="cx-sr">Region view</span>
              <select
                className="cx-atlas-select"
                aria-label="Jump to region"
                value=""
                onChange={(e) => e.target.value && setView({ ...VIEWS[e.target.value] })}
              >
                <option value="">View…</option>
                {Object.entries(VIEWS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
            <button className="cx-btn small" onClick={() => setView({ ...view, span: Math.max(8, view.span / 1.5) })} aria-label="Zoom in">
              +
            </button>
            <button className="cx-btn small" onClick={() => setView({ ...view, span: Math.min(360, view.span * 1.5) })} aria-label="Zoom out">
              −
            </button>
            <button className="cx-btn small cx-close" onClick={persistAndClose} aria-label="Close atlas">
              Close <span className="cx-muted">Esc</span>
            </button>
          </div>
        </div>

        <div className="cx-atlas-body">
          <div className="cx-atlas-maps">
            {periodB && wide && !flip ? (
              <div className="cx-atlas-split">
                <MapPane period={period} shared={shared} caption={`A · ${period.when}`} compact />
                <MapPane period={periodB} shared={shared} caption={`B · ${periodB.when}`} compact />
              </div>
            ) : (
              <MapPane period={shownPeriod} shared={shared} caption={periodB ? `${flip ? 'B' : 'A'} · ${shownPeriod.when} (press F to flip)` : undefined} />
            )}
            <div className="cx-atlas-legend" aria-label="Legend">
              <span><i className="cx-atlas-lg-blob" /> soft region</span>
              <span><i className="cx-atlas-lg-halo" /> uncertainty halo</span>
              <span><i className="cx-atlas-lg-hatch" /> hatched = disputed or uncertain</span>
              <span><i className="cx-atlas-lg-dots" /> language</span>
              <span><i className="cx-atlas-lg-lines" /> faith</span>
              <span><b>*</b> later or scholars' name</span>
              <span><b>?</b> low confidence</span>
              <span><i className="cx-atlas-lg-ring" /> wide population range</span>
            </div>
          </div>

          <aside className="cx-atlas-side" aria-label="Atlas features and tools">
            {sel ? (
              <Detail game={game} f={sel} period={shownPeriod} onBack={() => setSelected(null)} goPeriod={goPeriod} />
            ) : (
              <>
                <div className="cx-atlas-tabs" role="tablist">
                  {(['features', 'layers', 'questions'] as const).map((t) => (
                    <button key={t} role="tab" aria-selected={tab === t} className={`cx-btn small ${tab === t ? 'primary' : ''}`} onClick={() => setTab(t)}>
                      {t === 'features' ? `Features (${list.length})` : t === 'layers' ? 'Layers' : 'Questions'}
                    </button>
                  ))}
                </div>
                {tab === 'features' && (
                  <FeatureList list={list} period={shownPeriod} query={query} setQuery={setQuery} region={region} setRegion={setRegion} contestedOnly={contestedOnly} setContestedOnly={setContestedOnly} onPick={(id) => {
                    select(id);
                    const f = featureById(id);
                    if (f && view.span < 200) {
                      const [lon, lat] = featureCentre(f);
                      setView({ ...view, lon, lat });
                    }
                  }} highlight={highlight} />
                )}
                {tab === 'layers' && (
                  <div className="cx-atlas-layers">
                    {LAYERS.map((l) => {
                      const n = FEATURES.filter((f) => f.layer === l.id && visibleIn(f, shownPeriod)).length;
                      return (
                        <label key={l.id} className="cx-atlas-layer">
                          <input type="checkbox" checked={layers.has(l.id)} onChange={() => toggleLayer(l.id)} />
                          <span className={`cx-atlas-swatch cx-atlas-sw-${l.id}`} aria-hidden />
                          <span>
                            <b>{l.label}</b> <span className="cx-muted">({n})</span>
                            <br />
                            <small className="cx-muted">{l.hint}</small>
                          </span>
                        </label>
                      );
                    })}
                    <div className="cx-atlas-note">
                      Regions are drawn as soft fields with a halo, never as borders: the evidence rarely gives a line. Every feature carries a date range and at least one source.
                    </div>
                  </div>
                )}
                {tab === 'questions' && (
                  <div className="cx-atlas-questions">
                    {q ? (
                      <div className="cx-atlas-qread" aria-live="polite">
                        <div className="cx-kicker">Question</div>
                        <h3>{q.title}</h3>
                        <p className="cx-muted">{q.prompt}</p>
                        {q.reading.map((r, i) => (
                          <p key={i}>{r}</p>
                        ))}
                        <div className="cx-feedback neutral" style={{ marginLeft: 0 }}>
                          <b className="cx-gold">Caution:</b> {q.caution}
                        </div>
                        <SourceList keys={q.sources} />
                        <NodeLinks game={game} ids={q.nodes || []} />
                        <div className="cx-atlas-row">
                          {q.periods.length > 1 && (
                            <button className="cx-btn small" onClick={() => setFlip((x) => !x)}>
                              Flip A/B
                            </button>
                          )}
                          <button
                            className="cx-btn small"
                            onClick={() => {
                              setQuestion(null);
                              setCmp(null);
                              setLayers(new Set(DEFAULT_LAYERS));
                            }}
                          >
                            Clear question
                          </button>
                        </div>
                      </div>
                    ) : (
                      QUESTIONS.map((qq) => (
                        <button key={qq.id} className="cx-btn cx-option cx-atlas-qbtn" onClick={() => applyQuestion(qq.id)}>
                          <span>
                            <b>{qq.title}</b>
                            <br />
                            <small className="cx-muted">
                              {qq.periods.map((p) => periodById(p)!.when).join(' vs ')}
                              {st.seenQuestions[qq.id] ? ' · explored' : ''}
                            </small>
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </>
            )}
          </aside>
        </div>

        <div className="cx-atlas-time" aria-label="Time">
          <button className="cx-btn small" onClick={() => step(-1)} aria-label="Earlier period" disabled={pid === PERIODS[0].id}>
            ◀
          </button>
          <div className="cx-atlas-ticks">
            {ages.map((a) => (
              <div key={a} className="cx-atlas-age" title={`Age ${roman(a)}`}>
                <div className="cx-atlas-agelabel">{roman(a)}</div>
                <div className="cx-atlas-agebtns">
                  {PERIODS.filter((p) => p.age === a).map((p) => (
                    <button
                      key={p.id}
                      className={`cx-atlas-tick ${p.id === pid ? 'cx-atlas-on' : ''} ${p.id === cmp ? 'cx-atlas-cmptick' : ''}`}
                      onClick={() => goPeriod(p.id)}
                      aria-pressed={p.id === pid}
                      aria-label={`${p.when}: ${p.label}${p.id === cmp ? ' (comparison B)' : ''}`}
                      title={`${p.when}: ${p.label}`}
                    >
                      <span>{p.when.replace(/^c\. /, '')}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button className="cx-btn small" onClick={() => step(1)} aria-label="Later period" disabled={pid === PERIODS[PERIODS.length - 1].id}>
            ▶
          </button>
          <label className="cx-atlas-inline cx-atlas-cmp">
            <span>Compare</span>
            <select
              className="cx-atlas-select"
              value={cmp || ''}
              onChange={(e) => {
                setCmp(e.target.value || null);
                setFlip(false);
              }}
              aria-label="Compare with another period"
            >
              <option value="">off</option>
              {PERIODS.filter((p) => p.id !== pid).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.when}
                </option>
              ))}
            </select>
          </label>
          {periodB && (
            <button className="cx-btn small" onClick={() => setFlip((x) => !x)} aria-pressed={flip}>
              Flip <span className="cx-muted">F</span>
            </button>
          )}
        </div>
        <div className="cx-sr" aria-live="polite">
          {announce}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- list & detail ------------------------------- */

function FeatureList(props: {
  list: Feature[];
  period: Period;
  query: string;
  setQuery: (s: string) => void;
  region: RegionId | '';
  setRegion: (r: RegionId | '') => void;
  contestedOnly: boolean;
  setContestedOnly: (b: boolean) => void;
  onPick: (id: string) => void;
  highlight: Set<string> | null;
}) {
  const groups = LAYERS.map((l) => ({ l, items: props.list.filter((f) => f.layer === l.id) })).filter((g) => g.items.length);
  const listRef = useRef<HTMLDivElement>(null);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const btns = [...(listRef.current?.querySelectorAll<HTMLButtonElement>('button.cx-atlas-item') || [])];
    const i = btns.indexOf(document.activeElement as HTMLButtonElement);
    const n = btns[Math.max(0, Math.min(btns.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))];
    if (n) {
      e.preventDefault();
      n.focus();
    }
  };
  return (
    <div className="cx-atlas-features">
      <input className="cx-input cx-atlas-search" placeholder="Search (name, place, crop…)" value={props.query} onChange={(e) => props.setQuery(e.target.value)} aria-label="Search features" />
      <div className="cx-atlas-row">
        <select className="cx-atlas-select" value={props.region} onChange={(e) => props.setRegion(e.target.value as RegionId | '')} aria-label="Filter by region">
          <option value="">All regions</option>
          {REGIONS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
        <label className="cx-atlas-inline">
          <input type="checkbox" checked={props.contestedOnly} onChange={(e) => props.setContestedOnly(e.target.checked)} /> disputed only
        </label>
      </div>
      <div ref={listRef} className="cx-atlas-list" onKeyDown={onKey}>
        {!groups.length && <p className="cx-muted">Nothing matches in this period. Try another period, region or layer.</p>}
        {groups.map(({ l, items }) => (
          <div key={l.id}>
            <div className="cx-atlas-group">{l.label}</div>
            {items.map((f) => {
              const nm = displayName(f, props.period);
              const later = f.naming !== 'period';
              return (
                <button
                  key={f.id}
                  className={`cx-atlas-item ${props.highlight && !props.highlight.has(f.id) ? 'cx-atlas-dim' : ''}`}
                  onClick={() => props.onPick(f.id)}
                  aria-label={`${later ? (f.naming === 'later' ? 'the place later called ' : 'scholars call it ') : ''}${nm}. ${kindLabel(f)}. ${f.when}.${isContested(f) ? ' Disputed or uncertain.' : ''}`}
                >
                  <span className="cx-atlas-nm">
                    {nm}
                    {later && <span className="cx-atlas-star" title={namingLabel(f)}>*</span>}
                    {isContested(f) && <span className="cx-atlas-flag">{STATUS_TEXT[f.status].toLowerCase()}</span>}
                  </span>
                  <span className="cx-atlas-meta">
                    {kindLabel(f)} · {f.when}
                    {isCity(f) && (() => {
                      const e = estimateFor(f, props.period);
                      return e ? ` · ${fmtRange(e)}` : '';
                    })()}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function SourceList({ keys }: { keys: string[] }) {
  return (
    <div className="cx-atlas-sources">
      <div className="cx-kicker">Sources</div>
      <ul>
        {keys.map((k) => (
          <li key={k}>{citeText(k)}</li>
        ))}
      </ul>
    </div>
  );
}

function NodeLinks({ game, ids }: { game: Game; ids: string[] }) {
  const nodes = ids.map((id) => ({ id, n: kgNode(id) })).filter((x) => x.n);
  if (!nodes.length) return null;
  return (
    <div className="cx-atlas-kg">
      <div className="cx-kicker">In the knowledge graph</div>
      <div className="cx-atlas-chips">
        {nodes.map(({ id, n }) =>
          isNodeUnlocked(game, id) ? (
            <button key={id} className="cx-btn small" onClick={() => game.openOverlay({ kind: 'module', id: 'knowledge', props: { focus: id, from: 'atlas' } })}>
              {n!.title} →
            </button>
          ) : (
            <span key={id} className="cx-atlas-tag" title="Not yet discovered: keep playing to unlock it">
              undiscovered · {nodeAgeHint(id)}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

function Detail({ game, f, period, onBack, goPeriod }: { game: Game; f: Feature; period: Period; onBack: () => void; goPeriod: (id: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, [f.id]);
  const nm = isCity(f) ? cityName(f, period.year) : { name: f.name, note: f.nameNote };
  const periods = PERIODS.filter((p) => visibleIn(f, p));
  const first = firstPeriodOf(f);
  return (
    <div className="cx-atlas-detail" ref={ref} tabIndex={-1} aria-live="polite">
      <button className="cx-btn small" onClick={onBack}>
        ← All features
      </button>
      <div className="cx-kicker" style={{ marginTop: 8 }}>
        {kindLabel(f)}
      </div>
      <h3>{nm.name}</h3>
      <div className="cx-atlas-tags">
        <span className={`cx-atlas-tag ${f.naming === 'period' ? '' : 'cx-atlas-tag-accent'}`}>{f.naming === 'period' ? 'period name' : f.naming === 'later' ? 'later name' : "scholars' label"}</span>
        <span className={`cx-atlas-tag cx-atlas-st-${f.status}`}>{STATUS_TEXT[f.status]}</span>
        <span className="cx-atlas-tag">{f.when}</span>
      </div>
      {f.naming !== 'period' && (
        <p className="cx-atlas-naming">
          {f.naming === 'later' ? 'The region or place later called' : 'A modern label:'} <i>{nm.name}</i>. {nm.note}
        </p>
      )}
      {f.naming === 'period' && nm.note && <p className="cx-atlas-naming">{nm.note}</p>}
      <p>{f.summary}</p>
      {f.dispute && (
        <div className="cx-atlas-dispute">
          <i className="cx-atlas-lg-hatch" aria-hidden /> <b>{f.status === 'disputed' ? 'Disputed:' : 'Uncertain:'}</b> {f.dispute}
        </div>
      )}
      {isCity(f) && (
        <div className="cx-atlas-pop">
          <div className="cx-kicker">Population estimates</div>
          {f.estimates.length ? (
            <table>
              <tbody>
                {f.estimates.map((e) => (
                  <tr key={e.year}>
                    <th>{fmtYear(e.year)}</th>
                    <td>
                      <b>{fmtRange(e)}</b>
                      {e.note && <div className="cx-muted">{e.note}</div>}
                      <div className="cx-atlas-cite">{e.sources.map(citeText).join('; ')}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
          {f.noEstimate && <p className="cx-muted">No estimate given: {f.noEstimate}</p>}
          {f.names && (
            <p className="cx-muted">
              Names over time: {f.names.map((n) => n.name).join(' → ')}
            </p>
          )}
        </div>
      )}
      {isPolity(f) && (
        <p className="cx-muted">
          Drawn as a soft region roughly {Math.round(f.radiusKm * 2).toLocaleString('en-GB')} km across{f.lobes?.length ? ' (with lobes)' : ''}, with a halo of about ±{f.uncertaintyKm.toLocaleString('en-GB')} km where its edge might lie.
          {f.kind === 'language' || f.kind === 'religion' ? ' Cultural regions are patterned rather than filled.' : ''}
        </p>
      )}
      {isPath(f) && (
        <p className="cx-muted">
          {f.kind === 'sea' ? 'By sea' : f.kind === 'river' ? 'By river' : f.kind === 'land' ? 'Overland' : 'By land and sea'} · confidence {f.confidence}. Lines are generalised: they show connections, not exact tracks.
        </p>
      )}
      {isAgri(f) && (
        <p>
          <b>Domesticates:</b> {f.crops.join(', ')}. <span className="cx-muted">Independent centre: {f.independent}.</span>
        </p>
      )}
      <SourceList keys={f.sources} />
      <NodeLinks game={game} ids={f.nodes || []} />
      {periods.length > 1 && (
        <div className="cx-atlas-periods">
          <div className="cx-kicker">Also on the map in</div>
          <div className="cx-atlas-chips">
            {periods.map((p) => (
              <button key={p.id} className={`cx-btn small ${p.id === period.id ? 'primary' : ''}`} onClick={() => goPeriod(p.id)}>
                {p.when}
              </button>
            ))}
          </div>
        </div>
      )}
      {!periods.some((p) => p.id === period.id) && first && <p className="cx-muted">Not shown in this period; first appears {first.when}.</p>}
    </div>
  );
}
