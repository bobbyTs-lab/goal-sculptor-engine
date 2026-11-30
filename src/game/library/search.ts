/**
 * Catalogue search: folded, stemmed, synonym-aware, with facets.
 *
 * A query is split into concepts. A concept is a synonym group found in the
 * query ("quipu" → khipu, quipu) or a single word. A record matches when it
 * matches every concept; each concept matches through any of its forms.
 */
import type { CatRecord, Catalogue, RecordType } from './catalogue';
import { overlaps } from './dates';
import { SYN_INDEX, type SynonymGroup } from './synonyms';
import { isStop, stem, words } from './text';

export interface Filters {
  types?: RecordType[];
  repository?: string[];
  creator?: string[];
  collection?: string[];
  docType?: string[];
  subject?: string[];
  fn?: string[];
  region?: string[];
  age?: number[];
  alt?: string[];
  from?: number | null;
  to?: number | null;
  /** 'covers' (period concerned, default) or 'made' (date of creation). */
  dateBy?: 'covers' | 'made';
}

export interface Concept {
  /** What the player typed for this concept. */
  typed: string;
  /** Alternative forms, each a stemmed word sequence. */
  forms: string[][];
  group?: SynonymGroup;
}

export interface Hit {
  rec: CatRecord;
  score: number;
  /** Concepts matched only through an alternative form. */
  viaAlt: string[];
}

const FIELDS: { key: string; weight: number; get: (r: CatRecord) => string }[] = [
  {
    key: 'title',
    weight: 8,
    get: (r) => [r.title, ...r.altTitles].join(' '),
  },
  { key: 'creator', weight: 6, get: (r) => r.creator || '' },
  {
    key: 'meta',
    weight: 3,
    get: (r) => [r.collection, r.repository, r.place, r.translation, r.docType, r.fn, ...r.subjects, ...r.regions].filter(Boolean).join(' '),
  },
  { key: 'summary', weight: 2, get: (r) => r.summary },
  {
    key: 'body',
    weight: 1,
    get: (r) => r.sections.map((s) => s.text).join(' '),
  },
];

type Indexed = { rec: CatRecord; fields: string[][] };
const cache = new WeakMap<Catalogue, Indexed[]>();

const toks = (s: string) => words(s).map(stem);

function index(cat: Catalogue): Indexed[] {
  let ix = cache.get(cat);
  if (!ix) {
    ix = cat.records.map((rec) => ({
      rec,
      fields: FIELDS.map((f) => toks(f.get(rec))),
    }));
    cache.set(cat, ix);
  }
  return ix;
}

/** Split a query into concepts, recognising synonym phrases first. */
export function parseQuery(q: string, useSynonyms = true): Concept[] {
  const ws = words(q);
  const out: Concept[] = [];
  let i = 0;
  while (i < ws.length) {
    let matched: (typeof SYN_INDEX)[number] | undefined;
    if (useSynonyms) {
      for (const s of SYN_INDEX) {
        if (s.seq.length && s.seq.every((w, j) => ws[i + j] === w)) {
          matched = s;
          break;
        }
      }
    }
    if (matched) {
      const forms = matched.group.terms.map((t) => toks(t)).filter((f) => f.length);
      out.push({
        typed: ws.slice(i, i + matched.seq.length).join(' '),
        forms,
        group: matched.group,
      });
      i += matched.seq.length;
      continue;
    }
    const w = ws[i];
    i++;
    if (isStop(w)) continue;
    out.push({ typed: w, forms: [[stem(w)]] });
  }
  return out;
}

function seqAt(field: string[], form: string[], prefixLast: boolean): boolean {
  outer: for (let i = 0; i + form.length <= field.length; i++) {
    for (let j = 0; j < form.length; j++) {
      const f = field[i + j];
      const want = form[j];
      const last = j === form.length - 1;
      if (f === want) continue;
      if (last && prefixLast && want.length >= 3 && f.startsWith(want)) continue;
      continue outer;
    }
    return true;
  }
  return false;
}

/** Best weight with which a concept matches a record (0 = no match). */
function matchConcept(ix: Indexed, c: Concept, prefix: boolean): { w: number; alt: boolean } {
  const typed = toks(c.typed).join(' ');
  let bestTyped = 0;
  let bestAlt = 0;
  for (const form of c.forms) {
    const isTyped = !c.group || form.join(' ') === typed;
    for (let k = 0; k < FIELDS.length; k++) {
      const w = FIELDS[k].weight * (isTyped ? 1 : 0.85);
      if (w <= (isTyped ? bestTyped : bestAlt)) continue;
      if (seqAt(ix.fields[k], form, prefix)) {
        if (isTyped) bestTyped = w;
        else bestAlt = w;
      }
    }
  }
  // A typed phrase also matches when all its words occur, in any order.
  if (!bestTyped && c.group && typed.includes(' ')) {
    const tw = typed.split(' ').filter((w) => !isStop(w));
    const all = ix.fields.flat();
    if (tw.every((w) => all.includes(w))) bestTyped = 0.7;
  }
  return {
    w: Math.max(bestTyped, bestAlt),
    alt: bestTyped === 0 && bestAlt > 0,
  };
}

function passes(r: CatRecord, f: Filters, skip?: keyof Filters): boolean {
  const has = <T>(key: keyof Filters, vals: T[] | undefined, test: (v: T) => boolean) => key === skip || !vals?.length || vals.some(test);
  if (!has('types', f.types, (t) => r.type === t)) return false;
  if (!has('repository', f.repository, (v) => (r.repository || '—') === v)) return false;
  if (!has('creator', f.creator, (v) => r.creator === v)) return false;
  if (!has('collection', f.collection, (v) => r.collection === v)) return false;
  if (!has('docType', f.docType, (v) => r.docType === v)) return false;
  if (!has('subject', f.subject, (v) => r.subjects.includes(v))) return false;
  if (!has('fn', f.fn, (v) => (r.fn || '—') === v)) return false;
  if (!has('region', f.region, (v) => r.regions.includes(v as never))) return false;
  if (!has('age', f.age, (v) => r.ages.includes(v))) return false;
  if (!has('alt', f.alt, (v) => r.alt.includes(v))) return false;
  if (skip !== 'from' && (f.from != null || f.to != null)) {
    const range = f.dateBy === 'made' ? r.made : r.covers || r.made;
    if (!overlaps(range, f.from, f.to)) return false;
  }
  return true;
}

export interface SearchResult {
  hits: Hit[];
  concepts: Concept[];
  facets: Record<string, { value: string; count: number }[]>;
}

const FACET_KEYS: {
  key: keyof Filters;
  get: (r: CatRecord) => (string | number)[];
}[] = [
  { key: 'types', get: (r) => [r.type] },
  { key: 'repository', get: (r) => [r.repository || '—'] },
  { key: 'creator', get: (r) => (r.creator ? [r.creator] : []) },
  { key: 'collection', get: (r) => [r.collection] },
  { key: 'docType', get: (r) => [r.docType] },
  { key: 'subject', get: (r) => r.subjects },
  { key: 'fn', get: (r) => [r.fn || '—'] },
  { key: 'region', get: (r) => r.regions },
  { key: 'age', get: (r) => r.ages },
  { key: 'alt', get: (r) => r.alt },
];

/**
 * Search the catalogue. `visible` hides records the player has not yet
 * earned (investigation sources not yet found, held-out documents).
 */
export function search(cat: Catalogue, query: string, filters: Filters = {}, opts: { synonyms?: boolean; visible?: (r: CatRecord) => boolean } = {}): SearchResult {
  const useSyn = opts.synonyms !== false;
  const concepts = parseQuery(query, useSyn);
  const ix = index(cat).filter((x) => !opts.visible || opts.visible(x.rec));
  const prefix = !/\s$/.test(query);
  const matched: Hit[] = [];
  for (const x of ix) {
    let score = 0;
    const viaAlt: string[] = [];
    let ok = true;
    for (let i = 0; i < concepts.length; i++) {
      const c = concepts[i];
      const m = matchConcept(x, c, prefix && i === concepts.length - 1);
      if (!m.w) {
        ok = false;
        break;
      }
      score += m.w;
      if (m.alt) viaAlt.push(c.typed);
    }
    if (!ok) continue;
    if (!concepts.length) score = 1;
    matched.push({ rec: x.rec, score, viaAlt });
  }
  const facets: SearchResult['facets'] = {};
  for (const fk of FACET_KEYS) {
    const counts = new Map<string, number>();
    for (const h of matched) {
      if (!passes(h.rec, filters, fk.key)) continue;
      for (const v of fk.get(h.rec)) counts.set(String(v), (counts.get(String(v)) || 0) + 1);
    }
    const rows = [...counts.entries()].map(([value, count]) => ({
      value,
      count,
    }));
    facets[fk.key] = fk.key === 'age' ? rows.sort((a, b) => Number(a.value) - Number(b.value)) : rows.sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
  }
  const TYPE_ORDER: Record<RecordType, number> = {
    source: 0,
    case: 1,
    evidence: 2,
    composite: 3,
    study: 4,
    work: 5,
    scholar: 6,
    claim: 7,
    fiction: 8,
    codex: 9,
  };
  const hits = matched
    .filter((h) => passes(h.rec, filters))
    .sort((a, b) => b.score - a.score || TYPE_ORDER[a.rec.type] - TYPE_ORDER[b.rec.type] || (a.rec.ages[0] || 0) - (b.rec.ages[0] || 0) || a.rec.title.localeCompare(b.rec.title));
  return { hits, concepts, facets };
}
