import { describe, expect, it } from 'vitest';
import { rng } from '../rng';
import { augment, chordDegrees, complexity, contour, degToMidi, diminish, displace, fit, fragment, hasThird, invert, midiToDeg, ornament, retrograde, sequence, totalDur, transpose, voiceChord, type Motif } from './theory';
import { MODES } from './palettes';
import { ARCHIVE, BREAKTHROUGH, DISCOVERY, UNCERTAINTY, UNCERTAIN_CADENCE, BREAKTHROUGH_CADENCE, AGE_CELLS, expertiseMotif, FINAL_EXAM } from './motifs';

const D = MODES.dorian;
const degs = (m: Motif) => m.filter((n) => !n.rest).map((n) => n.deg);

describe('pitch', () => {
  it('maps degrees to MIDI across octaves', () => {
    expect(degToMidi(60, D, 0)).toBe(60);
    expect(degToMidi(60, D, 2)).toBe(63); // Dorian minor third
    expect(degToMidi(60, D, 7)).toBe(72);
    expect(degToMidi(60, D, -1)).toBe(58);
    expect(degToMidi(60, MODES.lydian, 3)).toBe(66);
    expect(degToMidi(60, D, 3, 1)).toBe(66);
  });
  it('inverts degToMidi with midiToDeg', () => {
    for (let d = -9; d < 16; d++) expect(midiToDeg(57, MODES.aeolian, degToMidi(57, MODES.aeolian, d))).toBe(d);
  });
});

describe('motif transforms', () => {
  it('transpose shifts every degree and keeps rhythm', () => {
    const t = transpose(DISCOVERY, 2);
    expect(degs(t)).toEqual([2, 6, 7]);
    expect(totalDur(t)).toBe(totalDur(DISCOVERY));
  });
  it('inversion mirrors the contour', () => {
    expect(contour(invert(ARCHIVE))).toEqual(contour(ARCHIVE).map((x) => -x));
    expect(degs(invert(DISCOVERY))).toEqual([0, -4, -5]);
  });
  it('retrograde reverses notes with their durations', () => {
    const r = retrograde(ARCHIVE);
    expect(degs(r)).toEqual([1, 0, 2, 3, 4]);
    expect(r.map((n) => n.dur)).toEqual([4, 2, 1, 1, 2]);
  });
  it('augmentation and diminution scale time', () => {
    expect(totalDur(augment(ARCHIVE, 2))).toBe(2 * totalDur(ARCHIVE));
    expect(totalDur(diminish(ARCHIVE, 2))).toBe(totalDur(ARCHIVE) / 2);
  });
  it('fragment, sequence, fit and displace', () => {
    expect(degs(fragment(ARCHIVE, 0, 3))).toEqual([4, 3, 2]);
    expect(degs(sequence(DISCOVERY, 1, 3))).toEqual([0, 4, 5, 1, 5, 6, 2, 6, 7]);
    expect(totalDur(fit(DISCOVERY, 16))).toBe(16);
    expect(totalDur(fit(ARCHIVE, 3))).toBe(3);
    const d = displace(DISCOVERY, 1);
    expect(totalDur(d)).toBe(totalDur(DISCOVERY));
    expect(d[0].rest).toBe(true);
  });
  it('ornaments keep length and skeleton', () => {
    for (const level of [1, 2, 3]) {
      for (const m of [ARCHIVE, DISCOVERY, UNCERTAINTY, ...Object.values(AGE_CELLS)]) {
        const o = ornament(m, level, rng(level));
        expect(totalDur(o)).toBeCloseTo(totalDur(m), 6);
        // every original degree still occurs, in order
        let i = 0;
        for (const n of o) if (!n.rest && i < m.length && n.deg === m[i].deg) i++;
        expect(i).toBe(m.filter((n) => !n.rest).length);
      }
    }
  });
});

describe('motif relationships', () => {
  it('Breakthrough is Discovery answered', () => {
    expect(degs(BREAKTHROUGH).slice(0, 3)).toEqual(degs(DISCOVERY));
    expect(degs(BREAKTHROUGH).at(-1)).toBe(7); // reaches the octave
    expect(degs(DISCOVERY).at(-1)! % 7).not.toBe(0); // Discovery never comes home
  });
  it('the Archive motif never closes on the tonic', () => {
    expect(degs(ARCHIVE).at(-1)).toBe(1);
    expect(degs(ARCHIVE)).toContain(0);
  });
  it('the Final Examination joins the Archive head to Uncertainty', () => {
    expect(degs(FINAL_EXAM).slice(0, 3)).toEqual([4, 3, 2]);
    expect(degs(FINAL_EXAM).slice(-3)).toEqual(degs(UNCERTAINTY));
  });
  it('every Age has a cell', () => {
    for (let a = 1; a <= 12; a++) expect(AGE_CELLS[String(a)].length).toBeGreaterThan(2);
  });
  it('expertise grows in complexity with tier and keeps its opening', () => {
    let prev = -1;
    for (let t = 0; t <= 4; t++) {
      const m = expertiseMotif(t);
      expect(complexity(m)).toBeGreaterThan(prev);
      prev = complexity(m);
      expect(degs(m)[0]).toBe(0);
      expect(m.filter((n) => !n.rest).length).toBeGreaterThanOrEqual(t + 2);
    }
    expect(expertiseMotif(9)).toEqual(expertiseMotif(4));
  });
});

describe('chords', () => {
  it('builds diatonic chords in any mode', () => {
    // C Dorian tonic triad is minor: C Eb G
    const pcs = chordDegrees({ root: 0, kind: 'triad' }, D).map((d) => degToMidi(60, D, d) % 12);
    expect(pcs).toEqual([0, 3, 7]);
    // Lydian II is major
    const ii = chordDegrees({ root: 1, kind: 'triad' }, MODES.lydian).map((d) => degToMidi(60, MODES.lydian, d) % 12);
    expect(ii).toEqual([2, 6, 9]);
    // pentatonic chords stay inside the scale
    for (let r = 0; r < 5; r++) {
      for (const d of chordDegrees({ root: r, kind: 'triad' }, MODES.pentatonic)) expect(MODES.pentatonic).toContain(degToMidi(0, MODES.pentatonic, d) % 12);
    }
  });
  it('Uncertainty resolves only partly: tonic bass, no third, top voice off the tonic', () => {
    for (const mode of [D, MODES.aeolian, MODES.ionian, MODES.hijaz, MODES.lydian]) {
      const [sus, end] = UNCERTAIN_CADENCE;
      expect(sus.kind).toBe('sus4');
      expect(end.root).toBe(0);
      expect(hasThird(end, mode)).toBe(false);
      const v = voiceChord(end, 60, mode, 52, 76);
      expect(v[v.length - 1] % 12).not.toBe(0);
    }
  });
  it('Breakthrough resolves fully: ends on the tonic with its third', () => {
    const last = BREAKTHROUGH_CADENCE.at(-1)!;
    expect(last.root).toBe(0);
    expect(hasThird(last, D)).toBe(true);
  });
  it('voice leading stays in range and moves smoothly', () => {
    let prev: number[] | undefined;
    for (const root of [0, 3, 4, 0, 5, 6, 0]) {
      const v = voiceChord({ root, kind: 'add9' }, 60, D, 50, 78, prev);
      expect(Math.min(...v)).toBeGreaterThanOrEqual(50);
      expect(Math.max(...v)).toBeLessThanOrEqual(78);
      if (prev) {
        const moved = v.reduce((s, n, i) => s + Math.abs(n - [...prev!].sort((a, b) => a - b)[Math.min(i, prev!.length - 1)]), 0);
        expect(moved / v.length).toBeLessThan(5);
      }
      prev = v;
    }
  });
});
