import type { Look } from '../content/types';
import { paintPortrait } from '../engine/sprites';
import { hash, rng } from '../engine/rng';

const cache = new Map<string, string>();

/** A pixel portrait as a data URL. Without a Look, one is derived from the name. */
export function portraitFor(name: string, look?: Look): string {
  const key = name + JSON.stringify(look || {});
  const hit = cache.get(key);
  if (hit) return hit;
  const R = rng(hash(name));
  const l: Look =
    look ||
    ({
      skin: R.pick(['#f0c8a0', '#e0b48f', '#c89070', '#a87050', '#8a5a3a']),
      robe: R.pick(['#3a2a4a', '#4a3a2a', '#2a3a4a', '#4a2a30']),
      trim: '#e8dcc0',
      hair: R.pick(['#2a1a10', '#4a3020', '#1a1418']),
      hat: 'none',
      prop: 'none',
    } as Look);
  const url = paintPortrait(l).toCanvas().toDataURL();
  cache.set(key, url);
  return url;
}
