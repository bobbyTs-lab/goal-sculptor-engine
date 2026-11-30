/**
 * Guessing analysis shared by guessing.test.ts and the per-item cue report.
 * Every multiple-choice item is played by "test-wise" bots that never read
 * the history, and by a style classifier trained on other Ages.
 */
import { AGES, VIVA } from './index';
import { INVESTIGATIONS } from '../investigation';
import type { Option } from './types';

export type Item = { where: string; id: string; prompt: string; ctx: string; options: Option[] };

export function items(): Item[] {
  const out: Item[] = [];
  for (const a of AGES) {
    const where = `Age ${a.num}`;
    const lesson = a.lesson.lines.map((l) => l.text).join(' ');
    for (const s of a.stations) {
      const ctx =
        (s.kind === 'npc'
          ? s.lines.map((l) => l.text).join(' ')
          : s.kind === 'source'
            ? [s.source.excerpt, s.source.context, s.source.provenance].join(' ')
            : s.kind === 'debate' || s.kind === 'seminar'
              ? [s.question, ...s.briefing, ...s.scholars.map((x) => `${x.name} ${x.work} ${x.position}`)].join(' ')
              : s.kind === 'challenge' && s.challenge.type === 'perspective'
                ? s.challenge.witnesses.map((w) => w.account).join(' ')
                : '') +
        ' ' +
        lesson;
      const add = (id: string, prompt: string, options: Option[]) => out.push({ where, id, prompt, ctx, options });
      if (s.kind === 'npc' && s.question && !s.question.multi) add(s.question.id, s.question.prompt, s.question.options);
      if (s.kind === 'source' || s.kind === 'debate' || s.kind === 'seminar') s.questions.filter((q) => !q.multi).forEach((q) => add(q.id, q.prompt, q.options));
      if (s.kind === 'challenge' && s.challenge.type === 'perspective') add(`${s.id}-recon`, s.challenge.prompt, s.challenge.reconstructions);
    }
  }
  // v4 investigations: each seminar round (strong responses count as right) and the transfer's next step.
  for (const q of INVESTIGATIONS) {
    const where = `Age ${q.age}`;
    const brief = q.seminar.briefing.join(' ');
    q.seminar.rounds.forEach((r, i) =>
      out.push({ where, id: `${q.id}-sem-${i}`, prompt: r.objection, ctx: brief, options: r.responses.map((x) => ({ text: x.text, correct: x.quality === 2, feedback: x.reply })) }),
    );
    out.push({ where, id: `${q.id}-next`, prompt: q.transfer.title, ctx: q.transfer.source.text, options: q.transfer.nextStep.map((x) => ({ text: x.text, correct: x.best, feedback: x.feedback })) });
  }
  VIVA.questions.filter((q) => !q.multi).forEach((q) => out.push({ where: 'Viva', id: q.id, prompt: q.prompt, ctx: '', options: q.options }));
  VIVA.dissertations.forEach((d) => {
    out.push({ where: 'Viva', id: `${d.id}-theses`, prompt: d.question, ctx: '', options: d.theses });
    out.push({ where: 'Viva', id: `${d.id}-counter`, prompt: d.question, ctx: '', options: d.counter });
  });
  return out.filter((it) => it.options.length >= 3);
}

const words = (s: string) => s.toLowerCase().match(/[a-zà-ÿ']+/g) || [];
export const ABSOLUTES = /\b(always|never|only|entirely|wholly|all|none|every|completely|purely|simply|nothing|alone|proves?|must)\b/i;
export const HEDGES = /\b(but|partly|largely|some|often|probably|may|might|not|rather|both|more|less|mostly|usually)\b/i;
const SCHOLARLY = /\b(evidence|suggests?|sources?|contested|debated?|context|limits?|specific|interpret\w*|historians?|record|shows?|whose|perspective|survive[sd]?|argue[sd]?|careful|uncertain\w*|likely|varied)\b/gi;
const NEG_START = /^(no|not|nothing|never|it proves|because it proves)\b/i;
const STOP = new Set('the a an of to in and or is was were be been it its that this for on as by with from at not no but are their they them his her he she which who what when how why than then so do does did can could would should has have had more most all any some such into over only also its'.split(' '));
export const toks = (t: string) => (t.toLowerCase().match(/[a-zà-ÿ0-9']+/g) || []).filter((w) => !STOP.has(w) && w.length > 2);
export const count = (t: string, re: RegExp) => (t.match(re) || []).length;
export const PUNCT = /[,;:—–()]/g;
export const overlap = (t: string, ctx: Set<string>) => new Set(toks(t)).size && [...new Set(toks(t))].filter((w) => ctx.has(w)).length / new Set(toks(t)).size;
const jaccard = (a: string, b: string) => {
  const A = new Set(toks(a));
  const B = new Set(toks(b));
  let i = 0;
  A.forEach((x) => B.has(x) && i++);
  return i / (A.size + B.size - i || 1);
};

/**
 * Each bot returns the options it considers best. The game shuffles options,
 * so a bot's expected score is the share of correct options among its
 * picks: authored order (where the answer is often first) cannot leak.
 */
const best = (o: Option[], score: (x: Option) => number) => {
  const v = o.map(score);
  const m = Math.max(...v);
  return o.map((_, i) => i).filter((i) => v[i] === m);
};
export const BOTS: Record<string, (o: Option[], it: Item) => number[]> = {
  longest: (o) => best(o, (x) => x.text.length),
  shortest: (o) => best(o, (x) => -x.text.length),
  'most words': (o) => best(o, (x) => words(x.text).length),
  'avoid absolutes': (o) => best(o, (x) => (ABSOLUTES.test(x.text) ? 0 : 1)),
  'pick the hedge': (o) => best(o, (x) => (HEDGES.test(x.text) ? 1 : 0)),
  'hedge, then longest': (o) => best(o, (x) => (HEDGES.test(x.text) ? 1000 : 0) + x.text.length),
  'no absolutes + hedge': (o) => best(o, (x) => (ABSOLUTES.test(x.text) ? 0 : 2) + (HEDGES.test(x.text) ? 1 : 0)),
  'no absolutes, then longest': (o) => best(o, (x) => (ABSOLUTES.test(x.text) ? 0 : 1000) + x.text.length),
  // elimination strategies: strike out the extreme option and guess among the rest
  'never the longest': (o) => {
    const m = Math.max(...o.map((x) => x.text.length));
    return o.map((_, i) => i).filter((i) => o[i].text.length < m);
  },
  'never the shortest': (o) => {
    const m = Math.min(...o.map((x) => x.text.length));
    return o.map((_, i) => i).filter((i) => o[i].text.length > m);
  },
  'most clause punctuation': (o) => best(o, (x) => count(x.text, PUNCT)),
  'fewest clause punctuation': (o) => best(o, (x) => -count(x.text, PUNCT)),
  'punctuation, no absolutes': (o) => best(o, (x) => (ABSOLUTES.test(x.text) ? 0 : 100) + count(x.text, PUNCT)),
  'scholarly register': (o) => best(o, (x) => count(x.text, SCHOLARLY)),
  'avoid a negative start': (o) => best(o, (x) => (NEG_START.test(x.text) ? 0 : 1)),
  'echo the prompt': (o, it) => best(o, (x) => overlap(x.text, new Set(toks(it.prompt)))),
  'echo the station': (o, it) => (it.ctx.trim() ? best(o, (x) => overlap(x.text, new Set(toks(it.ctx)))) : o.map((_, i) => i)),
  'most like the others': (o) => best(o, (x) => o.reduce((sum, y) => (y === x ? sum : sum + jaccard(x.text, y.text)), 0)),
  'least like the others': (o) => best(o, (x) => -o.reduce((sum, y) => (y === x ? sum : sum + jaccard(x.text, y.text)), 0)),
  'has a number': (o) => best(o, (x) => (/\d/.test(x.text) ? 1 : 0)),
};

/**
 * A style classifier: conditional logit over surface features only, trained
 * on every other group and tested on the held-out one (leave-one-Age-out).
 * It is the strongest guesser we know of; it can combine all the cues.
 */
function features(it: Item): number[][] {
  const z = (v: number[]) => {
    const m = v.reduce((a, b) => a + b, 0) / v.length;
    const sd = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length) || 1;
    return v.map((x) => (x - m) / sd);
  };
  const ctx = new Set(toks(it.ctx + ' ' + it.prompt));
  const L = z(it.options.map((o) => o.text.length));
  const P = z(it.options.map((o) => count(o.text, PUNCT)));
  const S = z(it.options.map((o) => count(o.text, SCHOLARLY)));
  const O = z(it.options.map((o) => overlap(o.text, ctx)));
  const C = z(it.options.map((o) => it.options.reduce((sum, y) => (y === o ? sum : sum + jaccard(o.text, y.text)), 0)));
  return it.options.map((o, k) => [
    L[k],
    P[k],
    S[k],
    O[k],
    C[k],
    ABSOLUTES.test(o.text) ? 1 : 0,
    HEDGES.test(o.text) ? 1 : 0,
    NEG_START.test(o.text) ? 1 : 0,
    count(o.text, /;/g),
    count(o.text, /[—–]/g),
    /\d/.test(o.text) ? 1 : 0,
  ]);
}

export function heldOutClassifier(all: Item[]): Map<string, number> {
  const X = new Map(all.map((it) => [it.id, features(it)]));
  const ci = (it: Item) => it.options.findIndex((o) => o.correct);
  const out = new Map<string, number>();
  for (const g of new Set(all.map((it) => it.where))) {
    const train = all.filter((it) => it.where !== g);
    const D = X.get(train[0].id)![0].length;
    let w = new Array(D).fill(0);
    for (let ep = 0; ep < 300; ep++) {
      const grad = new Array(D).fill(0);
      for (const it of train) {
        const xs = X.get(it.id)!;
        const e = xs.map((x) => Math.exp(x.reduce((a, v, i) => a + v * w[i], 0)));
        const Z = e.reduce((a, b) => a + b, 0);
        for (let i = 0; i < D; i++) grad[i] += xs[ci(it)][i] - xs.reduce((a, x, k) => a + (x[i] * e[k]) / Z, 0);
      }
      w = w.map((v, i) => v + (0.15 * grad[i]) / train.length - 0.001 * v);
    }
    for (const it of all.filter((t) => t.where === g)) {
      const sc = X.get(it.id)!.map((x) => x.reduce((a, v, i) => a + v * w[i], 0));
      out.set(it.id, expected(it, best(it.options, (o) => sc[it.options.indexOf(o)])));
    }
  }
  return out;
}

export const expected = (it: Item, picks: number[]) => picks.filter((i) => it.options[i].correct).length / picks.length;


/** Which surface cues point at the answer in one item (for writers). */
export function cues(it: Item): string[] {
  const c = it.options.find((o) => o.correct)!;
  const lures = it.options.filter((o) => !o.correct);
  const out: string[] = [];
  const pc = count(c.text, PUNCT);
  if (lures.every((l) => count(l.text, PUNCT) < pc)) out.push(`punctuation: answer has the most clause marks (${pc} vs ${lures.map((l) => count(l.text, PUNCT)).join('/')})`);
  if (!ABSOLUTES.test(c.text) && lures.some((l) => ABSOLUTES.test(l.text))) out.push('absolutes: only lures use absolute words');
  if (lures.every((l) => count(l.text, PUNCT) > pc)) out.push('punctuation: answer has the fewest clause marks');
  if (c.text.length > Math.max(...lures.map((l) => l.text.length))) out.push('length: answer is the longest');
  if (it.ctx.trim()) {
    const ctx = new Set(toks(it.ctx));
    const oc = overlap(c.text, ctx);
    if (lures.every((l) => overlap(l.text, ctx) < oc)) out.push('echo: answer shares the most words with the station text');
  }
  return out;
}
