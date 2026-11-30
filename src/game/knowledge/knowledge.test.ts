import { describe, expect, it, vi } from 'vitest';
import { AGES } from '../content';
import { cite } from '../atlas/bib';
import { CODEX_NODES, EDGES, INVESTIGATION_NODES, NODES, NODE_BY_ID, STATION_NODES } from './graph';
import { DEBATE_LINKS, SOURCE_LINKS } from './derived';
import { hiddenCount, knowledgeOf, registerInvestigationLinks, syncKnowledge, unlockForAge, unlockForInvestigation, unlockIds } from './state';
import { freshSave } from '../state/save';
import type { Game } from '../Game';

const codexIds = new Set(AGES.flatMap((a) => a.codex.map((c) => c.id)));
const stationIds = new Set(AGES.flatMap((a) => a.stations.map((s) => s.id)));
const TYPES = ['person', 'event', 'institution', 'technology', 'idea', 'economy', 'religion', 'region', 'movement', 'culture', 'debate', 'source'];

function fakeGame(): Game {
  return { save: freshSave(), persist: vi.fn() } as unknown as Game;
}

describe('knowledge graph data', () => {
  it('has 150 or more nodes across all twelve Ages', () => {
    expect(NODES.length).toBeGreaterThanOrEqual(150);
    for (let a = 1; a <= 12; a++) expect(NODES.filter((n) => n.age === a).length, `Age ${a}`).toBeGreaterThanOrEqual(8);
  });

  it('covers every node type', () => {
    for (const t of TYPES) expect(NODES.some((n) => n.type === t), t).toBe(true);
  });

  it('nodes are unique, typed and sourced', () => {
    expect(new Set(NODES.map((n) => n.id)).size).toBe(NODES.length);
    for (const n of NODES) {
      expect(TYPES).toContain(n.type);
      expect(n.age).toBeGreaterThanOrEqual(1);
      expect(n.age).toBeLessThanOrEqual(12);
      expect(n.summary.length, n.id).toBeGreaterThan(15);
      for (const s of n.sources) expect(cite(s), `${n.id}: ${s}`).toBeDefined();
      const basis = n.sources.length > 0 || (n.cites?.length || 0) > 0 || (n.stations?.length || 0) > 0;
      expect(basis, `${n.id} has no source`).toBe(true);
      for (const c of n.codex || []) expect(codexIds.has(c), `${n.id}: codex ${c}`).toBe(true);
      for (const s of n.stations || []) expect(stationIds.has(s), `${n.id}: station ${s}`).toBe(true);
    }
  });

  it('edges reference existing nodes and are justified', () => {
    for (const e of EDGES) {
      expect(NODE_BY_ID.has(e.a), `edge from unknown ${e.a}`).toBe(true);
      expect(NODE_BY_ID.has(e.b), `edge to unknown ${e.b}`).toBe(true);
      expect(e.a).not.toBe(e.b);
      expect(['chronological', 'thematic', 'geographical', 'intellectual', 'causal']).toContain(e.type);
      expect([1, 2, 3]).toContain(e.strength);
      expect(e.why.length, `${e.a}–${e.b}`).toBeGreaterThan(15);
      expect(e.why.length, `${e.a}–${e.b}`).toBeLessThan(260);
    }
    expect(EDGES.length).toBeGreaterThanOrEqual(250);
  });

  it('causal edges cite sources and say whether they are contested', () => {
    const causal = EDGES.filter((e) => e.type === 'causal');
    expect(causal.length).toBeGreaterThanOrEqual(25);
    for (const e of causal) {
      expect(e.sources?.length, `${e.a} → ${e.b}`).toBeGreaterThan(0);
      for (const s of e.sources!) expect(cite(s), `${e.a} → ${e.b}: ${s}`).toBeDefined();
      expect(typeof e.contested, `${e.a} → ${e.b}`).toBe('boolean');
      if (e.contested) expect(e.caution, `contested ${e.a} → ${e.b} needs a caution`).toBeTruthy();
    }
    expect(causal.filter((e) => e.contested).length).toBeGreaterThan(causal.length / 3);
  });

  it('no hand-authored node is an orphan', () => {
    const deg = new Map<string, number>();
    for (const e of EDGES) {
      deg.set(e.a, (deg.get(e.a) || 0) + 1);
      deg.set(e.b, (deg.get(e.b) || 0) + 1);
    }
    for (const n of NODES) expect(deg.get(n.id) || 0, `${n.id} has no connections`).toBeGreaterThan(0);
  });

  it('derived links point at real stations and nodes', () => {
    for (const [st, ids] of Object.entries({ ...DEBATE_LINKS, ...SOURCE_LINKS })) {
      expect(stationIds.has(st), st).toBe(true);
      for (const id of ids) expect(NODE_BY_ID.has(id), `${st} → ${id}`).toBe(true);
    }
    for (const a of AGES) for (const s of a.stations) {
      if (s.kind === 'debate' || s.kind === 'seminar') expect(NODE_BY_ID.has(`debate-${s.id}`)).toBe(true);
      if (s.kind === 'source') expect(NODE_BY_ID.has(`source-${s.id}`)).toBe(true);
    }
  });

  it('maps v3 codex and stations to nodes', () => {
    expect(Object.keys(CODEX_NODES).length).toBeGreaterThanOrEqual(60);
    expect(Object.keys(STATION_NODES).length).toBeGreaterThanOrEqual(60);
    for (const ids of [...Object.values(CODEX_NODES), ...Object.values(STATION_NODES), ...Object.values(INVESTIGATION_NODES)]) for (const id of ids) expect(NODE_BY_ID.has(id)).toBe(true);
  });
});

describe('unlocking', () => {
  it('starts with a few starter nodes', () => {
    const g = fakeGame();
    const k = knowledgeOf(g.save);
    const n = Object.keys(k.unlocked).length;
    expect(n).toBeGreaterThan(0);
    expect(n).toBeLessThan(8);
  });

  it('unlockIds ignores unknown ids and persists once', () => {
    const g = fakeGame();
    const fresh = unlockIds(g, ['kg-uruk', 'nope', 'kg-uruk']);
    expect(fresh).toEqual(['kg-uruk']);
    expect(g.persist).toHaveBeenCalledTimes(1);
    expect(unlockIds(g, ['kg-uruk'])).toEqual([]);
  });

  it('unlockForAge unlocks every node of that Age', () => {
    const g = fakeGame();
    unlockForAge(g, 6);
    const k = knowledgeOf(g.save);
    for (const n of NODES.filter((x) => x.age === 6)) expect(k.unlocked[n.id]).toBeTruthy();
    expect(k.unlocked['kg-black-death']).toBeFalsy();
  });

  it('syncKnowledge reads codex entries, stations and finished Ages from the save', () => {
    const g = fakeGame();
    g.save.codex['c3-writing'] = true;
    g.save.stationsDone['d7-genomes'] = true;
    g.save.ageDone[AGES[11].id] = true;
    syncKnowledge(g);
    const k = knowledgeOf(g.save);
    expect(k.unlocked['kg-writing']).toBeTruthy();
    expect(k.unlocked['kg-black-death']).toBeTruthy();
    expect(k.unlocked['kg-anthropocene']).toBeTruthy();
  });

  it('counts hidden connections', () => {
    const g = fakeGame();
    unlockIds(g, ['kg-black-death']);
    const k = knowledgeOf(g.save);
    const total = EDGES.filter((e) => e.a === 'kg-black-death' || e.b === 'kg-black-death').length;
    expect(hiddenCount(k.unlocked, 'kg-black-death')).toBe(total);
    unlockIds(g, ['kg-aftermath']);
    expect(hiddenCount(k.unlocked, 'kg-black-death')).toBeLessThan(total);
  });

  it('maps every investigation in the content folder', async () => {
    const mods = import.meta.glob('../investigation/content/*.ts', { eager: true }) as Record<string, Record<string, unknown>>;
    const ids = Object.values(mods).flatMap((m) => Object.values(m)).filter((v): v is { id: string; age: number; breakthroughs: unknown[] } => !!v && typeof v === 'object' && 'breakthroughs' in (v as object) && 'id' in (v as object)).map((q) => q.id);
    expect(ids.length).toBeGreaterThanOrEqual(1);
    for (const id of ids) expect(INVESTIGATION_NODES[id], `no knowledge links for investigation ${id}`).toBeDefined();
  });

  it('unlocks investigation nodes from saved investigation state when finished', () => {
    const g = fakeGame();
    g.save.ext = { investigations: { 'age06-pepper': { known: [], finished: false } } };
    syncKnowledge(g);
    expect(knowledgeOf(g.save).unlocked['kg-geniza']).toBeFalsy();
    (g.save.ext.investigations as Record<string, { finished: boolean }>)['age06-pepper'].finished = true;
    syncKnowledge(g);
    expect(knowledgeOf(g.save).unlocked['kg-geniza']).toBeTruthy();
  });

  it('accepts investigation links from the integrator', () => {
    registerInvestigationLinks({ 'q-test': ['kg-silver'], 's-test-letter': ['kg-geniza'] });
    const g = fakeGame();
    const fresh = unlockForInvestigation(g, 'q-test', ['s-test-letter']);
    expect(fresh.sort()).toEqual(['kg-geniza', 'kg-silver']);
  });
});
