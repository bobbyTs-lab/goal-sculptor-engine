/**
 * The Library's catalogue: every source, reading and scholar in the game,
 * built from the content (the v3 Ages and the v4 investigations) and nothing
 * else. Records are deduplicated: a book that is both a Gate position and a
 * reading is one record with two appearances.
 */
import type { Age, EvidenceCard, Scholar, Station } from '../content/types';
import type { Citation, ClaimStatus, Investigation, SourceDoc } from '../investigation/types';
import { parseDateRange, type YearRange } from './dates';
import { regionsIn, seminarRegions, type Region } from './places';
import { EVIDENCE_CREATORS, REPOSITORY_PATTERNS, SOURCE_META } from './metadata';
import { docTypeOfEvidence, docTypeOfSourceKind, functionOfSourceDoc, FUNCTIONS, subjectsFor } from './vocab';
import { fold, words, isStop } from './text';
import { SYN_INDEX } from './synonyms';
import { CAST } from '../story/cast';

/**
 * What a catalogued document is. A case file holds more than primary
 * sources, and the Library must never blur the difference:
 *   source     a primary source: made at the time, or an object from it;
 *   study      scholarship (secondary): a later study's argument, findings or data;
 *   composite  a composite teaching document, written for the game and modelled on real records;
 *   fiction    in-game fiction: written by a fictional member of the Archive.
 */
export type SourceClass = 'source' | 'study' | 'composite' | 'fiction';

export type RecordType = SourceClass | 'evidence' | 'work' | 'scholar' | 'codex' | 'claim' | 'case';

export const TYPE_LABEL: Record<RecordType, string> = {
  source: 'Primary source',
  study: 'Scholarship (secondary)',
  composite: 'Composite teaching document',
  fiction: 'In-game fiction',
  evidence: 'Evidence card',
  work: 'Scholarly work',
  scholar: 'Historian',
  codex: 'Codex entry',
  claim: 'Claim',
  case: 'Case file',
};

/** One line on what each class of document is, for folios and feedback. */
export const CLASS_NOTE: Record<SourceClass, string> = {
  source: 'A primary source: made at the time, or an object from it.',
  study: 'Scholarship, a secondary work: a later study’s argument, findings or data, not a record made at the time.',
  composite: 'A composite teaching document: written for the game and modelled on real records. It is not a real source; cite the records it was modelled on.',
  fiction: 'In-game fiction: written for the game in the voice of a fictional member of the Archive. It is not a real work.',
};

/** Record types that are documents (from a station or a case file). */
export const DOCUMENT_TYPES: RecordType[] = ['source', 'study', 'composite', 'fiction'];

export const isDocument = (r: { type: RecordType }) => DOCUMENT_TYPES.includes(r.type);

/** Composites and in-game fiction: never evidence outside the game. */
export const isInvented = (r: { type: RecordType }) => r.type === 'composite' || r.type === 'fiction';

/** The fictional member of the Archive (story/cast.ts) a creator line names, if any. */
export function castMemberIn(creator: string): string | undefined {
  return Object.values(CAST).find((c) => {
    const sur = c.name.split(/\s+/).pop() || '';
    return sur.length > 3 && new RegExp(`\\b${sur}\\b`).test(creator);
  })?.name;
}

/** Text before this year is an early interpretation: a primary source for its own time. */
const EARLY_TEXT_BEFORE = 1500;
/** Measurements published from this year are modern research, not records of the period. */
const MODERN_DATA_FROM = 1900;
/**
 * Documents the rules below would misfile, with the reason.
 * s-ard-inventory: a published 2021 summary of the cave's inventories, which
 * also attributes the art; it is research about the marks, not a mark.
 */
const STUDY_OVERRIDES = new Set(['s-ard-inventory']);

/** Classify an investigation document by what it is, not by where it is filed. */
export function classifySource(s: Pick<SourceDoc, 'id' | 'kind' | 'authenticity' | 'creator' | 'date' | 'provenance'>): SourceClass {
  if (s.authenticity === 'composite') return /\(fictional\)/i.test(s.creator) || castMemberIn(s.creator) ? 'fiction' : 'composite';
  if (s.authenticity === 'scholarship') return 'study';
  if (STUDY_OVERRIDES.has(s.id)) return 'study';
  const made = parseDateRange(s.date);
  // Jia Yi's essay on Qin is argument, but a Han text: primary for the Han view.
  if (s.kind === 'scholarship') return made && made.to < EARLY_TEXT_BEFORE ? 'source' : 'study';
  if (s.kind === 'data' && (made ? made.from >= MODERN_DATA_FROM : /\bpublished\b/i.test(s.provenance))) return 'study';
  return 'source';
}

export interface Section {
  label: string;
  text: string;
  style?: 'excerpt' | 'prose' | 'caveat' | 'note' | 'description';
}

export interface Appearance {
  /** 'age' or 'investigation' */
  where: 'age' | 'investigation';
  age: number;
  /** e.g. "Reading list (core)", "Historian's Gate: The Feudal Construct" */
  role: string;
  /** The station or claim it came from, when there is one. */
  ref?: string;
  /** The position argued, for scholars in debates. */
  position?: string;
}

export interface BibInfo {
  kind: 'book' | 'article' | 'incollection' | 'source' | 'misc';
  authors: string;
  title: string;
  year?: number;
  container?: string;
  translation?: string;
}

export interface CatRecord {
  id: string;
  type: RecordType;
  title: string;
  /** Alternative titles (translations, original-language titles). */
  altTitles: string[];
  creator?: string;
  /** The date as the content states it. */
  date?: string;
  /** When the record was made or published. */
  made?: YearRange;
  /** The period it concerns. */
  covers?: YearRange;
  ages: number[];
  investigation?: string;
  repository?: string;
  collection: string;
  docType: string;
  subjects: string[];
  fn?: string;
  regions: Region[];
  place?: string;
  translation?: string;
  /** verbatim | paraphrase | description | composite | scholarship */
  authenticity?: string;
  status?: ClaimStatus;
  summary: string;
  sections: Section[];
  citations?: Citation[];
  appearances: Appearance[];
  links: string[];
  bib?: BibInfo;
  /** Synonym-group keys whose terms occur in the record. */
  alt: string[];
  /** Plain text used for searching. */
  text: string;
}

export interface Catalogue {
  records: CatRecord[];
  byId: Map<string, CatRecord>;
  ages: Age[];
  investigations: Investigation[];
}

export function roman(n: number): string {
  const r: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let s = '';
  for (const [v, k] of r)
    while (n >= v) {
      s += k;
      n -= v;
    }
  return s;
}

export const ageLabel = (n: number) => `Age ${roman(n)}`;

/* ------------------------------- names ------------------------------- */

/** The first-named person in an author string, without "(eds.)" or "and colleagues". */
export function leadName(author: string): string {
  const a = author
    .replace(/\((?:eds?\.|trans\.|with [^)]*)\)/gi, '')
    .replace(/\band colleagues\b|\bet al\.?/gi, '')
    .trim();
  return a.split(/,|&|\band\b/)[0].trim();
}

export function personKey(name: string): string {
  return fold(leadName(name))
    .replace(/[^a-z ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function surname(name: string): string {
  const ws = leadName(name).split(/\s+/);
  return fold(ws[ws.length - 1] || name);
}

export interface ParsedTitle {
  title: string;
  container?: string;
  translated?: string;
  kind: 'book' | 'article' | 'incollection';
}

/** `"Article title", Journal 12` → title + container; book titles pass through. */
export function parseTitle(raw: string): ParsedTitle {
  const m = raw.match(/^["“]([^"”]+)["”]\s*(.*)$/);
  if (!m) {
    const t = raw.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    return t && !/^\d/.test(t[2]) ? { title: raw, translated: t[2], kind: 'book' } : { title: raw, kind: 'book' };
  }
  let rest = m[2];
  let translated: string | undefined;
  const tr = rest.match(/^\(([^)]*)\)\s*/);
  if (tr) {
    translated = tr[1];
    rest = rest.slice(tr[0].length);
  }
  rest = rest.replace(/^,\s*/, '').trim();
  if (/^in\s/i.test(rest))
    return {
      title: m[1],
      container: rest.replace(/^in\s+/i, ''),
      translated,
      kind: 'incollection',
    };
  return {
    title: m[1],
    container: rest || undefined,
    translated,
    kind: 'article',
  };
}

export function workKey(author: string, title: string, year: number): string {
  const t = words(parseTitle(title).title)
    .filter((w) => !isStop(w))
    .slice(0, 5)
    .join(' ');
  return `${surname(author)}|${year}|${t}`;
}

/* ------------------------------ helpers ------------------------------ */

function textOf(r: Pick<CatRecord, 'title' | 'altTitles' | 'creator' | 'summary' | 'sections' | 'place' | 'collection' | 'repository' | 'translation'>): string {
  return [r.title, ...r.altTitles, r.creator, r.place, r.collection, r.repository, r.translation, r.summary, ...r.sections.map((s) => s.text)].filter(Boolean).join(' \n ');
}

function synonymKeys(text: string): string[] {
  const ws = words(text);
  const out = new Set<string>();
  for (const { seq, group } of SYN_INDEX) {
    if (out.has(group.key)) continue;
    for (let i = 0; i + seq.length <= ws.length; i++) {
      let ok = true;
      for (let j = 0; j < seq.length; j++)
        if (ws[i + j] !== seq[j]) {
          ok = false;
          break;
        }
      if (ok) {
        out.add(group.key);
        break;
      }
    }
  }
  return [...out];
}

const ageSpan = (a: Age) => parseDateRange(a.span) || undefined;

/** Split an evidence origin "Place · date" into its parts. */
export function splitOrigin(origin: string): { place: string; date?: string } {
  const parts = origin.split('·').map((s) => s.trim());
  if (parts.length < 2) return parseDateRange(origin) ? { place: origin, date: origin } : { place: origin };
  const date = parts[parts.length - 1];
  return { place: parts.slice(0, -1).join(' · '), date };
}

function authOfSource(s: { isParaphrase?: boolean; isDescription?: boolean; translation?: string }): string {
  if (s.isDescription) return 'description';
  if (s.isParaphrase) return 'paraphrase';
  return 'verbatim';
}

function finish(r: Omit<CatRecord, 'text' | 'alt' | 'subjects'> & { subjects?: string[] }): CatRecord {
  const rec = {
    ...r,
    subjects: r.subjects || [],
    alt: [],
    text: '',
  } as CatRecord;
  rec.text = textOf(rec);
  if (!r.subjects) rec.subjects = subjectsFor(`${rec.title} ${rec.summary}`, rec.sections.map((s) => s.text).join(' '));
  rec.alt = synonymKeys(rec.text);
  return rec;
}

/* ------------------------------ builder ------------------------------ */

export function buildCatalogue(ages: Age[], investigations: Investigation[]): Catalogue {
  const records: CatRecord[] = [];
  const byId = new Map<string, CatRecord>();
  const push = (r: CatRecord) => {
    if (byId.has(r.id)) throw new Error(`duplicate catalogue id ${r.id}`);
    byId.set(r.id, r);
    records.push(r);
  };

  // Works and historians are merged across Ages before they are finished.
  const works = new Map<
    string,
    {
      author: string;
      title: string;
      year: number;
      apps: Appearance[];
      notes: Section[];
      regions: Set<Region>;
      ages: Set<number>;
      covers?: YearRange;
      citedBy: string[];
    }
  >();
  const people = new Map<
    string,
    {
      name: string;
      apps: Appearance[];
      works: string[];
      regions: Set<Region>;
      ages: Set<number>;
    }
  >();

  const addWork = (author: string, title: string, year: number, app: Appearance, note?: Section, regions: Region[] = [], covers?: YearRange) => {
    const k = workKey(author, title, year);
    let w = works.get(k);
    if (!w) {
      w = {
        author,
        title,
        year,
        apps: [],
        notes: [],
        regions: new Set(),
        ages: new Set(),
        covers,
        citedBy: [],
      };
      works.set(k, w);
    }
    if (author.length > w.author.length) w.author = author;
    if (title.length > w.title.length) w.title = title;
    w.apps.push(app);
    if (app.age) w.ages.add(app.age);
    if (note && !w.notes.some((n) => n.text === note.text)) w.notes.push(note);
    regions.forEach((r) => w.regions.add(r));
    if (covers && w.covers)
      w.covers = {
        from: Math.min(w.covers.from, covers.from),
        to: Math.max(w.covers.to, covers.to),
      };
    else if (covers) w.covers = covers;
    return `work:${k}`;
  };

  const addPerson = (s: Scholar, app: Appearance, workId: string, regions: Region[]) => {
    const k = personKey(s.name);
    let p = people.get(k);
    if (!p) {
      p = {
        name: s.name,
        apps: [],
        works: [],
        regions: new Set(),
        ages: new Set(),
      };
      people.set(k, p);
    }
    p.apps.push(app);
    if (app.age) p.ages.add(app.age);
    if (!p.works.includes(workId)) p.works.push(workId);
    regions.forEach((r) => p.regions.add(r));
  };

  for (const age of ages) {
    const span = ageSpan(age);
    const ageRegions = regionsIn(age.focus.label);

    // Toolkit: the Age's lesson on its skill.
    push(
      finish({
        id: `tk:${age.id}`,
        type: 'codex',
        title: `Toolkit: ${age.lesson.title}`,
        altTitles: [],
        creator: 'The Archive (Toolkit)',
        covers: span,
        ages: [age.num],
        collection: 'The Archive: Toolkit',
        docType: 'Method guide',
        fn: FUNCTIONS.reference,
        regions: [],
        summary: age.lesson.lines[0]?.text || '',
        sections: age.lesson.lines.map((l, i) => ({
          label: i === 0 ? 'Lesson' : '',
          text: l.text,
          style: 'prose' as const,
        })),
        appearances: [{ where: 'age', age: age.num, role: 'Toolkit lesson' }],
        links: [],
      }),
    );

    for (const c of age.codex) {
      push(
        finish({
          id: `cx:${c.id}`,
          type: 'codex',
          title: c.title,
          altTitles: [],
          creator: 'The Archive (codex)',
          covers: span,
          ages: [age.num],
          collection: 'The Archive: Codex',
          docType: 'Reference article',
          fn: FUNCTIONS.reference,
          regions: regionsIn(`${c.title} ${c.body.join(' ')}`),
          summary: c.body[0] || '',
          sections: c.body.map((t) => ({
            label: '',
            text: t,
            style: 'prose' as const,
          })),
          appearances: [{ where: 'age', age: age.num, role: 'Codex' }],
          links: [],
        }),
      );
    }

    for (const st of age.stations) {
      const unlockLinks = (st.unlocks || []).map((u) => `cx:${u}`);
      if (st.kind === 'source') {
        const s = st.source;
        const meta = SOURCE_META[st.id];
        const auth = authOfSource(s);
        push(
          finish({
            id: `src:${st.id}`,
            type: 'source',
            title: s.title,
            altTitles: [],
            creator: s.creator,
            date: s.date,
            made: parseDateRange(s.date) || undefined,
            covers: parseDateRange(s.date) || span,
            ages: [age.num],
            repository: meta?.repository?.name,
            collection: meta?.collection?.name || `Classic Archive: ${ageLabel(age.num)} sources`,
            docType: meta?.docType || 'Text extract',
            fn: meta?.fn,
            regions: meta?.regions || regionsIn(`${s.origin} ${s.title}`),
            place: s.origin,
            translation: s.translation,
            authenticity: auth,
            summary: s.kind,
            sections: [
              {
                label: auth === 'description' ? 'Description of the object' : auth === 'paraphrase' ? 'Close paraphrase' : 'Excerpt (verbatim)',
                text: s.excerpt,
                style: auth === 'description' ? 'description' : 'excerpt',
              },
              { label: 'Provenance', text: s.provenance, style: 'prose' },
              { label: 'Context', text: s.context, style: 'prose' },
            ],
            appearances: [
              {
                where: 'age',
                age: age.num,
                role: 'Primary source station',
                ref: st.id,
              },
            ],
            links: [...(st.evidence || []).map((e) => `ev:${e.id}`), ...unlockLinks],
            bib: {
              kind: 'source',
              authors: s.creator,
              title: s.title,
              container: meta?.collection?.name,
              translation: s.translation,
            },
          }),
        );
      }
      for (const e of st.evidence || []) push(evidenceRecord(age, st, e, span, unlockLinks));

      if (st.kind === 'debate' || st.kind === 'seminar') {
        const isGate = st.kind === 'debate';
        const role = isGate ? `Historian's Gate: ${st.title}` : `Seminar (${st.region}): ${st.title}`;
        const regs = isGate ? ageRegions : seminarRegions(st.region);
        for (const sc of st.scholars) {
          const app: Appearance = {
            where: 'age',
            age: age.num,
            role,
            ref: st.id,
            position: sc.position,
          };
          const wid = addWork(sc.name, sc.work, sc.year, app, undefined, regs, span);
          addPerson(sc, app, wid, regs);
        }
      }
    }

    for (const r of age.readings) {
      const lvl = r.level === 'start' ? 'start here' : r.level === 'core' ? 'core' : 'specialist';
      addWork(
        r.author,
        r.title,
        r.year,
        { where: 'age', age: age.num, role: `Reading list (${lvl})` },
        {
          label: `Why read it (${ageLabel(age.num)})`,
          text: r.note,
          style: 'note',
        },
        regionsIn(r.title),
        span,
      );
    }
  }

  for (const q of investigations) {
    const known = new Set<string>();
    const sources = [...q.sources, q.transfer.source];
    for (const s of sources) {
      const isTransfer = s.id === q.transfer.source.id;
      push(investigationSource(q, s, isTransfer));
      known.add(s.id);
    }
    for (const c of q.claims) {
      const cites = c.sources.map((ci) =>
        addWork(
          ci.author,
          ci.work,
          ci.year,
          {
            where: 'investigation',
            age: q.age,
            role: `Cited in the claim register of ${q.title}`,
            ref: c.id,
          },
          undefined,
          [],
          undefined,
        ),
      );
      for (const ci of cites) works.get(ci.slice(5))?.citedBy.push(`claim:${c.id}`);
      push(
        finish({
          id: `claim:${c.id}`,
          type: 'claim',
          title: c.text,
          altTitles: [],
          creator: c.sources.map((s) => s.author).join('; ') || undefined,
          date: c.sources.length ? String(Math.min(...c.sources.map((s) => s.year))) : undefined,
          ages: [q.age],
          investigation: q.id,
          collection: `Claim register: ${q.title}`,
          docType: 'Claim',
          regions: regionsIn(`${q.setting} ${c.text}`),
          status: c.status,
          summary: c.text,
          sections: [...(c.note ? [{ label: 'Note', text: c.note, style: 'note' as const }] : [])],
          citations: c.sources,
          appearances: [
            {
              where: 'investigation',
              age: q.age,
              role: `Claim register: ${q.title}`,
            },
          ],
          links: [...new Set(cites), ...sources.filter((s) => (s.claims || []).includes(c.id)).map((s) => `isrc:${s.id}`)],
        }),
      );
    }
    const regs = regionsIn(q.setting);
    for (const sc of q.seminar.scholars) {
      const app: Appearance = {
        where: 'investigation',
        age: q.age,
        role: `Investigation seminar: ${q.seminar.title}`,
        ref: q.seminar.id,
        position: sc.position,
      };
      const wid = addWork(sc.name, sc.work, sc.year, app, undefined, regs);
      addPerson(sc, app, wid, regs);
    }
    push(
      finish({
        id: `case:${q.id}`,
        type: 'case',
        title: q.title,
        altTitles: [],
        creator: 'The Archive (investigation)',
        date: q.setting,
        made: parseDateRange(q.setting) || undefined,
        covers: parseDateRange(q.setting) || undefined,
        ages: [q.age],
        investigation: q.id,
        collection: `Case file: ${q.title}`,
        docType: 'Case file',
        regions: regs,
        place: q.setting,
        summary: q.premise.map((l) => l.text).join(' '),
        sections: [
          {
            label: 'The question',
            text: q.premise.map((l) => l.text).join(' '),
            style: 'prose',
          },
        ],
        appearances: [{ where: 'investigation', age: q.age, role: 'Investigation' }],
        links: q.sources.map((s) => `isrc:${s.id}`),
      }),
    );
  }

  // Finish works.
  for (const [k, w] of works) {
    const pt = parseTitle(w.title);
    const positions = w.apps.filter((a) => a.position);
    const sections: Section[] = [
      ...positions.map((a) => ({
        label: `Position argued (${a.where === 'age' ? ageLabel(a.age) : 'investigation'}, ${a.role.split(':')[0]})`,
        text: a.position as string,
        style: 'prose' as const,
      })),
      ...w.notes,
    ];
    const ags = [...w.ages].sort((a, b) => a - b);
    push(
      finish({
        id: `work:${k}`,
        type: 'work',
        title: pt.title,
        altTitles: pt.translated ? [pt.translated] : [],
        creator: w.author,
        date: String(w.year),
        made: { from: w.year, to: w.year },
        covers: w.covers,
        ages: ags,
        collection: positions.length ? 'Historiography: debated works' : w.apps.some((a) => /^Reading list/.test(a.role)) ? 'Reading lists' : 'Cited scholarship',
        docType: pt.kind === 'book' ? 'Book' : 'Article or chapter',
        fn: FUNCTIONS.scholarship,
        regions: [...w.regions],
        summary: positions[0]?.position || w.notes[0]?.text || `${pt.kind === 'book' ? 'Book' : 'Article'} by ${w.author}, ${w.year}.`,
        sections,
        appearances: w.apps,
        links: [...new Set(w.citedBy)],
        bib: {
          kind: pt.kind,
          authors: w.author,
          title: pt.title,
          year: w.year,
          container: pt.container,
        },
      }),
    );
  }

  // Finish historians: link every work their name appears on.
  for (const [k, p] of people) {
    const lead = fold(leadName(p.name));
    const theirs = records.filter((r) => r.type === 'work' && fold(r.creator || '').includes(lead)).map((r) => r.id);
    const workIds = [...new Set([...p.works, ...theirs])];
    const years = workIds.map((id) => byId.get(id)?.made?.from).filter((y): y is number => y != null);
    const sections: Section[] = p.apps.map((a) => {
      const w = byId.get(workIds.find((id) => byId.get(id)?.appearances.includes(a)) || '');
      return {
        label: `${a.role}${a.where === 'age' ? ` (${ageLabel(a.age)})` : ''}`,
        text: `${w ? `In ${w.title} (${w.date}): ` : ''}${a.position || ''}`,
        style: 'prose' as const,
      };
    });
    const ags = [...p.ages].sort((a, b) => a - b);
    push(
      finish({
        id: `sch:${k.replace(/\s+/g, '-')}`,
        type: 'scholar',
        title: p.name,
        altTitles: [],
        creator: p.name,
        date: years.length ? (Math.min(...years) === Math.max(...years) ? String(years[0]) : `${Math.min(...years)}–${Math.max(...years)}`) : undefined,
        made: years.length ? { from: Math.min(...years), to: Math.max(...years) } : undefined,
        ages: ags,
        collection: 'Biographical files',
        docType: 'Biography',
        fn: FUNCTIONS.scholarship,
        regions: [...p.regions],
        summary: p.apps[0]?.position || '',
        sections,
        appearances: p.apps,
        links: workIds,
      }),
    );
  }

  // Back-links: works point to their historians.
  for (const r of records) if (r.type === 'scholar') for (const id of r.links) byId.get(id)?.links.push(r.id);
  for (const r of records) r.links = [...new Set(r.links.filter((id) => byId.has(id) && id !== r.id))];

  return { records, byId, ages, investigations };
}

function evidenceRecord(age: Age, st: Station, e: EvidenceCard, span: YearRange | undefined, unlockLinks: string[]): CatRecord {
  const { place, date } = splitOrigin(e.origin);
  const made = parseDateRange(date) || undefined;
  const creator = EVIDENCE_CREATORS[e.id] || (st.kind === 'source' && inheritsCreator(st.source.creator, e) ? st.source.creator : undefined);
  return finish({
    id: `ev:${e.id}`,
    type: 'evidence',
    title: e.title,
    altTitles: [],
    creator,
    date,
    made,
    covers: made || span,
    ages: [age.num],
    collection: `Casebook: ${ageLabel(age.num)}`,
    docType: docTypeOfEvidence(e.kind),
    fn: e.kind === 'scholarship' || e.kind === 'data' ? FUNCTIONS.scholarship : st.kind === 'source' ? SOURCE_META[st.id]?.fn : undefined,
    regions: regionsIn(`${e.origin} ${e.title}`),
    place,
    authenticity: e.kind === 'scholarship' ? 'scholarship' : undefined,
    summary: e.text,
    sections: [
      { label: 'What it shows', text: e.text, style: 'prose' },
      { label: 'Its limits', text: e.caveat, style: 'caveat' },
      { label: 'Origin', text: e.origin, style: 'note' },
    ],
    appearances: [
      {
        where: 'age',
        age: age.num,
        role: st.kind === 'source' ? 'Casebook card from a primary source' : 'Casebook card',
        ref: st.id,
      },
    ],
    links: [...(st.kind === 'source' ? [`src:${st.id}`] : []), ...unlockLinks],
  });
}

/** A card restates its station's source when it is text or testimony and names the source's maker. */
function inheritsCreator(creator: string, e: EvidenceCard): boolean {
  if (e.kind !== 'text' && e.kind !== 'testimony') return false;
  const names = words(creator).filter((w) => w.length >= 5 && !isStop(w) && !['unknown', 'scribes', 'followers', 'reporting', 'speech', 'emperor', 'historian'].includes(w));
  const hay = words(`${e.title} ${e.origin} ${e.text}`);
  return names.some((n) => hay.includes(n));
}

/** "Composite teaching document modelled on X." → "X" */
export function modelledOn(translation?: string): string | undefined {
  const m = (translation || '').match(/modelled on\s+(.+?)\.?\s*$/i);
  return m ? m[1] : undefined;
}

/** A short "what this is" note for documents that are not primary sources. */
function classSection(cls: SourceClass, s: SourceDoc): Section | null {
  const basis = modelledOn(s.translation);
  if (cls === 'fiction') {
    const who = castMemberIn(s.creator);
    return {
      label: 'What this is',
      text: `In-game fiction. ${who ? `${who} is a character in CHRONICLE, not a real person` : 'Its author is a fictional body of the Archive'}, and this document was written for the game${basis ? `, modelled on ${basis}` : ''}. It is not a real work: test it, but do not cite it.`,
      style: 'caveat',
    };
  }
  if (cls === 'composite')
    return {
      label: 'What this is',
      text: `A composite teaching document, written for the game${basis ? ` and modelled on ${basis}` : ''}. The people and wording are invented to stand for real records of this kind. It is not a real source; cite the records it was modelled on.`,
      style: 'caveat',
    };
  if (cls === 'study') {
    const who = castMemberIn(s.creator);
    return {
      label: 'What this is',
      text: who
        ? `Scholarship, compiled for the game by ${who}, a fictional member of the Archive, from the published works named. The figures come from those works; check them there before citing.`
        : s.kind === 'data'
          ? 'Scholarship: modern scientific results, summarised from the published study. A secondary work that analyses the evidence; it was not made at the time.'
          : 'Scholarship: a modern study’s argument or findings, summarised. A secondary work, not a record made at the time.',
      style: 'note',
    };
  }
  if (s.kind === 'scholarship')
    return {
      label: 'What this is',
      text: 'An early interpretation, written long ago: a primary source for the views of its own time, and an argument to weigh, not a neutral record.',
      style: 'note',
    };
  return null;
}

function docTypeFor(cls: SourceClass, s: SourceDoc): string {
  if (cls === 'study') return s.kind === 'data' || s.kind === 'map' ? docTypeOfSourceKind(s.kind) : 'Scholarly finding';
  if (s.kind === 'scholarship') return cls === 'fiction' ? 'Chronicle or history' : 'Essay or article';
  return docTypeOfSourceKind(s.kind);
}

function functionFor(cls: SourceClass, s: SourceDoc): string | undefined {
  if (cls === 'study') return FUNCTIONS.scholarship;
  if (cls === 'fiction') return undefined;
  if (s.kind === 'scholarship') return FUNCTIONS.commentary;
  return functionOfSourceDoc(s.kind, s.purpose, s.creator);
}

function investigationSource(q: Investigation, s: SourceDoc, isTransfer: boolean): CatRecord {
  const made = parseDateRange(s.date) || undefined;
  const repo = REPOSITORY_PATTERNS.find((p) => p.re.test(s.provenance));
  const cls = classifySource(s);
  const label =
    cls === 'fiction'
      ? 'In-game fiction'
      : s.authenticity === 'authentic-verbatim'
        ? 'Text (verbatim)'
        : s.authenticity === 'authentic-paraphrase'
          ? 'Close paraphrase'
          : s.authenticity === 'composite'
            ? 'Composite teaching document'
            : s.authenticity === 'object'
              ? 'Description of the object'
              : 'Scholarship';
  const note = classSection(cls, s);
  return finish({
    id: `isrc:${s.id}`,
    type: cls,
    title: s.title,
    altTitles: [],
    creator: s.creator,
    date: s.date,
    made,
    covers: made,
    ages: [q.age],
    investigation: q.id,
    repository: invented(cls) ? undefined : repo?.name,
    collection: isTransfer ? `Held-out document: ${q.title}` : `Case file: ${q.title}`,
    docType: docTypeFor(cls, s),
    fn: functionFor(cls, s),
    regions: regionsIn(`${s.place} ${q.setting}`),
    place: s.place,
    translation: s.translation,
    authenticity:
      cls === 'fiction'
        ? 'fiction'
        : s.authenticity === 'authentic-verbatim'
          ? 'verbatim'
          : s.authenticity === 'authentic-paraphrase'
            ? 'paraphrase'
            : s.authenticity === 'object'
              ? 'description'
              : s.authenticity,
    summary: [s.purpose, s.audience ? `For ${s.audience}` : ''].filter(Boolean).join('. ') || s.kind,
    sections: [
      ...(note && cls !== 'source' ? [note] : []),
      {
        label,
        text: s.text,
        style: s.authenticity === 'object' ? 'description' : 'excerpt',
      },
      { label: 'Provenance', text: s.provenance, style: 'prose' },
      ...(s.audience ? [{ label: 'Audience', text: s.audience, style: 'note' as const }] : []),
      ...(s.purpose ? [{ label: 'Purpose', text: s.purpose, style: 'note' as const }] : []),
      ...(note && cls === 'source' ? [note] : []),
    ],
    appearances: [
      {
        where: 'investigation',
        age: q.age,
        role: isTransfer ? `Transfer task: ${q.title}` : `Investigation: ${q.title}`,
        ref: s.id,
      },
    ],
    links: (s.claims || []).map((c) => `claim:${c}`),
    bib: {
      kind: 'source',
      authors: s.creator,
      title: s.title,
      translation: s.translation,
    },
  });
}

const invented = (cls: SourceClass) => cls === 'composite' || cls === 'fiction';
