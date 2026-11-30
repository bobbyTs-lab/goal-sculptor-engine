/** The assembled knowledge graph and its play mappings. */
import type { KEdge, KNode, NodeType, EdgeType } from './types';
import { HAND_NODES } from './nodes';
import { HAND_EDGES } from './edges';
import { derivedNodes, derivedEdges } from './derived';
import { AGES } from '../content';

export const NODES: KNode[] = [...HAND_NODES, ...derivedNodes()];
export const NODE_BY_ID = new Map(NODES.map((n) => [n.id, n]));
export const EDGES: KEdge[] = [...HAND_EDGES, ...derivedEdges(NODE_BY_ID)];

/** v3 codex id → node ids it unlocks. */
export const CODEX_NODES: Record<string, string[]> = {};
/** v3 station id → node ids its completion unlocks (including via the codex entries it unlocks). */
export const STATION_NODES: Record<string, string[]> = {};

for (const n of NODES) {
  for (const c of n.codex || []) (CODEX_NODES[c] ||= []).push(n.id);
  for (const s of n.stations || []) (STATION_NODES[s] ||= []).push(n.id);
}
for (const a of AGES) {
  for (const s of a.stations) {
    for (const c of s.unlocks || []) for (const id of CODEX_NODES[c] || []) {
      const list = (STATION_NODES[s.id] ||= []);
      if (!list.includes(id)) list.push(id);
    }
  }
}

/** Investigation ids (and their source, clue or breakthrough ids) → node ids. Filled by registerInvestigationLinks. */
export const INVESTIGATION_NODES: Record<string, string[]> = {
  // Investigation ids from src/game/investigation/content (unlocked when the investigation is finished).
  ardales: ['kg-dating-methods', 'kg-other-humans', 'kg-behavioural-modernity'],
  gobekli: ['kg-gobekli', 'kg-domestication', 'kg-neolithic-revolution'],
  'deir-el-medina': ['kg-pyramids', 'kg-writing', 'kg-bronze-collapse'],
  xianyang: ['kg-qin-unification', 'kg-hundred-schools', 'kg-sima-qian'],
  'age05-salt': ['kg-han', 'kg-sima-qian'],
  'age06-pepper': ['kg-geniza', 'kg-monsoon-trade', 'kg-caliphate', 'kg-swahili'],
  'age07-gold': ['kg-mansa-musa', 'kg-mali', 'kg-trans-saharan'],
  'age08-khipu': ['kg-khipu', 'kg-inca'],
  'silver-ship': ['kg-silver', 'kg-global-crisis'],
  'compensation-ledger': ['kg-abolition', 'kg-atlantic-slave-trade', 'kg-capitalism-slavery'],
  'contradictory-witnesses': ['kg-memory', 'kg-decolonisation'],
  'migrated-archive': ['kg-silencing', 'kg-decolonisation'],
};

export const NODE_TYPES: { id: NodeType; label: string; plural: string }[] = [
  { id: 'person', label: 'Person', plural: 'People' },
  { id: 'event', label: 'Event', plural: 'Events' },
  { id: 'institution', label: 'Institution', plural: 'Institutions and states' },
  { id: 'technology', label: 'Technology', plural: 'Technologies' },
  { id: 'idea', label: 'Idea', plural: 'Ideas and concepts' },
  { id: 'economy', label: 'Economy', plural: 'Economic systems' },
  { id: 'religion', label: 'Religion', plural: 'Religious traditions' },
  { id: 'region', label: 'Region', plural: 'Regions and places' },
  { id: 'movement', label: 'Movement', plural: 'Movements' },
  { id: 'culture', label: 'Culture', plural: 'Cultures and societies' },
  { id: 'debate', label: 'Debate', plural: 'Historical debates' },
  { id: 'source', label: 'Primary source', plural: 'Primary sources' },
];

export const EDGE_TYPES: { id: EdgeType; label: string; hint: string }[] = [
  { id: 'causal', label: 'Causal', hint: 'Claims one helped bring about the other; always cited' },
  { id: 'chronological', label: 'Chronological', hint: 'Before, after, or at the same time' },
  { id: 'thematic', label: 'Thematic', hint: 'Shares a theme or is evidence for it' },
  { id: 'geographical', label: 'Geographical', hint: 'The same place or a connecting route' },
  { id: 'intellectual', label: 'Intellectual', hint: 'An argument, model or debate about it' },
];

export function edgesOf(id: string): KEdge[] {
  return EDGES.filter((e) => e.a === id || e.b === id);
}

export const other = (e: KEdge, id: string) => (e.a === id ? e.b : e.a);
