import { describe, expect, it } from 'vitest';
import { AGES, VIVA } from './index';
import type { Option } from './types';

/**
 * Guessing guard. An independent review found that the correct option was
 * the longest in 165 of 166 questions, so a bot that always picked the
 * longest option passed the Viva. These tests play the game with "test-wise"
 * bots that never read the history, and fail if any of them does well.
 */

type Item = { where: string; id: string; options: Option[] };

function items(): Item[] {
  const out: Item[] = [];
  for (const a of AGES) {
    const where = `Age ${a.num}`;
    for (const s of a.stations) {
      if (s.kind === 'npc' && s.question && !s.question.multi) out.push({ where, id: s.question.id, options: s.question.options });
      if (s.kind === 'source' || s.kind === 'debate' || s.kind === 'seminar')
        s.questions.filter((q) => !q.multi).forEach((q) => out.push({ where, id: q.id, options: q.options }));
      if (s.kind === 'challenge' && s.challenge.type === 'perspective')
        out.push({ where, id: `${s.id}-recon`, options: s.challenge.reconstructions });
    }
  }
  VIVA.questions.filter((q) => !q.multi).forEach((q) => out.push({ where: 'Viva', id: q.id, options: q.options }));
  VIVA.dissertations.forEach((d) => {
    out.push({ where: 'Viva', id: `${d.id}-theses`, options: d.theses });
    out.push({ where: 'Viva', id: `${d.id}-counter`, options: d.counter });
  });
  return out.filter((it) => it.options.length >= 3);
}

const words = (s: string) => s.toLowerCase().match(/[a-zà-ÿ']+/g) || [];
const ABSOLUTES = /\b(always|never|only|entirely|wholly|all|none|every|completely|purely|simply|nothing|alone|proves?|must)\b/i;
const HEDGES = /\b(but|partly|largely|some|often|probably|may|might|not|rather|both|more|less|mostly|usually)\b/i;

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
const BOTS: Record<string, (o: Option[]) => number[]> = {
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
};

const expected = (it: Item, picks: number[]) => picks.filter((i) => it.options[i].correct).length / picks.length;

describe('guessing guard', () => {
  const all = items();

  it('has a meaningful number of items', () => {
    expect(all.length).toBeGreaterThan(150);
  });

  it('no test-wise bot does much better than chance', () => {
    const chance = all.reduce((s, it) => s + 1 / it.options.length, 0) / all.length;
    const report: string[] = [];
    const scores: Record<string, number> = {};
    for (const [name, bot] of Object.entries(BOTS)) {
      const right = all.reduce((sum, it) => sum + expected(it, bot(it.options)), 0);
      scores[name] = right / all.length;
      report.push(`${name.padEnd(16)} ${(100 * scores[name]).toFixed(0)}%`);
    }
    const viva = all.filter((it) => it.where === 'Viva');
    for (const [name, bot] of Object.entries(BOTS))
      report.push(`  Viva only, ${name}: ${((100 * viva.reduce((sum, it) => sum + expected(it, bot(it.options)), 0)) / viva.length).toFixed(0)}%`);
    console.log(`items ${all.length}, chance ${(100 * chance).toFixed(0)}%\n` + report.join('\n'));
    // Chance is about 26%; the Viva pass mark is 70%. Measured after the
    // 2026 rebalance: longest 16%, shortest 16%, eliminate-the-longest 29%,
    // avoid-absolutes 36%, no-absolutes-plus-hedge 41% (the residual cue in
    // the Age questions). On the Viva alone no strategy exceeds 37%.
    for (const [name, s] of Object.entries(scores)) expect(s, `${name} bot`).toBeLessThanOrEqual(0.45);
    expect(scores.longest).toBeLessThanOrEqual(0.4);
    expect(scores.shortest).toBeLessThanOrEqual(0.4);
  });

  it('the correct option is the longest in at most half of each Age\'s questions', () => {
    const by = new Map<string, { n: number; longest: number }>();
    for (const it of all) {
      const c = it.options.find((o) => o.correct)!;
      const rest = Math.max(...it.options.filter((o) => !o.correct).map((o) => o.text.length));
      const b = by.get(it.where) || { n: 0, longest: 0 };
      b.n++;
      if (c.text.length > rest) b.longest++;
      by.set(it.where, b);
    }
    for (const [where, b] of by) expect(b.longest / b.n, `${where}: ${b.longest}/${b.n} correct-is-longest`).toBeLessThanOrEqual(0.5);
  });

  it('no correct option dwarfs its distractors', () => {
    const bad = all
      .map((it) => {
        const c = it.options.find((o) => o.correct)!;
        const rest = Math.max(...it.options.filter((o) => !o.correct).map((o) => o.text.length));
        return { id: it.id, r: c.text.length / rest };
      })
      .filter((x) => x.r > 1.6)
      .map((x) => `${x.id} (${x.r.toFixed(2)}×)`);
    expect(bad, 'correct option over 1.6× the longest distractor').toEqual([]);
  });
});
