import type { Investigation } from './types';
import { InvestigationController, linkKey } from './controller';

const CHARS = /^[\p{L}\p{N}\p{P}\p{Zs}\p{Sc}\p{Sm}°′″·×–—…‘’“”«»]*$/u;

function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
}

/** Structural checks plus a solvability simulation. Returns error strings. */
export function validateInvestigation(q: Investigation): string[] {
  const errs: string[] = [];
  const Q = `investigation ${q.id}`;
  const ids = new Set<string>();
  const claim = (id: string, where: string) => {
    if (ids.has(id)) errs.push(`${Q}: duplicate id ${id} (${where})`);
    ids.add(id);
  };
  q.sources.forEach((s) => claim(s.id, 'source'));
  q.clues.forEach((c) => claim(c.id, 'clue'));
  q.characters.forEach((c) => claim(c.id, 'character'));
  q.hypotheses.forEach((h) => claim(h.id, 'hypothesis'));
  q.breakthroughs.forEach((b) => claim(b.id, 'breakthrough'));
  q.deductions.forEach((d) => claim(d.id, 'deduction'));
  q.claims.forEach((c) => claim(c.id, 'claim'));
  claim(q.transfer.source.id, 'transfer source');

  const learnable = new Set([...q.sources.map((s) => s.id), ...q.clues.map((c) => c.id), ...q.breakthroughs.map((b) => b.id), ...q.deductions.map((d) => d.id)]);
  const anchors = new Set(['spawn', 'archive-door', ...q.anchors.map((a) => a.id)]);
  const claimIds = new Set(q.claims.map((c) => c.id));
  const relKeys = new Set(q.relations.map((r) => linkKey(r.a, r.b, r.type)));
  const condOk = (id: string) => learnable.has(id) || relKeys.has(id) || id === 'seminar' || id === 'transfer';

  // references
  for (const c of q.characters) {
    if (!anchors.has(c.anchor)) errs.push(`${Q}: ${c.id} stands at unknown anchor ${c.anchor}`);
    if (!c.brief || !c.shrug || !c.greeting.length) errs.push(`${Q}: ${c.id} needs brief, shrug and greeting`);
    for (const t of c.topics) {
      (t.requires || []).forEach((r) => !condOk(r) && errs.push(`${Q}: topic ${c.id}/${t.id} requires unknown ${r}`));
      (t.gives || []).forEach((g) => !learnable.has(g) && errs.push(`${Q}: topic ${c.id}/${t.id} gives unknown ${g}`));
    }
    for (const p of c.present) {
      if (!q.sources.some((s) => s.id === p.source)) errs.push(`${Q}: ${c.id} reacts to unknown source ${p.source}`);
      (p.gives || []).forEach((g) => !learnable.has(g) && errs.push(`${Q}: present ${c.id}/${p.source} gives unknown ${g}`));
    }
  }
  for (const h of q.hotspots) {
    if (!anchors.has(h.anchor)) errs.push(`${Q}: hotspot at unknown anchor ${h.anchor}`);
    (h.gives || []).forEach((g) => !learnable.has(g) && errs.push(`${Q}: hotspot ${h.anchor} gives unknown ${g}`));
    (h.requires || []).forEach((r) => !condOk(r) && errs.push(`${Q}: hotspot ${h.anchor} requires unknown ${r}`));
  }
  for (const s of q.sources) {
    if (!s.provenance || !s.text || !s.creator || !s.date) errs.push(`${Q}: source ${s.id} needs creator, date, provenance and text`);
    if (s.authenticity === 'composite' && !/modelled on/i.test(s.translation || '')) errs.push(`${Q}: composite ${s.id} must say what it is "modelled on" in translation`);
    if (s.authenticity === 'authentic-verbatim' && !s.translation) errs.push(`${Q}: verbatim ${s.id} must name its translation`);
    if (!s.probes.length) errs.push(`${Q}: source ${s.id} needs at least one probe`);
    (s.claims || []).forEach((c) => !claimIds.has(c) && errs.push(`${Q}: source ${s.id} cites unknown claim ${c}`));
    s.probes.forEach((p) => (p.gives || []).forEach((g) => !learnable.has(g) && errs.push(`${Q}: probe ${s.id}/${p.id} gives unknown ${g}`)));
  }
  for (const r of q.relations) {
    if (!q.sources.some((s) => s.id === r.a)) errs.push(`${Q}: relation from unknown source ${r.a}`);
    if (!q.sources.some((s) => s.id === r.b) && !q.hypotheses.some((h) => h.id === r.b)) errs.push(`${Q}: relation to unknown ${r.b}`);
    if (!r.why) errs.push(`${Q}: relation ${r.a}→${r.b} needs why`);
  }
  for (const b of q.breakthroughs) {
    if (!b.when.length) errs.push(`${Q}: breakthrough ${b.id} has no conditions`);
    b.when.forEach((w) => !condOk(w) && errs.push(`${Q}: breakthrough ${b.id} waits on unknown ${w}`));
    (b.resolves || []).forEach((r) => !q.sketchRegions.includes(r) && errs.push(`${Q}: breakthrough ${b.id} resolves unknown region ${r}`));
  }
  for (const d of q.deductions) {
    const n = (d.template.match(/\{\d+\}/g) || []).length;
    if (n !== d.blanks.length) errs.push(`${Q}: deduction ${d.id} has ${n} blanks in text but ${d.blanks.length} defined`);
    d.blanks.forEach((b, i) =>
      b.accept.forEach((a) => {
        const c = q.clues.find((x) => x.id === a);
        if (!c) errs.push(`${Q}: deduction ${d.id} blank ${i} accepts unknown clue ${a}`);
        else if (c.category !== b.category) errs.push(`${Q}: deduction ${d.id} blank ${i} accepts ${a} of category ${c.category}, not ${b.category}`);
      }),
    );
  }
  for (const c of q.claims) {
    if (!c.sources.length && c.status !== 'fiction') errs.push(`${Q}: claim ${c.id} has no sources`);
    c.sources.forEach((s) => (!s.author || !s.work || !s.year) && errs.push(`${Q}: claim ${c.id} has an incomplete citation`));
  }
  if (q.seminar.positions.filter((p) => p.defensible).length < 1) errs.push(`${Q}: seminar needs a defensible position`);
  if (q.seminar.rounds.length < 3) errs.push(`${Q}: seminar needs ≥3 rounds`);
  q.seminar.rounds.forEach((r, i) => {
    if (!r.responses.some((x) => x.quality === 2)) errs.push(`${Q}: seminar round ${i} has no strong response`);
    r.responses.forEach((x, k) => (x.move === 'dismiss' || x.move === 'restate') && x.quality > 0 && errs.push(`${Q}: seminar round ${i} response ${k} rewards ${x.move}`));
    if (r.evidence && !q.sources.some((s) => s.id === r.evidence)) errs.push(`${Q}: seminar round ${i} cites unknown source`);
  });
  if (q.transfer.nextStep.filter((x) => x.best).length !== 1) errs.push(`${Q}: transfer needs exactly one best next step`);
  if (!q.apparatus.established.length || !q.apparatus.fictional.length) errs.push(`${Q}: apparatus must list established and fictional elements`);
  for (const s of strings(q)) if (!CHARS.test(s)) errs.push(`${Q}: unsupported characters in "${s.slice(0, 40)}…"`);

  // solvability: an omniscient player who tries everything available
  const ctl = new InvestigationController(q);
  for (let pass = 0; pass < 60; pass++) {
    const before = ctl.s.known.length + ctl.s.links.length + ctl.s.solved.length;
    q.hotspots.filter((h) => ctl.knowsAll(h.requires)).forEach((h) => ctl.learn(h.gives));
    for (const c of q.characters) {
      ctl.topicsFor(c.id).forEach((t) => ctl.ask(c.id, t.id));
      c.present.filter((p) => ctl.knows(p.source)).forEach((p) => ctl.present(c.id, p.source));
    }
    ctl.knownSources().forEach((s) => s.probes.forEach((p) => ctl.probe(s.id, p.id)));
    q.relations.filter((r) => ctl.knows(r.a) && (ctl.knows(r.b) || q.hypotheses.some((h) => h.id === r.b))).forEach((r) => ctl.link(r.a, r.b, r.type));
    for (const d of ctl.deductionsAvailable()) {
      const pick = d.blanks.map((b) => b.accept.find((a) => ctl.knows(a)) || null);
      if (pick.every(Boolean)) {
        pick.forEach((p, i) => ctl.setBlank(d.id, i, p));
        ctl.checkDeduction(d.id);
      }
    }
    if (ctl.s.known.length + ctl.s.links.length + ctl.s.solved.length === before) break;
  }
  q.breakthroughs.filter((b) => !ctl.knows(b.id)).forEach((b) => errs.push(`${Q}: breakthrough ${b.id} is unreachable`));
  q.deductions.filter((d) => !ctl.s.solved.includes(d.id)).forEach((d) => errs.push(`${Q}: deduction ${d.id} is unsolvable`));
  q.goals.filter((g) => g.done !== 'seminar' && g.done !== 'transfer' && !ctl.knows(g.done)).forEach((g) => errs.push(`${Q}: goal "${g.text}" is unreachable`));
  return errs;
}
