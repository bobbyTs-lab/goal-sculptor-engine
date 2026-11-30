/**
 * Lab progress lives in the save under ext.labs (getExt), one slice per site, model and dataset.
 */
import { getExt, type SaveData } from "../state/save";

export interface SheetRecord {
  colour?: string;
  texture?: string;
  compaction?: string;
  inclusions: string[];
  kind?: string;
  /** Relations the player recorded: "above:104", "cuts:102", "fills:105", "same:202". */
  rels: string[];
  /** Fields judged right when the sheet was checked. */
  score?: number;
  checked?: boolean;
}

export interface DigState {
  /** Furthest stage unlocked (index into STAGES). */
  stage: number;
  layers: string[];
  opened: string[];
  why: string[];
  surveyDone?: boolean;
  days: number;
  dug: string[];
  /** Contexts destroyed without record by digging out of order: lost into (merged with) another. */
  mixed: { lost: string; into: string }[];
  records: Record<string, SheetRecord>;
  conservation: Record<string, string>;
  matrix?: { score: number; done: boolean };
  finds: Record<
    string,
    {
      material?: string;
      type?: string;
      func?: string;
      status?: string;
      ok?: boolean;
    }
  >;
  findsDone?: boolean;
  tpq: Record<string, string>;
  dates: Record<
    string,
    { kind?: string; range?: [number, number]; ok?: boolean }
  >;
  datingDone?: boolean;
  env: Record<string, Record<number, string>>;
  recon: { picked: string[]; rim?: number; done?: boolean };
  spatial: Record<string, string>;
  analysisDone?: boolean;
  looted: { tried: string[]; note: string; done?: boolean };
  interp: { certainty: Record<string, number>; text: string; done?: boolean };
  done?: boolean;
  score?: number;
}

export interface SimState {
  step: number;
  prediction?: string;
  matched?: boolean;
  limits: string[];
  note: string;
  runs: number;
  done?: boolean;
}

export interface DataState {
  step: number;
  answers: Record<string, string>;
  prediction?: string;
  note: string;
  done?: boolean;
}

export interface LabsSave {
  v: 1;
  dig: Record<string, DigState>;
  sim: Record<string, SimState>;
  data: Record<string, DataState>;
}

export function freshDig(): DigState {
  return {
    stage: 0,
    layers: [],
    opened: [],
    why: [],
    days: 0,
    dug: [],
    mixed: [],
    records: {},
    conservation: {},
    finds: {},
    tpq: {},
    dates: {},
    env: {},
    recon: { picked: [] },
    spatial: {},
    looted: { tried: [], note: "" },
    interp: { certainty: {}, text: "" },
  };
}

export function freshSim(): SimState {
  return { step: 0, limits: [], note: "", runs: 0 };
}

export function freshData(): DataState {
  return { step: 0, answers: {}, note: "" };
}

export function labsSave(save: SaveData): LabsSave {
  const s = getExt<LabsSave>(save, "labs", () => ({
    v: 1,
    dig: {},
    sim: {},
    data: {},
  }));
  s.dig = s.dig || {};
  s.sim = s.sim || {};
  s.data = s.data || {};
  return s;
}

export function digState(save: SaveData, id: string): DigState {
  const s = labsSave(save);
  s.dig[id] = { ...freshDig(), ...(s.dig[id] || {}) };
  return s.dig[id];
}

export function simState(save: SaveData, id: string): SimState {
  const s = labsSave(save);
  s.sim[id] = { ...freshSim(), ...(s.sim[id] || {}) };
  return s.sim[id];
}

export function dataState(save: SaveData, id: string): DataState {
  const s = labsSave(save);
  s.data[id] = { ...freshData(), ...(s.data[id] || {}) };
  return s.data[id];
}

/** Share of labs completed, for badges. */
export function labsSummary(save: SaveData): { done: number; total: number } {
  const s = labsSave(save);
  const vals = [
    ...Object.values(s.dig),
    ...Object.values(s.sim),
    ...Object.values(s.data),
  ];
  return { done: vals.filter((v) => v.done).length, total: vals.length };
}
