import { AGES } from '../index';
import type { KnownScholars } from './rubric';
import type { Citation, VivaForm } from './types';
import { ALL_FORMS } from './bank';

/**
 * The scholars the Archive knows: every author in the v3 reading lists and
 * debates, and every scholar cited in the Viva's forms. A citation of a name
 * outside this list is unverifiable offline; a known name with a wrong year
 * is a misdating.
 */

const SPLIT = /\s*(?:,|&|\band\b|\bet al\.?|\(eds?\.\)|\(trans\.(?: and ed\.)?\))\s*/;
const PARTICLES = new Set(['de', 'da', 'del', 'van', 'von', 'le', 'la', 'du', 'di', 'ó', 'o']);

function addAuthor(map: KnownScholars, author: string, year?: number) {
  for (const part of author.split(SPLIT)) {
    const p = part.replace(/\b(ed|eds|trans)\.?$/i, '').trim();
    if (!p || !/\p{Lu}/u.test(p)) continue;
    const toks = p.split(/\s+/);
    const keys = new Set<string>();
    keys.add(toks[toks.length - 1].toLowerCase());
    // multi-word surnames: "Le Roy Ladurie", "Ward-Perkins", "Ó Gráda", "von Ranke"
    for (let i = 0; i < toks.length - 1; i++) if (PARTICLES.has(toks[i].toLowerCase()) || /^\p{Lu}\p{Ll}+$/u.test(toks[i])) keys.add(toks.slice(i).join(' ').toLowerCase());
    for (const k of keys) {
      if (k.length < 2) continue;
      const ys = map.get(k) || [];
      if (year && !ys.includes(year)) ys.push(year);
      map.set(k, ys);
    }
  }
}

function citationsOf(f: VivaForm): Citation[] {
  const out: Citation[] = [];
  for (const c of f.claims) out.push(...c.sources);
  if (f.stage === 'historiography') out.push(...f.schools.a.scholars, ...f.schools.b.scholars);
  if (f.stage === 'sources') out.push(...f.source.citation);
  return out;
}

let cache: KnownScholars | null = null;

export function knownScholars(): KnownScholars {
  if (cache) return cache;
  const map: KnownScholars = new Map();
  for (const a of AGES) {
    for (const r of a.readings) addAuthor(map, r.author, r.year);
    for (const s of a.stations) if (s.kind === 'debate' || s.kind === 'seminar') for (const x of s.scholars) addAuthor(map, x.name, x.year);
  }
  for (const f of ALL_FORMS) {
    for (const c of citationsOf(f)) addAuthor(map, c.author, c.year);
    if ('written' in f) for (const n of f.written.scholars || []) addAuthor(map, n);
  }
  cache = map;
  return map;
}

function materialText(f: VivaForm): string[] {
  const text: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === 'string') text.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => k !== 'models' && k !== 'claims' && k !== 'misconceptions' && walk(x));
  };
  walk(f);
  return text;
}

/**
 * The known scholars, plus the dates the material itself attaches to them
 * ("Henry A. Smith … 1887"), so that repeating the material is never taken
 * for a misdated citation.
 */
export function knownFor(f: VivaForm): KnownScholars {
  const base = knownScholars();
  const map: KnownScholars = new Map([...base].map(([k, v]) => [k, [...v]]));
  for (const t of materialText(f)) {
    const years = (t.match(/(?<!\d)(1[5-9]\d\d|20\d\d)(?!\d)/g) || []).map(Number);
    if (!years.length) continue;
    for (const w of t.match(/[\p{Lu}][\p{L}'-]+/gu) || []) {
      const k = w.toLowerCase();
      const ys = map.get(k);
      if (ys) for (const y of years) if (!ys.includes(y)) ys.push(y);
    }
  }
  return map;
}

/** Capitalised words in the material the candidate saw: places and events, not citations. */
export function contextWords(f: VivaForm): Set<string> {
  const text = materialText(f);
  const out = new Set<string>();
  for (const t of text) for (const w of t.match(/[\p{Lu}][\p{L}'-]+/gu) || []) out.add(w.toLowerCase());
  // Names of scholars are not context, even when the material mentions them.
  for (const k of knownScholars().keys()) out.delete(k);
  return out;
}
