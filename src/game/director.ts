/**
 * The v4 director: runs the explorable reconstructions (the Archive hub and
 * each Age's investigation), routes what the player interacts with to the
 * right overlay, and moves the story along. The classic twelve-Age game stays
 * reachable through the old galleries.
 *
 * Modules are discovered with import.meta.glob so the game still runs if one
 * is missing.
 */
import type { Game } from './Game';
import type { TownCallbacks, TownEngine, TownTarget } from './town/types';
import type { InvestigationController } from './investigation/controller';
import type { DialogueLine, Hotspot, Investigation } from './investigation/types';
import { INVESTIGATIONS, investigationById } from './investigation';
import { getExt } from './state/save';
import { getOverlay } from './ui/registry';
import { getMap } from './town/maps';
import { audio } from './engine/audio';
import { unlockForAge } from './knowledge';
import { music } from './engine/music';
import { soundscape, type SoundscapeKind } from './engine/soundscape';

/** Ambience for each Age's reconstruction: [kind, night]. */
const SCAPE_BY_AGE: Record<number, [SoundscapeKind, boolean]> = {
  1: ['cave', true],
  2: ['countryside', false],
  3: ['desert-night', true],
  4: ['courtyard', false],
  5: ['market', false],
  6: ['market', true],
  7: ['market', false],
  8: ['countryside', false],
  9: ['port', false],
  10: ['library', false],
  11: ['market', false],
  12: ['archive-hall', false],
};

/** Music mood for each overlay (others keep the place's mood). */
const OVERLAY_MOOD: Record<string, 'dialogue' | 'board' | 'seminar' | 'investigate'> = {
  'inv-talk': 'dialogue',
  narration: 'dialogue',
  'story-scene': 'dialogue',
  'inv-board': 'board',
  'inv-deduce': 'board',
  'inv-judge': 'board',
  'inv-seminar': 'seminar',
  'inv-source': 'investigate',
  'inv-journal': 'investigate',
  'inv-transfer': 'investigate',
};
import { maybeOfferDiagnostic, offerRecollection, offerPostChapterCheck } from './learning';

type TownModule = { createTown: (cb: TownCallbacks) => TownEngine };
type SessionModule = {
  getController: (g: Game, questId: string) => InvestigationController;
  onInvestigationEvent?: (fn: (e: { type: string; quest: string; ok?: boolean; link?: string }) => void) => () => void;
};
type StoryModule = { sceneFor?: (trigger: string, game: Game) => string | { id: string } | null | undefined };

const one = <T>(m: Record<string, T>): T | undefined => Object.values(m)[0];
const townMod = one(import.meta.glob<TownModule>('./town/engine.ts', { eager: true }));
const sessionMod = one(import.meta.glob<SessionModule>('./investigation/session.ts', { eager: true }));
const storyMod = one(import.meta.glob<StoryModule>('./story/index.ts', { eager: true }));

export type Place = { kind: 'archive' } | { kind: 'investigation'; quest: string };

interface DirectorState {
  prologueSeen: boolean;
  scenesSeen: string[];
  /** Cases whose opening scene and premise have played. */
  casesOpened?: string[];
  /** Desk notes by the door that gave nothing to learn but have been read (`quest:label`). */
  deskRead?: string[];
  /** Maps whose establishing sequence has played. */
  cinematicsSeen?: string[];
  /** Quest whose portal is open in the Archive. */
  current?: string;
}

export class Director {
  readonly game: Game;
  town: TownEngine | null = null;
  place: Place | null = null;
  near: string | null = null;

  constructor(game: Game) {
    this.game = game;
    // When a case closes: the after-chapter scene, then the optional post-chapter check.
    sessionMod?.onInvestigationEvent?.((e) => {
      if (e.type === 'learned') music.sting('discovery');
      if (e.type === 'breakthrough') music.sting('breakthrough');
      if (e.type === 'link' && e.ok && e.link === 'contradicts') music.sting('contradiction');
      if (e.type !== 'finished') return;
      const q = investigationById(e.quest);
      if (!q) return;
      unlockForAge(this.game, q.age);
      this.refresh();
      window.setTimeout(() => {
        this.playStory(`after-age-${q.age}`, () => offerPostChapterCheck(this.game, q.age));
      }, 400);
    });
  }

  get available(): boolean {
    return !!townMod;
  }

  get st(): DirectorState {
    return getExt<DirectorState>(this.game.save, 'director', () => ({ prologueSeen: false, scenesSeen: [] }));
  }

  /** The chapter the player is on: the first investigation not yet finished. */
  currentQuest(): string | undefined {
    const inv = getExt<Record<string, { finished?: boolean }>>(this.game.save, 'investigations', () => ({}));
    return INVESTIGATIONS.find((q) => !inv[q.id]?.finished)?.id ?? INVESTIGATIONS[INVESTIGATIONS.length - 1]?.id;
  }

  /**
   * One short line saying what to do next, for the town HUD (wayfinding):
   * in the Archive, where the portal is; in a reconstruction, the current lead.
   */
  objective(): string | null {
    const p = this.place;
    if (!p) return null;
    if (p.kind === 'archive') {
      const inv = getExt<Record<string, { finished?: boolean }>>(this.game.save, 'investigations', () => ({}));
      const q = INVESTIGATIONS.find((x) => !inv[x.id]?.finished);
      if (!q) return 'Next: the Council chamber (north wall) and your Viva';
      return `Next: Chapter ${roman(q.age)}, ${q.title}. The portal glows by the tall windows, north-east`;
    }
    const c = this.controller(p.quest);
    if (!c) return null;
    const lead = c.goals().find((g) => !g.done);
    return lead ? `Lead: ${lead.text}` : 'Case complete: file your report from the journal (J), or take the Archive door home';
  }

  /** The investigation the player is in (or, in the Archive, the current one). */
  activeQuest(): string | undefined {
    const p = this.place;
    if (!p) return undefined;
    return p.kind === 'archive' ? this.currentQuest() : p.quest;
  }

  /** Open the case journal for the active investigation (B / J, or the HUD button). */
  openJournal(): boolean {
    const quest = this.activeQuest();
    if (!quest || !getOverlay('inv-journal') || this.game.overlayOpen) return false;
    this.game.openOverlay({ kind: 'module', id: 'inv-journal', props: { quest } });
    return true;
  }

  controller(questId: string): InvestigationController | null {
    return sessionMod ? sessionMod.getController(this.game, questId) : null;
  }

  private ensureTown(): TownEngine | null {
    if (!townMod) return null;
    if (!this.town) {
      this.town = townMod.createTown({
        onInteract: (t) => this.interact(t),
        onNear: (label) => {
          this.near = label;
          if (label) this.game.announce(`${label}. Press Z.`);
        },
        onStep: (surface) => audio.footstep(surface, { gain: 0.5 }),
      });
    }
    return this.town;
  }

  /* ------------------------------ places ------------------------------ */

  enterArchive(spawn?: string) {
    const t = this.ensureTown();
    if (!t) return false;
    this.place = { kind: 'archive' };
    t.setup({ map: 'archive', actors: [], spots: this.archiveSpots(), resolved: [], reduceMotion: !!this.game.save.settings.reduceMotion, spawn });
    this.game.enterTownMode();
    this.placeSound();
    if (!this.st.prologueSeen) {
      this.st.prologueSeen = true;
      this.game.persist();
      this.establish('archive', () => this.playStory('prologue', () => maybeOfferDiagnostic(this.game)));
    }
    return true;
  }

  enterInvestigation(questId: string) {
    const q = investigationById(questId);
    const t = this.ensureTown();
    if (!q || !t) return false;
    this.place = { kind: 'investigation', quest: questId };
    this.st.current = questId;
    this.game.persist();
    this.refresh();
    this.game.enterTownMode();
    const c = this.controller(questId);
    // The chapter's opening (scene, premise) plays once per case, even if the
    // player left before learning anything.
    const opened = (this.st.casesOpened = this.st.casesOpened || []);
    const first = !!c && c.s.known.length === 0 && c.s.topicsSeen.length === 0 && !opened.includes(questId);
    this.placeSound();
    if (first) {
      opened.push(questId);
      this.game.persist();
      music.sting('age');
      this.establish(q.map, () =>
        this.playStory(`before-age-${q.age}`, () => this.narrate(q.premise, q.title, () => offerRecollection(this.game, 'chapter-start', [`age:${q.age}`, q.title]))),
      );
    }
    return true;
  }

  /** The map's establishing sequence, once per map; then continue. */
  establish(mapId: string, then: () => void) {
    const seen = (this.st.cinematicsSeen = this.st.cinematicsSeen || []);
    if (!this.town || seen.includes(mapId)) return then();
    seen.push(mapId);
    this.game.persist();
    if (!this.town.playCinematic(mapId, then)) then();
  }

  leaveTown() {
    this.place = null;
    soundscape.stop();
    this.game.leaveTownMode();
  }

  /** Music mood and ambience for the current place. */
  placeSound() {
    const p = this.place;
    if (!p) return;
    if (p.kind === 'archive') {
      music.setMood('archive');
      soundscape.set('archive-hall', { intensity: 0.4 });
      return;
    }
    const q = investigationById(p.quest);
    if (!q) return;
    music.setMood('explore', { age: q.age });
    const [kind, night] = SCAPE_BY_AGE[q.age] || ['courtyard', false];
    soundscape.set(kind, { intensity: 0.5, night });
  }

  /** An overlay opened: shift the music to suit it. */
  overlayOpened(id: string) {
    if (!this.place) return;
    const mood = OVERLAY_MOOD[id];
    if (mood) music.setMood(mood, { age: this.place.kind === 'investigation' ? investigationById(this.place.quest)?.age : undefined });
  }

  /** Re-send actors, spots and resolved regions to the town (after any change). */
  refresh() {
    const t = this.town;
    const p = this.place;
    if (!t || !p) return;
    const mapId = p.kind === 'archive' ? 'archive' : investigationById(p.quest)?.map;
    const m = mapId ? (getMap(mapId) as { time?: string; interior?: boolean } | undefined) : undefined;
    this.grade = m && (m.time === 'night' || m.interior) ? 'contrast(1.06) saturate(1.1) brightness(1.03)' : 'contrast(1.14) saturate(1.12)';
    if (p.kind === 'archive') {
      t.setup({ map: 'archive', actors: [], spots: this.archiveSpots(), resolved: [], reduceMotion: !!this.game.save.settings.reduceMotion });
      return;
    }
    const q = investigationById(p.quest);
    const c = this.controller(p.quest);
    if (!q) return;
    t.setup({
      map: q.map,
      actors: q.characters.map((ch) => ({ id: ch.id, name: ch.name, look: ch.look, anchor: ch.anchor, wander: 1, bubble: c ? c.hasNews(ch.id) : true })),
      spots: [
        ...q.hotspots
          .filter((h) => h.anchor !== 'archive-door' && (!c || c.knowsAll(h.requires)))
          .map((h) => ({ anchor: h.anchor, label: h.label, fresh: !!c && !(h.gives || []).every((g) => c.knows(g)) })),
        doorSpot(q, c, this.deskRead(q.id)),
      ],
      resolved: c ? c.resolvedRegions() : [],
      reduceMotion: !!this.game.save.settings.reduceMotion,
    });
  }

  archiveSpots() {
    const has = (id: string) => !!getOverlay(id);
    const spots = [
      { anchor: 'portal', label: this.currentQuest() ? `Enter Chapter ${roman(investigationById(this.currentQuest()!)?.age ?? 0)} · ${investigationById(this.currentQuest()!)?.title ?? ''}` : 'The portal is dark' },
      { anchor: 'board', label: 'The evidence board' },
      { anchor: 'classic', label: 'The old galleries · the classic twelve Ages' },
      { anchor: 'council', label: 'The Council chamber · the Viva' },
      { anchor: 'minerva', label: 'Minerva' },
      { anchor: 'rival', label: "Teodor Vance's desk" },
    ];
    if (has('atlas')) spots.push({ anchor: 'atlas', label: 'The Atlas' });
    if (has('library')) spots.push({ anchor: 'library', label: 'The Library' });
    if (has('labs')) spots.push({ anchor: 'labs', label: 'The laboratories' });
    if (has('progress')) spots.push({ anchor: 'study', label: "Your study · the Reader's Ledger" });
    if (has('inv-seminar')) spots.push({ anchor: 'seminar', label: 'The seminar alcove' });
    return spots;
  }

  /* --------------------------- interactions --------------------------- */

  interact(t: TownTarget) {
    const g = this.game;
    const p = this.place;
    if (!p) return;
    if (p.kind === 'archive') {
      const quest = this.currentQuest();
      const open = (id: string, props?: Record<string, unknown>) => (getOverlay(id) ? (g.openOverlay({ kind: 'module', id, props }), true) : false);
      switch (t.kind === 'anchor' ? t.id : '') {
        case 'portal':
          if (quest) this.enterInvestigation(quest);
          return;
        case 'atlas':
          open('atlas', { focusAge: quest ? investigationById(quest)?.age : undefined });
          return;
        case 'board':
          if (quest) open('inv-board', { quest });
          return;
        case 'seminar':
          if (quest) open('inv-seminar', { quest });
          return;
        case 'library':
          open('library');
          return;
        case 'labs':
          open('labs', { age: quest ? investigationById(quest)?.age : undefined });
          return;
        case 'study':
          if (!open('progress')) open('notebook');
          return;
        case 'classic':
          this.leaveTown();
          g.goToClassic();
          return;
        case 'council':
          g.tryViva();
          return;
        case 'minerva':
          if (!this.playStory('minerva')) g.openOverlay({ kind: 'ask', context: 'In the Archive reading room, beside Minerva.' });
          return;
        case 'rival':
          this.playStory('rival');
          return;
      }
      return;
    }
    const q = investigationById(p.quest);
    if (!q) return;
    if (t.kind === 'npc') {
      g.openOverlay({ kind: 'module', id: 'inv-talk', props: { quest: q.id, character: t.id } });
      return;
    }
    const c = this.controller(q.id);
    // Something waiting on the Archive desk by the door is read first; then the door leads home.
    const dh = t.id === 'archive-door' && c ? doorHotspot(q, c, this.deskRead(q.id)) : undefined;
    if (t.id === 'archive-door' && !dh) {
      this.enterArchive('portal');
      return;
    }
    const h = dh || q.hotspots.find((x) => x.anchor === t.id);
    if (h && (!c || c.knowsAll(h.requires))) {
      this.narrate(h.lines, h.label, () => {
        if (c) c.learn(h.gives);
        if (h.anchor === 'archive-door' && !h.gives?.length) {
          const st = this.st;
          (st.deskRead ||= []).push(`${q.id}:${h.label}`);
          this.game.persist();
        }
        this.refresh();
      });
    }
  }

  /** Whether a gives-nothing desk note by the door has been read in this investigation. */
  private deskRead(quest: string) {
    const read = this.st.deskRead || [];
    return (h: Hotspot) => read.includes(`${quest}:${h.label}`);
  }

  /** Show lines in the narration overlay, then continue. */
  narrate(lines: DialogueLine[], title: string, then?: () => void) {
    if (!lines.length) return then?.();
    this.game.afterOverlay = () => then?.();
    this.game.openOverlay({ kind: 'module', id: 'narration', props: { lines, title } });
  }

  /** Play a story scene for a trigger if the story module has one. */
  playStory(trigger: string, then?: () => void): boolean {
    const sc = storyMod?.sceneFor?.(trigger, this.game);
    const id = typeof sc === 'string' ? sc : sc?.id;
    if (!id || !getOverlay('story-scene')) {
      then?.();
      return false;
    }
    if (!this.st.scenesSeen.includes(id)) this.st.scenesSeen.push(id);
    this.game.persist();
    this.game.afterOverlay = () => then?.();
    this.game.openOverlay({ kind: 'module', id: 'story-scene', props: { scene: id } });
    return true;
  }

  /* ------------------------------ frame ------------------------------- */

  update(dt: number) {
    if (!this.town) return;
    this.town.setPaused(this.game.overlayOpen);
    this.town.update(dt, this.game.input);
  }

  /** The final colour grade for the current map (day maps take more contrast than night). */
  grade = 'contrast(1.14) saturate(1.12)';

  /** Called after each town frame (the display layer upscales it); set by the UI. */
  present: ((src: HTMLCanvasElement) => void) | null = null;

  render() {
    if (!this.town) return;
    this.town.render();
    this.present?.(this.town.canvas);
  }

  destroy() {
    this.town?.destroy();
    this.town = null;
  }
}

/**
 * A hotspot placed on the way home (the Archive desk by the door) that the
 * player can read now and has not exhausted. The door plays it before it
 * takes the player back to the Archive.
 */
export function doorHotspot(
  q: Investigation,
  c: Pick<InvestigationController, 'knows' | 'knowsAll'> | null,
  read: (h: Hotspot) => boolean = () => false,
): Hotspot | undefined {
  return q.hotspots.find(
    (h) =>
      h.anchor === 'archive-door' &&
      (!c || c.knowsAll(h.requires)) &&
      (h.gives?.length ? !c || !h.gives.every((g) => c.knows(g)) : !read(h)),
  );
}

/** The door's spot: the waiting hotspot's label while it has something to give. */
export function doorSpot(q: Investigation, c: Pick<InvestigationController, 'knows' | 'knowsAll'> | null, read?: (h: Hotspot) => boolean) {
  const h = c ? doorHotspot(q, c, read) : undefined;
  return h ? { anchor: 'archive-door', label: h.label, fresh: true } : { anchor: 'archive-door', label: 'Return to the Archive' };
}

function roman(n: number): string {
  const r: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, sym] of r)
    while (n >= v) {
      out += sym;
      n -= v;
    }
  return out || String(n);
}
