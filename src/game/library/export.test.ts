import { describe, expect, it } from 'vitest';
import { AGES } from '../content';
import { freshSave } from '../state/save';
import type { InvestigationState } from '../investigation/types';
import { emptyInvestigationState } from '../investigation/types';
import { buildCatalogue } from './catalogue';
import { toHtml, toMarkdown, toText, type Doc } from './doc';
import { notebookBibtex, notebookDoc, filterNotes, parseTags } from './notebook';
import { portfolioDoc } from './portfolio';
import { dossierDoc } from './research';
import { freshResearch, libState, type Note } from './state';
import { reportsJson } from './reports';
import { FIXTURE_INVESTIGATION } from './fixture.test-data';

const cat = buildCatalogue(AGES, [FIXTURE_INVESTIGATION]);
const evil = 'Pepper & <script>alert("x")</script> *not bold* [link](http://x) # not a heading\n- not a list';

/** Structural Markdown check: headings, lists and quotes are well formed, and no raw HTML survives. */
function validMarkdown(md: string) {
  expect(md.startsWith('# ')).toBe(true);
  expect(md.endsWith('\n')).toBe(true);
  for (const line of md.split('\n')) {
    if (/^#+/.test(line)) expect(line, line).toMatch(/^#{1,3} \S/);
    if (/^\s*[-*+] /.test(line)) expect(line.trim().length).toBeGreaterThan(2);
  }
  const outsideFences = md.replace(/(```|~~~~)[\s\S]*?\1/g, '');
  // Every < is escaped outside code fences.
  expect(/(^|[^\\])</.test(outsideFences)).toBe(false);
  // Fences are balanced.
  expect((md.match(/^```$/gm) || []).length % 2).toBe(0);
}

/** XHTML-parse the document: malformed markup fails. */
function validHtml(html: string) {
  expect(html.startsWith('<!DOCTYPE html>')).toBe(true);
  const body = html.replace(/^<!DOCTYPE html>\s*/, '').replace('<html lang="en-GB">', '<html xmlns="http://www.w3.org/1999/xhtml" lang="en-GB">');
  const doc = new DOMParser().parseFromString(body, 'application/xhtml+xml');
  expect(doc.getElementsByTagName('parsererror').length).toBe(0);
  expect(html).not.toContain('<script>');
  expect(doc.querySelector('title')?.textContent).toBeTruthy();
}

const note = (over: Partial<Note> = {}): Note => ({
  id: 'n1',
  title: 'On al-Bakrī',
  text: evil,
  tags: ['provenance', 'west-africa'],
  attach: { kind: 'record', ref: 'src:d6-al-bakri' },
  cites: ['src:d3-hammurabi', 'work:nope|0|missing'],
  created: 1_700_000_000_000,
  updated: 1_700_000_000_000,
  ...over,
});

describe('exports', () => {
  it('the notebook exports valid Markdown, plain text and HTML with user text escaped', () => {
    const d = notebookDoc(cat, [note()]);
    const md = toMarkdown(d);
    validMarkdown(md);
    expect(md).toContain('\\<script\\>');
    expect(md).toContain('\\- not a list');
    const html = toHtml(d);
    validHtml(html);
    expect(html).toContain('&lt;script&gt;');
    const txt = toText(d);
    expect(txt).toContain('MY CHRONICLE NOTEBOOK\n=====');
    expect(txt).toContain('On al-Bakrī\n-----');
  });

  it('the bibliography holds only real catalogue items', () => {
    const bib = notebookBibtex(cat, [note()]);
    expect(bib).toContain('CHRONICLE catalogue src:d3-hammurabi');
    expect(bib).toContain('CHRONICLE catalogue src:d6-al-bakri');
    expect(bib).not.toContain('missing');
    const entries = bib.match(/^@\w+\{/gm) || [];
    expect(entries.length).toBe(2);
    // Braces balance (escaped braces excluded).
    const raw = bib.replace(/\\[{}]/g, '');
    expect((raw.match(/\{/g) || []).length).toBe((raw.match(/\}/g) || []).length);
  });

  it('the dossier exports valid Markdown and HTML', () => {
    const rs = freshResearch(true);
    rs.field = 'medieval-trade';
    rs.question = evil;
    rs.thesis = 'Merchants trusted agents because courts and reputation worked together, although the evidence is uneven.';
    rs.certainty = 'plausible';
    rs.sources = [
      { id: 'src:d6-al-bakri', why: 'A <b>compiled</b> account' },
      { id: 'isrc:s-test-letter', why: '' },
    ];
    rs.scholarship = [
      {
        id: [...cat.byId.keys()].find((k) => k.startsWith('work:levtzion'))!,
        stance: 'frames',
        note: '',
      },
    ];
    rs.board = { 'src:d6-al-bakri': 'complicates' };
    const d = dossierDoc(cat, rs);
    validMarkdown(toMarkdown(d));
    validHtml(toHtml(d));
    expect(toMarkdown(d)).toContain('Bibliography');
  });

  it('the portfolio includes completed Ages and investigations with their reports', () => {
    const save = freshSave();
    save.ageDone = { 'deep-past': true, crossroads: true };
    save.gateScores = { 'd1-gate': 0.9 };
    save.essays = {
      'd1-gate': {
        text: evil,
        score: 9,
        feedback: 'Sharper thesis needed.',
        at: 1,
      },
    };
    const st: InvestigationState = {
      ...emptyInvestigationState(),
      finished: true,
      known: ['s-test-letter'],
    };
    save.ext = { investigations: { 'test-geniza': st } };
    libState(save).dossiers.push({
      id: 'd1',
      practice: true,
      title: 'T',
      field: 'Medieval trade',
      at: 1,
      doc: {
        title: 'Dossier: T',
        blocks: [
          { t: 'h2', text: 'Thesis' },
          { t: 'quote', text: 'x' },
        ],
      },
    });
    const d: Doc = portfolioDoc(cat, save);
    const md = toMarkdown(d);
    validMarkdown(md);
    validHtml(toHtml(d));
    expect(md).toContain('Test case: a letter from the geniza');
    expect(md).toContain('Calibration of conclusions');
    expect(md).toContain('Age I: The Deep Past');
    expect(md).toContain('Dossier: T');
    // It read the investigations slice without creating or changing it.
    expect(Object.keys(save.ext!.investigations as object)).toEqual(['test-geniza']);
  });

  it('reports export as JSON that says historian review is pending', () => {
    const json = JSON.parse(
      reportsJson(cat, [
        {
          id: 'r1',
          ref: 'claim:c-test-geniza',
          refTitle: 'x',
          quote: '',
          problem: 'Seems overstated',
          suggestion: '',
          evidence: '',
          severity: 'minor',
          created: 1,
          status: 'pending historian review',
        },
      ]),
    );
    expect(json.status).toBe('Historian review pending');
    expect(json.reports[0].record.type).toBe('claim');
  });

  it('notes filter by tag and text', () => {
    const a = note({ id: 'a', tags: ['trade'], text: 'pepper prices' });
    const b = note({ id: 'b', tags: ['law'], text: 'courts' });
    expect(filterNotes(cat, [a, b], 'pepper').map((n) => n.id)).toEqual(['a']);
    expect(filterNotes(cat, [a, b], '', ['law']).map((n) => n.id)).toEqual(['b']);
    expect(parseTags('Trade, #Indian Ocean, trade')).toEqual(['trade', 'indian-ocean']);
  });
});
