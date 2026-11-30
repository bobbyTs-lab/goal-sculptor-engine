/**
 * Learning events from the labs. The integrator wires these to the learning model
 * (spaced review, skill statistics, the Atlas) with onLabEvent(fn).
 */
import type { SkillId } from "../content/types";
import type { LabKind } from "./types";

export type LabEvent =
  | { type: "open"; lab: LabKind | "hub"; id?: string }
  /** A constructed judgement: right or wrong, with the skill it exercises. */
  | {
      type: "judgement";
      lab: LabKind;
      id: string;
      step: string;
      ok: boolean;
      skill: SkillId;
      detail?: string;
    }
  /** Calibrated certainty against an evidence-weighted band (0–100). */
  | {
      type: "calibration";
      lab: LabKind;
      id: string;
      claim: string;
      given: number;
      band: [number, number];
      ok: boolean;
    }
  /** A prediction made before running a model or reading a chart. */
  | {
      type: "prediction";
      lab: LabKind;
      id: string;
      prediction: string;
      outcome: string;
      matched: boolean;
    }
  /** A free-text reflection or write-up (stored locally; the integrator may send it to an examiner). */
  | { type: "writing"; lab: LabKind; id: string; step: string; text: string }
  /** Context lost through the player's own excavation, or through looting. */
  | {
      type: "context-loss";
      lab: "dig";
      id: string;
      context: string;
      cause: "mis-dig" | "looted";
    }
  | { type: "stage"; lab: LabKind; id: string; stage: string }
  | { type: "complete"; lab: LabKind; id: string; score: number };

type Listener = (e: LabEvent) => void;
const listeners = new Set<Listener>();

/** Subscribe to lab events. Returns an unsubscribe function. */
export function onLabEvent(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function emitLab(e: LabEvent) {
  for (const fn of listeners) {
    try {
      fn(e);
    } catch {
      /* a listener's failure must not break the lab */
    }
  }
}
