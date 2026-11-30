/**
 * The Research Campaign: ten steps from a field to a dossier. All checking
 * here is offline and transparent; optional AI feedback is layered on top in
 * the UI and is constrained to the catalogue.
 */
import type { Age, DebateStation, SeminarStation } from '../content/types';
import type { Certainty, Move } from '../investigation/types';
import type { CatRecord, Catalogue } from './catalogue';
import { ageLabel, isDocument } from './catalogue';
import { bibClassOf, bibliography, bibtexEntry, citation, INVENTED_HEADING, isPrimary } from './bib';
import type { Block, Doc } from './doc';
import { regionsIn } from './places';
import { search } from './search';
import type { Column, ResearchState } from './state';
import { fold, isStop, words } from './text';

export interface Field {
  id: string;
  name: string;
  blurb: string;
  /** Debate and seminar station ids whose positions are the field's competing explanations. */
  debates: string[];
  /** Catalogue subjects that seed source suggestions. */
  subjects: string[];
  /** Ages whose investigation seminars also belong here. */
  investigationAges?: number[];
}

export const FIELDS: Field[] = [
  {
    id: 'state-formation',
    name: 'Ancient state formation',
    blurb: 'Why, where and how the first states arose, and what they cost.',
    debates: ['d3-gate', 'd2-gate', 'd5-seminar'],
    subjects: ['States and empires', 'Cities and settlement', 'Writing, records and archives'],
  },
  {
    id: 'empires',
    name: 'Comparative empires',
    blurb: 'How empires held together, fell apart, and were remembered.',
    debates: ['d5-gate', 'd8-seminar', 'd9-gate'],
    subjects: ['States and empires', 'War and violence', 'Colonialism and empire-building'],
  },
  {
    id: 'economic',
    name: 'Economic development',
    blurb: 'Why some economies grew and others did not, and when the gaps opened.',
    debates: ['d10-gate', 'd12-seminar', 'd7-gate'],
    subjects: ['Economy and labour', 'Trade and exchange'],
  },
  {
    id: 'religion',
    name: 'Religious transmission',
    blurb: 'How teachings travelled, were dated, translated and canonised.',
    debates: ['d4-gate', 'd4-seminar'],
    subjects: ['Religion and belief', 'Ideas and philosophy'],
  },
  {
    id: 'medieval-trade',
    name: 'Medieval trade',
    blurb: 'Merchants, monsoons, partnerships and the institutions of trust.',
    debates: ['d6-seminar', 'd7-gate'],
    subjects: ['Trade and exchange', 'Travel, encounter and migration'],
    investigationAges: [6, 7],
  },
  {
    id: 'intellectual',
    name: 'Intellectual movements',
    blurb: 'Ideas, the people who carried them, and the labels historians gave them.',
    debates: ['d4-gate', 'd12-gate', 'd6-gate'],
    subjects: ['Ideas and philosophy', 'Memory and historiography'],
  },
  {
    id: 'revolution',
    name: 'Revolutionary politics',
    blurb: 'Risings, rights and the names we give them.',
    debates: ['d10-seminar'],
    subjects: ['Revolution and political ideas', 'War and violence'],
    investigationAges: [10],
  },
  {
    id: 'colonial',
    name: 'Colonial institutions',
    blurb: 'Tribute, inspection, compensation and the archives empires made.',
    debates: ['d8-seminar', 'd9-seminar', 'd7-seminar', 'd10-seminar'],
    subjects: ['Colonialism and empire-building', 'Slavery and unfree labour'],
  },
  {
    id: 'technology',
    name: 'Technological change',
    blurb: 'Tools, guns, machines: what drove invention, and what it changed.',
    debates: ['d9-gate', 'd10-gate', 'd1-gate'],
    subjects: ['Science, technology and medicine', 'Economy and labour'],
  },
  {
    id: 'demography',
    name: 'Historical demography',
    blurb: 'Counting births, deaths and migrations, and arguing about the counts.',
    debates: ['d11-seminar', 'd7-gate'],
    subjects: ['Disease, death and demography'],
  },
  {
    id: 'environment',
    name: 'Environmental history',
    blurb: 'Climate, soils, forests and disease as historical forces.',
    debates: ['d2-seminar', 'd5-gate', 'd2-gate'],
    subjects: ['Environment and climate', 'Farming and food'],
  },
  {
    id: 'globalisation',
    name: 'Globalisation',
    blurb: 'Connection, divergence and convergence across the world economy.',
    debates: ['d12-seminar', 'd10-gate', 'd9-seminar'],
    subjects: ['Trade and exchange', 'Economy and labour'],
  },
  {
    id: 'social',
    name: 'Social movements',
    blurb: 'How ordinary people joined, resisted and remembered collective action.',
    debates: ['d10-seminar', 'd11-gate'],
    subjects: ['Revolution and political ideas', 'Memory and historiography'],
  },
];

export const fieldById = (id?: string) => FIELDS.find((f) => f.id === id);

export const STEPS = [
  'Choose a field',
  'Ask a question',
  'Find sources',
  'Assess scholarship',
  'Build a bibliography',
  'Weigh explanations',
  'Organise evidence',
  'Form a thesis',
  'Answer criticism',
  'Your dossier',
];

/* --------------------------- explanations in a field --------------------------- */

export interface Explanation {
  id: string;
  scholar: string;
  work: string;
  year: number;
  position: string;
  debate: string;
  age: number;
}

export function explanationsFor(cat: Catalogue, field: Field, includeInvestigation: (id: string) => boolean = () => true): Explanation[] {
  const out: Explanation[] = [];
  for (const age of cat.ages)
    for (const st of age.stations)
      if ((st.kind === 'debate' || st.kind === 'seminar') && field.debates.includes(st.id))
        for (const s of (st as DebateStation | SeminarStation).scholars)
          out.push({
            id: `${st.id}|${fold(s.name).slice(0, 24)}|${s.year}`,
            scholar: s.name,
            work: s.work,
            year: s.year,
            position: s.position,
            debate: st.title,
            age: age.num,
          });
  for (const q of cat.investigations)
    if (field.investigationAges?.includes(q.age) && includeInvestigation(q.id))
      for (const s of q.seminar.scholars)
        out.push({
          id: `${q.seminar.id}|${fold(s.name).slice(0, 24)}|${s.year}`,
          scholar: s.name,
          work: s.work,
          year: s.year,
          position: s.position,
          debate: q.seminar.title,
          age: q.age,
        });
  return out;
}

export function debateLabel(cat: Catalogue, id: string): string {
  for (const a of cat.ages) for (const st of a.stations) if (st.id === id && (st.kind === 'debate' || st.kind === 'seminar')) return `${st.title} (${ageLabel(a.num)})`;
  return id;
}

/** Suggested catalogue records for a field: the debates' works and records on its subjects. */
export function suggestions(cat: Catalogue, field: Field, visible: (r: CatRecord) => boolean, kind: 'sources' | 'scholarship'): CatRecord[] {
  const ex = explanationsFor(cat, field);
  if (kind === 'scholarship') {
    const ids = new Set<string>();
    for (const r of cat.records)
      if (r.type === 'work' && visible(r) && r.appearances.some((a) => field.debates.includes(a.ref || '') || ex.some((e) => e.work === r.bib?.title || r.title === e.work))) ids.add(r.id);
    const ages = new Set(ex.map((e) => e.age));
    for (const r of cat.records)
      if (r.type === 'work' && visible(r) && r.appearances.some((a) => ages.has(a.age) && /Reading list/.test(a.role)) && r.subjects.some((s) => field.subjects.includes(s))) ids.add(r.id);
    return [...ids].map((id) => cat.byId.get(id)!).slice(0, 40);
  }
  // Primary sources first, then evidence cards, scholarship, composites and fiction.
  const rank = (r: CatRecord) => ['source', 'evidence', 'study', 'composite', 'fiction'].indexOf(r.type);
  return cat.records
    .filter((r) => (isDocument(r) || r.type === 'evidence') && visible(r) && r.subjects.some((s) => field.subjects.includes(s)))
    .sort((a, b) => Number(isPrimary(b)) - Number(isPrimary(a)) || rank(a) - rank(b) || (a.ages[0] || 0) - (b.ages[0] || 0))
    .slice(0, 60);
}

/** Record types the "find sources" step offers: every document, and evidence cards. */
export const SOURCE_TYPES: CatRecord['type'][] = ['source', 'study', 'composite', 'fiction', 'evidence'];

/* ------------------------------ question checker ------------------------------ */

export interface Check {
  ok: boolean;
  label: string;
  advice: string;
}

export interface QuestionReport {
  specific: Check[];
  answerable: Check[];
  significant: Check[];
  matches: CatRecord[];
  pass: boolean;
}

const TIME_RE =
  /\b\d{3,4}s?\b|\bcentur(y|ies)\b|\bBCE\b|\bCE\b|\bmillenni|\bmedieval\b|\bancient\b|\bearly modern\b|\bdynasty\b|\bperiod\b|\bera\b|\b(Tang|Song|Ming|Qing|Han|Shang|Zhou|Maurya|Mughal|Ottoman|Abbasid|Fatimid|Inka|Inca|Mexica|Roman|Neolithic|Bronze Age|Victorian)\b/i;

export function checkQuestion(cat: Catalogue, q: string, significance: string, field: Field | undefined, visible: (r: CatRecord) => boolean): QuestionReport {
  const text = q.trim();
  const ws = words(text);
  const caps = text
    .split(/\s+/)
    .slice(1)
    .filter((w) => /^[A-ZÀ-ÖØ-Þ][\p{L}'-]{2,}/u.test(w));
  const hasPlace = regionsIn(text).length > 0 || caps.length > 0;
  const hasTime = TIME_RE.test(text);
  const broad = /\b(world history|all of history|humanity|human history|always|everything|everyone)\b/i.test(text);
  const specific: Check[] = [
    {
      ok: hasPlace,
      label: 'Names a place, people or institution',
      advice: hasPlace ? 'Good: the question is anchored somewhere.' : 'Anchor it: which place, people or institution?',
    },
    {
      ok: hasTime,
      label: 'Names a time',
      advice: hasTime ? 'Good: the question has a period.' : 'Add a period or dates, so evidence can be tested against it.',
    },
    {
      ok: !broad && ws.length >= 6,
      label: 'Narrow enough to answer',
      advice: broad
        ? 'Words like "humanity" or "always" make a question unanswerable. Narrow the scope.'
        : ws.length < 6
          ? 'Too short to be precise. Say what, where and when.'
          : 'Scope looks workable.',
    },
  ];
  const counterfactual = /\bwhat if\b|\bwould have\b|\bwould .* have been\b|\bif .* had\b/i.test(text);
  const evaluative = /\b(best|worst|greatest|good or bad|right or wrong|evil|heroic)\b/i.test(text);
  const open = /^(how|why|to what extent|in what ways?|what explains|what role|which|what made|what did)\b/i.test(text);
  const yesNo = /^(is|was|were|did|does|do|can|could|has|had)\b/i.test(text);
  // Evidence: records that contain at least two of the question's content words.
  const content = ws.filter((w) => !isStop(w) && w.length > 3);
  const counts = new Map<string, { r: CatRecord; n: number }>();
  for (const w of content.slice(0, 10)) {
    for (const h of search(cat, w, { types: SOURCE_TYPES }, { visible }).hits) {
      const c = counts.get(h.rec.id) || { r: h.rec, n: 0 };
      c.n++;
      counts.set(h.rec.id, c);
    }
  }
  const need = content.length >= 2 ? 2 : 1;
  const matches = [...counts.values()]
    .filter((c) => c.n >= need)
    .sort((a, b) => b.n - a.n)
    .map((c) => c.r)
    .slice(0, 12);
  const answerable: Check[] = [
    {
      ok: !counterfactual,
      label: 'Asks about what happened',
      advice: counterfactual ? 'Counterfactuals are useful tests, but as a research question they ask for evidence that cannot exist. Ask what did happen and why.' : 'Good: evidence can bear on it.',
    },
    {
      ok: !evaluative,
      label: 'Avoids a bare value judgement',
      advice: evaluative ? '"Best" or "good" needs criteria. Say by what measure, or ask what caused or changed.' : 'No bare value judgement.',
    },
    {
      ok: open || !yesNo,
      label: 'Open, not yes-or-no',
      advice: open
        ? 'Good: "how", "why" or "to what extent" invite an argument.'
        : yesNo
          ? 'Try "To what extent…" or "Why…" instead of a yes-or-no question.'
          : 'Consider opening with "How", "Why" or "To what extent".',
    },
    {
      ok: matches.length >= 2,
      label: 'The catalogue holds evidence on it',
      advice:
        matches.length >= 2 ? `${matches.length} records in the catalogue bear on these words.` : 'Few catalogue records match. Reword it with terms the sources use, or choose a different case.',
    },
  ];
  const sig = significance.trim();
  const sigWords = words(sig).length;
  const field_ex = field ? explanationsFor(cat, field) : [];
  const surnames = field_ex.map((e) =>
    fold(
      e.scholar
        .split(/,|&| and /)[0]
        .trim()
        .split(/\s+/)
        .pop() || '',
    ),
  );
  const both = fold(`${text} ${sig}`);
  const engages = surnames.some((s) => s && both.includes(s)) || /\bdebate|argu|historians?\b|interpret|scholars?\b/i.test(sig);
  const causal = /\b(why|how|explain|cause|caus|change|compare|consequen|extent|effect)\b/i.test(text);
  const significant: Check[] = [
    {
      ok: sigWords >= 12,
      label: 'Says why it matters',
      advice: sigWords >= 12 ? 'Good: you have said what the answer would change.' : 'Write a sentence or two: who would care about the answer, and why?',
    },
    {
      ok: engages,
      label: 'Engages a debate',
      advice: engages ? 'Good: it speaks to what historians have argued.' : "Name a debate or historian it speaks to; the field's explanations are listed in step 6.",
    },
    {
      ok: causal,
      label: 'Asks for explanation or comparison',
      advice: causal ? 'Good: it asks why or how, not only what.' : 'Questions of cause, change or comparison make for stronger research.',
    },
  ];
  const pass = specific.filter((c) => c.ok).length >= 2 && answerable.slice(0, 2).every((c) => c.ok);
  return { specific, answerable, significant, matches, pass };
}

/* ------------------------------ thesis checker ------------------------------ */

export function checkThesis(t: string): Check[] {
  const s = t.trim();
  const n = words(s).length;
  return [
    {
      ok: n >= 15,
      label: 'A full claim',
      advice: n >= 15 ? 'Long enough to make an argument.' : 'A thesis is a claim with reasons. Write at least a full sentence.',
    },
    {
      ok: /\b(because|since|as a result|due to|owing to|driven by|caused|explains?|shows?|led to|reflects?)\b/i.test(s),
      label: 'Gives a reason',
      advice: 'Say why: "…because…", "…was driven by…".',
    },
    {
      ok: /\b(although|though|while|whereas|but|however|despite|rather than|not simply|only|mainly|largely|in part)\b/i.test(s),
      label: 'Qualifies itself',
      advice: 'Concede a limit or a rival view: "although…", "rather than…", "in part…".',
    },
    {
      ok: TIME_RE.test(s) || regionsIn(s).length > 0,
      label: 'States its scope',
      advice: 'Say where and when the claim holds.',
    },
  ];
}

/* --------------------------------- criticism --------------------------------- */

export interface Criticism {
  id: string;
  by: string;
  text: string;
  /** What a strong answer does. */
  hint: string;
}

const CRITICS = ['Dr Hana Sato', 'Tobias Wren', 'Dr Amara Okafor', 'Prof. Lucien Tavernier', 'Teodor Vance'];

export function criticisms(cat: Catalogue, rs: ResearchState): Criticism[] {
  const field = fieldById(rs.field);
  const srcs = rs.sources.map((s) => cat.byId.get(s.id)).filter((r): r is CatRecord => !!r);
  const prim = srcs.filter(isPrimary);
  const out: Criticism[] = [];
  const fns = new Set(prim.map((r) => r.fn || r.docType));
  if (prim.length && fns.size <= 1)
    out.push({
      id: 'one-voice',
      by: CRITICS[1],
      text: `All your primary evidence comes from one kind of record (${[...fns][0] || 'one type'}). Whose perspective could such records never show?`,
      hint: 'Concede the limit, or find a record made by someone else for another purpose.',
    });
  const cols = Object.values(rs.board);
  if (!cols.includes('complicates'))
    out.push({
      id: 'no-counter',
      by: CRITICS[4],
      text: 'Your board has nothing in the "complicates" column. Is there really no evidence against you, or did you not look?',
      hint: 'Name a record that complicates your thesis, then explain why your thesis survives it.',
    });
  if ((rs.certainty === 'established' || rs.certainty === 'strong') && prim.length < 3)
    out.push({
      id: 'overclaim',
      by: CRITICS[1],
      text: `You call your thesis "${rs.certainty}" on ${prim.length} primary source${prim.length === 1 ? '' : 's'}. Is that confidence earned?`,
      hint: 'Lower your certainty, or show why so few sources suffice.',
    });
  if (field) {
    const ex = explanationsFor(cat, field);
    const chosen = new Set(rs.scholarship.map((s) => cat.byId.get(s.id)?.title));
    const rival = ex.find((e) => rs.explanations[e.id]?.verdict !== 'supported' && !chosen.has(e.work.replace(/^"([^"]+)".*$/, '$1'))) || ex[0];
    if (rival)
      out.push({
        id: 'rival',
        by: CRITICS[3],
        text: `${rival.scholar} (${rival.year}) argued: "${rival.position}" How does your thesis answer this?`,
        hint: 'Distinguish your case from theirs, concede what they get right, or bring evidence against them.',
      });
  }
  const spans = prim.map((r) => r.made).filter(Boolean);
  if (spans.length >= 2) {
    const lo = Math.min(...spans.map((s) => s!.from));
    const hi = Math.max(...spans.map((s) => s!.to));
    if (hi - lo > 400)
      out.push({
        id: 'span',
        by: CRITICS[0],
        text: `Your primary sources were made across some ${Math.round((hi - lo) / 100)} centuries. Can one explanation cover them all?`,
        hint: 'Distinguish periods, or narrow your question.',
      });
  }
  if (srcs.some((r) => r.authenticity === 'paraphrase'))
    out.push({
      id: 'paraphrase',
      by: CRITICS[2],
      text: 'You rely on a close paraphrase. Have you checked the full translation before building on its wording?',
      hint: 'Clarify which points rest on wording and which on content; name the translation to check.',
    });
  if (srcs.some((r) => r.type === 'composite'))
    out.push({
      id: 'composite',
      by: CRITICS[1],
      text: 'One of your documents is a composite teaching document. It cannot carry evidential weight outside the game.',
      hint: 'Concede it, and say which real records it was modelled on.',
    });
  if (srcs.some((r) => r.type === 'fiction'))
    out.push({
      id: 'fiction',
      by: CRITICS[2],
      text: 'One of your documents is in-game fiction, written by a member of the Archive who does not exist. What does it show, beyond what its author believed?',
      hint: 'Concede that it is not evidence, and rest the point on a real source or a published study.',
    });
  if (out.length < 3)
    out.push({
      id: 'so-what',
      by: CRITICS[2],
      text: 'Suppose you are right. What follows? Which wider question does your answer change?',
      hint: 'Clarify the significance: connect your thesis to a debate in your field.',
    });
  if (out.length < 3)
    out.push({
      id: 'sources',
      by: CRITICS[0],
      text: 'What kind of evidence would prove you wrong, and have you looked for it?',
      hint: 'Name the test, and what you found.',
    });
  return out.slice(0, 5);
}

export const MOVES: { id: Move; label: string; blurb: string }[] = [
  {
    id: 'concede',
    label: 'Concede',
    blurb: 'Accept the point and say what it changes.',
  },
  {
    id: 'qualify',
    label: 'Qualify',
    blurb: 'Narrow your claim so the objection no longer bites.',
  },
  {
    id: 'evidence',
    label: 'Bring evidence',
    blurb: 'Answer with a record from the catalogue.',
  },
  {
    id: 'counterexample',
    label: 'Counter-example',
    blurb: 'Show a case that cuts the other way.',
  },
  {
    id: 'distinguish',
    label: 'Distinguish',
    blurb: 'Show your case differs from the one the objection assumes.',
  },
  { id: 'clarify', label: 'Clarify', blurb: 'Define your terms or scope.' },
  { id: 'restate', label: 'Restate', blurb: 'Repeat your thesis.' },
  { id: 'dismiss', label: 'Dismiss', blurb: 'Set the objection aside.' },
];

/** Offline feedback on a response to criticism: 0 poor, 1 adequate, 2 strong. */
export function judgeResponse(r: { move: Move; text: string; cite?: string }): {
  quality: 0 | 1 | 2;
  feedback: string;
} {
  const n = words(r.text).length;
  if (r.move === 'dismiss')
    return {
      quality: 0,
      feedback: 'Dismissing an objection leaves it standing. Strong historians answer the best version of the other case.',
    };
  if (r.move === 'restate')
    return {
      quality: 0,
      feedback: 'Restating a claim is not defending it. What does the objection get wrong, or right?',
    };
  if (n < 12)
    return {
      quality: 1,
      feedback: 'Say more: a sentence or two that shows how the move answers this objection.',
    };
  if ((r.move === 'evidence' || r.move === 'counterexample') && !r.cite)
    return {
      quality: 1,
      feedback: 'You chose to answer with evidence: cite the record from the catalogue.',
    };
  if (r.move === 'concede' || r.move === 'qualify')
    return {
      quality: 2,
      feedback: 'Conceding or qualifying where the evidence requires makes a thesis stronger. Revise your thesis in step 8 if the scope has changed.',
    };
  return {
    quality: 2,
    feedback: 'A substantive answer that engages the objection.',
  };
}

/* ---------------------------------- dossier ---------------------------------- */

export const CERTAINTY_LABEL: Record<Certainty, string> = {
  established: 'Established',
  strong: 'Strongly supported',
  plausible: 'Plausible',
  uncertain: 'Uncertain',
  unsupported: 'Unsupported',
};

const COL_LABEL: Record<Column, string> = {
  supports: 'Supports the thesis',
  complicates: 'Complicates the thesis',
  context: 'Context',
};

export function dossierIds(rs: ResearchState): string[] {
  return [
    ...rs.sources.map((s) => s.id),
    ...rs.scholarship.map((s) => s.id),
    ...Object.values(rs.criticisms)
      .map((c) => c.cite || '')
      .filter(Boolean),
    ...Object.values(rs.explanations)
      .map((e) => e.source || '')
      .filter(Boolean),
  ];
}

export function dossierDoc(cat: Catalogue, rs: ResearchState, ages: Age[] = cat.ages): Doc {
  const field = fieldById(rs.field);
  const B: Block[] = [];
  const rec = (id: string) => cat.byId.get(id);
  B.push({
    t: 'meta',
    rows: [
      ['Field', field?.name || 'Not chosen'],
      ['Mode', rs.practice ? 'Practice dossier' : 'Research campaign'],
      ['Started', new Date(rs.started).toISOString().slice(0, 10)],
      ...(rs.finished ? ([['Completed', new Date(rs.finished).toISOString().slice(0, 10)]] as [string, string][]) : []),
      ['Certainty', rs.certainty ? CERTAINTY_LABEL[rs.certainty] : 'Not stated'],
    ],
  });
  B.push({ t: 'h2', text: 'Thesis' }, { t: 'quote', text: rs.thesis || '(No thesis yet.)' });
  B.push({ t: 'h2', text: 'Research question' }, { t: 'p', text: rs.question || '(No question yet.)' });
  if (rs.significance) B.push({ t: 'h3', text: 'Why it matters' }, { t: 'p', text: rs.significance });
  B.push({ t: 'h2', text: 'Sources' });
  if (rs.sources.length)
    B.push({
      t: 'ul',
      items: rs.sources.map((s) => {
        const r = rec(s.id);
        return `${r ? citation(r) : s.id}${s.why ? ` Why: ${s.why}` : ''}`;
      }),
    });
  else B.push({ t: 'p', text: 'No sources chosen.' });
  B.push({ t: 'h2', text: 'Scholarship' });
  if (rs.scholarship.length)
    B.push({
      t: 'ul',
      items: rs.scholarship.map((s) => {
        const r = rec(s.id);
        return `${r ? citation(r) : s.id} Stance: ${s.stance}.${s.note ? ` ${s.note}` : ''}`;
      }),
    });
  else B.push({ t: 'p', text: 'No scholarship assessed.' });
  if (field) {
    const ex = explanationsFor(cat, field).filter((e) => rs.explanations[e.id]);
    if (ex.length) {
      B.push({ t: 'h2', text: 'Competing explanations' });
      B.push({
        t: 'ul',
        items: ex.map((e) => {
          const v = rs.explanations[e.id];
          const src = v.source ? rec(v.source)?.title : '';
          return `${e.scholar} (${e.year}): ${e.position} Verdict: ${v.verdict}${src ? `, tested against "${src}"` : ''}.${v.note ? ` ${v.note}` : ''}`;
        }),
      });
    }
  }
  const board = Object.entries(rs.board);
  if (board.length) {
    B.push({ t: 'h2', text: 'Evidence board' });
    for (const col of ['supports', 'complicates', 'context'] as Column[]) {
      const items = board.filter(([, c]) => c === col).map(([id]) => rec(id)?.title || id);
      if (items.length) B.push({ t: 'h3', text: COL_LABEL[col] }, { t: 'ul', items });
    }
  }
  const crit = criticisms(cat, rs).filter((c) => rs.criticisms[c.id]);
  if (crit.length) {
    B.push({ t: 'h2', text: 'Criticism and response' });
    for (const c of crit) {
      const a = rs.criticisms[c.id];
      const cited = a.cite ? rec(a.cite)?.title : '';
      B.push(
        { t: 'p', text: `${c.by}: ${c.text}` },
        {
          t: 'quote',
          text: `${MOVES.find((m) => m.id === a.move)?.label || a.move}: ${a.text}${cited ? ` (citing "${cited}")` : ''}`,
        },
      );
    }
  }
  const ai = Object.entries(rs.ai || {});
  if (ai.length) {
    B.push({ t: 'h2', text: 'AI feedback (Claude, not a historian)' });
    B.push({
      t: 'note',
      text: "Generated feedback, constrained to the catalogue. It may be wrong; it is not a historian's review.",
    });
    for (const [k, v] of ai) B.push({ t: 'h3', text: k }, { t: 'p', text: v });
  }
  const bib = bibliography(cat, dossierIds(rs));
  B.push({ t: 'h2', text: 'Bibliography' });
  if (bib.primary.length) B.push({ t: 'h3', text: 'Primary sources' }, { t: 'ul', items: bib.primary.map(citation) });
  if (bib.secondary.length) B.push({ t: 'h3', text: 'Secondary works and reference' }, { t: 'ul', items: bib.secondary.map(citation) });
  if (bib.invented.length) B.push({ t: 'h3', text: INVENTED_HEADING }, { t: 'ul', items: bib.invented.map(citation) });
  if (bib.bibtex) B.push({ t: 'h3', text: 'BibTeX-like entries' }, { t: 'pre', text: bib.bibtex });
  B.push({
    t: 'note',
    text: `Every item cited is a record in CHRONICLE's catalogue, drawn from ${ages.length} Ages${cat.investigations.length ? ` and ${cat.investigations.length} investigation${cat.investigations.length === 1 ? '' : 's'}` : ''}. Composite teaching documents and in-game fiction are labelled as such and are not real sources.`,
  });
  return {
    title: rs.question ? `Dossier: ${rs.question}` : 'Research dossier',
    subtitle: field ? `A ${rs.practice ? 'practice ' : ''}dossier in ${field.name.toLowerCase()}` : undefined,
    blocks: B,
  };
}

/** Which steps are complete enough to move on from. */
export function stepReady(cat: Catalogue, rs: ResearchState, step: number): { ok: boolean; why: string } {
  switch (step) {
    case 0:
      return rs.field ? { ok: true, why: '' } : { ok: false, why: 'Choose a field.' };
    case 1:
      return words(rs.question).length >= 6 ? { ok: true, why: '' } : { ok: false, why: 'Write a question of at least six words.' };
    case 2: {
      const prim = rs.sources.filter((s) => {
        const r = cat.byId.get(s.id);
        return r && isPrimary(r);
      }).length;
      return rs.sources.length >= 3 && prim >= 2
        ? { ok: true, why: '' }
        : {
            ok: false,
            why: 'Choose at least three records, two of them primary.',
          };
    }
    case 3:
      return rs.scholarship.length >= 2 ? { ok: true, why: '' } : { ok: false, why: 'Assess at least two works of scholarship.' };
    case 4: {
      const ids = [...rs.sources.map((s) => s.id), ...rs.scholarship.map((s) => s.id)];
      if (!ids.every((id) => rs.bibClass[id])) return { ok: false, why: 'Classify every entry: primary, secondary, or not a real source.' };
      const wrong = ids.filter((id) => {
        const r = cat.byId.get(id);
        return r && rs.bibClass[id] !== bibClassOf(r);
      }).length;
      return wrong ? { ok: false, why: `${wrong} entr${wrong === 1 ? 'y is' : 'ies are'} misfiled. Check your classification and correct ${wrong === 1 ? 'it' : 'them'}.` } : { ok: true, why: '' };
    }
    case 5:
      return Object.keys(rs.explanations).length >= 2 ? { ok: true, why: '' } : { ok: false, why: 'Weigh at least two explanations.' };
    case 6: {
      const ids = [...rs.sources.map((s) => s.id), ...rs.scholarship.map((s) => s.id)];
      return ids.every((id) => rs.board[id]) ? { ok: true, why: '' } : { ok: false, why: 'Place every card on the board.' };
    }
    case 7:
      return words(rs.thesis).length >= 15 && rs.certainty
        ? { ok: true, why: '' }
        : {
            ok: false,
            why: 'Write a thesis of at least fifteen words and state your certainty.',
          };
    case 8: {
      const cs = criticisms(cat, rs);
      const answered = cs.filter((c) => rs.criticisms[c.id] && words(rs.criticisms[c.id].text).length >= 5).length;
      return answered >= Math.min(3, cs.length) ? { ok: true, why: '' } : { ok: false, why: 'Answer at least three criticisms.' };
    }
    default:
      return { ok: true, why: '' };
  }
}

/** For AI feedback: the catalogue items the model may refer to. */
export function catalogueContext(cat: Catalogue, rs: ResearchState, visible: (r: CatRecord) => boolean): string {
  const ids = new Set(dossierIds(rs));
  const field = fieldById(rs.field);
  if (field) for (const r of suggestions(cat, field, visible, 'scholarship').slice(0, 20)) ids.add(r.id);
  return [...ids]
    .map((id) => cat.byId.get(id))
    .filter((r): r is CatRecord => !!r)
    .map((r) => `- [${r.id}] ${citation(r)}`)
    .join('\n');
}

export { bibtexEntry };
