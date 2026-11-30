/**
 * CHRONICLE v4 — the historical atlas: data schema.
 *
 * Every feature is an approximation with a date range, a confidence and at
 * least one citation (keys into BIB, ./bib.ts). Polities are soft regions —
 * a centre, a radius and an uncertainty halo, optionally with a few lobes —
 * never crisp borders: the atlas must not draw lines that the evidence does
 * not draw.
 *
 * Years are astronomical-style integers: negative = BCE (so -2500 is
 * 2500 BCE), positive = CE. Deep-time dates in years BP are converted with
 * BP 0 = 1950 CE (see bp()).
 */
import type { ClaimStatus } from '../investigation/types';

export type LayerId = 'polities' | 'cities' | 'routes' | 'migrations' | 'diffusion' | 'agriculture' | 'exploration' | 'infrastructure' | 'environment';

export type RegionId = 'africa' | 'west-asia' | 'europe' | 'south-asia' | 'central-asia' | 'east-asia' | 'southeast-asia' | 'oceania' | 'americas' | 'global';

export type Confidence = 'high' | 'medium' | 'low';

/** How a feature's label relates to its own time. */
export type Naming =
  /** A name its own people or contemporaries used. */
  | 'period'
  /** A later name for the place, used for orientation ("the region later called …"). */
  | 'later'
  /** A modern scholars' label (e.g. "Harappan", "Byzantine", "Beringia"). */
  | 'scholarly';

export interface Period {
  id: string;
  /** Position on the slider, 1-based. */
  num: number;
  /** The Age (I–XII) this period belongs to. */
  age: number;
  /** The snapshot year: polities and cities shown are those alive in this year. */
  year: number;
  /** The window for movements (routes, migrations, diffusion, voyages). */
  from: number;
  to: number;
  /** Display date, e.g. "c. 21,000 BP". */
  when: string;
  label: string;
  blurb: string;
  /** Sea level and ice drawn on the base map. */
  sea: 'modern' | 'low' | 'lgm' | 'early-holocene';
  ice: 'none' | 'lgm' | 'late-glacial';
  /** The African Humid Period: a grassland Sahara with lakes. */
  greenSahara?: boolean;
  /** A colour mixed into land and sea to give each period its own light. */
  tint: string;
}

interface Base {
  id: string;
  layer: LayerId;
  name: string;
  /**
   * A shorter map label for small scales, used only when the full name will
   * not fit (for example "Harappan" for "Harappan (Indus) civilisation"). The
   * full name is always shown in the side panel.
   */
  short?: string;
  naming: Naming;
  /** What the people of the time called it, or why the label is later. */
  nameNote?: string;
  from: number;
  to: number;
  /** Human-readable dates, e.g. "c. 1250–1450". */
  when: string;
  summary: string;
  /** How firmly the record supports the feature as drawn. */
  status: ClaimStatus;
  /** What is disputed or uncertain (shown with hatching and in the legend). */
  dispute?: string;
  /** Keys into BIB. At least one. */
  sources: string[];
  region: RegionId;
  /** Knowledge-graph node ids this feature illuminates. */
  nodes?: string[];
}

export interface Lobe {
  lon: number;
  lat: number;
  radiusKm: number;
}

/** A polity, culture or language region: a soft blob, never a border. */
export interface Polity extends Base {
  layer: 'polities';
  kind: 'state' | 'empire' | 'city-states' | 'confederation' | 'culture' | 'population' | 'language' | 'religion';
  lon: number;
  lat: number;
  radiusKm: number;
  /** Width of the halo: how far the region's edge might plausibly lie from where it is drawn. */
  uncertaintyKm: number;
  /** Extra soft lobes that give the region its rough shape. */
  lobes?: Lobe[];
  /** A sea-based power: drawn over water as well as land. */
  maritime?: boolean;
}

export interface PopEstimate {
  year: number;
  low: number;
  high: number;
  sources: string[];
  note?: string;
}

export interface City extends Base {
  layer: 'cities';
  lon: number;
  lat: number;
  estimates: PopEstimate[];
  /** Why no estimate is given, when none is defensible. */
  noEstimate?: string;
  /** Names over time, oldest first: each applies until `until` (exclusive). */
  names?: { until: number; name: string; note?: string }[];
}

export type Pt = [number, number];

/** Routes, migrations, diffusion, voyages and infrastructure: polylines (a single point for a site). */
export interface PathFeature extends Base {
  layer: 'routes' | 'migrations' | 'diffusion' | 'exploration' | 'infrastructure';
  path: Pt[];
  /** Further polylines belonging to the same feature. Longitudes may run past ±180 to cross the Pacific. */
  branches?: Pt[][];
  kind: 'land' | 'sea' | 'river' | 'mixed';
  confidence: Confidence;
  /** diffusion: what moved; infrastructure: what was built. */
  what?: 'technology' | 'religion' | 'crop' | 'animal' | 'disease' | 'idea' | 'writing' | 'road' | 'canal' | 'wall' | 'rail' | 'cable' | 'shipping';
}

export interface AgriOrigin extends Base {
  layer: 'agriculture';
  lon: number;
  lat: number;
  radiusKm: number;
  crops: string[];
  /** Is this an independent centre of domestication? */
  independent: 'yes' | 'probable' | 'debated';
}

/** Ice sheets, exposed shelves, green deserts: drawn into the base map and listed like any feature. */
export interface EnvFeature extends Base {
  layer: 'environment';
  lon: number;
  lat: number;
  radiusKm: number;
  uncertaintyKm: number;
  env: 'ice' | 'shelf' | 'green' | 'lake';
  /** Periods (ids) in which the base map draws it. */
  periods: string[];
}

export type Feature = Polity | City | PathFeature | AgriOrigin | EnvFeature;

/** A set question the atlas answers by arranging itself. */
export interface AtlasQuestion {
  id: string;
  title: string;
  prompt: string;
  /** One period, or two to compare. */
  periods: string[];
  layers: LayerId[];
  /** Feature ids to highlight. */
  highlight: string[];
  /** Short paragraphs: what the map shows. */
  reading: string[];
  /** The trap this question invites (e.g. simultaneity is not connection). */
  caution: string;
  sources: string[];
  nodes?: string[];
  /** Map view to centre on. */
  view?: string;
}

/** Convert years BP (before 1950) to the atlas's year scale. */
export const bp = (yearsBP: number) => 1950 - yearsBP;
