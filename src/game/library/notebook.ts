/**
 * The Notebook: the player's own notes, attached to records, Ages or
 * investigations, with tags and citations. Exports to Markdown, plain text
 * and a BibTeX-like bibliography of the catalogue items it cites.
 */
import type { Catalogue } from './catalogue';
import { ageLabel } from './catalogue';
import { bibliography, citation, INVENTED_HEADING } from './bib';
import type { Doc, Block } from './doc';
import { toMarkdown, toText } from './doc';
import type { Note, NoteAttach } from './state';
import { fold, words } from './text';

export function parseTags(s: string): string[] {
  return [
    ...new Set(
      s
        .split(/[,#\n]/)
        .map((t) => t.trim().toLowerCase().replace(/\s+/g, '-'))
        .filter(Boolean),
    ),
  ].slice(0, 12);
}

export function attachLabel(cat: Catalogue, a: NoteAttach): string {
  if (a.kind === 'record' && a.ref) return cat.byId.get(a.ref)?.title || a.label || a.ref;
  if (a.kind === 'age' && a.ref) {
    const age = cat.ages.find((x) => String(x.num) === a.ref);
    return age ? `${ageLabel(age.num)}: ${age.title}` : a.label || `Age ${a.ref}`;
  }
  if (a.kind === 'investigation' && a.ref) return cat.investigations.find((q) => q.id === a.ref)?.title || a.label || a.ref;
  return 'Unattached';
}

/** Notes matching free text (title, body, tags, attachment) and all given tags. */
export function filterNotes(cat: Catalogue, notes: Note[], query: string, tags: string[] = []): Note[] {
  const q = words(query);
  return notes
    .filter((n) => tags.every((t) => n.tags.includes(t)))
    .filter((n) => {
      if (!q.length) return true;
      const hay = fold([n.title, n.text, n.tags.join(' '), attachLabel(cat, n.attach)].join(' '));
      return q.every((w) => hay.includes(w));
    })
    .sort((a, b) => b.updated - a.updated);
}

export function allTags(notes: Note[]): { tag: string; count: number }[] {
  const m = new Map<string, number>();
  for (const n of notes) for (const t of n.tags) m.set(t, (m.get(t) || 0) + 1);
  return [...m.entries()].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** Citations a note makes: its explicit cites plus the record it is attached to. */
export function noteCites(n: Note): string[] {
  return [...new Set([...(n.attach.kind === 'record' && n.attach.ref ? [n.attach.ref] : []), ...n.cites])];
}

export function notebookDoc(cat: Catalogue, notes: Note[], opts: { title?: string } = {}): Doc {
  const blocks: Block[] = [];
  const sorted = [...notes].sort((a, b) => a.created - b.created);
  blocks.push({
    t: 'note',
    text: `${sorted.length} note${sorted.length === 1 ? '' : 's'}. Exported ${new Date().toISOString().slice(0, 10)}.`,
  });
  for (const n of sorted) {
    blocks.push({ t: 'h2', text: n.title || 'Untitled note' });
    const meta: [string, string][] = [['Attached to', attachLabel(cat, n.attach)]];
    if (n.tags.length) meta.push(['Tags', n.tags.join(', ')]);
    meta.push(['Written', new Date(n.created).toISOString().slice(0, 10)]);
    blocks.push({ t: 'meta', rows: meta });
    if (n.text.trim()) blocks.push({ t: 'p', text: n.text.trim() });
    const cites = noteCites(n)
      .map((id) => cat.byId.get(id))
      .filter(Boolean);
    if (cites.length) blocks.push({ t: 'h3', text: 'Cited' }, { t: 'ul', items: cites.map((r) => citation(r!)) });
  }
  const ids = sorted.flatMap(noteCites);
  const bib = bibliography(cat, ids);
  if (bib.primary.length || bib.secondary.length || bib.invented.length) {
    blocks.push({ t: 'h2', text: 'Bibliography' });
    if (bib.primary.length) blocks.push({ t: 'h3', text: 'Primary sources' }, { t: 'ul', items: bib.primary.map(citation) });
    if (bib.secondary.length) blocks.push({ t: 'h3', text: 'Scholarship and reference' }, { t: 'ul', items: bib.secondary.map(citation) });
    if (bib.invented.length) blocks.push({ t: 'h3', text: INVENTED_HEADING }, { t: 'ul', items: bib.invented.map(citation) });
  }
  return {
    title: opts.title || 'My CHRONICLE notebook',
    subtitle: 'Notes from the reading room of the Archive',
    blocks,
  };
}

export const notebookMarkdown = (cat: Catalogue, notes: Note[]) => toMarkdown(notebookDoc(cat, notes));
export const notebookText = (cat: Catalogue, notes: Note[]) => toText(notebookDoc(cat, notes));
export function notebookBibtex(cat: Catalogue, notes: Note[]): string {
  const b = bibliography(cat, notes.flatMap(noteCites));
  return `% Bibliography of items cited in a CHRONICLE notebook.\n% Every entry is a record in the game's catalogue; check details against the works themselves.\n\n${b.bibtex}\n`;
}
