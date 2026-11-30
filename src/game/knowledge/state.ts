/**
 * Knowledge-graph progress: which nodes the player has discovered.
 * Stored in the save under ext.knowledge via getExt.
 */
import type { Game } from '../Game';
import type { SaveData } from '../state/save';
import { getExt } from '../state/save';
import { CODEX_NODES, EDGES, INVESTIGATION_NODES, NODES, NODE_BY_ID, STATION_NODES } from './graph';
import type { KNode } from './types';
import { AGES } from '../content';

export interface KnowledgeSave {
  /** node id → epoch ms when unlocked */
  unlocked: Record<string, number>;
  /** node ids the player has opened in the graph */
  seen: Record<string, boolean>;
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export function knowledgeOf(save: SaveData): KnowledgeSave {
  const k = getExt<KnowledgeSave>(save, 'knowledge', () => ({ unlocked: {}, seen: {} }));
  k.unlocked ||= {};
  k.seen ||= {};
  for (const n of NODES) if (n.starter && !k.unlocked[n.id]) k.unlocked[n.id] = 1;
  return k;
}

export const kgNode = (id: string): KNode | undefined => NODE_BY_ID.get(id);

export function isNodeUnlocked(game: Game, id: string): boolean {
  return !!knowledgeOf(game.save).unlocked[id];
}

export function nodeAgeHint(id: string): string {
  const n = NODE_BY_ID.get(id);
  return n ? `Age ${ROMAN[n.age]}` : '';
}

/** Unlock node ids directly. Returns the ids newly unlocked. Persists when anything changed. */
export function unlockIds(game: Game, ids: string[], persist = true): string[] {
  const k = knowledgeOf(game.save);
  const now = Date.now();
  const fresh: string[] = [];
  for (const id of ids) {
    if (!NODE_BY_ID.has(id) || k.unlocked[id]) continue;
    k.unlocked[id] = now;
    fresh.push(id);
  }
  if (fresh.length && persist) game.persist();
  return fresh;
}

/** Unlock every node of an Age (call when the player completes it). */
export function unlockForAge(game: Game, ageNum: number, persist = true): string[] {
  return unlockIds(game, NODES.filter((n) => n.age === ageNum).map((n) => n.id), persist);
}

export function nodesForStation(stationId: string): string[] {
  return STATION_NODES[stationId] || [];
}

export function nodesForCodex(codexId: string): string[] {
  return CODEX_NODES[codexId] || [];
}

/** Merge investigation links supplied by the integrator: investigation id (or any of its item ids) → node ids. */
export function registerInvestigationLinks(map: Record<string, string[]>) {
  for (const [k, ids] of Object.entries(map)) {
    const list = (INVESTIGATION_NODES[k] ||= []);
    for (const id of ids) if (!list.includes(id)) list.push(id);
  }
}

/** Unlock nodes for an investigation and any of its known item ids. */
export function unlockForInvestigation(game: Game, investigationId: string, knownIds: string[] = [], persist = true): string[] {
  const ids = [investigationId, ...knownIds].flatMap((k) => INVESTIGATION_NODES[k] || []);
  return unlockIds(game, ids, persist);
}

/**
 * Bring the graph up to date with existing play: codex entries, completed
 * stations and Ages already in the save. Safe to call at any time.
 */
export function syncKnowledge(game: Game, persist = true): string[] {
  const s = game.save;
  const ids: string[] = [];
  for (const [c, on] of Object.entries(s.codex || {})) if (on) ids.push(...nodesForCodex(c));
  for (const [st, on] of Object.entries(s.stationsDone || {})) if (on) ids.push(...nodesForStation(st));
  const fresh = unlockIds(game, ids, false);
  for (const [ageId, on] of Object.entries(s.ageDone || {})) {
    if (!on) continue;
    const num = AGES.find((a) => a.id === ageId)?.num;
    if (num) fresh.push(...unlockForAge(game, num, false));
  }
  const inv = (s.ext as Record<string, unknown> | undefined)?.investigations as Record<string, { known?: string[]; finished?: boolean }> | undefined;
  if (inv && typeof inv === 'object') {
    for (const [qid, st] of Object.entries(inv)) {
      if (!st || typeof st !== 'object') continue;
      const known = Array.isArray(st.known) ? st.known : [];
      // item-level links unlock as the player learns; the investigation's own nodes when it is finished
      fresh.push(...unlockIds(game, known.flatMap((id) => INVESTIGATION_NODES[id] || []), false));
      if (st.finished) fresh.push(...unlockIds(game, INVESTIGATION_NODES[qid] || [], false));
    }
  }
  if (fresh.length && persist) game.persist();
  return fresh;
}

/** Hidden connections: edges from an unlocked node to a node not yet discovered. */
export function hiddenCount(unlocked: Record<string, number>, id: string): number {
  let n = 0;
  for (const e of EDGES) {
    if (e.a === id && !unlocked[e.b]) n++;
    else if (e.b === id && !unlocked[e.a]) n++;
  }
  return n;
}
