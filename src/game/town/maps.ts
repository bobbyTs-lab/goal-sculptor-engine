/**
 * Map registry: every file in ./maps default-exports a TownMap and is picked
 * up automatically.
 */
import type { TownMap } from './format';

const mods = import.meta.glob<{ default: TownMap }>('./maps/*.ts', { eager: true });

export const MAPS: Record<string, TownMap> = {};
for (const mod of Object.values(mods)) {
  const m = mod.default;
  if (m && m.id) MAPS[m.id] = m;
}

export function getMap(id: string): TownMap | undefined {
  return MAPS[id];
}

/** Maps for play (dev-only maps such as the kit gallery are excluded). */
export function listMaps(): TownMap[] {
  return Object.values(MAPS).filter((m) => !m.dev);
}
