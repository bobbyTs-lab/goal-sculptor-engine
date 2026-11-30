/**
 * What the learning engine knows about the game's content: how each v3
 * answer id maps to a discipline, level and context, and the catalogue of
 * concepts the player can be asked to retrieve.
 *
 * Everything here is derived from authored content (src/game/content and
 * src/game/investigation/content). The only new text is the six method
 * concepts' one-line statements of method, which make no historical claim.
 */
import { AGES, VIVA } from '../content';
import type { Age, Challenge, EvidenceCard, SkillId, Station } from '../content/types';
import { INVESTIGATIONS } from '../investigation';
import type { Discipline, GameLike, Level, TaskType } from './types';

export function roman(n: number): string {
  const map: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let out = '';
  for (const [v, s] of map)
    while (n >= v) {
      out += s;
      n -= v;
    }
  return out;
}

export const SKILL_DISCIPLINE: Record<SkillId, Discipline> = {
  chronology: 'chronology',
  evidence: 'archaeological-reasoning',
  sourcing: 'source-criticism',
  contextualization: 'intellectual-history',
  corroboration: 'source-criticism',
  'close-reading': 'source-criticism',
  causation: 'causal-inference',
  perspective: 'source-criticism',
  comparison: 'comparative-history',
  historiography: 'historiography',
  ethics: 'historiography',
  argument: 'argumentation',
};

/* ------------------------------ v3 answers ------------------------------ */

export interface V3Mapping {
  discipline: Discipline;
  level: Level;
  task: TaskType;
  context: string;
  item: string;
  age?: number;
  label: string;
}

interface Where {
  age: Age;
  station: Station;
}

let index: Map<string, Where & { q?: { skill: SkillId }; role: string }> | null = null;
let byTitle: Map<string, Where> | null = null;

function stationLabel(s: Station): string {
  switch (s.kind) {
    case 'npc':
      return s.name;
    case 'source':
      return s.source.title;
    case 'challenge':
      return s.challenge.title;
    default:
      return s.title;
  }
}

function buildIndex() {
  index = new Map();
  byTitle = new Map();
  for (const age of AGES) {
    for (const station of age.stations) {
      index.set(station.id, { age, station, role: 'station' });
      if (station.kind === 'npc' && station.question) index.set(station.question.id, { age, station, q: station.question, role: 'npc-q' });
      if (station.kind === 'source' || station.kind === 'debate' || station.kind === 'seminar')
        for (const q of station.questions) index.set(q.id, { age, station, q, role: `${station.kind}-q` });
      if (station.kind === 'challenge') byTitle.set(station.challenge.title, { age, station });
    }
  }
}

const label = (w: Where) => `Age ${roman(w.age.num)} · ${stationLabel(w.station)}`;

function challengeMapping(c: Challenge, skill: SkillId): { discipline: Discipline; level: Level; task: TaskType } {
  switch (c.type) {
    case 'timeline':
      return { discipline: 'chronology', level: 'application', task: 'construct' };
    case 'causes':
      return { discipline: 'causal-inference', level: 'application', task: 'construct' };
    case 'match':
      return { discipline: SKILL_DISCIPLINE[skill], level: 'recall', task: 'construct' };
    case 'anachronism':
      return { discipline: 'source-criticism', level: 'application', task: 'construct' };
    case 'myth':
      return { discipline: 'historiography', level: 'evaluation', task: 'judgement' };
    case 'archive':
      return { discipline: 'research-methodology', level: 'application', task: 'construct' };
    case 'excavation':
      return { discipline: 'archaeological-reasoning', level: 'application', task: 'construct' };
    case 'crossexam':
      return { discipline: 'source-criticism', level: 'evaluation', task: 'construct' };
    case 'perspective':
      return { discipline: 'source-criticism', level: 'evaluation', task: 'judgement' };
  }
}

/**
 * Map one v3 recordAnswer id to the evidence it represents. Id patterns come
 * from the v3 UI: question ids, station ids (challenges), `<station>-archive`,
 * `<station>-dig`, `<station>-p<k>`, `<station>-recon`, `<title>-crossexam`,
 * `<station>-duel-<round>`, `comps-<age>-<kind>-<i>-<round>` and Viva `v-q<n>`.
 */
export function mapV3Answer(qid: string, skill: SkillId): V3Mapping {
  if (!index) buildIndex();
  const fallback: V3Mapping = { discipline: SKILL_DISCIPLINE[skill] || 'source-criticism', level: 'recognition', task: 'choice', context: `v3:${qid}`, item: qid, label: 'An earlier answer' };
  const direct = index!.get(qid);
  if (direct) {
    const ctx = `v3:${direct.station.id}`;
    const base = { context: ctx, item: qid, age: direct.age.num, label: label(direct) };
    if (direct.role === 'npc-q') return { ...base, discipline: SKILL_DISCIPLINE[skill], level: 'recognition', task: 'choice' };
    if (direct.role === 'source-q') return { ...base, discipline: SKILL_DISCIPLINE[skill], level: 'application', task: 'choice' };
    if (direct.role === 'debate-q' || direct.role === 'seminar-q')
      return { ...base, discipline: skill === 'argument' ? 'argumentation' : 'historiography', level: 'evaluation', task: 'choice' };
    if (direct.station.kind === 'challenge') return { ...base, ...challengeMapping(direct.station.challenge, skill) };
    return { ...base, discipline: SKILL_DISCIPLINE[skill], level: 'recognition', task: 'choice' };
  }
  let m: RegExpMatchArray | null;
  if ((m = qid.match(/^(.+)-(archive|dig|recon|p\d+|duel-\d+)$/))) {
    const w = index!.get(m[1]);
    if (w) {
      const base = { context: `v3:${w.station.id}`, item: qid, age: w.age.num, label: label(w) };
      if (m[2] === 'archive') return { ...base, discipline: 'research-methodology', level: 'application', task: 'construct' };
      if (m[2] === 'dig') return { ...base, discipline: 'archaeological-reasoning', level: 'application', task: 'construct' };
      if (m[2] === 'recon') return { ...base, discipline: 'source-criticism', level: 'comparison', task: 'choice' };
      if (m[2].startsWith('p')) return { ...base, discipline: 'source-criticism', level: 'evaluation', task: 'judgement' };
      return { ...base, discipline: 'argumentation', level: 'application', task: 'construct' };
    }
  }
  if ((m = qid.match(/^(.+)-crossexam$/))) {
    const w = byTitle!.get(m[1]);
    if (w) return { context: `v3:${w.station.id}`, item: qid, age: w.age.num, label: label(w), discipline: 'source-criticism', level: 'evaluation', task: 'construct' };
  }
  if ((m = qid.match(/^comps-(\d+)-(\w+)-(\d+)-\d+$/))) {
    const n = Number(m[1]);
    return { context: `v3:comps:age:${n}`, item: `comps-${m[1]}-${m[2]}-${m[3]}`, age: n, label: `The comprehensive drill · Age ${roman(n)}`, discipline: 'historiography', level: 'recall', task: 'construct' };
  }
  if (/^v-/.test(qid)) {
    const q = VIVA?.questions.find((x) => x.id === qid);
    return { context: 'v3:viva', item: qid, label: 'The Viva', discipline: q ? SKILL_DISCIPLINE[q.skill] : SKILL_DISCIPLINE[skill], level: 'evaluation', task: 'choice' };
  }
  return fallback;
}

/** The Age and label for a v3 station id, if any. */
export function v3Station(id: string): { age: number; label: string } | undefined {
  if (!index) buildIndex();
  const w = index!.get(id);
  return w ? { age: w.age.num, label: label(w) } : undefined;
}

/* ------------------------------- concepts ------------------------------- */

export type ConceptKind = 'fact' | 'scholar' | 'method' | 'chronology' | 'insight' | 'external';

export interface Example {
  id: string;
  age: number;
  station: string;
  card: EvidenceCard;
}

export interface ConceptDef {
  id: string;
  kind: ConceptKind;
  title: string;
  prompt: string;
  answer: string;
  age?: number;
  discipline: Discipline;
  level: Level;
  tags: string[];
  /** Method concepts: varied worked examples (evidence cards with their limits). */
  examples?: Example[];
  /** Chronology concepts: events to order. */
  events?: { label: string; key: number; when: string }[];
  /** Is this concept part of the player's memory yet? */
  tracked: (game: GameLike) => boolean;
  /** Stored in save.srs (the v3 deck) rather than the learning slice. */
  v3?: boolean;
}

const STOP = new Set(
  'about after again against also among another around because been before being between both came could does doing during each either every first from further have having here into itself just later least made make many more most much must never only other over same should since some such than that their them then there these they this those through under until upon very were what when where which while whom whose why with within without would your yours what’s'.split(
    ' ',
  ),
);

export function keywords(...texts: string[]): string[] {
  const out = new Set<string>();
  for (const t of texts)
    for (const w of t.toLowerCase().match(/[a-zà-ɏḀ-ỿ']{5,}/g) || []) {
      const s = w.replace(/'s$/, '').replace(/s$/, '');
      if (!STOP.has(w) && !STOP.has(s) && s.length >= 5) out.add(s);
    }
  return [...out];
}

const tagsFor = (kind: ConceptKind, d: Discipline, age: number | undefined, ...texts: string[]) => [
  `kind:${kind}`,
  `discipline:${d}`,
  ...(age ? [`age:${age}`] : []),
  ...keywords(...texts).map((k) => `kw:${k}`),
];

function factDiscipline(q: string, a: string, age: Age): Discipline {
  if (/\b(argu|coin|call(ed)?|popularis|historian|reject|doubt|defend)/i.test(q)) return 'historiography';
  if (/^\s*(when|in which year|how old|what ranges|roughly how many)/i.test(q)) return /\bhow many|ranges\b/i.test(q) ? 'quantitative-reasoning' : 'chronology';
  return SKILL_DISCIPLINE[age.skill];
}

const hasSrs = (id: string) => (g: GameLike) => !!g.save.srs[id];

const METHODS: { id: string; kind: EvidenceCard['kind']; title: string; prompt: string; answer: string; discipline: Discipline }[] = [
  {
    id: 'm-artefact',
    kind: 'artefact',
    title: 'Objects as evidence',
    prompt: 'What can an object show, and what does it leave you to infer?',
    answer: 'An object shows what was made, used or left behind. Its meaning, its makers’ intentions and how typical it was usually have to be inferred, and should be stated with care.',
    discipline: 'archaeological-reasoning',
  },
  {
    id: 'm-site',
    kind: 'site',
    title: 'A site is a sample',
    prompt: 'What must you ask before a single site stands for a wider world?',
    answer: 'What survived there, what was dug and recorded, and how typical the place was. One site speaks for more than itself only with corroboration.',
    discipline: 'archaeological-reasoning',
  },
  {
    id: 'm-text',
    kind: 'text',
    title: 'Texts have makers and purposes',
    prompt: 'Before trusting what a text says, what do you ask of it?',
    answer: 'Who made it, when, for whom and why; how it survived; and what its genre and its author’s interests lead it to stress or leave out.',
    discipline: 'source-criticism',
  },
  {
    id: 'm-testimony',
    kind: 'testimony',
    title: 'Testimony has a vantage point',
    prompt: 'What limits what any witness can tell you?',
    answer: 'What they were placed to see, when they wrote it down, the norms they judged by, and what they stood to gain or lose by the telling.',
    discipline: 'source-criticism',
  },
  {
    id: 'm-data',
    kind: 'data',
    title: 'Numbers measure something specific',
    prompt: 'What do you ask of any figure before you lean on it?',
    answer: 'What exactly was counted or measured, by whom and how, over what range, and what the method leaves out or cannot see.',
    discipline: 'quantitative-reasoning',
  },
  {
    id: 'm-scholarship',
    kind: 'scholarship',
    title: 'Interpretations are arguments',
    prompt: 'What does a historian’s interpretation rest on?',
    answer: 'Particular evidence read through a particular frame. Both can be challenged: ask what the evidence is, what the frame assumes, and what would count against it.',
    discipline: 'historiography',
  },
];

let defs: ConceptDef[] | null = null;
const external: ConceptDef[] = [];

/** Other modules may add concepts (e.g. the atlas or labs). */
export function registerConcepts(list: ConceptDef[]) {
  for (const c of list) {
    const i = external.findIndex((x) => x.id === c.id);
    if (i >= 0) external[i] = c;
    else external.push(c);
  }
  defs = null;
}

export function allEvidence(): (EvidenceCard & { age: number; station: string })[] {
  return AGES.flatMap((a) => a.stations.flatMap((s) => (s.evidence || []).map((e) => ({ ...e, age: a.num, station: s.id }))));
}

/** A card counts as held once collected, or once its station is done (as in v3's Casebook). */
export function holdsCard(game: GameLike, card: { id: string; station: string }): boolean {
  return !!game.save.cards[card.id] || !!game.save.stationsDone[card.station];
}

type InvState = Record<string, { known?: string[] } | undefined>;

export function conceptCatalogue(): ConceptDef[] {
  if (defs) return defs;
  const out: ConceptDef[] = [];
  for (const age of AGES) {
    for (const c of age.cards) {
      const d = factDiscipline(c.q, c.a, age);
      out.push({ id: c.id, kind: 'fact', title: c.q, prompt: c.q, answer: c.a, age: age.num, discipline: d, level: 'recall', tags: tagsFor('fact', d, age.num, c.q, c.a), tracked: hasSrs(c.id), v3: true });
    }
    for (const s of age.stations) {
      if (s.kind === 'debate' || s.kind === 'seminar')
        s.scholars.forEach((sc, i) => {
          const id = s.kind === 'debate' ? `h${age.num}-${i}` : `hs${age.num}-${i}`;
          const prompt = `In the debate "${s.title}", who argued this? ${sc.position}`;
          out.push({
            id,
            kind: 'scholar',
            title: `Who argued it? (${s.title})`,
            prompt,
            answer: `${sc.name} — ${sc.work} (${sc.year})`,
            age: age.num,
            discipline: 'historiography',
            level: 'recall',
            tags: tagsFor('scholar', 'historiography', age.num, s.title, sc.position),
            tracked: hasSrs(id),
            v3: true,
          });
        });
      if (s.kind === 'challenge' && s.challenge.type === 'timeline') {
        const c = s.challenge;
        out.push({
          id: `tl-${s.id}`,
          kind: 'chronology',
          title: c.title,
          prompt: 'Put these in order, earliest first.',
          answer: [...c.events].sort((a, b) => a.year - b.year).map((e) => `${e.label} (${e.when})`).join('; '),
          age: age.num,
          discipline: 'chronology',
          level: 'recall',
          events: c.events.map((e) => ({ label: e.label, key: e.year, when: e.when })),
          tags: tagsFor('chronology', 'chronology', age.num, c.title, ...c.events.map((e) => e.label)),
          tracked: (g) => !!g.save.stationsDone[s.id],
        });
      }
      if (s.kind === 'challenge' && s.challenge.type === 'excavation') {
        const c = s.challenge;
        out.push({
          id: `strata-${s.id}`,
          kind: 'chronology',
          title: `${c.title}: the layers`,
          prompt: 'By the law of superposition, order these finds from oldest to youngest.',
          answer: [...c.layers].reverse().map((l) => `${l.find} (${l.date})`).join('; '),
          age: age.num,
          discipline: 'archaeological-reasoning',
          level: 'recall',
          // Top layer first in the content, so the deepest (oldest) has the lowest key.
          events: c.layers.map((l, i) => ({ label: l.find, key: -i, when: l.date })),
          tags: tagsFor('chronology', 'archaeological-reasoning', age.num, c.title, 'layer stratigraphy superposition dating'),
          tracked: (g) => !!g.save.stationsDone[s.id],
        });
      }
    }
  }
  const ev = allEvidence();
  for (const m of METHODS) {
    const examples = ev.filter((e) => e.kind === m.kind).map((e) => ({ id: e.id, age: e.age, station: e.station, card: e }));
    if (!examples.length) continue;
    out.push({
      id: m.id,
      kind: 'method',
      title: m.title,
      prompt: m.prompt,
      answer: m.answer,
      discipline: m.discipline,
      level: 'explanation',
      examples,
      tags: tagsFor('method', m.discipline, undefined, m.title, m.prompt, m.answer, ...examples.map((x) => x.card.title)),
      tracked: (g) => examples.some((x) => holdsCard(g, x)),
    });
  }
  for (const q of INVESTIGATIONS) {
    const d = q.skills.length ? SKILL_DISCIPLINE[q.skills[0]] : 'source-criticism';
    for (const b of q.breakthroughs) {
      out.push({
        id: b.id,
        kind: 'insight',
        title: b.title,
        prompt: `What did the evidence establish: "${b.title}"?`,
        answer: b.text,
        age: q.age,
        discipline: d,
        level: 'explanation',
        tags: tagsFor('insight', d, q.age, b.title, b.text, q.title, q.setting),
        tracked: (g) => !!((g.save.ext?.investigations as InvState | undefined)?.[q.id]?.known || []).includes(b.id),
      });
    }
  }
  defs = [...out, ...external];
  return defs;
}

export function conceptDef(id: string): ConceptDef | undefined {
  return conceptCatalogue().find((c) => c.id === id);
}

/* ------------------------------ activities ------------------------------ */

export interface Activity {
  text: string;
  age?: number;
  done: boolean;
  /** A v4 investigation id, when the activity is one. */
  quest?: string;
}

/** Concrete things to do next for a discipline: classic stations and v4 investigations. */
export function activitiesFor(game: GameLike, d: Discipline, minLevel?: Level): Activity[] {
  if (!index) buildIndex();
  const out: Activity[] = [];
  for (const q of INVESTIGATIONS) {
    const ds = new Set<Discipline>([...q.skills.map((s) => SKILL_DISCIPLINE[s]), 'source-criticism', 'causal-inference', 'argumentation', 'historiography']);
    if (q.sources.some((s) => s.kind === 'data')) ds.add('quantitative-reasoning');
    if (q.sources.some((s) => s.kind === 'object')) ds.add('archaeological-reasoning');
    if (q.sources.some((s) => s.kind === 'map')) ds.add('historical-geography');
    if (!ds.has(d)) continue;
    const st = (game.save.ext?.investigations as Record<string, { finished?: boolean }> | undefined)?.[q.id];
    const part =
      d === 'causal-inference' ? 'its deductions' : d === 'argumentation' || d === 'historiography' ? 'its seminar' : d === 'source-criticism' ? 'its evidence board and the held-out letter' : 'its sources';
    out.push({ text: `Investigation · ${q.title} (Age ${roman(q.age)}): ${part}`, age: q.age, done: !!st?.finished, quest: q.id });
  }
  for (const age of AGES) {
    for (const s of age.stations) {
      let sd: Discipline | null = null;
      let lvl: Level = 'recognition';
      let what = '';
      if (s.kind === 'challenge') {
        const m = challengeMapping(s.challenge, s.challenge.skill);
        sd = m.discipline;
        lvl = m.level;
        what = `the ${s.challenge.type === 'crossexam' ? 'cross-examination' : s.challenge.type === 'myth' ? 'myth-or-history challenge' : `${s.challenge.type} challenge`}, "${s.challenge.title}"`;
      } else if (s.kind === 'debate') {
        sd = 'historiography';
        lvl = 'evaluation';
        what = `the Historian's Gate, "${s.title}"`;
      } else if (s.kind === 'seminar') {
        sd = 'historiography';
        lvl = 'evaluation';
        what = `the seminar, "${s.title}"`;
      } else if (s.kind === 'source') {
        sd = SKILL_DISCIPLINE[age.skill];
        lvl = 'application';
        what = `the source, ${s.source.title}`;
      }
      if (d === 'argumentation' && s.kind === 'debate') sd = 'argumentation';
      if (sd !== d) continue;
      if (minLevel && LEVEL_ORDER(lvl) < LEVEL_ORDER(minLevel)) continue;
      out.push({ text: `Age ${roman(age.num)} · ${age.title}: ${what}`, age: age.num, done: !!game.save.stationsDone[s.id] });
    }
  }
  // Undone first, nearest unlocked Age first.
  return out.sort((a, b) => Number(a.done) - Number(b.done) || Number(!!b.quest) - Number(!!a.quest) || (a.age || 0) - (b.age || 0));
}

const LEVEL_ORDER = (l: Level) => ['recognition', 'recall', 'explanation', 'application', 'comparison', 'evaluation', 'synthesis'].indexOf(l);
