/**
 * Hooks and helpers for the Library's overlays: saved state and navigation.
 */
import { useCallback, useMemo, useReducer } from 'react';
import type { Game } from '../Game';
import type { CatRecord } from './catalogue';
import { libState, type LibraryState } from './state';
import { getCatalogue } from './data';
import { makeVisible } from './access';

export function useLibrary(game: Game) {
  const [, bump] = useReducer((x: number) => x + 1, 0);
  const cat = getCatalogue();
  const lib = libState(game.save);
  const visible = useMemo(() => makeVisible(game.save, cat), [game.save, cat]);
  const save = useCallback(
    (fn?: (s: LibraryState) => void) => {
      fn?.(libState(game.save));
      game.persist();
      bump();
    },
    [game],
  );
  return { cat, lib, visible, save, bump };
}

/** Open another Library overlay, coming back here when it closes. */
export function openModule(game: Game, id: string, props: Record<string, unknown> = {}, back?: { id: string; props?: Record<string, unknown> }) {
  game.openOverlay({
    kind: 'module',
    id,
    props: { ...props, ...(back ? { back } : {}) },
  });
}

/** Close, or return to the overlay that opened this one. */
export function closeOrBack(game: Game, done: (c: boolean) => void, props?: Record<string, unknown>) {
  const back = props?.back as { id: string; props?: Record<string, unknown> } | undefined;
  if (back?.id) game.openOverlay({ kind: 'module', id: back.id, props: back.props || {} });
  else done(true);
}

const CALL: Record<string, string> = {
  source: 'SRC',
  study: 'SCH',
  composite: 'CMP',
  fiction: 'FIC',
  evidence: 'EV',
  work: 'BIB',
  scholar: 'BIO',
  codex: 'REF',
  claim: 'CLM',
  case: 'CASE',
};

export function callNumber(r: CatRecord): string {
  const tail = r.id.split(':')[1] || r.id;
  const short = r.type === 'work' ? tail.split('|').slice(0, 2).join('.') : tail;
  return `${CALL[r.type] || 'REC'} ${short}`.toUpperCase().slice(0, 28);
}
