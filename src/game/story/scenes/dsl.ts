/** Small helpers that keep the script readable. */
import { noteText } from '../notes';
import type { Lean } from '../performance';
import type { Cond, Emotion, Line, SpeakerId } from '../types';

type More = Omit<Partial<Line>, 'who' | 'text' | 'emotion'>;

/** say(who)(text), say(who)(text, emotion), say(who)(text, emotion, more) or say(who)(text, more). */
export const say =
  (who: SpeakerId) =>
  (text: string, emotion?: Emotion | More, more: More = {}): Line => {
    if (emotion && typeof emotion === 'object') return { who, text, ...emotion } as Line;
    return { who, text, ...(emotion ? { emotion } : {}), ...more } as Line;
  };

export const N = say('narrator');
export const P = say('player');
export const MIN = say('minerva');
export const V = say('vance');
export const OK = say('okafor');
export const TAV = say('tavernier');
export const SATO = say('sato');
export const WREN = say('wren');
export const AB = say('abara');
export const RAM = say('raman');
export const MW = say('mwangi');

/** A line in Halvorsen's hand that also adds the note to the Atlas. */
export const NOTE = (id: string, more: More = {}): Line => ({ who: 'note', text: noteText(id), note: id, ...more });

/*
 * How the reader did in this scene's chapter (performance.ts), for after scenes.
 * Strong: B or better in both the seminar and the case's calibration; weak:
 * either below half. A chapter not yet played reads as FAIR.
 */
export const STRONG: Cond = { did: { standing: 'strong' } };
export const FAIR: Cond = { did: { standing: 'fair' } };
export const WEAK: Cond = { did: { standing: 'weak' } };
/** Which way the reader's misjudged certainties leaned: over-claiming, under-claiming, well calibrated ('good'). */
export const LEANED = (lean: Lean | Lean[]): Cond => ({ did: { lean } });
