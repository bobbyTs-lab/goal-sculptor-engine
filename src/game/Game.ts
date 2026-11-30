import { AGES, VIVA } from './content';
import type { Age, Station, Line, Look, SkillId, NpcStation, SourceStation, ChallengeStation, DebateStation, SeminarStation } from './content/types';
import { SKILLS } from './content/types';
import { SCENES, W, H } from './world/scenes';
import { buildScene, BuiltScene } from './world/build';
import { SceneRuntime, motion } from './world/runtime';
import { drawGlobe } from './world/globe';
import { fromV3Answer, fromV3Review, offerRecollection, offerPostChapterCheck } from './learning';
import { INVESTIGATIONS, investigationById } from './investigation';
import { music } from './engine/music';
import { soundscape } from './engine/soundscape';
import { unlockForAge } from './knowledge';
import { openStory } from './story';
import { Director } from './director';
import { lightSprite, sceneLight, type SceneLight } from './engine/lighting';
import { paintApprentice, paintNpc, paintPortrait, paintOwl, paintOwlPortrait, paintGate, paintRelic, paintPlinth } from './engine/sprites';
import { drawText, drawTitle, wrap, LINE_H, cellCount, measure, ellipsize } from './engine/font';
import { frame, button, keycap, Hit } from './engine/ui';
import { hex, shade, mix, css } from './engine/color';
import { Input } from './engine/input';
import { audio } from './engine/audio';
import { rng } from './engine/rng';
import { loadSave, writeSave, SaveData, rankOf, gradeOf, GATE_PASS } from './state/save';
import { review as srsReview, Grade, countDue } from './state/srs';

export type OverlayReq =
  | { kind: 'question'; age: Age; station: NpcStation }
  | { kind: 'source'; age: Age; station: SourceStation }
  | { kind: 'challenge'; age: Age; station: ChallengeStation }
  | { kind: 'debate'; age: Age; station: DebateStation }
  | { kind: 'seminar'; age: Age; station: SeminarStation }
  | { kind: 'summary'; age: Age; first: boolean }
  | { kind: 'lesson'; age: Age }
  | { kind: 'module'; id: string; props?: Record<string, unknown> }
  | { kind: 'review'; mode: 'gate' | 'archive'; age?: Age }
  | { kind: 'menu' }
  | { kind: 'codex'; focus?: string }
  | { kind: 'toolkit' }
  | { kind: 'readings' }
  | { kind: 'settings' }
  | { kind: 'viva' }
  | { kind: 'diploma' }
  | { kind: 'about' }
  | { kind: 'casebook' }
  | { kind: 'comps' }
  | { kind: 'mistakes' }
  | { kind: 'archive' }
  | { kind: 'ask'; context?: string };

type Mode = 'title' | 'map' | 'world' | 'town';

interface Dialogue {
  lines: { who: string; role?: string; text: string; look?: Look | 'owl'; imagined?: boolean; speaker?: string }[];
  i: number;
  page: number;
  chars: number;
  pages: string[][];
  onDone?: () => void;
}

const STATION_GAP = 150;
const FIRST_X = 170;
const FEET = 160;

export interface CardRef {
  id: string;
  age: number;
  q: string;
  a: string;
  ageTitle: string;
}

/**
 * Historiography cards are generated from each Gate's scholars: "who argued
 * this?" recall, the core of a doctoral comprehensive examination.
 */
export function historiographyCards(a: Age): CardRef[] {
  return a.stations.flatMap((s) =>
    s.kind === 'debate' || s.kind === 'seminar'
      ? s.scholars.map((sc, i) => ({
          id: s.kind === 'debate' ? `h${a.num}-${i}` : `hs${a.num}-${i}`,
          age: a.num,
          ageTitle: a.title,
          q: `In the debate "${s.title}", who argued this? ${sc.position}`,
          a: `${sc.name} — ${sc.work} (${sc.year})`,
        }))
      : [],
  );
}

export const ALL_CARDS: CardRef[] = AGES.flatMap((a) => [...a.cards.map((c) => ({ ...c, age: a.num, ageTitle: a.title })), ...historiographyCards(a)]);

export class Game {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  input = new Input();
  save: SaveData;
  mode: Mode = 'title';
  t = 0;
  raf = 0;
  last = 0;
  overlayOpen = false;
  onOverlay: (req: OverlayReq | null) => void = () => {};
  onChange: () => void = () => {};
  /** Mirrors the current dialogue line for screen readers. */
  onSpeak: (text: string) => void = () => {};
  hits: Hit[] = [];
  hot = '';

  // map
  sel = 0;
  globeLon = 20;
  globeLat = 10;
  stars: { x: number; y: number; b: number; ph: number }[] = [];

  // world
  age: Age | null = null;
  built: BuiltScene | null = null;
  rt: SceneRuntime | null = null;
  /** How characters are lit in the current scene. */
  light: SceneLight | null = null;
  /** v4: explorable reconstructions, the Archive hub and investigations. */
  director: Director = new Director(this);
  px = 60;
  facing = 1;
  walkDist = 0;
  cam = 0;
  targetX: number | null = null;
  pendingInteract: number | null = null;
  owl = { x: 40, y: 128 };
  dlg: Dialogue | null = null;
  /** Where the Apprentice steps to while in conversation. */
  standX: number | null = null;
  sprites = new Map<string, HTMLCanvasElement>();
  toasts: { text: string; t: number; color: string }[] = [];
  iris: { t: number; dir: 1 | -1; then?: () => void } | null = null;
  titleCard: { t: number; dur: number; age: Age; then?: () => void } | null = null;
  ceremony: { t: number; rank: string } | null = null;
  tutorial: { t: number; then: () => void } | null = null;
  pendingRank: string | null = null;
  started = false;
  streak = 0;
  barks = new Map<string, number>();
  barkShown: { id: string; t: number } | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    canvas.width = W;
    canvas.height = H;
    this.ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    this.ctx.imageSmoothingEnabled = false;
    this.save = loadSave();
    audio.setVolumes(this.save.settings.music, this.save.settings.sfx, this.save.settings.ambience);
    const R = rng(77);
    for (let i = 0; i < 160; i++) this.stars.push({ x: R.next() * W, y: R.next() * H, b: R.range(0.2, 1), ph: R.range(0, 6.3) });
    const lastIdx = AGES.findIndex((a) => a.id === this.save.lastAge);
    this.sel = lastIdx >= 0 ? lastIdx : Math.max(0, Math.min(AGES.length - 1, this.save.unlocked - 1));
    const focus = AGES[this.sel]?.focus;
    if (focus) {
      this.globeLon = focus.lon - 40;
      this.globeLat = 15;
    }
    this.markDay();
  }

  /* ----------------------------- lifecycle ----------------------------- */

  start() {
    this.input.attach();
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    this.canvas.addEventListener('pointermove', this.onPointerMove);
    this.last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      this.update(dt);
      this.draw();
      this.input.endFrame();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
    // Dev-only QA shortcut: /chronicle?age=7&x=600 jumps straight into an Age.
    if (import.meta.env.DEV) {
      // dev-only handle for QA scripts
      (window as unknown as { __chronicle: Game }).__chronicle = this;
      const q = new URLSearchParams(location.search);
      // ?quest=<investigation id> or ?town=archive jumps into a reconstruction
      const quest = q.get('quest');
      const town = q.get('town');
      if (quest || town) {
        this.started = true;
        // ?town=<map id> opens the investigation set on that map (or the Archive)
        const byMap = town && town !== 'archive' ? INVESTIGATIONS.find((x) => x.map === town)?.id : undefined;
        const target = quest || byMap;
        window.setTimeout(() => (target ? this.director.enterInvestigation(target) : this.director.enterArchive()), 0);
      }
      const n = Number(q.get('age'));
      const age = AGES.find((a) => a.num === n);
      if (age) {
        this.save.introSeen[age.id] = true;
        this.save.unlocked = Math.max(this.save.unlocked, n);
        this.loadAge(age);
        this.px = Number(q.get('x') || 70);
        this.cam = Math.max(0, Math.min(this.built!.worldW - W, this.px - W * 0.42));
      }
    }
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.input.detach();
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.director.destroy();
    soundscape.stop();
    audio.stop();
  }

  private toInternal(e: PointerEvent) {
    const r = this.canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  }

  private onPointerMove = (e: PointerEvent) => {
    const p = this.toInternal(e);
    this.input.pointer.x = p.x;
    this.input.pointer.y = p.y;
  };

  private onPointerDown = (e: PointerEvent) => {
    const p = this.toInternal(e);
    this.input.pointer.x = p.x;
    this.input.pointer.y = p.y;
    this.input.pointer.clicked = true;
    this.input.anyPressed = true;
  };

  cloudPush?: () => void;

  persist() {
    this.save.updated = Date.now();
    writeSave(this.save);
    this.onChange();
    this.cloudPush?.();
  }

  private markDay() {
    const d = new Date().toISOString().slice(0, 10);
    if (!this.save.days.includes(d)) {
      this.save.days.push(d);
      if (this.save.days.length > 400) this.save.days.shift();
      writeSave(this.save);
    }
  }

  /* ------------------------------ overlays ------------------------------ */

  /** Kind (or module id) of the overlay most recently opened. */
  lastOverlay = '';

  openOverlay(req: OverlayReq) {
    this.lastOverlay = req.kind === 'module' ? req.id : req.kind;
    if (this.mode === 'town') this.director.overlayOpened(this.lastOverlay);
    if (req.kind === 'viva') {
      music.sting('final');
      music.setMood('viva');
    }
    this.overlayOpen = true;
    this.input.clear();
    this.input.enabled = false;
    this.onOverlay(req);
  }

  closeOverlay(result?: { completed?: boolean; stationId?: string }) {
    this.overlayOpen = false;
    this.input.clear();
    this.input.enabled = true;
    this.onOverlay(null);
    const cb = this.afterOverlay;
    this.afterOverlay = null;
    if (cb) cb(!!result?.completed);
    if (this.mode === 'town' && !this.overlayOpen) {
      this.director.refresh();
      this.director.placeSound();
    }
    // At a natural pause, perhaps bring back something learned earlier (never after menus).
    if (!this.overlayOpen) {
      const n = this.mode === 'world' ? this.age?.num : this.director.place?.kind === 'investigation' ? investigationById(this.director.place.quest)?.age : undefined;
      offerRecollection(this, 'overlay-close', n ? [`age:${n}`] : [], { closed: this.lastOverlay });
    }
  }

  /* ------------------------------ v4 modes ------------------------------ */

  enterTownMode() {
    this.mode = 'town';
    this.onChange();
  }

  leaveTownMode() {
    if (this.mode === 'town') this.mode = 'map';
    this.onChange();
  }

  /** The classic twelve-Age game (the old galleries). */
  goToClassic() {
    this.mode = 'map';
    this.onChange();
  }

  /** Enter the Viva if the committee will sit; otherwise explain why not. */
  tryViva() {
    this.sel = AGES.length;
    this.tryEnter();
  }

  afterOverlay: ((completed: boolean) => void) | null = null;

  /* ---------------------------- progress API ---------------------------- */

  recordAnswer(qid: string, correct: boolean, skill: SkillId) {
    const prev = this.save.answers[qid];
    if (!prev) {
      this.save.answers[qid] = { attempts: 1, firstCorrect: correct, correct, skill };
      fromV3Answer(this, qid, correct, skill, { persist: false });
      if (correct) this.save.insight += 10;
      this.streak = correct ? this.streak + 1 : 0;
      if (correct && (this.streak === 3 || this.streak === 5 || this.streak % 10 === 0)) {
        this.save.insight += this.streak * 2;
        this.toast(`First-try streak ×${this.streak} · +${this.streak * 2} insight`, '#a8f0b8');
      }
    } else {
      prev.attempts++;
      prev.correct = prev.correct || correct;
    }
    this.persist();
  }

  skillStats(): Record<SkillId, { right: number; total: number }> {
    const out = {} as Record<SkillId, { right: number; total: number }>;
    for (const k of Object.keys(SKILLS) as SkillId[]) out[k] = { right: 0, total: 0 };
    for (const a of Object.values(this.save.answers)) {
      if (!out[a.skill]) continue;
      out[a.skill].total++;
      if (a.firstCorrect) out[a.skill].right++;
    }
    return out;
  }

  gradeCard(id: string, g: Grade) {
    this.save.srs[id] = srsReview(this.save.srs[id], g, Date.now());
    fromV3Review(this, id, g, { persist: false });
    this.persist();
  }

  dueCount(): number {
    return countDue(this.save.srs, ALL_CARDS.map((c) => c.id), Date.now());
  }

  /** Three stars per Age: completed · every curiosity found · a flawless duel or a strong written argument. */
  ageStars(age: Age): number {
    if (!this.save.ageDone[age.id]) return 0;
    let n = 1;
    const qs = age.curiosities || [];
    if (qs.length && qs.every((q) => this.save.curios[q.id])) n++;
    const gate = age.stations.find((s) => s.kind === 'debate');
    if (gate && gate.kind === 'debate') {
      const rounds = gate.duel || [];
      const flawless = rounds.length > 0 && rounds.every((_, i) => this.save.answers[`${gate.id}-duel-${i}`]?.firstCorrect);
      const essay = (this.save.essays[gate.id]?.score ?? 0) >= 8;
      if (flawless || essay) n++;
    }
    return n;
  }

  stationDone(id: string) {
    return !!this.save.stationsDone[id];
  }

  private completeStation(age: Age, st: Station) {
    const first = !this.save.stationsDone[st.id];
    this.save.stationsDone[st.id] = true;
    if (first) {
      this.save.insight += 5;
      for (const u of st.unlocks || []) {
        if (!this.save.codex[u]) {
          this.save.codex[u] = true;
          const e = age.codex.find((c) => c.id === u);
          if (e) this.toast(`Codex unlocked · ${e.title}`, '#a8d8ff');
        }
      }
      for (const e of st.evidence || []) {
        if (!this.save.cards[e.id]) {
          this.save.cards[e.id] = true;
          this.toast(`Evidence · ${e.title}`, '#ffd8a0');
        }
      }
      audio.sfx('discover');
    }
    this.persist();
  }

  private completeAge(age: Age) {
    const rankBefore = rankOf(this.save);
    const first = !this.save.ageDone[age.id];
    this.save.ageDone[age.id] = true;
    unlockForAge(this, age.num);
    for (const c of age.codex) this.save.codex[c.id] = true;
    // seed the review deck with this Age's cards, due tomorrow-ish
    const now = Date.now();
    for (const c of [...age.cards, ...historiographyCards(age)]) if (!this.save.srs[c.id]) this.save.srs[c.id] = { s: 1, d: 5, last: now, due: now + 20 * 3600_000, reps: 0, lapses: 0 };
    if (first) {
      this.save.unlocked = Math.max(this.save.unlocked, age.num + 1);
      this.save.insight += 50;
    }
    this.persist();
    const rankAfter = rankOf(this.save);
    if (rankAfter !== rankBefore) this.pendingRank = rankAfter;
    return first;
  }

  /* ------------------------------- flow -------------------------------- */

  private iriswipe(then: () => void) {
    this.iris = { t: 0, dir: -1, then };
  }

  enterAge(age: Age) {
    const prevAgesWithCards = ALL_CARDS.some((c) => c.age < age.num);
    const go = () =>
      this.iriswipe(() => {
        this.loadAge(age);
        const first = !this.save.introSeen[age.id];
        this.titleCard = { t: 0, dur: first ? 4.2 : 2.6, age, then: first ? () => (age.num === 1 ? (this.tutorial = { t: 0, then: intro }) : intro()) : undefined };
        this.cam = this.save.settings.reduceMotion ? 0 : this.panSpan();
      });
    // The intro is spoken; the lesson is one card the player can skim.
    const intro = () =>
      this.say(age.intro.map((l) => this.lineFor(l)), () => {
        this.afterOverlay = () => {
          this.save.introSeen[age.id] = true;
          this.persist();
          this.toast(`New skill · ${SKILLS[age.skill].name}`, '#ffe08a');
          audio.sfx('unlock');
          offerRecollection(this, 'chapter-start', [`age:${age.num}`, age.title]);
        };
        this.openOverlay({ kind: 'lesson', age });
      });
    if (age.num > 1 && prevAgesWithCards && !this.save.gateSeen[age.id]) {
      this.afterOverlay = () => {
        this.save.gateSeen[age.id] = true;
        this.persist();
        go();
      };
      this.openOverlay({ kind: 'review', mode: 'gate', age });
    } else go();
  }

  private loadAge(age: Age) {
    this.age = age;
    this.save.lastAge = age.id;
    this.persist();
    const def = SCENES[age.scene];
    const worldW = FIRST_X + (age.stations.length - 1) * STATION_GAP + 170;
    this.built = buildScene(def, worldW);
    this.rt = new SceneRuntime(this.built);
    this.light = sceneLight(def);
    motion.reduced = !!this.save.settings.reduceMotion;
    this.px = 70;
    this.cam = 0;
    this.facing = 1;
    this.owl = { x: 50, y: 126 };
    this.targetX = null;
    this.mode = 'world';
    audio.play(def.music, def.seed);
  }

  leaveToMap() {
    this.iriswipe(() => {
      if (this.pendingRank) {
        this.ceremony = { t: 0, rank: this.pendingRank };
        this.pendingRank = null;
        audio.sfx('unlock');
      }
      this.mode = 'map';
      this.dlg = null;
      if (this.age) this.sel = AGES.indexOf(this.age);
      audio.play(SCENES.archive.music, 999);
    });
  }

  private lineFor(l: Line, st?: NpcStation): Dialogue['lines'][number] {
    if (l.who === 'Minerva') return { who: 'Minerva', role: 'Owl of the Archive', text: l.text, look: 'owl' };
    if (st) return { who: l.who || st.name, role: st.role, text: l.text, look: st.look, imagined: st.imagined, speaker: st.id };
    return { who: l.who || 'Minerva', text: l.text, look: 'owl' };
  }

  say(lines: Dialogue['lines'], onDone?: () => void) {
    const pages = lines.map((l) => {
      const ls = wrap(l.text, 252);
      const out: string[] = [];
      for (let i = 0; i < ls.length; i += 4) out.push(ls.slice(i, i + 4).join('\n'));
      return out;
    });
    this.dlg = { lines, i: 0, page: 0, chars: 0, pages, onDone };
    if (lines[0]) this.onSpeak(`${lines[0].who}: ${lines[0].text}`);
  }

  toast(text: string, color = '#ffe08a') {
    this.toasts.push({ text, t: 0, color });
    this.announce(text);
  }

  private lastSpoken = '';
  /** Send text to the screen-reader live region, once per change. */
  announce(text: string) {
    if (text === this.lastSpoken) return;
    this.lastSpoken = text;
    this.onSpeak(text);
  }

  stationX(i: number) {
    return FIRST_X + i * STATION_GAP;
  }

  /** Curiosities sit between stations 0–1, 2–3 and 4–5, slightly off-centre. */
  curioX(k: number) {
    return FIRST_X + (2 * k) * STATION_GAP + STATION_GAP / 2 + (k % 2 ? 18 : -14);
  }

  private nearestCurio(): number {
    const qs = this.age?.curiosities || [];
    let best = -1;
    let bd = 13;
    qs.forEach((q, k) => {
      if (this.save.curios[q.id]) return;
      const d = Math.abs(this.curioX(k) - this.px);
      if (d < bd) {
        bd = d;
        best = k;
      }
    });
    return best;
  }

  private findCurio(k: number) {
    const q = this.age!.curiosities![k];
    audio.sfx('discover');
    this.say([{ who: 'Minerva', role: 'A curiosity, half-buried', look: 'owl', text: `${q.title}. ${q.text}` }], () => {
      if (!this.save.curios[q.id]) {
        this.save.curios[q.id] = true;
        this.save.insight += 15;
        this.toast(`Curiosity found · ${q.title}`, '#c8f0ff');
        this.persist();
      }
    });
  }

  private interact(i: number) {
    const age = this.age!;
    const st = age.stations[i];
    audio.sfx('confirm');
    if (st.kind === 'npc') {
      const side = this.px <= this.stationX(i) ? -1 : 1;
      this.standX = this.stationX(i) + side * 15;
      this.facing = side < 0 ? 1 : -1;
      this.say(st.lines.map((l) => this.lineFor(l, st)), () => {
        if (st.question) {
          this.afterOverlay = (ok) => ok && this.completeStation(age, st);
          this.openOverlay({ kind: 'question', age, station: st });
        } else this.completeStation(age, st);
      });
    } else if (st.kind === 'source') {
      this.afterOverlay = (ok) => ok && this.completeStation(age, st);
      this.openOverlay({ kind: 'source', age, station: st });
    } else if (st.kind === 'challenge') {
      this.afterOverlay = (ok) => ok && this.completeStation(age, st);
      this.openOverlay({ kind: 'challenge', age, station: st });
    } else if (st.kind === 'seminar') {
      this.afterOverlay = (ok) => ok && this.completeStation(age, st);
      this.openOverlay({ kind: 'seminar', age, station: st });
    } else if (st.kind === 'debate') {
      const remaining = age.stations.filter((s) => s.kind !== 'debate' && !this.save.stationsDone[s.id]).length;
      if (remaining > 0) {
        this.say([{ who: 'Minerva', role: 'Owl of the Archive', look: 'owl', text: `The Historian's Gate is sealed. ${remaining} ${remaining === 1 ? 'station remains' : 'stations remain'} in this memory. A historian reads widely before judging.` }]);
        return;
      }
      audio.sfx('portal');
      this.afterOverlay = (ok) => {
        if (!ok) return;
        this.completeStation(age, st);
        const first = this.completeAge(age);
        this.say(age.outro.map((l) => this.lineFor(l)), () => {
          this.afterOverlay = () => {
            if (first) {
              audio.sfx('unlock');
              const next = AGES[age.num];
              this.toast(next ? `Age ${roman(next.num)} unlocked · ${next.title}` : 'The Viva awaits', '#ffe08a');
            }
            this.leaveToMap();
            if (first) this.sel = Math.min(AGES.length - 1, age.num);
            window.setTimeout(() => offerPostChapterCheck(this, age.num), 1500);
          };
          this.openOverlay({ kind: 'summary', age, first });
        });
      };
      this.openOverlay({ kind: 'debate', age, station: st });
    }
  }

  /* ------------------------------ update ------------------------------- */

  update(dt: number) {
    motion.reduced = !!this.save.settings.reduceMotion;
    this.t += dt;
    this.toasts.forEach((tt) => (tt.t += dt));
    this.toasts = this.toasts.filter((tt) => tt.t < 3.6);
    if (this.iris) {
      this.iris.t += dt * 2.2;
      if (this.iris.t >= 1) {
        if (this.iris.dir === -1) {
          const then = this.iris.then;
          this.iris = { t: 0, dir: 1 };
          then?.();
        } else this.iris = null;
      }
      // Nothing responds to input mid-transition (it could reopen a station over the map).
      this.input.clear();
      this.rt?.update(dt, this.cam, 0);
      return;
    }
    if (this.input.hit('mute')) {
      const m = audio.toggleMute();
      this.toast(m ? 'Sound off' : 'Sound on', '#c8d0e0');
    }
    if (this.mode === 'town') {
      // Escape / the touch menu button skip a cinematic (handled by the town);
      // otherwise they open the menu, as on the globe.
      const inCinematic = !!this.director.town?.cinematicPlaying;
      this.director.update(dt);
      if (!inCinematic && !this.overlayOpen && this.input.hit('menu')) this.openOverlay({ kind: 'menu' });
      else if (!inCinematic && !this.overlayOpen && this.input.hit('casebook')) this.director.openJournal();
      return;
    }
    if (this.overlayOpen) {
      this.rt?.update(dt, this.cam, 1);
      return;
    }
    if (this.tutorial && this.mode === 'world') {
      this.tutorial.t += dt;
      if (this.tutorial.t > 0.6 && (this.input.anyPressed || this.input.pointer.clicked)) {
        const then = this.tutorial.then;
        this.tutorial = null;
        audio.sfx('confirm');
        then();
      }
      this.rt?.update(dt, this.cam, 0);
      return;
    }
    if (this.titleCard && this.mode === 'world') {
      this.titleCard.t += dt;
      // A slow establishing pan across the Age's landscape, ending where play begins.
      const k = this.save.settings.reduceMotion ? 1 : Math.min(1, this.titleCard.t / this.titleCard.dur);
      this.cam = Math.round(this.panSpan() * (1 - k * k * (3 - 2 * k)));
      const skip = this.titleCard.t > 0.8 && (this.input.hit('confirm') || this.input.pointer.clicked);
      if (this.titleCard.t >= this.titleCard.dur || skip) {
        const then = this.titleCard.then;
        this.titleCard = null;
        this.cam = Math.max(0, Math.min((this.built?.worldW ?? W) - W, this.px - W * 0.42));
        then?.();
      }
      this.rt?.update(dt, this.cam, 0);
      return;
    }
    if (this.mode === 'title') this.updateTitle();
    else if (this.mode === 'map') this.updateMap(dt);
    else this.updateWorld(dt);
  }

  private updateTitle() {
    if (this.input.anyPressed || this.input.pointer.clicked) {
      audio.ensure();
      audio.sfx('confirm');
      audio.play(SCENES.archive.music, 999);
      this.started = true;
      this.iriswipe(() => {
        if (!this.director.enterArchive()) this.mode = 'map';
      });
    }
  }

  private updateMap(dt: number) {
    if (this.ceremony) {
      this.ceremony.t += dt;
      if (this.ceremony.t > 4.5 || (this.ceremony.t > 1 && (this.input.anyPressed || this.input.pointer.clicked))) this.ceremony = null;
      return;
    }
    const n = AGES.length + (VIVA ? 1 : 0);
    if (this.input.hit('left')) {
      this.sel = (this.sel + n - 1) % n;
      audio.sfx('select');
    }
    if (this.input.hit('right')) {
      this.sel = (this.sel + 1) % n;
      audio.sfx('select');
    }
    const focus = AGES[this.sel]?.focus ?? { lon: 30, lat: 30 };
    // ease globe toward the focus
    let dl = focus.lon - this.globeLon;
    dl = ((dl + 540) % 360) - 180;
    this.globeLon += dl * Math.min(1, dt * 2.5) + dt * (Math.abs(dl) < 1 ? 3 : 0);
    this.globeLat += (Math.max(-35, Math.min(45, focus.lat * 0.7)) - this.globeLat) * Math.min(1, dt * 2.5);

    const click = this.input.pointer.clicked ? this.hitAt(this.input.pointer.x, this.input.pointer.y) : null;
    this.hot = this.hitAt(this.input.pointer.x, this.input.pointer.y) || '';
    if (click?.startsWith('node:')) {
      const i = +click.slice(5);
      if (i === this.sel) this.tryEnter();
      else {
        this.sel = i;
        audio.sfx('select');
      }
    } else if (click === 'enter') this.tryEnter();
    else if (click === 'archive') this.openOverlay({ kind: 'archive' });
    else if (click === 'menu') this.openOverlay({ kind: 'menu' });
    if (this.input.hit('confirm')) this.tryEnter();
    if (this.input.hit('review')) this.openOverlay({ kind: 'review', mode: 'archive' });
    if (this.input.hit('codex')) this.openOverlay({ kind: 'codex' });
    if (this.input.hit('casebook')) this.openOverlay({ kind: 'casebook' });
    if (this.input.hit('ask')) this.openOverlay({ kind: 'ask', context: this.askContext() });
    if (this.input.hit('menu') || this.input.hit('cancel')) this.openOverlay({ kind: 'menu' });
  }

  private tryEnter() {
    if (this.sel === AGES.length) {
      const weak = AGES.filter((a) => {
        const g = a.stations.find((s) => s.kind === 'debate');
        return !g || (this.save.gateScores[g.id] ?? -1) < GATE_PASS;
      });
      if (AGES.length && this.save.ageDone[AGES[AGES.length - 1].id] && weak.length) {
        audio.sfx('cancel');
        this.toast(`The committee wants a C or better at every Gate: Age ${weak.map((a) => roman(a.num)).join(', ')}`, '#f0a8b8');
        return;
      }
      if (AGES.length && this.save.ageDone[AGES[AGES.length - 1].id]) {
        audio.sfx('portal');
        // The night before: a story scene, then the committee; a pass leads to the finale.
        const sit = () => {
          this.afterOverlay = () => {
            if (this.save.viva?.passed) window.setTimeout(() => openStory(this, 'finale'), 300);
          };
          this.openOverlay({ kind: 'viva' });
        };
        openStory(this, 'viva-before', () => sit()); // calls back whether or not a scene played
      } else {
        audio.sfx('cancel');
        this.toast('The Viva opens after the twelfth Age', '#c8c0e0');
      }
      return;
    }
    const age = AGES[this.sel];
    if (!age) return;
    if (age.num > this.save.unlocked) {
      audio.sfx('cancel');
      this.toast(`Complete Age ${roman(age.num - 1)} first`, '#c8c0e0');
      return;
    }
    audio.sfx('portal');
    this.enterAge(age);
  }

  private hitAt(x: number, y: number): string | null {
    for (let i = this.hits.length - 1; i >= 0; i--) {
      const h = this.hits[i];
      if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) return h.id;
    }
    return null;
  }

  askContext(): string {
    if (this.mode !== 'world' || !this.age) return 'The player is on the globe, choosing an Age.';
    const a = this.age;
    const i = this.nearest();
    const st = i >= 0 ? a.stations[i] : null;
    const here = st ? (st.kind === 'npc' ? `speaking with ${st.name} (${st.role})` : st.kind === 'source' ? `examining the source "${st.source.title}" (${st.source.creator}, ${st.source.date})` : st.kind === 'challenge' ? `at the challenge "${st.challenge.title}"` : st.kind === 'seminar' ? `in the seminar "${st.title}" (${st.region}): ${st.question}` : `at the Historian's Gate: ${st.question}`) : 'walking through the scene';
    return `Age ${a.num}: ${a.title} (${a.span}) — ${a.subtitle}. The player is ${here}.`;
  }

  private nearest(): number {
    if (!this.age) return -1;
    let best = -1;
    let bd = 18;
    this.age.stations.forEach((_, i) => {
      const d = Math.abs(this.stationX(i) - this.px);
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  }

  private updateWorld(dt: number) {
    const rt = this.rt!;
    const built = this.built!;
    if (this.dlg) {
      this.updateDialogue(dt);
      rt.update(dt, this.cam, 1);
      return;
    }
    if (this.input.hit('menu')) {
      this.openOverlay({ kind: 'menu' });
      return;
    }
    if (this.input.hit('codex')) {
      this.openOverlay({ kind: 'codex' });
      return;
    }
    if (this.input.hit('review')) {
      this.openOverlay({ kind: 'review', mode: 'archive' });
      return;
    }
    if (this.input.hit('casebook')) {
      this.openOverlay({ kind: 'casebook' });
      return;
    }
    if (this.input.hit('ask')) {
      this.openOverlay({ kind: 'ask', context: this.askContext() });
      return;
    }
    let vx = 0;
    if (this.input.held('left')) vx -= 1;
    if (this.input.held('right')) vx += 1;
    if (vx !== 0) this.targetX = null;
    // pointer: HUD buttons or click-to-walk
    const ptrHit = this.input.pointer.clicked ? this.hitAt(this.input.pointer.x, this.input.pointer.y) : null;
    this.hot = this.hitAt(this.input.pointer.x, this.input.pointer.y) || '';
    if (ptrHit === 'menu') {
      this.openOverlay({ kind: 'menu' });
      return;
    }
    if (ptrHit === 'globe') {
      this.leaveToMap();
      return;
    }
    if (this.input.pointer.clicked && !ptrHit && this.input.pointer.y > 40) {
      const wx = this.input.pointer.x + this.cam;
      this.targetX = Math.max(20, Math.min(built.worldW - 20, wx));
      // clicking on a station walks there and interacts
      this.pendingInteract = null;
      this.age!.stations.forEach((_, i) => {
        if (Math.abs(this.stationX(i) - wx) < 14) {
          this.pendingInteract = i;
          this.targetX = this.stationX(i) - 12 * Math.sign(this.stationX(i) - this.px || 1);
        }
      });
    }
    if (this.targetX !== null) {
      const d = this.targetX - this.px;
      if (Math.abs(d) < 2) {
        this.targetX = null;
        if (this.pendingInteract !== null) {
          const i = this.pendingInteract;
          this.pendingInteract = null;
          this.facing = this.stationX(i) > this.px ? 1 : -1;
          this.interact(i);
          return;
        }
      } else vx = Math.sign(d);
    }
    const speed = 72;
    if (vx !== 0) {
      this.facing = vx > 0 ? 1 : -1;
      const nx = Math.max(16, Math.min(built.worldW - 16, this.px + vx * speed * dt));
      this.walkDist += Math.abs(nx - this.px);
      this.px = nx;
    }
    const camTarget = Math.max(0, Math.min(built.worldW - W, this.px - W * 0.42));
    this.cam += (camTarget - this.cam) * Math.min(1, dt * 5);
    // owl follows over the shoulder
    const ox = this.px - this.facing * 14;
    const oy = 124 + Math.sin(this.t * 3) * 2;
    this.owl.x += (ox - this.owl.x) * Math.min(1, dt * 3);
    this.owl.y += (oy - this.owl.y) * Math.min(1, dt * 3);
    if (this.input.hit('confirm')) {
      const i = this.nearest();
      const k = this.nearestCurio();
      if (k >= 0 && (i < 0 || Math.abs(this.curioX(k) - this.px) < Math.abs(this.stationX(i) - this.px))) this.findCurio(k);
      else if (i >= 0) this.interact(i);
    }
    rt.update(dt, this.cam, 0);
  }

  private updateDialogue(dt: number) {
    const d = this.dlg!;
    if (this.standX !== null) {
      const dx = this.standX - this.px;
      if (Math.abs(dx) < 0.5) this.standX = null;
      else {
        const step = Math.sign(dx) * Math.min(Math.abs(dx), 60 * dt);
        this.px += step;
        this.walkDist += Math.abs(step);
      }
    }
    const page = d.pages[d.i][d.page];
    const total = cellCount(page.replace(/\n/g, ''));
    const speed = this.save.settings.textSpeed;
    if (d.chars < total) {
      const before = Math.floor(d.chars);
      d.chars = Math.min(total, d.chars + dt * speed);
      if (Math.floor(d.chars) !== before && Math.floor(d.chars) % 3 === 0) audio.sfx('blip');
    }
    const adv = this.input.hit('confirm') || this.input.pointer.clicked;
    if (this.input.hit('cancel')) {
      // skip to end of the current page
      d.chars = total;
    }
    if (adv) {
      if (d.chars < total) d.chars = total;
      else if (d.page + 1 < d.pages[d.i].length) {
        d.page++;
        d.chars = 0;
        audio.sfx('page');
      } else if (d.i + 1 < d.lines.length) {
        d.i++;
        d.page = 0;
        d.chars = 0;
        audio.sfx('page');
        this.onSpeak(`${d.lines[d.i].who}: ${d.lines[d.i].text}`);
      } else {
        const cb = d.onDone;
        this.dlg = null;
        cb?.();
      }
    }
  }

  /* ------------------------------- draw -------------------------------- */

  draw() {
    const ctx = this.ctx;
    this.hits = [];
    ctx.imageSmoothingEnabled = false;
    if (this.mode === 'town') {
      this.director.render();
      ctx.fillStyle = '#05040e';
      ctx.fillRect(0, 0, W, H);
    } else if (this.mode === 'title') this.drawTitle();
    else if (this.mode === 'map') this.drawMap();
    else this.drawWorld();
    this.drawToasts();
    if (this.iris) this.drawIris();
  }

  private starfield(ctx: CanvasRenderingContext2D) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#05040e');
    g.addColorStop(0.6, '#0e0c26');
    g.addColorStop(1, '#1c1840');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    for (const s of this.stars) {
      const a = s.b * (0.6 + 0.4 * Math.sin(this.t * (1 + s.b) + s.ph));
      ctx.fillStyle = `rgba(255,250,235,${a.toFixed(2)})`;
      ctx.fillRect(Math.round(s.x), Math.round(s.y), 1, 1);
    }
  }

  private drawTitle() {
    const ctx = this.ctx;
    this.starfield(ctx);
    drawGlobe(ctx, 160, 196, 98, this.t * 6 - 20, 18, this.t);
    const bob = Math.round(Math.sin(this.t * 1.2) * 1.5);
    drawTitle(ctx, 'CHRONICLE', 160, 30 + bob, 4, ['#fff6d0', '#ffe08a', '#f8b850', '#e0803a'], '#3a1a2a', '#0e0814');
    drawText(ctx, 'A HISTORY OF THE WORLD IN TWELVE AGES', 160, 66, '#c8c0e8', { shadow: '#0a0814', align: 'center' });
    if (Math.floor(this.t * 1.6) % 2 === 0 || !this.started) {
      const msg = this.save.unlocked > 1 || Object.keys(this.save.introSeen).length ? 'PRESS ANY KEY TO CONTINUE' : 'PRESS ANY KEY TO BEGIN';
      if (Math.floor(this.t * 1.6) % 2 === 0) drawText(ctx, msg, 160, 82, '#fff4c8', { shadow: '#0a0814', align: 'center' });
    }
    // a dark band so the controls stay legible over the globe
    ctx.fillStyle = 'rgba(8,6,20,0.78)';
    ctx.fillRect(0, 163, 320, 13);
    drawText(ctx, 'Arrows move · Z / Enter act · Esc menu · M sound', 160, 165, '#c8c0e8', { shadow: '#0a0814', align: 'center' });
  }

  private drawMap() {
    const ctx = this.ctx;
    this.starfield(ctx);
    const age = AGES[this.sel];
    const isViva = this.sel === AGES.length;
    this.announce(
      isViva
        ? 'The Viva, the doctoral examination.'
        : age
          ? `Age ${roman(age.num)}, ${age.title}, ${age.span}. ${this.sel < this.save.unlocked ? 'Press Enter to travel.' : 'Locked.'}`
          : '',
    );
    const modern = age ? age.num >= 10 : true;
    const trail = AGES.filter((a) => this.save.ageDone[a.id]).map((a) => a.focus);
    drawGlobe(ctx, 88, 86, 58, this.globeLon, this.globeLat, this.t, age ? { lon: age.focus.lon, lat: age.focus.lat, color: SCENES[age.scene].ui } : null, modern, trail);
    // header
    drawText(ctx, rankOf(this.save).toUpperCase(), 6, 3, '#ffe08a', { shadow: '#0a0814' });
    const ins = `INSIGHT ${this.save.insight}`;
    drawText(ctx, ins, W - 6, 3, '#c8c0e8', { shadow: '#0a0814', align: 'right' });
    // info panel
    const px = 158;
    const py = 18;
    const pw = 156;
    const ph = 116;
    const accent = age ? SCENES[age.scene].ui : '#e8c060';
    frame(ctx, px, py, pw, ph, accent);
    if (age) {
      const locked = age.num > this.save.unlocked;
      const done = !!this.save.ageDone[age.id];
      drawText(ctx, `AGE ${roman(age.num)}`, px + 8, py + 5, accent, { shadow: '#0a0814' });
      if (done) {
        const stars = this.ageStars(age);
        for (let k = 0; k < 3; k++) this.star(ctx, px + pw - 30 + k * 8, py + 8, k < stars);
        const gate = age.stations.find((s) => s.kind === 'debate');
        const sc = gate ? this.save.gateScores[gate.id] : undefined;
        drawText(ctx, `GATE ${gradeOf(sc)}`, px + pw - 40, py + 5, sc !== undefined && sc >= GATE_PASS ? '#a8f0b8' : '#f0a8b8', { shadow: '#0a0814', align: 'right' });
      }
      let y = py + 17;
      for (const l of wrap(age.title, pw - 16)) {
        drawText(ctx, l, px + 8, y, '#fff8e8', { shadow: '#0a0814' });
        y += LINE_H;
      }
      drawText(ctx, ellipsize(age.span, pw - 16), px + 8, y, '#a8a0c8', { shadow: '#0a0814' });
      y += LINE_H + 3;
      for (const l of wrap(age.subtitle, pw - 16).slice(0, 2)) {
        drawText(ctx, l, px + 8, y, '#d8d0f0', { shadow: '#0a0814' });
        y += LINE_H;
      }
      y += 3;
      drawText(ctx, `SKILL · ${SKILLS[age.skill].name.toUpperCase()}`, px + 8, y, '#ffe08a', { shadow: '#0a0814' });
      y += LINE_H;
      if (y + LINE_H <= py + ph - 29) drawText(ctx, ellipsize(age.focus.label, pw - 16), px + 8, y, '#8a84b0', { shadow: '#0a0814' });
      const stationsDone = age.stations.filter((s) => this.save.stationsDone[s.id]).length;
      // stations pips
      for (let i = 0; i < age.stations.length; i++) {
        ctx.fillStyle = this.save.stationsDone[age.stations[i].id] ? '#ffe08a' : '#3a3460';
        ctx.fillRect(px + 8 + i * 7, py + ph - 26, 5, 5);
      }
      drawText(ctx, `${stationsDone}/${age.stations.length}`, px + 12 + age.stations.length * 7, py + ph - 29, '#8a84b0');
      button(ctx, this.hits, 'enter', locked ? 'LOCKED' : done ? 'REVISIT' : stationsDone ? 'CONTINUE' : 'ENTER', px + 8, py + ph - 19, { w: pw - 16, hot: this.hot === 'enter', accent, dim: locked });
    } else if (isViva) {
      const open = AGES.length > 0 && !!this.save.ageDone[AGES[AGES.length - 1].id];
      drawText(ctx, 'THE VIVA', px + 8, py + 5, '#ffe08a', { shadow: '#0a0814' });
      let y = py + 19;
      for (const l of wrap('A doctoral examination before a committee of three, drawing on all twelve Ages — and a dissertation argument of your own.', pw - 16)) {
        drawText(ctx, l, px + 8, y, '#d8d0f0', { shadow: '#0a0814' });
        y += LINE_H;
      }
      if (this.save.viva?.passed) drawText(ctx, `PASSED · ${this.save.viva.score}%`, px + 8, y + 4, '#ffe08a', { shadow: '#0a0814' });
      button(ctx, this.hits, 'enter', open ? 'BEGIN THE VIVA' : 'SEALED', px + 8, py + ph - 19, { w: pw - 16, hot: this.hot === 'enter', dim: !open });
    }
    // timeline ribbon
    const n = AGES.length + (VIVA ? 1 : 0);
    const x0 = 16;
    const x1 = W - 16;
    const ry = 156;
    ctx.fillStyle = '#3a3460';
    ctx.fillRect(x0, ry, x1 - x0, 1);
    for (let i = 0; i < n; i++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / Math.max(1, n - 1));
      const a = AGES[i];
      const done = a ? !!this.save.ageDone[a.id] : !!this.save.viva?.passed;
      const open = a ? a.num <= this.save.unlocked : AGES.length > 0 && !!this.save.ageDone[AGES[AGES.length - 1].id];
      const col = done ? '#ffe08a' : open ? (a ? SCENES[a.scene].ui : '#ffe08a') : '#4a4470';
      const s = i === this.sel ? 3 : 2;
      ctx.fillStyle = '#0a0814';
      ctx.fillRect(x - s - 1, ry - s - 1, s * 2 + 3, s * 2 + 3);
      ctx.fillStyle = col;
      ctx.fillRect(x - s, ry - s, s * 2 + 1, s * 2 + 1);
      if (i === this.sel) {
        const b = Math.round(Math.sin(this.t * 6));
        ctx.fillStyle = '#fff4c8';
        ctx.fillRect(x - 6 - b, ry - 6, 2, 13);
        ctx.fillRect(x + 5 + b, ry - 6, 2, 13);
      }
      drawText(ctx, a ? roman(a.num) : 'V', x, ry + 5, i === this.sel ? '#fff4c8' : '#6a6490', { align: 'center' });
      this.hits.push({ x: x - 9, y: ry - 9, w: 18, h: 26, id: `node:${i}` });
    }
    // bottom actions
    const due = this.dueCount();
    let bx = 6;
    bx += button(ctx, this.hits, 'archive', due ? `ARCHIVE (${due} DUE)` : 'ARCHIVE', bx, 136, { hot: this.hot === 'archive', accent: due ? '#ff9a6a' : undefined }) + 4;
    button(ctx, this.hits, 'menu', 'MENU', bx, 136, { hot: this.hot === 'menu' });
    if (due && Math.floor(this.t * 2) % 2 === 0) {
      ctx.fillStyle = '#ff9a6a';
      ctx.fillRect(4, 138, 2, 2);
    }
    if (this.ceremony) this.drawCeremony();
  }

  private star(ctx: CanvasRenderingContext2D, x: number, y: number, on: boolean) {
    const c = on ? '#ffe08a' : '#3a3460';
    ctx.fillStyle = '#0a0814';
    ctx.fillRect(x - 1, y - 3, 3, 7);
    ctx.fillRect(x - 3, y - 1, 7, 3);
    ctx.fillStyle = c;
    ctx.fillRect(x, y - 2, 1, 5);
    ctx.fillRect(x - 2, y, 5, 1);
    ctx.fillRect(x - 1, y - 1, 3, 3);
  }

  /** Light a character sprite for the current scene; `mirrored` if it will be drawn flipped. */
  private lit(c: HTMLCanvasElement, mirrored = false): HTMLCanvasElement {
    const L = this.light;
    if (!L) return c;
    return lightSprite(c, L, mirrored ? (-L.side as -1 | 1) : L.side);
  }

  private sprite(key: string, make: () => HTMLCanvasElement) {
    let s = this.sprites.get(key);
    if (!s) {
      s = make();
      this.sprites.set(key, s);
    }
    return s;
  }

  private drawWorld() {
    const ctx = this.ctx;
    const rt = this.rt!;
    const age = this.age!;
    const def = this.built!.def;
    const cam = Math.round(this.cam);
    rt.drawBack(ctx, cam);
    const stone = mix(hex('#8a7e8e'), hex(def.haze), 0.25);
    const accent = def.ui;
    const allDone = age.stations.every((s) => s.kind === 'debate' || this.save.stationsDone[s.id]);
    const near = this.dlg ? -1 : this.nearest();
    // stations
    age.stations.forEach((st, i) => {
      const x = this.stationX(i) - cam;
      if (x < -50 || x > W + 50) return;
      const done = !!this.save.stationsDone[st.id];
      // shadow
      ctx.fillStyle = 'rgba(10,6,20,0.3)';
      ctx.fillRect(x - 7, FEET - 1, 14, 2);
      ctx.fillRect(x - 5, FEET, 10, 1);
      if (st.kind === 'npc') {
        const blink = Math.sin(this.t * 0.7 + i * 2.1) > 0.985;
        const dist = this.px - this.stationX(i);
        const gaze = Math.abs(dist) < 70 ? Math.sign(dist) : 0;
        const speaking = this.dlg?.lines[this.dlg.i]?.speaker === st.id && Math.floor(this.t * 3) % 2 === 0;
        const f = speaking ? 3 : blink ? 2 : Math.floor(this.t * 1.4 + i) % 2;
        const spr = this.sprite(`${st.id}:${f}:${gaze}`, () => this.lit(paintNpc(st.look, f, gaze).toCanvas()));
        // Echoes not yet heard stay faint, then solidify as you approach.
        const solid = done ? 1 : Math.max(0.35, Math.min(1, 1 - (Math.abs(dist) - 30) / 110));
        if (solid < 1) {
          ctx.globalAlpha = solid;
          ctx.drawImage(spr, x - 10 + (Math.sin(this.t * 7 + i) > 0.94 ? 1 : 0), FEET - spr.height + 1);
          ctx.globalAlpha = 1;
          ctx.fillStyle = `rgba(220,235,255,${(0.6 * (1 - solid)).toFixed(2)})`;
          for (let k = 0; k < 3; k++) {
            const sy = FEET - ((this.t * 14 + k * 9 + i * 5) % 30);
            ctx.fillRect(x - 6 + ((k * 7 + i * 3) % 13), Math.round(sy), 1, 1);
          }
        } else ctx.drawImage(spr, x - 10, FEET - spr.height + 1);
        // A passing remark when you come near an echo you have not spoken to.
        if (!done && !this.dlg && !this.titleCard && !this.overlayOpen && Math.abs(dist) < 60 && Math.abs(dist) > 20 && !this.barks.has(st.id)) {
          this.barks.set(st.id, this.t);
          this.barkShown = { id: st.id, t: this.t };
        }
        if (this.barkShown?.id === st.id && this.t - this.barkShown.t < 3.4 && !this.dlg) {
          const line = st.lines.find((l) => !l.who)?.text || st.lines[0].text;
          const short = ellipsize(line, 120);
          const bw = measure(short) + 10;
          const bx = Math.round(Math.max(4, Math.min(W - bw - 4, x - bw / 2)));
          const by = FEET - 46;
          const fade = Math.min(1, (3.4 - (this.t - this.barkShown.t)) * 2);
          ctx.globalAlpha = fade;
          ctx.fillStyle = '#0a0814';
          ctx.fillRect(bx - 1, by - 1, bw + 2, 14);
          ctx.fillStyle = '#f4f0ff';
          ctx.fillRect(bx, by, bw, 12);
          ctx.fillRect(x - 1, by + 12, 3, 2);
          ctx.fillRect(x, by + 14, 1, 1);
          drawText(ctx, short, bx + 5, by + 1, '#1a1426');
          ctx.globalAlpha = 1;
        }
      } else if (st.kind === 'source' || st.kind === 'challenge' || st.kind === 'seminar') {
        const pl = this.sprite(`plinth`, () => paintPlinth(stone).toCanvas());
        ctx.drawImage(pl, x - 9, FEET - 13);
        const glowA = done ? 0.18 : 0.35 + 0.15 * Math.sin(this.t * 3 + i);
        const g = ctx.createRadialGradient(x, FEET - 22, 1, x, FEET - 22, 16);
        g.addColorStop(0, css(hex(accent), glowA));
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = g;
        ctx.fillRect(x - 16, FEET - 38, 32, 32);
        ctx.globalCompositeOperation = 'source-over';
        const rel = this.sprite(`relic:${st.kind}`, () => paintRelic(st.kind as 'source' | 'challenge' | 'seminar').toCanvas());
        const bob = this.save.settings.reduceMotion ? 0 : Math.round(Math.sin(this.t * 2 + i) * 1.5);
        ctx.drawImage(rel, x - 7, FEET - 30 + bob);
      } else if (st.kind === 'debate') {
        const open = allDone;
        const gate = this.sprite(`gate:${open}:${def.id}`, () => paintGate(stone, open, mix(hex(accent), hex('#ffffff'), 0.2)).toCanvas());
        if (open) {
          const g = ctx.createRadialGradient(x, FEET - 24, 2, x, FEET - 24, 40);
          g.addColorStop(0, css(hex(accent), 0.35 + 0.1 * Math.sin(this.t * 2)));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = g;
          ctx.fillRect(x - 40, FEET - 64, 80, 80);
          ctx.globalCompositeOperation = 'source-over';
        }
        ctx.drawImage(gate, x - 20, FEET - 56 + 2);
        if (open) {
          // a living portal: drifting bands of light inside the arch
          for (let yy = 0; yy < 41; yy++) {
            const gy = FEET - 52 + 11 + yy;
            const wave = Math.sin(yy * 0.45 - this.t * 3.2) * 0.5 + 0.5;
            const half = yy < 9 ? Math.floor(Math.sqrt(Math.max(0, 81 - (9 - yy) * (9 - yy)))) : 9;
            ctx.fillStyle = `rgba(255,255,255,${(0.05 + 0.18 * wave * wave).toFixed(3)})`;
            ctx.fillRect(x - half, gy, half * 2, 1);
          }
          for (let k = 0; k < 6; k++) {
            const py = FEET - 6 - ((this.t * 18 + k * 7) % 40);
            ctx.fillStyle = 'rgba(255,250,230,0.8)';
            ctx.fillRect(Math.round(x - 7 + ((k * 5) % 14)), Math.round(py), 1, 1);
          }
        }
      }
      if (done && st.kind !== 'debate') {
        // a small gold seal
        const sx = x + 8;
        const sy = FEET - (st.kind === 'npc' ? 32 : 34);
        ctx.fillStyle = '#0a0814';
        ctx.fillRect(sx - 1, sy - 1, 5, 5);
        ctx.fillStyle = '#ffe08a';
        ctx.fillRect(sx, sy, 3, 3);
      }
    });
    // curiosities: faint glints that brighten as you approach
    (age.curiosities || []).forEach((q, k) => {
      if (this.save.curios[q.id]) return;
      const x = Math.round(this.curioX(k) - cam);
      if (x < -10 || x > W + 10) return;
      const d = Math.abs(this.curioX(k) - this.px);
      const near = Math.max(0, 1 - d / 90);
      const tw = 0.5 + 0.5 * Math.sin(this.t * 4 + k * 2);
      const a = 0.25 + 0.75 * near * tw;
      const y = FEET - 3;
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(x, y, 0, x, y, 7 + near * 5);
      g.addColorStop(0, `rgba(200,240,255,${(0.5 * a).toFixed(2)})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - 12, y - 12, 24, 24);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = `rgba(235,250,255,${a.toFixed(2)})`;
      const s = tw > 0.7 ? 2 : 1;
      ctx.fillRect(x, y - s, 1, s * 2 + 1);
      ctx.fillRect(x - s, y, s * 2 + 1, 1);
    });
    // player
    const stepping = this.standX !== null && !!this.dlg;
    const moving = this.input.held('left') || this.input.held('right') || this.targetX !== null || stepping;
    const frameIdx = moving && (!this.dlg || stepping) ? Math.floor(this.walkDist / 7) % 4 : 0;
    const flutter = Math.floor(this.t * 8) % 8;
    const lightKey = `${this.light?.key}:${this.facing < 0 ? 'l' : 'r'}`;
    const pl = this.sprite(`pl:${lightKey}:${frameIdx}:${flutter}:${moving}`, () =>
      this.lit(paintApprentice(frameIdx, flutter * 0.8, moving).toCanvas(), this.facing < 0),
    );
    ctx.fillStyle = 'rgba(10,6,20,0.32)';
    ctx.fillRect(Math.round(this.px - cam) - 6, FEET - 1, 12, 2);
    if (this.facing < 0) {
      ctx.save();
      ctx.translate(Math.round(this.px - cam) + 11, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(pl, 0, FEET - pl.height + 2);
      ctx.restore();
    } else ctx.drawImage(pl, Math.round(this.px - cam) - 11, FEET - pl.height + 2);
    // owl
    const of = moving ? Math.floor(this.t * 8) % 2 : 0;
    const owl = this.sprite(`owl:${this.light?.key}:${of}`, () => this.lit(paintOwl(of).toCanvas()));
    ctx.drawImage(owl, Math.round(this.owl.x - cam) - 7, Math.round(this.owl.y) - 7);
    rt.drawFront(ctx, cam);
    // prompt
    if (near >= 0 && !this.overlayOpen) {
      const st = age.stations[near];
      const x = this.stationX(near) - cam;
      const verb = st.kind === 'npc' ? 'Talk' : st.kind === 'source' ? 'Examine' : st.kind === 'challenge' ? 'Solve' : st.kind === 'seminar' ? 'Join the seminar' : allDone ? 'Enter the Gate' : 'Sealed';
      const name =
        st.kind === 'npc' ? st.name : st.kind === 'source' ? st.source.title : st.kind === 'challenge' ? st.challenge.title : st.title;
      const label = `${verb} · ${name}`;
      this.announce(`${label}. Press Z.`);
      const w = Math.min(220, measure(label) + 22);
      const bx = Math.round(Math.max(4, Math.min(W - w - 4, x - w / 2)));
      const by = st.kind === 'debate' ? 88 : 112;
      frame(ctx, bx, by, w, 15, accent);
      keycap(ctx, 'Z', bx + 4, by + 3);
      const shown = ellipsize(label, w - 20);
      drawText(ctx, shown, bx + 16, by + 2, '#fff4c8', { shadow: '#0a0814' });
    }
    const kq = this.dlg || this.overlayOpen ? -1 : this.nearestCurio();
    if (kq >= 0 && (near < 0 || Math.abs(this.curioX(kq) - this.px) < Math.abs(this.stationX(near) - this.px))) {
      const x = this.curioX(kq) - cam;
      const label = 'Investigate · something glints';
      const w = measure(label) + 22;
      const bx = Math.round(Math.max(4, Math.min(W - w - 4, x - w / 2)));
      frame(ctx, bx, 120, w, 15, '#c8f0ff');
      keycap(ctx, 'Z', bx + 4, 123);
      drawText(ctx, label, bx + 16, 122, '#e8faff', { shadow: '#0a0814' });
    }
    // HUD
    const pips = age.stations.length;
    const pw = pips * 7 + 6;
    const hudTitle = ellipsize(`${roman(age.num)} · ${age.title}`, W - pw - 60 - 30);
    frame(ctx, 4, 4, measure(hudTitle) + 14, 15, accent, 0.75);
    drawText(ctx, hudTitle, 11, 6, '#fff4c8', { shadow: '#0a0814' });
    // progress pips + globe/menu buttons
    frame(ctx, W - pw - 60, 4, pw, 15, accent, 0.75);
    age.stations.forEach((s, i) => {
      ctx.fillStyle = this.save.stationsDone[s.id] ? '#ffe08a' : s.kind === 'debate' ? (allDone ? accent : '#3a3460') : '#3a3460';
      ctx.fillRect(W - pw - 60 + 4 + i * 7, 9, 5, 5);
    });
    button(ctx, this.hits, 'globe', 'MAP', W - 56, 4, { w: 26, hot: this.hot === 'globe', accent });
    button(ctx, this.hits, 'menu', 'ESC', W - 28, 4, { w: 24, hot: this.hot === 'menu', accent });
    if (this.dlg) this.drawDialogue();
    if (this.titleCard) this.drawTitleCard();
    if (this.tutorial) this.drawTutorial();
  }

  /** One card, once: how to play. */
  private drawTutorial() {
    const ctx = this.ctx;
    const a = Math.min(1, this.tutorial!.t / 0.4);
    ctx.fillStyle = `rgba(5,4,14,${(0.55 * a).toFixed(2)})`;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = a;
    const x = 40;
    const y = 30;
    const tip = wrap('Speak with every echo, examine every relic, then pass the Historian\'s Gate. Watch the ground for glints.', W - 104);
    frame(ctx, x, y, W - 80, 88 + tip.length * LINE_H + 14, '#ffe08a');
    drawText(ctx, 'HOW TO PLAY', W / 2, y + 6, '#ffe08a', { shadow: '#0a0814', align: 'center' });
    const rows: [string, string, string, string][] = [
      ['<  >', 'Walk or tap', 'Z', 'Talk · examine'],
      ['B', 'Casebook', 'Q', 'Ask Minerva'],
      ['ESC', 'Menu · Archive', 'M', 'Sound'],
    ];
    rows.forEach(([k1, t1, k2, t2], i) => {
      const ry = y + 24 + i * 16;
      keycap(ctx, k1, x + 10, ry + 1);
      drawText(ctx, t1, x + 34, ry, '#f4f0ff', { shadow: '#0a0814' });
      keycap(ctx, k2, x + 134, ry + 1);
      drawText(ctx, t2, x + 150, ry, '#f4f0ff', { shadow: '#0a0814' });
    });
    for (const [i, l] of tip.entries()) drawText(ctx, l, W / 2, y + 76 + i * LINE_H, '#c8c0e8', { shadow: '#0a0814', align: 'center' });
    if (Math.floor(this.t * 2) % 2 === 0) drawText(ctx, 'PRESS ANY KEY', W / 2, y + 80 + tip.length * LINE_H, '#fff4c8', { shadow: '#0a0814', align: 'center' });
    ctx.globalAlpha = 1;
  }

  /** A new academic rank, conferred. */
  private drawCeremony() {
    const ctx = this.ctx;
    const c = this.ceremony!;
    const a = Math.min(1, c.t / 0.6) * Math.min(1, Math.max(0, (4.5 - c.t) / 0.6));
    ctx.fillStyle = `rgba(5,4,14,${(0.72 * a).toFixed(2)})`;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = a;
    for (let k = 0; k < 40; k++) {
      const ang = (k / 40) * Math.PI * 2 + c.t * 0.4;
      const rr = 40 + ((c.t * 30 + k * 13) % 70);
      ctx.fillStyle = k % 3 ? '#ffe08a' : '#fff4c8';
      ctx.fillRect(Math.round(W / 2 + Math.cos(ang) * rr), Math.round(84 + Math.sin(ang) * rr * 0.55), 1, 1);
    }
    drawText(ctx, 'THE ARCHIVE CONFERS A NEW RANK', W / 2, 60, '#c8c0e8', { shadow: '#0a0814', align: 'center' });
    const words = c.rank.toUpperCase();
    if (measure(words) * 2 <= W - 16) drawTitle(ctx, words, W / 2, 76, 2, ['#fff8e8', '#ffe08a', '#f0b050'], '#1a0e18', '#0a0814');
    else drawText(ctx, words, W / 2, 80, '#ffe08a', { shadow: '#0a0814', align: 'center' });
    drawText(ctx, 'Your Toolkit and the Codex record what you have earned.', W / 2, 104, '#a8a0c8', { shadow: '#0a0814', align: 'center' });
    ctx.globalAlpha = 1;
  }

  /** How far the title card's establishing pan travels. */
  private panSpan() {
    if (!this.built || !this.titleCard) return 0;
    return Math.max(0, Math.min(this.built.worldW - W, this.titleCard.dur > 3 ? 300 : 160));
  }

  /** A cinematic title card when an Age begins. */
  private drawTitleCard() {
    const ctx = this.ctx;
    const tc = this.titleCard!;
    const a = tc.t < 0.6 ? tc.t / 0.6 : tc.t > tc.dur - 0.7 ? Math.max(0, (tc.dur - tc.t) / 0.7) : 1;
    const ease = a * a * (3 - 2 * a);
    const accent = SCENES[tc.age.scene].ui;
    // letterbox bars slide in
    const bar = Math.round(26 * ease);
    ctx.fillStyle = '#05040e';
    ctx.fillRect(0, 0, W, bar);
    ctx.fillRect(0, H - bar, W, bar);
    // a soft band behind the text
    const g = ctx.createLinearGradient(0, 52, 0, 128);
    g.addColorStop(0, 'rgba(5,4,14,0)');
    g.addColorStop(0.5, `rgba(5,4,14,${(0.62 * ease).toFixed(2)})`);
    g.addColorStop(1, 'rgba(5,4,14,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 52, W, 76);
    ctx.globalAlpha = ease;
    const rise = Math.round((1 - ease) * 6);
    drawText(ctx, `AGE ${roman(tc.age.num)}`, W / 2, 62 + rise, accent, { shadow: '#0a0814', align: 'center' });
    const words = tc.age.title.toUpperCase();
    const scale = measure(words) * 2 <= W - 20 ? 2 : 1;
    if (scale === 2) drawTitle(ctx, words, W / 2, 76 + rise, 2, ['#fff8e8', '#ffe8b0', '#f0c070'], '#1a0e18', '#0a0814');
    else drawText(ctx, words, W / 2, 80 + rise, '#fff8e8', { shadow: '#0a0814', align: 'center' });
    ctx.fillStyle = accent;
    const lw = Math.round(60 * ease);
    ctx.fillRect(W / 2 - lw, 96 + rise, lw * 2, 1);
    drawText(ctx, tc.age.span, W / 2, 100 + rise, '#d8d0f0', { shadow: '#0a0814', align: 'center' });
    drawText(ctx, ellipsize(tc.age.subtitle, W - 30), W / 2, 112 + rise, '#a8a0c8', { shadow: '#0a0814', align: 'center' });
    ctx.globalAlpha = 1;
  }

  private drawDialogue() {
    const ctx = this.ctx;
    const d = this.dlg!;
    const line = d.lines[d.i];
    ctx.fillStyle = 'rgba(8,6,18,0.38)';
    ctx.fillRect(0, 0, W, H);
    const accent = this.built ? this.built.def.ui : '#e8c060';
    const bx = 6;
    const by = 118;
    const bw = W - 12;
    const bh = 57;
    // name tab
    const tag = line.imagined ? 'IMAGINED ECHO' : '';
    const nameW = Math.min(bw - 10, Math.max(measure(line.who) + 14, line.role ? measure(line.role) + 14 : 0) + (tag ? measure(tag) + 10 : 0));
    frame(ctx, bx + 4, by - 23, nameW, 26, accent);
    drawText(ctx, line.who, bx + 11, by - 21, '#ffe08a', { shadow: '#0a0814' });
    if (tag) {
      const tw = measure(tag) + 6;
      ctx.fillStyle = '#5a3a6a';
      ctx.fillRect(bx + 4 + nameW - tw - 5, by - 20, tw, 9);
      drawText(ctx, tag, bx + 4 + nameW - tw - 2, by - 22, '#f0c8ff');
    }
    if (line.role) drawText(ctx, wrap(line.role, nameW - 14)[0], bx + 11, by - 11, '#a8a0c8', { shadow: '#0a0814' });
    frame(ctx, bx, by, bw, bh, accent);
    // portrait
    frame(ctx, bx + 5, by + 6, 40, 40, accent, 1);
    const portrait = line.look === 'owl' || !line.look
      ? this.sprite('owlp', () => paintOwlPortrait().toCanvas())
      : this.sprite(`p:${JSON.stringify(line.look)}`, () => paintPortrait(line.look as Look).toCanvas());
    ctx.drawImage(portrait, bx + 9, by + 10);
    // text
    const page = d.pages[d.i][d.page];
    const rows = page.split('\n');
    let remaining = Math.floor(d.chars);
    rows.forEach((r, k) => {
      const n = cellCount(r);
      drawText(ctx, r, bx + 52, by + 5 + k * LINE_H + 1, '#f4f0ff', { shadow: '#0a0814', limit: Math.max(0, remaining) });
      remaining -= n;
    });
    const total = cellCount(page.replace(/\n/g, ''));
    if (d.chars >= total && Math.floor(this.t * 3) % 2 === 0) {
      const last = d.i === d.lines.length - 1 && d.page === d.pages[d.i].length - 1;
      ctx.fillStyle = '#ffe08a';
      if (last) ctx.fillRect(bx + bw - 12, by + bh - 9, 4, 4);
      else {
        ctx.fillRect(bx + bw - 13, by + bh - 10, 5, 1);
        ctx.fillRect(bx + bw - 12, by + bh - 9, 3, 1);
        ctx.fillRect(bx + bw - 11, by + bh - 8, 1, 1);
      }
    }
    // line counter
    drawText(ctx, `${d.i + 1}/${d.lines.length}`, bx + bw - 8, by + bh - 12, '#6a6490', { align: 'right' });
  }

  private drawToasts() {
    const ctx = this.ctx;
    let y0 = 24;
    this.toasts.forEach((tt) => {
      const a = tt.t < 0.25 ? tt.t / 0.25 : tt.t > 3.1 ? (3.6 - tt.t) / 0.5 : 1;
      const lines = wrapToast(tt.text, W - 36);
      const w = Math.min(W - 20, Math.max(...lines.map((l) => measure(l))) + 16);
      const h = 5 + lines.length * 10;
      const y = y0 - Math.round((1 - a) * 6);
      ctx.globalAlpha = Math.max(0, a);
      frame(ctx, (W - w) / 2, y, w, h, tt.color);
      lines.forEach((l, i) => drawText(ctx, l, W / 2, y + 2 + i * 10, tt.color, { shadow: '#0a0814', align: 'center' }));
      ctx.globalAlpha = 1;
      y0 += h + 3;
    });
  }

  private drawIris() {
    const ctx = this.ctx;
    const ir = this.iris!;
    const t = ir.dir === -1 ? ir.t : 1 - ir.t;
    const ease = t * t * (3 - 2 * t);
    const maxR = Math.hypot(W, H) * 0.6;
    const r = Math.max(0, maxR * (1 - ease));
    const cx = this.mode === 'world' ? Math.round(this.px - this.cam) : W / 2;
    const cy = this.mode === 'world' ? FEET - 12 : H / 2;
    ctx.fillStyle = '#05040e';
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    // pixelated circle via a polygon with many steps
    const steps = 48;
    for (let i = steps; i >= 0; i--) {
      const a = (i / steps) * Math.PI * 2;
      const x = Math.round(cx + Math.cos(a) * r);
      const y = Math.round(cy + Math.sin(a) * r);
      if (i === steps) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill('evenodd');
  }
}

export function roman(n: number): string {
  const map: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let s = '';
  for (const [v, r] of map)
    while (n >= v) {
      s += r;
      n -= v;
    }
  return s;
}

export function shadeHex(h: string, k: number) {
  return css(shade(hex(h), k));
}

/** Split a toast into at most two lines that fit `max` pixels (the second is shortened if it must be). */
function wrapToast(text: string, max: number): string[] {
  if (measure(text) <= max) return [text];
  const words = text.split(' ');
  let first = '';
  let i = 0;
  while (i < words.length && measure(first ? `${first} ${words[i]}` : words[i]) <= max) first = first ? `${first} ${words[i++]}` : words[i++];
  if (!first) return [text];
  let rest = words.slice(i).join(' ');
  if (measure(rest) > max) {
    while (rest.length > 4 && measure(rest + '...') > max) rest = rest.slice(0, -1);
    rest = rest.trimEnd() + '...';
  }
  return rest ? [first, rest] : [first];
}
