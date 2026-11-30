import type { Investigation } from './types';

/** Every investigation, auto-discovered from content/*.ts (one per Age), ordered by Age. */
const mods = import.meta.glob<{ default: Investigation }>('./content/*.ts', { eager: true });
export const INVESTIGATIONS: Investigation[] = Object.values(mods)
  .map((m) => m.default)
  .filter(Boolean)
  .sort((a, b) => a.age - b.age);

export const investigationFor = (age: number) => INVESTIGATIONS.find((q) => q.age === age);
export const investigationById = (id: string) => INVESTIGATIONS.find((q) => q.id === id);
