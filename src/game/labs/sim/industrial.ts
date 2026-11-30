/**
 * Simulation: why did mechanised industry take off where it did?
 * A deliberately small model of technique choice and learning, with presets for three
 * interpretations (Allen, Mokyr, Pomeranz). All quantities are illustrative indices.
 */
import type { SimModel, SimRun } from "../types";
import { cites } from "../cites";
import { MPD_DIVERGENCE } from "../data/mpd";

const YEARS = Array.from({ length: 31 }, (_, i) => 1700 + i * 5);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Labour, energy and capital per unit of output for the machine technique, and early efficiency. */
const LM = 0.25;
const EM = 1.0;
const K = 5;
const A0 = 0.55;

export function runIndustrial(v: Record<string, number>): SimRun {
  const w = v.wage;
  const delivered = v.energy * (0.6 + 0.6 * v.transport);
  const rc = v.interest / 100 + 0.04 * (1 - v.institutions) + 0.06;
  // Land limit on raw materials: colonial trade and coal (which frees woodland) relax it.
  const cap = 1 + 2.5 * v.trade + 1.5 * Math.max(0, 1 - v.energy);
  let A = A0;
  let s = 0.005;
  const adoption: number[] = [];
  const output: number[] = [];
  const efficiency: number[] = [];
  const advantage: number[] = [];
  let takeoff = 0;
  let y0 = 0;
  for (let i = 0; i < YEARS.length; i++) {
    const q = 1 + s * (A * 3 - 1); // output per worker relative to hand technique
    const pressure = Math.max(0, (q * v.market) / cap - 0.5);
    const m = 0.5 * (1 + 3 * pressure * pressure); // raw material cost per unit
    const cT = w + m;
    const cM = (w * LM + delivered * EM + K * rc) / A + m;
    const adv = (cT - cM) / cT;
    const y = q / (1 + Math.max(0, (q * v.market) / cap - 1)); // output saturates at the land ceiling
    if (i === 0) y0 = y;
    adoption.push(Math.round(s * 1000) / 10);
    output.push(Math.round((y / y0) * 1000) / 10);
    efficiency.push(Math.round((A / A0) * 1000) / 10);
    advantage.push(Math.round(adv * 1000) / 10);
    if (!takeoff && s >= 0.1) takeoff = YEARS[i];
    // Adoption: profitable techniques spread, faster with secure institutions and big markets;
    // a trickle of experimenters keeps trying even when it does not yet pay.
    const speed = 0.55 * (0.5 + 0.5 * v.institutions) * (0.5 + 0.5 * v.market);
    const seed =
      0.002 * v.innovation * v.institutions * (adv > -0.3 ? 1 : 0.15);
    s = clamp(
      s + speed * s * (1 - s) * clamp(adv * 4, -1, 1) + seed,
      0.001,
      0.98,
    );
    // Learning by doing, plus a knowledge spillover that does not depend on use.
    A =
      A *
      (1 +
        v.innovation * (0.02 + 0.25 * s * v.market) +
        0.012 * v.innovation * v.institutions);
  }
  return {
    x: YEARS,
    series: [
      { id: "adoption", label: "Machine share of output (%)", y: adoption },
      { id: "output", label: "Output per worker (1700 = 100)", y: output },
      {
        id: "efficiency",
        label: "Machine efficiency (1700 = 100)",
        y: efficiency,
      },
      { id: "advantage", label: "Machine cost advantage (%)", y: advantage },
    ],
    stats: {
      takeoff: takeoff || 9999,
      adoption1800: adoption[YEARS.indexOf(1800)],
      adoption1850: adoption[adoption.length - 1],
      output1800: output[YEARS.indexOf(1800)],
      output1850: output[output.length - 1],
      output1750: output[YEARS.indexOf(1750)],
    },
  };
}

const pick = (name: string, from: number, to: number) =>
  (MPD_DIVERGENCE[name] || []).filter(([y]) => y >= from && y <= to);

const base = {
  wage: 2.5,
  energy: 0.6,
  transport: 0.7,
  interest: 6,
  market: 0.6,
  innovation: 0.5,
  institutions: 0.6,
  trade: 0.3,
};

export const INDUSTRIAL: SimModel = {
  id: "industrial",
  title: "Why there, why then?",
  kicker: "Simulation · Industrialisation",
  label: {
    kind: "simplified-model",
    text: "Simplified explanatory model. Every number is an illustrative index, not a measured price. The model shows how an argument works; it cannot show that the argument is true.",
  },
  ages: [9, 10],
  summary:
    "A single industry chooses between hand work and machines, whichever is cheaper. Machines improve with use. Change wages, fuel, transport, finance, markets, innovation, institutions and trade, and watch which worlds take off.",
  params: [
    {
      id: "wage",
      label: "Wages",
      min: 1,
      max: 4.5,
      step: 0.1,
      unit: "× subsistence",
      help: "What a labourer earns, as a multiple of a bare subsistence basket.",
    },
    {
      id: "energy",
      label: "Fuel price",
      min: 0.2,
      max: 1.2,
      step: 0.05,
      unit: "index",
      help: "Price of fuel at the mine or forest. Low = coal on the doorstep.",
    },
    {
      id: "transport",
      label: "Transport cost",
      min: 0.2,
      max: 1.2,
      step: 0.05,
      unit: "index",
      help: "Cost of moving coal and goods. Canals and coastal shipping lower it.",
    },
    {
      id: "interest",
      label: "Interest rate",
      min: 3,
      max: 12,
      step: 0.5,
      unit: "%",
      help: "Cost of borrowing to build machines: finance.",
    },
    {
      id: "market",
      label: "Market access",
      min: 0.2,
      max: 1,
      step: 0.05,
      unit: "index",
      help: "How many buyers can be reached, at home and abroad.",
    },
    {
      id: "innovation",
      label: "Innovation rate",
      min: 0.2,
      max: 1,
      step: 0.05,
      unit: "index",
      help: "How fast tinkerers improve machines: access to useful knowledge.",
    },
    {
      id: "institutions",
      label: "Institutions",
      min: 0.2,
      max: 1,
      step: 0.05,
      unit: "index",
      help: "Security of contracts and property; lowers the risk premium on capital.",
    },
    {
      id: "trade",
      label: "Global trade and colonial land",
      min: 0,
      max: 1,
      step: 0.05,
      unit: "index",
      help: "Raw cotton, food and timber from overseas: land a country does not have to farm itself.",
    },
  ],
  defaults: base,
  regionLabels: {
    britain: "Britain",
    lowcountries: "Low Countries",
    yangzi: "Yangzi delta",
  },
  presets: [
    {
      id: "allen",
      label: "Allen: high wages, cheap energy",
      school:
        "Robert Allen: machines that saved expensive labour and used cheap coal paid only in Britain, so they were invented and improved there.",
      values: {
        ...base,
        wage: 3.5,
        energy: 0.25,
        transport: 0.6,
        interest: 5,
        market: 0.7,
        innovation: 0.5,
        institutions: 0.7,
        trade: 0.4,
      },
      regions: {
        britain: {
          ...base,
          wage: 3.5,
          energy: 0.25,
          transport: 0.6,
          interest: 5,
          market: 0.7,
          innovation: 0.5,
          institutions: 0.7,
          trade: 0.4,
        },
        lowcountries: {
          ...base,
          wage: 3.5,
          energy: 0.95,
          transport: 0.5,
          interest: 4,
          market: 0.7,
          innovation: 0.5,
          institutions: 0.7,
          trade: 0.4,
        },
        yangzi: {
          ...base,
          wage: 1.3,
          energy: 0.9,
          transport: 1.0,
          interest: 8,
          market: 0.7,
          innovation: 0.5,
          institutions: 0.6,
          trade: 0.2,
        },
      },
      cites: ["allen2009", "allen2001"],
    },
    {
      id: "mokyr",
      label: "Mokyr: Industrial Enlightenment",
      school:
        "Joel Mokyr: a culture of useful knowledge, shared between scientists and craftsmen, sped up improvement; prices mattered less than ideas.",
      values: {
        ...base,
        wage: 2.6,
        energy: 0.5,
        transport: 0.6,
        interest: 5,
        market: 0.65,
        innovation: 1,
        institutions: 0.85,
        trade: 0.4,
      },
      regions: {
        britain: {
          ...base,
          wage: 2.6,
          energy: 0.5,
          transport: 0.6,
          interest: 5,
          market: 0.65,
          innovation: 1,
          institutions: 0.85,
          trade: 0.4,
        },
        lowcountries: {
          ...base,
          wage: 2.6,
          energy: 0.5,
          transport: 0.6,
          interest: 4,
          market: 0.65,
          innovation: 0.45,
          institutions: 0.75,
          trade: 0.4,
        },
        yangzi: {
          ...base,
          wage: 2.0,
          energy: 0.6,
          transport: 0.7,
          interest: 6,
          market: 0.65,
          innovation: 0.3,
          institutions: 0.6,
          trade: 0.3,
        },
      },
      cites: ["mokyr2009", "clark2012"],
    },
    {
      id: "pomeranz",
      label: "Pomeranz: coal and colonies",
      school:
        "Kenneth Pomeranz: Europe's core and China's core were alike until c. 1800; Britain escaped the land limit through coal near its markets and land overseas.",
      values: {
        ...base,
        wage: 2.9,
        energy: 0.25,
        transport: 0.5,
        interest: 6,
        market: 0.7,
        innovation: 0.5,
        institutions: 0.6,
        trade: 1,
      },
      regions: {
        britain: {
          ...base,
          wage: 2.9,
          energy: 0.25,
          transport: 0.5,
          interest: 6,
          market: 0.7,
          innovation: 0.5,
          institutions: 0.6,
          trade: 1,
        },
        lowcountries: {
          ...base,
          wage: 2.9,
          energy: 0.9,
          transport: 0.5,
          interest: 5,
          market: 0.7,
          innovation: 0.5,
          institutions: 0.6,
          trade: 0.5,
        },
        yangzi: {
          ...base,
          wage: 2.9,
          energy: 0.9,
          transport: 1.1,
          interest: 6,
          market: 0.7,
          innovation: 0.5,
          institutions: 0.6,
          trade: 0.1,
        },
      },
      cites: ["pomeranz2000", "huang2002"],
    },
  ],
  run: runIndustrial,
  charts: [
    {
      title: "Machine share of output",
      series: ["adoption"],
      yLabel: "%",
      yMin: 0,
      yMax: 100,
    },
    {
      title: "Output per worker",
      series: ["output"],
      yLabel: "1700 = 100",
      yMin: 0,
    },
  ],
  record: {
    title: "What occurred: GDP per head, 1700–1850",
    note: 'Real estimates from the Maddison Project Database 2020 (2011 international dollars). Not the model\'s "output per worker": a different measure, for the whole economy. Britain is Great Britain from 1700; the Netherlands series is Holland only until 1807.',
    series: [
      { label: "Britain", points: pick("United Kingdom", 1700, 1850) },
      {
        label: "Netherlands (Holland to 1807)",
        points: pick("Netherlands", 1700, 1850),
      },
      { label: "China", points: pick("China", 1700, 1850) },
    ],
    cites: ["mpd2020", "broadberry2015", "broadberry2018"],
  },
  occurred: [
    {
      id: "f-ind-first",
      text: "Mechanised industry (the cotton mill, the steam engine, coke-smelted iron) took hold in Britain first, from the later eighteenth century.",
      status: "consensus",
      cites: ["allen2009", "mokyr2009"],
      test: ({ regions }) =>
        regions
          ? regions.britain.stats.takeoff >= 1750 &&
            regions.britain.stats.takeoff <= 1830 &&
            regions.britain.stats.takeoff <
              Math.min(
                regions.lowcountries.stats.takeoff,
                regions.yangzi.stats.takeoff,
              )
          : null,
    },
    {
      id: "f-ind-dutch",
      text: "The Low Countries, with wages as high as Britain's, did not industrialise first.",
      status: "strong",
      cites: ["allen2009"],
      test: ({ regions }) =>
        regions
          ? regions.lowcountries.stats.adoption1800 <
            regions.britain.stats.adoption1800 / 2
          : null,
    },
    {
      id: "f-ind-yangzi",
      text: "The Yangzi delta, one of the richest regions of eighteenth-century China, did not mechanise before 1850.",
      status: "strong",
      cites: ["pomeranz2000"],
      test: ({ regions }) =>
        regions ? regions.yangzi.stats.adoption1850 < 10 : null,
    },
    {
      id: "f-ind-slow",
      text: "Early growth was slow: in the Maddison estimates, British GDP per head rose from about 2,700 in 1750 to about 3,300 in 1800 and 4,300 in 1850 (2011 int-$).",
      status: "strong",
      cites: ["mpd2020", "broadberry2015"],
      test: ({ current }) =>
        current.stats.output1800 / Math.max(1, current.stats.output1750) < 2.5,
    },
  ],
  model: [
    "One representative industry chooses, decade by decade, between a hand technique and a machine technique: whichever costs less per unit.",
    "Machine cost per unit = (labour + delivered fuel + interest and depreciation on the machine) ÷ the machine's efficiency.",
    "Machines improve with use (learning by doing), faster in big markets and with a high innovation rate; some improvement comes from knowledge alone.",
    "Raw materials grow dearer as output presses against land. Overseas land and coal (which frees woodland) relax the limit.",
  ],
  counterfactuals: [
    'Move any lever away from a preset and you are in a counterfactual world, such as "Britain with Dutch fuel prices". Treat what it shows as a thought experiment, not a finding.',
    "Counterfactuals are plausible only when each change could have happened: cheap coal in the Yangzi delta would have needed different geology, not a different decision.",
  ],
  assumptions: [
    "One industry stands in for a whole economy.",
    "All numbers are invented indices, chosen so that the presets behave like the interpretations they illustrate.",
    "The learning rate is the same everywhere and never changes.",
    'Institutions enter only as a risk premium on capital; culture and science enter only as the "innovation rate".',
    "Colonies enter only as extra land. The model leaves out the coerced and enslaved labour that produced much of the cotton and sugar involved, a human cost that no slider can show.",
  ],
  investigation: [
    {
      kind: "question",
      title: "The question",
      who: "Teodor Vance",
      text: 'Why did machine industry take off in Britain, and not in the Low Countries or the Yangzi delta? "Easy," says Vance. "Coal." Three historians have given three different answers. Can a model choose between them?',
    },
    {
      kind: "predict",
      title: "Predict",
      text: "Under Allen's preset for Britain, which single change would delay the take-off most?",
      preset: "allen",
      metric: "takeoff",
      goal: "max",
      choices: [
        {
          id: "fuel",
          text: "Fuel as dear as in the Low Countries",
          apply: { energy: 0.95 },
        },
        { id: "wage", text: "Wages a sixth lower", apply: { wage: 2.9 } },
        { id: "market", text: "Market access halved", apply: { market: 0.35 } },
        {
          id: "trade",
          text: "No overseas trade or colonial land",
          apply: { trade: 0 },
        },
      ],
    },
    {
      kind: "run",
      title: "Run Allen's world",
      preset: "allen",
      text: "Load Allen's preset. The scorecard runs Britain, the Low Countries and the Yangzi delta under his assumptions. Check each stylised fact.",
    },
    {
      kind: "compare",
      title: "Compare the interpretations",
      presets: ["mokyr", "pomeranz"],
      text: "Now load Mokyr's and Pomeranz's presets. Each puts the difference between regions in a different lever. Which of them reproduce the facts?",
    },
    {
      kind: "reflect",
      title: "What the model cannot do",
      text: "All three interpretations can be made to fit the same facts. What does that tell you?",
      limits: [
        {
          id: "equifinal",
          text: "Several mechanisms produce the same outcome, so fitting the facts cannot pick the true one.",
          response:
            "Yes: equifinality. The model shows each argument is coherent. Choosing between them needs evidence the model does not contain: prices, patents, letters, account books.",
        },
        {
          id: "tuned",
          text: "The presets were tuned to fit, so their success is built in.",
          response:
            "Exactly. A model fitted to the facts it is then tested on has not been tested at all.",
        },
        {
          id: "proxy",
          text: 'The model\'s "output per worker" is not the GDP per head in the record.',
          response: "Right: compare shapes and timing, never levels.",
        },
        {
          id: "proof",
          text: "Allen's preset fits best, so his explanation is proved.",
          response:
            "No. Fitting is not proof: the other presets fit too, by construction.",
        },
      ],
    },
  ],
  citations: cites(
    "allen2001",
    "allen2009",
    "allen2019",
    "mokyr2009",
    "clark2012",
    "pomeranz2000",
    "huang2002",
    "mpd2020",
    "broadberry2015",
    "broadberry2018",
  ),
  skill: "causation",
};
