/**
 * Simulation: plague, demography and wages, 1300–1500.
 * A land–labour model (wages rise as labour becomes scarce), plus labour laws that try to hold
 * wages down and lords who capture part of the gain: the variable at the heart of the Brenner debate.
 */
import type { LabCitation, SimModel, SimRun } from "../types";
import { cites } from "../cites";
import { MPD_MEDIEVAL } from "../data/mpd";

const YEARS = Array.from({ length: 201 }, (_, i) => 1300 + i);
const ALPHA = 0.5; // how strongly the wage responds to land per worker (illustrative)

export function plagueYears(v: Record<string, number>): number[] {
  const out = [1348];
  for (let y = 1348 + v.recur; y <= 1500; y += v.recur) out.push(Math.round(y));
  return out;
}

export function runPlague(v: Record<string, number>): SimRun {
  const outbreaks = new Set(plagueYears(v));
  const N0 = 100;
  let N = N0;
  const pop: number[] = [];
  const wage: number[] = [];
  const market: number[] = [];
  const rent: number[] = [];
  for (const y of YEARS) {
    // The more crowded the land before 1348, the more each lost worker raises the worth of the rest.
    const alpha = ALPHA * v.crowding;
    const wm = Math.pow(N0 / N, alpha);
    let w = wm;
    if (y >= 1349 && wm > 1) {
      const e = v.enforce * Math.exp(-(y - 1349) / 20); // laws bite hardest at first, then erode
      w = wm - e * (wm - 1);
      w = 1 + (w - 1) * (1 - v.coercion); // lords capture part of the gain
    }
    pop.push(Math.round(N * 10) / 10);
    wage.push(Math.round(w * 1000) / 10);
    market.push(Math.round(wm * 1000) / 10);
    rent.push(Math.round((1 - (1 - alpha) * (w / wm)) * 1000) / 10);
    if (outbreaks.has(y)) {
      N *= 1 - (y === 1348 ? v.mort1 : v.mortR) / 100;
    } else {
      // Recovery between outbreaks; faster when food is plentiful, slower when crowded.
      const room = Math.max(0, 1 - N / (N0 * 1.05));
      N *= 1 + (v.recovery / 100) * 1.3 * room * Math.min(1.5, w);
    }
  }
  const at = (arr: number[], y: number) => arr[y - 1300];
  const peak = Math.max(...wage.slice(50, 151));
  return {
    x: YEARS,
    series: [
      { id: "pop", label: "Population (1300 = 100)", y: pop },
      { id: "wage", label: "Real wage (1300 = 100)", y: wage },
      { id: "market", label: "Wage with no laws or lords", y: market },
      { id: "rent", label: "Landlords' share of output (%)", y: rent },
    ],
    stats: {
      wage1360: at(wage, 1360),
      wage1400: at(wage, 1400),
      wage1450: at(wage, 1450),
      wagePeak: peak,
      pop1400: at(pop, 1400),
      pop1450: at(pop, 1450),
    },
  };
}

const local: LabCitation[] = [
  {
    key: "campbell2016",
    author: "Bruce M. S. Campbell",
    work: "The Great Transition: Climate, Disease and Society in the Late-Medieval World",
    year: 2016,
  },
  {
    key: "statutes1810",
    author: "Record Commission (ed.)",
    work: "The Statutes of the Realm, vol. 1",
    year: 1810,
    locator: "Ordinance of Labourers (1349); Statute of Labourers (1351)",
  },
];

const englandGdp = (MPD_MEDIEVAL["United Kingdom"] || []).filter(
  ([y]) => y <= 1500,
);
const index = (pts: [number, number][], from: number, to: number) => {
  const ref = pts.filter(([y]) => y >= from && y <= to);
  const mean = ref.reduce((a, [, v]) => a + v, 0) / Math.max(1, ref.length);
  return pts.map(
    ([y, v]) => [y, Math.round((v / mean) * 1000) / 10] as [number, number],
  );
};

const base = {
  mort1: 45,
  recur: 12,
  mortR: 10,
  enforce: 0.5,
  coercion: 0.3,
  crowding: 1.15,
  recovery: 0.5,
};

export const PLAGUE: SimModel = {
  id: "plague",
  title: "Plague, people and pay",
  kicker: "Simulation · Plague, demography and wages",
  label: {
    kind: "simplified-model",
    text: "Simplified explanatory model. Wages here are indices that respond to land per worker, labour laws and lords' power. It cannot show what caused real wages to move.",
  },
  ages: [7],
  summary:
    "The Black Death kills a large share of the population, and plague keeps returning. Land stays; labour becomes scarce. Do survivors earn more? That depends on mortality, on recurrence, on the law, and on who holds power over whom.",
  params: [
    {
      id: "mort1",
      label: "Mortality, 1348–49",
      min: 15,
      max: 65,
      step: 5,
      unit: "%",
      help: "Share of the population killed by the first wave.",
    },
    {
      id: "recur",
      label: "Years between outbreaks",
      min: 6,
      max: 40,
      step: 1,
      unit: "years",
      help: "How often plague returns afterwards.",
    },
    {
      id: "mortR",
      label: "Mortality per later outbreak",
      min: 0,
      max: 25,
      step: 1,
      unit: "%",
      help: "Share killed in each later outbreak.",
    },
    {
      id: "enforce",
      label: "Labour-law enforcement",
      min: 0,
      max: 1,
      step: 0.05,
      unit: "index",
      help: "How hard courts hold wages at pre-plague levels (it erodes over time).",
    },
    {
      id: "coercion",
      label: "Lords' power over peasants",
      min: 0,
      max: 1,
      step: 0.05,
      unit: "index",
      help: "How much of labour's new bargaining power lords can capture through rents, dues and restrictions on movement.",
    },
    {
      id: "crowding",
      label: "Pre-plague crowding",
      min: 0.8,
      max: 1.4,
      step: 0.05,
      unit: "people per land",
      help: "How crowded the land was before 1348 (1 = comfortable).",
    },
    {
      id: "recovery",
      label: "Recovery rate",
      min: 0,
      max: 1.5,
      step: 0.1,
      unit: "% a year",
      help: "How fast population grows back between outbreaks.",
    },
  ],
  defaults: base,
  regionLabels: { west: "Western Europe", east: "Eastern Europe" },
  presets: [
    {
      id: "vance",
      label: "Vance: demography is destiny",
      school:
        "Teodor Vance's model: fewer people, higher wages. Laws and lords are left out.",
      values: { ...base, mort1: 50, enforce: 0, coercion: 0 },
      regions: {
        west: { ...base, mort1: 50, enforce: 0, coercion: 0 },
        east: { ...base, mort1: 50, enforce: 0, coercion: 0 },
      },
      cites: ["pamuk2007"],
    },
    {
      id: "england",
      label: "England: laws that erode",
      school:
        "Labour laws hold wages down at first, then lose their grip; lords are weak.",
      values: { ...base, enforce: 0.6, coercion: 0.1 },
      cites: ["statutes1810", "pamuk2007"],
    },
    {
      id: "brenner",
      label: "Brenner: same shock, different power",
      school:
        "Robert Brenner: the same demographic collapse led to freedom in the west and harsher serfdom in much of the east, because of the balance of power between lords and peasants.",
      values: { ...base, mort1: 50, enforce: 0.4, coercion: 0.1 },
      regions: {
        west: { ...base, mort1: 50, enforce: 0.4, coercion: 0.1 },
        east: { ...base, mort1: 50, enforce: 0.8, coercion: 0.9 },
      },
      cites: ["brenner1976", "aston1985"],
    },
  ],
  run: runPlague,
  charts: [
    {
      title: "Population and real wage",
      series: ["pop", "wage", "market"],
      regionSeries: "wage",
      yLabel: "1300 = 100",
      yMin: 0,
    },
    {
      title: "Landlords' share of output",
      series: ["rent"],
      yLabel: "%",
      yMin: 0,
      yMax: 100,
    },
  ],
  record: {
    title: "What occurred: England's GDP per head, 1290–1500",
    note: "Real estimates (Maddison Project Database 2020, from Broadberry et al. 2015), as an index with 1340–47 = 100. GDP per head is not a wage: compare direction and timing only.",
    series: [
      { label: "England, GDP per head", points: index(englandGdp, 1340, 1347) },
    ],
    cites: ["mpd2020", "broadberry2015"],
  },
  occurred: [
    {
      id: "f-pl-mort",
      text: "Many historians estimate that a third to a half of Europe's people died in 1346–53; some argue for more. Estimates for any one country vary.",
      status: "uncertain",
      cites: ["campbell2016"],
      test: ({ values }) => values.mort1 >= 30 && values.mort1 <= 60,
    },
    {
      id: "f-pl-wages",
      text: "Urban real wages in Europe rose by as much as 100 per cent in the decades after 1350.",
      status: "strong",
      cites: ["pamuk2007"],
      test: ({ current }) => current.stats.wagePeak >= 150,
    },
    {
      id: "f-pl-laws",
      text: "England's Ordinance (1349) and Statute (1351) of Labourers tried to hold wages at pre-plague levels. Many prosecutions are recorded; the laws slowed the rise in wages but did not stop it.",
      status: "strong",
      cites: ["statutes1810"],
      test: ({ current, values }) =>
        values.enforce >= 0.3
          ? current.stats.wage1400 > 110 &&
            current.stats.wage1360 <
              runPlague({ ...values, enforce: 0 }).stats.wage1360
          : null,
    },
    {
      id: "f-pl-brenner",
      text: "After the plague, serfdom withered in much of western Europe but was later imposed more harshly in much of eastern Europe.",
      status: "strong",
      cites: ["brenner1976", "aston1985"],
      test: ({ regions }) =>
        regions
          ? regions.west.stats.wage1450 - regions.east.stats.wage1450 > 20
          : null,
    },
    {
      id: "f-pl-gdp",
      text: "In the Maddison estimates, England's GDP per head rose from about 1,200 in the 1340s to about 1,550 by the mid-1350s, and stayed higher (2011 int-$).",
      status: "strong",
      cites: ["mpd2020", "broadberry2015"],
      test: ({ current }) => current.stats.wage1360 > 110,
    },
    {
      id: "f-pl-mideast",
      text: "In Egypt and Iraq too, wages were heavily shaped by the Justinianic plague and the Black Death, and stayed above subsistence for most of the medieval era.",
      status: "strong",
      cites: ["pamuk2014"],
      test: () => null,
    },
  ],
  model: [
    "Land is fixed. With fewer workers, each one's labour is worth more: the market wage rises with land per worker.",
    "Plague strikes in 1348 and then at regular intervals; between outbreaks the population recovers slowly.",
    "Labour laws hold wages towards the pre-plague level; their grip loosens year by year as employers and workers evade them.",
    "Lords capture part of labour's gain through rents, dues and restrictions on movement: Brenner's variable.",
  ],
  counterfactuals: [
    '"England with eastern lords" or "a plague half as deadly" are counterfactuals. They show what the mechanism implies, not what would have happened.',
    "The most plausible counterfactuals change one thing that really varied between places, such as lords' power, and keep the rest.",
  ],
  assumptions: [
    "One representative economy; no towns, trade, money or prices.",
    "The wage response to scarcity (how strongly wages follow land per worker) is assumed, not estimated.",
    "Class power is a single number that someone typed in.",
    "Climate and the ecology of disease, which Campbell writes into the story, are absent.",
    "Wage series are day wages; annual incomes may tell a different story (Humphries and Weisdorf).",
  ],
  investigation: [
    {
      kind: "question",
      title: "Vance's claim",
      who: "Teodor Vance",
      text: '"Half the people die; wages double. Demography explains everything, east and west. My model proves it." Tobias Wren looks up from his notes. "Does it?"',
    },
    {
      kind: "predict",
      title: "Predict",
      text: "Run Vance's model for western and eastern Europe. What will it predict for wages in 1450?",
      preset: "vance",
      choices: [
        { id: "same", text: "The same rise in both" },
        { id: "east", text: "A bigger rise in the east" },
        { id: "west", text: "A rise in the west only" },
      ],
      judge: (run, preset) => {
        const w = run(preset.regions!.west).stats.wage1450;
        const e = run(preset.regions!.east).stats.wage1450;
        return Math.abs(w - e) < 5 ? "same" : w > e ? "west" : "east";
      },
    },
    {
      kind: "run",
      title: "Run Vance's model",
      preset: "vance",
      text: "Load Vance's preset. The scorecard runs west and east with identical demography. Check it against what happened.",
    },
    {
      kind: "compare",
      title: "Brenner's objection",
      presets: ["brenner", "england"],
      text: "Load Brenner's preset: the same plague, with weak lords in the west and strong lords in the east. Then England, where labour laws bite and fade.",
    },
    {
      kind: "reflect",
      title: "Where Vance overclaims",
      who: "Tobias Wren",
      text: '"So which model is right?" asks Wren. Name a limit.',
      limits: [
        {
          id: "typed",
          text: "The Brenner preset fits only because class power was written into it.",
          response:
            "Yes. That shows Brenner's argument is coherent, not that it is true. Evidence about lords and peasants has to do that work.",
        },
        {
          id: "gdp",
          text: "GDP per head is not a wage, so the record chart is only a check on direction.",
          response:
            "Right. And wage series are day wages; annual incomes may differ.",
        },
        {
          id: "missing",
          text: "Climate, disease ecology, towns and trade are missing.",
          response:
            "Exactly what Campbell would say: the model is a skeleton, not a history.",
        },
        {
          id: "vance",
          text: "Vance is right: the plague is in every run, so demography explains everything.",
          response:
            "No. The same shock gave opposite outcomes east and west. A cause present in both cannot alone explain the difference.",
        },
      ],
    },
  ],
  citations: cites(
    "pamuk2007",
    "pamuk2014",
    "brenner1976",
    "aston1985",
    "clark2005",
    "humphries2019",
    "mpd2020",
    "broadberry2015",
  ).concat(local),
  skill: "causation",
};
