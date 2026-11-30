import type { ComponentType } from 'react';
import type { Game } from '../Game';

/**
 * v4 modules register their overlays here instead of editing the game's
 * overlay switch. Open one with game.openOverlay({ kind: 'module', id, props }).
 */
export interface ModuleOverlayProps {
  game: Game;
  done: (completed: boolean) => void;
  props?: Record<string, unknown>;
}

const overlays = new Map<string, ComponentType<ModuleOverlayProps>>();

export function registerOverlay(id: string, c: ComponentType<ModuleOverlayProps>) {
  overlays.set(id, c);
}

export function getOverlay(id: string): ComponentType<ModuleOverlayProps> | undefined {
  return overlays.get(id);
}

export function overlayIds(): string[] {
  return [...overlays.keys()];
}
