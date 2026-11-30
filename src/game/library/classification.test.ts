import { describe, expect, it } from 'vitest';
import { AGES } from '../content';
import { INVESTIGATIONS } from '../investigation';
import { buildCatalogue, classifySource, isDocument, TYPE_LABEL, type CatRecord } from './catalogue';
import { bibClassOf, bibliography, bibtexEntry, citation, isPrimary } from './bib';
import { search } from './search';
import { byClass, chronology, sourceCollections } from './shelves';
import { criticisms, stepReady, suggestions, FIELDS } from './research';
import { freshResearch } from './state';
import { FIXTURE_INVESTIGATION } from './fixture.test-data';

const cat = buildCatalogue(AGES, [...INVESTIGATIONS, FIXTURE_INVESTIGATION]);
const docs = [...INVESTIGATIONS, FIXTURE_INVESTIGATION].flatMap((q) => [...q.sources, q.transfer.source]);
const rec = (id: string) => cat.byId.get(`isrc:${id}`) as CatRecord;

describe('the Library tells primary sources from scholarship, composites and fiction', () => {
  it('files the documents the review found mislabelled', () => {
    for (const id of ['s-ard-aubert', 's-ard-white', 's-ard-slimak', 's-archive-elkins', 's-archive-anderson11', 's-ard-hoffmann2018']) {
      expect(rec(id).type, id).toBe('study');
      expect(TYPE_LABEL[rec(id).type]).toBe('Scholarship (secondary)');
    }
    expect(rec('s-ard-canon-draft').type).toBe('fiction');
    expect(TYPE_LABEL.fiction).toBe('In-game fiction');
  });

  it('never labels a work of scholarship a primary source', () => {
    for (const s of docs) {
      const r = rec(s.id);
      if (s.authenticity === 'scholarship') expect(r.type, s.id).toBe('study');
      // Modern scholarship is secondary; only a pre-modern essay (Jia Yi) is an early text.
      if (s.kind === 'scholarship' && s.authenticity !== 'composite' && r.type === 'source') expect(r.made && r.made.to < 1500, s.id).toBe(true);
      if (r.type === 'study') expect(TYPE_LABEL[r.type], s.id).not.toMatch(/primary/i);
    }
    expect(rec('s-qin-jiayi').type).toBe('source');
  });

  it('labels every composite and every piece of in-game fiction as such', () => {
    for (const s of docs) {
      if (s.authenticity !== 'composite') continue;
      const r = rec(s.id);
      const fictional = /\(fictional\)|Vance|Okafor|Tavernier|Sato|Wren|Halvorsen|Abara|Raman|Mwangi/.test(s.creator);
      expect(r.type, s.id).toBe(fictional ? 'fiction' : 'composite');
      expect(isPrimary(r), s.id).toBe(false);
      expect(bibClassOf(r), s.id).toBe('invented');
      expect(r.repository, s.id).toBeUndefined();
      expect(citation(r), s.id).toMatch(/not a real (source|work)/);
      expect(bibtexEntry(r), s.id).toMatch(/not a real (source|work)/);
      expect(r.sections.some((x) => x.label === 'What this is' && /not a real/.test(x.text)), s.id).toBe(true);
    }
    // The fixture's draft names its cast author without saying "(fictional)".
    expect(rec('s-test-draft').type).toBe('fiction');
    expect(rec('s-test-letter').type).toBe('composite');
  });

  it('treats modern measurements as scholarship and historical figures as primary', () => {
    for (const s of docs) {
      if (s.kind !== 'data' || !s.authenticity.startsWith('authentic')) continue;
      const r = rec(s.id);
      expect(r.type, s.id).toBe(r.made && r.made.from >= 1900 ? 'study' : 'source');
    }
    expect(rec('s-ard-pasiega').type).toBe('study');
    expect(rec('s-ledger-return').type).toBe('source');
    expect(rec('s-pepper-prices').type).toBe('source');
  });

  it('keeps primary sources primary', () => {
    for (const id of ['s-dem-strike-papyrus', 's-witness-tagore', 's-archive-mutua11', 's-khipu-object', 's-gold-catalan', 's-test-real']) expect(rec(id).type, id).toBe('source');
    for (const r of cat.records) if (r.type === 'source') expect(['composite', 'fiction', 'scholarship'], r.id).not.toContain(r.authenticity);
  });

  it('classifies by the rules, not by position in a case file', () => {
    const base = { id: 'x', creator: 'Someone', provenance: 'Published article.' };
    expect(classifySource({ ...base, kind: 'scholarship', authenticity: 'authentic-paraphrase', date: '2011' })).toBe('study');
    expect(classifySource({ ...base, kind: 'scholarship', authenticity: 'authentic-paraphrase', date: 'c. 90 BCE' })).toBe('source');
    expect(classifySource({ ...base, kind: 'letter', authenticity: 'composite', date: 'c. 1140' })).toBe('composite');
    expect(classifySource({ ...base, kind: 'letter', authenticity: 'composite', creator: 'The committee (fictional)', date: 'This week' })).toBe('fiction');
    expect(classifySource({ ...base, kind: 'object', authenticity: 'scholarship', date: 'published 2011' })).toBe('study');
    expect(classifySource({ ...base, kind: 'data', authenticity: 'authentic-paraphrase', date: '1838' })).toBe('source');
  });

  it('separates the classes in search filters, shelves and chronologies', () => {
    const prim = search(cat, '', { types: ['source'] }).hits;
    expect(prim.length).toBeGreaterThan(0);
    expect(prim.every((h) => h.rec.type === 'source')).toBe(true);
    const facet = search(cat, '').facets.types.map((f) => f.value);
    expect(facet).toEqual(expect.arrayContaining(['source', 'study', 'composite', 'fiction']));
    const ard = sourceCollections(cat).find((c) => c.records.some((r) => r.id === 'isrc:s-ard-aubert'))!;
    expect(ard.records.every(isDocument)).toBe(true);
    const groups = byClass(ard.records);
    expect(groups.find((g) => /Scholarship/.test(g.heading))?.records.map((r) => r.id)).toContain('isrc:s-ard-aubert');
    expect(groups.find((g) => /fiction/.test(g.heading))?.records.map((r) => r.id)).toContain('isrc:s-ard-canon-draft');
    expect(groups.find((g) => g.heading === 'Primary sources')?.records.some((r) => r.type !== 'source')).toBe(false);
    // An Age's chronology lists no scholarship, composite or fiction.
    for (const a of AGES) for (const i of chronology(cat, a)) if (i.id) expect(['study', 'composite', 'fiction']).not.toContain(cat.byId.get(i.id)!.type);
  });

  it('files bibliographies in three groups', () => {
    const b = bibliography(cat, ['isrc:s-ard-aubert', 'isrc:s-ard-canon-draft', 'isrc:s-test-letter', 'isrc:s-dem-strike-papyrus']);
    expect(b.primary.map((r) => r.id)).toEqual(['isrc:s-dem-strike-papyrus']);
    expect(b.secondary.map((r) => r.id)).toEqual(['isrc:s-ard-aubert']);
    expect(b.invented.map((r) => r.id).sort()).toEqual(['isrc:s-ard-canon-draft', 'isrc:s-test-letter']);
  });
});

describe('the research campaign uses the corrected classification', () => {
  it('accepts the right filing and refuses the wrong one', () => {
    const rs = freshResearch(true);
    rs.field = 'medieval-trade';
    rs.sources = [
      { id: 'isrc:s-test-real', why: '' },
      { id: 'isrc:s-test-letter', why: '' },
      { id: 'isrc:s-test-draft', why: '' },
    ];
    rs.scholarship = [{ id: 'isrc:s-test-study', stance: 'frames', note: '' }];
    // A composite and a piece of fiction are not primary sources.
    expect(stepReady(cat, rs, 2).ok).toBe(false);
    rs.sources.push({ id: 'src:d6-al-bakri', why: '' });
    expect(stepReady(cat, rs, 2).ok).toBe(true);
    // Filing the draft as secondary, or the study as primary, is wrong.
    rs.bibClass = { 'isrc:s-test-real': 'primary', 'isrc:s-test-letter': 'invented', 'isrc:s-test-draft': 'secondary', 'isrc:s-test-study': 'primary', 'src:d6-al-bakri': 'primary' };
    expect(stepReady(cat, rs, 4).ok).toBe(false);
    expect(stepReady(cat, rs, 4).why).toMatch(/2 entries are misfiled/);
    rs.bibClass['isrc:s-test-draft'] = 'invented';
    rs.bibClass['isrc:s-test-study'] = 'secondary';
    expect(stepReady(cat, rs, 4).ok).toBe(true);
    // Criticism names the fiction and the composite separately.
    const ids = criticisms(cat, rs).map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining(['composite']));
    rs.board = { 'isrc:s-test-real': 'complicates' };
    expect(criticisms(cat, rs).map((c) => c.id)).toEqual(expect.arrayContaining(['composite', 'fiction']));
  });

  it('suggests primary sources before scholarship, composites and fiction', () => {
    for (const f of FIELDS) {
      const s = suggestions(cat, f, () => true, 'sources');
      const firstNonPrimary = s.findIndex((r) => !isPrimary(r));
      if (firstNonPrimary >= 0) expect(s.slice(firstNonPrimary).some(isPrimary), f.id).toBe(false);
    }
  });
});
