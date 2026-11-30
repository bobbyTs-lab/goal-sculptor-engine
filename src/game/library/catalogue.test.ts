import { describe, expect, it } from 'vitest';
import { AGES } from '../content';
import { INVESTIGATIONS } from '../investigation';
import { buildCatalogue, parseTitle, workKey } from './catalogue';
import { parseDateRange } from './dates';
import { EVIDENCE_CREATORS, SOURCE_META } from './metadata';
import { fold, words } from './text';
import { FIXTURE_INVESTIGATION } from './fixture.test-data';

const cat = buildCatalogue(AGES, [...INVESTIGATIONS, FIXTURE_INVESTIGATION]);

describe('catalogue', () => {
  it('builds from all content without duplicate ids', () => {
    const ids = cat.records.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    const sources = AGES.flatMap((a) => a.stations.filter((s) => s.kind === 'source'));
    const cards = AGES.flatMap((a) => a.stations.flatMap((s) => s.evidence || []));
    const codex = AGES.flatMap((a) => a.codex);
    for (const s of sources) expect(cat.byId.has(`src:${s.id}`)).toBe(true);
    for (const e of cards) expect(cat.byId.has(`ev:${e.id}`)).toBe(true);
    for (const c of codex) expect(cat.byId.has(`cx:${c.id}`)).toBe(true);
    for (const q of [...INVESTIGATIONS, FIXTURE_INVESTIGATION]) {
      for (const s of [...q.sources, q.transfer.source]) expect(cat.byId.has(`isrc:${s.id}`)).toBe(true);
      for (const c of q.claims) expect(cat.byId.has(`claim:${c.id}`)).toBe(true);
    }
  });

  it('catalogues every reading and scholar once, merging repeats', () => {
    const works = cat.records.filter((r) => r.type === 'work');
    const keys = new Set(works.map((w) => w.id));
    for (const a of AGES) {
      for (const r of a.readings) expect(keys.has(`work:${workKey(r.author, r.title, r.year)}`)).toBe(true);
      for (const st of a.stations) if (st.kind === 'debate' || st.kind === 'seminar') for (const s of st.scholars) expect(keys.has(`work:${workKey(s.name, s.work, s.year)}`)).toBe(true);
    }
    // No two work records share a title and year.
    const ty = works.map((w) => `${fold(w.title)}|${w.date}`);
    expect(new Set(ty).size).toBe(ty.length);
    // A work cited by two claims is one record.
    const fx = works.filter((w) => w.title === 'A Test Monograph on the Geniza');
    expect(fx.length).toBe(1);
    expect(fx[0].links).toEqual(expect.arrayContaining(['claim:c-test-geniza', 'claim:c-test-repeat']));
    // Clarkson et al. 2017 appears as a seminar position and a reading: one record, two appearances.
    const clark = works.find((w) => /Human occupation of northern Australia/.test(w.title));
    expect(clark?.appearances.length).toBe(2);
  });

  it('no entry lacks a creator or date where the content has them', () => {
    for (const a of AGES) {
      for (const st of a.stations) {
        if (st.kind === 'source') {
          const r = cat.byId.get(`src:${st.id}`)!;
          expect(r.creator).toBe(st.source.creator);
          expect(r.date).toBe(st.source.date);
          expect(r.made, st.id).toBeTruthy();
        }
        for (const e of st.evidence || []) {
          const r = cat.byId.get(`ev:${e.id}`)!;
          if (e.origin.includes('·')) expect(r.date, e.id).toBeTruthy();
          // A scholarship card whose origin begins with a person's name has that creator.
          if (EVIDENCE_CREATORS[e.id]) expect(r.creator).toBe(EVIDENCE_CREATORS[e.id]);
        }
      }
      for (const rd of a.readings) {
        const r = cat.byId.get(`work:${workKey(rd.author, rd.title, rd.year)}`)!;
        expect(r.creator).toBeTruthy();
        expect(r.made?.from).toBe(rd.year);
      }
    }
    for (const q of [...INVESTIGATIONS, FIXTURE_INVESTIGATION])
      for (const s of q.sources) {
        const r = cat.byId.get(`isrc:${s.id}`)!;
        expect(r.creator).toBe(s.creator);
        expect(r.date).toBe(s.date);
      }
    for (const r of cat.records) if (r.type === 'source' || r.type === 'work' || r.type === 'scholar') expect(r.creator, r.id).toBeTruthy();
  });

  it('names repositories and collections only where the content attests them', () => {
    for (const a of AGES)
      for (const st of a.stations) {
        if (st.kind !== 'source') continue;
        const m = SOURCE_META[st.id];
        expect(m, `metadata for ${st.id}`).toBeTruthy();
        const hay = fold([st.source.provenance, st.source.origin, st.source.kind, st.source.translation, st.source.title].join(' '));
        if (m.repository) expect(hay, st.id).toContain(fold(m.repository.attest));
        if (m.collection) expect(hay, st.id).toContain(fold(m.collection.attest));
      }
    // Evidence creators occur in the card or are the station source's creator.
    for (const a of AGES)
      for (const st of a.stations)
        for (const e of st.evidence || []) {
          const c = EVIDENCE_CREATORS[e.id];
          if (!c) continue;
          const hay = words(`${e.title} ${e.origin} ${e.text} ${e.caveat}`);
          const src = st.kind === 'source' ? st.source.creator : '';
          const ok =
            c === src ||
            words(c)
              .filter((w) => w.length >= 4 && w !== 'and')
              .every((w) => hay.includes(w));
          expect(ok, `${e.id}: ${c}`).toBe(true);
        }
    // A real document's repository is detected from its provenance...
    expect(cat.byId.get('isrc:s-test-real')?.repository).toBe('Cambridge University Library');
    // ...but an invented document is held nowhere, whatever its provenance says.
    expect(cat.byId.get('isrc:s-test-letter')?.repository).toBeUndefined();
  });

  it('dates parse into sensible ranges', () => {
    expect(parseDateRange('c. 1250–1190 BCE')).toEqual({
      from: -1250,
      to: -1190,
    });
    expect(parseDateRange('Written c. 1252–60; describing 1218–20')).toEqual({
      from: 1252,
      to: 1260,
    });
    expect(parseDateRange('c. 73,000 BP')).toEqual({
      from: -71050,
      to: -71050,
    });
    expect(parseDateRange('1068 CE (460 AH)')).toEqual({
      from: 1068,
      to: 1068,
    });
    expect(parseDateRange('Compiled over the 5th–2nd centuries BCE (dating debated)')).toEqual({ from: -500, to: -101 });
    expect(parseDateRange('c. 300 BCE – 650 CE')).toEqual({
      from: -300,
      to: 650,
    });
    expect(parseDateRange("Khufu's 26th or 27th year, c. 2560 BCE")).toEqual({
      from: -2560,
      to: -2560,
    });
    expect(parseDateRange('18 June 1349')).toEqual({ from: 1349, to: 1349 });
    expect(parseDateRange('Neolithic')).toBeNull();
    for (const r of cat.records) {
      if (r.made) expect(r.made.from <= r.made.to, r.id).toBe(true);
      if (r.made) expect(r.made.to <= new Date().getFullYear(), r.id).toBe(true);
    }
  });

  it("parses article titles out of scholars' work strings", () => {
    expect(parseTitle('"The revolution that wasn\'t", Journal of Human Evolution 39')).toEqual({
      title: "The revolution that wasn't",
      container: 'Journal of Human Evolution 39',
      translated: undefined,
      kind: 'article',
    });
    expect(parseTitle('Fiefs and Vassals: The Medieval Evidence Reinterpreted').kind).toBe('book');
  });

  it('hides nothing structural: every record has a title, collection and type', () => {
    for (const r of cat.records) {
      expect(r.title, r.id).toBeTruthy();
      expect(r.collection, r.id).toBeTruthy();
      expect(r.docType, r.id).toBeTruthy();
    }
  });
});
