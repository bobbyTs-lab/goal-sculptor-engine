/**
 * The evaluation item bank and its parallel forms A, B and C.
 *
 * Most items are built from the v3 content pools (src/game/content):
 *  - choice: the single-answer multiple-choice questions, which already pass
 *    the guessing guard (content/guessing.test.ts); no new multiple choice is
 *    written here;
 *  - recall: Archive cards, typed then self-checked against the model answer;
 *  - classify: myth-or-history claims and causal factors;
 *  - caveat (transfer): an evidence card shown without its caveat; the player
 *    names its main limit, then compares with the authored caveat;
 *  - write: a short writing sample about an evidence card, self-rated
 *    against a rubric and never auto-scored.
 * New items are chronology orderings and comparative-reasoning
 * classifications. Every fact in them restates an Archive card or evidence
 * card (cited in `ref`), so no new historical claim enters the game.
 *
 * Forms are assigned deterministically: within each group (Age and item
 * type) items are sorted by a hash of their id and dealt A, B, C in turn, so
 * the forms match in size, Age and type.
 */
import { AGES } from '../../content';
import type { EvidenceCard, Option } from '../../content/types';
import { hash } from '../../engine/rng';
import { conceptDef, mapV3Answer } from '../catalogue';
import type { Discipline, Level } from '../types';

export type Form = 'A' | 'B' | 'C';
export const FORMS: Form[] = ['A', 'B', 'C'];

interface Base {
  id: string;
  form: Form;
  /** The Age the item belongs to (cross-Age items: the latest Age they draw on). */
  age?: number;
  discipline: Discipline;
  level: Level;
  source: 'v3' | 'new';
  /** The content id the item is built from. */
  ref?: string;
}

export interface OrderEvent {
  label: string;
  key: number;
  when: string;
  /** The Archive card that states the date. */
  ref?: string;
}

export type ChoiceItem = Base & { kind: 'choice'; prompt: string; options: Option[]; explanation: string };
export type RecallItem = Base & { kind: 'recall'; prompt: string; answer: string };
export type OrderItem = Base & { kind: 'order'; prompt: string; events: OrderEvent[] };
export type ClassifyItem = Base & {
  kind: 'classify';
  prompt: string;
  categories: { id: string; label: string }[];
  statements: { text: string; accept: string[]; note: string; ref?: string }[];
};
export type CaveatItem = Base & { kind: 'caveat'; card: EvidenceCard };
export type WriteItem = Base & { kind: 'write'; prompt: string; card: EvidenceCard; rubric: string[] };

export type EvalItem = ChoiceItem | RecallItem | OrderItem | ClassifyItem | CaveatItem | WriteItem;

export const KIND_LABEL: Record<EvalItem['kind'], string> = {
  choice: 'Judgement with certainty',
  recall: 'Recall',
  order: 'Chronology',
  classify: 'Classification',
  caveat: 'Unfamiliar evidence',
  write: 'Writing sample',
};

export const WRITING_RUBRIC = [
  'I said what the evidence shows.',
  'I named a specific limit, not a general doubt.',
  'I said what other evidence would help.',
  'My certainty matched the evidence.',
];

export const cardDiscipline = (k: EvidenceCard['kind']): Discipline =>
  k === 'artefact' || k === 'site' ? 'archaeological-reasoning' : k === 'data' ? 'quantitative-reasoning' : k === 'scholarship' ? 'historiography' : 'source-criticism';

/** Deal items into forms A, B, C within groups, ordered by a hash of the id. */
export function dealForms<T extends { id: string }>(items: T[], group: (t: T) => string): Map<string, Form> {
  const groups = new Map<string, T[]>();
  for (const it of items) groups.set(group(it), [...(groups.get(group(it)) || []), it]);
  const out = new Map<string, Form>();
  for (const list of groups.values()) {
    list.sort((a, b) => hash(a.id) - hash(b.id) || (a.id < b.id ? -1 : 1));
    list.forEach((it, i) => out.set(it.id, FORMS[i % 3]));
  }
  return out;
}

/* ------------------------------ new items ------------------------------ */

const ORDER_PROMPT = 'Put these in order, earliest first.';

/** Chronology orderings across Ages. Each date restates the Archive card in `ref`. */
const ORDERS: Omit<OrderItem, 'kind' | 'prompt' | 'discipline' | 'level' | 'source'>[] = [
  {
    id: 'ord-a1',
    form: 'A',
    age: 10,
    events: [
      { label: 'Al-Manṣūr founds Baghdad', key: 762, when: '762', ref: 'd6-k1' },
      { label: 'Temüjin is proclaimed Chinggis Khan', key: 1206, when: '1206', ref: 'd7-k1' },
      { label: 'Constantinople falls to Mehmed II', key: 1453, when: '1453', ref: 'd8-k12' },
      { label: 'Haiti declares independence', key: 1804, when: '1804', ref: 'd10-k3' },
    ],
  },
  {
    id: 'ord-a2',
    form: 'A',
    age: 9,
    events: [
      { label: 'Richthofen coins "Silk Road"', key: 1877, when: '1877', ref: 'd5-k6' },
      { label: 'Childe popularises the "Neolithic Revolution"', key: 1936, when: '1936', ref: 'd2-k11' },
      { label: 'Jaspers coins the "Axial Age"', key: 1949, when: '1949', ref: 'd4-k1' },
      { label: 'Crosby names the "Columbian Exchange"', key: 1972, when: '1972', ref: 'd9-k1' },
    ],
  },
  {
    id: 'ord-a3',
    form: 'A',
    age: 4,
    events: [
      { label: 'Çatalhöyük\'s occupation begins', key: -7100, when: 'c. 7100 BCE', ref: 'd2-k6' },
      { label: 'The laws of Ur-Namma', key: -2100, when: 'c. 2100 BCE', ref: 'd3-k4' },
      { label: 'Late Shang oracle-bone divination', key: -1250, when: 'c. 1250–1046 BCE', ref: 'd3-k9' },
      { label: 'Babylon destroys Jerusalem', key: -587, when: '587/586 BCE', ref: 'd4-k8' },
    ],
  },
  {
    id: 'ord-b1',
    form: 'B',
    age: 9,
    events: [
      { label: 'The Song state first issues paper money', key: 1023, when: '1023–24', ref: 'd6-k9' },
      { label: 'Hülegü sacks Baghdad', key: 1258, when: '1258', ref: 'd7-k5' },
      { label: 'The Triple Alliance is formed', key: 1428, when: '1428', ref: 'd8-k1' },
      { label: 'The silver of Potosí is found', key: 1545, when: '1545', ref: 'd9-k5' },
    ],
  },
  {
    id: 'ord-b2',
    form: 'B',
    age: 10,
    events: [
      { label: 'Valla shows the Donation of Constantine is a forgery', key: 1440, when: '1440', ref: 'd6-k7' },
      { label: 'Hieronymus Wolf popularises "Byzantine"', key: 1557, when: '1557', ref: 'd6-k12' },
      { label: 'The term "sakoku" is coined', key: 1801, when: '1801', ref: 'd9-k9' },
      { label: 'Savarkar\'s book calls 1857 a "War of Independence"', key: 1909, when: '1909', ref: 'd10-k11' },
    ],
  },
  {
    id: 'ord-b3',
    form: 'B',
    age: 4,
    events: [
      { label: 'Narrative cave painting at Leang Karampuang', key: -49250, when: 'at least 51,200 BP', ref: 'd1-timeline' },
      { label: 'The Younger Dryas cold snap begins', key: -10950, when: 'c. 12,900 BP', ref: 'd1-timeline' },
      { label: 'The laws of Lipit-Ishtar', key: -1930, when: 'c. 1930 BCE', ref: 'd3-k4' },
      { label: 'Kushite kings rule Egypt', key: -744, when: 'c. 744–656 BCE', ref: 'd4-k3' },
    ],
  },
  {
    id: 'ord-c1',
    form: 'C',
    age: 8,
    events: [
      { label: 'Mansa Musa passes through Cairo', key: 1324, when: '1324', ref: 'd7-k7' },
      { label: 'Zheng He\'s first voyage', key: 1405, when: '1405', ref: 'd8-k10' },
      { label: 'Tenochtitlan falls', key: 1521, when: '1521', ref: 'd8-k9' },
      { label: 'The stele of Hammurabi is found at Susa', key: 1901, when: '1901–02', ref: 'd3-k2' },
    ],
  },
  {
    id: 'ord-c2',
    form: 'C',
    age: 12,
    events: [
      { label: 'Fischer\'s Griff nach der Weltmacht', key: 1961, when: '1961', ref: 'd11-k2' },
      { label: 'Ginzburg\'s The Cheese and the Worms', key: 1976, when: '1976', ref: 'd12-k9' },
      { label: 'Abu-Lughod\'s Before European Hegemony', key: 1989, when: '1989', ref: 'd7-k6' },
      { label: 'Hobsbawm\'s The Age of Extremes', key: 1994, when: '1994', ref: 'd11-k1' },
    ],
  },
  {
    id: 'ord-c3',
    form: 'C',
    age: 1,
    events: [
      { label: 'Homo sapiens fossils at Jebel Irhoud', key: -313000, when: 'c. 315,000 BP', ref: 'd1-k4' },
      { label: 'Engraved ochre and shell beads at Blombos Cave', key: -73000, when: 'c. 75,000 BP', ref: 'd1-timeline' },
      { label: 'Paintings in Chauvet Cave', key: -34000, when: 'c. 36,000 BP', ref: 'd1-timeline' },
      { label: 'Human footprints at White Sands', key: -20000, when: 'c. 23,000–21,000 BP', ref: 'd1-timeline' },
    ],
  },
];

const COMPARE_CATS = [
  { id: 'compares', label: 'Compares: explains a likeness or a difference' },
  { id: 'connects', label: 'Connects: traces contact or exchange' },
  { id: 'yardstick', label: "Measures one society by another's yardstick" },
];

const COMPARE_PROMPT = 'What kind of move does each statement make?';

/** Comparative reasoning. Each statement restates an Archive or evidence card (ref). */
const COMPARES: Omit<ClassifyItem, 'kind' | 'prompt' | 'categories' | 'discipline' | 'level' | 'source'>[] = [
  {
    id: 'cmp-a',
    form: 'A',
    age: 10,
    statements: [
      {
        text: 'Kenneth Pomeranz argued that core regions of China and Europe were comparable c. 1750, then asked why their paths parted.',
        accept: ['compares'],
        note: 'Reciprocal comparison: each region is the measure of the other, and the difference (coal, the Americas) is what needs explaining.',
        ref: 'd10-k8',
      },
      {
        text: 'Janet Abu-Lughod described a multi-centred Eurasian world system c. 1250–1350, with Europe one region among several.',
        accept: ['connects'],
        note: 'A history of connection: the regions matter through the ties between them.',
        ref: 'd7-k6',
      },
      {
        text: 'Some books put Song China "on the brink" of an industrial revolution it never had.',
        accept: ['yardstick'],
        note: 'It judges Song growth by what happened later in Britain, so Song China appears as a near-miss rather than on its own terms.',
        ref: 'e6-elvin',
      },
    ],
  },
  {
    id: 'cmp-b',
    form: 'B',
    age: 9,
    statements: [
      {
        text: 'Hodgson and McNeill grouped the Ottomans, Safavids and Mughals as "gunpowder empires" to ask what they shared.',
        accept: ['compares'],
        note: 'A comparative category: it is useful only as long as the shared features explain something, and it can be tested case by case.',
        ref: 'd9-k6',
      },
      {
        text: 'Alfred Crosby traced the transfer of plants, animals and diseases across the Atlantic after 1492.',
        accept: ['connects'],
        note: 'The Columbian Exchange is a history of contact and its consequences.',
        ref: 'd9-k1',
      },
      {
        text: 'Caral had no known writing, so it must have been less advanced than Old Kingdom Egypt.',
        accept: ['yardstick'],
        note: 'It turns one society’s tool, writing, into a scale for ranking another. Caral’s monuments show organisation of a different kind.',
        ref: 'd3-k10',
      },
    ],
  },
  {
    id: 'cmp-c',
    form: 'C',
    age: 7,
    statements: [
      {
        text: 'Karl Jaspers grouped thinkers in several regions, c. 800–200 BCE, into a single "Axial Age".',
        accept: ['compares'],
        note: 'A comparative claim about likeness across regions; later work (Mullins et al., 2018) tested it and found the traits often appeared earlier.',
        ref: 'd4-k1',
      },
      {
        text: 'Al-ʿUmarī reported that Mansa Musa’s spending on his hajj in 1324 lowered the value of gold in Cairo for years.',
        accept: ['connects'],
        note: 'A connection: one ruler’s journey moves a distant market.',
        ref: 'd7-k7',
      },
      {
        text: 'Calling the Cyrus Cylinder a "charter of human rights" reads a modern idea into an ancient royal text.',
        accept: ['yardstick'],
        note: 'It measures an ancient text by a modern standard: an anachronism, here as a compliment rather than a criticism.',
        ref: 'd4-k7',
      },
    ],
  },
];

/* ------------------------------ the bank ------------------------------ */

let bank: EvalItem[] | null = null;

const MYTH_CATS = [
  { id: 'supported', label: 'Supported by the evidence' },
  { id: 'contested', label: 'Contested among historians' },
  { id: 'myth', label: 'A myth' },
];
const CAUSE_CATS = [
  { id: 'structural', label: 'Structural: long-term conditions' },
  { id: 'contingent', label: 'Contingent: could have gone otherwise' },
  { id: 'trigger', label: 'Trigger: set it off' },
  { id: 'red-herring', label: 'Red herring: not a cause' },
];

export function itemBank(): EvalItem[] {
  if (bank) return bank;
  const out: EvalItem[] = [];

  // Multiple choice: v3 single-answer questions only (already guessing-guarded).
  const choices: (Omit<ChoiceItem, 'form'> & { group: string })[] = [];
  const recalls: (Omit<RecallItem, 'form'> & { group: string })[] = [];
  const cards: (EvidenceCard & { age: number })[] = [];
  for (const a of AGES) {
    for (const s of a.stations) {
      const qs = s.kind === 'npc' ? (s.question ? [s.question] : []) : s.kind === 'source' || s.kind === 'debate' || s.kind === 'seminar' ? s.questions : [];
      for (const q of qs) {
        if (q.multi || q.options.length < 3 || q.options.filter((o) => o.correct).length !== 1) continue;
        const m = mapV3Answer(q.id, q.skill);
        choices.push({ id: `ch:${q.id}`, kind: 'choice', age: a.num, discipline: m.discipline, level: m.level, source: 'v3', ref: q.id, prompt: q.prompt, options: q.options, explanation: q.explanation, group: `${a.num}:${s.kind}` });
      }
      for (const e of s.evidence || []) cards.push({ ...e, age: a.num });
      if (s.kind === 'challenge' && s.challenge.type === 'myth') {
        const c = s.challenge;
        const f = dealForms(
          c.claims.map((x, i) => ({ id: `${s.id}:${i}`, x })),
          () => 'all',
        );
        for (const form of FORMS) {
          const statements = c.claims
            .map((x, i) => ({ x, form: f.get(`${s.id}:${i}`) }))
            .filter((y) => y.form === form)
            .map(({ x }) => ({ text: x.text, accept: [x.verdict], note: x.note }));
          if (statements.length >= 2)
            out.push({ id: `cl:${s.id}:${form}`, kind: 'classify', form, age: a.num, discipline: 'historiography', level: 'evaluation', source: 'v3', ref: s.id, prompt: c.prompt, categories: MYTH_CATS, statements });
        }
      }
      if (s.kind === 'challenge' && s.challenge.type === 'causes') {
        const c = s.challenge;
        const f = dealForms(
          c.factors.map((x, i) => ({ id: `${s.id}:${i}`, x })),
          () => 'all',
        );
        for (const form of FORMS) {
          const statements = c.factors
            .map((x, i) => ({ x, form: f.get(`${s.id}:${i}`) }))
            .filter((y) => y.form === form)
            .map(({ x }) => ({ text: x.text, accept: [x.role, ...(x.accept || [])], note: x.note }));
          if (statements.length >= 2)
            out.push({ id: `cz:${s.id}:${form}`, kind: 'classify', form, age: a.num, discipline: 'causal-inference', level: 'application', source: 'v3', ref: s.id, prompt: c.prompt, categories: CAUSE_CATS, statements });
        }
      }
    }
    for (const c of a.cards) {
      const def = conceptDef(c.id);
      recalls.push({ id: `rc:${c.id}`, kind: 'recall', age: a.num, discipline: def?.discipline || 'chronology', level: 'recall', source: 'v3', ref: c.id, prompt: c.q, answer: c.a, group: String(a.num) });
    }
  }
  const cf = dealForms(choices, (x) => x.group);
  for (const { group: _g, ...c } of choices) out.push({ ...c, form: cf.get(c.id)! });
  const rf = dealForms(recalls, (x) => x.group);
  for (const { group: _g, ...r } of recalls) out.push({ ...r, form: rf.get(r.id)! });

  const ef = dealForms(cards, (x) => String(x.age));
  for (const card of cards) {
    const form = ef.get(card.id)!;
    const { age, ...plain } = card;
    out.push({ id: `cv:${card.id}`, kind: 'caveat', form, age, discipline: cardDiscipline(card.kind), level: 'application', source: 'v3', ref: card.id, card: plain });
    out.push({
      id: `wr:${card.id}`,
      kind: 'write',
      form,
      age,
      discipline: 'historical-writing',
      level: 'explanation',
      source: 'v3',
      ref: card.id,
      card: plain,
      prompt: 'In two to four sentences: what can this evidence establish, and what can it not?',
      rubric: WRITING_RUBRIC,
    });
  }

  for (const o of ORDERS) out.push({ ...o, kind: 'order', prompt: ORDER_PROMPT, discipline: 'chronology', level: 'application', source: 'new' });
  for (const c of COMPARES) out.push({ ...c, kind: 'classify', prompt: COMPARE_PROMPT, categories: COMPARE_CATS, discipline: 'comparative-history', level: 'comparison', source: 'new' });
  bank = out;
  return out;
}

export function itemById(id: string): EvalItem | undefined {
  return itemBank().find((x) => x.id === id);
}

export function formItems(form: Form): EvalItem[] {
  return itemBank().filter((x) => x.form === form);
}

/** Exported for the content audit and tests. */
export const NEW_ITEMS = { orders: ORDERS, compares: COMPARES };
