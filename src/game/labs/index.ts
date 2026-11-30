/**
 * CHRONICLE v4 laboratories: archaeology, simulations and quantitative history.
 *
 * Importing this module registers four overlays:
 * - 'labs'      the hub (props.age: optional chapter number to feature its labs)
 * - 'lab-dig'   an excavation (props.site: 'shelter' | 'tell' | 'zimbabwe')
 * - 'lab-sim'   a simulation (props.model: 'grain' | 'plague' | 'industrial')
 * - 'lab-data'  a dataset (props.dataset: 'divergence' | 'medieval' | 'wrecks' | 'prices')
 *
 * Integration: game.openOverlay({ kind: 'module', id: 'labs', props: { age } }), or use
 * labsForAge(n) to list a chapter's labs with ready-made overlay requests, and
 * onLabEvent(fn) to receive learning events. Progress is saved under save.ext.labs.
 */
import { createElement } from "react";
import { registerOverlay, type ModuleOverlayProps } from "../ui/registry";
import { LabsHub, LabView } from "./ui/LabsHub";
import "./ui/labs.css";

export { labsForAge, allLabs, SITES, MODELS, DATASETS } from "./catalogue";
export { onLabEvent, type LabEvent } from "./events";
export { labsSave, labsSummary } from "./progress";
export type { LabEntry } from "./types";

registerOverlay("labs", ({ game, done, props }: ModuleOverlayProps) =>
  createElement(LabsHub, {
    game,
    done,
    age: typeof props?.age === "number" ? props.age : undefined,
  }),
);
registerOverlay("lab-dig", ({ game, done, props }: ModuleOverlayProps) =>
  createElement(LabView, {
    game,
    entry: { kind: "dig", id: String(props?.site ?? "shelter") },
    onClose: () => done(false),
  }),
);
registerOverlay("lab-sim", ({ game, done, props }: ModuleOverlayProps) =>
  createElement(LabView, {
    game,
    entry: { kind: "sim", id: String(props?.model ?? "grain") },
    onClose: () => done(false),
  }),
);
registerOverlay("lab-data", ({ game, done, props }: ModuleOverlayProps) =>
  createElement(LabView, {
    game,
    entry: { kind: "data", id: String(props?.dataset ?? "divergence") },
    onClose: () => done(false),
  }),
);
