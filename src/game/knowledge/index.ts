/**
 * CHRONICLE v4 — the knowledge graph. Importing this module registers the
 * `knowledge` overlay. Integration hooks are exported below.
 */
import { registerOverlay } from '../ui/registry';
import { KnowledgeOverlay } from './KnowledgeOverlay';

registerOverlay('knowledge', KnowledgeOverlay);

export { KnowledgeOverlay };
export {
  unlockForAge,
  unlockIds,
  unlockForInvestigation,
  registerInvestigationLinks,
  syncKnowledge,
  nodesForStation,
  nodesForCodex,
  isNodeUnlocked,
  knowledgeOf,
  hiddenCount,
} from './state';
export { NODES, EDGES, CODEX_NODES, STATION_NODES, INVESTIGATION_NODES } from './graph';
export type { KNode, KEdge, NodeType, EdgeType } from './types';
