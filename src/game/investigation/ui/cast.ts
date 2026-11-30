/**
 * The Archive's recurring cast (fictional; see docs/CHRONICLE-V4.md) and the
 * speaker lookup used by dialogue, the seminar and the epilogue.
 */
import type { Look } from '../../content/types';
import type { Character, Investigation } from '../types';
import { paintOwlPortrait } from '../../engine/sprites';
import { portraitFor } from '../../ui/portraits';

export interface CastMember {
  id: string;
  name: string;
  school: string;
  look: Look;
}

export const ARCHIVE_CAST: CastMember[] = [
  { id: 'vance', name: 'Teodor Vance', school: 'Rival reader · quantitative', look: { skin: '#f0c8a0', robe: '#2a3a5a', trim: '#c8d8f0', hair: '#4a3020', hat: 'none', prop: 'book' } },
  { id: 'okafor', name: 'Dr Amara Okafor', school: 'Economic history', look: { skin: '#8a5a3a', robe: '#5a3a1a', trim: '#e8c060', hair: '#1a1418', hat: 'wrap', prop: 'none' } },
  { id: 'tavernier', name: 'Prof. Lucien Tavernier', school: 'Institutional and political history', look: { skin: '#e0b48f', robe: '#4a2a30', trim: '#d8c8a8', hair: '#c8c4c0', hat: 'none', prop: 'none', elder: true } },
  { id: 'sato', name: 'Dr Hana Sato', school: 'Archaeology', look: { skin: '#f0c8a0', robe: '#3a4a2a', trim: '#c8a060', hair: '#1a1418', hat: 'brimmed', prop: 'pick' } },
  { id: 'wren', name: 'Tobias Wren', school: 'Method and uncertainty', look: { skin: '#e0b48f', robe: '#2a2a3a', trim: '#a8a0c0', hair: '#2a1a10', hat: 'none', prop: 'quill' } },
  { id: 'provost', name: 'Provost Celestine Abara', school: 'Head of the Council', look: { skin: '#a87050', robe: '#3a2a4a', trim: '#e8c060', hair: '#1a1418', hat: 'none', prop: 'none' } },
  { id: 'halvorsen', name: 'Dr Yusra Halvorsen', school: 'Reconstruction (late)', look: { skin: '#c89070', robe: '#3a4a3a', trim: '#e8c060', hair: '#c8c4c0', hat: 'scarf', prop: 'quill', elder: true } },
];

const surname = (s: string) => s.toLowerCase().replace(/[^a-z ]/g, ' ').trim().split(/\s+/).pop() || '';

/** Find a cast member by id ('wren', 'p-archive-wren', 'cast-wren') or by name. */
export function castMember(who: string): CastMember | undefined {
  const w = who.toLowerCase();
  return ARCHIVE_CAST.find((c) => c.id === w || w.endsWith(`-${c.id}`) || w.includes(surname(c.name)));
}

let owl = '';
function owlPortrait(): string {
  if (owl) return owl;
  try {
    owl = paintOwlPortrait().toCanvas().toDataURL();
  } catch {
    owl = '';
  }
  return owl;
}

/** A pixel portrait as a data URL, or '' where canvas is unavailable (tests). */
export function safePortrait(name: string, look?: Look): string {
  try {
    return portraitFor(name, look);
  } catch {
    return '';
  }
}

export interface Speaker {
  kind: 'character' | 'cast' | 'minerva' | 'player' | 'narrator' | 'other';
  name: string;
  role?: string;
  portrait: string;
  /** For characters: an imagined composite, not a real person. */
  composite?: boolean;
  character?: Character;
}

export function speakerOf(q: Investigation | undefined, who: string): Speaker {
  const w = (who || '').trim();
  if (!w || w === 'narrator') return { kind: 'narrator', name: '', portrait: '' };
  if (w === 'player' || w === 'you') return { kind: 'player', name: 'You', portrait: '' };
  if (w.toLowerCase() === 'minerva') return { kind: 'minerva', name: 'Minerva', role: 'Keeper of the reading room', portrait: owlPortrait() };
  const ch = q?.characters.find((c) => c.id === w);
  if (ch) return { kind: 'character', name: ch.name, role: ch.role, portrait: safePortrait(ch.name, ch.look), composite: ch.composite, character: ch };
  const cm = castMember(w);
  if (cm) return { kind: 'cast', name: cm.name, role: cm.school, portrait: safePortrait(cm.name, cm.look) };
  return { kind: 'other', name: w, portrait: safePortrait(w) };
}
