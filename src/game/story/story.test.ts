import { describe, expect, it, beforeEach } from 'vitest';
import { freshSave } from '../state/save';
import { CAST, CAST_IDS, isSpeaker } from './cast';
import { chooseEnding, ENDINGS, FINALE_FLAGS, prepareFinale, storyMetrics, type EndingId, type Metrics } from './endings';
import { NOTES, NOTE_BY_ID, THREAD_NOTES } from './notes';
import { SceneRunner, fmt } from './runner';
import { SCENES, SCENE_BY_ID, TRIGGERS, collectNote, decipherNotes, markSeen, prepareScene, sceneFor } from './script';
import { freshStory, holds, normaliseTier, relationship, setTierSource, storyState, storyTier, type EvalCtx } from './state';
import type { Choice, Cond, FlagValue, Line, Scene, StoryHost } from './types';

const host = (): StoryHost => ({ save: freshSave(), persist: () => {} });

/** Every line in a scene, including reply lines inside choices. */
function allLines(lines: Line[]): Line[] {
  return lines.flatMap((l) => [l, ...(l.choices || []).flatMap((c) => allLines(c.then || []))]);
}
function allChoices(lines: Line[]): Choice[] {
  return allLines(lines).flatMap((l) => l.choices || []);
}
function conds(c: Cond | undefined): Cond[] {
  if (!c) return [];
  return [c, ...(c.any || []).flatMap(conds), ...(c.all || []).flatMap(conds)];
}

describe('cast', () => {
  it('has the eight required characters and the two additions, all fictional', () => {
    for (const id of ['minerva', 'halvorsen', 'vance', 'okafor', 'tavernier', 'sato', 'wren', 'abara', 'raman', 'mwangi'])
      expect(CAST_IDS).toContain(id);
    for (const c of Object.values(CAST)) {
      expect(c.composite).toBe(true);
      for (const k of ['personality', 'school', 'ambitions', 'flaws', 'humour', 'speech', 'withPlayer'] as const) expect(c[k].length).toBeGreaterThan(20);
      expect(c.arc.length).toBeGreaterThanOrEqual(3);
      if (c.portrait.kind !== 'owl') expect(c.look).toBeDefined();
    }
  });
});

describe('script structure', () => {
  it('every speaker exists in the cast', () => {
    for (const s of SCENES) {
      for (const l of allLines(s.lines)) expect(isSpeaker(l.who), `${s.id}: ${l.who}`).toBe(true);
      for (const id of [...s.stage, ...allLines(s.lines).flatMap((l) => l.stage || [])]) expect(isSpeaker(id), `${s.id} stage ${id}`).toBe(true);
    }
  });

  it('every chapter has a before and an after scene, and every trigger resolves', () => {
    for (let n = 1; n <= 12; n++) {
      expect(SCENE_BY_ID[`before-age-${n}`]?.phase).toBe('before');
      expect(SCENE_BY_ID[`after-age-${n}`]?.phase).toBe('after');
      expect(SCENE_BY_ID[`before-age-${n}`].age).toBe(n);
    }
    const g = host();
    for (const t of TRIGGERS) expect(sceneFor(t, g), t).toBeDefined();
    expect(sceneFor('before-age-13', g)).toBeUndefined();
    expect(new Set(SCENES.map((s) => s.id)).size).toBe(SCENES.length);
  });

  it('every flag a condition reads is set somewhere, with a value that is set somewhere', () => {
    const setValues = new Map<string, Set<FlagValue>>();
    const note = (k: string, v: FlagValue) => setValues.set(k, (setValues.get(k) || new Set()).add(v));
    for (const s of SCENES)
      for (const x of [...allLines(s.lines), ...allChoices(s.lines)]) {
        for (const [k, v] of Object.entries(x.set || {})) note(k, v);
        for (const k of Object.keys(x.inc || {})) note(k, 1);
      }
    for (const k of FINALE_FLAGS) note(k, '*');
    const used: { k: string; v?: FlagValue; where: string }[] = [];
    for (const s of SCENES)
      for (const x of [...allLines(s.lines), ...allChoices(s.lines)])
        for (const c of conds(x.if)) {
          if (c.flag) used.push({ k: c.flag, where: s.id });
          if (c.not) used.push({ k: c.not, where: s.id });
          if (c.eq) used.push({ k: c.eq[0], v: c.eq[1], where: s.id });
          if (c.ne) used.push({ k: c.ne[0], v: c.ne[1], where: s.id });
        }
    expect(used.length).toBeGreaterThan(40);
    for (const u of used) {
      const vals = setValues.get(u.k);
      expect(vals, `${u.where}: flag "${u.k}" is read but never set`).toBeDefined();
      if (u.v !== undefined && !vals!.has('*')) expect(vals!.has(u.v), `${u.where}: ${u.k} is never set to ${String(u.v)}`).toBe(true);
    }
  });

  it('has no dead-end choices: every option reacts, every goto lands, every choice line offers something to everyone', () => {
    for (const s of SCENES) {
      const labels = new Set(s.lines.map((l) => l.label).filter(Boolean));
      for (const l of allLines(s.lines)) {
        if (l.goto) expect(labels.has(l.goto), `${s.id}: goto ${l.goto}`).toBe(true);
        if (!l.choices) continue;
        expect(l.choices.length, `${s.id}: "${l.text}" needs at least two options`).toBeGreaterThanOrEqual(2);
        expect(l.choices.filter((c) => !c.if).length, `${s.id}: "${l.text}" needs an option open to every reader`).toBeGreaterThanOrEqual(1);
        for (const c of l.choices) {
          if (c.goto) expect(labels.has(c.goto), `${s.id}: goto ${c.goto}`).toBe(true);
          const reacts = !!(c.then?.length || c.goto || c.end || c.set || c.inc || c.add || c.rel || c.note);
          expect(reacts, `${s.id}: option "${c.text}" does nothing`).toBe(true);
        }
      }
    }
  });

  it('every path through every scene ends, at every tier', () => {
    for (const s of SCENES) {
      for (let tier = 0; tier <= 3; tier++) {
        let paths = 0;
        const walk = (picks: number[]) => {
          const state = freshStory();
          const r = new SceneRunner(s, { state, tier });
          let i = 0;
          for (let steps = 0; !r.done; steps++) {
            expect(steps, `${s.id} runaway`).toBeLessThan(500);
            const ch = r.choices();
            if (ch.length) {
              if (i >= picks.length) {
                for (let k = 0; k < ch.length; k++) walk([...picks, k]);
                return;
              }
              r.choose(picks[i++]);
            } else r.advance();
          }
          paths++;
        };
        walk([]);
        expect(paths, s.id).toBeGreaterThan(0);
      }
    }
  });

  it('keeps lines lean', () => {
    for (const s of SCENES) for (const l of allLines(s.lines)) expect(l.text.length, `${s.id}: ${l.text.slice(0, 40)}`).toBeLessThanOrEqual(300);
    for (const c of SCENES.flatMap((s) => allChoices(s.lines))) expect(c.text.length).toBeLessThanOrEqual(190);
  });

  it('touches every recurring question', () => {
    const themes = new Set(SCENES.map((s) => s.theme));
    for (const t of ['who-writes', 'power', 'collapse', 'technology', 'agency', 'patterns', 'decisions']) expect(themes.has(t as Scene['theme'])).toBe(true);
  });

  it('puts the binding cast in focus in each chapter', () => {
    const focus: Record<number, string[]> = {
      1: ['vance', 'sato'], 2: ['sato', 'vance'], 3: ['tavernier', 'vance'], 4: ['abara', 'tavernier'], 5: ['vance', 'okafor'],
      6: ['okafor', 'tavernier'], 7: ['wren', 'vance'], 8: ['abara', 'wren'], 9: ['abara', 'okafor'], 10: ['tavernier'],
      11: ['wren', 'abara'], 12: ['vance', 'minerva', 'abara'],
    };
    for (const [n, ids] of Object.entries(focus)) {
      const speakers = new Set([`before-age-${n}`, `after-age-${n}`].flatMap((id) => allLines(SCENE_BY_ID[id].lines).map((l) => l.who)));
      for (const id of ids) expect(speakers.has(id as Line['who']), `chapter ${n}: ${id}`).toBe(true);
    }
    expect(allLines(SCENE_BY_ID['before-age-10'].lines).some((l) => l.who === 'note')).toBe(true);
  });
});

describe('hub conversations', () => {
  it('offers the next conversation progress has opened, once each', () => {
    const g = host();
    expect(sceneFor('minerva', g)).toBeUndefined();
    expect(sceneFor('rival', g)).toBeUndefined();
    markSeen(g, 'prologue');
    expect(sceneFor('minerva', g)?.id).toBe('minerva-1');
    expect(sceneFor('rival', g)?.id).toBe('rival-1');
    markSeen(g, 'minerva-1');
    markSeen(g, 'rival-1');
    expect(sceneFor('minerva', g)).toBeUndefined();
    expect(sceneFor('rival', g)?.id).toBe('rival-idle');
    for (let n = 1; n <= 10; n++) markSeen(g, `after-age-${n}`);
    expect(sceneFor('minerva', g)?.id).toBe('minerva-2');
    for (const id of ['minerva-2', 'minerva-3', 'minerva-4', 'minerva-5']) markSeen(g, id);
    // the conversation about C. waits until the reader can read her shorthand
    expect(sceneFor('minerva', g)).toBeUndefined();
    storyState(g).notes['n4-d'] = 1;
    expect(sceneFor('minerva', g)?.id).toBe('minerva-6');
  });

  it('the idle line always says something', () => {
    for (const seen of [[], ['after-age-6'], ['after-age-6', 'after-age-11']]) {
      const st = freshStory();
      for (const id of seen) st.seen[id] = 1;
      const r = new SceneRunner(SCENE_BY_ID['rival-idle'], { state: st, tier: 0 });
      expect(r.line?.who).toBe('vance');
    }
  });
});

describe('marginal notes', () => {
  it('has three to five notes per chapter and a hidden thread of twelve', () => {
    for (let n = 1; n <= 12; n++) {
      const k = NOTES.filter((x) => x.chapter === n).length;
      expect(k, `chapter ${n}`).toBeGreaterThanOrEqual(3);
      expect(k).toBeLessThanOrEqual(5);
    }
    expect(THREAD_NOTES.length).toBe(12);
    expect(new Set(NOTES.map((x) => x.id)).size).toBe(NOTES.length);
  });

  it('every note referenced by a scene exists, and every scene or choice note is reachable from a scene', () => {
    const granted = new Set<string>();
    for (const s of SCENES)
      for (const x of [...allLines(s.lines), ...allChoices(s.lines)])
        if (x.note) {
          expect(NOTE_BY_ID[x.note], x.note).toBeDefined();
          granted.add(x.note);
        }
    for (const n of NOTES) if (n.found !== 'decipher') expect(granted.has(n.id), n.id).toBe(true);
    for (const n of NOTES) if (n.found === 'decipher') expect(n.shorthand).toBeGreaterThanOrEqual(1);
  });

  it('deciphers shorthand only once the tier allows and the chapter is reached', () => {
    const g = host();
    setTierSource(() => 0);
    markSeen(g, 'before-age-1');
    expect(decipherNotes(g)).toEqual([]);
    setTierSource(() => 1);
    expect(decipherNotes(g)).toEqual(['n1-d']);
    setTierSource(null);
  });

  it('collectNote adds a note once and ignores unknown ids', () => {
    const g = host();
    expect(collectNote(g, 'n6-e')).toBe(true);
    expect(collectNote(g, 'n6-e')).toBe(false);
    expect(collectNote(g, 'nope')).toBe(false);
  });
});

describe('state', () => {
  beforeEach(() => setTierSource(null));

  it('stores the story in the save via getExt and clamps relationships', () => {
    const g = host();
    const s = storyState(g);
    expect(g.save.ext?.story).toBe(s);
    expect(relationship(g, 'vance')).toBe(0);
    const r = new SceneRunner(
      { id: 't', phase: 'before', kicker: '', title: '', setting: 'reading-room', weather: 'rain', stage: [], recap: '', lines: [{ who: 'narrator', text: 'x', rel: { vance: 9 } }] },
      { state: s, tier: 0 },
    );
    expect(r.line?.text).toBe('x');
    expect(relationship(g, 'vance')).toBe(5);
  });

  it('normalises whatever the learning engine returns for the tier', () => {
    expect(normaliseTier(2)).toBe(2);
    expect(normaliseTier(9)).toBe(3);
    expect(normaliseTier('Journeyman')).toBe(2);
    expect(normaliseTier({ tier: 1 })).toBe(1);
    expect(normaliseTier({ name: 'expert' })).toBe(3);
    expect(normaliseTier('advanced-undergraduate')).toBe(2);
    expect(normaliseTier('foundational')).toBe(1);
    expect(normaliseTier('research-preparation')).toBe(3);
    expect(normaliseTier('???')).toBeNull();
    const g = host();
    expect(storyTier(g)).toBe(0);
    setTierSource(() => 'scholar');
    expect(storyTier(g)).toBe(3);
    setTierSource(() => {
      throw new Error('not ready');
    });
    expect(storyTier(g)).toBe(0);
  });

  it('estimates a tier from the v3 save when no engine is present', () => {
    const g = host();
    for (let i = 1; i <= 7; i++) g.save.ageDone[`a${i}`] = true;
    expect(storyTier(g)).toBe(2);
    g.save.viva = { passed: true, score: 90, at: 0 };
    expect(storyTier(g)).toBe(3);
  });

  it('evaluates conditions', () => {
    const x: EvalCtx = { state: { ...freshStory(), flags: { a: 'x', b: true }, rel: { vance: 2 }, counters: { nerve: 3 } }, tier: 1 };
    expect(holds({ flag: 'b' }, x)).toBe(true);
    expect(holds({ not: 'b' }, x)).toBe(false);
    expect(holds({ eq: ['a', 'x'] }, x)).toBe(true);
    expect(holds({ ne: ['a', 'x'] }, x)).toBe(false);
    expect(holds({ ne: ['zzz', 'x'] }, x)).toBe(true);
    expect(holds({ tier: 2 }, x)).toBe(false);
    expect(holds({ tierBelow: 2 }, x)).toBe(true);
    expect(holds({ rel: ['vance', 2] }, x)).toBe(true);
    expect(holds({ relBelow: ['vance', 2] }, x)).toBe(false);
    expect(holds({ count: ['nerve', 3] }, x)).toBe(true);
    expect(holds({ any: [{ flag: 'nope' }, { flag: 'b' }] }, x)).toBe(true);
    expect(holds({ all: [{ flag: 'nope' }, { flag: 'b' }] }, x)).toBe(false);
  });
});

describe('runner', () => {
  const scene: Scene = {
    id: 't',
    phase: 'before',
    kicker: '',
    title: '',
    setting: 'reading-room',
    weather: 'rain',
    stage: [],
    recap: '',
    lines: [
      { who: 'narrator', text: 'one' },
      {
        who: 'narrator',
        text: 'pick',
        choices: [
          { text: 'a', set: { p: 'a' }, then: [{ who: 'vance', text: 'reply a' }] },
          { text: 'b', goto: 'tail', set: { p: 'b' } },
          { text: 'c', end: true, then: [{ who: 'vance', text: 'bye' }] },
          { text: 'hidden', if: { tier: 3 }, set: { p: 'h' } },
        ],
      },
      { who: 'narrator', text: 'middle', if: { eq: ['p', 'a'] } },
      { who: 'narrator', text: 'tail', label: 'tail', setting: 'roof' },
    ],
  };
  const run = (k: number, tier = 0) => {
    const r = new SceneRunner(scene, { state: freshStory(), tier });
    const seen: string[] = [];
    while (!r.done) {
      seen.push(r.line!.text);
      if (r.waiting()) r.choose(k);
      else r.advance();
    }
    return { seen, r };
  };
  it('plays replies then continues', () => expect(run(0).seen).toEqual(['one', 'pick', 'reply a', 'middle', 'tail']));
  it('jumps to labels', () => expect(run(1).seen).toEqual(['one', 'pick', 'tail']));
  it('ends after the reply', () => expect(run(2).seen).toEqual(['one', 'pick', 'bye']));
  it('hides gated choices', () => {
    expect(new SceneRunner(scene, { state: freshStory(), tier: 0 }).choices).toBeDefined();
    const r = new SceneRunner(scene, { state: freshStory(), tier: 0 });
    r.advance();
    expect(r.choices().map((c) => c.text)).toEqual(['a', 'b', 'c']);
    const r3 = new SceneRunner(scene, { state: freshStory(), tier: 3 });
    r3.advance();
    expect(r3.choices()).toHaveLength(4);
  });
  it('tracks the stage', () => expect(run(1).r.setting).toBe('roof'));
  it('formats names and flags', () => expect(fmt('{name}: {f:score-you} to {f:x}', 'Ada', { 'score-you': 2 })).toBe('Ada: 2 to 0'));
});

describe('endings', () => {
  const m = (o: Partial<Metrics>): Metrics => ({ calibration: 0.5, argument: 0.5, concession: 'balanced', stance: 0, thread: 0, ...o });
  it('can reach every ending, and none is simply "good" or "bad"', () => {
    const got = new Set<EndingId>([
      chooseEnding(m({ argument: 0.2 }), true, 5),
      chooseEnding(m({ argument: 0.6 }), true, 0),
      chooseEnding(m({ argument: 0.7, stance: 4 }), false, 0),
      chooseEnding(m({ argument: 0.5 }), false, 4),
      chooseEnding(m({ argument: 0.5 }), 'deferred', 0),
    ]);
    expect([...got].sort()).toEqual(Object.keys(ENDINGS).sort());
    for (const e of Object.values(ENDINGS)) expect(e.cost.length).toBeGreaterThan(20);
  });

  it('records the decision in the flags, and the finale branches on it', () => {
    const plays: Record<string, string[]> = {};
    for (const ending of Object.keys(ENDINGS)) {
      const g = host();
      const st = storyState(g);
      if (ending === 'open') Object.assign(st.counters, { calibration: 12, nerve: 8, candour: 5, care: 6, plural: 6 });
      if (ending === 'annotated') {
        Object.assign(st.counters, { calibration: 10, nerve: 6, candour: 4, care: 4 });
        st.flags.coauthor = true;
      }
      if (ending === 'two-books') {
        Object.assign(st.counters, { calibration: 8, nerve: 4, candour: 3, care: 3 });
        st.rel.vance = 4;
      }
      if (ending === 'minority') Object.assign(st.counters, { calibration: 6, nerve: 3, candour: 2, care: 2 });
      const scene = prepareScene('finale', g).scene!;
      expect(st.flags.ending, ending).toBe(ending);
      const r = new SceneRunner(scene, { state: st, tier: 2 });
      const seen: string[] = [];
      while (!r.done) {
        seen.push(r.line!.text);
        if (r.waiting()) r.choose(0);
        else r.advance();
      }
      plays[ending] = seen;
    }
    const texts = Object.values(plays).map((s) => s.join('\n'));
    expect(new Set(texts).size).toBe(5);
    expect(storyMetrics(host()).argument).toBeLessThan(0.3);
  });

  it('opens Halvorsen\'s letter only for readers who followed the thread', () => {
    const g = host();
    const st = storyState(g);
    for (const n of THREAD_NOTES) st.notes[n.id] = 1;
    prepareFinale(g);
    expect(st.flags.finThread).toBe(true);
  });

  it('sceneFor has no side effects; prepareScene does the finale\'s work', () => {
    const g = host();
    sceneFor('finale', g);
    expect(storyState(g).flags.ending).toBeUndefined();
    prepareScene('finale', g);
    expect(storyState(g).flags.ending).toBe('sealed');
  });
});

describe('portraits', () => {
  it('every cast member renders with paintPortrait (or the owl), and every emotion changes the face', async () => {
    const { paintCastPortrait, FACES } = await import('./portraits');
    const diff = (a: Uint8ClampedArray, b: Uint8ClampedArray) => a.some((v, i) => v !== b[i]);
    for (const id of CAST_IDS) {
      const base = paintCastPortrait(id, 'neutral');
      expect(base.w).toBe(32);
      expect(base.h).toBe(32);
      let opaque = 0;
      for (let i = 3; i < base.data.length; i += 4) if (base.data[i] > 0) opaque++;
      expect(opaque, id).toBeGreaterThan(300);
      const changed = Object.keys(FACES).filter((e) => e !== 'neutral' && diff(paintCastPortrait(id, e as never).data, base.data));
      expect(changed.length, id).toBeGreaterThanOrEqual(id === 'minerva' ? 6 : 10);
      expect(diff(paintCastPortrait(id, 'neutral', true).data, base.data), `${id} talks`).toBe(true);
    }
  });
});
