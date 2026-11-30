/**
 * Dig session: derived state and the actions a player takes, applied to the saved DigState.
 * UI-agnostic and unit-tested; the React components only render and call these.
 */
import type { Context, Dilemma, DigSite, Find, Unit } from "../types";
import type { DigState, SheetRecord } from "../progress";
import {
  allContexts,
  laterStillPresent,
  mergeVictim,
  relTruth,
  visible,
  STAGES,
  type Stage,
} from "./strat";

export interface Derived {
  units: Unit[];
  byId: Map<string, Context>;
  gone: Set<string>;
  lost: Set<string>;
  preserved: Set<string>;
  blocked: Set<string>;
  droppedSamples: Set<string>;
  daysLeft: number;
}

export function derive(site: DigSite, st: DigState): Derived {
  const units = site.units.filter((u) => u.fixed || st.opened.includes(u.id));
  const byId = new Map(allContexts(site).map((c) => [c.id, c]));
  const lost = new Set(st.mixed.map((m) => m.lost));
  const preserved = new Set<string>();
  const blocked = new Set<string>();
  const droppedSamples = new Set<string>();
  for (const d of site.dilemmas) {
    const o = d.options.find((x) => x.id === st.conservation[d.id]);
    if (!o) continue;
    (o.preserve || []).forEach((c) => preserved.add(c));
    (o.blocks || []).forEach((c) => blocked.add(c));
    (o.dropSamples || []).forEach((s) => droppedSamples.add(s));
  }
  const gone = new Set([...st.dug, ...lost, ...preserved]);
  return {
    units,
    byId,
    gone,
    lost,
    preserved,
    blocked,
    droppedSamples,
    daysLeft: site.season - st.days,
  };
}

export type CtxStatus =
  | "dug"
  | "visible"
  | "hidden"
  | "lost"
  | "preserved"
  | "blocked";

export function status(
  c: Context,
  unit: Unit,
  d: Derived,
  st: DigState,
): CtxStatus {
  if (d.lost.has(c.id)) return "lost";
  if (st.dug.includes(c.id)) return "dug";
  if (d.preserved.has(c.id)) return "preserved";
  if (d.blocked.has(c.id)) return "blocked";
  return visible(c, unit.contexts, d.gone) ? "visible" : "hidden";
}

/** The dilemma waiting for a decision before digging can continue in this unit, if any. */
export function pendingDilemma(
  site: DigSite,
  st: DigState,
  d: Derived,
): Dilemma | null {
  for (const dl of site.dilemmas) {
    if (st.conservation[dl.id]) continue;
    const ctx = d.byId.get(dl.context);
    if (!ctx) continue;
    const unit = d.units.find((u) => u.id === ctx.unit);
    if (!unit) continue;
    const trig = dl.trigger || { ctx: dl.context, when: "visible" as const };
    const tc = d.byId.get(trig.ctx)!;
    const fired =
      trig.when === "dug"
        ? st.dug.includes(trig.ctx)
        : visible(tc, unit.contexts, d.gone) && !d.gone.has(trig.ctx);
    if (fired) return dl;
  }
  return null;
}

export function diggable(site: DigSite, st: DigState, d: Derived): Context[] {
  return d.units.flatMap((u) =>
    u.contexts.filter((c) => status(c, u, d, st) === "visible"),
  );
}

/** Is the excavation finished: nothing left that can be dug this season? */
export function excavationOver(
  site: DigSite,
  st: DigState,
  d: Derived,
): boolean {
  if (pendingDilemma(site, st, d)) return false;
  const left = diggable(site, st, d).filter(
    (c) => !(c.dilemma && !st.conservation[c.dilemma]),
  );
  return left.length === 0 || left.every((c) => c.days > d.daysLeft);
}

export interface DigResult {
  ok: boolean;
  /** Contexts destroyed without record because something later was still in the ground. */
  lost: string[];
  reason?: "days" | "dilemma" | "not-visible";
}

/** Dig (or record, for a cut) one context. Mutates st. */
export function dig(site: DigSite, st: DigState, ctxId: string): DigResult {
  const d = derive(site, st);
  const c = d.byId.get(ctxId)!;
  const unit = d.units.find((u) => u.id === c.unit)!;
  if (status(c, unit, d, st) !== "visible")
    return { ok: false, lost: [], reason: "not-visible" };
  if (c.dilemma && !st.conservation[c.dilemma])
    return { ok: false, lost: [], reason: "dilemma" };
  if (c.days > d.daysLeft) return { ok: false, lost: [], reason: "days" };
  const later = laterStillPresent(c, unit.contexts, d.gone);
  const lost: string[] = [];
  if (later.length) {
    const victim = mergeVictim(c, unit.contexts, d.gone);
    if (victim) lost.push(victim.id);
    // Any cut interface that lay between them is destroyed with it.
    for (const o of later)
      if (o.kind === "cut" && !lost.includes(o.id)) lost.push(o.id);
    for (const o of later)
      if (
        o.kind !== "cut" &&
        !lost.includes(o.id) &&
        o.rel.some((r) => lost.includes(r.of))
      )
        lost.push(o.id);
    for (const l of lost) st.mixed.push({ lost: l, into: c.id });
  }
  st.dug.push(c.id);
  st.days += c.days;
  return { ok: true, lost };
}

export function resolveDilemma(
  site: DigSite,
  st: DigState,
  dilemmaId: string,
  optionId: string,
) {
  const dl = site.dilemmas.find((x) => x.id === dilemmaId)!;
  const o = dl.options.find((x) => x.id === optionId)!;
  st.conservation[dilemmaId] = optionId;
  // An option's days are the extra time the decision costs (recording, sampling, a conservator).
  st.days += o.days;
}

/** Finds recovered, with the context they were recorded in (mixed finds move to the context dug through). */
export function recoveredFinds(
  site: DigSite,
  st: DigState,
): { find: Find; recordedIn: string; from: string; mixed: boolean }[] {
  const d = derive(site, st);
  const out: {
    find: Find;
    recordedIn: string;
    from: string;
    mixed: boolean;
  }[] = [];
  for (const id of st.dug) {
    const c = d.byId.get(id)!;
    c.finds.forEach((f) =>
      out.push({ find: f, recordedIn: id, from: id, mixed: false }),
    );
  }
  for (const m of st.mixed) {
    const c = d.byId.get(m.lost)!;
    c.finds.forEach((f) =>
      out.push({ find: f, recordedIn: m.into, from: m.lost, mixed: true }),
    );
  }
  return out;
}

export const SHEET_FIELDS = [
  "colour",
  "texture",
  "compaction",
  "inclusions",
  "kind",
  "relations",
] as const;

/** Check a record sheet against the deposit. Returns per-field verdicts and a 0–1 score. */
export function checkSheet(
  site: DigSite,
  st: DigState,
  ctxId: string,
): { field: string; ok: boolean; truth: string; yours: string }[] {
  const c = allContexts(site).find((x) => x.id === ctxId)!;
  const r: SheetRecord = st.records[ctxId] || { inclusions: [], rels: [] };
  const out: { field: string; ok: boolean; truth: string; yours: string }[] =
    [];
  if (c.kind !== "cut") {
    out.push({
      field: "colour",
      ok: r.colour === c.colour.name,
      truth: c.colour.name,
      yours: r.colour || "–",
    });
    out.push({
      field: "texture",
      ok: r.texture === c.texture,
      truth: c.texture,
      yours: r.texture || "–",
    });
    out.push({
      field: "compaction",
      ok: r.compaction === c.compaction,
      truth: c.compaction,
      yours: r.compaction || "–",
    });
    const a = new Set(r.inclusions);
    const b = new Set<string>(c.inclusions);
    const inter = [...a].filter((x) => b.has(x)).length;
    const uni = new Set([...a, ...b]).size;
    out.push({
      field: "inclusions",
      ok: uni === 0 || inter / uni >= 0.6,
      truth: c.inclusions.join(", ") || "none",
      yours: r.inclusions.join(", ") || "none",
    });
  }
  out.push({
    field: "kind",
    ok: r.kind === c.kind,
    truth: c.kind,
    yours: r.kind || "–",
  });
  // Relations: the player's statements about which later contexts lay over, cut, filled or abutted this one.
  const said = Object.entries(st.records).flatMap(([id, rec]) =>
    rec.rels
      .filter((x) => x.endsWith(`:${ctxId}`))
      .map((x) => `${id} ${x.split(":")[0]}`),
  );
  const truthRels = allContexts(site)
    .filter((o) => st.dug.includes(o.id) || o.id === ctxId)
    .flatMap((o) =>
      o.rel.filter((x) => x.of === ctxId).map((x) => `${o.id} ${x.t}`),
    );
  const lost = new Set(st.mixed.map((m) => m.lost));
  const truthKnowable = truthRels.filter((x) => !lost.has(x.split(" ")[0]));
  const right = said.filter((x) => truthKnowable.includes(x)).length;
  const wrong = said.filter((x) => {
    const [id, t] = x.split(" ");
    return (
      relTruth(allContexts(site).find((o) => o.id === id)!, `${t}:${ctxId}`) ===
      "wrong"
    );
  }).length;
  out.push({
    field: "relations",
    ok: wrong === 0 && right === truthKnowable.length,
    truth: truthKnowable.join("; ") || "nothing recorded above it",
    yours: said.join("; ") || "none",
  });
  return out;
}

export function sheetScore(rows: { ok: boolean }[]): number {
  return rows.length ? rows.filter((r) => r.ok).length / rows.length : 0;
}

export function unlock(st: DigState, stage: Stage) {
  st.stage = Math.max(st.stage, STAGES.indexOf(stage));
}
