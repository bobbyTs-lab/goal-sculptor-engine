/**
 * Investigation logic, free of rendering. The UI and the town call into it;
 * it owns the rules for what the player knows and what that knowledge opens.
 */
import type {
  Breakthrough,
  Certainty,
  Character,
  Clue,
  DialogueLine,
  Investigation,
  InvestigationState,
  LinkType,
  Move,
  SourceDoc,
  Topic,
} from './types';
import { emptyInvestigationState } from './types';

export const CERTAINTY_ORDER: Certainty[] = ['unsupported', 'uncertain', 'plausible', 'strong', 'established'];

export const linkKey = (a: string, b: string, type: LinkType) => `${a}|${b}|${type}`;

export interface LinkResult {
  ok: boolean;
  why?: string;
  /** Breakthroughs reached because of this link. */
  breakthroughs: Breakthrough[];
}

export class InvestigationController {
  readonly q: Investigation;
  readonly s: InvestigationState;
  /** Called after every state change, e.g. to persist and refresh the town. */
  onChange: () => void = () => {};
  /** Called with each breakthrough as it happens. */
  onBreakthrough: (b: Breakthrough) => void = () => {};
  /** Called with ids newly learned (for toasts). */
  onLearn: (ids: string[]) => void = () => {};

  constructor(q: Investigation, s?: InvestigationState) {
    this.q = q;
    this.s = s || emptyInvestigationState();
  }

  /* ----------------------------- lookups ----------------------------- */

  source(id: string): SourceDoc | undefined {
    return this.q.sources.find((x) => x.id === id) || (this.q.transfer.source.id === id ? this.q.transfer.source : undefined);
  }
  clue(id: string): Clue | undefined {
    return this.q.clues.find((x) => x.id === id);
  }
  character(id: string): Character | undefined {
    return this.q.characters.find((x) => x.id === id);
  }
  knows(id: string): boolean {
    return this.s.known.includes(id) || this.s.solved.includes(id);
  }
  knowsAll(ids: string[] = []): boolean {
    return ids.every((id) => this.knows(id) || this.s.links.some((l) => linkKey(l.a, l.b, l.type) === id));
  }

  knownSources(): SourceDoc[] {
    return this.q.sources.filter((x) => this.knows(x.id));
  }
  knownClues(): Clue[] {
    return this.q.clues.filter((x) => this.knows(x.id));
  }
  knownBreakthroughs(): Breakthrough[] {
    return this.q.breakthroughs.filter((x) => this.knows(x.id));
  }

  /* ----------------------------- learning ---------------------------- */

  /** Learn ids (sources, clues, breakthroughs). Returns those that were new. */
  learn(ids: string[] = []): string[] {
    const fresh = ids.filter((id) => !this.s.known.includes(id));
    if (!fresh.length) return [];
    this.s.known.push(...fresh);
    // A learned source brings the clues it carries.
    for (const id of fresh) {
      const src = this.source(id);
      if (src?.gives) this.learn(src.gives);
    }
    this.onLearn(fresh);
    this.checkBreakthroughs();
    this.onChange();
    return fresh;
  }

  /** Reach every breakthrough whose conditions now hold (repeat until stable). */
  checkBreakthroughs(): Breakthrough[] {
    const reached: Breakthrough[] = [];
    let changed = true;
    while (changed) {
      changed = false;
      for (const b of this.q.breakthroughs) {
        if (this.s.known.includes(b.id)) continue;
        if (this.knowsAll(b.when)) {
          this.s.known.push(b.id);
          reached.push(b);
          if (b.gives) for (const g of b.gives) if (!this.s.known.includes(g)) this.s.known.push(g);
          this.onBreakthrough(b);
          changed = true;
        }
      }
    }
    return reached;
  }

  /** Regions resolved from sketch to full reconstruction. */
  resolvedRegions(): string[] {
    return this.knownBreakthroughs().flatMap((b) => b.resolves || []);
  }

  /* ------------------------------- talk ------------------------------- */

  topicsFor(charId: string): (Topic & { seen: boolean })[] {
    const c = this.character(charId);
    if (!c) return [];
    return c.topics.filter((t) => this.knowsAll(t.requires)).map((t) => ({ ...t, seen: this.s.topicsSeen.includes(`${charId}:${t.id}`) }));
  }

  /** Does this character have something the player has not heard? */
  hasNews(charId: string): boolean {
    return this.topicsFor(charId).some((t) => !t.seen);
  }

  ask(charId: string, topicId: string): DialogueLine[] {
    const t = this.topicsFor(charId).find((x) => x.id === topicId);
    if (!t) return [];
    const key = `${charId}:${topicId}`;
    if (!this.s.topicsSeen.includes(key)) this.s.topicsSeen.push(key);
    this.learn(t.gives);
    this.onChange();
    return t.lines;
  }

  /** Present a source to a character. Irrelevant evidence gets their shrug. */
  present(charId: string, sourceId: string): { lines: DialogueLine[]; relevant: boolean } {
    const c = this.character(charId);
    if (!c) return { lines: [], relevant: false };
    const p = c.present.find((x) => x.source === sourceId);
    if (!p) return { lines: [{ who: charId, text: c.shrug }], relevant: false };
    const key = `${charId}:present:${sourceId}`;
    if (!this.s.topicsSeen.includes(key)) this.s.topicsSeen.push(key);
    this.learn(p.gives);
    this.onChange();
    return { lines: p.lines, relevant: true };
  }

  /* ------------------------------ sources ----------------------------- */

  probe(sourceId: string, probeId: string): string | null {
    const src = this.source(sourceId);
    const pr = src?.probes.find((x) => x.id === probeId);
    if (!src || !pr) return null;
    const key = `${sourceId}:${probeId}`;
    if (!this.s.probesSeen.includes(key)) this.s.probesSeen.push(key);
    this.learn(pr.gives);
    this.onChange();
    return pr.answer;
  }
  probed(sourceId: string, probeId: string) {
    return this.s.probesSeen.includes(`${sourceId}:${probeId}`);
  }

  /* ------------------------------- board ------------------------------ */

  /**
   * Try a link on the evidence board. Only relations the authors recognise
   * score; anything else is rejected, counted, and never stored, so
   * connecting everything to everything earns nothing.
   */
  link(a: string, b: string, type: LinkType): LinkResult {
    const symmetric = type === 'corroborates' || type === 'contradicts';
    const rel = this.q.relations.find((r) => r.type === type && ((r.a === a && r.b === b) || (symmetric && r.a === b && r.b === a)));
    if (!rel) {
      this.s.wrongLinks++;
      this.onChange();
      return { ok: false, breakthroughs: [] };
    }
    if (!this.s.links.some((l) => linkKey(l.a, l.b, l.type) === linkKey(rel.a, rel.b, rel.type))) this.s.links.push({ a: rel.a, b: rel.b, type: rel.type });
    const reached = this.checkBreakthroughs();
    this.onChange();
    return { ok: true, why: rel.why, breakthroughs: reached };
  }

  unlink(a: string, b: string, type: LinkType) {
    this.s.links = this.s.links.filter((l) => linkKey(l.a, l.b, l.type) !== linkKey(a, b, type));
    this.onChange();
  }

  /** How many of the authored relations among known items the player has found. */
  boardProgress(): { found: number; possible: number } {
    const possible = this.q.relations.filter((r) => this.knows(r.a) && (this.knows(r.b) || this.q.hypotheses.some((h) => h.id === r.b))).length;
    return { found: this.s.links.length, possible };
  }

  /* ----------------------------- deductions --------------------------- */

  deductionsAvailable() {
    return this.q.deductions.filter((d) => this.knowsAll(d.requires));
  }

  setBlank(dedId: string, i: number, clueId: string | null) {
    const d = this.q.deductions.find((x) => x.id === dedId);
    if (!d) return;
    const cur = this.s.deductions[dedId] || d.blanks.map(() => null);
    cur[i] = clueId;
    this.s.deductions[dedId] = cur;
    this.onChange();
  }

  /**
   * Check a deduction. Like The Case of the Golden Idol, it says only whether
   * it is right, or that two or fewer blanks are wrong, never which ones.
   */
  checkDeduction(dedId: string): { solved: boolean; wrong: number; nearly: boolean } {
    const d = this.q.deductions.find((x) => x.id === dedId);
    if (!d) return { solved: false, wrong: 0, nearly: false };
    const cur = this.s.deductions[dedId] || [];
    const wrong = d.blanks.filter((b, i) => !cur[i] || !b.accept.includes(cur[i] as string)).length;
    const solved = wrong === 0;
    if (solved && !this.s.solved.includes(dedId)) {
      this.s.solved.push(dedId);
      this.checkBreakthroughs();
    }
    this.onChange();
    return { solved, wrong, nearly: wrong > 0 && wrong <= 2 };
  }

  /* ----------------------------- judgements --------------------------- */

  setCertainty(id: string, c: Certainty) {
    this.s.certainty[id] = c;
    this.onChange();
  }

  /**
   * Calibration: full credit for an accepted level, half credit one step
   * away, none otherwise. Overconfidence and underconfidence count alike.
   */
  scoreJudgements(js = this.q.judgements, picks = this.s.certainty): { score: number; detail: { id: string; ok: boolean; off: number; why: string }[] } {
    const detail = js.map((j) => {
      const p = picks[j.id];
      if (!p) return { id: j.id, ok: false, off: 9, why: j.why };
      const pi = CERTAINTY_ORDER.indexOf(p);
      const off = Math.min(...j.accept.map((a) => Math.abs(CERTAINTY_ORDER.indexOf(a) - pi)));
      return { id: j.id, ok: off === 0, off, why: j.why };
    });
    const score = detail.reduce((s, d) => s + (d.off === 0 ? 1 : d.off === 1 ? 0.5 : 0), 0) / Math.max(1, js.length);
    return { score, detail };
  }

  /* ------------------------------ seminar ----------------------------- */

  startSeminar(positionId: string) {
    this.s.seminar = { position: positionId, moves: [], done: false };
    this.onChange();
  }

  respond(round: number, index: number) {
    const r = this.q.seminar.rounds[round];
    const resp = r?.responses[index];
    if (!r || !resp || !this.s.seminar) return null;
    this.s.seminar.moves = this.s.seminar.moves.filter((m) => m.round !== round);
    this.s.seminar.moves.push({ round, move: resp.move, quality: resp.quality });
    if (resp.revise) this.s.seminar.position = resp.revise;
    if (this.s.seminar.moves.length >= this.q.seminar.rounds.length) this.s.seminar.done = true;
    this.onChange();
    return resp;
  }

  /** Seminar score 0–1, plus feedback assembled from the moves actually made. */
  seminarReport(): { score: number; position: string; notes: string[] } {
    const sm = this.s.seminar;
    if (!sm) return { score: 0, position: '', notes: [] };
    const max = this.q.seminar.rounds.length * 2;
    // Dismissing or merely restating never earns credit, whatever the authored quality.
    const got = sm.moves.reduce((s, m) => s + (m.move === 'dismiss' || m.move === 'restate' ? 0 : m.quality), 0);
    const pos = this.q.seminar.positions.find((p) => p.id === sm.position);
    const notes: string[] = [];
    const count = (m: Move) => sm.moves.filter((x) => x.move === m && x.quality === 2).length;
    if (count('concede') || count('qualify')) notes.push('You conceded or qualified where the evidence required it, and your position grew stronger for it.');
    if (count('counterexample') || count('evidence')) notes.push('You answered objections with evidence, not assertion.');
    if (count('distinguish') || count('clarify')) notes.push('You clarified terms and distinguished cases: the heart of historical argument.');
    if (sm.moves.some((m) => m.move === 'dismiss')) notes.push('At least once you dismissed an objection instead of answering it. Strong historians engage the best version of the other case.');
    if (sm.moves.some((m) => m.quality === 0 && m.move === 'restate')) notes.push('Restating a claim louder is not defending it.');
    if (pos && !pos.defensible) notes.push(`You finished on a position the evidence does not support well: ${pos.note}`);
    return { score: max ? got / max : 0, position: pos?.text || '', notes };
  }

  /* ------------------------------ transfer ---------------------------- */

  setTransferCertainty(id: string, c: Certainty) {
    this.s.transfer = this.s.transfer || { certainty: {}, step: null, done: false };
    this.s.transfer.certainty[id] = c;
    this.onChange();
  }
  setTransferStep(i: number) {
    this.s.transfer = this.s.transfer || { certainty: {}, step: null, done: false };
    this.s.transfer.step = i;
    this.s.transfer.done = Object.keys(this.s.transfer.certainty).length >= this.q.transfer.judgements.length;
    this.onChange();
  }
  transferReport() {
    const t = this.s.transfer;
    const cal = this.scoreJudgements(this.q.transfer.judgements, t?.certainty || {});
    const step = t?.step != null ? this.q.transfer.nextStep[t.step] : null;
    return { calibration: cal.score, detail: cal.detail, stepBest: !!step?.best, stepFeedback: step?.feedback || '' };
  }

  /* -------------------------------- goals ----------------------------- */

  goals() {
    return this.q.goals.map((g) => ({ text: g.text, done: this.knows(g.done) || (g.done === 'seminar' && !!this.s.seminar?.done) || (g.done === 'transfer' && !!this.s.transfer?.done) }));
  }

  /** The overall result, for the portfolio and progression. */
  report() {
    const j = this.scoreJudgements();
    const sem = this.seminarReport();
    const tr = this.transferReport();
    const ded = this.q.deductions.length ? this.q.deductions.filter((d) => this.s.solved.includes(d.id)).length / this.q.deductions.length : 1;
    const board = this.boardProgress();
    const precision = this.s.links.length / Math.max(1, this.s.links.length + this.s.wrongLinks);
    return { deductions: ded, calibration: j.score, seminar: sem.score, transfer: (tr.calibration + (tr.stepBest ? 1 : 0)) / 2, boardPrecision: precision, board };
  }
}
