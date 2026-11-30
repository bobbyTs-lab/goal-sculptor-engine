/**
 * Stratigraphic logic for the dig: exposure, excavation order, Harris matrices,
 * terminus post quem and scoring. Pure functions, unit-tested.
 */
import type { Context, DigSite, Find, Rel, TypeDef } from "../types";

export type Edge = [string, string]; // [later, earlier]

export function allContexts(site: DigSite): Context[] {
  return site.units.flatMap((u) => u.contexts);
}

export function ctxById(site: DigSite): Map<string, Context> {
  return new Map(allContexts(site).map((c) => [c.id, c]));
}

/** True direct relations as edges [later, earlier]. */
export function truthEdges(ctxs: Context[]): Edge[] {
  return ctxs.flatMap((c) => c.rel.map((r) => [c.id, r.of] as Edge));
}

/** For each node, every node earlier than it (transitive closure). */
export function closure(edges: Edge[]): Map<string, Set<string>> {
  const down = new Map<string, Set<string>>();
  for (const [a, b] of edges) {
    if (!down.has(a)) down.set(a, new Set());
    down.get(a)!.add(b);
    if (!down.has(b)) down.set(b, new Set());
  }
  const memo = new Map<string, Set<string>>();
  const visit = (n: string, stack: Set<string>): Set<string> => {
    if (memo.has(n)) return memo.get(n)!;
    const out = new Set<string>();
    if (stack.has(n)) return out; // cycle guard
    stack.add(n);
    for (const m of down.get(n) || []) {
      out.add(m);
      for (const k of visit(m, stack)) out.add(k);
    }
    stack.delete(n);
    memo.set(n, out);
    return out;
  };
  for (const n of down.keys()) visit(n, new Set());
  return memo;
}

/** A cycle in the relations, if any (as a list of nodes). A matrix with a cycle is impossible. */
export function findCycle(edges: Edge[]): string[] | null {
  const adj = new Map<string, string[]>();
  for (const [a, b] of edges) adj.set(a, [...(adj.get(a) || []), b]);
  const state = new Map<string, 0 | 1 | 2>();
  const path: string[] = [];
  let found: string[] | null = null;
  const dfs = (n: string) => {
    if (found) return;
    state.set(n, 1);
    path.push(n);
    for (const m of adj.get(n) || []) {
      if (found) return;
      if (state.get(m) === 1) {
        found = [...path.slice(path.indexOf(m)), m];
        return;
      }
      if (!state.get(m)) dfs(m);
    }
    path.pop();
    state.set(n, 2);
  };
  for (const n of adj.keys()) if (!state.get(n)) dfs(n);
  return found;
}

/** Remove relations implied by others: what a Harris matrix draws. */
export function reduce(edges: Edge[]): Edge[] {
  const uniq = [...new Map(edges.map((e) => [e.join(">"), e])).values()];
  const cl = closure(uniq);
  return uniq.filter(([a, b]) => {
    for (const [x, y] of uniq) {
      if (x === a && y !== b && (cl.get(y)?.has(b) ?? false)) return false;
    }
    return true;
  });
}

/** Longest-path layering, top (latest) = 0, for drawing a matrix. */
export function levels(nodes: string[], edges: Edge[]): Map<string, number> {
  const lv = new Map(nodes.map((n) => [n, 0]));
  if (findCycle(edges)) return lv;
  for (let i = 0; i < nodes.length + 1; i++) {
    let changed = false;
    for (const [a, b] of edges) {
      const want = (lv.get(a) ?? 0) + 1;
      if ((lv.get(b) ?? 0) < want) {
        lv.set(b, want);
        changed = true;
      }
    }
    if (!changed) break;
  }
  return lv;
}

/**
 * Visible in plan: everything physically covering the context has gone.
 * A layer above covers it; a fill covers its cut. A cut does NOT hide the layers it cuts:
 * they show around the pit, which is exactly why order matters.
 */
export function visible(
  c: Context,
  unitCtxs: Context[],
  gone: Set<string>,
): boolean {
  if (gone.has(c.id)) return false;
  return unitCtxs.every(
    (o) =>
      o.id === c.id ||
      gone.has(o.id) ||
      !o.rel.some((r) => r.of === c.id && (r.t === "above" || r.t === "fills")),
  );
}

/** Contexts in the unit that are later than c and still in the ground. Digging c now would mix them. */
export function laterStillPresent(
  c: Context,
  unitCtxs: Context[],
  gone: Set<string>,
): Context[] {
  const cl = closure(truthEdges(unitCtxs));
  return unitCtxs.filter(
    (o) =>
      !gone.has(o.id) && o.id !== c.id && (cl.get(o.id)?.has(c.id) ?? false),
  );
}

/**
 * Which later context a careless dig merges into c: the latest visible one that is later than c.
 * (A trowel through a pit edge drags the fill into the layer.)
 */
export function mergeVictim(
  c: Context,
  unitCtxs: Context[],
  gone: Set<string>,
): Context | null {
  const later = laterStillPresent(c, unitCtxs, gone).filter(
    (o) => o.kind !== "cut",
  );
  const vis = later.filter((o) => visible(o, unitCtxs, gone));
  return vis[0] || later[0] || null;
}

/** Player relations ("above:104") to edges. "same:" links are equivalences, handled separately. */
export function playerEdges(
  records: Record<string, { rels: string[] }>,
): Edge[] {
  const out: Edge[] = [];
  for (const [id, r] of Object.entries(records)) {
    for (const rel of r.rels) {
      const [t, of] = rel.split(":");
      if (t === "above" || t === "cuts" || t === "fills" || t === "abuts")
        out.push([id, of]);
    }
  }
  return out;
}

/**
 * Compare a player's matrix with the truth over a set of nodes, by the order relations they
 * imply (closure), so that redundant or differently routed links are not penalised.
 */
export function compareMatrix(
  player: Edge[],
  truth: Edge[],
  nodes: string[],
): { right: number; wrong: number; missing: number; score: number } {
  const set = new Set(nodes);
  const pc = closure(player.filter(([a, b]) => set.has(a) && set.has(b)));
  const tc = closure(truth.filter(([a, b]) => set.has(a) && set.has(b)));
  let right = 0;
  let wrong = 0;
  let missing = 0;
  for (const a of nodes)
    for (const b of nodes) {
      if (a === b) continue;
      const p = pc.get(a)?.has(b) ?? false;
      const t = tc.get(a)?.has(b) ?? false;
      if (p && t) right++;
      else if (p && !t) wrong++;
      else if (!p && t) missing++;
    }
  const total = right + missing;
  return {
    right,
    wrong,
    missing,
    score: total ? Math.max(0, (right - wrong) / total) : 1,
  };
}

/** A relation type the player recorded, checked against the truth. */
export function relTruth(
  c: Context,
  rel: string,
): "right" | "implied" | "wrong" {
  const [t, of] = rel.split(":");
  if (t === "same") return c.sameAs === of ? "right" : "wrong";
  if (c.rel.some((r: Rel) => r.t === t && r.of === of)) return "right";
  return "wrong";
}

/**
 * Terminus post quem: a deposit can be no older than the youngest-starting object in it.
 * Intrusive finds must be set aside first, or they give a false, too-young date.
 */
export function tpq(
  finds: Find[],
  types: TypeDef[],
  exclude: Set<string> = new Set(),
): TypeDef | null {
  const byId = new Map(types.map((t) => [t.id, t]));
  let best: TypeDef | null = null;
  for (const f of finds) {
    if (exclude.has(f.id)) continue;
    const t = byId.get(f.type);
    if (t && (!best || t.from < best.from)) best = t;
  }
  return best;
}

/** The truthful TPQ of a context: ignore intrusive finds. */
export function trueTpq(c: Context, types: TypeDef[]): TypeDef | null {
  return tpq(
    c.finds,
    types,
    new Set(c.finds.filter((f) => f.intrusive).map((f) => f.id)),
  );
}

/** Calibrated certainty: inside the band scores 1, falling off linearly 25 points outside. */
export function calibrationScore(
  given: number,
  band: [number, number],
): number {
  if (given >= band[0] && given <= band[1]) return 1;
  const d = given < band[0] ? band[0] - given : given - band[1];
  return Math.max(0, 1 - d / 25);
}

export const STAGES = [
  "brief",
  "survey",
  "excavate",
  "matrix",
  "finds",
  "dating",
  "analysis",
  "looted",
  "interpret",
  "report",
] as const;
export type Stage = (typeof STAGES)[number];
