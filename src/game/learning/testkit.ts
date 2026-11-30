/** Test helpers (not imported by the game). */
import { freshSave } from '../state/save';
import type { GameLike } from './types';

export function fakeGame(): GameLike & { persisted: number; overlays: { id: string; props?: Record<string, unknown> }[]; overlayOpen: boolean; openOverlay: (r: { kind: 'module'; id: string; props?: Record<string, unknown> }) => void } {
  const g = {
    save: freshSave(),
    persisted: 0,
    overlays: [] as { id: string; props?: Record<string, unknown> }[],
    overlayOpen: false,
    persist: () => void g.persisted++,
    openOverlay: (r: { kind: 'module'; id: string; props?: Record<string, unknown> }) => {
      g.overlays.push({ id: r.id, props: r.props });
      g.overlayOpen = true;
    },
  };
  return g;
}
