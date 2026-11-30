/**
 * Citations and a BibTeX-like bibliography, built only from catalogue
 * records: nothing is cited that the catalogue does not hold.
 */
import type { CatRecord, Catalogue } from './catalogue';
import { isDocument, leadName, modelledOn } from './catalogue';
import { fold, words, isStop } from './text';

/** A readable citation in a Chicago-like style. */
export function citation(r: CatRecord): string {
  const b = r.bib;
  if (r.type === 'work' && b) {
    const t = b.kind === 'book' ? b.title : `"${b.title}"`;
    const c = b.container ? (b.kind === 'incollection' ? `, in ${b.container}` : `, ${b.container}`) : '';
    return `${b.authors}, ${t}${c} (${b.year}).`;
  }
  if (r.type === 'composite' || r.type === 'fiction') {
    const parts = [r.creator, `"${r.title}"`].filter(Boolean);
    const what = r.type === 'fiction' ? 'In-game fiction (CHRONICLE), not a real work' : 'Composite teaching document (CHRONICLE), not a real source';
    const basis = modelledOn(r.translation);
    return `${parts.join(', ')}. ${what}${basis ? `; modelled on ${basis}` : ''}.`;
  }
  if (isDocument(r)) {
    const parts = [r.creator, `"${r.title}"`, r.date].filter(Boolean);
    const tr = r.translation ? ` Translation: ${r.translation.replace(/\.+$/, '')}.` : '';
    const where = r.repository ? ` Held: ${r.repository}.` : '';
    return `${parts.join(', ')}.${tr}${where}`;
  }
  if (r.type === 'evidence') return `${r.creator ? r.creator + ', ' : ''}"${r.title}" (${r.place || ''}${r.date ? ', ' + r.date : ''}). CHRONICLE Casebook card.`;
  if (r.type === 'codex') return `CHRONICLE codex, "${r.title}".`;
  if (r.type === 'scholar') return `${r.title} (biographical file, CHRONICLE Library).`;
  if (r.type === 'claim') return `CHRONICLE claim register: "${r.title}" (${r.status}).`;
  return `${r.title}.`;
}

/** How a bibliography files a record. Composites and in-game fiction are not real sources. */
export type BibClass = 'primary' | 'secondary' | 'invented';

export const BIB_CLASS_LABEL: Record<BibClass, string> = {
  primary: 'Primary',
  secondary: 'Secondary',
  invented: 'Not a real source',
};

export function bibClassOf(r: CatRecord): BibClass {
  if (r.type === 'source') return 'primary';
  if (r.type === 'composite' || r.type === 'fiction') return 'invented';
  if (r.type === 'evidence') return r.docType !== 'Scholarly finding' && r.docType !== 'Data or measurement' ? 'primary' : 'secondary';
  return 'secondary';
}

export const isPrimary = (r: CatRecord): boolean => bibClassOf(r) === 'primary';

function bibKey(r: CatRecord, used: Set<string>): string {
  const who =
    fold(leadName(r.creator || r.title))
      .split(/\s+/)
      .pop() || 'anon';
  const yr = r.made ? String(r.made.from).replace('-', 'bce') : 'nd';
  const first = words(r.title).find((w) => !isStop(w) && w.length > 2) || 'item';
  let k = `${who.replace(/[^a-z0-9]/g, '')}${yr}${first}`;
  let i = 1;
  while (used.has(k)) k = `${k.replace(/_\d+$/, '')}_${++i}`;
  used.add(k);
  return k;
}

const bibEsc = (s: string) => s.replace(/[{}\\]/g, (c) => `\\${c}`);

/** One BibTeX-like entry. Primary sources carry the content's date phrase. */
export function bibtexEntry(r: CatRecord, used = new Set<string>()): string {
  const key = bibKey(r, used);
  const f: [string, string][] = [];
  let type = 'misc';
  if (r.type === 'work' && r.bib) {
    type = r.bib.kind === 'book' ? 'book' : r.bib.kind === 'incollection' ? 'incollection' : 'article';
    f.push(['author', r.bib.authors], ['title', r.bib.title], ['year', String(r.bib.year)]);
    if (r.bib.container) f.push([r.bib.kind === 'incollection' ? 'booktitle' : 'journal', r.bib.container]);
  } else {
    if (r.creator) f.push(['author', r.creator]);
    f.push(['title', r.title]);
    if (r.date) f.push(['date', r.date]);
    if (r.made && r.made.from >= 0) f.push(['year', String(r.made.from)]);
    const what = r.type === 'fiction' ? 'In-game fiction (CHRONICLE), not a real work' : r.type === 'composite' ? 'Composite teaching document (CHRONICLE), not a real source' : '';
    const basis = modelledOn(r.translation);
    if (what) f.push(['note', `${what}${basis ? `; modelled on ${basis}` : ''}.`]);
    else if (r.translation) f.push(['note', `Translation: ${r.translation}`]);
    if (r.repository) f.push(['howpublished', `Held: ${r.repository}`]);
    if (isDocument(r) && r.collection && !r.collection.startsWith('Classic Archive')) f.push(['series', r.collection]);
  }
  f.push(['keywords', `CHRONICLE catalogue ${r.id}`]);
  return `@${type}{${key},\n${f.map(([k, v]) => `  ${k} = {${bibEsc(v)}}`).join(',\n')}\n}`;
}

export function bibliography(cat: Catalogue, ids: string[]): { primary: CatRecord[]; secondary: CatRecord[]; invented: CatRecord[]; bibtex: string } {
  const recs = [...new Set(ids)].map((id) => cat.byId.get(id)).filter((r): r is CatRecord => !!r);
  const sortKey = (r: CatRecord) =>
    fold(leadName(r.creator || r.title))
      .split(/\s+/)
      .pop() || '';
  const of = (c: BibClass) => recs.filter((r) => bibClassOf(r) === c).sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const primary = of('primary');
  const secondary = of('secondary');
  const invented = of('invented');
  const used = new Set<string>();
  const bibtex = [...primary, ...secondary, ...invented].map((r) => bibtexEntry(r, used)).join('\n\n');
  return { primary, secondary, invented, bibtex };
}

/** The heading a bibliography gives its third group. */
export const INVENTED_HEADING = 'Composite teaching documents and in-game fiction (not real sources)';
