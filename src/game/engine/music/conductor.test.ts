import { describe, expect, it } from 'vitest';
import { Conductor, chordFor, stemGainAt, type BarPlan } from './conductor';
import { MOOD_DEFS, MOODS, type Mood } from './moods';
import { PALETTES, paletteKey } from './palettes';
import { composeSting, finalSonority, STINGS } from './stings';
import { hasThird } from './theory';
import { VoiceBudget } from './engine';

const run = (c: Conductor, from: number, to: number, step = 0.05) => {
  const out: BarPlan[] = [];
  for (let t = from; t < to; t += step) out.push(...c.planUntil(t + 0.35));
  return out;
};

describe('palettes', () => {
  it('resolves Ages by number, id, scene, roman numeral and place', () => {
    expect(paletteKey(6)).toBe('6');
    expect(paletteKey('crossroads')).toBe('6');
    expect(paletteKey('desert-night')).toBe('6');
    expect(paletteKey('fustat')).toBe('6');
    expect(paletteKey('VII')).toBe('7');
    expect(paletteKey('archive')).toBe('archive');
    expect(paletteKey(99)).toBeNull();
    for (let a = 1; a <= 12; a++) expect(PALETTES[String(a)].influences.length).toBeGreaterThan(20);
  });
});

describe('conductor: moods and transitions', () => {
  it('starts with stems fading in from silence', () => {
    const c = new Conductor(1);
    c.setMood({ mood: 'explore', age: 6 }, 0);
    const plans = run(c, 0, 4);
    expect(plans.length).toBeGreaterThan(0);
    const first = plans[0];
    expect(first.created.length).toBe(MOOD_DEFS.explore.stems.length);
    for (const g of first.gains) expect(g.g0).toBe(0);
  });

  it('applies a mood change at the next unplanned bar and crossfades over whole bars', () => {
    const c = new Conductor(2);
    c.setMood({ mood: 'explore', age: 3 }, 0);
    const before = run(c, 0, 10);
    const s = c.current!;
    const bar = s.barDur;
    const tChange = 10.37;
    c.setMood({ mood: 'dialogue' }, tChange);
    const after = run(c, tChange, tChange + bar * 6);
    const firstNew = after[0];
    // the change lands exactly on a bar boundary at or after the request
    expect((firstNew.t0 - s.origin) / bar).toBeCloseTo(Math.round((firstNew.t0 - s.origin) / bar), 6);
    expect(firstNew.t0).toBeGreaterThanOrEqual(tChange);
    expect(firstNew.t0 - tChange).toBeLessThan(bar + 0.4);
    // stems that dialogue drops fade to zero over dialogue's fadeBars, then are removed
    const leadId = [...before.flatMap((p) => p.created)].find((x) => x.def.role === 'lead')!.id;
    const leadGains = after.flatMap((p) => p.gains.filter((g) => g.stem === leadId));
    expect(leadGains[0].t0).toBeCloseTo(firstNew.t0, 6);
    expect(leadGains.at(-1)!.g1).toBe(0);
    const fade = MOOD_DEFS.dialogue.fadeBars;
    expect(leadGains.at(-1)!.t1 - leadGains[0].t0).toBeCloseTo(fade * bar, 6);
    const removedAt = after.find((p) => p.removed.includes(leadId))!;
    expect(removedAt.t0).toBeCloseTo(firstNew.t0 + fade * bar, 6);
    // shared stems (the pad) are retargeted, not recreated
    expect(after.flatMap((p) => p.created).filter((x) => x.def.role === 'pad').length).toBe(0);
  });

  it('segues when the key or tempo changes: old fades over two bars, new enters a bar later', () => {
    const c = new Conductor(3);
    c.setMood({ mood: 'explore', age: 2 }, 0);
    run(c, 0, 6);
    const old = c.current!;
    c.setMood({ mood: 'archive' }, 6);
    const plans = run(c, 6, 20);
    const sections = [...new Set(plans.map((p) => p.section))];
    expect(sections.length).toBe(2);
    const oldBars = plans.filter((p) => p.section === old.id && p.dur > 0);
    const newBars = plans.filter((p) => p.section !== old.id);
    expect(oldBars.length).toBeLessThanOrEqual(2);
    expect(newBars[0].t0).toBeCloseTo(oldBars[0].t0 + old.barDur, 6);
    expect(c.sections.length).toBe(1);
    expect(c.current!.palette.id).toBe('archive');
  });

  it('breakthrough returns a sting cue and resolves into explore with the Breakthrough phrase', () => {
    const c = new Conductor(4);
    c.setMood({ mood: 'board', age: 6 }, 0);
    run(c, 0, 8);
    const cue = c.setMood({ mood: 'breakthrough' }, 8.01);
    expect(cue).not.toBeNull();
    expect(cue!.name).toBe('breakthrough');
    expect(cue!.palette.id).toBe('6');
    expect(cue!.t).toBeGreaterThanOrEqual(8.01);
    const sec = c.current!;
    // the sting starts on an eighth-note boundary
    expect(((cue!.t - sec.origin) / sec.stepDur) % 1).toBeCloseTo(0, 6);
    run(c, 8.01, 20);
    expect(c.mood).toBe('explore');
    expect(c.current!.moodName).toBe('explore');
    expect(c.current!.breakthroughFrom).toBeGreaterThan(0);
    // explore enters on the first bar line at or after the sting's tonic (four beats in), on a new phrase
    const cur = c.current!;
    const entry = c.barTime(cur, cur.breakthroughFrom);
    expect(entry).toBeGreaterThanOrEqual(cue!.t + 4 * (60 / sec.tempo) - 0.08);
    expect(entry - (cue!.t + 4 * (60 / sec.tempo))).toBeLessThan(sec.barDur);
    expect(cur.phraseOrigin).toBe(cur.breakthroughFrom);
    expect(entry).toBeCloseTo(cue!.until, 6);
  });

  it('does not leak stems across many mood changes', () => {
    const c = new Conductor(5);
    const moods: Mood[] = ['explore', 'investigate', 'dialogue', 'board', 'seminar', 'explore', 'archive', 'viva', 'title'];
    let t = 0;
    let maxStems = 0;
    for (let i = 0; i < 60; i++) {
      c.setMood({ mood: moods[i % moods.length], age: (i % 12) + 1 }, t);
      for (let k = 0; k < 40; k++) {
        t += 0.1;
        c.planUntil(t + 0.35);
        maxStems = Math.max(maxStems, c.sections.reduce((a, s) => a + s.stems.size, 0));
      }
    }
    expect(maxStems).toBeLessThanOrEqual(21); // at most three sections of seven stems, briefly
    expect(c.sections.length).toBeLessThanOrEqual(2);
  });

  it('releases every stem it creates (segues, stop) and never drifts into the future', () => {
    const c = new Conductor(11);
    const created = new Set<string>();
    const removed = new Set<string>();
    const note = (ps: BarPlan[]) => ps.forEach((p) => (p.created.forEach((x) => created.add(x.id)), p.removed.forEach((x) => removed.add(x))));
    let t = 0;
    const moods: Mood[] = ['title', 'archive', 'explore', 'dialogue', 'viva', 'seminar', 'board'];
    for (let i = 0; i < 80; i++) {
      // requests every 150 ms, faster than any bar
      c.setMood({ mood: moods[i % moods.length], age: (i % 12) + 1 }, t);
      t += 0.15;
      note(c.planUntil(t + 0.35));
      // never more than two of the slowest bars (title, about 4.4 s) ahead
      for (const s of c.sections) expect(s.origin).toBeLessThan(t + 9.5);
    }
    for (let k = 0; k < 100; k++, t += 0.1) note(c.planUntil(t + 0.35));
    c.stop(t);
    for (let k = 0; k < 300; k++, t += 0.1) note(c.planUntil(t + 0.35));
    expect(c.sections.length).toBe(0);
    expect([...created].filter((id) => !removed.has(id))).toEqual([]);
  });

  it('is deterministic for a seed', () => {
    const plan = (seed: number) => {
      const c = new Conductor(seed);
      c.setMood({ mood: 'explore', age: 9, intensity: 0.7 }, 0);
      return run(c, 0, 12).flatMap((p) => p.events.map((e) => `${e.t.toFixed(4)}:${e.voice}:${e.midi}:${e.vel.toFixed(3)}`));
    };
    expect(plan(42)).toEqual(plan(42));
    expect(plan(42)).not.toEqual(plan(43));
  });

  it('keeps every event inside its bar (plus ties) and every note valid', () => {
    for (const mood of MOODS) {
      for (const age of [1, 4, 6, 7, 9, 12]) {
        const c = new Conductor(7);
        c.setMood({ mood, age, intensity: 0.8 }, 0);
        const plans = run(c, 0, 16);
        expect(plans.some((p) => p.events.length > 0)).toBe(true);
        for (const p of plans) {
          for (const e of p.events) {
            expect(Number.isFinite(e.t) && Number.isFinite(e.midi) && Number.isFinite(e.dur)).toBe(true);
            expect(e.t).toBeGreaterThanOrEqual(p.t0 - 1e-9);
            expect(e.t).toBeLessThan(p.t0 + p.dur + 1e-6);
            if (e.voice !== 'perc') {
              expect(e.midi).toBeGreaterThanOrEqual(24);
              expect(e.midi).toBeLessThanOrEqual(108);
            }
            expect(e.vel).toBeGreaterThan(0);
            expect(e.vel).toBeLessThanOrEqual(1.2);
          }
        }
      }
    }
  });

  it('intensity changes density', () => {
    const count = (intensity: number) => {
      const c = new Conductor(8);
      c.setMood({ mood: 'explore', age: 6, intensity }, 0);
      return run(c, 0, 30).reduce((a, p) => a + p.events.length, 0);
    };
    expect(count(1)).toBeGreaterThan(count(0) * 1.2);
  });

  it('stop fades everything out and ends', () => {
    const c = new Conductor(9);
    c.setMood({ mood: 'explore', age: 5 }, 0);
    run(c, 0, 5);
    c.stop(5);
    run(c, 5, 20);
    expect(c.sections.length).toBe(0);
    expect(c.playing).toBe(false);
  });

  it('a mood request after stop() brings the music back', () => {
    const c = new Conductor(12);
    c.setMood({ mood: 'explore', age: 5 }, 0);
    run(c, 0, 5);
    c.stop(5);
    c.setMood({ mood: 'explore', age: 5 }, 5.2);
    const plans = run(c, 5.2, 30);
    expect(c.sections.length).toBe(1);
    expect(plans.filter((p) => p.t0 > 20).some((p) => p.events.length > 0)).toBe(true);
  });

  it('gain ramps interpolate linearly', () => {
    const s = { from: 0, to: 1, rampStart: 4, rampBars: 2 };
    expect(stemGainAt(s, 3)).toBe(0);
    expect(stemGainAt(s, 5)).toBeCloseTo(0.5);
    expect(stemGainAt(s, 7)).toBe(1);
  });
});

describe('harmony and cadences', () => {
  it('investigate and board end phrases on the partial (Uncertainty) resolution', () => {
    for (const mood of ['investigate', 'board'] as const) {
      const sec = { palette: PALETTES['6'], mood: MOOD_DEFS[mood], seed: 1 };
      const last = chordFor(sec, 7);
      expect(last.root).toBe(0);
      expect(hasThird(last, PALETTES['6'].mode)).toBe(false);
    }
  });
  it('archive phrases end on the unfinished Archive cadence', () => {
    const sec = { palette: PALETTES.archive, mood: MOOD_DEFS.archive, seed: 3 };
    expect(chordFor(sec, 7).kind).toBe('add2no3');
    expect(chordFor(sec, 15).kind).toBe('add2no3');
  });
});

describe('stings', () => {
  it('composes every sting in every palette', () => {
    for (const name of STINGS) {
      for (const id of Object.keys(PALETTES)) {
        const s = composeSting(name, { palette: PALETTES[id], tempo: PALETTES[id].tempo, tier: 2 });
        expect(s.events.length).toBeGreaterThan(0);
        expect(s.dur).toBeGreaterThan(0.5);
        expect(s.duck).toBeGreaterThan(0);
        expect(s.duck).toBeLessThanOrEqual(1);
        for (const e of s.events) expect(Number.isFinite(e.midi) && e.t >= 0).toBe(true);
      }
    }
  });
  it('only the Viva pass sounds a perfect cadence with a raised leading note and a major third', () => {
    const P = PALETTES.viva;
    const s = composeSting('viva-pass', { palette: P, tempo: P.tempo });
    const tonicPc = P.root % 12;
    const dom = s.events.filter((e) => e.t === 0 && e.voice === 'strings').map((e) => (e.midi - tonicPc + 120) % 12);
    expect(dom).toContain(11); // leading note
    const fin = finalSonority(s).map((pc) => (pc - tonicPc + 12) % 12);
    expect(fin).toContain(4); // major third (a Picardy third in a minor key)
    expect(fin).toContain(0);
    // the Viva-fail sting stays unresolved: no third
    const f = finalSonority(composeSting('viva-fail', { palette: P, tempo: P.tempo })).map((pc) => (pc - tonicPc + 12) % 12);
    expect(f).not.toContain(3);
    expect(f).not.toContain(4);
  });
});

describe('voice budget', () => {
  it('caps concurrency and favours important parts', () => {
    const b = new VoiceBudget(4);
    for (let i = 0; i < 4; i++) expect(b.admit(0, 10, 1)).toBe(true);
    expect(b.admit(0, 10, 1)).toBe(false);
    expect(b.admit(0, 10, 0)).toBe(false); // texture is dropped first
    expect(b.admit(0, 10, 2)).toBe(true); // a pad note may exceed the cap a little
    expect(b.admit(11, 12, 0)).toBe(true); // earlier notes have ended
  });
});
