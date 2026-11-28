import { describe, expect, it } from 'vitest';
import { BOTS, expected, heldOutClassifier, items, type Item } from './guessing';

/**
 * Guessing guard. An independent review found that the correct option was
 * the longest in 165 of 166 questions, so a bot that always picked the
 * longest option passed the Viva. These tests play the game with "test-wise"
 * bots that never read the history, and fail if any of them does well.
 */

const CLASSIFIER_MAX = 0.4;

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
      const right = all.reduce((sum, it) => sum + expected(it, bot(it.options, it)), 0);
      scores[name] = right / all.length;
      report.push(`${name.padEnd(16)} ${(100 * scores[name]).toFixed(0)}%`);
    }
    const viva = all.filter((it) => it.where === 'Viva');
    for (const [name, bot] of Object.entries(BOTS))
      report.push(`  Viva only, ${name}: ${((100 * viva.reduce((sum, it) => sum + expected(it, bot(it.options, it)), 0)) / viva.length).toFixed(0)}%`);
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

  it('a held-out style classifier cannot pass', () => {
    const scores = heldOutClassifier(all);
    const mean = (xs: Item[]) => xs.reduce((sum, it) => sum + (scores.get(it.id) ?? 0), 0) / xs.length;
    const viva = all.filter((it) => it.where === 'Viva');
    const caught = all.filter((it) => (scores.get(it.id) ?? 0) === 1).map((it) => it.id);
    console.log(`style classifier (leave-one-Age-out): ${(100 * mean(all)).toFixed(0)}% overall, ${(100 * mean(viva)).toFixed(0)}% on the Viva\nitems it gets right: ${caught.length}`);
    expect(mean(all)).toBeLessThanOrEqual(CLASSIFIER_MAX);
    expect(mean(viva)).toBeLessThanOrEqual(CLASSIFIER_MAX + 0.05);
  });
});
