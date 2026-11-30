/**
 * Simulation: grain and bread prices in a pre-modern city over two years after a bad harvest.
 * Inelastic demand, private stocks and hoarding, imports limited by transport cost,
 * taxation in kind, state granaries (Han "ever-normal" or Roman annona style) and money.
 */
import type { SimModel, SimRun } from "../types";
import { cites } from "../cites";

const MONTHS = Array.from({ length: 24 }, (_, i) => i);
const EPS = 0.5; // price elasticity of demand for staple grain (illustrative)

export function runGrain(v: Record<string, number>): SimRun {
  const policy = Math.round(v.policy); // 0 none, 1 ever-normal, 2 distribution (annona)
  let M = 1; // price level
  let G = v.granary; // state stock, in months of city consumption
  let private_ = 0;
  let fast = 100; // holders' sense of the price trend: fast and slow moving averages
  let slow = 100;
  let importsDue = 0;
  let last = 100;
  const nominal: number[] = [];
  const real: number[] = [];
  const hungry: number[] = [];
  const stock: number[] = [];
  for (const t of MONTHS) {
    if (t % 12 === 0) {
      const H = 12 * (t === 0 ? v.harvest / 100 : 1);
      const T = H * (v.tax / 100);
      if (policy >= 1) G += T; // tax grain stored by the state
      private_ += H - T; // otherwise it leaves for the capital or the army
    }
    M += (v.money - M) * 0.15;
    const p0 = 100 * M;
    const monthsLeft = 12 - (t % 12);
    // Hoarders hold back when they think prices are rising.
    const trend = Math.max(0, Math.min(1, ((fast - slow) / slow) * 2));
    const hold = v.hoard * 0.4 * trend;
    // Holders plan to spread their stock to the next harvest, keeping a little in reserve.
    const release = Math.max(
      0,
      Math.min(private_, (private_ / (monthsLeft + 0.5)) * (1 - hold)),
    );
    private_ -= release;
    // Merchants bring grain if last month's price paid for the carriage; ships take time.
    const importPrice = p0 * (1 + v.transport / 100);
    const want =
      0.6 * Math.max(0, Math.min(1, (last - importPrice) / importPrice));
    importsDue = 0.5 * importsDue + 0.5 * want;
    let supply = release + importsDue;
    // Distribution outside the market (annona): recipients stop buying.
    let dole = 0;
    if (policy === 2 && G > 0) {
      dole = Math.min(G, 0.25);
      G -= dole;
    }
    const buyers = 1 - dole;
    let price = p0 * Math.pow(Math.max(0.05, supply / buyers), -1 / EPS);
    if (policy === 1) {
      // Sell when dear, buy when cheap, in proportion to how far the price has strayed.
      if (price > 1.1 * p0 && G > 0) {
        const sell = Math.min(
          G,
          (1.5 * G) / monthsLeft,
          0.3,
          0.4 * (price / p0 - 1.1),
        );
        G -= sell;
        supply += sell;
      } else if (price < 0.95 * p0) {
        const buy = Math.min(0.1, 0.4 * (0.95 - price / p0));
        G += buy;
        supply -= buy;
      }
      price = p0 * Math.pow(Math.max(0.05, supply / buyers), -1 / EPS);
    }
    price = Math.min(price, 8 * p0);
    const short = Math.max(0, 1 - supply / buyers);
    nominal.push(Math.round(price));
    real.push(Math.round(price / M));
    hungry.push(Math.round(short * buyers * 100));
    stock.push(Math.round(G * 100) / 100);
    fast = 0.5 * fast + 0.5 * (price / M);
    slow = 0.85 * slow + 0.15 * (price / M);
    last = price;
  }
  return {
    x: MONTHS,
    series: [
      { id: "nominal", label: "Grain price (normal = 100)", y: nominal },
      { id: "real", label: "Price in real terms", y: real },
      { id: "hungry", label: "Households short of grain (%)", y: hungry },
      { id: "stock", label: "State stock (months of supply)", y: stock },
    ],
    stats: {
      peakReal: Math.max(...real),
      meanReal: Math.round(real.slice(0, 12).reduce((a, b) => a + b, 0) / 12),
      peakNominal: Math.max(...nominal),
      monthsDear: real.filter((p) => p >= 150).length,
      peakHungry: Math.max(...hungry),
    },
  };
}

const base = {
  harvest: 70,
  transport: 60,
  tax: 10,
  hoard: 0.4,
  granary: 1,
  policy: 0,
  money: 1,
};

export const GRAIN: SimModel = {
  id: "grain",
  title: "Follow the grain",
  kicker: "Simulation · Grain and bread prices",
  label: {
    kind: "simplified-model",
    text: "Simplified explanatory model of one city's grain market over two years. Numbers are illustrative indices (normal price = 100), not ancient prices.",
  },
  ages: [5],
  summary:
    "A harvest fails. Farmers and merchants hold stocks; some hoard. Imports come if the price pays for the carriage. The state taxes grain, and may store it, sell it cheap or give it away. Watch the price, and who goes short.",
  params: [
    {
      id: "harvest",
      label: "Harvest, year one",
      min: 40,
      max: 130,
      step: 5,
      unit: "% of normal",
      help: "The local harvest in the first year. The second year is normal.",
    },
    {
      id: "transport",
      label: "Transport cost",
      min: 10,
      max: 200,
      step: 5,
      unit: "% of price",
      help: "What it costs to bring grain in, as a share of its normal price. Low by sea or river, high overland.",
    },
    {
      id: "tax",
      label: "Tax in kind",
      min: 0,
      max: 40,
      step: 5,
      unit: "% of harvest",
      help: "Grain taken by the state. Without granaries it leaves for the capital or the army.",
    },
    {
      id: "hoard",
      label: "Hoarding",
      min: 0,
      max: 1,
      step: 0.1,
      unit: "index",
      help: "How strongly holders keep grain back when prices are rising.",
    },
    {
      id: "granary",
      label: "State stock at harvest",
      min: 0,
      max: 6,
      step: 0.5,
      unit: "months",
      help: "Grain in public granaries, in months of the city's consumption.",
    },
    {
      id: "policy",
      label: "Granary rule",
      min: 0,
      max: 2,
      step: 1,
      options: [
        "No state granary",
        "Ever-normal: buy cheap, sell dear",
        "Distribution to citizens",
      ],
      help: "How public grain is used.",
    },
    {
      id: "money",
      label: "Money supply",
      min: 0.5,
      max: 2,
      step: 0.1,
      unit: "× normal",
      help: "More coin chasing the same grain raises all prices, slowly.",
    },
  ],
  defaults: base,
  presets: [
    {
      id: "inland",
      label: "An inland town, no granary",
      school:
        "A market town far from water, with no public stores: the city most exposed to a bad harvest.",
      values: { ...base, transport: 150, granary: 0, policy: 0, hoard: 0.6 },
      cites: ["erdkamp2005", "garnsey1988"],
    },
    {
      id: "rome",
      label: "Rome and the annona",
      school:
        "A capital fed by sea and by provincial tax grain, with free distributions to a share of its citizens.",
      values: {
        ...base,
        transport: 25,
        tax: 15,
        granary: 3,
        policy: 2,
        hoard: 0.4,
      },
      cites: ["garnsey1988", "erdkamp2005"],
    },
    {
      id: "han",
      label: "Han ever-normal granary",
      school:
        "Public granaries that buy when grain is cheap and sell when it is dear, as proposed under the Western Han.",
      values: {
        ...base,
        transport: 90,
        tax: 10,
        granary: 2,
        policy: 1,
        hoard: 0.4,
      },
      cites: ["swann1950"],
    },
  ],
  run: runGrain,
  charts: [
    {
      title: "Grain price",
      series: ["nominal", "real"],
      yLabel: "normal = 100",
      yMin: 0,
    },
    {
      title: "Households short of grain",
      series: ["hungry"],
      yLabel: "%",
      yMin: 0,
      yMax: 60,
    },
  ],
  occurred: [
    {
      id: "f-grain-inelastic",
      text: "Because people must keep buying their staple, a shortfall in grain raised prices far more than in proportion. Ancient grain markets were also fragmented and land transport was costly.",
      status: "strong",
      cites: ["erdkamp2005"],
      test: ({ current, values }) =>
        values.harvest <= 85
          ? current.stats.peakReal - 100 >= 2 * (100 - values.harvest)
          : null,
    },
    {
      id: "f-grain-crisis",
      text: "Food shortages were frequent in Graeco-Roman cities; famines with mass death were rare. Cities and rulers had many ways of responding.",
      status: "strong",
      cites: ["garnsey1988"],
      test: () => null,
    },
    {
      id: "f-grain-rome",
      text: "At Rome, grain was sold at a subsidised price from 123 BC under Gaius Gracchus and distributed free from 58 BC under Clodius; under Augustus about 200,000 citizens received it (ancient figures, and estimates vary).",
      status: "strong",
      cites: ["garnsey1988", "erdkamp2005"],
      test: () => null,
    },
    {
      id: "f-grain-han",
      text: 'Under Emperor Xuan (first century BC) the official Geng Shouchang proposed "ever-normal" granaries, to buy grain when cheap and sell it when dear (Han shu 24).',
      status: "strong",
      cites: ["swann1950"],
      test: ({ current, values }) =>
        Math.round(values.policy) === 1 && values.granary >= 1
          ? current.stats.meanReal <
            runGrain({ ...values, policy: 0 }).stats.meanReal
          : null,
    },
    {
      id: "f-grain-later",
      text: "State granaries had a long life in China: the Qing ran a vast civilian granary system between 1650 and 1850.",
      status: "consensus",
      cites: ["will1991"],
      test: () => null,
    },
  ],
  model: [
    "Each month, holders release part of their remaining stock; when prices are rising, hoarders hold more back.",
    "The price is whatever makes buyers take the grain on offer. Demand barely responds to price (elasticity 0.5), so small shortfalls mean big rises.",
    "Merchants import next month if the price exceeds the normal price plus the cost of carriage.",
    "Taxes take grain at harvest; a granary rule decides whether the state stores, sells or distributes it. Money moves the whole price level slowly.",
  ],
  counterfactuals: [
    '"Rome without the annona" or "an inland town with a Han granary" are counterfactuals: plausible institutions moved to places that did not have them. They show what the mechanism could do, not what happened.',
    "A counterfactual is only as good as its realism: free distribution at Rome depended on an empire's tax grain, which an inland town could not command.",
  ],
  assumptions: [
    "One market, one grain, one price: no regional markets, no bread as distinct from grain, no quality differences.",
    "Hoarders follow a simple rule; real merchants, landlords and officials had politics, contracts and reputations.",
    "Imports have no capacity limit beyond a fixed monthly maximum, and arrive in a month.",
    "The elasticity of demand is assumed, not measured for any ancient city.",
    '"Households short of grain" is a rough indicator, not a count of the hungry; who went hungry depended on wealth, status and charity.',
  ],
  investigation: [
    {
      kind: "question",
      title: "The question",
      who: "Dr Amara Okafor",
      text: '"Follow the grain." A harvest falls short by a third. Who goes short, and for how long, and what could a city or an empire do about it?',
    },
    {
      kind: "predict",
      title: "Predict",
      text: "In the inland town with no granary, which single change would most lower the average price over the year after the bad harvest?",
      preset: "inland",
      metric: "meanReal",
      goal: "min",
      choices: [
        {
          id: "transport",
          text: "Halve the cost of transport",
          apply: { transport: 75 },
        },
        { id: "hoard", text: "Stop all hoarding", apply: { hoard: 0 } },
        {
          id: "granary",
          text: "Build a two-month ever-normal granary",
          apply: { granary: 2, policy: 1 },
        },
        { id: "tax", text: "Abolish the tax in kind", apply: { tax: 0 } },
      ],
    },
    {
      kind: "run",
      title: "Run the inland town",
      preset: "inland",
      text: "Load the inland town. Watch the price peak, and the months of dearth.",
    },
    {
      kind: "compare",
      title: "Rome and Chang'an",
      presets: ["rome", "han"],
      text: "Now load Rome with the annona, and a Han ever-normal granary. Each blunts the crisis differently: one by feeding citizens outside the market, one by trading in it.",
    },
    {
      kind: "reflect",
      title: "Limits",
      text: "What can this model not tell you about a real ancient food crisis?",
      limits: [
        {
          id: "who",
          text: "Who actually went hungry: slaves, the poor, peasants in the countryside.",
          response:
            "Yes. Prices are averages; hunger falls on particular people. The model has no social structure.",
        },
        {
          id: "politics",
          text: "The politics: riots, patrons, emperors buying loyalty with bread.",
          response:
            "Right. At Rome, the grain supply was politics. A price chart cannot show that.",
        },
        {
          id: "numbers",
          text: "Real prices, since its numbers are indices.",
          response:
            "True, and important: never quote a model's index as an ancient price.",
        },
        {
          id: "proved",
          text: "Nothing: the annona preset works, which proves it worked in Rome.",
          response:
            "No. The preset works because the mechanism was written into it. Whether it worked in Rome is a question for the sources.",
        },
      ],
    },
  ],
  citations: cites("garnsey1988", "erdkamp2005", "swann1950", "will1991"),
  skill: "causation",
};
