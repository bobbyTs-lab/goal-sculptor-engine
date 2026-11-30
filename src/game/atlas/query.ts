/**
 * Pure atlas logic (no DOM): which features show in a period, how they are
 * named and filtered, and which population estimate applies.
 */
import type { AgriOrigin, City, EnvFeature, Feature, LayerId, PathFeature, Period, Polity, PopEstimate, RegionId } from './types';
import { POLITIES } from './data/polities';
import { CITIES } from './data/cities';
import { ROUTES, MIGRATIONS, DIFFUSION, EXPLORATION, INFRASTRUCTURE } from './data/paths';
import { AGRICULTURE, ENVIRONMENT } from './data/landscape';
import { QUESTIONS, VIEWS } from './data/questions';
import { PERIODS, periodById } from './periods';

export const FEATURES: Feature[] = [...ENVIRONMENT, ...POLITIES, ...AGRICULTURE, ...INFRASTRUCTURE, ...ROUTES, ...MIGRATIONS, ...DIFFUSION, ...EXPLORATION, ...CITIES];

const BY_ID = new Map(FEATURES.map((f) => [f.id, f]));
export const featureById = (id: string) => BY_ID.get(id);

export { PERIODS, QUESTIONS, VIEWS, periodById };

export const LAYERS: { id: LayerId; label: string; hint: string }[] = [
  { id: 'polities', label: 'Polities and regions', hint: 'States, cultures, languages and faiths as soft regions with uncertainty halos' },
  { id: 'cities', label: 'Cities', hint: 'Population estimates as ranges' },
  { id: 'routes', label: 'Trade routes', hint: 'Land, river and sea routes' },
  { id: 'migrations', label: 'Migrations', hint: 'Movements of people, forced and free' },
  { id: 'diffusion', label: 'Diffusion', hint: 'Technologies, crops, faiths, ideas and diseases' },
  { id: 'agriculture', label: 'Farming origins', hint: 'Centres of domestication' },
  { id: 'exploration', label: 'Voyages and journeys', hint: 'Maritime exploration and travellers' },
  { id: 'infrastructure', label: 'Infrastructure', hint: 'Roads, walls, canals, railways and cables' },
  { id: 'environment', label: 'Ice, sea and climate', hint: 'Ice sheets, exposed shelves, the green Sahara' },
];

export const REGIONS: { id: RegionId; label: string }[] = [
  { id: 'africa', label: 'Africa' },
  { id: 'west-asia', label: 'South-west Asia' },
  { id: 'europe', label: 'Europe' },
  { id: 'central-asia', label: 'Central Asia' },
  { id: 'south-asia', label: 'South Asia' },
  { id: 'east-asia', label: 'East Asia' },
  { id: 'southeast-asia', label: 'South-East Asia' },
  { id: 'oceania', label: 'Oceania' },
  { id: 'americas', label: 'The Americas' },
  { id: 'global', label: 'Global' },
];

export const isPath = (f: Feature): f is PathFeature => 'path' in f;
export const isPolity = (f: Feature): f is Polity => f.layer === 'polities';
export const isCity = (f: Feature): f is City => f.layer === 'cities';
export const isAgri = (f: Feature): f is AgriOrigin => f.layer === 'agriculture';
export const isEnv = (f: Feature): f is EnvFeature => f.layer === 'environment';

/** Does this feature appear in this period? */
export function visibleIn(f: Feature, p: Period): boolean {
  if (isEnv(f)) return f.periods.includes(p.id);
  if (isPolity(f)) return f.from <= p.year && f.to >= p.year;
  // cities: alive at some point in the period's window
  if (isCity(f)) return f.from <= p.to && f.to >= p.from;
  if (isAgri(f)) return f.from <= p.to;
  return f.from <= p.to && f.to >= p.from;
}

/** Agricultural origins that began within (rather than before) the period are emphasised. */
export const isNewInPeriod = (f: Feature, p: Period) => f.from >= p.from && f.from <= p.to;

export function inPeriod(p: Period, layers?: Set<LayerId>): Feature[] {
  return FEATURES.filter((f) => (!layers || layers.has(f.layer)) && visibleIn(f, p));
}

/** Disputed, uncertain or minority features are hatched on the map and flagged in the list. */
export const isContested = (f: Feature) => f.status === 'disputed' || f.status === 'uncertain' || f.status === 'minority';

/** The name a city went by in a given year. */
export function cityName(c: City, year: number): { name: string; note?: string } {
  if (!c.names) return { name: c.name, note: c.nameNote };
  for (const n of c.names) if (year < n.until) return { name: n.name, note: n.note };
  return { name: c.name, note: c.nameNote };
}

export function displayName(f: Feature, p?: Period): string {
  if (isCity(f) && p) return cityName(f, p.year).name;
  return f.name;
}

/** How a label relates to the period, in words, for the list and the detail card. */
export function namingLabel(f: Feature): string {
  if (f.naming === 'later') return 'a later name: the place or region later called this';
  if (f.naming === 'scholarly') return "a modern scholars' label, not a name used at the time";
  return 'a name used at the time';
}

/** The estimate nearest the snapshot year, if it falls in the period's window or close to the snapshot. */
export function estimateFor(c: City, p: Period): PopEstimate | undefined {
  let best: PopEstimate | undefined;
  let bd = Infinity;
  for (const e of c.estimates) {
    const d = Math.abs(e.year - p.year);
    const slack = Math.min(150, 0.6 * (p.to - p.from));
    const applies = (e.year >= p.from && e.year <= p.to) || d <= slack;
    if (d < bd && applies) {
      bd = d;
      best = e;
    }
  }
  return best;
}

const nf = new Intl.NumberFormat('en-GB');
export function fmtPop(n: number): string {
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '')} million`;
  return nf.format(Math.round(n / (n >= 1e5 ? 10000 : 1000)) * (n >= 1e5 ? 10000 : 1000));
}
export const fmtRange = (e: PopEstimate) => (e.low === e.high ? fmtPop(e.low) : `${fmtPop(e.low)}–${fmtPop(e.high)}`);

/** Case- and accent-insensitive search over names, summaries and notes. */
export function fold(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[ʿʾ'’]/g, '')
    .toLowerCase();
}

export function matches(f: Feature, q: string): boolean {
  if (!q.trim()) return true;
  const hay = fold([f.name, f.summary, f.nameNote || '', f.when, isCity(f) ? (f.names || []).map((n) => n.name).join(' ') : '', isAgri(f) ? f.crops.join(' ') : ''].join(' '));
  return fold(q)
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

export interface Filters {
  layers: Set<LayerId>;
  region?: RegionId | '';
  query?: string;
  contestedOnly?: boolean;
}

export function filtered(p: Period, fl: Filters): Feature[] {
  return inPeriod(p, fl.layers).filter((f) => (!fl.region || f.region === fl.region) && matches(f, fl.query || '') && (!fl.contestedOnly || isContested(f)));
}

/** Knowledge-graph node id → atlas features that cite it. */
export function featuresForNode(nodeId: string): Feature[] {
  return FEATURES.filter((f) => f.nodes?.includes(nodeId));
}

/** The first period in which a feature appears. */
export function firstPeriodOf(f: Feature): Period | undefined {
  return PERIODS.find((p) => visibleIn(f, p));
}

export const LAYER_NOUN: Record<LayerId, string> = {
  polities: 'Region',
  cities: 'City',
  routes: 'Route',
  migrations: 'Migration',
  diffusion: 'Diffusion',
  agriculture: 'Farming origin',
  exploration: 'Voyage',
  infrastructure: 'Infrastructure',
  environment: 'Environment',
};

export function kindLabel(f: Feature): string {
  if (isPolity(f)) return { state: 'State', empire: 'Empire', 'city-states': 'City-states', confederation: 'Confederation or alliance', culture: 'Archaeological culture', population: 'Human population', language: 'Language region', religion: 'Religious world' }[f.kind];
  if (isPath(f) && f.what) return `${LAYER_NOUN[f.layer]} · ${f.what}`;
  return LAYER_NOUN[f.layer];
}
