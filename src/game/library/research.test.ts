import { describe, expect, it } from 'vitest';
import { AGES } from '../content';
import { freshSave } from '../state/save';
import { emptyInvestigationState } from '../investigation/types';
import { buildCatalogue } from './catalogue';
import { makeVisible } from './access';
import { checkQuestion, checkThesis, criticisms, explanationsFor, FIELDS, fieldById, judgeResponse, stepReady, suggestions } from './research';
import { freshResearch } from './state';
import { GUIDES, LESSONS } from './guides';
import { fold } from './text';
import { FIXTURE_INVESTIGATION } from './fixture.test-data';

const cat = buildCatalogue(AGES, [FIXTURE_INVESTIGATION]);
const all = () => true;

describe('research campaign', () => {
  it('offers the thirteen fields, each with explanations and sources from the catalogue', () => {
    expect(FIELDS.length).toBe(13);
    for (const f of FIELDS) {
      expect(explanationsFor(cat, f).length, f.id).toBeGreaterThanOrEqual(2);
      expect(suggestions(cat, f, all, 'sources').length, f.id).toBeGreaterThanOrEqual(3);
      expect(suggestions(cat, f, all, 'scholarship').length, f.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('checks question quality transparently', () => {
    const field = fieldById('state-formation');
    const good = checkQuestion(
      cat,
      'Why did the first states in Mesopotamia arise between 3500 and 3000 BCE?',
      'It tests the debate between Childe and Scott about surplus, grain and coercion in early states.',
      field,
      all,
    );
    expect(good.pass).toBe(true);
    expect(good.matches.length).toBeGreaterThan(0);
    expect(good.significant.every((c) => c.ok)).toBe(true);
    const bad = checkQuestion(cat, 'What if Rome had never fallen?', '', field, all);
    expect(bad.answerable[0].ok).toBe(false);
    expect(bad.pass).toBe(false);
    const vague = checkQuestion(cat, 'Was history always about humanity?', '', field, all);
    expect(vague.specific.some((c) => !c.ok)).toBe(true);
  });

  it('checks a thesis for reason, qualification and scope', () => {
    const c = checkThesis('In Mesopotamia between 3500 and 3000 BCE, states arose largely because grain could be taxed, although war mattered too.');
    expect(c.every((x) => x.ok)).toBe(true);
    expect(checkThesis('Rome fell.').every((x) => x.ok)).toBe(false);
  });

  it('raises at least three structured criticisms, and judges responses', () => {
    const rs = freshResearch(true);
    rs.field = 'state-formation';
    rs.sources = [{ id: 'src:d3-hammurabi', why: '' }];
    rs.certainty = 'established';
    const cs = criticisms(cat, rs);
    expect(cs.length).toBeGreaterThanOrEqual(3);
    expect(cs.map((c) => c.id)).toEqual(expect.arrayContaining(['no-counter', 'overclaim', 'rival']));
    expect(judgeResponse({ move: 'dismiss', text: 'No.' }).quality).toBe(0);
    expect(
      judgeResponse({
        move: 'evidence',
        text: 'The stele shows royal justice was performed for the gods and the people of Babylon alike.',
      }).quality,
    ).toBe(1);
    expect(
      judgeResponse({
        move: 'evidence',
        text: 'The stele shows royal justice was performed for the gods and the people of Babylon alike.',
        cite: 'src:d3-hammurabi',
      }).quality,
    ).toBe(2);
  });

  it('gates each step on real work', () => {
    const rs = freshResearch(false);
    expect(stepReady(cat, rs, 0).ok).toBe(false);
    rs.field = 'economic';
    expect(stepReady(cat, rs, 0).ok).toBe(true);
    rs.sources = [
      { id: 'src:d7-ordinance', why: '' },
      { id: 'src:d10-rights', why: '' },
      { id: 'ev:e7-wages', why: '' },
    ];
    expect(stepReady(cat, rs, 2).ok).toBe(true);
    expect(stepReady(cat, rs, 4).ok).toBe(false);
  });
});

describe('access and lessons', () => {
  it('hides investigation documents until found, and held-out documents until finished', () => {
    const save = freshSave();
    let vis = makeVisible(save, cat);
    expect(vis(cat.byId.get('isrc:s-test-letter')!)).toBe(false);
    expect(vis(cat.byId.get('src:d6-al-bakri')!)).toBe(true);
    save.ext = {
      investigations: {
        'test-geniza': {
          ...emptyInvestigationState(),
          known: ['s-test-letter'],
        },
      },
    };
    vis = makeVisible(save, cat);
    expect(vis(cat.byId.get('isrc:s-test-letter')!)).toBe(true);
    expect(vis(cat.byId.get('isrc:s-test-heldout')!)).toBe(false);
    expect(vis(cat.byId.get('claim:c-test-geniza')!)).toBe(true);
    save.ext = {
      investigations: {
        'test-geniza': { ...emptyInvestigationState(), finished: true },
      },
    };
    vis = makeVisible(save, cat);
    expect(vis(cat.byId.get('isrc:s-test-heldout')!)).toBe(true);
  });

  it('catalogue lessons point at real records and never give the answer away in a name', () => {
    for (const l of LESSONS) {
      for (const id of [...l.targets, ...Object.keys(l.lures)]) expect(cat.byId.has(id), `${l.id}: ${id}`).toBe(true);
      for (const id of l.targets) {
        const r = cat.byId.get(id)!;
        // The task does not name the record it asks for.
        expect(fold(l.task), l.id).not.toContain(fold(r.title));
        if (l.check === 'answer') {
          // The answer is in the record's own text, but not in its collection's name or the task.
          expect(
            l.accept!.some((a) => fold(r.text).includes(fold(a))),
            l.id,
          ).toBe(true);
          for (const a of l.accept!) {
            expect(fold(r.collection), `${l.id} collection`).not.toContain(fold(a));
            expect(fold(l.task), `${l.id} task`).not.toContain(fold(a));
          }
        }
      }
    }
  });

  it('method guides cite worked examples that exist', () => {
    expect(GUIDES.map((g) => g.id)).toEqual(['g-sourcing', 'g-corroboration', 'g-numbers', 'g-oral', 'g-provenance']);
    for (const g of GUIDES) for (const id of g.example.records) expect(cat.byId.has(id), `${g.id}: ${id}`).toBe(true);
  });
});
