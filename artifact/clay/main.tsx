import { createRoot } from "react-dom/client";
import { ClayGameStage } from "@/components/clay/ClayGameStage";
import type { ClayGame, ClaySnapshot } from "@/game/clay/game";
import "./artifact.css";

/**
 * Standalone entry for the Thumbprint Meadow artifact.
 * The viewer's live-update hook (window.claude.hot) is optional: when present,
 * a take in progress survives a republish of the page.
 */
interface HotApi {
  ready?: (start: (data: unknown) => void) => void;
  snapshot?: (fn: () => unknown) => void;
  data?: unknown;
}
const w = window as unknown as { claude?: { hot?: HotApi }; __clayBooted?: boolean };
w.__clayBooted = true;
const hot = w.claude?.hot;
let engine: ClayGame | null = null;
hot?.snapshot?.(() => ({ game: engine?.snapshot() ?? null }));

function start(data: unknown) {
  const snap = (data as { game?: ClaySnapshot } | null)?.game ?? null;
  const host = document.getElementById("app");
  if (!host) return;
  createRoot(host).render(<ClayGameStage restore={snap} onEngine={(g) => (engine = g)} />);
}

if (hot?.ready) hot.ready(start);
else start(hot?.data ?? {});
