/**
 * Validator for the labs: labels, citations, claim references, stratigraphic consistency,
 * sample sanity and investigation structure. Returns a list of problems (empty = valid).
 */
import type {
  DigSite,
  Dataset,
  LabCitation,
  LabClaim,
  SimModel,
} from "./types";
import { SITES, MODELS, DATASETS } from "./catalogue";
import {
  allContexts,
  closure,
  findCycle,
  trueTpq,
  truthEdges,
  tpq,
} from "./dig/strat";
import { calibrate, envelope } from "./calib/calibrate";

const STATUSES = [
  "consensus",
  "strong",
  "disputed",
  "uncertain",
  "minority",
  "fiction",
];

function checkCitations(
  where: string,
  list: LabCitation[],
  out: string[],
  min: number,
) {
  if (list.length < min) out.push(`${where}: needs at least ${min} citations`);
  const keys = new Set<string>();
  for (const c of list) {
    if (keys.has(c.key)) out.push(`${where}: duplicate citation key ${c.key}`);
    keys.add(c.key);
    if (!c.author?.trim() || !c.work?.trim())
      out.push(`${where}: citation ${c.key} lacks author or work`);
    if (!Number.isInteger(c.year) || c.year < 1800 || c.year > 2026)
      out.push(`${where}: citation ${c.key} has an implausible year ${c.year}`);
  }
}

function checkClaims(
  where: string,
  claims: LabClaim[],
  keys: Set<string>,
  out: string[],
) {
  const ids = new Set<string>();
  for (const cl of claims) {
    if (ids.has(cl.id)) out.push(`${where}: duplicate claim ${cl.id}`);
    ids.add(cl.id);
    if (!STATUSES.includes(cl.status))
      out.push(`${where}: claim ${cl.id} has bad status`);
    if (!cl.cites.length) out.push(`${where}: claim ${cl.id} cites nothing`);
    for (const k of cl.cites)
      if (!keys.has(k)) out.push(`${where}: claim ${cl.id} cites unknown ${k}`);
  }
}

export function validateSite(site: DigSite): string[] {
  const out: string[] = [];
  const w = `site ${site.id}`;
  if (
    site.label.kind !== "teaching-reconstruction" ||
    !/^Teaching reconstruction\./.test(site.label.text)
  )
    out.push(`${w}: must be labelled "Teaching reconstruction."`);
  checkCitations(w, site.citations, out, 4);
  const keys = new Set(site.citations.map((c) => c.key));
  checkClaims(w, site.claims, keys, out);
  if (!site.claims.some((c) => c.status === "fiction"))
    out.push(`${w}: needs a fiction claim declaring the reconstruction`);
  const ctxs = allContexts(site);
  const ids = new Set<string>();
  for (const c of ctxs) {
    if (ids.has(c.id)) out.push(`${w}: duplicate context ${c.id}`);
    ids.add(c.id);
  }
  const typeIds = new Set(site.types.map((t) => t.id));
  const findIds = new Set<string>();
  for (const u of site.units) {
    const inUnit = new Set(u.contexts.map((c) => c.id));
    for (const c of u.contexts) {
      if (c.unit !== u.id)
        out.push(`${w}: ${c.id} claims unit ${c.unit} but sits in ${u.id}`);
      for (const r of c.rel)
        if (!inUnit.has(r.of))
          out.push(`${w}: ${c.id} relates to ${r.of}, not in unit ${u.id}`);
      if (c.sameAs && !ids.has(c.sameAs))
        out.push(`${w}: ${c.id} sameAs unknown ${c.sameAs}`);
      if (c.dilemma && !site.dilemmas.some((d) => d.id === c.dilemma))
        out.push(`${w}: ${c.id} raises unknown dilemma ${c.dilemma}`);
      for (const f of c.finds) {
        if (findIds.has(f.id)) out.push(`${w}: duplicate find ${f.id}`);
        findIds.add(f.id);
        if (!typeIds.has(f.type))
          out.push(`${w}: find ${f.id} has unknown type ${f.type}`);
        if (!site.functions.includes(f.func))
          out.push(`${w}: find ${f.id} has unlisted function ${f.func}`);
        if (f.intrusive && f.residual)
          out.push(`${w}: find ${f.id} cannot be both intrusive and residual`);
      }
      // An intrusive find must be a real trap: it would move the terminus post quem.
      for (const f of c.finds.filter((x) => x.intrusive)) {
        const naive = tpq(c.finds, site.types);
        const honest = trueTpq(c, site.types);
        if (
          !naive ||
          naive.id === honest?.id ||
          naive.from >= (honest?.from ?? Infinity)
        )
          out.push(
            `${w}: intrusive find ${f.id} does not change the TPQ of ${c.id}`,
          );
      }
    }
    const cyc = findCycle(truthEdges(u.contexts));
    if (cyc)
      out.push(
        `${w}: unit ${u.id} has a stratigraphic cycle ${cyc.join(" > ")}`,
      );
    if (!u.fixed && !site.survey.candidates.some((k) => k.unit === u.id))
      out.push(`${w}: unit ${u.id} cannot be opened from the survey`);
  }
  if (!site.units.some((u) => u.fixed))
    out.push(`${w}: needs a fixed (supervisor's) unit`);
  for (const k of site.survey.candidates)
    if (!site.units.some((u) => u.id === k.unit))
      out.push(`${w}: candidate ${k.id} opens unknown unit ${k.unit}`);
  // Samples.
  const cl = closure(truthEdges(ctxs));
  for (const s of site.samples) {
    if (!ids.has(s.context) || !ids.has(s.constrains))
      out.push(`${w}: sample ${s.id} refers to an unknown context`);
    if (s.method === "radiocarbon" && (!s.c14 || !s.curve))
      out.push(`${w}: radiocarbon sample ${s.id} needs c14 and curve`);
    if (s.method !== "radiocarbon" && !s.age)
      out.push(`${w}: sample ${s.id} needs an age`);
    if (s.curve && s.curve !== site.curve)
      out.push(
        `${w}: sample ${s.id} uses ${s.curve}, but the site's hemisphere needs ${site.curve}`,
      );
  }
  // Event dates must respect superposition (with tolerance for their errors).
  const events = site.samples.filter((s) => s.kind === "event");
  for (const a of events)
    for (const b of events) {
      if (a === b) continue;
      if (cl.get(a.constrains)?.has(b.constrains)) {
        const ea = a.c14
          ? envelope(calibrate(a.c14[0], a.c14[1], a.curve!).hpd95)[1]
          : a.age![0] - 2 * a.age![1];
        const eb = b.c14
          ? envelope(calibrate(b.c14[0], b.c14[1], b.curve!).hpd95)[0]
          : b.age![0] + 2 * b.age![1];
        if (ea > eb + 50)
          out.push(
            `${w}: event sample ${a.id} (on later ${a.constrains}) is older than ${b.id} (on earlier ${b.constrains})`,
          );
      }
    }
  // Each kind of constraint should appear at least once, so the lesson is complete.
  for (const k of ["event", "min", "max"])
    if (!site.samples.some((s) => s.kind === k))
      out.push(`${w}: no "${k}" sample`);
  // Analysis.
  for (const e of site.env) {
    for (const col of e.columns)
      if (!ids.has(col))
        out.push(`${w}: env ${e.id} column ${col} is not a context`);
    for (const r of e.rows)
      if (r.values.length !== e.columns.length)
        out.push(`${w}: env ${e.id} row ${r.label} length mismatch`);
    if (!/composite|teaching/i.test(e.label))
      out.push(`${w}: env ${e.id} must be labelled as composite teaching data`);
    if (!e.statements.some((s) => s.truth === "silent"))
      out.push(
        `${w}: env ${e.id} needs a statement the evidence cannot decide`,
      );
  }
  const r = site.recon;
  if (
    !r.fragments.some((f) => f.belongs) ||
    !r.fragments.some((f) => !f.belongs)
  )
    out.push(
      `${w}: reconstruction needs fragments that belong and that do not`,
    );
  if (!r.measure.choices.includes(r.measure.answer))
    out.push(`${w}: reconstruction answer not among choices`);
  if (!ids.has(r.context)) out.push(`${w}: reconstruction context unknown`);
  for (const s of site.spatial.sameAs)
    if (!ids.has(s.ctx) || !ids.has(s.answer))
      out.push(`${w}: spatial sameAs refers to unknown contexts`);
  for (const s of site.spatial.statements)
    for (const u of s.needs || [])
      if (!site.units.some((x) => x.id === u))
        out.push(`${w}: spatial statement needs unknown unit ${u}`);
  for (const d of site.dilemmas) {
    for (const k of d.cites)
      if (!keys.has(k)) out.push(`${w}: dilemma ${d.id} cites unknown ${k}`);
    for (const o of d.options)
      for (const c of [...(o.preserve || []), ...(o.blocks || [])])
        if (!ids.has(c))
          out.push(`${w}: dilemma ${d.id} option ${o.id} names unknown ${c}`);
    if (d.options.length < 2)
      out.push(`${w}: dilemma ${d.id} needs a real choice`);
  }
  for (const k of site.looted.cites)
    if (!keys.has(k)) out.push(`${w}: looted find cites unknown ${k}`);
  if (site.looted.tests.length < 3)
    out.push(`${w}: looted find needs at least three tests`);
  for (const o of site.interpretation.options) {
    const [lo, hi] = o.band;
    if (lo < 0 || hi > 100 || lo > hi)
      out.push(`${w}: interpretation ${o.id} has a bad band`);
  }
  if (site.interpretation.options.length < 3)
    out.push(`${w}: needs at least three competing interpretations`);
  return out;
}

export function validateModel(m: SimModel): string[] {
  const out: string[] = [];
  const w = `model ${m.id}`;
  if (m.label.kind !== "simplified-model" || !/model/i.test(m.label.text))
    out.push(`${w}: must be labelled as a simplified model`);
  checkCitations(w, m.citations, out, 3);
  const keys = new Set(m.citations.map((c) => c.key));
  for (const f of m.occurred) {
    if (!STATUSES.includes(f.status))
      out.push(`${w}: fact ${f.id} has bad status`);
    if (!f.cites.length) out.push(`${w}: fact ${f.id} cites nothing`);
    for (const k of f.cites)
      if (!keys.has(k)) out.push(`${w}: fact ${f.id} cites unknown ${k}`);
  }
  for (const p of m.presets)
    for (const k of p.cites)
      if (!keys.has(k)) out.push(`${w}: preset ${p.id} cites unknown ${k}`);
  if (m.record)
    for (const k of m.record.cites)
      if (!keys.has(k)) out.push(`${w}: record cites unknown ${k}`);
  if (
    !m.model.length ||
    !m.counterfactuals.length ||
    !m.assumptions.length ||
    !m.occurred.length
  )
    out.push(
      `${w}: must state what occurred, the model, counterfactuals and assumptions`,
    );
  for (const p of m.params) {
    const d = m.defaults[p.id];
    if (d === undefined || d < p.min || d > p.max)
      out.push(`${w}: default for ${p.id} out of range`);
    for (const pr of m.presets) {
      const v = pr.values[p.id];
      if (v === undefined || v < p.min || v > p.max)
        out.push(`${w}: preset ${pr.id} value for ${p.id} out of range`);
    }
  }
  const kinds = new Set(m.investigation.map((s) => s.kind));
  for (const k of ["question", "predict", "run", "compare", "reflect"])
    if (!kinds.has(k as never))
      out.push(`${w}: investigation lacks a ${k} step`);
  for (const s of m.investigation) {
    if (s.preset && !m.presets.some((p) => p.id === s.preset))
      out.push(`${w}: step ${s.title} uses unknown preset ${s.preset}`);
    for (const p of s.presets || [])
      if (!m.presets.some((x) => x.id === p))
        out.push(`${w}: step ${s.title} compares unknown preset ${p}`);
    if (
      s.kind === "predict" &&
      !s.judge &&
      !(s.metric && s.choices?.every((c) => c.apply))
    )
      out.push(`${w}: predict step needs a judge or metric with choices`);
    if (s.kind === "reflect" && !(s.limits && s.limits.length >= 3))
      out.push(`${w}: reflect step needs at least three limits`);
  }
  if (
    !/proof|prove|cannot show|does not show|cannot tell/i.test(
      [
        m.label.text,
        ...m.assumptions,
        ...m.investigation.flatMap(
          (s) => s.limits?.map((l) => l.response) || [],
        ),
      ].join(" "),
    )
  ) {
    out.push(`${w}: must warn that a model is not proof of causation`);
  }
  return out;
}

export function validateDataset(d: Dataset): string[] {
  const out: string[] = [];
  const w = `dataset ${d.id}`;
  checkCitations(w, d.citations, out, 2);
  const keys = new Set(d.citations.map((c) => c.key));
  checkClaims(w, d.claims, keys, out);
  if (d.label.kind === "real-data") {
    if (!/CC BY|licen[cs]e/i.test(d.licence))
      out.push(`${w}: real data needs a licence`);
    if (!d.provenance.trim()) out.push(`${w}: real data needs provenance`);
    if (!/^Real data/.test(d.label.text))
      out.push(`${w}: label must start "Real data"`);
  } else if (d.label.kind === "simulated-data") {
    if (!/^Simulated data\./.test(d.label.text))
      out.push(`${w}: simulated data must be labelled "Simulated data."`);
  } else out.push(`${w}: bad label kind`);
  for (const c of d.controls) {
    if (
      c.kind !== "toggle" &&
      (c.min === undefined || c.max === undefined) &&
      !c.options
    )
      out.push(`${w}: control ${c.id} needs a range or options`);
    if (c.kind === "slider" && (c.default < c.min! || c.default > c.max!))
      out.push(`${w}: control ${c.id} default out of range`);
  }
  const state = Object.fromEntries(d.controls.map((c) => [c.id, c.default]));
  const plot = d.compute(state);
  if (
    !plot.series.length ||
    plot.series.some((s) =>
      s.points.some(
        ([x, y]) => !Number.isFinite(x) || (y !== null && !Number.isFinite(y)),
      ),
    )
  )
    out.push(`${w}: default plot has bad values`);
  for (const s of d.steps) {
    for (const u of s.uses || [])
      if (!d.controls.some((c) => c.id === u))
        out.push(`${w}: step ${s.title} uses unknown control ${u}`);
    for (const it of s.items || [])
      if (!["true", "false", "cannot tell"].includes(it.truth))
        out.push(`${w}: step ${s.title} item has bad truth`);
  }
  if (
    !d.steps.some((s) => s.kind === "question") ||
    !d.steps.some((s) => s.kind === "reflect")
  )
    out.push(`${w}: investigation needs a question and a reflection`);
  if (
    !d.steps.some((s) => (s.items || []).some((i) => i.truth === "cannot tell"))
  )
    out.push(`${w}: needs at least one statement the data cannot decide`);
  return out;
}

export function validateLabs(): string[] {
  const out: string[] = [];
  const ids = new Set<string>();
  for (const x of [
    ...SITES.map((s) => `dig:${s.id}`),
    ...MODELS.map((m) => `sim:${m.id}`),
    ...DATASETS.map((d) => `data:${d.id}`),
  ]) {
    if (ids.has(x)) out.push(`duplicate lab ${x}`);
    ids.add(x);
  }
  SITES.forEach((s) => out.push(...validateSite(s)));
  MODELS.forEach((m) => out.push(...validateModel(m)));
  DATASETS.forEach((d) => out.push(...validateDataset(d)));
  return out;
}
