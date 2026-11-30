import { Component, useEffect, useReducer, useRef, useState, type ReactNode } from 'react';
import { Game, OverlayReq } from '../Game';
import { W, H } from '../world/scenes';
import { TW, TH } from '../town/types';
import type { Action } from '../engine/input';
import { QuestionOverlay, SourceOverlay, ChallengeOverlay, DebateOverlay, SeminarOverlay } from './Learning';
import { ReviewOverlay, CodexOverlay, ToolkitOverlay, SettingsOverlay, MenuOverlay, AboutOverlay, ArchiveHub, LessonCard } from './Library';
import { VivaOverlay, DiplomaOverlay } from './Viva';
import { CasebookOverlay } from './Casebook';
import { AskOverlay } from './Ask';
import { CompsOverlay } from './Comps';
import { MistakesOverlay } from './Mistakes';
import { AgeSummary } from './Summary';
import { getOverlay } from './registry';
import { connectLearning, record } from '../learning';
import { SKILL_DISCIPLINE } from '../learning/catalogue';
import { onLabEvent } from '../labs';
import '../modules';
import { connectCloudSave } from '../state/cloud';
import { prepareDownloads } from './download';
import { isStandalone } from './env';
import './chronicle.css';

export default function ChronicleApp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<Game | null>(null);
  const [overlay, setOverlay] = useState<OverlayReq | null>(null);
  const [, force] = useReducer((x: number) => x + 1, 0);
  const [scale, setScale] = useState(3);
  const [touch] = useState(() => typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches);
  const [portrait, setPortrait] = useState(false);
  const [spoken, setSpoken] = useState('');
  const [sceneUrl, setSceneUrl] = useState('');

  useEffect(() => {
    const g = new Game(canvasRef.current!);
    gameRef.current = g;
    g.onOverlay = (r) => {
      // Carry the live scene into the overlay's header banner.
      if (r) {
        try {
          // In the Archive and the reconstructions the live picture is the town canvas.
          const live = g.mode === 'town' && g.director.town ? g.director.town.canvas : g.canvas;
          setSceneUrl(live.toDataURL());
        } catch {
          setSceneUrl('');
        }
      }
      setOverlay(r);
    };
    g.onChange = () => force();
    g.onSpeak = (t) => setSpoken(t);
    g.start();
    connectLearning(g);
    // Lab judgements count as application-level evidence in the learning engine.
    const offLabs = onLabEvent((e) => {
      if (e.type !== 'judgement') return;
      const discipline = e.lab === 'dig' ? 'archaeological-reasoning' : e.lab === 'data' ? 'quantitative-reasoning' : SKILL_DISCIPLINE[e.skill];
      try {
        record(g, { discipline, level: 'application', ok: e.ok, context: `lab:${e.lab}:${e.id}`, task: 'construct', item: `${e.id}:${e.step}`, source: 'labs', label: `Lab · ${e.id}` });
      } catch {
        /* unknown discipline: ignore */
      }
    });
    void connectCloudSave(g);
    void prepareDownloads();
    const prevTitle = document.title;
    if (!isStandalone()) document.title = 'CHRONICLE — A History of the World';
    return () => {
      offLabs();
      g.destroy();
      document.title = prevTitle;
    };
  }, []);

  useEffect(() => {
    const fit = () => {
      const s = Math.min(window.innerWidth / W, window.innerHeight / H);
      setScale(s >= 2 && Math.floor(s) / s >= 0.88 ? Math.floor(s) : s);
      setPortrait(window.innerHeight > window.innerWidth);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const game = gameRef.current;
  const close = (completed: boolean) => game?.closeOverlay({ completed });
  const switchTo = (r: OverlayReq) => setOverlay(r);
  const settings = game?.save.settings;

  const hold = (a: Action) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      game?.input.press(a);
    },
    onPointerUp: () => game?.input.release(a),
    onPointerLeave: () => game?.input.release(a),
    onPointerCancel: () => game?.input.release(a),
  });

  return (
    <div
      className={`cx-root ${settings?.readableFont ? 'cx-readable' : ''} ${settings?.reduceMotion ? 'cx-calm' : ''}`}
      style={{ ...(sceneUrl ? { ['--scene' as string]: `url(${sceneUrl})` } : {}), ['--cx-text-scale' as string]: String(settings?.textScale ?? 1) } as React.CSSProperties}
    >
      <div className="cx-sr" aria-live="polite">
        {spoken}
      </div>
      <canvas
        ref={canvasRef}
        className="cx-canvas"
        style={{ width: W * scale, height: H * scale, display: game?.mode === 'town' ? 'none' : 'block' }}
        aria-label="CHRONICLE game screen"
      />
      {game?.mode === 'town' && <TownHost game={game} hud={!overlay} />}
      {settings?.scanlines && <div className="cx-scanlines" style={{ width: W * scale, height: H * scale }} />}
      {touch && portrait && !overlay && <div className="cx-rotate">Turn your phone sideways for a bigger view</div>}
      {touch && !overlay && (
        <div className="cx-touch">
          <div>
            <button {...hold('left')} aria-label="Walk left">◀</button>
            {game?.mode === 'town' && (
              <span className="cx-touch-vert">
                <button {...hold('up')} aria-label="Walk up">▲</button>
                <button {...hold('down')} aria-label="Walk down">▼</button>
              </span>
            )}
            <button {...hold('right')} aria-label="Walk right">▶</button>
          </div>
          <div>
            <button {...hold('menu')} aria-label="Menu">≡</button>
            <button {...hold('confirm')} aria-label="Act">A</button>
          </div>
        </div>
      )}
      {game && overlay && (
        <OverlayBoundary key={overlayKey(overlay)} onClose={() => close(false)}>
          <OverlayView game={game} req={overlay} close={close} switchTo={switchTo} />
        </OverlayBoundary>
      )}
    </div>
  );
}

function OverlayView({ game, req, close, switchTo }: { game: Game; req: OverlayReq; close: (c: boolean) => void; switchTo: (r: OverlayReq) => void }) {
  switch (req.kind) {
    case 'question':
      return <QuestionOverlay game={game} age={req.age} station={req.station} done={close} />;
    case 'source':
      return <SourceOverlay game={game} age={req.age} station={req.station} done={close} />;
    case 'challenge':
      return <ChallengeOverlay game={game} age={req.age} station={req.station} done={close} />;
    case 'debate':
      return <DebateOverlay game={game} age={req.age} station={req.station} done={close} />;
    case 'module': {
      const M = getOverlay(req.id);
      return M ? <M game={game} done={close} props={req.props} /> : null;
    }
    case 'lesson':
      return <LessonCard age={req.age} done={close} />;
    case 'summary':
      return <AgeSummary game={game} age={req.age} first={req.first} done={close} />;
    case 'seminar':
      return <SeminarOverlay game={game} age={req.age} station={req.station} done={close} />;
    case 'review':
      return <ReviewOverlay game={game} mode={req.mode} age={req.age} done={close} />;
    case 'codex':
      return <CodexOverlay game={game} done={close} />;
    case 'readings':
      return <CodexOverlay game={game} done={close} initialTab="readings" />;
    case 'toolkit':
      return <ToolkitOverlay game={game} done={close} />;
    case 'settings':
      return <SettingsOverlay game={game} done={close} />;
    case 'about':
      return <AboutOverlay done={close} />;
    case 'viva':
      return <VivaOverlay game={game} done={close} onPass={() => switchTo({ kind: 'diploma' })} />;
    case 'diploma':
      return <DiplomaOverlay game={game} done={close} />;
    case 'casebook':
      return <CasebookOverlay game={game} done={close} />;
    case 'comps':
      return <CompsOverlay game={game} done={close} />;
    case 'mistakes':
      return <MistakesOverlay game={game} done={close} />;
    case 'archive':
      return <ArchiveHub game={game} done={close} open={(k) => switchTo(k === 'review' ? { kind: 'review', mode: 'archive' } : ({ kind: k } as OverlayReq))} />;
    case 'ask':
      return <AskOverlay context={req.context} done={close} />;
    case 'menu':
      return (
        <MenuOverlay
          game={game}
          done={close}
          open={(k) =>
            switchTo(k === 'review' ? { kind: 'review', mode: 'archive' } : k === 'ask' ? { kind: 'ask', context: game.askContext() } : ({ kind: k } as OverlayReq))
          }
        />
      );
  }
}

/** Dev-only override of the town's final colour grade (`?grade=`); otherwise the director picks one per map. */
const GRADE = (import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('grade')) || '';

/** Mounts the reconstruction canvas (TW×TH), scaled to fit like the classic canvas. */
function TownHost({ game, hud }: { game: Game; hud: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  // The HUD hides during establishing sequences (their skip hint sits top-right)
  // and follows the place (the Journal button only inside an investigation).
  const [view, setView] = useState({ cine: false, inQuest: false, goal: '' as string, toasts: [] as { text: string; color: string }[] });
  useEffect(() => {
    const id = window.setInterval(() => {
      const cine = !!game.director.town?.cinematicPlaying;
      const inQuest = game.director.place?.kind === 'investigation';
      const goal = game.director.objective() || '';
      // the classic canvas (where toasts are drawn) is hidden in towns, so show them here
      const toasts = game.toasts.filter((t) => t.t < 3.4).map((t) => ({ text: t.text, color: t.color }));
      const key = (x: { text: string }[]) => x.map((t) => t.text).join('\u0001');
      setView((v) =>
        v.cine === cine && v.inQuest === inQuest && v.goal === goal && key(v.toasts) === key(toasts) ? v : { cine, inQuest, goal, toasts },
      );
    }, 200);
    return () => window.clearInterval(id);
  }, [game]);
  const town = game.director.town;
  // The town renders at TW×TH. A display canvas shows it "sharp bilinear":
  // upscaled by a whole number with hard pixels, then smoothly fitted to the
  // screen, so every pixel looks the same size at any window size.
  const display = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !town) return;
    const d = document.createElement('canvas');
    d.className = 'cx-canvas cx-town-display';
    d.setAttribute('role', 'img');
    d.setAttribute('aria-label', 'CHRONICLE reconstruction');
    display.current = d;
    el.replaceChildren(d);
    const dctx = d.getContext('2d');
    game.director.present = (src) => {
      if (!dctx) return;
      const k = Math.max(1, Math.ceil(scaleRef.current - 0.001));
      if (d.width !== TW * k || d.height !== TH * k) {
        d.width = TW * k;
        d.height = TH * k;
      }
      dctx.imageSmoothingEnabled = false;
      // a final grade: deeper shadows and a little more colour than the lifted, hazy render
      dctx.filter = GRADE || game.director.grade;
      dctx.drawImage(src, 0, 0, d.width, d.height);
      dctx.filter = 'none';
    };
    return () => {
      if (game.director.present) game.director.present = null;
    };
  }, [town, game]);
  const scaleRef = useRef(1);
  useEffect(() => {
    const fit = () => {
      const s = Math.min(window.innerWidth / TW, window.innerHeight / TH);
      const whole = Math.floor(s);
      // Whole-number scaling keeps every pixel the same size; use it unless it
      // would leave more than about an eighth of the screen empty (1280x720
      // would otherwise show the town at 960x540 inside a wide black frame).
      setScale(s >= 2 && whole / s >= 0.88 ? whole : s);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  useEffect(() => {
    scaleRef.current = scale;
    const d = display.current;
    if (d) {
      d.style.width = `${TW * scale}px`;
      d.style.height = `${TH * scale}px`;
      // whole-number scales stay crisp; fractional ones are fitted smoothly from the upscale
      d.style.imageRendering = Number.isInteger(scale) ? 'pixelated' : 'auto';
    }
  }, [town, scale]);
  return (
    <>
      <div ref={ref} className="cx-town-host" />
      {hud && !view.cine && view.toasts.length > 0 && (
        <div className="cx-town-toasts" aria-hidden="true">
          {view.toasts.map((t, i) => (
            <div key={`${i}:${t.text}`} className="cx-town-toast" style={{ borderColor: t.color, color: t.color }}>
              {t.text}
            </div>
          ))}
        </div>
      )}
      {hud && !view.cine && view.goal && (
        <div className="cx-town-goal" role="status">
          {view.goal}
        </div>
      )}
      {hud && !view.cine && (
        <div className="cx-town-hud">
          {view.inQuest && (
            <button className="cx-btn small" onClick={() => game.director.openJournal()} aria-label="Open the case journal (J)">
              Journal <span aria-hidden="true">J</span>
            </button>
          )}
          <button className="cx-btn small" onClick={() => game.openOverlay({ kind: 'menu' })} aria-label="Open the menu (Escape)">
            Menu <span aria-hidden="true">Esc</span>
          </button>
        </div>
      )}
    </>
  );
}

function overlayKey(r: OverlayReq): string {
  return r.kind === 'module' ? `module:${r.id}` : r.kind;
}

/**
 * If a page of the game throws while rendering, show a calm notice with a way
 * out instead of freezing the whole game. Progress is saved as it happens, so
 * closing the page loses nothing.
 */
class OverlayBoundary extends Component<{ onClose: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err: unknown) {
    console.error('CHRONICLE overlay failed:', err);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="cx-overlay" role="alertdialog" aria-modal="true" aria-label="This page could not be shown">
        <div className="cx-panel">
          <div className="cx-body cx-prose">
            <p>
              <b>This page could not be shown.</b> Something went wrong on our side, not yours. Your progress is saved.
            </p>
          </div>
          <div className="cx-foot">
            <button className="cx-btn primary" autoFocus onClick={this.props.onClose}>
              Close and carry on
            </button>
          </div>
        </div>
      </div>
    );
  }
}
