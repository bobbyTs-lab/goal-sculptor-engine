import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Pause, Play, RotateCcw, Settings2, Star, Volume2, VolumeX, X } from "lucide-react";
import { ClayGame, guessQuality, type ClaySnapshot } from "@/game/clay/game";
import {
  CADENCE_FPS,
  CADENCE_LABEL,
  formatTime,
  loadSave,
  writeSave,
  type Cadence,
  type ClaySettings,
} from "@/game/clay/settings";
import type { Quality } from "@/game/clay/world";
import { TouchControls } from "@/components/clay/TouchControls";

type Phase = "loading" | "title" | "playing" | "paused" | "won" | "error";

function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch {
    return false;
  }
}

const KEYS: [string, string][] = [
  ["W A S D / Arrows", "Walk"],
  ["Shift", "Run"],
  ["Space", "Jump (hold for higher)"],
  ["C", "Squish · in the air: ground-pound"],
  ["Hold C, then Space", "Spring jump"],
  ["Drag · Q / E · Wheel", "Orbit & zoom the camera"],
  ["Esc · R · M", "Pause · Restart · Mute"],
];

const DISPLAY_FONT = "'Baloo 2', Inter, ui-rounded, system-ui, sans-serif";
const FONT_HREF = "https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&display=swap";

export interface ClayGameStageProps {
  /** Shows Exit buttons when provided (the TELOS route passes navigation home). */
  onExit?: () => void;
  /** Small label above the title. */
  eyebrow?: string;
  /** Progress to resume (e.g. after a live republish of the artifact). */
  restore?: ClaySnapshot | null;
  /** Receives the engine once created (and null on teardown). */
  onEngine?: (game: ClayGame | null) => void;
}

/** Full-screen stage: canvas + HUD + title/pause/settings/win overlays. */
export function ClayGameStage({ onExit, eyebrow = "A stop-motion short", restore = null, onEngine }: ClayGameStageProps) {
  const restoreRef = useRef(restore);
  const onEngineRef = useRef(onEngine);
  const hostRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<ClayGame | null>(null);
  const initial = useMemo(loadSave, []);
  const [settings, setSettings] = useState<ClaySettings>(initial.settings);
  const settingsRef = useRef(settings);
  const [phase, setPhaseState] = useState<Phase>("loading");
  const phaseRef = useRef<Phase>("loading");
  const [progress, setProgress] = useState(0);
  const [stars, setStars] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [best, setBest] = useState<number | null>(initial.bestTimeMs);
  const [result, setResult] = useState<{ time: number; record: boolean } | null>(null);
  const [fps, setFps] = useState<number | null>(null);
  const [autoPick, setAutoPick] = useState<Quality>(() => initial.settings.quality ?? guessQuality());
  const [error, setError] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const isTouch = useMemo(() => typeof window !== "undefined" && !!window.matchMedia?.("(pointer: coarse)").matches, []);

  const setPhase = useCallback((p: Phase) => {
    phaseRef.current = p;
    setPhaseState(p);
  }, []);

  const pause = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    gameRef.current?.setPaused(true);
    setPhase("paused");
  }, [setPhase]);

  const resume = useCallback(() => {
    if (phaseRef.current !== "paused") return;
    setShowSettings(false);
    gameRef.current?.setPaused(false);
    setPhase("playing");
  }, [setPhase]);

  // --- create / destroy the engine ------------------------------------------
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (!webglAvailable()) {
      setError("This game needs WebGL 2, which isn't available in this browser.");
      setPhase("error");
      return;
    }
    let disposed = false;
    const notify = onEngineRef.current;
    let game: ClayGame;
    try {
      game = new ClayGame(host, settingsRef.current, {
        onStars: (n) => setStars(n),
        onWin: (time, record) => {
          setResult({ time, record });
          if (record) setBest(time);
          setPhase("won");
        },
        onPauseRequest: (toggle) => {
          if (phaseRef.current === "playing") pause();
          else if (toggle && phaseRef.current === "paused") resume();
        },
        onMuteToggle: () => setSettings((s) => ({ ...s, muted: !s.muted })),
        onQuality: (q) => setAutoPick(q),
        onFps: (f) => setFps(f),
        onError: (msg) => {
          setError(msg);
          setPhase("error");
        },
      });
    } catch (e) {
      console.error(e);
      setError("Couldn't start the renderer on this device.");
      setPhase("error");
      return;
    }
    gameRef.current = game;
    notify?.(game);
    // dev-only handle for automated visual checks; stripped from production builds
    if (import.meta.env.DEV) (window as unknown as { __clayGame?: ClayGame }).__clayGame = game;
    game
      .init((p) => {
        if (!disposed) setProgress(p);
      })
      .then(() => {
        if (disposed || phaseRef.current !== "loading") return;
        const snap = restoreRef.current;
        if (snap && game.restoreSnapshot(snap)) {
          // resume a take in progress, held on the pause card until the player is ready
          setStars(game.collectedCount);
          setElapsed(game.elapsed);
          game.start();
          game.setPaused(true);
          setPhase("paused");
        } else {
          setPhase("title");
        }
      })
      .catch((e) => {
        console.error(e);
        if (!disposed) {
          setError("Something went wrong while sculpting the set.");
          setPhase("error");
        }
      });
    return () => {
      disposed = true;
      notify?.(null);
      game.dispose();
      gameRef.current = null;
    };
  }, [pause, resume, setPhase]);

  // the rounded display face reads like rolled clay; load it once if the host page hasn't
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_HREF}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_HREF;
    document.head.appendChild(link);
  }, []);

  // --- settings: push to engine + persist ------------------------------------
  useEffect(() => {
    settingsRef.current = settings;
    gameRef.current?.setSettings(settings);
    writeSave({ settings, bestTimeMs: loadSave().bestTimeMs });
  }, [settings]);

  // --- HUD timer -------------------------------------------------------------
  useEffect(() => {
    if (phase !== "playing") return;
    const id = window.setInterval(() => setElapsed(gameRef.current?.elapsed ?? 0), 100);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== "playing" || !showHint) return;
    const id = window.setTimeout(() => setShowHint(false), 14000);
    return () => window.clearTimeout(id);
  }, [phase, showHint]);

  // lock page scroll behind the full-screen stage
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const start = () => {
    gameRef.current?.start();
    setPhase("playing");
    hostRef.current?.querySelector("canvas")?.focus();
  };

  const restart = () => {
    gameRef.current?.restart();
    setStars(0);
    setElapsed(0);
    setResult(null);
    setShowSettings(false);
    gameRef.current?.setPaused(false);
    setPhase("playing");
  };

  const exit = () => onExit?.();
  const patch = (p: Partial<ClaySettings>) => setSettings((s) => ({ ...s, ...p }));
  const total = gameRef.current?.totalStars ?? 10;
  const overlayOpen = phase === "title" || phase === "paused" || phase === "won" || phase === "loading" || phase === "error";

  const settingsPanel = (
    <div className="space-y-5 text-left text-sm">
      <fieldset>
        <legend className="mb-2 font-semibold text-[#fbe8c4]">Animate on…</legend>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(CADENCE_LABEL) as Cadence[]).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={settings.cadence === c}
              onClick={() => patch({ cadence: c })}
              className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                settings.cadence === c ? "border-[#f2b33d] bg-[#f2b33d]/15 text-[#fdf4e3]" : "border-white/15 text-white/70 hover:border-white/35"
              }`}
            >
              {CADENCE_LABEL[c]}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-white/50">Claymation features are mostly shot on twos. Controls always respond at full rate.</p>
      </fieldset>
      <fieldset>
        <legend className="mb-2 font-semibold text-[#fbe8c4]">Camera</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["hybrid", "purist"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={settings.camera === m}
              onClick={() => patch({ camera: m })}
              className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                settings.camera === m ? "border-[#f2b33d] bg-[#f2b33d]/15 text-[#fdf4e3]" : "border-white/15 text-white/70 hover:border-white/35"
              }`}
            >
              {m === "hybrid" ? "Smooth camera, stepped puppets" : "Purist: whole frame stepped"}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="block">
        <span className="flex justify-between font-semibold text-[#fbe8c4]">
          Clay boil <span className="font-normal text-white/60">{settings.boil.toFixed(1)}×</span>
        </span>
        <input
          type="range"
          min={0}
          max={2}
          step={0.1}
          value={settings.boil}
          onChange={(e) => patch({ boil: Number(e.target.value) })}
          className="mt-2 w-full accent-[#f2b33d]"
        />
        <span className="text-xs text-white/50">How much the surface shifts between poses as hands re-touch the clay.</span>
      </label>
      <fieldset>
        <legend className="mb-2 font-semibold text-[#fbe8c4]">Quality</legend>
        <div className="grid grid-cols-4 gap-2">
          {([null, "low", "medium", "high"] as (Quality | null)[]).map((q) => (
            <button
              key={String(q)}
              type="button"
              aria-pressed={settings.quality === q}
              onClick={() => patch({ quality: q })}
              className={`rounded-xl border px-2 py-2 text-xs capitalize transition ${
                settings.quality === q ? "border-[#f2b33d] bg-[#f2b33d]/15 text-[#fdf4e3]" : "border-white/15 text-white/70 hover:border-white/35"
              }`}
            >
              {q === null ? `Auto (${autoPick})` : q}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ["dof", "Miniature depth of field"],
            ["film", "Film finish (grain, flicker)"],
            ["muted", "Mute sound"],
            ["showFps", "Show FPS"],
          ] as [keyof ClaySettings, string][]
        ).map(([k, label]) => (
          <label key={k} className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs text-white/80">
            <input
              type="checkbox"
              checked={settings[k] as boolean}
              onChange={(e) => patch({ [k]: e.target.checked } as Partial<ClaySettings>)}
              className="h-4 w-4 accent-[#f2b33d]"
            />
            {label}
          </label>
        ))}
      </div>
    </div>
  );

  const stage = (
    <div className="fixed inset-0 z-[100] select-none overflow-hidden bg-[#0d0c0c] text-white" role="application" aria-label="Thumbprint Meadow">
      <div ref={hostRef} className="absolute inset-0" />

      {/* HUD */}
      {(phase === "playing" || phase === "paused") && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 pb-3"
          style={{
            paddingTop: "max(0.75rem, env(safe-area-inset-top))",
            paddingLeft: "max(16px, env(safe-area-inset-left))",
            paddingRight: "max(16px, env(safe-area-inset-right))",
          }}
        >
          <div className="flex flex-col gap-1.5 rounded-2xl bg-black/35 px-3 py-2 backdrop-blur-sm">
            <div className="flex items-center gap-0.5" aria-label={`${stars} of ${total} stars`}>
              {Array.from({ length: total }, (_, i) => (
                <Star key={i} className={`h-4 w-4 sm:h-5 sm:w-5 ${i < stars ? "fill-[#f2b33d] text-[#f6c662]" : "text-white/30"}`} />
              ))}
            </div>
            <div className="flex items-center gap-3 font-mono text-xs text-white/70">
              <span className="tabular-nums">{formatTime(elapsed)}</span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 motion-reduce:animate-none" />
                {settings.cadence === "smooth" ? "smooth" : `${settings.cadence} · ${CADENCE_FPS[settings.cadence]} fps`}
              </span>
              {settings.cadence !== "smooth" && (
                <span className="tabular-nums text-white/50" title="Frames shot this take">
                  fr {String(Math.floor((elapsed / 1000) * CADENCE_FPS[settings.cadence])).padStart(4, "0")}
                </span>
              )}
              {settings.showFps && fps !== null && <span>{fps} Hz</span>}
            </div>
          </div>
          <div className="pointer-events-auto flex gap-2">
            <IconButton label={settings.muted ? "Unmute" : "Mute"} onClick={() => patch({ muted: !settings.muted })}>
              {settings.muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </IconButton>
            {phase === "playing" ? (
              <IconButton label="Pause" onClick={pause}>
                <Pause className="h-5 w-5" />
              </IconButton>
            ) : (
              <IconButton label="Resume" onClick={resume}>
                <Play className="h-5 w-5" />
              </IconButton>
            )}
            {onExit && (
              <IconButton label="Exit game" onClick={exit}>
                <X className="h-5 w-5" />
              </IconButton>
            )}
          </div>
        </div>
      )}

      {phase === "playing" && showHint && (
        <div className={`pointer-events-none absolute inset-x-0 flex justify-center px-4 ${isTouch ? "top-24" : "bottom-6"}`}>
          <p className="rounded-full bg-black/45 px-4 py-2 text-center text-xs text-white/80 backdrop-blur-sm sm:text-sm">
            Find all 10 clay stars · {isTouch ? "Squish + Jump" : "hold C, then Space"} for a spring jump
          </p>
        </div>
      )}

      {phase === "playing" && isTouch && gameRef.current && <TouchControls input={gameRef.current.input} />}

      {/* Overlays */}
      {overlayOpen && (
        <div
          className="absolute inset-0 flex items-center justify-center overflow-y-auto bg-gradient-to-b from-black/10 via-black/30 to-black/60 py-4"
          style={{ paddingLeft: "max(16px, env(safe-area-inset-left))", paddingRight: "max(16px, env(safe-area-inset-right))" }}
        >
          <div className="my-auto w-full max-w-lg rounded-3xl border border-[#f7d79b]/15 bg-[#17120e]/85 p-6 text-center shadow-2xl backdrop-blur-md sm:p-8">
            {phase === "loading" && (
              <>
                <Title eyebrow={eyebrow} />
                <p className="mt-4 text-sm text-white/60">Sculpting the set…</p>
                <div className="mx-auto mt-4 h-2 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-[#f2b33d] transition-[width] duration-200" style={{ width: `${Math.round(progress * 100)}%` }} />
                </div>
              </>
            )}

            {phase === "error" && (
              <>
                <Title eyebrow={eyebrow} />
                <p className="mt-4 text-sm text-red-200">{error}</p>
                {onExit && (
                  <button type="button" onClick={exit} className="mt-6 rounded-full bg-white/10 px-5 py-2 text-sm hover:bg-white/20">
                    Back to TELOS
                  </button>
                )}
              </>
            )}

            {phase === "title" && !showSettings && (
              <>
                <Title eyebrow={eyebrow} />
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/70">
                  Guide Pip around a hand-sculpted miniature set and gather the ten clay stars. Every pose is held on twos, like a real stop-motion
                  shoot — and the clay remembers every footstep.
                </p>
                {!isTouch && (
                  <dl className="mx-auto mt-5 grid max-w-sm grid-cols-[auto,1fr] gap-x-4 gap-y-1.5 text-left text-xs">
                    {KEYS.map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="whitespace-nowrap font-mono text-[#f7d79b]/90">{k}</dt>
                        <dd className="text-white/65">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {isTouch && (
                  <p className="mt-4 text-xs text-white/60">Left thumb: walk (push far to run). Right: Jump & Squish. Drag elsewhere to orbit.</p>
                )}
                {best !== null && <p className="mt-4 text-xs text-white/50">Best time {formatTime(best)}</p>}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={start}
                    autoFocus
                    className="rounded-full bg-[#f2b33d] px-7 py-3 text-sm font-semibold text-stone-900 shadow-lg shadow-[#78350f]/40 transition hover:bg-[#f6c662] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7d79b]"
                  >
                    Start shooting
                  </button>
                  <button type="button" onClick={() => setShowSettings(true)} className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-3 text-sm hover:bg-white/20">
                    <Settings2 className="h-4 w-4" /> Settings
                  </button>
                  {onExit && (
                    <button type="button" onClick={exit} className="rounded-full px-4 py-3 text-sm text-white/60 hover:text-white">
                      Exit
                    </button>
                  )}
                </div>
              </>
            )}

            {(phase === "paused" || phase === "title") && showSettings && (
              <>
                <h2 className="mb-4 text-lg font-bold text-[#fbe8c4]">Camera & clay</h2>
                {settingsPanel}
                <button type="button" onClick={() => setShowSettings(false)} className="mt-6 rounded-full bg-[#f2b33d] px-6 py-2.5 text-sm font-semibold text-stone-900 hover:bg-[#f6c662]">
                  Done
                </button>
              </>
            )}

            {phase === "paused" && !showSettings && (
              <>
                <h2 className="text-3xl font-extrabold text-[#fbe8c4]" style={{ fontFamily: DISPLAY_FONT }}>
                  Paused
                </h2>
                <p className="mt-2 text-sm text-white/60">
                  {stars} / {total} stars · {formatTime(elapsed)}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={resume} autoFocus className="flex items-center gap-1.5 rounded-full bg-[#f2b33d] px-6 py-3 text-sm font-semibold text-stone-900 hover:bg-[#f6c662]">
                    <Play className="h-4 w-4" /> Resume
                  </button>
                  <button type="button" onClick={restart} className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-3 text-sm hover:bg-white/20">
                    <RotateCcw className="h-4 w-4" /> Restart
                  </button>
                  <button type="button" onClick={() => setShowSettings(true)} className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-3 text-sm hover:bg-white/20">
                    <Settings2 className="h-4 w-4" /> Settings
                  </button>
                  {onExit && (
                    <button type="button" onClick={exit} className="rounded-full px-4 py-3 text-sm text-white/60 hover:text-white">
                      Exit
                    </button>
                  )}
                </div>
              </>
            )}

            {phase === "won" && result && (
              <>
                <p className="text-xs uppercase tracking-[0.3em] text-[#f7d79b]/70">That's a wrap</p>
                <h2 className="mt-2 text-3xl font-extrabold text-[#fbe8c4] [text-wrap:balance]" style={{ fontFamily: DISPLAY_FONT }}>
                  All ten stars!
                </h2>
                <p className="mt-3 font-mono text-2xl text-white">{formatTime(result.time)}</p>
                <p className="mt-1 text-sm text-white/60">
                  {result.record ? "New best time." : best !== null ? `Best: ${formatTime(best)}` : ""}
                </p>
                {settings.cadence !== "smooth" && (
                  <p className="mt-1 text-xs text-white/40">
                    ≈ {Math.round((result.time / 1000) * CADENCE_FPS[settings.cadence]).toLocaleString()} poses at {CADENCE_FPS[settings.cadence]} per second
                  </p>
                )}
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={restart} autoFocus className="flex items-center gap-1.5 rounded-full bg-[#f2b33d] px-6 py-3 text-sm font-semibold text-stone-900 hover:bg-[#f6c662]">
                    <RotateCcw className="h-4 w-4" /> Another take
                  </button>
                  {onExit && (
                    <button type="button" onClick={exit} className="rounded-full bg-white/10 px-5 py-3 text-sm hover:bg-white/20">
                      Exit
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return createPortal(stage, document.body);
}

function Title({ eyebrow }: { eyebrow: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.35em] text-[#f7d79b]/60">{eyebrow}</p>
      <h1
        className="mt-2 text-5xl font-extrabold leading-[0.95] text-[#fbe8c4] [text-wrap:balance] sm:text-6xl"
        style={{ fontFamily: DISPLAY_FONT, textShadow: "0 2px 0 #9a5b12, 0 4px 0 #7a4710, 0 10px 22px rgba(0,0,0,.55)" }}
      >
        Thumbprint Meadow
      </h1>
    </div>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white/85 backdrop-blur-sm transition hover:bg-black/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c662]"
    >
      {children}
    </button>
  );
}
