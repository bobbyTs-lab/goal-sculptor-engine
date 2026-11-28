/**
 * Spaced-repetition scheduler, FSRS-inspired.
 *
 * Memory is modelled with the FSRS power forgetting curve
 *   R(t) = (1 + t / (9·S))^-1
 * where S ("stability", in days) is the interval at which recall probability
 * falls to 90%. Each review schedules the next one at the moment R would hit
 * the target retention. Successful recall grows S (more when recall was
 * harder, i.e. R was lower — the "desirable difficulty" effect); a lapse
 * shrinks it. Parameters are hand-tuned, not fitted; they are deliberately
 * conservative.
 *
 * Evidence base: testing effect (Roediger & Karpicke 2006; Rowland 2014),
 * spacing (Cepeda et al. 2006, 2008), model-based personalised review
 * (Lindsey et al. 2014; Tabibian et al. 2019).
 */

export type Grade = 1 | 2 | 3 | 4; // again, hard, good, easy

export interface CardState {
  s: number; // stability, days
  d: number; // difficulty 1..10
  due: number; // epoch ms
  last: number; // epoch ms
  reps: number;
  lapses: number;
}

export const DAY = 86_400_000;
export const TARGET_R = 0.9;

const S0: Record<Grade, number> = { 1: 0.25, 2: 1, 3: 3, 4: 8 };

export function retrievability(st: CardState, now: number): number {
  const t = Math.max(0, (now - st.last) / DAY);
  return Math.pow(1 + t / (9 * st.s), -1);
}

/** Interval (days) at which R decays to `r` for stability s. */
export function intervalFor(s: number, r = TARGET_R): number {
  return 9 * s * (1 / r - 1);
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function review(prev: CardState | undefined, g: Grade, now: number): CardState {
  if (!prev) {
    const s = S0[g];
    const d = clamp(5 - (g - 3) * 1.3, 1, 10);
    return { s, d, last: now, due: now + intervalFor(s) * DAY, reps: 1, lapses: g === 1 ? 1 : 0 };
  }
  const r = retrievability(prev, now);
  let d = clamp(prev.d - 0.9 * (g - 3), 1, 10);
  d = 0.92 * d + 0.08 * 5; // mean reversion
  let s: number;
  if (g === 1) {
    s = Math.max(0.15, prev.s * 0.22 * Math.exp((1 - r) * 0.6));
  } else {
    const growth = Math.exp(1.55) * (11 - d) * Math.pow(prev.s, -0.16) * (Math.exp((1 - r) * 1.2) - 1);
    const mod = g === 2 ? 0.55 : g === 4 ? 1.45 : 1;
    s = prev.s * (1 + Math.max(0.08, growth * mod));
  }
  s = Math.min(s, 3650);
  return { s, d, last: now, due: now + intervalFor(s) * DAY, reps: prev.reps + 1, lapses: prev.lapses + (g === 1 ? 1 : 0) };
}

/**
 * Build an interleaved review queue: due cards first (most overdue first),
 * then the lowest-retrievability seen cards, then unseen cards from earlier
 * ages — reordered so consecutive cards come from different ages when
 * possible (interleaving aids discrimination; Brunmair & Richter 2019).
 */
export function buildQueue<T extends { id: string; age: number }>(
  cards: T[],
  states: Record<string, CardState | undefined>,
  now: number,
  limit: number,
  opts: { includeNew?: boolean; maxAge?: number } = {},
): T[] {
  const pool = cards.filter((c) => opts.maxAge === undefined || c.age <= opts.maxAge);
  const due = pool
    .filter((c) => states[c.id] && states[c.id]!.due <= now)
    .sort((a, b) => states[a.id]!.due - states[b.id]!.due);
  const seen = pool
    .filter((c) => states[c.id] && states[c.id]!.due > now)
    .sort((a, b) => retrievability(states[a.id]!, now) - retrievability(states[b.id]!, now));
  const fresh = opts.includeNew ? pool.filter((c) => !states[c.id]) : [];
  const picked: T[] = [];
  for (const list of [due, fresh, seen]) for (const c of list) if (picked.length < limit && !picked.includes(c)) picked.push(c);
  return interleave(picked);
}

export function interleave<T extends { age: number }>(items: T[]): T[] {
  const out: T[] = [];
  const rest = [...items];
  while (rest.length) {
    const prevAge = out.length ? out[out.length - 1].age : -1;
    let i = rest.findIndex((c) => c.age !== prevAge);
    if (i < 0) i = 0;
    out.push(rest.splice(i, 1)[0]);
  }
  return out;
}

export function countDue(states: Record<string, CardState | undefined>, ids: string[], now: number): number {
  return ids.filter((id) => states[id] && states[id]!.due <= now).length;
}
