import { describe, expect, it } from 'vitest';
import { AGES } from '../content';
import type { Station } from '../content/types';
import type { Investigation, InvestigationState } from '../investigation/types';
import { emptyInvestigationState } from '../investigation/types';
import { bridgeInvestigations, bridgeV3, fromV3Answer, fromV3Review, ingestInvestigationEvent } from './bridge';
import { mapV3Answer } from './catalogue';
import { cell, learning } from './model';
import { fakeGame } from './testkit';

const stations = AGES.flatMap((a) => a.stations.map((s) => ({ age: a.num, s })));
const find = (f: (s: Station) => boolean) => stations.find((x) => f(x.s))!;
const npc = find((s) => s.kind === 'npc' && !!s.question);
const src = find((s) => s.kind === 'source');
const gate = find((s) => s.kind === 'debate');
const timeline = find((s) => s.kind === 'challenge' && s.challenge.type === 'timeline');
const archive = find((s) => s.kind === 'challenge' && s.challenge.type === 'archive');
const dig = find((s) => s.kind === 'challenge' && s.challenge.type === 'excavation');
const cross = find((s) => s.kind === 'challenge' && s.challenge.type === 'crossexam');

describe('v3 answer ids map to disciplines, levels and contexts', () => {
  it('maps each id pattern the v3 UI writes', () => {
    const q = (npc.s as Extract<Station, { kind: 'npc' }>).question!;
    expect(mapV3Answer(q.id, q.skill)).toMatchObject({ level: 'recognition', task: 'choice', context: `v3:${npc.s.id}`, age: npc.age });
    const sq = (src.s as Extract<Station, { kind: 'source' }>).questions[0];
    expect(mapV3Answer(sq.id, sq.skill)).toMatchObject({ level: 'application', context: `v3:${src.s.id}` });
    const gq = (gate.s as Extract<Station, { kind: 'debate' }>).questions[0];
    expect(mapV3Answer(gq.id, gq.skill)).toMatchObject({ level: 'evaluation' });
    expect(mapV3Answer(timeline.s.id, 'chronology')).toMatchObject({ discipline: 'chronology', level: 'application', task: 'construct' });
    expect(mapV3Answer(`${archive.s.id}-archive`, 'historiography')).toMatchObject({ discipline: 'research-methodology' });
    expect(mapV3Answer(`${dig.s.id}-dig`, 'chronology')).toMatchObject({ discipline: 'archaeological-reasoning' });
    const title = (cross.s as Extract<Station, { kind: 'challenge' }>).challenge.title;
    expect(mapV3Answer(`${title}-crossexam`, 'sourcing')).toMatchObject({ discipline: 'source-criticism', level: 'evaluation', age: cross.age });
    expect(mapV3Answer(`${gate.s.id}-duel-0`, 'argument')).toMatchObject({ discipline: 'argumentation', level: 'application' });
    expect(mapV3Answer('comps-6-debate-1-3', 'historiography')).toMatchObject({ discipline: 'historiography', level: 'recall', age: 6, item: 'comps-6-debate-1', context: 'v3:comps:age:6' });
    expect(mapV3Answer('v-q3', 'causation')).toMatchObject({ context: 'v3:viva', level: 'evaluation' });
    expect(mapV3Answer('unknown-id', 'sourcing')).toMatchObject({ discipline: 'source-criticism', level: 'recognition' });
  });
});

describe('bridgeV3', () => {
  it("keeps an existing player's progress: first-try answers, deck reviews and essays", () => {
    const g = fakeGame();
    const q = (npc.s as Extract<Station, { kind: 'npc' }>).question!;
    g.save.answers[q.id] = { attempts: 2, firstCorrect: false, correct: true, skill: q.skill };
    g.save.answers[timeline.s.id] = { attempts: 1, firstCorrect: true, correct: true, skill: 'chronology' };
    const card = AGES[2].cards[0].id;
    g.save.srs[card] = { s: 6, d: 5, due: Date.now() + 1e9, last: Date.now(), reps: 4, lapses: 1 };
    g.save.srs[AGES[2].cards[1].id] = { s: 1, d: 5, due: 0, last: 0, reps: 0, lapses: 0 }; // seeded, never reviewed
    g.save.essays[gate.s.id] = { text: '…', score: 9, feedback: '', at: Date.now() };
    const added = bridgeV3(g);
    expect(added).toBe(2 + 1 + 2);
    // A later correct answer after feedback is not evidence: the first try was wrong.
    const m = mapV3Answer(q.id, q.skill);
    expect(cell(g, m.discipline, m.level)!.ok).toBe(0);
    expect(cell(g, 'chronology', 'application')!.ok).toBe(1);
    expect(cell(g, 'historical-writing', 'evaluation')!.ok).toBe(1);
    expect(cell(g, 'argumentation', 'evaluation')!.ok).toBe(1);
    expect(learning(g).recent.find((e) => e.concept === card)).toMatchObject({ level: 'recall', task: 'recall', selfAssessed: true, ok: true });
    expect(g.persisted).toBe(1);
  });

  it('is idempotent, and picks up only what is new', () => {
    const g = fakeGame();
    g.save.answers[timeline.s.id] = { attempts: 1, firstCorrect: true, correct: true, skill: 'chronology' };
    const card = AGES[0].cards[0].id;
    g.save.srs[card] = { s: 3, d: 5, due: 0, last: 0, reps: 1, lapses: 0 };
    expect(bridgeV3(g)).toBe(2);
    expect(bridgeV3(g)).toBe(0);
    g.save.srs[card] = { ...g.save.srs[card], reps: 3, lapses: 1 };
    expect(bridgeV3(g)).toBe(1);
    expect(fromV3Answer(g, timeline.s.id, true, 'chronology')).toBeNull();
  });

  it('live hooks record a new answer once and each deck review', () => {
    const g = fakeGame();
    expect(fromV3Answer(g, `${dig.s.id}-dig`, true, 'chronology')).not.toBeNull();
    expect(fromV3Answer(g, `${dig.s.id}-dig`, false, 'chronology')).toBeNull();
    const card = AGES[1].cards[0].id;
    g.save.srs[card] = { s: 3, d: 5, due: 0, last: Date.now(), reps: 1, lapses: 0 };
    fromV3Review(g, card, 3);
    expect(bridgeV3(g)).toBe(0); // the review was already counted
  });
});

/* A minimal investigation fixture (only the fields the bridge reads). */
const quest = {
  id: 'fixture-quest',
  title: 'The Fixture',
  age: 6,
  sources: [
    { id: 's-a', kind: 'letter' },
    { id: 's-b', kind: 'data' },
  ],
  deductions: [
    { id: 'd-1', requires: [] },
    { id: 'd-2', requires: ['b-first'] },
  ],
  judgements: [
    { id: 'j-1', accept: ['plausible'] },
    { id: 'j-2', accept: ['strong'] },
  ],
  seminar: { rounds: [{ responses: [{ move: 'qualify', quality: 2 }, { move: 'dismiss', quality: 0 }] }, { responses: [{ move: 'evidence', quality: 2 }] }] },
  transfer: { id: 't', judgements: [{ id: 'tj-1', accept: ['uncertain'] }], nextStep: [{ best: true }, { best: false }] },
} as unknown as Investigation;

function invState(g: ReturnType<typeof fakeGame>, s: Partial<InvestigationState>) {
  g.save.ext = g.save.ext || {};
  g.save.ext.investigations = { [quest.id]: { ...emptyInvestigationState(), ...s } };
}

describe('investigation events', () => {
  it('maps links, deductions, seminar moves, judgements and transfer', () => {
    const g = fakeGame();
    invState(g, { certainty: { 'j-1': 'established', 'j-2': 'strong' }, transfer: { certainty: { 'tj-1': 'uncertain' }, step: 0, done: true } });
    const o = { quest, persist: false };
    ingestInvestigationEvent(g, { type: 'link', quest: quest.id, a: 's-a', b: 's-b', link: 'corroborates', ok: true, breakthroughs: [] }, o);
    ingestInvestigationEvent(g, { type: 'link', quest: quest.id, a: 's-a', b: 's-b', link: 'dates', ok: false, breakthroughs: [] }, o);
    expect(cell(g, 'source-criticism', 'application')).toMatchObject({ n: 2, ok: 1 });
    expect(cell(g, 'quantitative-reasoning', 'application')!.ok).toBe(1);
    expect(cell(g, 'chronology', 'application')).toMatchObject({ n: 1, ok: 0 });
    ingestInvestigationEvent(g, { type: 'deduction', quest: quest.id, id: 'd-1', solved: true, nearly: false }, o);
    ingestInvestigationEvent(g, { type: 'deduction', quest: quest.id, id: 'd-2', solved: false, nearly: true }, o);
    expect(cell(g, 'causal-inference', 'application')!.ok).toBe(1);
    expect(cell(g, 'causal-inference', 'evaluation')).toMatchObject({ n: 1, ok: 0 });
    ingestInvestigationEvent(g, { type: 'seminar', quest: quest.id, phase: 'move', position: 'p', round: 0, move: 'qualify', quality: 2, done: false }, o);
    expect(cell(g, 'argumentation', 'synthesis')!.ok).toBe(1);
    expect(cell(g, 'historiography', 'evaluation')!.ok).toBe(1);
    ingestInvestigationEvent(g, { type: 'judgement', quest: quest.id, id: 'j-1', certainty: 'established' }, o);
    expect(learning(g).cal.judge).toHaveLength(0); // only the committed set counts
    ingestInvestigationEvent(g, { type: 'judgement', quest: quest.id, committed: true, score: 0.5 }, o);
    expect(learning(g).cal.judge.map((j) => j.off)).toEqual([2, 0]);
    ingestInvestigationEvent(g, { type: 'transfer', quest: quest.id, phase: 'step', step: 0, done: true }, o);
    const sc = cell(g, 'source-criticism', 'application')!;
    expect(Object.entries(sc.ctx).some(([k, c]) => k.startsWith('transfer:') && c.transfer && c.ok === 1)).toBe(true);
    expect(cell(g, 'research-methodology', 'application')!.ok).toBe(1);
    expect(learning(g).cal.judge).toHaveLength(3);
  });

  it('bridges saved progress made before the engine was connected, without double counting', () => {
    const g = fakeGame();
    invState(g, {
      links: [{ a: 's-a', b: 's-b', type: 'corroborates' }],
      solved: ['d-1'],
      seminar: { position: 'p', moves: [{ round: 1, move: 'evidence', quality: 2 }], done: true },
      certainty: { 'j-1': 'plausible', 'j-2': 'plausible' },
      finished: true,
    });
    // The link was also seen live.
    ingestInvestigationEvent(g, { type: 'link', quest: quest.id, a: 's-a', b: 's-b', link: 'corroborates', ok: true, breakthroughs: [] }, { quest, persist: false });
    bridgeInvestigations(g, { quests: [quest], persist: false });
    expect(cell(g, 'source-criticism', 'application')!.n).toBe(1);
    expect(cell(g, 'causal-inference', 'application')!.ok).toBe(1);
    expect(cell(g, 'argumentation', 'evaluation')!.ok).toBe(1);
    expect(learning(g).cal.judge.map((j) => j.off)).toEqual([0, -1]);
    const before = JSON.stringify(learning(g).cells);
    bridgeInvestigations(g, { quests: [quest], persist: false });
    expect(JSON.stringify(learning(g).cells)).toBe(before);
  });
});
