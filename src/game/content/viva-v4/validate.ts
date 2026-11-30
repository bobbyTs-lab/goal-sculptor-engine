import { badChars } from '../validate';
import { FORMS, STAGE_ORDER, ALL_FORMS } from './bank';
import { COMMITTEE } from './committee';
import { CRITERIA, autoScore, anchorsIn } from './rubric';
import { RUNGS, diagramContext, movePoints } from './scoring';
import { contextWords, knownFor } from './scholars';
import type { StageId, VivaForm, WrittenTask } from './types';

/** Content validator for the Viva's alternate forms. Returns a list of errors. */
export function validateViva(): string[] {
  const errs: string[] = [];
  const ids = new Set<string>();
  const id = (x: string, where: string) => {
    if (ids.has(x)) errs.push(`duplicate id ${x} (${where})`);
    ids.add(x);
  };

  for (const s of STAGE_ORDER) {
    const forms = FORMS[s] as VivaForm[];
    if (forms.length < 3) errs.push(`${s}: needs at least 3 alternate forms (has ${forms.length})`);
  }

  for (const f of ALL_FORMS) {
    const W = `${f.stage}/${f.id}`;
    id(f.id, W);
    if (!f.theme) errs.push(`${W}: missing theme`);
    if (!f.claims.length) errs.push(`${W}: needs a claim register`);
    for (const c of f.claims) {
      if (!c.text) errs.push(`${W}: empty claim`);
      if ((c.basis === 'web-search' || c.basis === 'scite') && !c.sources.length) errs.push(`${W}: claim "${c.text.slice(0, 40)}…" checked by ${c.basis} needs a source`);
      for (const src of c.sources) if (!src.author || !src.work || !(src.year >= 1500 && src.year <= 2026)) errs.push(`${W}: bad citation ${JSON.stringify(src)}`);
    }
    // font coverage for anything the overlay or canvas may draw
    const walk = (v: unknown, path: string) => {
      if (typeof v === 'string') {
        if (path.includes('pattern') || path.includes('unless')) return;
        const bad = badChars(v);
        if (bad.length) errs.push(`${W}: unsupported characters ${bad.join(' ')} in ${path}`);
      } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
      else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, `${path}.${k}`));
    };
    walk(f, f.id);
    if ('written' in f) checkWritten(f.written, f, errs);
    checkStage(f, errs);
  }
  return errs;
}

function checkWritten(w: WrittenTask, f: VivaForm, errs: string[]) {
  const W = `${f.id}/${w.id}`;
  if (!w.prompt) errs.push(`${W}: empty prompt`);
  if (!w.criteria.length) errs.push(`${W}: no criteria`);
  for (const c of w.criteria) if (!CRITERIA[c]) errs.push(`${W}: unknown criterion ${c}`);
  if (w.anchors.length < w.minAnchors + 1) errs.push(`${W}: needs more anchor groups than minAnchors`);
  if (w.minWords < 15 || w.maxWords <= w.minWords) errs.push(`${W}: bad word limits`);
  if (!w.models.length) errs.push(`${W}: needs a model answer`);
  for (const m of w.misconceptions) {
    try {
      new RegExp(m.pattern, 'iu');
      if (m.unless) new RegExp(m.unless, 'iu');
    } catch (e) {
      errs.push(`${W}: bad pattern ${m.id}: ${(e as Error).message}`);
    }
    if (!m.note) errs.push(`${W}: misconception ${m.id} needs a note`);
  }
  if (w.criteria.includes('comparison') && !(w.anchors.some((a) => a.kind === 'a') && w.anchors.some((a) => a.kind === 'b'))) errs.push(`${W}: comparison needs anchors of kind a and b`);
  if (w.criteria.includes('provenance') && !w.anchors.some((a) => a.kind === 'provenance')) errs.push(`${W}: provenance needs provenance anchors`);
  // Self-consistency: every model answer must pass the offline checks it is meant to exemplify.
  const known = knownFor(f);
  const ctx = contextWords(f);
  for (const [i, m] of w.models.entries()) {
    const r = autoScore(m, w, known, ctx);
    if (r.flags.length) errs.push(`${W}: model ${i + 1} trips offline flags ${r.flags.join(', ')}`);
    if (r.score < 0.75) errs.push(`${W}: model ${i + 1} scores only ${r.score.toFixed(2)} offline (${Object.entries(r.per).map(([k, v]) => `${k}=${v}`).join(' ')})`);
    // Stage I: a model answer must also pass the stricter checks against a diagram of every link the committee recognises
    if (f.stage === 'synthesis') {
      const rc = autoScore(m, w, known, ctx, diagramContext(f, f.links.map((l) => ({ a: l.a, b: l.b, type: l.types[0] }))));
      if (rc.flags.length || rc.score < 0.75) errs.push(`${W}: model ${i + 1} scores ${rc.score.toFixed(2)} against the full diagram (${Object.entries(rc.per).map(([k, v]) => `${k}=${v}`).join(' ')}) ${rc.flags.join(', ')}`);
    }
  }
}

/** Words that would let a candidate choose a defence reply by its label rather than by reading it. */
const MOVE_WORDS = /\b(concede\w*|qualif\w*|distinguish\w*|clarif\w*|dismiss\w*|counterexample\w*|restat\w*|hold firm)\b/i;

const covers = <T extends string>(xs: { accept: T[] }[], want: T[]) => want.every((w) => xs.some((x) => x.accept.length === 1 && x.accept[0] === w));

function checkStage(f: VivaForm, errs: string[]) {
  const W = `${f.stage}/${f.id}`;
  switch (f.stage) {
    case 'synthesis': {
      if (f.cards.length < 8) errs.push(`${W}: needs at least 8 cards`);
      const cards = new Set(f.cards.map((c) => c.id));
      if (cards.size !== f.cards.length) errs.push(`${W}: duplicate card ids`);
      for (const c of f.cards) if (c.x < 0 || c.x > 100 || c.y < 0 || c.y > 100) errs.push(`${W}: card ${c.id} off the board`);
      for (const c of f.cards) if (!c.terms?.length || !anchorsIn(`${c.label}. ${c.detail}`, [{ id: c.id, terms: c.terms }]).length) errs.push(`${W}: card ${c.id} needs terms that match its own label or detail`);
      for (const l of f.links) if (!cards.has(l.a) || !cards.has(l.b)) errs.push(`${W}: link ${l.a}→${l.b} names a missing card`);
      const core = f.links.filter((l) => l.status === 'core').length;
      if (f.need > core) errs.push(`${W}: needs ${f.need} core links but has ${core}`);
      if (!f.links.some((l) => l.status === 'contested')) errs.push(`${W}: should include a contested link`);
      const used = new Set(f.links.flatMap((l) => [l.a, l.b]));
      if (![...cards].some((c) => !used.has(c))) errs.push(`${W}: needs at least one distractor card`);
      break;
    }
    case 'sources': {
      const s = f.source;
      if (s.segments.length < 3) errs.push(`${W}: source needs at least 3 segments`);
      if (!s.translation) errs.push(`${W}: missing translation`);
      if (!s.citation.length) errs.push(`${W}: missing citation`);
      if (s.authenticity === 'authentic-paraphrase' && s.segments.some((x) => x.verbatim)) errs.push(`${W}: a paraphrased source cannot have verbatim segments`);
      if (s.authenticity === 'mixed' && !(s.segments.some((x) => x.verbatim) && s.segments.some((x) => !x.verbatim))) errs.push(`${W}: a mixed source needs verbatim and paraphrased segments`);
      if (s.authenticity === 'composite' && !/^Composite teaching document modelled on /.test(s.translation)) errs.push(`${W}: composite must say "Composite teaching document modelled on …"`);
      if (!/paraphrase|verbatim|Composite/i.test(s.translation)) errs.push(`${W}: translation must say whether it is verbatim or paraphrase`);
      if (f.statements.length < 5) errs.push(`${W}: needs at least 5 statements`);
      if (!covers(f.statements, ['establishes', 'suggests', 'cannot'])) errs.push(`${W}: statements must use all three bins`);
      break;
    }
    case 'authentication': {
      if (f.observations.length < 5) errs.push(`${W}: needs at least 5 observations`);
      if (!f.observations.some((o) => o.accept.length === 1 && o.accept[0] === 'decisive')) errs.push(`${W}: needs a decisive observation`);
      if (!f.observations.some((o) => o.accept.includes('consistent'))) errs.push(`${W}: needs an innocent observation`);
      if (f.authenticity === 'composite' && !/^Composite teaching document modelled on /.test(f.translation || '')) errs.push(`${W}: composite must say "Composite teaching document modelled on …"`);
      break;
    }
    case 'historiography': {
      if (f.claims4.length < 5) errs.push(`${W}: needs at least 5 claims`);
      if (!covers(f.claims4, ['a', 'b', 'both'])) errs.push(`${W}: claims must use a, b and both`);
      if (f.evidence.length < 4) errs.push(`${W}: needs at least 4 evidence cards`);
      if (!covers(f.evidence, ['a', 'b', 'neither'])) errs.push(`${W}: evidence must use a, b and neither`);
      for (const s of [...f.schools.a.scholars, ...f.schools.b.scholars]) if (!(s.year >= 1500 && s.year <= 2026)) errs.push(`${W}: bad scholar year`);
      break;
    }
    case 'method': {
      const needs = new Set(f.needs.map((n) => n.id));
      if (f.needs.length < 3) errs.push(`${W}: needs at least 3 needs`);
      if (f.tools.length < 6) errs.push(`${W}: needs at least 6 tools`);
      if (!f.tools.some((t) => t.distractor)) errs.push(`${W}: needs a distractor tool`);
      for (const t of f.tools) {
        if (!t.distractor && !t.serves.length) errs.push(`${W}: tool ${t.id} serves nothing`);
        for (const n of t.serves) if (!needs.has(n)) errs.push(`${W}: tool ${t.id} serves unknown need ${n}`);
        if (!t.limits.length) errs.push(`${W}: tool ${t.id} needs a limit`);
      }
      for (const n of needs) if (!f.tools.some((t) => t.serves.includes(n))) errs.push(`${W}: need ${n} cannot be met`);
      // the budget must allow at least three needs to be covered
      const ok = (function search(i: number, cost: number, cov: Set<string>): boolean {
        if (cov.size >= Math.min(3, needs.size)) return true;
        if (i >= f.tools.length) return false;
        const t = f.tools[i];
        if (cost + t.cost <= f.budget)
          for (const n of t.serves.length ? t.serves : ['']) {
            const c = new Set(cov);
            if (n) c.add(n);
            if (search(i + 1, cost + t.cost, c)) return true;
          }
        return search(i + 1, cost, cov);
      })(0, 0, new Set());
      if (!ok) errs.push(`${W}: the budget cannot cover three needs`);
      break;
    }
    case 'comparison': {
      if (f.statements.length < 6) errs.push(`${W}: needs at least 6 statements`);
      if (!covers(f.statements, ['a', 'b', 'both', 'false'])) errs.push(`${W}: statements must use a, b, both and false`);
      break;
    }
    case 'defence': {
      if (f.positions.length !== 3) errs.push(`${W}: needs 3 positions`);
      for (const p of f.positions) if (!p.revised) errs.push(`${W}: position ${p.id} needs a revised form`);
      if (f.objections.length !== 4) errs.push(`${W}: needs 4 objections`);
      const by = new Set(f.objections.map((o) => o.by));
      if (by.size !== 4) errs.push(`${W}: objections must come from four different examiners`);
      for (const o of f.objections) if (!COMMITTEE[o.by]) errs.push(`${W}: unknown examiner ${o.by}`);
      const pos = new Set(f.positions.flatMap((p) => [p.id, p.id + 'r']));
      const cards = new Set(f.cards.map((c) => c.id));
      for (const o of f.objections) {
        for (const h of o.hits) if (!pos.has(h)) errs.push(`${W}: objection hits unknown position ${h}`);
        for (const a of o.answers) if (!cards.has(a)) errs.push(`${W}: objection names unknown card ${a}`);
        const someoneSafe = f.positions.some((p) => !o.hits.includes(p.id));
        if (someoneSafe && !o.answers.length && !o.distinguish && !o.clarify) errs.push(`${W}: objection by ${o.by} cannot be answered by anyone it misses`);
      }
      for (const p of f.positions) if (!f.objections.some((o) => o.hits.includes(p.id))) errs.push(`${W}: position ${p.id} faces no sound objection`);
      for (const o of f.objections) {
        const O = `${W}/${o.by}`;
        if (o.replies.length < 4) errs.push(`${O}: needs at least 4 replies`);
        if (new Set(o.replies.map((r) => r.id)).size !== o.replies.length) errs.push(`${O}: duplicate reply ids`);
        for (const r of o.replies) {
          const needsCard = r.move === 'evidence' || r.move === 'counterexample';
          if (needsCard && !cards.has(r.card || '')) errs.push(`${O}/${r.id}: an evidence reply needs a card from the brief`);
          if (!needsCard && r.card) errs.push(`${O}/${r.id}: only evidence replies carry a card`);
          if (MOVE_WORDS.test(r.text)) errs.push(`${O}/${r.id}: reply text names a reasoning move`);
        }
        // every thesis the candidate might hold has a reply that meets the objection
        for (const p of pos) {
          const hit = o.hits.includes(p);
          const best = Math.max(...o.replies.map((r) => movePoints(hit, o, { move: r.move, card: r.card, revise: !p.endsWith('r') })));
          if (best < 2) errs.push(`${O}: no reply fully meets the objection for position ${p}`);
        }
        if (!o.replies.some((r) => r.move === 'concede' || r.move === 'qualify')) errs.push(`${O}: needs a reply that gives ground`);
      }
      if (f.cards.length < 5) errs.push(`${W}: needs at least 5 cards`);
      break;
    }
    case 'calibration': {
      if (f.statements.length !== 8) errs.push(`${W}: needs 8 statements`);
      for (const s of f.statements) {
        const idx = s.accept.map((a) => RUNGS.indexOf(a)).sort();
        if (idx.some((x, i) => i && x !== idx[i - 1] + 1)) errs.push(`${W}: ${s.id} accepts non-adjacent rungs`);
      }
      const used = new Set(f.statements.flatMap((s) => s.accept));
      if (used.size < 4) errs.push(`${W}: should use at least 4 rungs`);
      if (!used.has('established') || !used.has('unsupported')) errs.push(`${W}: should use both ends of the ladder`);
      break;
    }
  }
}

export const STAGE_IDS: StageId[] = STAGE_ORDER;
