import { describe, expect, it } from 'vitest';
import { FORMS, STAGE_ORDER, formById } from './bank';
import { autoScore, offlineScore, analyse } from './rubric';
import { contextWords, knownFor } from './scholars';
import { stageWeights } from './session';
import {
  scoreDiagram,
  diagramContext,
  scoreSourceBins,
  scoreAuthentication,
  scoreHistoriography,
  scoreMethod,
  scoreComparison,
  scoreDefence,
  scoreCalibration,
  stageScore,
  totalOf,
  outcomeOf,
  movePoints,
  bandOf,
  type PlayerLink,
  type DefenceResponse,
  type StageResult,
} from './scoring';
import { BOTS, expected, type Item } from '../guessing';
import type { DefenceForm, SourcesForm, CalibrationForm, SynthesisForm, StageId, VivaForm } from './types';

/**
 * Regression tests for the independent review of the Viva (REVIEW.md, M9 and
 * the last bullet of M1): keyword stuffing and nonsense links in Stage I,
 * feedback that contradicted the candidate's choices in Stages II and VIII,
 * and move labels that let a player choose defence replies by vocabulary.
 */

const mongol = () => formById('syn-mongol') as SynthesisForm;
const w = (f: SynthesisForm, text: string, links: PlayerLink[] | null, marks?: Record<string, number | null>) =>
  marks
    ? offlineScore(text, f.written, marks, knownFor(f), contextWords(f), links ? diagramContext(f, links) : undefined)
    : autoScore(text, f.written, knownFor(f), contextWords(f), links ? diagramContext(f, links) : undefined);

/** The reviewer's diagram (screenshot 98-viva-diagram.png) and justification (100-viva-selfmark.png). */
const REVIEWER_LINKS: PlayerLink[] = [
  { a: 'khuriltai', b: 'campaigns', type: 'causes' },
  { a: 'campaigns', b: 'split', type: 'causes' },
  { a: 'roads', b: 'worldsystem', type: 'enables' },
  { a: 'diamond', b: 'polo', type: 'causes' },
  { a: 'plague', b: 'ming', type: 'causes' },
];
const REVIEWER_TEXT =
  'The campaigns led to the four khanates, and this caused the protected roads, which therefore made possible the world system of Abu-Lughod in 1250 to 1350. The evidence is Marco Polo and Baghdad 1258. Because of this mechanism, trade grew. The link I am least sure of is the same roads leading to China in 1368, because the evidence is uncertain and plague is only probable. It may be that floods mattered more.';

describe('Stage I: links and justification', () => {
  it('no longer rates the reviewer\'s keyword-stuffed answer and nonsense link STRONG', () => {
    const f = mongol();
    const d = scoreDiagram(f, REVIEWER_LINKS);
    expect(d.detail.nonsense).toBe(1);
    expect(d.improve.join(' ')).toMatch(/belongs to no chain/);
    expect(d.strengths.join(' ')).not.toMatch(/contested link/);
    // the reviewer's own self-marks (S1 chain, S2 evidence, S4 limits), and the most generous honest ones
    const own = w(f, REVIEWER_TEXT, REVIEWER_LINKS, { chain: 0, evidence: 1, limits: 3 });
    const best = w(f, REVIEWER_TEXT, REVIEWER_LINKS);
    expect(own.per.chain, 'a chain of card labels with no mechanism').toBe(1);
    expect(own.per.evidence, 'names and a date with no reasoning').toBe(1);
    for (const r of [own, best]) {
      const s = stageScore('synthesis', d, [r]);
      expect(bandOf(s).id, `stage ${s.toFixed(2)}`).not.toBe('strong');
      expect(s).toBeLessThan(0.7);
    }
  });

  it('counts unknown and nonsensical links against the diagram instead of ignoring them', () => {
    const f = mongol();
    const core = f.links.filter((l) => l.status === 'core').map((l) => ({ a: l.a, b: l.b, type: l.types[0] }));
    const full = scoreDiagram(f, core).parts[0].score;
    const plusOdd = scoreDiagram(f, [...core, { a: 'baghdad', b: 'polo', type: 'causes' }]).parts[0].score;
    const plusNonsense = scoreDiagram(f, [...core, { a: 'diamond', b: 'polo', type: 'causes' }]).parts[0].score;
    expect(full).toBe(1);
    expect(plusOdd).toBeLessThan(full);
    expect(plusNonsense).toBeLessThan(plusOdd);
    // drawing every possible link is not a strategy
    const all: PlayerLink[] = [];
    for (const a of f.cards) for (const b of f.cards) if (a.id < b.id) all.push({ a: a.id, b: b.id, type: 'causes' });
    expect(scoreDiagram(f, all.slice(0, 10)).parts[0].score).toBeLessThan(0.3);
  });

  it('requires the justification to engage the ends of the links drawn', () => {
    const f = mongol();
    const text =
      'After the 1206 assembly reorganised his followers, the campaigns against the Jin and Khwarazm built an empire whose rulers protected merchants and envoys on the overland routes. Those routes knitted together the trade circuits Abu-Lughod described, with no single centre. I am least sure that the same roads carried plague to China, because the evidence makes it probable rather than proven.';
    const good: PlayerLink[] = [
      { a: 'khuriltai', b: 'campaigns', type: 'causes' },
      { a: 'campaigns', b: 'roads', type: 'enables' },
      { a: 'roads', b: 'worldsystem', type: 'enables' },
      { a: 'plague', b: 'ming', type: 'causes' },
    ];
    const elsewhere: PlayerLink[] = [
      { a: 'baghdad', b: 'split', type: 'causes' },
      { a: 'diamond', b: 'polo', type: 'causes' },
    ];
    const onDiagram = w(f, text, good);
    const offDiagram = w(f, text, elsewhere);
    expect(onDiagram.score).toBeGreaterThanOrEqual(0.8);
    expect(offDiagram.per.chain).toBeLessThanOrEqual(1);
    expect(offDiagram.score).toBeLessThan(onDiagram.score);
  });

  it('flags an asserted link the cards cannot carry, and an answer that ignores the diagram', () => {
    const f = mongol();
    const nonsense = w(f, 'The printed Diamond Sutra at Dunhuang in 868 led to Marco Polo\'s book, because printing spread his travels to readers across Eurasia. The roads made his journey possible. I am least sure of the plague link to China in 1368.', REVIEWER_LINKS);
    expect(nonsense.flags).toContain('unsupported-link');
    expect(nonsense.score).toBeLessThanOrEqual(0.5);
    const ignores = w(f, 'Empires rise and fall because of many factors, so historians argue about causes. Trade and religion mattered, and the evidence is often limited.', [{ a: 'khuriltai', b: 'campaigns', type: 'causes' }]);
    expect(ignores.flags).toContain('off-diagram');
    expect(ignores.score).toBeLessThanOrEqual(0.25);
  });

  it('dampens names and dates piled up without connective reasoning', () => {
    const f = mongol();
    const stuffed = 'Chinggis, 1206, Onon river and the Jin campaigns. Merv, Nishapur and Baghdad in 1258. Polo, Rustichello and Abu-Lughod with the world system. I am least sure of plague, which is uncertain.';
    const r = w(f, stuffed, REVIEWER_LINKS);
    expect(r.flags).toContain('stuffed');
    expect(r.score).toBeLessThanOrEqual(0.5);
  });

  it('keeps every synthesis model answer passing against the full diagram', () => {
    for (const f of FORMS.synthesis as SynthesisForm[]) {
      const ideal = f.links.map((l) => ({ a: l.a, b: l.b, type: l.types[0] }));
      for (const m of f.written.models) expect(w(f, m, ideal).score, f.id).toBeGreaterThanOrEqual(0.75);
    }
  });
});

describe('Stages II and VIII: feedback follows the direction of the candidate\'s errors', () => {
  it('Stage II: "Suggests only" everywhere is not told it let documents establish too much', () => {
    for (const f of FORMS.sources as SourcesForm[]) {
      const r = scoreSourceBins(f, Object.fromEntries(f.statements.map((s) => [s.id, 'suggests'])));
      const text = r.improve.join(' ');
      expect(text, f.id).not.toMatch(/establish more than they can/);
      expect(text, f.id).toMatch(/same column/);
      const over = f.statements.filter((s) => !s.accept.includes('suggests') && s.accept.every((x) => x === 'cannot')).length;
      const under = f.statements.filter((s) => !s.accept.includes('suggests') && s.accept.every((x) => x === 'establishes')).length;
      expect(r.extra?.over).toBe(over);
      expect(r.extra?.under).toBe(under);
      if (over && under) {
        expect(r.extra?.direction).toBe('mixed');
        expect(text).toMatch(/both ways/);
      }
      // nothing the candidate did was an "establishes"
      expect(text).not.toMatch(/let the document establish|let documents establish/);
    }
  });

  it('Stage II: names over- and under-claiming correctly when they occur alone', () => {
    const f = FORMS.sources[0] as SourcesForm;
    const allEst = scoreSourceBins(f, Object.fromEntries(f.statements.map((s) => [s.id, 'establishes'])));
    expect(allEst.extra?.direction).toBe('over');
    expect(allEst.improve.join(' ')).toMatch(/claimed too much/);
    expect(allEst.improve.join(' ')).not.toMatch(/cautious/);
    const allCannot = scoreSourceBins(f, Object.fromEntries(f.statements.map((s) => [s.id, 'cannot'])));
    expect(allCannot.extra?.direction).toBe('under');
    expect(allCannot.improve.join(' ')).toMatch(/cautious/);
    expect(allCannot.improve.join(' ')).not.toMatch(/claimed too much/);
  });

  it('Stage VIII: "Plausible" everywhere is not told its certainty ran ahead of the evidence unless every error was over-confident', () => {
    for (const f of FORMS.calibration as CalibrationForm[]) {
      const r = scoreCalibration(f, Object.fromEntries(f.statements.map((s) => [s.id, 'plausible'])));
      const text = r.improve.join(' ');
      const over = r.extra!.over!;
      const under = r.extra!.under!;
      expect(over + under, f.id).toBeGreaterThan(0);
      expect(text, f.id).toMatch(/same rung/);
      expect(r.parts[0].score, f.id).toBeLessThanOrEqual(0.4);
      if (over && under) {
        expect(r.extra?.direction).toBe('mixed');
        expect(text).toMatch(/both ways/);
        expect(text).not.toMatch(/ran ahead of the evidence on/);
      }
      if (!over) expect(text).not.toMatch(/ran ahead/);
      if (!under) expect(text).not.toMatch(/doubted/);
    }
  });

  it('Stage VIII: counts over- and under-confidence item by item', () => {
    const f = FORMS.calibration[0] as CalibrationForm;
    const over = scoreCalibration(f, Object.fromEntries(f.statements.map((s) => [s.id, 'established'])));
    expect(over.extra?.direction).toBe('over');
    expect(over.improve.join(' ')).toMatch(/ran ahead/);
    const under = scoreCalibration(f, Object.fromEntries(f.statements.map((s) => [s.id, 'unsupported'])));
    expect(under.extra?.direction).toBe('under');
    expect(under.improve.join(' ')).toMatch(/doubted/);
  });
});

/* ------------------------------- the defence ------------------------------- */

const positionsOf = (f: DefenceForm) => f.positions.flatMap((p) => [p.id, p.id + 'r']);

/** One guessing item per objection and thesis: a reply is "right" if no other earns more. */
function defenceItems(): Item[] {
  const out: Item[] = [];
  for (const f of FORMS.defence as DefenceForm[])
    for (const [k, o] of f.objections.entries())
      for (const p of positionsOf(f)) {
        const hit = o.hits.includes(p);
        const pts = o.replies.map((r) => movePoints(hit, o, { move: r.move, card: r.card, revise: !p.endsWith('r') }));
        const m = Math.max(...pts);
        out.push({ where: f.id, id: `${f.id}-${k}-${p}`, prompt: o.text, ctx: `${f.briefing} ${f.cards.map((c) => c.text).join(' ')}`, options: o.replies.map((r, i) => ({ text: r.text, correct: pts[i] === m, feedback: '' })) });
      }
  return out;
}

describe('Stage VII: replies carry no move labels', () => {
  it('no test-wise bot finds the best reply much more often than chance', () => {
    const items = defenceItems();
    const chance = items.reduce((s, it) => s + it.options.filter((o) => o.correct).length / it.options.length, 0) / items.length;
    const rate = (pick: (it: Item) => number[]) => items.reduce((s, it) => s + expected(it, pick(it)), 0) / items.length;
    const report = Object.entries(BOTS).map(([n, b]) => [n, rate((it) => b(it.options, it))] as const);
    if (process.env.VIVA_REPORT) console.log(`chance ${chance.toFixed(2)}; ` + report.map(([n, r]) => `${n} ${r.toFixed(2)}`).join('; '));
    for (const [n, r] of report) expect(r, `${n} (chance ${chance.toFixed(2)})`).toBeLessThanOrEqual(chance + 0.06);
  });

  it('a strategy that hunts for the vocabulary of "good" moves no longer finds the best reply reliably', () => {
    // The seminar exploit: prefer distinguish / qualify / evidence / clarify. Without labels, the nearest a player can
    // get is to look for the words those moves tend to use.
    const CUES = /\b(fair|agreed|granted|right|yes|should|separate|different|distinct|define|mean|means|evidence|sources?|record)\b/gi;
    const items = defenceItems();
    const hits = items.reduce((s, it) => {
      const sc = it.options.map((o) => (o.text.match(CUES) || []).length);
      const m = Math.max(...sc);
      return s + expected(it, sc.map((_, i) => i).filter((i) => sc[i] === m));
    }, 0);
    if (process.env.VIVA_REPORT) console.log(`cue-word strategy finds the best reply in ${(100 * hits / items.length).toFixed(0)}% of rounds`);
    expect(hits / items.length).toBeLessThanOrEqual(0.4);
  });

  it('still rewards reading: the best reply each round scores full marks for every thesis', () => {
    for (const f of FORMS.defence as DefenceForm[])
      for (const p of f.positions) {
        let pos = p.id;
        const rs: DefenceResponse[] = f.objections.map((o) => {
          const hit = o.hits.includes(pos);
          const r = [...o.replies].sort((x, y) => movePoints(hit, o, { move: y.move, card: y.card, revise: true }) - movePoints(hit, o, { move: x.move, card: x.card, revise: true }))[0];
          const give = r.move === 'concede' || r.move === 'qualify';
          if (give && hit && !pos.endsWith('r')) pos += 'r';
          return { move: r.move, card: r.card, revise: give && hit, reply: r.id };
        });
        expect(scoreDefence(f, p.id, rs).parts[0].score, `${f.id}/${p.id}`).toBe(1);
      }
  });
});

/* ----------------------- the reviewer's naive strategy ---------------------- */

const GENERIC =
  'The source was made by an official for a superior, so its purpose shapes what it records, and it shows how the institution worked in that place and period. Because the author wanted approval, he may overstate his care, and this matters for the argument. Specific evidence, such as the date, the place and the numbers given, supports the main claim. However, the evidence is limited: it cannot show what others thought, and a second independent source would change my mind. Therefore I would treat the conclusion as plausible rather than established.';

/** Guessed links between neighbouring cards, and a date-filled paragraph built from the card labels. */
function naiveSynthesis(f: SynthesisForm) {
  const links: PlayerLink[] = f.cards.slice(0, 6).map((c, i, cs) => ({ a: c.id, b: cs[(i + 1) % cs.length].id, type: 'causes' as const }));
  const L = f.cards.map((c) => c.label);
  const text = `In those years everything changed: ${L[0]}, ${L[2]} and ${L[4]}. ${L[0]} led to ${L[1]}, which led to ${L[2]} and then to ${L[3]}. The evidence is ${L[4]} and ${L[5]}. However, the evidence is limited and uncertain, so I am least sure of the last link in the chain.`;
  const written = w(f, text, links);
  const d = scoreDiagram(f, links);
  return stageScore('synthesis', d, [written]);
}

const generic = (f: VivaForm) => ('written' in f ? autoScore(GENERIC, f.written, knownFor(f), contextWords(f)) : null);

function naiveStage(f: VivaForm, defenceIndex: (n: number) => number): number {
  const g = generic(f);
  switch (f.stage) {
    case 'synthesis':
      return naiveSynthesis(f);
    case 'sources':
      return stageScore('sources', scoreSourceBins(f, Object.fromEntries(f.statements.map((s) => [s.id, 'suggests']))), [g!]);
    case 'authentication':
      return stageScore('authentication', scoreAuthentication(f, Object.fromEntries(f.observations.map((o) => [o.id, 'suspicious'])), 'undecided'), [g!]);
    case 'historiography':
      return stageScore('historiography', scoreHistoriography(f, Object.fromEntries(f.claims4.map((c) => [c.id, 'both'])), Object.fromEntries(f.evidence.map((e) => [e.id, 'neither']))), [g!]);
    case 'method': {
      const tools = [...f.tools].sort((a, b) => a.cost - b.cost).slice(0, 3);
      return stageScore('method', scoreMethod(f, tools.map((t) => ({ tool: t.id, need: f.needs[0].id, limit: 'sample' }))), [g!]);
    }
    case 'comparison':
      return stageScore('comparison', scoreComparison(f, Object.fromEntries(f.statements.map((s) => [s.id, 'both']))), [g!]);
    case 'defence': {
      // the middle thesis, then a reply chosen without reading (by position in the list or by length)
      const rs = f.objections.map((o) => {
        const r = o.replies[defenceIndex(o.replies.length)];
        return { move: r.move, card: r.card, revise: r.move === 'qualify' || r.move === 'concede' };
      });
      return stageScore('defence', scoreDefence(f, f.positions[1].id, rs), []);
    }
    case 'calibration':
      return stageScore('calibration', scoreCalibration(f, Object.fromEntries(f.statements.map((s) => [s.id, 'plausible']))), []);
  }
}

describe('the reviewer\'s naive strategy still fails', () => {
  it('guessed links, a generic date-filled paragraph and middle options everywhere are referred', () => {
    const totals: number[] = [];
    for (let k = 0; k < 3; k++)
      for (const pick of [(n: number) => Math.floor(n / 2), () => 0, (n: number) => n - 1]) {
        const results = STAGE_ORDER.map((s: StageId) => {
          const forms = FORMS[s] as VivaForm[];
          const f = forms[k % forms.length];
          return { stage: s, score: naiveStage(f, pick) } as Pick<StageResult, 'stage' | 'score'>;
        });
        const total = totalOf(results, stageWeights, null);
        totals.push(total);
        expect(outcomeOf(total, results), `forms #${k}`).toBe('refer');
        expect(total, `forms #${k}`).toBeLessThanOrEqual(41);
      }
    if (process.env.VIVA_REPORT) console.log(`naive totals: ${totals.join(', ')}`);
    // and Stage I never rates the guesser above "Developing"
    for (const f of FORMS.synthesis as SynthesisForm[]) expect(naiveSynthesis(f), f.id).toBeLessThan(0.55);
  });

  it('marks a sentence pointed at in the self-assessment no higher than its words carry', () => {
    const f = mongol();
    const a = analyse(REVIEWER_TEXT, f.written, knownFor(f), contextWords(f), diagramContext(f, REVIEWER_LINKS));
    // S2 ("The evidence is Marco Polo and Baghdad 1258.") names two cards but reasons with neither
    expect(a.connectiveBySentence[1]).toBe(false);
    expect(a.keywordsBySentence[1]).toBeGreaterThanOrEqual(2);
  });
});
