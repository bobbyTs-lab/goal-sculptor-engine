import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import { useKeys } from '../../ui/hooks';
import { backdropURL, BH, BW, paintBackdrop } from '../backdrop';
import { CAST, displayName } from '../cast';
import { NOTE_BY_ID } from '../notes';
import { chapterResults } from '../performance';
import { portraitURL } from '../portraits';
import { SceneRunner, fmt } from '../runner';
import { SCENE_BY_ID, markSeen, prepareScene } from '../script';
import { freshStory, storyState, storyTier } from '../state';
import type { CastId, Emotion, Line, Scene, SpeakerId, StoryState } from '../types';
import '../story.css';

interface LogEntry {
  who: SpeakerId | 'choice';
  name: string;
  text: string;
}

/** How long after the Skip hotkey an S in the name field still counts as skipping. */
const SKIP_GRACE_MS = 1500;

const isCast = (id: SpeakerId): id is CastId => id !== 'narrator' && id !== 'note' && id !== 'player';

function accentOf(who: SpeakerId): string {
  if (isCast(who)) return CAST[who].accent;
  if (who === 'note') return '#b8864a';
  if (who === 'player') return '#9fd0ff';
  return '#e8c060';
}

/** The typewriter: reveals `text` at `cps` characters a second; instant when `instant`. */
function useTyped(text: string, cps: number, instant: boolean) {
  const [n, setN] = useState(instant ? text.length : 0);
  const timer = useRef(0);
  useEffect(() => {
    if (instant) {
      setN(text.length);
      return;
    }
    setN(0);
    const start = performance.now();
    timer.current = window.setInterval(() => {
      const k = Math.min(text.length, Math.floor(((performance.now() - start) / 1000) * cps));
      setN(k);
      if (k >= text.length) window.clearInterval(timer.current);
    }, 24);
    return () => window.clearInterval(timer.current);
  }, [text, cps, instant]);
  const finish = () => {
    window.clearInterval(timer.current);
    setN(text.length);
  };
  return { shown: text.slice(0, n), complete: n >= text.length, finish };
}

function Rain({ setting, weather }: { setting: Scene['setting']; weather: Scene['weather'] }) {
  if (weather === 'clear') return null;
  const { glass } = paintBackdrop(setting, weather);
  return (
    <>
      {glass.map((r, i) => {
        const arch = setting !== 'cloister' && setting !== 'roof';
        const rx = (r.w / 2 / r.w) * 100;
        const ry = (r.w / 2 / r.h) * 100;
        return (
          <div
            key={i}
            className={`cx-story-rain ${weather === 'rain' ? '' : 'cx-story-light'}`}
            aria-hidden
            style={{
              left: `${(r.x / BW) * 100}%`,
              top: `${(r.y / BH) * 100}%`,
              width: `${(r.w / BW) * 100}%`,
              height: `${(r.h / BH) * 100}%`,
              borderRadius: arch ? `${rx}% ${rx}% 0 0 / ${ry}% ${ry}% 0 0` : undefined,
            }}
          />
        );
      })}
    </>
  );
}

export function StorySceneOverlay({ game, done, props }: ModuleOverlayProps) {
  const id = String(props?.scene ?? 'prologue');
  const replay = !!props?.replay;
  const settings = game.save.settings;
  const calm = !!settings?.reduceMotion;
  const cps = Math.max(10, settings?.textSpeed || 45);

  const prepared = useMemo(() => (replay ? { scene: SCENE_BY_ID[id], deciphered: [] as string[] } : prepareScene(id, game)), [id, replay, game]);
  const scene = prepared.scene;
  // The scene plays on a working copy. It is committed only when the scene ends, so leaving
  // half-way never applies a choice twice, and a replay never rewrites what you chose.
  const state = useMemo<StoryState>(() => JSON.parse(JSON.stringify(scene ? storyState(game) : freshStory())), [scene, game]);
  // Conditions can read how the reader did in the chapter's investigation (performance.ts).
  const runner = useMemo(() => (scene ? new SceneRunner(scene, { state, tier: storyTier(game), results: chapterResults(game) }) : null), [scene, state, game]);

  const [, setTick] = useState(0);
  const rerender = () => setTick((t) => t + 1);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [showLog, setShowLog] = useState(false);
  const [toast, setToast] = useState<string | null>(() =>
    prepared.deciphered.length
      ? `Your eye has sharpened: ${prepared.deciphered.length > 1 ? 'notes' : 'a note'} in Halvorsen's shorthand now legible in the Atlas.`
      : null,
  );
  const [card, setCard] = useState(true);
  const [talkFrame, setTalkFrame] = useState(false);
  const [nameDraft, setNameDraft] = useState(state.name || '');
  const lastLine = useRef<Line | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  /** Keys first pressed inside the name field. A key held down from before (S for Skip, say) must not auto-repeat into it. */
  const pressedInName = useRef(new Set<string>());
  /** When the Skip hotkey was last pressed. A reader still hammering S at the register is skipping, not signing. */
  const lastSkipKey = useRef(-Infinity);
  const boxRef = useRef<HTMLDivElement>(null);

  // keep the portraits standing just above the dialogue box, however tall it grows
  useLayoutEffect(() => {
    const box = boxRef.current;
    const root = rootRef.current;
    if (!box || !root) return;
    const set = () => root.style.setProperty('--st-box-h', `${box.offsetHeight}px`);
    set();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(set);
    ro.observe(box);
    return () => ro.disconnect();
  });
  const finished = useRef(false);

  const name = state.name || 'Reader';
  const line = runner?.line || null;
  const text = line ? fmt(line.text, name, state.flags) : '';
  // nothing types under the title card; the first line starts as the card lifts.
  // The register line shows at once, so its name field is there to type in straight away.
  const typed = useTyped(card ? '' : text, cps, calm || !!line?.input);
  const choices = runner?.choices() || [];

  // record each new line in the backlog, and surface new notes (guarded by lastLine, so it runs once per line)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!runner || !line || lastLine.current === line) return;
    lastLine.current = line;
    setLog((l) => [...l, { who: line.who, name: displayName(line.who, name), text }]);
    const fresh = runner.takeNotes();
    if (fresh.length) {
      const n = NOTE_BY_ID[fresh[fresh.length - 1]];
      setToast(`Margin note added to the Atlas: ${n?.page || ''}`);
    }
  });

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (calm) {
      setCard(false);
      return;
    }
    const t = window.setTimeout(() => setCard(false), 2300);
    return () => window.clearTimeout(t);
  }, [calm]);

  // the speaker's mouth moves while the text types
  useEffect(() => {
    if (calm || typed.complete) {
      setTalkFrame(false);
      return;
    }
    const t = window.setInterval(() => setTalkFrame((f) => !f), 130);
    return () => window.clearInterval(t);
  }, [calm, typed.complete, line]);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    if (!replay && scene) {
      const real = storyState(game);
      real.flags = state.flags;
      real.rel = state.rel;
      real.counters = state.counters;
      real.notes = { ...real.notes, ...state.notes };
      real.name = state.name;
      markSeen(game, scene.id);
      game.persist?.();
    }
    done(true);
  }, [done, game, replay, scene, state]);

  useEffect(() => {
    if (runner?.done) finish();
  });

  const advance = useCallback(() => {
    if (!runner || runner.done || showLog) return;
    if (card) {
      setCard(false);
      return;
    }
    if (!typed.complete) {
      typed.finish();
      return;
    }
    if (line?.input || runner.waiting()) return;
    runner.advance();
    rerender();
  }, [runner, showLog, card, typed, line]);

  const choose = (k: number) => {
    if (!runner || !typed.complete) return;
    const c = runner.choices()[k];
    if (!c) return;
    setLog((l) => [...l, { who: 'choice', name: name, text: c.text }]);
    runner.choose(k);
    rerender();
  };

  const submitName = () => {
    const clean = nameDraft
      .replace(/[^\p{L}\p{M}' .-]/gu, '')
      .trim()
      .slice(0, 24);
    state.name = clean || 'Reader';
    runner?.advance();
    rerender();
  };

  /** Fast-forward to the next choice, the register, or the end. */
  const skip = () => {
    if (!runner) return;
    setCard(false);
    for (let guard = 0; guard < 400 && !runner.done && !runner.waiting() && !runner.line?.input; guard++) {
      const l = runner.line!;
      runner.advance();
      if (runner.line && runner.line !== l) {
        const nl = runner.line;
        setLog((lg) => [
          ...lg,
          {
            who: nl.who,
            name: displayName(nl.who, name),
            text: fmt(nl.text, name, state.flags),
          },
        ]);
        lastLine.current = nl;
        const fresh = runner.takeNotes();
        if (fresh.length) setToast(`Margin note added to the Atlas: ${NOTE_BY_ID[fresh[fresh.length - 1]]?.page || ''}`);
      }
    }
    rerender();
  };

  const leave = () => done(false);
  const onButton = (e: KeyboardEvent) => (e.target as HTMLElement | null)?.tagName === 'BUTTON';

  useKeys(
    {
      // A focused button (a choice, Log, Skip, Leave, Show all) activates
      // natively on Enter/Space; only advance when focus is elsewhere.
      Enter: (e) => {
        if (line?.input || onButton(e)) return;
        e.preventDefault();
        advance();
      },
      ' ': (e) => {
        if (onButton(e)) return;
        e.preventDefault();
        advance();
      },
      z: () => advance(),
      Z: () => advance(),
      l: () => setShowLog((s) => !s),
      L: () => setShowLog((s) => !s),
      // preventDefault: the keystroke that skips to the register must not also type into the name field it reveals
      s: (e) => {
        e.preventDefault();
        lastSkipKey.current = Date.now();
        if (!showLog) skip();
      },
      S: (e) => {
        e.preventDefault();
        lastSkipKey.current = Date.now();
        if (!showLog) skip();
      },
      Escape: () => (showLog ? setShowLog(false) : undefined),
      '1': () => choose(0),
      '2': () => choose(1),
      '3': () => choose(2),
      '4': () => choose(3),
    },
    [advance, showLog, line, choices.length, typed.complete],
  );

  if (!scene || !runner) {
    return (
      <div className="cx-overlay" role="dialog" aria-modal="true" aria-label="Story">
        <div className="cx-panel">
          <div className="cx-body">There is no scene called “{id}”.</div>
          <div className="cx-foot">
            <button className="cx-btn" onClick={() => done(false)}>
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  const who = line?.who || 'narrator';
  const emotion: Emotion = line?.emotion || 'neutral';
  const stage = runner.stage.filter(isCast);
  if (line && isCast(who) && !stage.includes(who)) stage.push(who);
  const kind = who === 'note' ? 'note' : who === 'narrator' ? 'narrator' : who === 'player' ? 'player' : 'cast';
  const page = line?.note ? NOTE_BY_ID[line.note]?.page : undefined;
  const plateName = displayName(who, name);
  const waiting = typed.complete && choices.length > 0;

  return (
    <div className="cx-story" ref={rootRef} role="dialog" aria-modal="true" aria-label={`${scene.kicker}: ${scene.title}`}>
      <img className="cx-story-bg" src={backdropURL(runner.setting, runner.weather)} alt="" aria-hidden />
      <Rain setting={runner.setting} weather={runner.weather} />
      <div className="cx-story-vignette" aria-hidden />

      <div className="cx-story-where" aria-hidden>
        {scene.kicker}
        <span>{scene.title}</span>
      </div>

      <div className="cx-story-controls">
        <button className="cx-btn small" onClick={() => setShowLog(true)} aria-label="Show the conversation so far (L)">
          Log <span className="cx-muted">L</span>
        </button>
        <button
          className="cx-btn small"
          onClick={skip}
          aria-label={line?.input ? 'Skip is unavailable until you sign the register' : 'Skip to the next choice (S)'}
          title={line?.input ? 'Sign the register first' : undefined}
          disabled={waiting || !!line?.input}
        >
          Skip <span className="cx-muted">S</span>
        </button>
        <button className="cx-btn small" onClick={leave} aria-label="Leave this scene for now">
          Leave
        </button>
      </div>

      <div className="cx-story-stage" aria-hidden>
        {stage.map((sid) => {
          const on = sid === who;
          return (
            <div key={sid} className={`cx-story-actor ${on ? 'cx-story-on' : ''}`} style={{ ['--accent' as string]: CAST[sid].accent }}>
              <img src={portraitURL(sid, on ? emotion : 'neutral', on && talkFrame)} alt="" />
              <div className="cx-story-plinth" />
            </div>
          );
        })}
      </div>

      <div
        ref={boxRef}
        className={`cx-story-box cx-story-is-${kind} ${waiting ? 'cx-story-is-choosing' : ''} ${line?.input ? 'cx-story-is-input' : ''}`}
        style={{ ['--accent' as string]: accentOf(who) }}
        onClick={() => (line?.input ? nameRef.current?.focus() : !waiting && advance())}
      >
        {plateName && (
          <div className="cx-story-plate">
            {plateName}
            {kind === 'cast' && <em>{emotion === 'neutral' ? '' : emotion}</em>}
            {kind === 'note' && page && <em>{page}</em>}
          </div>
        )}
        <div className="cx-story-inner">
          <div className="cx-sr" aria-live="polite">
            {plateName ? `${plateName}${kind === 'cast' && emotion !== 'neutral' ? `, ${emotion}` : ''}: ` : ''}
            {text}
          </div>
          <div className="cx-story-text" aria-hidden>
            {kind === 'note' && <img src={portraitURL('halvorsen', 'neutral')} alt="" />}
            <span>
              {kind === 'note' ? '“' : ''}
              {typed.shown}
              {kind === 'note' && typed.complete ? '”' : ''}
            </span>
          </div>

          {waiting && (
            <div className="cx-story-choices" role="group" aria-label="Your response">
              {choices.map((c, k) => (
                <button key={c.text} className="cx-btn cx-option" onClick={() => choose(k)} autoFocus={k === 0}>
                  <span className="cx-key">{k + 1}</span>
                  <span>
                  {fmt(c.text, name, state.flags)}
                  {c.if?.tier !== undefined && (
                    <span className="cx-story-insight" title="Opened by what you have learned">
                      insight
                    </span>
                  )}
                </span>
                </button>
              ))}
            </div>
          )}

          {typed.complete && line?.input === 'name' && (
            <form
              className="cx-story-input"
              onSubmit={(e) => {
                e.preventDefault();
                submitName();
              }}
            >
              <label className="cx-sr" htmlFor="cx-story-name">
                Your name for the register
              </label>
              <input
                id="cx-story-name"
                ref={nameRef}
                autoFocus
                value={nameDraft}
                maxLength={24}
                placeholder="Reader"
                onChange={(e) => setNameDraft(e.target.value)}
                onKeyDown={(e) => {
                  const k = e.key.toLowerCase();
                  // S pressed within moments of skipping is more skipping: swallow it (and keep the window open)
                  if (k === 's' && Date.now() - lastSkipKey.current < SKIP_GRACE_MS) {
                    lastSkipKey.current = Date.now();
                    e.preventDefault();
                    return;
                  }
                  if (!e.repeat) pressedInName.current.add(k);
                  else if (!pressedInName.current.has(k)) e.preventDefault();
                }}
                onKeyUp={(e) => pressedInName.current.delete(e.key.toLowerCase())}
                autoComplete="off"
                spellCheck={false}
              />
              <button className="cx-btn primary" type="submit">
                Sign the register
              </button>
            </form>
          )}

          {!waiting && !line?.input && (
            <div className="cx-story-more">
              <button
                className="cx-btn small"
                onClick={(e) => {
                  e.stopPropagation();
                  advance();
                }}
                aria-label={typed.complete ? 'Continue' : 'Show the whole line'}
              >
                {typed.complete ? 'Continue' : 'Show all'} <span className="cx-muted">↵</span>
              </button>
              {typed.complete && (
                <span className="cx-story-caret" aria-hidden>
                  ▼
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {toast && (
        <div className="cx-story-toast" role="status">
          ✎ {toast}
        </div>
      )}

      {card && (
        <div className="cx-story-card" onClick={() => setCard(false)} aria-hidden>
          <div className="cx-story-card-k">{scene.kicker}</div>
          <div className="cx-story-card-r" />
          <div className="cx-story-card-t">{scene.title}</div>
        </div>
      )}

      {showLog && (
        <div className="cx-story-log" onClick={() => setShowLog(false)}>
          <div className="cx-panel" role="dialog" aria-modal="true" aria-label="Conversation log" onClick={(e) => e.stopPropagation()}>
            <div className="cx-head">
              <div>
                <div className="cx-kicker">{scene.kicker}</div>
                <div className="cx-title">The conversation so far</div>
              </div>
              <button className="cx-btn small cx-close" onClick={() => setShowLog(false)} autoFocus>
                Close <span className="cx-muted">Esc</span>
              </button>
            </div>
            <div className="cx-body">
              {log.map((e, i) => (
                <div key={i} className={`cx-story-log-entry cx-story-is-${e.who === 'choice' || e.who === 'note' || e.who === 'narrator' ? e.who : 'cast'}`}>
                  {e.who === 'choice' ? (
                    <>
                      <b>{e.name}:</b> {e.text}
                    </>
                  ) : (
                    <>
                      {e.name && <b style={{ color: accentOf(e.who as SpeakerId) }}>{e.name}:</b>} {e.text}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
