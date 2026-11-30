import { describe, expect, it } from "vitest";
import { validateLabs } from "./validate";
import { SITES, MODELS, DATASETS, labsForAge, allLabs } from "./catalogue";
import {
  calibrate,
  envelope,
  curveAt,
  calLabel,
  fmtRange,
  rangeMatches,
} from "./calib/calibrate";
import {
  closure,
  compareMatrix,
  findCycle,
  laterStillPresent,
  mergeVictim,
  reduce,
  tpq,
  trueTpq,
  truthEdges,
  visible,
  calibrationScore,
  levels,
} from "./dig/strat";
import { runIndustrial, INDUSTRIAL } from "./sim/industrial";
import { runGrain, GRAIN } from "./sim/grain";
import { runPlague, PLAGUE } from "./sim/plague";
import {
  correlation,
  movingAverage,
  withGaps,
  wreckCounts,
  simulateWrecks,
  basketIndex,
  PRICE_YEARS,
  growth,
} from "./data/datasets";
import { MPD_DIVERGENCE, MPD_MEDIEVAL } from "./data/mpd";
import { onLabEvent, emitLab } from "./events";

describe("lab content validator", () => {
  it("every site, model and dataset is labelled, cited and consistent", () => {
    expect(validateLabs()).toEqual([]);
  });
  it("has three sites, three models and four datasets", () => {
    expect(SITES.map((s) => s.id)).toEqual(["shelter", "tell", "zimbabwe"]);
    expect(MODELS.length).toBe(3);
    expect(DATASETS.length).toBe(4);
  });
  it("every simulated dataset says so on screen, every real one has a licence", () => {
    for (const d of DATASETS) {
      if (d.label.kind === "simulated-data")
        expect(d.label.text.startsWith("Simulated data.")).toBe(true);
      else expect(d.licence).toMatch(/CC BY 4\.0/);
    }
  });
  it("the Great Zimbabwe site cites Chirikure et al. 2013 and uses the southern-hemisphere curve", () => {
    const gz = SITES.find((s) => s.id === "zimbabwe")!;
    expect(
      gz.citations.some(
        (c) =>
          c.key === "chirikure2013" &&
          c.year === 2013 &&
          /Antiquity 87/.test(c.locator || ""),
      ),
    ).toBe(true);
    expect(gz.curve).toBe("shcal20");
  });
});

describe("labsForAge", () => {
  it("surfaces labs in the right chapters with openable overlays", () => {
    expect(labsForAge(1).map((e) => e.id)).toContain("shelter");
    expect(labsForAge(7).map((e) => e.id)).toEqual(
      expect.arrayContaining(["zimbabwe", "plague", "medieval"]),
    );
    expect(labsForAge(10).map((e) => e.id)).toEqual(
      expect.arrayContaining(["industrial", "divergence"]),
    );
    expect(labsForAge(12)).toEqual([]);
    for (const e of allLabs())
      expect(["lab-dig", "lab-sim", "lab-data"]).toContain(e.overlay.id);
  });
});

describe("radiocarbon calibration", () => {
  it("probabilities sum to one and ranges nest", () => {
    const c = calibrate(4130, 30, "intcal20");
    expect(c.p.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 6);
    const e68 = envelope(c.hpd68);
    const e95 = envelope(c.hpd95);
    expect(e95[0]).toBeGreaterThanOrEqual(e68[0]);
    expect(e95[1]).toBeLessThanOrEqual(e68[1]);
  });
  it("matches the real curves for known cases", () => {
    // 690 ± 30 BP on SHCal20: c. AD 1290–1390 at 95%.
    const e = envelope(calibrate(690, 30, "shcal20").hpd95);
    expect(1950 - e[0]).toBeGreaterThanOrEqual(1280);
    expect(1950 - e[1]).toBeLessThanOrEqual(1400);
    expect(curveAt("intcal20", 0)!.c14).toBe(199);
  });
  it("older radiocarbon ages give older calendar ages", () => {
    let prev = 0;
    for (const c14 of [500, 1500, 3000, 4500, 9000, 20000, 34000]) {
      const m = calibrate(c14, 30 + c14 / 100, "intcal20").mode;
      expect(m).toBeGreaterThan(prev);
      prev = m;
    }
  });
  it("wider errors give wider ranges", () => {
    const w = (sd: number) => {
      const e = envelope(calibrate(3480, sd, "intcal20").hpd95);
      return e[0] - e[1];
    };
    expect(w(80)).toBeGreaterThan(w(20));
  });
  it("labels calendar years without a year zero", () => {
    expect(calLabel(1950)).toBe("1 BC");
    expect(calLabel(1949)).toBe("AD 1");
    expect(fmtRange([4800, 4600], "bcad")).toBe("2851–2651 BC");
    const c = calibrate(610, 25, "shcal20");
    expect(rangeMatches(envelope(c.hpd95), c)).toBe(true);
    expect(
      rangeMatches([envelope(c.hpd95)[0] + 400, envelope(c.hpd95)[1]], c),
    ).toBe(false);
  });
});

describe("stratigraphy", () => {
  const shelter = SITES[0];
  const A = shelter.units[0].contexts;
  it("builds closures and reduces redundant links", () => {
    const cl = closure([
      ["a", "b"],
      ["b", "c"],
    ]);
    expect(cl.get("a")!.has("c")).toBe(true);
    expect(
      reduce([
        ["a", "b"],
        ["b", "c"],
        ["a", "c"],
      ]),
    ).toEqual([
      ["a", "b"],
      ["b", "c"],
    ]);
    expect(
      findCycle([
        ["a", "b"],
        ["b", "c"],
        ["c", "a"],
      ]),
    ).not.toBeNull();
    expect(findCycle(truthEdges(A))).toBeNull();
    const lv = levels(
      ["a", "b", "c"],
      [
        ["a", "b"],
        ["b", "c"],
      ],
    );
    expect(lv.get("c")).toBe(2);
  });
  it("shows a burrow fill and the layer it cuts at once, and flags digging the layer first", () => {
    const gone = new Set(["A100", "A101", "A102", "A103"]);
    const a104 = A.find((c) => c.id === "A104")!;
    const a106 = A.find((c) => c.id === "A106")!;
    expect(visible(a104, A, gone)).toBe(true);
    expect(visible(a106, A, gone)).toBe(true);
    expect(
      laterStillPresent(a104, A, gone)
        .map((c) => c.id)
        .sort(),
    ).toEqual(["A105", "A106"]);
    expect(mergeVictim(a104, A, gone)!.id).toBe("A106");
    expect(laterStillPresent(a106, A, gone)).toEqual([]);
  });
  it("scores matrices by the order they imply", () => {
    const truth = truthEdges(A);
    const nodes = A.map((c) => c.id);
    expect(compareMatrix(truth, truth, nodes).score).toBe(1);
    expect(compareMatrix([], truth, nodes).score).toBe(0);
    const flipped = truth.map(([a, b]) => [b, a] as [string, string]);
    expect(compareMatrix(flipped, truth, nodes).score).toBe(0);
  });
  it("sets intrusive finds aside when taking the terminus post quem", () => {
    const a107 = A.find((c) => c.id === "A107")!;
    expect(tpq(a107.finds, shelter.types)!.id).toBe("gravette");
    expect(trueTpq(a107, shelter.types)!.id).toBe("splitbase");
  });
  it("scores calibration inside a band as 1 and falls off outside", () => {
    expect(calibrationScore(40, [30, 60])).toBe(1);
    expect(calibrationScore(85, [30, 60])).toBe(0);
    expect(calibrationScore(70, [30, 60])).toBeCloseTo(0.6);
  });
});

describe("industrialisation model", () => {
  const allen = INDUSTRIAL.presets.find((p) => p.id === "allen")!.values;
  it("keeps adoption and indices within bounds", () => {
    for (const p of INDUSTRIAL.presets) {
      const r = runIndustrial(p.values);
      for (const v of r.series.find((s) => s.id === "adoption")!.y) {
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(100);
      }
      for (const v of r.series.find((s) => s.id === "output")!.y)
        expect(v).toBeGreaterThan(0);
    }
  });
  it("higher wages never delay take-off; dearer fuel never speeds it", () => {
    let prev = Infinity;
    for (const wage of [2, 2.5, 3, 3.5, 4, 4.5]) {
      const t = runIndustrial({ ...allen, wage }).stats.takeoff;
      expect(t).toBeLessThanOrEqual(prev);
      prev = t;
    }
    prev = 0;
    for (const energy of [0.2, 0.4, 0.6, 0.8, 1.0, 1.2]) {
      const t = runIndustrial({ ...allen, energy }).stats.takeoff;
      expect(t).toBeGreaterThanOrEqual(prev);
      prev = t;
    }
  });
  it("more innovation never lowers 1850 adoption", () => {
    let prev = -1;
    for (const innovation of [0.2, 0.4, 0.6, 0.8, 1]) {
      const a = runIndustrial({ ...allen, innovation }).stats.adoption1850;
      expect(a).toBeGreaterThanOrEqual(prev - 0.1);
      prev = a;
    }
  });
  it("lets every interpretation fit the stylised facts (equifinality)", () => {
    for (const p of INDUSTRIAL.presets) {
      const regions = Object.fromEntries(
        Object.entries(p.regions!).map(([k, v]) => [k, runIndustrial(v)]),
      );
      for (const f of INDUSTRIAL.occurred)
        expect(
          f.test({
            current: runIndustrial(p.values),
            values: p.values,
            regions,
          }),
        ).not.toBe(false);
    }
  });
});

describe("grain model", () => {
  const base = GRAIN.defaults;
  it("worse harvests never lower the year's average price", () => {
    let prev = Infinity;
    for (const harvest of [40, 55, 70, 85, 100, 115, 130]) {
      const p = runGrain({ ...base, harvest }).stats.meanReal;
      expect(p).toBeLessThanOrEqual(prev);
      prev = p;
    }
  });
  it("costlier transport never lowers the average price", () => {
    let prev = 0;
    for (const transport of [10, 40, 80, 120, 160, 200]) {
      const p = runGrain({ ...base, transport }).stats.meanReal;
      expect(p).toBeGreaterThanOrEqual(prev);
      prev = p;
    }
  });
  it("an ever-normal granary lowers prices, more hoarding raises them, and prices stay positive and capped", () => {
    expect(
      runGrain({ ...base, granary: 2, policy: 1 }).stats.meanReal,
    ).toBeLessThan(runGrain({ ...base, granary: 2, policy: 0 }).stats.meanReal);
    let prev = 0;
    for (const hoard of [0, 0.25, 0.5, 0.75, 1]) {
      const p = runGrain({ ...base, hoard }).stats.peakReal;
      expect(p).toBeGreaterThanOrEqual(prev);
      prev = p;
    }
    for (const p of GRAIN.presets) {
      const r = runGrain(p.values);
      for (const v of r.series.find((s) => s.id === "nominal")!.y) {
        expect(v).toBeGreaterThan(0);
        expect(v).toBeLessThanOrEqual(800 * 2);
      }
      for (const v of r.series.find((s) => s.id === "hungry")!.y) {
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(100);
      }
    }
  });
  it("more money raises nominal but not real prices much", () => {
    const a = runGrain({ ...base, money: 1 });
    const b = runGrain({ ...base, money: 2 });
    expect(b.stats.peakNominal).toBeGreaterThan(a.stats.peakNominal);
    expect(Math.abs(b.stats.peakReal - a.stats.peakReal)).toBeLessThan(
      a.stats.peakReal * 0.25,
    );
  });
});

describe("plague model", () => {
  const free = { ...PLAGUE.defaults, enforce: 0, coercion: 0 };
  it("higher mortality raises wages; more coercion lowers them", () => {
    let prev = 0;
    for (const mort1 of [15, 25, 35, 45, 55, 65]) {
      const w = runPlague({ ...free, mort1 }).stats.wage1360;
      expect(w).toBeGreaterThan(prev);
      prev = w;
    }
    prev = Infinity;
    for (const coercion of [0, 0.25, 0.5, 0.75, 1]) {
      const w = runPlague({ ...PLAGUE.defaults, coercion }).stats.wage1450;
      expect(w).toBeLessThanOrEqual(prev);
      prev = w;
    }
  });
  it("laws and lords never push wages above the market wage; shares stay in bounds", () => {
    const r = runPlague({ ...PLAGUE.defaults, enforce: 0.8, coercion: 0.6 });
    const w = r.series.find((s) => s.id === "wage")!.y;
    const m = r.series.find((s) => s.id === "market")!.y;
    w.forEach((v, i) => expect(v).toBeLessThanOrEqual(m[i] + 0.01));
    for (const v of r.series.find((s) => s.id === "rent")!.y) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(100);
    }
    for (const v of r.series.find((s) => s.id === "pop")!.y)
      expect(v).toBeLessThanOrEqual(105.1);
  });
  it("Vance's demography-only preset cannot produce the east–west divergence; Brenner's can", () => {
    const f = PLAGUE.occurred.find((x) => x.id === "f-pl-brenner")!;
    for (const id of ["vance", "brenner"]) {
      const p = PLAGUE.presets.find((x) => x.id === id)!;
      const regions = Object.fromEntries(
        Object.entries(p.regions!).map(([k, v]) => [k, runPlague(v)]),
      );
      expect(
        f.test({ current: runPlague(p.values), values: p.values, regions }),
      ).toBe(id === "brenner");
    }
  });
});

describe("datasets", () => {
  it("carries the real Maddison values", () => {
    expect(new Map(MPD_DIVERGENCE["United Kingdom"]).get(1800)).toBe(3343);
    expect(new Map(MPD_DIVERGENCE.China).get(1820)).toBe(882);
    expect(new Map(MPD_DIVERGENCE.Netherlands).get(1800)).toBe(4184);
    expect(new Map(MPD_MEDIEVAL["United Kingdom"]).get(1316)).toBe(1072);
    expect(growth(MPD_MEDIEVAL["United Kingdom"], 1340, 1360)).toBeCloseTo(
      (1581 / 1194 - 1) * 100,
      0,
    );
  });
  it("helpers behave", () => {
    expect(correlation([1, 2, 3], [2, 4, 6])).toBeCloseTo(1);
    expect(correlation([1, 2, 3], [3, 2, 1])).toBeCloseTo(-1);
    expect(
      movingAverage(
        [
          [1, 1],
          [2, 2],
          [3, 3],
        ],
        3,
      ).length,
    ).toBe(3);
    expect(
      withGaps(
        [
          [1000, 1],
          [1400, 2],
        ],
        60,
      ).some(([, y]) => y === null),
    ).toBe(true);
    expect(basketIndex(PRICE_YEARS[0], 0)).toBeGreaterThan(0);
  });
  it("spreading wreck dates conserves the catalogue", () => {
    const { found } = simulateWrecks();
    const spread = Object.values(
      wreckCounts({ method: 1, precise: 0, region: 0, cargo: 0 }),
    ).reduce((a, b) => a + b, 0);
    const mid = Object.values(
      wreckCounts({ method: 0, precise: 0, region: 0, cargo: 0 }),
    ).reduce((a, b) => a + b, 0);
    expect(mid).toBeLessThanOrEqual(found.length);
    expect(spread).toBeLessThanOrEqual(found.length + 0.001);
    expect(spread).toBeGreaterThan(found.length * 0.9);
  });
  it("every dataset computes finite plots for every control setting", () => {
    for (const d of DATASETS) {
      for (const c of d.controls) {
        const vals =
          c.kind === "toggle"
            ? [0, 1]
            : c.options
              ? c.options.map((_, i) => i)
              : [c.min!, c.max!];
        for (const v of vals) {
          const st = {
            ...Object.fromEntries(d.controls.map((x) => [x.id, x.default])),
            [c.id]: v,
          };
          const plot = d.compute(st);
          for (const s of plot.series)
            for (const [x, y] of s.points)
              expect(
                Number.isFinite(x) && (y === null || Number.isFinite(y)),
              ).toBe(true);
        }
      }
    }
  });
});

describe("events", () => {
  it("delivers events to listeners and unsubscribes", () => {
    const got: string[] = [];
    const off = onLabEvent((e) => got.push(e.type));
    emitLab({ type: "open", lab: "hub" });
    off();
    emitLab({ type: "open", lab: "hub" });
    expect(got).toEqual(["open"]);
  });
});

import { freshDig } from "./progress";
import {
  dig,
  derive,
  pendingDilemma,
  resolveDilemma,
  recoveredFinds,
  checkSheet,
  sheetScore,
  excavationOver,
  status,
} from "./dig/session";

describe("dig session", () => {
  const site = SITES[0];
  const start = () => ({ ...freshDig(), opened: ["B", "C"], surveyDone: true });
  it("digging a layer while a later burrow fill is in the ground loses the fill and mixes its finds", () => {
    const st = start();
    for (const id of ["A100", "A101", "A102", "A103"])
      expect(dig(site, st, id).ok).toBe(true);
    const r = dig(site, st, "A104");
    expect(r.ok).toBe(true);
    expect(r.lost.sort()).toEqual(["A105", "A106"]);
    const mixed = recoveredFinds(site, st).filter((f) => f.mixed);
    expect(mixed.map((f) => f.find.id)).toEqual(["f-A106-1"]);
    expect(mixed[0].recordedIn).toBe("A104");
  });
  it("digging in order loses nothing", () => {
    const st = start();
    for (const id of [
      "A100",
      "A101",
      "A102",
      "A103",
      "A106",
      "A105",
      "A104",
      "A107",
      "A108",
    ])
      expect(dig(site, st, id).lost).toEqual([]);
    expect(st.mixed).toEqual([]);
  });
  it("refuses contexts that are not yet exposed", () => {
    const st = start();
    expect(dig(site, st, "A107").ok).toBe(false);
  });
  it("raises the crust dilemma, and preserving in situ blocks what lies beneath", () => {
    const st = start();
    dig(site, st, "B200");
    const d = derive(site, st);
    expect(pendingDilemma(site, st, d)?.id).toBe("d-shelter-crust");
    expect(dig(site, st, "B201").reason).toBe("dilemma");
    resolveDilemma(site, st, "d-shelter-crust", "leave");
    const d2 = derive(site, st);
    expect(d2.preserved.has("B201")).toBe(true);
    const B = site.units.find((u) => u.id === "B")!;
    expect(status(B.contexts.find((c) => c.id === "B202")!, B, d2, st)).toBe(
      "blocked",
    );
    expect(d2.droppedSamples.has("S6")).toBe(true);
  });
  it("a perfect record sheet scores 1", () => {
    const st = start();
    dig(site, st, "A100");
    const c = site.units[0].contexts[0];
    st.records.A100 = {
      colour: c.colour.name,
      texture: c.texture,
      compaction: c.compaction,
      inclusions: [...c.inclusions],
      kind: c.kind,
      rels: [],
    };
    expect(sheetScore(checkSheet(site, st, "A100"))).toBe(1);
  });
  it("the season ends when nothing affordable is left", () => {
    const st = { ...start(), days: site.season };
    expect(excavationOver(site, st, derive(site, st))).toBe(true);
  });
});
