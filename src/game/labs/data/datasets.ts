/**
 * Quantitative history datasets: two real (Maddison Project Database 2020 subsets, CC BY 4.0)
 * and two simulated (labelled as such on screen). Each comes with controls and an investigation.
 */
import type { DataPlot, Dataset } from "../types";
import { cites } from "../cites";
import { MPD_DIVERGENCE, MPD_MEDIEVAL, MPD_POPULATION, type Pt } from "./mpd";
import { hash, rng } from "../../engine/rng";

/* ---------------------------------- helpers --------------------------------- */

/** Break a sparse series where consecutive points are further apart than maxGap years. */
export function withGaps(
  points: Pt[],
  maxGap: number,
): [number, number | null][] {
  const out: [number, number | null][] = [];
  points.forEach(([x, y], i) => {
    if (i > 0 && x - points[i - 1][0] > maxGap)
      out.push([(x + points[i - 1][0]) / 2, null]);
    out.push([x, y]);
  });
  return out;
}

export function movingAverage(points: Pt[], window: number): Pt[] {
  if (window <= 1) return points;
  const h = Math.floor(window / 2);
  return points.map(([x], i) => {
    const slice = points.slice(Math.max(0, i - h), i + h + 1);
    return [x, Math.round(slice.reduce((a, [, v]) => a + v, 0) / slice.length)];
  });
}

export function indexTo(points: Pt[], from: number, to: number): Pt[] {
  const ref = points.filter(([x]) => x >= from && x <= to);
  const base = ref.length ? ref : points.slice(0, 3);
  const mean = base.reduce((a, [, v]) => a + v, 0) / base.length;
  return points.map(([x, v]) => [x, Math.round((v / mean) * 1000) / 10]);
}

export function growth(points: Pt[], from: number, to: number): number | null {
  const a = points.find(([x]) => x === from);
  const b = points.find(([x]) => x === to);
  if (!a || !b) return null;
  return Math.round((b[1] / a[1] - 1) * 1000) / 10;
}

/** Pearson correlation of two aligned arrays. */
export function correlation(a: number[], b: number[]): number {
  const n = Math.min(a.length, b.length);
  if (n < 2) return 0;
  const ma = a.slice(0, n).reduce((s, v) => s + v, 0) / n;
  const mb = b.slice(0, n).reduce((s, v) => s + v, 0) / n;
  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < n; i++) {
    num += (a[i] - ma) * (b[i] - mb);
    da += (a[i] - ma) ** 2;
    db += (b[i] - mb) ** 2;
  }
  return da && db ? num / Math.sqrt(da * db) : 0;
}

/* ----------------------------- 1. the divergence ----------------------------- */

const DIV_LABELS: Record<string, string> = {
  "United Kingdom": "Britain (England to 1700)",
  Netherlands: "Netherlands (Holland to 1807)",
  Italy: "Italy (Centre-North to 1871)",
  China: "China",
  India: "India",
  Japan: "Japan",
};

function divergencePlot(s: Record<string, number>): DataPlot {
  const band = s.band / 100;
  if (s.measure === 1) {
    const series = Object.keys(DIV_LABELS).map((k) => {
      const pc = new Map(MPD_DIVERGENCE[k]);
      const pts = (MPD_POPULATION[k] || [])
        .filter(([y]) => pc.has(y))
        .map(
          ([y, pop]) => [y, Math.round((pc.get(y)! * pop) / 1e8) / 10] as Pt,
        );
      return {
        id: k,
        label: DIV_LABELS[k],
        points: s.gaps ? pts : withGaps(pts, 130),
      };
    });
    return {
      series,
      xLabel: "year",
      yLabel: "total GDP, billion 2011 int-$",
      log: !!s.log,
      note: "Total GDP = GDP per head × population, at the benchmark years where both exist. A huge population makes a huge economy even when each person is poor.",
    };
  }
  const series = Object.keys(DIV_LABELS).map((k) => {
    const pts = MPD_DIVERGENCE[k];
    return {
      id: k,
      label: DIV_LABELS[k],
      points: s.gaps ? (pts as [number, number | null][]) : withGaps(pts, 60),
      band:
        band > 0
          ? pts
              .filter(([x]) => x < 1820)
              .map(
                ([x, y]) =>
                  [x, y * (1 - band), y * (1 + band)] as [
                    number,
                    number,
                    number,
                  ],
              )
          : undefined,
    };
  });
  return {
    series,
    xLabel: "year",
    yLabel: "GDP per head, 2011 int-$",
    log: !!s.log,
    marks: s.breaks
      ? [
          [1700, "England → Britain"],
          [1807, "Holland → Netherlands"],
          [1871, "Centre-North → Italy"],
        ]
      : undefined,
    note:
      band > 0
        ? `Shaded: an assumed ±${s.band}% uncertainty before 1820. The Maddison data give point estimates only; the band is ours.`
        : undefined,
  };
}

export const DIVERGENCE: Dataset = {
  id: "divergence",
  title: "When did the rich get richer?",
  kicker: "Data · The Great Divergence",
  label: {
    kind: "real-data",
    text: "Real data: a subset of the Maddison Project Database, version 2020 (Bolt and van Zanden), licensed CC BY 4.0. Values rounded to whole dollars; missing years left missing.",
  },
  ages: [9, 10],
  question:
    "When did north-western Europe pull ahead of China and India in income per head?",
  summary:
    "GDP per head for six economies, 1000–1913, from the most widely used long-run dataset in economic history. Every number is a reconstruction, and some are far shakier than others.",
  provenance:
    "Maddison Project Database 2020, via the copy mirrored by Our World in Data. Underlying estimates: Broadberry et al. (2015) for England and Britain; van Zanden and van Leeuwen (2012) for Holland to 1807; Malanima for Centre-North Italy; Broadberry, Guan and Li (2018) for China; Broadberry, Custodis and Gupta (2015) for India; Bassino et al. (2018) for Japan.",
  licence: "CC BY 4.0 (Maddison Project Database 2020)",
  controls: [
    {
      id: "log",
      label: "Logarithmic scale",
      help: "Equal steps for equal percentage changes: fairer for growth.",
      kind: "toggle",
      default: 1,
    },
    {
      id: "gaps",
      label: "Join across missing years",
      help: "Draw lines straight across gaps in the data, as many charts do.",
      kind: "toggle",
      default: 0,
    },
    {
      id: "breaks",
      label: "Show changes of definition",
      help: "Mark where a series switches territory or source.",
      kind: "toggle",
      default: 1,
    },
    {
      id: "band",
      label: "Assumed uncertainty before 1820",
      help: "Our assumption, not the dataset's: ± this percentage.",
      kind: "slider",
      min: 0,
      max: 50,
      step: 5,
      default: 0,
    },
    {
      id: "measure",
      label: "Measure",
      help: "Per head, or the size of the whole economy.",
      kind: "select",
      options: ["GDP per head", "Total GDP"],
      default: 0,
    },
  ],
  compute: divergencePlot,
  lessons: [
    "missing data",
    "changing definitions",
    "uncertainty ranges",
    "sensitivity to assumptions",
    "measurement limits",
    "unit of comparison",
  ],
  steps: [
    {
      kind: "question",
      title: "The question",
      who: "Teodor Vance",
      text: '"The numbers settle it," says Vance. "Europe was richer than Asia for centuries before any factory." Look before you agree.',
    },
    {
      kind: "predict",
      title: "Predict",
      text: "In these estimates, when does Britain's GDP per head first clearly exceed China's?",
      choices: ["Before 1500", "1500–1700", "1700–1800", "After 1800"],
      reveal:
        "In these national averages, England's estimate is above China's by 1400 (1,717 against 1,404), and Holland's is higher still when its series begins. But what exactly is being compared? Read on.",
    },
    {
      kind: "explore",
      title: "What is missing",
      text: 'Turn on "Join across missing years", then off again. Watch China and India.',
      uses: ["gaps"],
      items: [
        {
          text: "China has an estimate for every decade between 1000 and 1400.",
          truth: "false",
          why: "Only 1000, 1090 and 1120; then nothing until 1400. A straight line across that gap is a guess dressed as data.",
        },
        {
          text: "Britain's series is far more complete than India's before 1800.",
          truth: "true",
          why: "Britain has an estimate every decade from the 1250s; India's begins in 1600, at fifty-year steps.",
        },
        {
          text: "A line drawn from 1120 to 1400 shows how China's economy changed in between.",
          truth: "false",
          why: "It shows only that someone joined two points.",
        },
      ],
    },
    {
      kind: "explore",
      title: "What changed",
      text: "Look at the marked changes of definition, especially Holland between 1800 and 1820.",
      uses: ["breaks"],
      items: [
        {
          text: "Holland's economy shrank by more than a quarter between 1800 and 1820.",
          truth: "cannot tell",
          why: "The fall (4,184 to 3,006) coincides with a switch from Holland alone to the whole Netherlands, and to a different source. These were war years, so some decline is possible, but this series cannot measure it.",
        },
        {
          text: "Britain's series covers the same territory throughout.",
          truth: "false",
          why: "It is England to 1700, then Great Britain.",
        },
        {
          text: "When a series switches from a region to a country, levels before and after the switch are not directly comparable.",
          truth: "true",
          why: "A rich region's average is higher than its country's: the switch alone moves the line.",
        },
      ],
    },
    {
      kind: "judge",
      title: "How sure?",
      text: "Set the assumed uncertainty before 1820 to ±30%. Which comparisons survive?",
      uses: ["band"],
      items: [
        {
          text: "Britain was richer per head than China in 1800.",
          truth: "true",
          why: "3,343 against 926: even ±30% bands do not overlap.",
        },
        {
          text: "Britain was richer per head than China in 1500.",
          truth: "cannot tell",
          why: "1,697 against 1,207: with ±30% the bands overlap. The answer depends on how much you trust the estimates.",
        },
        {
          text: "The shaded band is part of the Maddison data.",
          truth: "false",
          why: "The database gives point estimates. The band is an assumption we added to test sensitivity.",
        },
      ],
    },
    {
      kind: "reflect",
      title: "Which comparison?",
      text: "Pomeranz (2000) compared England with the Yangzi delta, China's richest region, and found them broadly alike until about 1800. Broadberry, Guan and Li (2018), whose estimates are used here for China, find China's average well below England's centuries earlier. Both can be partly right: an empire's average is not its richest region. In a sentence or two: what would you need to know before deciding when the divergence began?",
      reveal:
        "You would want comparable units (region with region, or nation with nation), a sense of each estimate's uncertainty, and evidence other than GDP, such as wages, heights or literacy, that does not share its weaknesses.",
    },
  ],
  citations: cites(
    "mpd2020",
    "broadberry2015",
    "broadberry2018",
    "pomeranz2000",
    "huang2002",
  ),
  claims: [
    {
      id: "c-div-mpd",
      text: "The figures are the Maddison Project Database 2020 estimates, in 2011 international dollars.",
      status: "consensus",
      cites: ["mpd2020"],
    },
    {
      id: "c-div-pomeranz",
      text: "Pomeranz argued that Europe's and China's most advanced regions were broadly comparable until about 1800.",
      status: "disputed",
      cites: ["pomeranz2000", "huang2002"],
    },
    {
      id: "c-div-broadberry",
      text: "Broadberry, Guan and Li's national accounts place China's GDP per head below Britain's well before 1800.",
      status: "disputed",
      cites: ["broadberry2018"],
    },
  ],
  skill: "comparison",
};

/* --------------------------- 2. the Black Death in GDP --------------------------- */

const MED_LABELS: Record<string, string> = {
  "United Kingdom": "England",
  Netherlands: "Holland",
  Italy: "Centre-North Italy",
  Sweden: "Sweden",
  France: "France",
};

function medievalPlot(s: Record<string, number>): DataPlot {
  const pick =
    s.which === 1
      ? ["United Kingdom"]
      : s.which === 2
        ? ["United Kingdom", "Sweden", "France"]
        : Object.keys(MED_LABELS);
  const series = pick.map((k) => {
    let pts = movingAverage(MPD_MEDIEVAL[k], s.smooth);
    if (s.index) pts = indexTo(pts, 1340, 1347);
    return {
      id: k,
      label: MED_LABELS[k],
      points: pts as [number, number | null][],
    };
  });
  const eng = MPD_MEDIEVAL["United Kingdom"];
  const g = growth(eng, s.from, s.to);
  return {
    series,
    xLabel: "year",
    yLabel: s.index
      ? "index, 1340–47 = 100 (Holland: first years = 100)"
      : "GDP per head, 2011 int-$",
    marks: [[1348, "plague reaches England"]],
    note:
      g === null
        ? undefined
        : `England, ${s.from} to ${s.to}: ${g > 0 ? "+" : ""}${g}% (raw annual values).`,
  };
}

export const MEDIEVAL: Dataset = {
  id: "medieval",
  title: "Richer for the dead?",
  kicker: "Data · The Black Death in the national accounts",
  label: {
    kind: "real-data",
    text: "Real data: annual GDP per head, 1290–1500, from the Maddison Project Database 2020 (CC BY 4.0). Estimates by Broadberry et al. (England), van Zanden and van Leeuwen (Holland), Malanima (Centre-North Italy), Krantz (Sweden) and Ridolfi (France).",
  },
  ages: [7],
  question: "Did the Black Death make the survivors richer?",
  summary:
    "Five reconstructed economies through the fourteenth and fifteenth centuries. The plague hit them all. Did they all respond the same way?",
  provenance:
    "Maddison Project Database 2020 via the Our World in Data mirror. Annual values; Holland's series begins in 1348.",
  licence: "CC BY 4.0 (Maddison Project Database 2020)",
  controls: [
    {
      id: "index",
      label: "Show as index (1340–47 = 100)",
      help: "Compare changes rather than levels.",
      kind: "toggle",
      default: 1,
    },
    {
      id: "smooth",
      label: "Moving average",
      help: "Average over this many years to see through yearly noise.",
      kind: "slider",
      min: 1,
      max: 21,
      step: 2,
      default: 1,
    },
    {
      id: "which",
      label: "Economies",
      help: "Which series to show.",
      kind: "select",
      options: ["All five", "England only", "England, Sweden, France"],
      default: 0,
    },
    {
      id: "from",
      label: "Growth from",
      help: "Start year for England's growth figure.",
      kind: "slider",
      min: 1290,
      max: 1450,
      step: 1,
      default: 1340,
    },
    {
      id: "to",
      label: "Growth to",
      help: "End year for England's growth figure.",
      kind: "slider",
      min: 1350,
      max: 1500,
      step: 1,
      default: 1360,
    },
  ],
  compute: medievalPlot,
  lessons: [
    "correlation and causation",
    "confounders",
    "sensitivity to assumptions",
    "per-head arithmetic",
    "noise",
  ],
  steps: [
    {
      kind: "question",
      title: "The question",
      who: "Dr Amara Okafor",
      text: '"Follow the grain, then follow the money." The plague killed a large share of every population here. Did the survivors end up richer?',
    },
    {
      kind: "predict",
      title: "Predict",
      text: "What will the five series show after 1348?",
      choices: [
        "Richer everywhere",
        "Richer in some places, not in others",
        "Poorer everywhere",
      ],
      reveal:
        "England, Holland and Italy rise; Sweden and France barely move. Same shock, different outcomes.",
    },
    {
      kind: "explore",
      title: "Noise and trend",
      text: "Try a moving average of 1, then 11 years. Show England only.",
      uses: ["smooth", "which"],
      items: [
        {
          text: "England's GDP per head rose by roughly 30% between the 1340s and the late 1350s.",
          truth: "true",
          why: "From about 1,200 to about 1,560 in these estimates.",
        },
        {
          text: "Single years jump around so much that a growth rate between two chosen years can mislead.",
          truth: "true",
          why: "Year-to-year swings of 10% are common: endpoints matter.",
        },
      ],
    },
    {
      kind: "judge",
      title: "Cause or coincidence?",
      text: 'Move the "growth from" and "growth to" years. Watch England\'s growth figure.',
      uses: ["from", "to"],
      items: [
        {
          text: "Starting from 1316, a very low year in this series, makes England's growth to 1360 look bigger.",
          truth: "true",
          why: "1316 is 1,072; 1340 is 1,194. Pick a low start and growth swells.",
        },
        {
          text: "GDP per head can rise simply because the number of heads falls faster than output.",
          truth: "true",
          why: "It is a ratio: fewer people sharing the land can raise output per person even if total output falls.",
        },
        {
          text: "Because England's GDP per head rose after 1348, the plague caused the rise.",
          truth: "cannot tell",
          why: "The timing fits, but timing is not mechanism. Harvests, prices, war, the labour laws and the way the estimates were built all move these numbers too.",
        },
      ],
    },
    {
      kind: "reflect",
      title: "Same shock, different outcomes",
      text: "Sweden and France did not follow England. In a sentence or two: what kind of evidence would you need to explain why?",
      reveal:
        "Evidence about institutions and power (who held land, who could move, who set wages), about what each economy produced, and about how each estimate was made. Brenner made a sharper version of this comparison, between western and eastern Europe.",
    },
  ],
  citations: cites("mpd2020", "broadberry2015", "brenner1976", "pamuk2007"),
  claims: [
    {
      id: "c-med-mpd",
      text: "The series are the Maddison Project Database 2020 annual estimates.",
      status: "consensus",
      cites: ["mpd2020", "broadberry2015"],
    },
    {
      id: "c-med-brenner",
      text: "Brenner argued that the same demographic shock produced different outcomes because of class structure.",
      status: "disputed",
      cites: ["brenner1976"],
    },
  ],
  skill: "causation",
};

/* ------------------------------ 3. shipwrecks (simulated) ------------------------------ */

export interface Wreck {
  year: number;
  lo: number;
  hi: number;
  region: 0 | 1; // 0 north-west Mediterranean, 1 rest
  cargo: 0 | 1; // 0 amphorae, 1 barrels, sacks or unknown
}

/** Hidden "true" sailing intensity by century (centuries from -4 = 400–301 BC to 7 = AD 701–800). */
const INTENSITY: Record<number, number> = {
  [-4]: 20,
  [-3]: 30,
  [-2]: 55,
  [-1]: 90,
  1: 100,
  2: 85,
  3: 55,
  4: 45,
  5: 35,
  6: 30,
  7: 20,
};
export const CENTURIES = [-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7];

/** A deterministic simulated catalogue of wrecks, and the hidden truth it was drawn from. */
export function simulateWrecks(): {
  found: Wreck[];
  truth: Record<number, number>;
} {
  const r = rng(hash("chronicle-wrecks"));
  const found: Wreck[] = [];
  const truth: Record<number, number> = {};
  for (const c of CENTURIES) {
    const sunk = Math.round(INTENSITY[c] * 3);
    truth[c] = sunk;
    // Later cargoes travel more often in barrels and sacks, which leave fainter wrecks.
    const barrelShare = c <= 1 ? 0.1 : c === 2 ? 0.2 : c === 3 ? 0.35 : 0.5;
    for (let i = 0; i < sunk; i++) {
      const start = c < 0 ? c * 100 : (c - 1) * 100;
      const year = Math.round(start + r.next() * 100);
      const region = (r.next() < 0.55 ? 0 : 1) as 0 | 1;
      const cargo = (r.next() < barrelShare ? 1 : 0) as 0 | 1;
      // Discovery: amphora mounds are easy to spot; the north-west is searched hardest.
      const pFind = (cargo === 0 ? 0.6 : 0.2) * (region === 0 ? 1 : 0.45);
      if (r.next() > pFind) continue;
      const half =
        cargo === 0
          ? 25 + Math.round(r.next() * 50)
          : 75 + Math.round(r.next() * 150);
      const off = Math.round((r.next() - 0.5) * half * 0.6);
      found.push({
        year,
        lo: year - half + off,
        hi: year + half + off,
        region,
        cargo,
      });
    }
  }
  return { found, truth };
}

const WRECKS = simulateWrecks();

export function wreckCounts(s: Record<string, number>): Record<number, number> {
  const counts: Record<number, number> = Object.fromEntries(
    CENTURIES.map((c) => [c, 0]),
  );
  const span = (c: number): [number, number] =>
    c < 0 ? [c * 100, c * 100 + 100] : [(c - 1) * 100, c * 100];
  for (const w of WRECKS.found) {
    if (s.precise && w.hi - w.lo > 100) continue;
    if (s.region === 1 && w.region !== 0) continue;
    if (s.region === 2 && w.region !== 1) continue;
    if (s.cargo === 1 && w.cargo !== 0) continue;
    if (s.cargo === 2 && w.cargo !== 1) continue;
    if (s.method === 0) {
      const mid = (w.lo + w.hi) / 2;
      const c = CENTURIES.find((k) => mid >= span(k)[0] && mid < span(k)[1]);
      if (c !== undefined) counts[c] += 1;
    } else {
      for (const c of CENTURIES) {
        const [a, b] = span(c);
        const overlap = Math.max(0, Math.min(b, w.hi) - Math.max(a, w.lo));
        counts[c] += overlap / Math.max(1, w.hi - w.lo);
      }
    }
  }
  return counts;
}

const cx = (c: number) => (c < 0 ? c * 100 + 50 : (c - 1) * 100 + 50);

function wrecksPlot(s: Record<string, number>): DataPlot {
  const counts = wreckCounts(s);
  const series: DataPlot["series"] = [
    {
      id: "found",
      label: "Wrecks found (simulated)",
      points: CENTURIES.map((c) => [cx(c), Math.round(counts[c] * 10) / 10]),
    },
  ];
  if (s.truth)
    series.push({
      id: "truth",
      label: "Ships actually lost (hidden truth)",
      points: CENTURIES.map((c) => [cx(c), WRECKS.truth[c]]),
      dashed: true,
    });
  return {
    series,
    xLabel: "century (BC negative)",
    yLabel: "wrecks per century",
    note: s.truth
      ? "Only a simulation can show its hidden truth. Real historians never see the dashed line."
      : undefined,
  };
}

export const WRECKS_DATA: Dataset = {
  id: "wrecks",
  title: "Counting wrecks",
  kicker: "Data · Roman trade from the seabed",
  label: {
    kind: "simulated-data",
    text: "Simulated data. These wrecks are invented by a program built to behave like real wreck catalogues, with a peak in the late Republic and early Empire like the one discussed by Parker (1992) and Wilson (2009). No number here is a real count.",
  },
  ages: [5],
  question: "Did Mediterranean trade peak under the early Roman Empire?",
  summary:
    "Ancient wrecks have been counted by century and read as a measure of trade. But a wreck has to sink, survive, be found and be dated before it can be counted.",
  provenance:
    'Generated in the game from a hidden "true" number of sinkings per century, then filtered by cargo visibility, search effort by region, and dating precision.',
  licence: "Simulated: not real data, no licence needed",
  controls: [
    {
      id: "method",
      label: "Date assignment",
      help: "How a wreck dated to a range is placed in centuries.",
      kind: "select",
      options: ["Mid-point of the range", "Spread across the range"],
      default: 0,
    },
    {
      id: "precise",
      label: "Only wrecks dated within 100 years",
      help: "Drop loosely dated wrecks.",
      kind: "toggle",
      default: 0,
    },
    {
      id: "region",
      label: "Region",
      help: "Where the wreck was found.",
      kind: "select",
      options: ["All", "North-west Mediterranean", "Rest of the Mediterranean"],
      default: 0,
    },
    {
      id: "cargo",
      label: "Cargo",
      help: "What the wreck carried, as far as it can be seen.",
      kind: "select",
      options: ["All", "Amphorae", "Barrels, sacks or unknown"],
      default: 0,
    },
    {
      id: "truth",
      label: "Reveal the hidden truth",
      help: "Only possible because this is a simulation.",
      kind: "toggle",
      default: 0,
    },
  ],
  compute: wrecksPlot,
  lessons: [
    "selection bias",
    "proxies",
    "confounders",
    "sensitivity to assumptions",
    "measurement limits",
  ],
  steps: [
    {
      kind: "question",
      title: "The question",
      who: "Dr Hana Sato",
      text: '"Wrecks are lovely," says Sato. "They are also the worst-behaved data in archaeology." Did trade peak under the early Empire, as the wreck counts suggest?',
    },
    {
      kind: "predict",
      title: "Predict",
      text: "What will the simulated catalogue show?",
      choices: [
        "A clear peak under the early Empire",
        "A peak, but exaggerated by how wrecks are found",
        "No pattern at all",
      ],
      reveal:
        "There is a peak, as in real catalogues. Now see how much of its shape comes from the way wrecks are found and dated.",
    },
    {
      kind: "explore",
      title: "Dating",
      text: "Switch between mid-point and spread, then filter to precisely dated wrecks.",
      uses: ["method", "precise"],
      items: [
        {
          text: "Changing how a date range is assigned to centuries changes the height of the peak.",
          truth: "true",
          why: "Spreading loosely dated wrecks smears them into neighbouring centuries and flattens the peak.",
        },
        {
          text: "Keeping only precisely dated wrecks removes a random sample.",
          truth: "false",
          why: "Precise dates come mostly from amphora cargoes, which are commoner in some centuries: the filter is biased.",
        },
      ],
    },
    {
      kind: "judge",
      title: "Who gets found?",
      text: "Split by cargo and by region.",
      uses: ["cargo", "region"],
      items: [
        {
          text: "In this simulation, fewer late wrecks partly reflect cargoes in barrels and sacks, which leave fainter traces.",
          truth: "true",
          why: "Built in by design. In the real debate the same effect has been suggested; how large it is remains argued.",
        },
        {
          text: "More wrecks are found off the north-west coasts because more ships sailed there.",
          truth: "cannot tell",
          why: "Divers, surveys and archaeologists are concentrated there too: discovery bias.",
        },
        {
          text: "Lead pollution in Greenland ice, an independent proxy with different biases, also peaks under the early Empire.",
          truth: "true",
          why: "McConnell and colleagues (2018) found European lead emissions peaking under the Roman Empire and falling with the Antonine plague. Two proxies with different weaknesses agreeing is stronger than either alone.",
        },
      ],
    },
    {
      kind: "reflect",
      title: "The hidden truth",
      text: "Reveal the hidden truth. How far does the catalogue mislead, and in which direction? A sentence or two.",
      uses: ["truth"],
      reveal:
        "The catalogue exaggerates the early peak and understates later centuries, because amphora wrecks are easier to find and to date. Real historians never see the dashed line; they argue about it.",
    },
  ],
  citations: cites("parker1992", "wilson2009", "mcconnell2018"),
  claims: [
    {
      id: "c-wr-parker",
      text: "Parker's catalogue of ancient Mediterranean wrecks shows a peak in the late Republic and early Empire; its interpretation is debated.",
      status: "strong",
      cites: ["parker1992", "wilson2009"],
    },
    {
      id: "c-wr-lead",
      text: "Lead emissions recorded in Greenland ice peaked under the Roman Empire and fell with the Antonine plague.",
      status: "strong",
      cites: ["mcconnell2018"],
    },
  ],
  skill: "evidence",
};

/* --------------------------- 4. prices and wages (simulated) --------------------------- */

export interface PriceYear {
  year: number;
  wage: number; // pence per day
  grain: number;
  meat: number;
  cloth: number;
  fuel: number;
  silver: number; // grams of silver per penny
}

/** A simulated town, 1500–1650: a price revolution, and a debasement in the late 1540s. */
export function simulatePrices(): PriceYear[] {
  const r = rng(hash("chronicle-prices"));
  const out: PriceYear[] = [];
  for (let y = 1500; y <= 1650; y += 5) {
    const t = (y - 1500) / 150;
    const deb = y >= 1545 && y <= 1555 ? 1.35 : y > 1555 && y < 1565 ? 1.15 : 1;
    const silver = y < 1545 ? 0.8 : y <= 1550 ? 0.35 : y < 1561 ? 0.5 : 0.46;
    const noise = () => 1 + (r.next() - 0.5) * 0.12;
    out.push({
      year: y,
      wage: Math.round((6 + 7 * Math.pow(t, 1.1)) * 2) / 2,
      grain: Math.round(100 * (1 + 4.2 * t) * deb * noise()),
      meat: Math.round(100 * (1 + 2.4 * t) * deb * noise()),
      cloth: Math.round(100 * (1 + 1.5 * t) * deb * noise()),
      fuel: Math.round(100 * (1 + 2.2 * t) * deb * noise()),
      silver,
    });
  }
  return out;
}

export const PRICE_YEARS = simulatePrices();

const BASKETS = [
  { grain: 0.6, meat: 0.15, cloth: 0.15, fuel: 0.1 },
  { grain: 0.35, meat: 0.25, cloth: 0.25, fuel: 0.15 },
];

export function basketIndex(p: PriceYear, b: number): number {
  const w = BASKETS[b];
  return (
    p.grain * w.grain + p.meat * w.meat + p.cloth * w.cloth + p.fuel * w.fuel
  );
}

function pricesPlot(s: Record<string, number>): DataPlot {
  const baseYear = [1500, 1550, 1600][s.base] ?? 1500;
  const ref = PRICE_YEARS.find((p) => p.year === baseYear)!;
  const toSilver = (p: PriceYear, v: number) =>
    s.silver ? v * (p.silver / ref.silver) : v;
  const wageIdx = (p: PriceYear) => (toSilver(p, p.wage) / ref.wage) * 100;
  const priceIdx = (p: PriceYear) =>
    (toSilver(p, basketIndex(p, s.basket)) / basketIndex(ref, s.basket)) * 100;
  const pts = (f: (p: PriceYear) => number) =>
    PRICE_YEARS.map((p) => [p.year, Math.round(f(p))] as [number, number]);
  const series: DataPlot["series"] = [];
  if (s.view === 0 || s.view === 3)
    series.push({
      id: "wage",
      label: s.silver ? "Daily wage, in silver" : "Daily wage, in pence",
      points: pts(wageIdx),
    });
  if (s.view === 1 || s.view === 3)
    series.push({
      id: "basket",
      label: s.basket ? "Basket price (mixed)" : "Basket price (bread-heavy)",
      points: pts(priceIdx),
    });
  if (s.view === 2 || s.view === 3)
    series.push({
      id: "real",
      label: "Real wage",
      points: pts((p) => (wageIdx(p) / priceIdx(p)) * 100),
      dashed: s.view === 3,
    });
  const last = PRICE_YEARS.find((p) => p.year === 1600)!;
  const first = PRICE_YEARS[0];
  const real = (p: PriceYear) => p.wage / basketIndex(p, s.basket);
  return {
    series,
    xLabel: "year",
    yLabel: `index, ${baseYear} = 100`,
    log: false,
    marks: [[1545, "coinage debased"]],
    note: `Real wage 1600 against 1500 (${s.basket ? "mixed" : "bread-heavy"} basket): ${Math.round((real(last) / real(first) - 1) * 100)}%.`,
  };
}

export const PRICES: Dataset = {
  id: "prices",
  title: "Pennies and bread",
  kicker: "Data · Nominal and real wages",
  label: {
    kind: "simulated-data",
    text: "Simulated data. A fictional town's builders' wages and prices, 1500–1650, loosely shaped like a sixteenth-century \"price revolution\", with a debasement of the coinage in the late 1540s. The method (wages against a basket of consumables) is that of Phelps Brown and Hopkins (1956) and Allen (2001); the numbers are invented.",
  },
  ages: [9],
  question: "Were builders better off in 1600 than in 1500?",
  summary:
    "Money wages, prices, baskets, base years and the silver in a penny: every choice changes the answer, and some choices change the question.",
  provenance:
    "Generated in the game. Prices rise about fourfold for grain and less for other goods; wages roughly double; the penny loses silver in 1545–51.",
  licence: "Simulated: not real data, no licence needed",
  controls: [
    {
      id: "view",
      label: "Show",
      help: "Which series to draw.",
      kind: "select",
      options: ["Money wage", "Basket price", "Real wage", "All three"],
      default: 3,
    },
    {
      id: "base",
      label: "Base year",
      help: "The year set to 100.",
      kind: "select",
      options: ["1500", "1550", "1600"],
      default: 0,
    },
    {
      id: "basket",
      label: "Basket",
      help: "Whose spending the price index follows.",
      kind: "select",
      options: ["Bread-heavy (labourer)", "Mixed (craftsman)"],
      default: 0,
    },
    {
      id: "silver",
      label: "Measure money in silver",
      help: "Convert pence to grams of silver: what a penny actually contained.",
      kind: "toggle",
      default: 0,
    },
  ],
  compute: pricesPlot,
  lessons: [
    "nominal and real values",
    "changing definitions",
    "sensitivity to assumptions",
    "correlation and causation",
  ],
  steps: [
    {
      kind: "question",
      title: "The question",
      who: "Dr Amara Okafor",
      text: '"A builder earned sixpence a day in 1500 and a shilling in 1600," says Okafor. "Richer? Follow the bread."',
    },
    {
      kind: "predict",
      title: "Predict",
      text: "By 1600, will the builder's real wage be higher, about the same, or lower than in 1500?",
      choices: ["Higher", "About the same", "Lower"],
      reveal:
        "Lower: money wages doubled, but the price of a labourer's basket rose much faster.",
    },
    {
      kind: "explore",
      title: "Money and real",
      text: "Show all three series. Then change the base year.",
      uses: ["view", "base"],
      items: [
        {
          text: "Money wages doubled between 1500 and 1600, so builders were better off.",
          truth: "false",
          why: "Prices of what they bought rose faster: the real wage fell.",
        },
        {
          text: "Changing the base year changes the index numbers but not the ratio between any two years.",
          truth: "true",
          why: "An index is a ratio; rebasing rescales every year by the same factor.",
        },
      ],
    },
    {
      kind: "judge",
      title: "Whose basket? Whose penny?",
      text: "Switch baskets, then measure money in silver.",
      uses: ["basket", "silver"],
      items: [
        {
          text: "A labourer's bread-heavy basket shows a bigger fall in real wages than a craftsman's mixed basket.",
          truth: "true",
          why: "Grain rose fastest, so whoever spent most on bread lost most.",
        },
        {
          text: "Part of the jump in prices in the late 1540s is a change in what a penny was.",
          truth: "true",
          why: "The penny lost more than half its silver: prices in pence rose partly because the unit shrank.",
        },
        {
          text: "This dataset shows that American silver caused the price rise.",
          truth: "cannot tell",
          why: "Hamilton (1934) blamed American treasure; Goldstone (1984) stressed population growth and urbanisation. A price series cannot choose between causes.",
        },
      ],
    },
    {
      kind: "reflect",
      title: "Measurement is a choice",
      text: "In a sentence or two: which of your choices (basket, base, unit of money) most changed the answer, and which only changed the numbers?",
      reveal:
        "The basket and the unit of money changed the answer; the base year changed only the numbers. Good measurement means saying which choices you made, and why.",
    },
  ],
  citations: cites(
    "phelpsbrown1956",
    "allen2001",
    "hamilton1934",
    "goldstone1984",
    "humphries2019",
  ),
  claims: [
    {
      id: "c-pr-method",
      text: "Real wages are measured by comparing money wages with the cost of a basket of consumables.",
      status: "consensus",
      cites: ["phelpsbrown1956", "allen2001"],
    },
    {
      id: "c-pr-cause",
      text: "The causes of the sixteenth-century price rise are debated: American silver, population growth and urbanisation have all been argued.",
      status: "disputed",
      cites: ["hamilton1934", "goldstone1984"],
    },
  ],
  skill: "evidence",
};

export const DATASETS: Dataset[] = [DIVERGENCE, MEDIEVAL, WRECKS_DATA, PRICES];
