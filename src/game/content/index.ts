import type { Age, Viva } from './types';

// Every file in ./ages exporting an `Age` is picked up automatically.
const modules = import.meta.glob('./ages/*.ts', { eager: true }) as Record<string, Record<string, unknown>>;

function isAge(v: unknown): v is Age {
  return !!v && typeof v === 'object' && 'stations' in (v as object) && 'num' in (v as object);
}

export const AGES: Age[] = Object.values(modules)
  .flatMap((m) => Object.values(m).filter(isAge))
  .sort((a, b) => a.num - b.num);

const vivaModules = import.meta.glob('./viva.ts', { eager: true }) as Record<string, { viva?: Viva }>;
export const VIVA: Viva | undefined = Object.values(vivaModules)[0]?.viva;

export function ageById(id: string): Age | undefined {
  return AGES.find((a) => a.id === id);
}
