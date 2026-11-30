/**
 * Reference shelves, assembled from the catalogue and the Ages' own content:
 * chronologies, historiographical essays, biographies, primary-source
 * collections and reading lists. Nothing here adds facts; it arranges them.
 */
import type { Age, DebateStation, SeminarStation } from '../content/types';
import type { CatRecord, Catalogue } from './catalogue';
import { ageLabel, isDocument } from './catalogue';
import { fmtRange, parseDateRange } from './dates';
import { fold } from './text';

/* ------------------------------ chronologies ------------------------------ */

export interface ChronoItem {
  sort: number;
  when: string;
  label: string;
  id?: string;
  kind: string;
}

export function chronology(cat: Catalogue, age: Age, visible: (r: CatRecord) => boolean = () => true): ChronoItem[] {
  const items: ChronoItem[] = [];
  for (const r of cat.records) {
    if (!r.ages.includes(age.num) || !r.made || !visible(r)) continue;
    // Primary sources only: scholarship is later, and composites and fiction are not events.
    if (r.type !== 'source' && r.type !== 'evidence' && r.type !== 'case') continue;
    if (r.investigation && r.collection.startsWith('Held-out')) continue;
    // Scholarship published long after the Age is not part of its chronology.
    if (r.type === 'evidence' && r.docType === 'Scholarly finding') continue;
    const ageRange = parseDateRange(age.span);
    if (ageRange && r.made.from > ageRange.to + 50 && r.type === 'evidence') continue;
    items.push({
      sort: r.made.from,
      when: r.date || fmtRange(r.made),
      label: r.title,
      id: r.id,
      kind: r.type === 'source' ? 'Source' : r.type === 'case' ? 'Investigation' : 'Evidence',
    });
  }
  for (const st of age.stations) {
    if (st.kind === 'challenge' && st.challenge.type === 'timeline') {
      for (const e of st.challenge.events)
        items.push({
          sort: e.year,
          when: e.when,
          label: e.label,
          kind: 'Timeline',
        });
    }
  }
  const seen = new Set<string>();
  return items
    .filter((i) => {
      const k = fold(i.label);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => a.sort - b.sort);
}

/* --------------------------- historiographical essays --------------------------- */

export interface EssayPart {
  kind: 'heading' | 'para' | 'scholars' | 'question';
  text?: string;
  scholars?: { name: string; work: string; year: number; id?: string }[];
}

export interface Essay {
  age: number;
  title: string;
  parts: EssayPart[];
  readings: string[];
}

function debateParts(cat: Catalogue, st: DebateStation | SeminarStation, label: string): EssayPart[] {
  const sch = [...st.scholars].sort((a, b) => a.year - b.year);
  const first = sch[0];
  const last = sch[sch.length - 1];
  const parts: EssayPart[] = [{ kind: 'heading', text: `${label}: ${st.title}` }, { kind: 'question', text: st.question }, ...st.briefing.slice(0, 2).map((t) => ({ kind: 'para' as const, text: t }))];
  if (first && last && first !== last)
    parts.push({
      kind: 'para',
      text: `The positions on these shelves run from ${first.name} (${first.year}) to ${last.name} (${last.year}). In order of publication:`,
    });
  parts.push({
    kind: 'scholars',
    scholars: sch.map((s) => ({
      name: s.name,
      work: s.work,
      year: s.year,
      id: cat.records.find((r) => r.type === 'scholar' && r.appearances.some((a) => a.ref === st.id && a.position === s.position))?.id,
    })),
  });
  parts.push(...st.synthesis.map((t) => ({ kind: 'para' as const, text: t })));
  return parts;
}

export function essay(cat: Catalogue, age: Age): Essay {
  const gate = age.stations.find((s): s is DebateStation => s.kind === 'debate');
  const sem = age.stations.find((s): s is SeminarStation => s.kind === 'seminar');
  const parts: EssayPart[] = [];
  const debates = [gate, sem].filter(Boolean).length;
  parts.push({
    kind: 'para',
    text: `${ageLabel(age.num)}, ${age.title} (${age.span}), is argued over on ${debates === 2 ? 'two fronts' : 'one front'} in the Archive. What follows gathers the Archive's own briefings and syntheses for ${debates === 2 ? 'each debate' : 'the debate'}, with the historians in the order they wrote.`,
  });
  if (gate) parts.push(...debateParts(cat, gate, "The Historian's Gate"));
  if (sem) parts.push(...debateParts(cat, sem, `Seminar (${sem.region})`));
  const readings = cat.records.filter((r) => r.type === 'work' && r.appearances.some((a) => a.age === age.num && /Reading list \(core\)/.test(a.role))).map((r) => r.id);
  return {
    age: age.num,
    title: `Historiography of ${age.title}`,
    parts,
    readings,
  };
}

/* ------------------------------ biographies ------------------------------ */

export function biographies(cat: Catalogue): CatRecord[] {
  const sur = (r: CatRecord) => {
    const lead = r.title
      .split(/,|&|\band\b/)[0]
      .replace(/\(.*?\)/g, '')
      .trim()
      .split(/\s+/);
    return fold(lead[lead.length - 1] || r.title);
  };
  return cat.records.filter((r) => r.type === 'scholar').sort((a, b) => sur(a).localeCompare(sur(b)));
}

/** A short biography in prose, built only from what the catalogue records. */
export function bioText(cat: Catalogue, r: CatRecord): string[] {
  const works = r.links.map((id) => cat.byId.get(id)).filter((w): w is CatRecord => !!w && w.type === 'work');
  const debates = [...new Set(r.appearances.map((a) => a.role.replace(/^[^:]+:\s*/, '')))];
  const ages = r.ages.map(ageLabel);
  const out: string[] = [];
  const team = /,|&| and /.test(r.title);
  out.push(
    `${r.title} ${team ? 'appear' : 'appears'} in the Archive in ${debates.length === 1 ? 'the debate' : `${debates.length} debates`} "${debates.join('", "')}"${ages.length ? ` (${ages.join(', ')})` : ''}.`,
  );
  if (works.length)
    out.push(
      `${works.length === 1 ? 'The work catalogued here is' : 'Works catalogued here:'} ${works
        .sort((a, b) => (a.made?.from || 0) - (b.made?.from || 0))
        .map((w) => `${w.title} (${w.date})`)
        .join('; ')}.`,
    );
  out.push('The Archive records the positions below as fair summaries. It holds no biographical dates for this entry; consult the works themselves and their reviews.');
  return out;
}

/* ----------------------- source collections and case files ----------------------- */

export interface CollectionShelf {
  name: string;
  records: CatRecord[];
}

/** Documents grouped by collection. A case file mixes kinds: group them with `byClass`. */
export function sourceCollections(cat: Catalogue, visible: (r: CatRecord) => boolean = () => true): CollectionShelf[] {
  const by = new Map<string, CatRecord[]>();
  for (const r of cat.records) {
    if (!isDocument(r) || !visible(r)) continue;
    const k = r.collection;
    by.set(k, [...(by.get(k) || []), r]);
  }
  return [...by.entries()]
    .map(([name, records]) => ({
      name,
      records: records.sort((a, b) => (a.made?.from || 0) - (b.made?.from || 0)),
    }))
    .sort((a, b) => {
      const ca = a.name.startsWith('Classic Archive') ? 1 : 0;
      const cb = b.name.startsWith('Classic Archive') ? 1 : 0;
      return ca - cb || a.name.localeCompare(b.name);
    });
}

const CLASS_ORDER = ['source', 'study', 'composite', 'fiction'] as const;
const CLASS_HEADING: Record<(typeof CLASS_ORDER)[number], string> = {
  source: 'Primary sources',
  study: 'Scholarship (secondary)',
  composite: 'Composite teaching documents (not real sources)',
  fiction: 'In-game fiction (not real works)',
};

/** A collection's documents, split by what they are, in a fixed order. */
export function byClass(records: CatRecord[]): { heading: string; records: CatRecord[] }[] {
  return CLASS_ORDER.map((c) => ({ heading: CLASS_HEADING[c], records: records.filter((r) => r.type === c) })).filter((g) => g.records.length);
}

/* ------------------------------ reading lists ------------------------------ */

export function readingList(cat: Catalogue, ageNum?: number): { level: string; works: CatRecord[] }[] {
  const levels = [
    ['Start here', 'start here'],
    ['Core', 'core'],
    ['Specialist', 'specialist'],
  ];
  return levels.map(([label, key]) => ({
    level: label,
    works: cat.records
      .filter((r) => r.type === 'work' && r.appearances.some((a) => a.role === `Reading list (${key})` && (ageNum == null || a.age === ageNum)))
      .sort((a, b) => (a.ages[0] || 0) - (b.ages[0] || 0) || (a.made?.from || 0) - (b.made?.from || 0)),
  }));
}
