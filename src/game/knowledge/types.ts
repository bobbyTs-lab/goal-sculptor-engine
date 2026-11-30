/**
 * CHRONICLE v4 — the knowledge graph: schema.
 *
 * Nodes are things a historian connects: people, events, institutions,
 * technologies, ideas, economies, faiths, regions, movements, cultures,
 * debates and primary sources. Edges are typed and justified. Only causal
 * edges claim that one thing helped bring about another; they must cite
 * sources, and say when that causation is contested.
 */
import type { Citation, ClaimStatus } from '../investigation/types';

export type NodeType =
  | 'person'
  | 'event'
  | 'institution'
  | 'technology'
  | 'idea'
  | 'economy'
  | 'religion'
  | 'region'
  | 'movement'
  | 'culture'
  | 'debate'
  | 'source';

export interface KNode {
  id: string;
  type: NodeType;
  title: string;
  /** The Age (1–12) it belongs to. */
  age: number;
  /** Display date, e.g. "c. 1250–1046 BCE". */
  date: string;
  region?: string;
  summary: string;
  status?: ClaimStatus;
  /** Keys into the shared bibliography (../atlas/bib.ts). */
  sources: string[];
  /** Citations not in the bibliography (e.g. the scholars of a v3 debate). */
  cites?: Citation[];
  /** v3 codex entries this node draws on (and is unlocked by). */
  codex?: string[];
  /** v3 station ids whose completion unlocks this node. */
  stations?: string[];
  /** Further detail lines (e.g. a debate's positions). */
  detail?: string[];
  /** Unlocked from the start. */
  starter?: boolean;
}

export type EdgeType = 'chronological' | 'thematic' | 'geographical' | 'intellectual' | 'causal';

export interface KEdge {
  a: string;
  b: string;
  type: EdgeType;
  /** One line: why these two belong together. */
  why: string;
  /** 1 weak, 2 moderate, 3 strong. */
  strength: 1 | 2 | 3;
  /** Required for causal edges. */
  sources?: string[];
  /** The causal claim is contested among historians. */
  contested?: boolean;
  /** Shown with the edge: what to be careful of. */
  caution?: string;
}
