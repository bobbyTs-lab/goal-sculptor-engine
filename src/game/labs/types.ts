/**
 * CHRONICLE v4 — laboratory schema.
 *
 * Three playable laboratories sit beside the investigations:
 * - the dig (lab-dig): survey, excavation by context, recording, a Harris matrix,
 *   finds, dating, analysis, conservation, a looted find and a write-up;
 * - simulations (lab-sim): small explanatory models with presets for rival interpretations;
 * - quantitative history (lab-data): real datasets with provenance, and labelled simulated ones.
 *
 * Every site, model and dataset carries a label saying what kind of thing it is,
 * and citations to real works. The validator (validate.ts) enforces both.
 */

import type { Citation, ClaimStatus } from "../investigation/types";
import type { SkillId } from "../content/types";
import type { CurveId } from "./calib/calibrate";

export type LabKind = "dig" | "sim" | "data";

export interface LabCitation extends Citation {
  /** Local key used by claims, e.g. 'chirikure2013'. */
  key: string;
  /** Data licence, for datasets. */
  licence?: string;
  /** DOI or stable identifier, when known. */
  doi?: string;
}

/** One historical statement the lab makes, traced to scholarship. */
export interface LabClaim {
  id: string;
  text: string;
  status: ClaimStatus;
  /** Citation keys. */
  cites: string[];
  note?: string;
}

/** What the player is looking at. Shown on screen, never hidden. */
export interface LabLabel {
  kind:
    | "teaching-reconstruction"
    | "simplified-model"
    | "real-data"
    | "simulated-data";
  text: string;
}

/* ================================ the dig ================================ */

/** Calendar handling. Internally every date is cal BP (years before AD 1950; larger is older). */
export type DateStyle = "bp" | "bcad";

export type Texture =
  | "sand"
  | "silty sand"
  | "silt"
  | "clayey silt"
  | "clay"
  | "loam"
  | "ash"
  | "rubble"
  | "calcite";
export type Compaction = "loose" | "friable" | "firm" | "compact" | "hard";
export type Inclusion =
  | "charcoal"
  | "burnt bone"
  | "animal bone"
  | "shell"
  | "limestone"
  | "flint"
  | "ochre"
  | "mudbrick"
  | "ash lenses"
  | "pottery"
  | "plant temper"
  | "granite"
  | "daga"
  | "roots"
  | "modern debris";

export type CtxKind =
  | "topsoil"
  | "layer"
  | "occupation"
  | "fill"
  | "cut"
  | "structure"
  | "floor"
  | "hearth"
  | "flowstone"
  | "collapse"
  | "natural"
  | "disturbance";

/**
 * Stratigraphic relation, read "this context <t> <of>". Every type means "this is later".
 * 'abuts': built or laid up against (a floor against a wall, a midden against a wall).
 */
export interface Rel {
  t: "above" | "cuts" | "fills" | "abuts";
  of: string;
}

export type Shape =
  /** A layer; top and base are fractions of the section depth at its left and right edges. */
  | { s: "band"; top: [number, number]; base: [number, number] }
  /** A cut feature and its fill; x as fractions of section width. */
  | {
      s: "pit";
      x0: number;
      x1: number;
      top: number;
      base: number;
      lean?: number;
    }
  /** A wall, block or crust. */
  | {
      s: "block";
      x0: number;
      x1: number;
      top: number;
      base: number;
      pattern?: "brick" | "herringbone" | "stone" | "flow";
    };

export interface Colour {
  name: string;
  hex: string;
  munsell?: string;
}

export type Material =
  | "stone"
  | "bone"
  | "antler"
  | "shell"
  | "pottery"
  | "clay"
  | "metal"
  | "glass"
  | "ivory"
  | "soapstone";

export interface TypeDef {
  id: string;
  label: string;
  material: Material;
  /** Production span, cal BP (from is older). */
  from: number;
  to: number;
  note: string;
}

export interface Find {
  id: string;
  /** What the player sees and handles. */
  look: string;
  material: Material;
  /** TypeDef id. */
  type: string;
  func: string;
  /** Truth: the find is older than its context (redeposited). */
  residual?: boolean;
  /** Truth: the find is younger than its context (fell or was carried in). */
  intrusive?: boolean;
  /** Explanation shown after classification. */
  note?: string;
}

export interface Context {
  id: string;
  unit: string;
  kind: CtxKind;
  /** Interpretive name, revealed once recorded. */
  name: string;
  /** What the exposed surface looks like in plan: the cue for digging order. */
  plan: string;
  /** What the deposit is like in the hand: the cue for recording. */
  feel: string;
  colour: Colour;
  texture: Texture;
  compaction: Compaction;
  inclusions: Inclusion[];
  rel: Rel[];
  /** The same deposit in another unit. */
  sameAs?: string;
  days: number;
  finds: Find[];
  shape: Shape;
  /** Conservation dilemma raised when this context is exposed. */
  dilemma?: string;
  /** Hana Sato's comment once the sheet is checked. */
  note: string;
}

export interface Unit {
  id: string;
  label: string;
  where: string;
  size: string;
  /** Supervisor's trench: always opened. */
  fixed?: boolean;
  contexts: Context[];
}

export interface SurveyCandidate {
  id: string;
  label: string;
  /** Grid position on the survey map (0..1). */
  x: number;
  y: number;
  surface: string;
  topo: string;
  geophys: string;
  /** Unit opened here, if any. */
  unit: string;
  /** Hana Sato's verdict after excavation. */
  verdict: string;
  /** How much the location repays digging, 0–3 (for feedback only). */
  value: number;
}

export interface SurveyMap {
  /** Terrain generator. */
  terrain: "shelter" | "tell" | "hill";
  /** Surface-find scatter centres (x, y, strength), 0..1 coordinates. */
  scatter: [number, number, number][];
  /** Geophysical anomalies (x, y, radius, strength); negative strength = low reading. */
  anomalies: [number, number, number, number][];
}

export interface Sample {
  id: string;
  context: string;
  material: string;
  method: "radiocarbon" | "osl" | "tl" | "useries";
  lab: string;
  /** Radiocarbon: conventional age BP and 1-sigma. */
  c14?: [number, number];
  /** Luminescence or U-series: years before present and 1-sigma. */
  age?: [number, number];
  curve?: CurveId;
  /** The context whose age this sample constrains. */
  constrains: string;
  /** Truth: what the result tells us about that context. */
  kind: "event" | "min" | "max";
  why: string;
}

export interface EnvStatement {
  text: string;
  truth: "supports" | "contradicts" | "silent";
  why: string;
}

export interface EnvPanel {
  id: string;
  kind: "pollen" | "phytolith" | "bone" | "charcoal";
  title: string;
  /** Always shown: these numbers are composite teaching data. */
  label: string;
  /** Column order: contexts. */
  columns: string[];
  rows: { label: string; values: number[] }[];
  unit: string;
  statements: EnvStatement[];
}

export interface Fragment {
  id: string;
  look: string;
  fabric: string;
  decoration: string;
  part: "rim" | "body" | "base";
  belongs: boolean;
  why: string;
}

export interface Reconstruction {
  title: string;
  context: string;
  intro: string;
  fragments: Fragment[];
  /** A measurement made on the reconstructed object. */
  measure: {
    prompt: string;
    choices: number[];
    answer: number;
    unit: string;
    why: string;
    /** Rim chart: degrees of rim circumference preserved (pots only). */
    arc?: number;
  };
  result: string;
}

export interface SpatialTask {
  intro: string;
  /** Find counts per unit. */
  counts: { label: string; byUnit: Record<string, number> }[];
  /** Cross-unit equivalences to identify. */
  sameAs: { ctx: string; answer: string; why: string }[];
  /** needs: units that must be open for the statement to be judged at all. */
  statements: {
    text: string;
    truth: "supported" | "not-supported" | "cannot-tell";
    why: string;
    needs?: string[];
  }[];
}

export interface DilemmaOption {
  id: string;
  label: string;
  /** Extra days the decision costs, beyond digging any context it allows. */
  days: number;
  gains: string;
  loses: string;
  consequence: string;
  /** Contexts recorded and left standing (preserved in situ). */
  preserve?: string[];
  /** Contexts that can no longer be reached this season. */
  blocks?: string[];
  /** Samples that cannot now be taken. */
  dropSamples?: string[];
}

export interface Dilemma {
  id: string;
  title: string;
  context: string;
  /** When the dilemma is raised. Default: as soon as `context` is visible. */
  trigger?: { ctx: string; when: "visible" | "dug" };
  situation: string;
  options: DilemmaOption[];
  principle: string;
  cites: string[];
}

export interface LootedFind {
  title: string;
  object: string;
  arrival: string;
  /** 'composite' objects are teaching inventions; 'historical' are real cases. */
  authenticity: "composite" | "historical";
  tests: { tool: string; inSitu: string; looted: string }[];
  reflection: string;
  cites: string[];
}

export interface Interpretation {
  id: string;
  text: string;
  /** Evidence-weighted defensible certainty band, percent. */
  band: [number, number];
  forIt: string;
  against: string;
}

export interface DigSite {
  id: string;
  title: string;
  kicker: string;
  place: string;
  period: string;
  label: LabLabel;
  summary: string;
  ages: number[];
  dateStyle: DateStyle;
  /** Calibration curve appropriate to the site's hemisphere. */
  curve: CurveId;
  /** Days in the season. */
  season: number;
  citations: LabCitation[];
  claims: LabClaim[];
  survey: {
    intro: string;
    map: SurveyMap;
    /** Days for each survey layer: surface collection, topography, geophysics. */
    cost: { surface: number; topo: number; geophys: number };
    candidates: SurveyCandidate[];
    /** How many extra units may be opened. */
    pick: number;
  };
  units: Unit[];
  types: TypeDef[];
  functions: string[];
  samples: Sample[];
  env: EnvPanel[];
  recon: Reconstruction;
  spatial: SpatialTask;
  dilemmas: Dilemma[];
  looted: LootedFind;
  interpretation: {
    question: string;
    options: Interpretation[];
    prompt: string;
  };
}

/* ============================== simulations ============================== */

export interface SimParam {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: string;
  /** Discrete choices, indexed by value (min..max). */
  options?: string[];
  /** What the lever stands for, in words. */
  help: string;
}

export interface SimSeries {
  id: string;
  label: string;
  /** y values aligned with the run's x axis. */
  y: number[];
}

export interface SimRun {
  x: number[];
  series: SimSeries[];
  /** Headline numbers for the comparison panel. */
  stats: Record<string, number>;
}

export interface SimPreset {
  id: string;
  label: string;
  /** Whose interpretation this encodes, in one line. */
  school: string;
  values: Record<string, number>;
  /** Region variants under this interpretation (e.g. Britain, Low Countries, Yangzi delta). */
  regions?: Record<string, Record<string, number>>;
  cites: string[];
}

export interface FactInput {
  current: SimRun;
  values: Record<string, number>;
  regions?: Record<string, SimRun>;
}

/** Something that actually happened, stated so that a run can be compared with it. */
export interface StylisedFact {
  id: string;
  text: string;
  status: ClaimStatus;
  cites: string[];
  /** true/false: consistent or not; null: this model cannot speak to it. */
  test: (r: FactInput) => boolean | null;
}

export interface SimStep {
  kind: "question" | "predict" | "run" | "compare" | "reflect";
  title: string;
  text: string;
  /** Speaker for the step's framing (fictional cast). */
  who?: string;
  preset?: string;
  /** predict: choices, each a change applied to the preset; the model decides which is right. */
  choices?: { id: string; text: string; apply?: Record<string, number> }[];
  /** predict: the stat to compare, and whether the biggest or smallest value wins. */
  metric?: string;
  goal?: "max" | "min";
  /** predict: alternatively, a function naming the right choice from runs. */
  judge?: (
    run: (v: Record<string, number>) => SimRun,
    preset: SimPreset,
  ) => string;
  /** compare: presets to try. */
  presets?: string[];
  /** reflect: limits the player can name; each has a response. */
  limits?: { id: string; text: string; response: string }[];
}

export interface SimChart {
  title: string;
  series: string[];
  /** Which series to compare across regions when a preset defines them (default: the first). */
  regionSeries?: string;
  yLabel: string;
  yMin?: number;
  yMax?: number;
}

export interface SimRecord {
  title: string;
  note: string;
  series: { label: string; points: [number, number][] }[];
  cites: string[];
}

export interface SimModel {
  id: string;
  title: string;
  kicker: string;
  label: LabLabel;
  ages: number[];
  summary: string;
  params: SimParam[];
  defaults: Record<string, number>;
  presets: SimPreset[];
  run: (values: Record<string, number>) => SimRun;
  charts: SimChart[];
  /** Real data or stylised facts drawn as their own chart: what occurred. */
  record?: SimRecord;
  regionLabels?: Record<string, string>;
  /** The four things every model must keep apart. */
  occurred: StylisedFact[];
  model: string[];
  counterfactuals: string[];
  assumptions: string[];
  investigation: SimStep[];
  citations: LabCitation[];
  skill: SkillId;
}

/* ============================ quantitative data ============================ */

export interface DataControl {
  id: string;
  label: string;
  help: string;
  kind: "toggle" | "slider" | "select";
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
  default: number;
}

export interface DataPlot {
  series: {
    id: string;
    label: string;
    points: [number, number | null][];
    band?: [number, number, number][];
    dashed?: boolean;
  }[];
  xLabel: string;
  yLabel: string;
  log?: boolean;
  /** Vertical markers: [x, label]. */
  marks?: [number, string][];
  note?: string;
  table?: boolean;
}

export interface DataStep {
  kind: "question" | "predict" | "explore" | "judge" | "reflect";
  title: string;
  text: string;
  who?: string;
  /** Controls the step asks the player to use. */
  uses?: string[];
  /** judge: statements to classify. */
  items?: {
    text: string;
    truth: "true" | "false" | "cannot tell";
    why: string;
  }[];
  /** predict: choices (the outcome is revealed later, not marked). */
  choices?: string[];
  reveal?: string;
}

export interface Dataset {
  id: string;
  title: string;
  kicker: string;
  label: LabLabel;
  ages: number[];
  question: string;
  summary: string;
  provenance: string;
  /** Licence for real data; for simulated data, a statement that it is simulated. */
  licence: string;
  controls: DataControl[];
  compute: (state: Record<string, number>) => DataPlot;
  lessons: string[];
  steps: DataStep[];
  citations: LabCitation[];
  claims: LabClaim[];
  skill: SkillId;
}

/* ================================ registry ================================ */

export interface LabEntry {
  kind: LabKind;
  id: string;
  title: string;
  blurb: string;
  overlay: {
    kind: "module";
    id: "lab-dig" | "lab-sim" | "lab-data";
    props: Record<string, unknown>;
  };
}
