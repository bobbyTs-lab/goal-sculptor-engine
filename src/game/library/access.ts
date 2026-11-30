/**
 * What the reader may see. Classic Archive records are open shelves.
 * Investigation documents appear once the player has found them (or has
 * finished the case), so the Library never spoils a mystery; held-out
 * transfer documents stay closed until the transfer task is done.
 */
import type { SaveData } from '../state/save';
import type { CatRecord, Catalogue } from './catalogue';
import { isDocument } from './catalogue';
import { investigationStates } from './state';

export function makeVisible(save: SaveData, cat: Catalogue): (r: CatRecord) => boolean {
  const states = investigationStates(save);
  const knows = (inv: string | undefined, id: string) => {
    if (!inv) return true;
    const s = states[inv];
    if (!s) return false;
    return !!s.finished || (s.known || []).includes(id);
  };
  const started = (inv: string) => !!states[inv];
  const finished = (inv: string) => !!states[inv]?.finished;
  const transferDone = (inv: string) => !!(states[inv] as { transfer?: { done?: boolean } } | undefined)?.transfer?.done;
  const memo = new Map<string, boolean>();
  const vis = (r: CatRecord): boolean => {
    const hit = memo.get(r.id);
    if (hit !== undefined) return hit;
    let ok = true;
    if (isDocument(r) && r.investigation) {
      const sid = r.id.replace(/^isrc:/, '');
      ok = r.collection.startsWith('Held-out') ? finished(r.investigation) || transferDone(r.investigation) : knows(r.investigation, sid);
    } else if (r.type === 'claim' && r.investigation) {
      ok = finished(r.investigation) || r.links.some((l) => l.startsWith('isrc:') && knows(r.investigation, l.slice(5)));
    } else if (r.type === 'work' || r.type === 'scholar') {
      const ageApp = r.appearances.some((a) => a.where === 'age');
      ok = ageApp || r.appearances.some((a) => a.where === 'investigation' && cat.investigations.some((q) => q.age === a.age && started(q.id)));
    }
    memo.set(r.id, ok);
    return ok;
  };
  return vis;
}
