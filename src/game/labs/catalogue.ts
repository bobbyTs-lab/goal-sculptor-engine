/**
 * Every lab, and which chapters surface it. Free of React so tests and the integrator
 * can import it cheaply.
 */
import type { DigSite, Dataset, LabEntry, SimModel } from "./types";
import { SHELTER } from "./dig/sites/shelter";
import { TELL } from "./dig/sites/tell";
import { ZIMBABWE } from "./dig/sites/zimbabwe";
import { INDUSTRIAL } from "./sim/industrial";
import { GRAIN } from "./sim/grain";
import { PLAGUE } from "./sim/plague";
import { DATASETS } from "./data/datasets";

export const SITES: DigSite[] = [SHELTER, TELL, ZIMBABWE];
export const MODELS: SimModel[] = [GRAIN, PLAGUE, INDUSTRIAL];
export { DATASETS };

export const siteById = (id: string) => SITES.find((s) => s.id === id);
export const modelById = (id: string) => MODELS.find((m) => m.id === id);
export const datasetById = (id: string) => DATASETS.find((d) => d.id === id);

function entries(): LabEntry[] {
  return [
    ...SITES.map(
      (s): LabEntry => ({
        kind: "dig",
        id: s.id,
        title: s.title,
        blurb: s.kicker,
        overlay: { kind: "module", id: "lab-dig", props: { site: s.id } },
      }),
    ),
    ...MODELS.map(
      (m): LabEntry => ({
        kind: "sim",
        id: m.id,
        title: m.title,
        blurb: m.kicker,
        overlay: { kind: "module", id: "lab-sim", props: { model: m.id } },
      }),
    ),
    ...DATASETS.map(
      (d): LabEntry => ({
        kind: "data",
        id: d.id,
        title: d.title,
        blurb: d.kicker,
        overlay: { kind: "module", id: "lab-data", props: { dataset: d.id } },
      }),
    ),
  ];
}

/** All labs. */
export function allLabs(): LabEntry[] {
  return entries();
}

/**
 * Labs that belong in a chapter (Age number 1–12). Each entry carries the exact overlay
 * request to open it: game.openOverlay(entry.overlay).
 */
export function labsForAge(ageNum: number): LabEntry[] {
  const ages = new Map<string, number[]>([
    ...SITES.map((s) => [`dig:${s.id}`, s.ages] as const),
    ...MODELS.map((m) => [`sim:${m.id}`, m.ages] as const),
    ...DATASETS.map((d) => [`data:${d.id}`, d.ages] as const),
  ]);
  return entries().filter((e) =>
    (ages.get(`${e.kind}:${e.id}`) || []).includes(ageNum),
  );
}
