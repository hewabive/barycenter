import { KEPT_WITHIN } from "../src/forming.ts";
import { cumulativeOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GRAVITY,
  JUPITER_MASS,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { type Disk, FABRYCKY, type Kept, type Ledger } from "./seen.ts";
import { FEW, unsureEmpty, unsureOf, whereEmpty } from "./sure.ts";
import {
  daysOf,
  HALVES,
  keplerLikeOf,
  type Measure,
  type Picked,
  SIGHTED,
  type TieName,
} from "./tie.ts";

export interface Spread {
  down: number;
  up: number;
  from: string;
}

export interface Target {
  id: string;
  theirs: number;
  upTo?: number;
  shown: string;
  bound: [number, number];
  error: Spread | null;
  issues: Partial<Record<LayoutName, Sides>>;
  says: string;
  over?: number;
}

export interface Sides {
  low?: number;
  high?: number;
}

export interface Row extends Target {
  ours: number;
  few?: number;
}

export interface Score {
  within: number;
  miss: number;
}

export interface Judged {
  rows: Row[];
  tags: Tag[];
  sigmas: number[];
  valueless: number[];
  score: Score;
  spread: Score;
}

export interface Conserved {
  id: string;
  count: number;
  says: string;
}

export type Where = "within" | "near" | "out";

export type Tag = "input" | "held" | "beside" | "told";

export type LayoutName = "module" | "ladder" | "layer";

const AU_FROM = 0.03;
const FULTON = {
  orbits: [2.15, 1.6, 1.54, 2.7, 2.71, 8.83, 6.54, 9.39, 8.39, 4.6, 4.73],
  metals: [0.87, 9.12, 2.92, 7.47, 18.2, 24.9],
  giants: 16.6,
  all: 33.5,
};
const ORBIT_ERRORS: [number, number][] = [
  [0.354, 1.081],
  [0.438, 0.932],
  [0.322, 1.088],
  [0.415, 1.508],
  [0.58, 1.455],
  [1.204, 2.11],
  [0.462, 2.79],
  [1.531, 2.338],
  [1.551, 2.799],
  [2.335, 3.082],
  [4.655, 7.509],
];
const GIANTS_ERRORS: [number, number][] = [
  [0.122, 0.8],
  [0.263, 0.618],
  [0.023, 0.625],
  [0.235, 0.888],
  [0.13, 0.87],
  [1.286, 0.852],
  [0.361, 1.389],
  [0.62, 1.802],
  [0.607, 2.326],
  [0.931, 2.225],
  [2.114, 5.225],
];
const METALS_ERRORS: [number, number][] = [
  [0.345, 3.398],
  [2.918, 4.899],
  [1.317, 1.884],
  [1.68, 2.676],
  [2.002, 5.503],
  [5.11, 6.855],
];
const ORBIT_GROUPS = [[0], [1], [2], [3], [4], [5], [6], [7], [8, 9, 10]];
const METAL_GROUPS = [[0, 1, 2], [3], [4], [5]];
const ORBIT_BINS = { from: AU_FROM, width: 0.63 };
const METAL_BINS = { from: -0.5, width: 0.15 };
const SURVEYED = { reach: 2.5, pull: 20 };
const COUNTED = { reach: 4 ** (2 / 3), pull: 30 };
const FACTOR = 2;
export const LONE = { suns: { times: 1.8, error: 0.2 }, red: { times: 1.4, error: 0.1 } };
const SLOPE = { johnson: 1.2, below: 0.2, fischer: 2.0 };
const FIT = { rounds: 60, halvings: 50, close: 1e-10, most: 1 - 1e-6 };
const BOOTSTRAP = { draws: 400, seed: 1 };
const MISS_MOST = Math.log(1000);
const FREE_ISSUE = 125;
const FULL_ISSUE = 236;
const COLD_ISSUE = 130;
const TIGHT_ISSUE = 130;
const CLOSE_IN_ISSUE = 236;
const SPARSE_ROW = "hsu-2-32";
const LONE_ISSUE = 159;
const TIE_ISSUE = 394;
const VALLEY_ISSUE = 170;
const INNER_ISSUE = 389;
const INNER_GROUPS = 3;
const DESERT_ISSUE = 170;
const SCATTER_ISSUE = 198;
const FLUNG_ISSUE = 122;
const PATH_ISSUE = 236;
const IRON_SLOPE_ISSUE = 429;
const COLD_GIANTS_ISSUE = 394;
const SCARCE_ISSUE = 773;
const HSU = {
  periods: [0.5, 8, 32, 128],
  sizes: [1, 2, 4],
  rates: [
    [0.093, 0.187, 0.271],
    [0.029, 0.178, 0.274],
  ],
  errors: [
    [
      [0.0097, 0.0118],
      [0.0245, 0.0361],
      [0.0624, 0.0795],
    ],
    [
      [0.0047, 0.0053],
      [0.0153, 0.0179],
      [0.0338, 0.0362],
    ],
  ] as [number, number][][],
};
const VALLEY = {
  days: 100,
  smear: 0.12,
  bins: [
    [1.29, 1.43, 0.08, 0.013],
    [1.59, 1.77, 0.0334, 0.0092],
    [2.19, 2.43, 0.098, 0.016],
  ],
  floor: 1,
  peak: 2,
};
const VALLEY_FALL = { theirs: 0.09, error: [0.02, 0.04] as [number, number] };
const VALLEY_FIT = {
  days: [3, 30],
  sizes: [1, 4],
  sought: [1.5, 2.5],
  slopes: [-0.4, 0.4],
  step: 0.01,
  width: 0.05,
  beside: 3,
  reach: 4,
};
const VALLEY_SPAN = Math.log(VALLEY_FIT.days[1] / VALLEY_FIT.days[0]);
const DESERT = { days: 4, sizes: [2, 8], theirs: 0.0061, error: 0.0007, smear: 0.07 };
const EARTHS = { jupiter: JUPITER_MASS / EARTH_MASS, sun: SUN_MASS / EARTH_MASS };
const SCATTERS: {
  id: string;
  least: number;
  most: number;
  theirs: number;
  error: [number, number];
  says: string;
}[] = [
  {
    id: "scatter-terran",
    least: 0,
    most: 2.04,
    theirs: 0.0403,
    error: [0.0064, 0.0094],
    says: "under 2.04 Earths",
  },
  {
    id: "scatter-neptunian",
    least: 2.04,
    most: 0.414 * EARTHS.jupiter,
    theirs: 0.146,
    error: [0.013, 0.017],
    says: "of 2.04 Earths to 0.414 Jupiters",
  },
  {
    id: "scatter-jovian",
    least: 0.414 * EARTHS.jupiter,
    most: 0.08 * EARTHS.sun,
    theirs: 0.0737,
    error: [0.0045, 0.0046],
    says: "of 0.414 Jupiters to 0.08 Suns",
  },
];
const SCATTER_DAYS = 100;
const SCATTER_LEAST = 3;
const INNERMOST = [0.03, 0.01];
const SMALL = { most: 100, within: 1, share: 0.99 };
const LEAST = 30;
const GIANT = 30;
const JUPITERS = [0.3, 3];
const HOT = { days: 10, jupiters: 0.1, theirs: 0.012, error: 0.0038 };
const FREE = { least: 0.33, most: 6660, wide: 10 };
const LINK_ROWS: {
  id: string;
  theirs: number;
  error: [number, number];
  from: string;
  says: string;
  issues?: Target["issues"];
}[] = [
  {
    id: "rv-inner",
    theirs: 0.276,
    error: [0.048, 0.058],
    from: "Rosenthal and others 2022, table 2",
    says: "stars with a planet of 2 to 30 Earths of M sin i from 0.023 to 1 AU (Rosenthal 2022: P(I), from radial velocities)",
    issues: { module: { high: PATH_ISSUE } },
  },
  {
    id: "cold-inner",
    theirs: 0.41,
    error: [0.13, 0.15],
    from: "Rosenthal and others 2022, table 2",
    says: "of those, stars with a giant of 30 to 6000 Earths of M sin i from 0.23 to 10 AU (Rosenthal 2022: P(O|I), against P(O) 0.176)",
    issues: { module: { low: COLD_GIANTS_ISSUE } },
  },
  {
    id: "inner-cold",
    theirs: 0.42,
    error: [0.13, 0.17],
    from: "Rosenthal and others 2022, table 2",
    says: "of stars with such a giant, those with such an inner planet (Rosenthal 2022: P(I|O), against P(I) 0.276)",
  },
  {
    id: "cold-small-2023",
    theirs: 0.093,
    error: [0.029, 0.077],
    from: "Bonomo and others 2023, section 4.2",
    says: "of stars Kepler finds a planet of 1 to 20 Earths and 1 to 4 Earth radii crossing inside 100 days, those with a giant of 0.3 to 13 Jupiters of M sin i along the same look from 1 to 10 AU (Bonomo 2023, against 0.202 of all stars by Wittenmyer and others 2020)",
    issues: { module: { low: COLD_GIANTS_ISSUE } },
  },
  {
    id: "cold-small-2025",
    theirs: 0.111,
    error: [0.018, 0.025],
    from: "Bonomo and others 2025, section 4.1",
    says: "of stars with a planet of 1 to 20 Earths inside 100 days and none of 20 Earths or more, 134 found crossing by Kepler and 83 of M sin i, those with a giant of 0.5 to 20 Jupiters of M sin i from 1 to 10 AU (Bonomo 2025, against 0.098)",
    issues: { module: { low: COLD_GIANTS_ISSUE } },
  },
  {
    id: "small-cold-2025",
    theirs: 0.32,
    error: [0.11, 0.11],
    from: "Bonomo and others 2025, section 4.1",
    says: "of stars with such a giant, those with such a planet, by Bayes from ours of stars with a planet of 2 to 20 Earths of M sin i inside 0.5 AU, of `cold-small-2025` and of stars with such a giant (Bonomo 2025, from P(SP) 0.281 of Rosenthal 2022)",
  },
  {
    id: "cold-super",
    theirs: 0.32,
    error: [0.08, 0.08],
    from: "Zhu and Wu 2018, section 4",
    says: "of stars with a super-Earth inside 400 days, 22 of 1 to 4 Earth radii found crossing by Kepler and 32 under 20 Earths of M sin i pulling them 1 m/s or more, those with a giant of 0.3 Jupiters or more of M sin i from 400 to 8000 days (Zhu and Wu 2018, against 0.10)",
    issues: everywhere({ low: TIE_ISSUE }),
  },
  {
    id: "super-cold",
    theirs: 0.9,
    error: [0.2, 0.2],
    from: "Zhu and Wu 2018, section 2.2",
    says: "of stars with such a giant, those with such a planet, by Bayes from ours of stars with a planet of 1 Earth radius or more inside 400 days, of `cold-super` and of stars with such a giant (Zhu and Wu 2018, from P(SE) 0.30)",
    issues: { module: { high: TIE_ISSUE } },
  },
];
const LADDER_INPUTS = /^(giants-\d+|orbit-[\d-]+|hot|stretch|round|seen-together)$/;
const TOLD = new Set(["chains"]);
const LADDER_BESIDE = new Set(["seen-2", "seen-3", "seen-alone"]);
const LAYER_INPUTS =
  /^(giants-\d+|orbit-[\d-]+|iron-slope|stretch|round|hsu-.+|seen-.+|periods-.+|apart(-10)?|heavier|valley(-[\d.]+)?|free(-slope)?)$/;
const LAYER_BESIDE = new Set(["valley-fall", "desert"]);

const giantsOf = (disk: Disk) => disk.bodies.filter(({ mass }) => mass >= LEAST);

const thrownOf = ({ ejected }: Disk) => ejected.map(({ mass }) => mass);

const wideOf = ({ bodies }: Disk) =>
  bodies.filter(({ orbit }) => orbit > FREE.wide).map(({ mass }) => mass);

const freeMassesOf = (disk: Disk) => [
  ...thrownOf(disk),
  ...(disk.free?.added ?? []),
  ...wideOf(disk),
];

function dexesOf(masses: number[], edges: number[]): number[] {
  const counts = edges.slice(1).map(() => 0);
  const last = edges.length - 1;
  for (const mass of masses) {
    const above = edges.findIndex((edge) => edge > mass);
    if (mass >= edges[0] && mass <= edges[last]) {
      counts[above < 0 ? last - 1 : above - 1]++;
    }
  }
  return counts;
}

function unrecordedOf(disk: Disk): boolean {
  if (disk.free === undefined) {
    return false;
  }
  const { edges, wanted, added } = disk.free;
  const present = dexesOf([...thrownOf(disk), ...wideOf(disk)], edges);
  const drawn = dexesOf(added, edges);
  return wanted.some((count, dex) => present[dex] + drawn[dex] !== Math.max(count, present[dex]));
}

const perHundredOf = (disks: Disk[], least: number, inner: number, outer: number) =>
  (100 *
    disks.reduce(
      (sum, disk) =>
        sum +
        giantsOf(disk).filter(
          ({ orbit, mass }) => mass >= least && mass < 6000 && orbit >= inner && orbit < outer,
        ).length,
      0,
    )) /
  disks.length;

const binOf = (bins: { from: number; width: number }, index: number) => [
  bins.from * Math.exp(bins.width * index),
  bins.from * Math.exp(bins.width * (index + 1)),
];

const idOf = (kind: string, group: number[]) =>
  group.length === 1 ? `${kind}-${group[0]}` : `${kind}-${group[0]}-${group[group.length - 1]}`;

const metalBinOf = (iron: number) => Math.floor((iron - METAL_BINS.from) / METAL_BINS.width);

function starsOf(irons: number[]): number[] {
  const stars = FULTON.metals.map(() => 0);
  for (const iron of irons) {
    const bin = metalBinOf(iron);
    if (bin >= 0 && bin < stars.length) {
      stars[bin] += 1;
    }
  }
  return stars;
}

export function spreadOf(
  value: number,
  parts: { weight: number; error: [number, number] }[],
  from: string,
): Spread {
  const [below, above] = [0, 1].map((side) =>
    Math.sqrt(parts.reduce((sum, { weight, error }) => sum + (weight * error[side]) ** 2, 0)),
  );
  return {
    down: below < value ? -Math.log(1 - below / value) : Number.POSITIVE_INFINITY,
    up: Math.log(1 + above / value),
    from,
  };
}

export const factorOf = (theirs: number): [number, number] => [theirs / FACTOR, theirs * FACTOR];

export function primariesOf(
  theirs: number,
  error: [number, number],
  from: string,
  lone: { times: number; error: number } = LONE.suns,
): Pick<Target, "theirs" | "upTo" | "shown" | "bound" | "error"> {
  const upTo = theirs * lone.times;
  const printed = spreadOf(theirs, [{ weight: 1, error }], from);
  return {
    theirs,
    upTo,
    shown: `${theirs} to ${shownOf(upTo)}`,
    bound: [factorOf(theirs)[0], factorOf(upTo)[1]],
    error: {
      down: printed.down,
      up: Math.hypot(printed.up, Math.log(1 + lone.error / lone.times)),
      from: `${from}, and upward the ${lone.times} ± ${lone.error} times more round lone stars (Moe and Kratter 2021, section 2.4)`,
    },
  };
}

function hostsOf(disks: Disk[], { reach, pull }: { reach: number; pull: number }): boolean[] {
  const pullOf = (orbit: number, mass: number) =>
    ((mass * EARTH_MASS) / SUN_MASS) *
    Math.sqrt((GRAVITY * SUN_MASS) / (orbit * ASTRONOMICAL_UNIT));
  return disks.map((disk) =>
    giantsOf(disk).some(({ orbit, mass }) => orbit < reach && pullOf(orbit, mass) > pull),
  );
}

function slopeOfIron(disks: Disk[], hosts: boolean[]): number {
  return slopeOf(
    disks.map(({ iron }) => Math.LN10 * iron),
    hosts,
  );
}

export function slopeOf(lifts: number[], hosts: boolean[]): number {
  const count = hosts.filter((host) => host).length;
  if (count === 0 || count === lifts.length) {
    return 0;
  }
  const likelihoodOf = (level: number, slope: number) =>
    lifts.reduce((sum, lift, index) => {
      const chance = Math.min(FIT.most, Math.exp(level + slope * lift));
      return sum + Math.log(hosts[index] ? chance : 1 - chance);
    }, 0);
  let [level, slope] = [Math.log(count / lifts.length), 0];
  let best = likelihoodOf(level, slope);
  for (let round = 0; round < FIT.rounds; round++) {
    let [toLevel, toSlope, levels, both, slopes] = [0, 0, 0, 0, 0];
    for (const [index, lift] of lifts.entries()) {
      const chance = Math.exp(level + slope * lift);
      if (chance >= FIT.most) {
        continue;
      }
      if (hosts[index]) {
        toLevel += 1;
        toSlope += lift;
        continue;
      }
      const odds = chance / (1 - chance);
      const bend = odds / (1 - chance);
      toLevel -= odds;
      toSlope -= odds * lift;
      levels -= bend;
      both -= bend * lift;
      slopes -= bend * lift * lift;
    }
    const determinant = levels * slopes - both * both;
    if (!(determinant > 0)) {
      break;
    }
    const stepLevel = -(slopes * toLevel - both * toSlope) / determinant;
    const stepSlope = -(levels * toSlope - both * toLevel) / determinant;
    let share = 1;
    for (let halving = 0; halving < FIT.halvings; halving++) {
      const tried = likelihoodOf(level + share * stepLevel, slope + share * stepSlope);
      if (tried >= best) {
        best = tried;
        break;
      }
      share /= 2;
    }
    level += share * stepLevel;
    slope += share * stepSlope;
    if (Math.abs(share * stepSlope) < FIT.close && Math.abs(share * stepLevel) < FIT.close) {
      break;
    }
  }
  return slope;
}

export function targetsOf(irons: number[]): Target[] {
  const far = binOf(ORBIT_BINS, FULTON.orbits.length - 1)[1];
  const fig2 = "Fulton and others 2021, figure 2, 15.9 to 84.1 %, summed in quadrature";
  const targets: Target[] = [
    {
      id: "giants-300",
      theirs: FULTON.giants,
      shown: String(FULTON.giants),
      bound: factorOf(FULTON.giants),
      error: spreadOf(
        FULTON.giants,
        GIANTS_ERRORS.map((error) => ({ weight: ORBIT_BINS.width, error })),
        "Fulton and others 2021, figure 5, 15.9 to 84.1 %, summed in quadrature",
      ),
      issues: {},
      says: `giants of 300 to 6000 Earths a hundred stars from 0.03 to ${far.toFixed(1)} AU, ours over Fulton and others 2021, their figures 5 and 2 summed`,
    },
    {
      id: "giants-30",
      theirs: FULTON.all,
      shown: String(FULTON.all),
      bound: factorOf(FULTON.all),
      error: spreadOf(
        FULTON.all,
        ORBIT_ERRORS.map((error) => ({ weight: ORBIT_BINS.width, error })),
        fig2,
      ),
      issues: {},
      says: "giants of 30 to 6000 Earths there, ours over theirs",
    },
  ];
  for (const group of ORBIT_GROUPS) {
    const theirs = group.reduce((sum, index) => sum + FULTON.orbits[index], 0) / group.length;
    const [inner, outer] = [
      binOf(ORBIT_BINS, group[0])[0],
      binOf(ORBIT_BINS, group.at(-1) ?? 0)[1],
    ];
    targets.push({
      id: idOf("orbit", group),
      theirs,
      shown: shownOf(theirs),
      bound: factorOf(theirs),
      error: spreadOf(
        theirs,
        group.map((index) => ({ weight: 1 / group.length, error: ORBIT_ERRORS[index] })),
        group.length === 1 ? "Fulton and others 2021, figure 2, 15.9 to 84.1 %" : fig2,
      ),
      issues:
        ORBIT_GROUPS.indexOf(group) < INNER_GROUPS
          ? { module: { high: INNER_ISSUE, low: SCARCE_ISSUE } }
          : { module: { low: COLD_GIANTS_ISSUE } },
      says: `giants of 30 to 6000 Earths a hundred stars and unit of ln a from ${inner.toFixed(3)} to ${outer.toFixed(3)} AU, ours over Fulton and others 2021, their figure 2${group.length > 1 ? ", bins merged" : ""}`,
    });
  }
  const stars = starsOf(irons);
  for (const group of METAL_GROUPS) {
    const counted = group.reduce((sum, index) => sum + stars[index], 0);
    const theirs =
      group.reduce((sum, index) => sum + FULTON.metals[index] * stars[index], 0) /
      Math.max(counted, 1);
    const [least, most] = [
      METAL_BINS.from + METAL_BINS.width * group[0],
      METAL_BINS.from + METAL_BINS.width * ((group.at(-1) ?? 0) + 1),
    ];
    targets.push({
      id: idOf("iron", group),
      theirs,
      shown: shownOf(theirs),
      bound: factorOf(theirs),
      error: spreadOf(
        theirs,
        group.map((index) => ({
          weight: stars[index] / Math.max(counted, 1),
          error: METALS_ERRORS[index],
        })),
        `Fulton and others 2021, figure 8, 15.9 to 84.1 %${group.length > 1 ? ", in quadrature" : ""}`,
      ),
      issues: { module: { low: COLD_GIANTS_ISSUE } },
      says: `giants of 100 to 6000 Earths at 1 to 5 AU a hundred stars of [Fe/H] ${least.toFixed(2)} to ${most.toFixed(2)}, ours over Fulton and others 2021, their figure 8${group.length > 1 ? ", bins merged, theirs weighted by our stars in each" : ""}`,
    });
  }
  targets.push({
    id: "iron-slope",
    theirs: (SLOPE.johnson + SLOPE.fischer) / 2,
    shown: `${SLOPE.johnson} to ${SLOPE.fischer}`,
    bound: [SLOPE.johnson, SLOPE.fischer],
    error: {
      down: Math.log(SLOPE.johnson / (SLOPE.johnson - SLOPE.below)),
      up: 0,
      from: `Johnson and others 2010, ${SLOPE.below} below; Fischer and Valenti 2005 give none above`,
    },
    issues: { module: { high: IRON_SLOPE_ISSUE } },
    says: `stars with a giant inside ${SURVEYED.reach} AU pulling them over ${SURVEYED.pull} m/s, as Johnson and others 2010 count, rising as 10 to this power of the iron; theirs from Johnson and others 2010 to Fischer and Valenti 2005, against the middle`,
  });
  targets.push({
    id: "hot",
    theirs: HOT.theirs,
    shown: String(HOT.theirs),
    bound: factorOf(HOT.theirs),
    error: spreadOf(
      HOT.theirs,
      [{ weight: 1, error: [HOT.error, HOT.error] }],
      "Wright and others 2012, section 4",
    ),
    issues: { module: { high: CLOSE_IN_ISSUE } },
    says: `stars with a giant of ${HOT.jupiters} Jupiters or more on an orbit under ${HOT.days} days, hot Jupiters (Wright and others 2012: 1.2 ± 0.38 % of FGK dwarfs, of least mass)`,
  });
  const besides: Omit<Target, "shown" | "error">[] = [
    {
      id: "stretch",
      theirs: 0.222,
      bound: [0.111, 0.444],
      issues: { module: { low: COLD_GIANTS_ISSUE } },
      says: "giants of 30 Earths or more inside 5 AU, mean stretch (Kipping 2013)",
    },
    {
      id: "round",
      theirs: 124 / 396,
      bound: [62 / 396, 248 / 396],
      issues: { module: { high: COLD_GIANTS_ISSUE } },
      says: "those with stretch under 0.1 (Kipping 2013, fig. 3: 124 of 396)",
    },
    {
      id: "free-jupiters",
      theirs: 0.05,
      bound: [0, 0.25],
      issues: { module: { high: FLUNG_ISSUE } },
      says: "free or beyond 10 AU, 0.3 to 3 Jupiters, a star (Mroz 2017: under 0.25)",
    },
    {
      id: "free",
      theirs: 21,
      bound: [8, 44],
      issues: { module: { low: FREE_ISSUE } },
      says: "free or beyond 10 AU, 0.33 to 6660 Earths, a star (Sumi 2023: 8 to 44)",
    },
    {
      id: "free-slope",
      theirs: 0.96,
      bound: [0.69, 1.43],
      issues: { module: { low: FREE_ISSUE } },
      says: "their slope in dN/dlog M (Sumi 2023: 0.69 to 1.43)",
    },
    {
      id: "chains",
      theirs: 0.05,
      bound: [0, 0.1],
      issues: {},
      says: "chains of three or more caught bodies inside 1 AU kept whole (Izidoro 2017, 2021: at most 10 %)",
    },
    ...[1, 2].map((index) => {
      const theirs = FABRYCKY[index] / FABRYCKY[index - 1];
      return {
        id: `seen-${index + 1}`,
        theirs,
        bound: factorOf(theirs),
        issues: index === 1 ? { module: { high: FULL_ISSUE } } : {},
        says: `seen with ${index + 1} over seen with ${index} (Fabrycky 2014: ${FABRYCKY[index]} over ${FABRYCKY[index - 1]})`,
      };
    }),
    {
      id: "seen-alone",
      theirs: 0.32,
      bound: [0.16, 0.64],
      issues: { module: { low: COLD_ISSUE }, layer: { low: LONE_ISSUE } },
      says: "mean stretch of planets seen alone (Xie 2016)",
    },
    {
      id: "seen-together",
      theirs: 0.04,
      bound: [0, 0.07],
      issues: {},
      says: "mean stretch of planets seen with others (Xie 2016: under 0.07)",
    },
    {
      id: "periods-1.5",
      theirs: 0.097,
      bound: [0.048, 0.194],
      issues: { module: { low: TIGHT_ISSUE } },
      says: "seen neighbours closer than 1.5 in period (Fabrycky 2014, fig. 4)",
    },
    {
      id: "periods-2",
      theirs: 0.4,
      bound: [0.2, 0.8],
      issues: { module: { low: TIGHT_ISSUE } },
      says: "seen neighbours closer than 2 in period (Fabrycky 2014, fig. 4)",
    },
    {
      id: "periods-2.1",
      theirs: 2,
      bound: [1, 4],
      issues: { module: { high: TIGHT_ISSUE } },
      says: "seen at 2.0 to 2.1 over 1.9 to 2.0 in period (Fabrycky 2014, fig. 4: 44 over 22)",
    },
    {
      id: "apart",
      theirs: 21.9,
      bound: [10.95, 43.8],
      issues: {},
      says: "seen neighbours, median spacing in mutual Hill radii (Weiss 2018, fig. 14)",
    },
    {
      id: "apart-10",
      theirs: 0.93,
      bound: [0.465, 1],
      issues: {},
      says: "seen neighbours 10 mutual Hill radii or more apart (Weiss 2018)",
    },
    {
      id: "heavier",
      theirs: 0.654,
      bound: [0.327, 1],
      issues: {},
      says: "seen neighbours with the outer the larger (Weiss 2018)",
    },
  ];
  targets.push(
    ...besides.map((target) => ({ ...target, shown: shownOf(target.theirs), error: null })),
  );
  for (const { id, theirs, error, from, says, issues } of LINK_ROWS) {
    targets.push({
      id,
      theirs,
      shown: String(theirs),
      bound: [theirs / FACTOR, Math.min(1, theirs * FACTOR)],
      error: spreadOf(theirs, [{ weight: 1, error }], from),
      issues: issues ?? {},
      says,
    });
  }
  HSU.rates.forEach((rates, band) => {
    const [small, large] = [HSU.sizes[band], HSU.sizes[band + 1]];
    rates.forEach((theirs, bin) => {
      const [short, long] = [HSU.periods[bin], HSU.periods[bin + 1]];
      const id = `hsu-${small}-${short}`;
      targets.push({
        id,
        ...primariesOf(
          theirs,
          HSU.errors[band][bin],
          "Hsu and others 2019, table 2, summed in quadrature",
        ),
        issues: {
          module:
            id === SPARSE_ROW
              ? { low: CLOSE_IN_ISSUE, high: CLOSE_IN_ISSUE }
              : { high: CLOSE_IN_ISSUE },
        },
        says: `planets of ${small} to ${large} Earth radii a star on orbits of ${short} to ${long} days (Hsu 2019, table 2, summed, over all primaries, some close pairs cut)`,
      });
    });
  });
  VALLEY.bins.forEach(([least, most, theirs, error], bin) => {
    targets.push({
      id: `valley-${least}`,
      ...primariesOf(theirs, [error, error], "Fulton and others 2017, table 3"),
      issues: everywhere(
        bin < VALLEY.peak ? { high: VALLEY_ISSUE } : { low: VALLEY_ISSUE, high: INNER_ISSUE },
      ),
      says: `planets of ${least} to ${most} Earth radii a star on orbits under ${VALLEY.days} days, each radius smeared by ${100 * VALLEY.smear} % as theirs are measured (Fulton and others 2017, table 3, over all primaries)`,
    });
  });
  const [floor, peak] = [VALLEY.bins[VALLEY.floor], VALLEY.bins[VALLEY.peak]];
  const depth = floor[2] / peak[2];
  const depthError = depth * Math.hypot(floor[3] / floor[2], peak[3] / peak[2]);
  targets.push({
    id: "valley",
    theirs: depth,
    shown: shownOf(depth),
    bound: factorOf(depth),
    error: spreadOf(
      depth,
      [{ weight: 1, error: [depthError, depthError] }],
      "Fulton and others 2017, table 3, in quadrature",
    ),
    issues: everywhere({ high: VALLEY_ISSUE }),
    says: `the floor of the valley over the peak beyond it: valley-${floor[0]} over valley-${peak[0]} (Fulton and others 2017, table 3)`,
  });
  targets.push({
    id: "valley-fall",
    theirs: VALLEY_FALL.theirs,
    shown: String(VALLEY_FALL.theirs),
    bound: factorOf(VALLEY_FALL.theirs),
    error: {
      down: VALLEY_SPAN * VALLEY_FALL.error[0],
      up: VALLEY_SPAN * VALLEY_FALL.error[1],
      from: "Zhu and Dong 2021, equation 12",
    },
    over: VALLEY_SPAN,
    issues: everywhere({ low: VALLEY_ISSUE }),
    says: `how the valley falls with the period: the power of the period, with its sign turned, of the line in radius and period from ${VALLEY_FIT.days[0]} to ${VALLEY_FIT.days[1]} days along which planets of ${VALLEY_FIT.sizes[0]} to ${VALLEY_FIT.sizes[1]} Earth radii are fewest against those beside it (Zhu and Dong 2021, eq. 12: R ∝ P^−0.09)`,
  });
  targets.push({
    id: "desert",
    ...primariesOf(DESERT.theirs, [DESERT.error, DESERT.error], "Zhu and Dong 2021, section 2.1.2"),
    issues: { module: { high: DESERT_ISSUE }, layer: { high: DESERT_ISSUE } },
    says: `planets of ${DESERT.sizes[0]} to ${DESERT.sizes[1]} Earth radii a star under ${DESERT.days} days, the hot Neptune desert, each radius smeared by ${100 * DESERT.smear} % as theirs are measured (Zhu and Dong 2021: 0.61 ± 0.07 %, over all primaries)`,
  });
  for (const { id, theirs, error, says } of SCATTERS) {
    targets.push({
      id,
      theirs,
      shown: String(theirs),
      bound: factorOf(theirs),
      error: spreadOf(theirs, [{ weight: 1, error }], "Chen and Kipping 2017, table 1"),
      issues: everywhere({ low: SCATTER_ISSUE }),
      says: `planets ${says} on orbits under ${SCATTER_DAYS} days: the spread of the decimal logarithm of their radii about a power of their masses fit to them (Chen and Kipping 2017, their σ_R, written as ${shownOf(100 * theirs)} %)`,
    });
  }
  return targets;
}

const smearedIn = (size: number, least: number, most: number, spread: number) =>
  cumulativeOf(Math.log(most / size) / spread) - cumulativeOf(Math.log(least / size) / spread);

export function valleyOf(bodies: Kept[]): { fall: number; at: number; depth: number } {
  const { days, sizes, sought, slopes, step, width, beside, reach } = VALLEY_FIT;
  const planets = bodies.flatMap(({ orbit, size }) => {
    const period = daysOf(orbit);
    return period >= days[0] && period < days[1] && size >= sizes[0] && size < sizes[1]
      ? [{ size: Math.log(size), period: Math.log(period / 10) }]
      : [];
  });
  const apart = Math.round((beside * width) / step);
  const spread = Math.round((reach * width) / step);
  const kernel = Array.from({ length: 2 * spread + 1 }, (_, at) =>
    Math.exp(-(((at - spread) * step) ** 2) / (2 * width ** 2)),
  );
  const low = Math.log(sought[0]) - (apart + spread) * step;
  const length = Math.round((Math.log(sought[1]) - low) / step) + apart + spread + 1;
  const [first, last] = sought.map((size) => Math.round((Math.log(size) - low) / step));
  let best = { fall: Number.NaN, at: Number.NaN, depth: Number.POSITIVE_INFINITY };
  const turns = Math.round((slopes[1] - slopes[0]) / step);
  for (let turn = 0; turn <= turns; turn++) {
    const slope = slopes[0] + turn * step;
    const counts = new Float64Array(length);
    for (const { size, period } of planets) {
      const at = Math.round((size - slope * period - low) / step);
      if (at >= 0 && at < length) {
        counts[at] += 1;
      }
    }
    const densityAt = (centre: number) =>
      kernel.reduce((sum, weight, at) => sum + weight * (counts[centre + at - spread] ?? 0), 0);
    for (let centre = first; centre <= last; centre++) {
      const flank = (densityAt(centre - apart) + densityAt(centre + apart)) / 2;
      const depth = flank > 0 ? densityAt(centre) / flank : Number.POSITIVE_INFINITY;
      if (depth < best.depth) {
        best = { fall: -slope, at: Math.exp(low + centre * step), depth };
      }
    }
  }
  return best;
}

function scatterOf(bodies: Kept[], least: number, most: number): number {
  const points = bodies
    .filter(({ mass, orbit }) => mass >= least && mass < most && daysOf(orbit) < SCATTER_DAYS)
    .map(({ mass, size }) => [Math.log10(mass), Math.log10(size)]);
  if (points.length < SCATTER_LEAST) {
    return Number.NaN;
  }
  const [meanMass, meanSize] = [0, 1].map((side) => mean(points.map((point) => point[side])));
  const across = points.reduce(
    (sum, [mass, size]) => sum + (mass - meanMass) * (size - meanSize),
    0,
  );
  const along = points.reduce((sum, [mass]) => sum + (mass - meanMass) ** 2, 0);
  const slope = along > 0 ? across / along : 0;
  const residuals = points.reduce(
    (sum, [mass, size]) => sum + (size - meanSize - slope * (mass - meanMass)) ** 2,
    0,
  );
  return Math.sqrt(residuals / (points.length - 2));
}

const mean = (values: number[]) =>
  values.length > 0 ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

function slopeOfMasses(masses: number[], least: number, most: number): number {
  const span = Math.log(most / least);
  const meanLog = mean(masses.map((mass) => Math.log(mass / least)));
  let [low, high] = [-3, 3];
  for (let halving = 0; halving < 60; halving++) {
    const slope = (low + high) / 2;
    const expected =
      Math.abs(slope) < 1e-9
        ? span / 2
        : (span * Math.exp(slope * span)) / (Math.exp(slope * span) - 1) - 1 / slope;
    if (expected > meanLog) {
      high = slope;
    } else {
      low = slope;
    }
  }
  return -(low + high) / 2;
}

const leanOf = ({ seen }: Disk, at: number) => {
  const lean = seen.leans[at];
  if (lean === undefined) {
    throw new Error("A disk counted by the tie rows has no lean.");
  }
  return lean;
};

const holds = (disk: Disk, measure: Measure) =>
  disk.bodies.some((body, at) => measure(body, leanOf(disk, at)));

const ratioOf = (top: number, bottom: number) => (bottom > 0 ? top / bottom : Number.NaN);

function sightedShareOf(
  disks: Disk[],
  wanted: Measure,
  given: Measure | null,
  barred: Measure | null = null,
): number {
  const hosts = disks.filter(
    (disk) => (given === null || holds(disk, given)) && (barred === null || !holds(disk, barred)),
  );
  return ratioOf(hosts.filter((disk) => holds(disk, wanted)).length, hosts.length);
}

const pickedShareOf = (disks: Disk[], picked: Picked) =>
  ratioOf(disks.filter(({ bodies }) => bodies.some(picked)).length, disks.length);

function lookedShareOf(disks: Disk[], name: TieName): number {
  const [hosts, both] = disks.reduce(
    ([one, two], { seen }) => [one + seen.ties[name][0], two + seen.ties[name][1]],
    [0, 0],
  );
  return ratioOf(both, hosts);
}

const halvedOf = (
  { transit, sighted }: { transit: number; sighted: number },
  looked: number,
  seen: number,
) => (transit * looked + sighted * seen) / (transit + sighted);

export function readIn(found: Disk[]): Disk[] {
  const read = found.flatMap((disk) =>
    disk.read === undefined ? [] : [{ ...disk, ...disk.read }],
  );
  return read.length > 0 ? read : found;
}

function tiesOf(found: Disk[], read: Disk[]): Map<string, number> {
  const { inner, outer, small, small2025, mixed2025, cold2025, superEarth, cold } = SIGHTED;
  const allOf = (measure: Measure) => sightedShareOf(found, measure, null);
  const coldSmall = halvedOf(
    HALVES.bonomo2025,
    lookedShareOf(read, "bonomo2025"),
    sightedShareOf(found, cold2025, small2025, mixed2025),
  );
  const coldSuper = halvedOf(
    HALVES.zhu,
    lookedShareOf(read, "zhu"),
    sightedShareOf(found, cold, superEarth),
  );
  return new Map([
    ["rv-inner", allOf(inner)],
    ["cold-inner", sightedShareOf(found, outer, inner)],
    ["inner-cold", sightedShareOf(found, inner, outer)],
    ["cold-small-2023", lookedShareOf(read, "bonomo2023")],
    ["cold-small-2025", coldSmall],
    ["small-cold-2025", ratioOf(allOf(small) * coldSmall, allOf(cold2025))],
    ["cold-super", coldSuper],
    ["super-cold", ratioOf(pickedShareOf(read, keplerLikeOf) * coldSuper, allOf(cold))],
  ]);
}

const shareOf = (pairs: [number, number][], test: (value: number) => boolean) =>
  pairs.filter(([value]) => test(value)).reduce((sum, [, weight]) => sum + weight, 0) /
  Math.max(
    pairs.reduce((sum, [, weight]) => sum + weight, 0),
    1e-12,
  );

function valuesOf(found: Disk[]): Map<string, number> {
  const values = new Map<string, number>();
  const far = binOf(ORBIT_BINS, FULTON.orbits.length - 1)[1];
  values.set("giants-300", perHundredOf(found, 300, ORBIT_BINS.from, far));
  values.set("giants-30", perHundredOf(found, 30, ORBIT_BINS.from, far));
  for (const group of ORBIT_GROUPS) {
    const [inner, outer] = [
      binOf(ORBIT_BINS, group[0])[0],
      binOf(ORBIT_BINS, group.at(-1) ?? 0)[1],
    ];
    values.set(
      idOf("orbit", group),
      perHundredOf(found, 30, inner, outer) / (ORBIT_BINS.width * group.length),
    );
  }
  for (const group of METAL_GROUPS) {
    const within = found.filter(({ iron }) => group.includes(metalBinOf(iron)));
    values.set(idOf("iron", group), within.length > 0 ? perHundredOf(within, 100, 1, 5) : 0);
  }
  values.set("iron-slope", slopeOfIron(found, hostsOf(found, SURVEYED)));
  const count = found.length;
  values.set(
    "hot",
    found.filter(({ bodies }) =>
      bodies.some(
        ({ mass, orbit }) =>
          mass >= (HOT.jupiters * JUPITER_MASS) / EARTH_MASS && daysOf(orbit) < HOT.days,
      ),
    ).length / count,
  );
  const giants = found.flatMap(({ bodies }) =>
    bodies.filter(({ mass, orbit }) => mass >= GIANT && orbit <= 5),
  );
  const free = found.flatMap((disk) => freeMassesOf(disk).map((mass) => ({ mass })));
  const freeIn = free.filter(({ mass }) => mass >= FREE.least && mass <= FREE.most);
  const jupiter = JUPITER_MASS / EARTH_MASS;
  values.set("stretch", mean(giants.map(({ stretch }) => stretch)));
  values.set(
    "round",
    giants.filter(({ stretch }) => stretch < 0.1).length / Math.max(1, giants.length),
  );
  values.set(
    "free-jupiters",
    free.filter(({ mass }) => mass >= JUPITERS[0] * jupiter && mass <= JUPITERS[1] * jupiter)
      .length / count,
  );
  values.set("free", freeIn.length / count);
  values.set(
    "free-slope",
    slopeOfMasses(
      freeIn.map(({ mass }) => mass),
      FREE.least,
      FREE.most,
    ),
  );
  const chains = found.filter(({ chain }) => chain !== undefined);
  values.set(
    "chains",
    chains.length === 0
      ? Number.NaN
      : chains.filter(({ broken }) => broken === undefined).length / chains.length,
  );
  const read = readIn(found);
  const counts = FABRYCKY.map((_, index) =>
    read.reduce((sum, { seen }) => sum + seen.counts[index], 0),
  );
  for (const index of [1, 2]) {
    values.set(`seen-${index + 1}`, counts[index] / counts[index - 1]);
  }
  const tallied = (key: "singles" | "multis") => {
    const [sum, weight] = read.reduce(
      ([one, two], { seen }) => [one + seen[key][0], two + seen[key][1]],
      [0, 0],
    );
    return sum / Math.max(weight, 1e-12);
  };
  values.set("seen-alone", tallied("singles"));
  values.set("seen-together", tallied("multis"));
  const upto = read.flatMap(({ seen }) => seen.ratios).filter(([ratio]) => ratio <= 4);
  values.set(
    "periods-1.5",
    shareOf(upto, (ratio) => ratio < 1.5),
  );
  values.set(
    "periods-2",
    shareOf(upto, (ratio) => ratio < 2),
  );
  values.set(
    "periods-2.1",
    shareOf(upto, (ratio) => ratio >= 2 && ratio < 2.1) /
      Math.max(
        shareOf(upto, (ratio) => ratio >= 1.9 && ratio < 2),
        1e-12,
      ),
  );
  const apart = read.flatMap(({ seen }) => seen.apart).sort((one, two) => one[0] - two[0]);
  const whole = apart.reduce((sum, [, weight]) => sum + weight, 0);
  let middle = 0;
  for (let index = 0, sum = 0; index < apart.length; index++) {
    sum += apart[index][1];
    if (sum >= whole / 2) {
      middle = apart[index][0];
      break;
    }
  }
  values.set("apart", middle);
  values.set(
    "apart-10",
    shareOf(apart, (value) => value >= 10),
  );
  const heavier = read.reduce(
    ([one, two], { seen }) => [one + seen.heavier[0], two + seen.heavier[1]],
    [0, 0],
  );
  values.set("heavier", heavier[0] / Math.max(heavier[1], 1e-12));
  for (const [id, value] of tiesOf(found, read)) {
    values.set(id, value);
  }
  const kept = read.flatMap(({ bodies }) => bodies);
  HSU.rates.forEach((rates, band) => {
    const [small, large] = [HSU.sizes[band], HSU.sizes[band + 1]];
    rates.forEach((_, bin) => {
      const [short, long] = [HSU.periods[bin], HSU.periods[bin + 1]];
      values.set(
        `hsu-${small}-${short}`,
        kept.filter(
          ({ orbit, size }) =>
            size >= small && size < large && daysOf(orbit) >= short && daysOf(orbit) < long,
        ).length / read.length,
      );
    });
  });
  const close = kept.filter(({ orbit }) => daysOf(orbit) < VALLEY.days);
  for (const [least, most] of VALLEY.bins) {
    values.set(
      `valley-${least}`,
      close.reduce((sum, { size }) => sum + smearedIn(size, least, most, VALLEY.smear), 0) /
        read.length,
    );
  }
  values.set(
    "valley",
    (values.get(`valley-${VALLEY.bins[VALLEY.floor][0]}`) ?? 0) /
      (values.get(`valley-${VALLEY.bins[VALLEY.peak][0]}`) ?? 0),
  );
  values.set("valley-fall", valleyOf(kept).fall);
  values.set(
    "desert",
    kept
      .filter(({ orbit }) => daysOf(orbit) < DESERT.days)
      .reduce(
        (sum, { size }) => sum + smearedIn(size, DESERT.sizes[0], DESERT.sizes[1], DESERT.smear),
        0,
      ) / read.length,
  );
  for (const { id, least, most } of SCATTERS) {
    values.set(id, scatterOf(kept, least, most));
  }
  return values;
}

function fewOf(found: Disk[]): Map<string, number> {
  const [each, seen] = [found, readIn(found)].map(({ length }) => FEW / length);
  const starsIn = (group: number[]) =>
    found.filter(({ iron }) => group.includes(metalBinOf(iron))).length;
  return new Map([
    ...["giants-300", "giants-30"].map((id): [string, number] => [id, 100 * each]),
    ...ORBIT_GROUPS.map((group): [string, number] => [
      idOf("orbit", group),
      (100 * each) / (ORBIT_BINS.width * group.length),
    ]),
    ...METAL_GROUPS.map((group): [string, number] => [
      idOf("iron", group),
      (100 * FEW) / starsIn(group),
    ]),
    ...["hot", "free-jupiters", "free"].map((id): [string, number] => [id, each]),
    ...HSU.rates.flatMap((rates, band) =>
      rates.map((_, bin): [string, number] => [`hsu-${HSU.sizes[band]}-${HSU.periods[bin]}`, seen]),
    ),
  ]);
}

export function rowsOf(found: Disk[], targets: Target[]): Row[] {
  const values = valuesOf(found);
  return targets.map((target) => ({ ...target, ours: values.get(target.id) ?? Number.NaN }));
}

const madeOver = ({ over }: Row, value: number) =>
  over === undefined ? value : Math.exp(over * value);

export function missOf(row: Row): number {
  const [ours, ...bound] = [row.ours, ...row.bound].map((value) => madeOver(row, value));
  if (ours > bound[1]) {
    return Math.log(ours / bound[1]);
  }
  if (ours < bound[0]) {
    return ours > 0 ? Math.log(bound[0] / ours) : Number.POSITIVE_INFINITY;
  }
  return 0;
}

export function whereOf(row: Row, sigma: number): Where {
  const miss = missOf(row);
  if (miss === 0) {
    return "within";
  }
  if (row.few !== undefined && row.ours <= 0) {
    return whereEmpty(row.few, row.bound[0]);
  }
  const theirs = (row.ours > row.bound[1] ? row.error?.up : row.error?.down) ?? 0;
  const ours = row.over !== undefined ? sigma * row.over : row.ours > 0 ? sigma / row.ours : 0;
  return miss > 2 * Math.hypot(ours, theirs) ? "out" : "near";
}

export function unsureIn(row: Row, sigma: number): string | null {
  return row.few !== undefined && row.ours <= 0
    ? unsureEmpty(row.few, row.bound)
    : unsureOf({ value: row.ours, sigma }, (drawn) =>
        whereOf({ ...row, ours: drawn.value }, drawn.sigma),
      );
}

export function whereShown(row: Row, sigma: number, tag: Tag): Where | "—" {
  return tag === "told" || !Number.isFinite(row.ours) ? "—" : whereOf(row, sigma);
}

function everywhere(sides: Sides): Target["issues"] {
  return { module: sides, ladder: sides, layer: sides };
}

export function issueOf(row: Row, layout: LayoutName): number | undefined {
  const sides = row.issues[layout];
  return row.ours > row.bound[1] ? sides?.high : sides?.low;
}

const nearestOf = ({ ours, theirs, upTo = theirs }: Row) => Math.min(Math.max(ours, theirs), upTo);

export function scoreOf(rows: Row[]): Score {
  return {
    within: rows.filter((row) => missOf(row) === 0).length,
    miss: mean(
      rows.map((row) =>
        Math.min(
          MISS_MOST,
          row.theirs > 0
            ? Math.abs(
                Math.log(Math.max(madeOver(row, row.ours), 0) / madeOver(row, nearestOf(row))),
              )
            : missOf(row),
        ),
      ),
    ),
  };
}

export const deviationOf = (values: number[]) => {
  const middle = mean(values);
  return Math.sqrt(
    values.reduce((sum, value) => sum + (value - middle) ** 2, 0) / Math.max(1, values.length - 1),
  );
};

export const DRAWS = BOOTSTRAP.draws;

export function tagOf(layout: LayoutName, id: string): Tag {
  if (TOLD.has(id)) {
    return "told";
  }
  if (layout === "module") {
    return "beside";
  }
  if (layout === "layer") {
    return LAYER_INPUTS.test(id) ? "input" : LAYER_BESIDE.has(id) ? "beside" : "held";
  }
  return LADDER_INPUTS.test(id) ? "input" : LADDER_BESIDE.has(id) ? "beside" : "held";
}

export function countedOf(row: Row, tag: Tag): boolean {
  return tag !== "input" && tag !== "told" && Number.isFinite(row.ours);
}

const ironsIn = (found: Disk[]) => found.map(({ iron }) => iron);

export function drawnOf(
  found: Disk[],
  from: number,
  to: number,
  irons: number[] = ironsIn(found),
): number[][] {
  const targets = targetsOf(irons);
  const random = createRandom(BOOTSTRAP.seed);
  for (let passed = 0; passed < from * found.length; passed++) {
    random.next();
  }
  return Array.from({ length: to - from }, () =>
    rowsOf(
      found.map(() => found[Math.floor(random.next() * found.length)]),
      targets,
    ).map(({ ours }) => ours),
  );
}

export function spreadOver(
  rows: Row[],
  tags: Tag[],
  drawn: number[][],
): Pick<Judged, "sigmas" | "valueless" | "spread"> {
  const scores = drawn.map((ours) =>
    scoreOf(
      rows.flatMap((row, index) =>
        countedOf(row, tags[index]) && Number.isFinite(ours[index])
          ? [{ ...row, ours: ours[index] }]
          : [],
      ),
    ),
  );
  const valued = rows.map((_, index) =>
    drawn.map((ours) => ours[index]).filter((ours) => Number.isFinite(ours)),
  );
  return {
    sigmas: valued.map((some) => (some.length > 0 ? deviationOf(some) : Number.NaN)),
    valueless: valued.map((some) => drawn.length - some.length),
    spread: {
      within: deviationOf(scores.map(({ within }) => within)),
      miss: deviationOf(scores.map(({ miss }) => miss)),
    },
  };
}

export function judgedOf(
  found: Disk[],
  layout: LayoutName,
  drawn: number[][],
  irons: number[] = ironsIn(found),
): Judged {
  const targets = targetsOf(irons);
  const few = fewOf(found);
  const rows = rowsOf(found, targets).map((row): Row => {
    const most = few.get(row.id);
    return row.ours === 0 && most !== undefined ? { ...row, few: most } : row;
  });
  const tags = rows.map(({ id }) => tagOf(layout, id));
  return {
    rows,
    tags,
    score: scoreOf(rows.filter((row, index) => countedOf(row, tags[index]))),
    ...spreadOver(rows, tags, drawn),
  };
}

export function rebuiltOf(found: Map<string, number>, irons: number[]): Row[] {
  const stars = starsOf(irons);
  const groupOf = (kind: string, group: number[], weights: number[]) => {
    const parts = group.map((index) => found.get(`${kind}-${index}`));
    if (parts.some((part) => part === undefined)) {
      return undefined;
    }
    const whole = group.reduce((sum, _, place) => sum + weights[place], 0);
    return (
      parts.reduce((sum: number, part, place) => sum + (part ?? 0) * weights[place], 0) /
      Math.max(whole, 1e-12)
    );
  };
  const derived = new Map(found);
  for (const group of ORBIT_GROUPS) {
    const value = groupOf(
      "orbit",
      group,
      group.map(() => 1),
    );
    if (!derived.has(idOf("orbit", group)) && value !== undefined) {
      derived.set(idOf("orbit", group), value);
    }
  }
  for (const group of METAL_GROUPS) {
    const value = groupOf(
      "iron",
      group,
      group.map((index) => stars[index]),
    );
    if (!derived.has(idOf("iron", group)) && value !== undefined) {
      derived.set(idOf("iron", group), value);
    }
  }
  return targetsOf(irons).flatMap((target) => {
    const ours = derived.get(target.id);
    return ours === undefined ? [] : [{ ...target, ours }];
  });
}

export function conservedOf(found: Disk[]): Conserved[] {
  return [
    {
      id: "unsettled",
      count: found.filter((disk) => disk.unsettled > 0).length,
      says: "disks with an encounter after the gas whose kept orbits do not hold its energy and angular momentum",
    },
    {
      id: "created",
      count: found.filter((disk) => Math.abs(disk.excess) > KEPT_WITHIN).length,
      says: "disks whose bodies as the gas ends, with what fell into the star, what their cores threw out, the planetesimals, the pieces ground off them and the dust left, differ from their seeds and dust by over a part in a million",
    },
    {
      id: "cut",
      count: found.filter((disk) => disk.cut).length,
      says: "disks that reach their limit of steps before their gas ends",
    },
    {
      id: "numberless",
      count: found.filter((disk) => disk.numberless > 0).length,
      says: `disks with a body whose mass, orbit, stretch or tilt is no finite number: ${found.reduce((sum, { numberless }) => sum + numberless, 0)} bodies`,
    },
    ...(found.some(({ uncrossed }) => uncrossed !== undefined)
      ? [
          {
            id: "uncrossed",
            count: found.filter(({ uncrossed }) => (uncrossed ?? 0) > 0).length,
            says: `disks with a crossing that leaves its bodies as they were, since no orbits of theirs hold its energy and angular momentum: ${found.reduce((sum, { uncrossed }) => sum + (uncrossed ?? 0), 0)} crossings`,
          },
        ]
      : []),
    ...(found.some(({ unstirred }) => unstirred !== undefined)
      ? [
          {
            id: "unstirred",
            count: found.filter(({ unstirred }) => (unstirred ?? 0) > 0).length,
            says: `disks with a body a giant should stir and leaves as it was, since no orbits of the two hold the energy and angular momentum of the stir: ${found.reduce((sum, { unstirred }) => sum + (unstirred ?? 0), 0)} bodies`,
          },
        ]
      : []),
    ...(found.some(({ free }) => free !== undefined)
      ? [
          {
            id: "unrecorded",
            count: found.filter(unrecordedOf).length,
            says: `disks where, in some power of ten of mass from ${FREE.least} to ${FREE.most} Earths, the planets thrown out, the bodies beyond ${FREE.wide} AU and the free planets drawn are not as many as Sumi and others 2023 drew, or as the first two where they are more`,
          },
        ]
      : []),
  ];
}

function shownOf(value: number): string {
  return String(Number(value.toPrecision(3)));
}

const LIKE_SUN = {
  giant: { least: 95, beyond: 3 },
  small: { masses: [0.05, 10], within: 3, count: 4 },
  clear: { least: 0.05, within: 0.387 },
};

export function likeSunOf({ bodies }: Disk): boolean[] {
  const { giant, small, clear } = LIKE_SUN;
  const [least, most] = small.masses;
  return [
    bodies.some(({ mass, orbit }) => mass >= giant.least && orbit > giant.beyond),
    bodies.filter(
      ({ mass, orbit, fluid }) =>
        fluid === false && mass >= least && mass <= most && orbit < small.within,
    ).length >= small.count,
    bodies.every(({ mass, orbit }) => mass < clear.least || orbit >= clear.within),
  ];
}

export function linesOf(found: Disk[], forms: boolean): string[] {
  const count = found.length;
  const read = readIn(found);
  const readMean = (pick: (disk: Disk) => number) => mean(read.map(pick));
  const crossed = found
    .map(({ crossed: time }) => time)
    .filter((time) => time !== undefined)
    .sort((one, two) => one - two);
  const perHost = (key: "formed" | "bodies") => {
    const held = found
      .map((disk) => disk[key].filter(({ mass }) => mass >= 300).length)
      .filter((count) => count > 0);
    return mean(held).toFixed(2);
  };
  const withGiant = (key: "formed" | "bodies") =>
    (
      (100 * found.filter((disk) => disk[key].some(({ mass }) => mass >= 300)).length) /
      count
    ).toFixed(1);
  const beyond =
    (100 *
      found.flatMap(({ bodies }) => bodies).filter(({ mass, orbit }) => mass >= 30 && orbit > 30.7)
        .length) /
    count;
  const chains = found.filter(({ chain }) => chain !== undefined);
  const broken = chains
    .map(({ broken: time }) => time)
    .filter((time) => time !== undefined)
    .sort((one, two) => one - two);
  const small = (bodies: Kept[]) =>
    bodies.filter(({ mass, orbit }) => mass >= 2 && mass <= 10 && orbit < 1).length;
  const summed = (pick: (disk: Disk) => number) =>
    found.reduce((sum, disk) => sum + pick(disk), 0) / count;
  const share = (test: (disk: Disk) => boolean) =>
    ((100 * found.filter(test).length) / count).toFixed(1);
  const between = (inner: number, outer: number) =>
    perHundredOf(found, 30, inner, outer).toFixed(1);
  const percentOf = (span: 1 | 2) =>
    (
      (100 * readMean(({ seen }) => seen.found[span])) /
      Math.max(
        readMean(({ seen }) => seen.found[0]),
        1e-12,
      )
    ).toFixed(1);
  const hosts = hostsOf(found, SURVEYED);
  const inside = (orbit: number) =>
    found.reduce(
      (sum, { formed }) =>
        sum + formed.filter((body) => body.mass >= 1 && body.orbit < orbit).length,
      0,
    );
  const heaviest = (key: "formed" | "bodies") => {
    const masses = found
      .map((disk) =>
        Math.max(
          0,
          ...disk[key]
            .filter(({ mass, orbit }) => mass < SMALL.most && orbit < SMALL.within)
            .map(({ mass }) => mass),
        ),
      )
      .sort((one, two) => one - two);
    return (masses[Math.floor(SMALL.share * (masses.length - 1))] ?? 0).toFixed(1);
  };
  const drawnTimes = found
    .flatMap(({ drawn }) => drawn.map(({ time }) => time))
    .sort((one, two) => one - two);
  const [closest, close] = binOf(ORBIT_BINS, 0);
  const first = found
    .flatMap(giantsOf)
    .filter(({ mass, orbit }) => mass < 6000 && orbit >= closest && orbit < close).length;
  const orbitCounts = ORBIT_GROUPS.map((group) =>
    found
      .flatMap(giantsOf)
      .filter(
        ({ mass, orbit }) =>
          mass < 6000 &&
          orbit >= binOf(ORBIT_BINS, group[0])[0] &&
          orbit < binOf(ORBIT_BINS, group.at(-1) ?? 0)[1],
      ),
  ).map((giants) => giants.length);
  const metalCounts = METAL_GROUPS.map((group) =>
    found
      .filter(({ iron }) => group.includes(metalBinOf(iron)))
      .flatMap(giantsOf)
      .filter(({ mass, orbit }) => mass >= 100 && mass < 6000 && orbit >= 1 && orbit < 5),
  ).map((giants) => giants.length);
  const shared = (line: () => string) => ({ line, forming: false });
  const forming = (line: () => string) => ({ line, forming: true });
  const sighted = (measure: Measure) => sightedShareOf(found, measure, null).toFixed(3);
  const leaned = found.every(({ seen, bodies }) => seen.leans.length === bodies.length);
  const conditioned = found.flatMap(({ conditioned: one }) => (one === undefined ? [] : [one]));
  const rejections = conditioned.map(({ rejected }) => rejected.reduce((sum, one) => sum + one, 0));
  const byTest = [0, 1, 2].map((test) =>
    mean(conditioned.map(({ rejected }) => rejected[test])).toFixed(3),
  );
  const conditionings =
    conditioned.length === 0
      ? []
      : [
          `Inner systems drawn again for the other bodies: ${mean(rejections).toFixed(3)} candidates rejected a system on the mean, ${byTest[0]} by their own deficit, ${byTest[1]} beside the innermost body beyond 300 days and ${byTest[2]} beside a body inside them; ${Math.max(0, ...rejections)} at most; ${((100 * rejections.filter((count) => count > 0).length) / count).toFixed(1)} % of systems rejected one or more.`,
          `Systems left with no inner planets by the test, the first candidate having some: ${conditioned.filter(({ emptied }) => emptied).length} of ${count}, ${conditioned.filter(({ exhausted }) => exhausted).length} of them when every candidate failed.`,
        ];
  const drawnGiants = conditioned.flatMap(({ giants }) => (giants === undefined ? [] : [giants]));
  const giantLines =
    drawnGiants.length === 0
      ? []
      : [
          `Giants of the layer drawn again until neighbours keep their orbits beside each other: ${mean(drawnGiants.map(({ count: kept }) => kept)).toFixed(3)} giants a system at every orbit, ${(100 * (drawnGiants.filter(({ count: kept }) => kept >= 2).length / count)).toFixed(1)} % of systems with two or more; ${mean(drawnGiants.map(({ redrawn }) => redrawn)).toFixed(3)} sets rejected on the mean, ${mean(drawnGiants.map(({ crowded }) => crowded)).toFixed(3)} of them by another body, ${Math.max(0, ...drawnGiants.map(({ redrawn }) => redrawn))} at most; ${drawnGiants.filter(({ lowered }) => lowered > 0).length} systems lowered by a giant or more when no set passed.`,
        ];
  const freed = found.filter(({ free }) => free !== undefined);
  const freeLines = (() => {
    const edges = freed[0]?.free?.edges;
    if (edges === undefined) {
      return [];
    }
    const perDex = (pick: (disk: Disk) => number[]) =>
      edges.slice(1).map((_, dex) => mean(freed.map((disk) => pick(disk)[dex])));
    const shownAll = (values: number[]) => values.map((value) => value.toFixed(3)).join(", ");
    const wanted = perDex(({ free }) => free?.wanted ?? []);
    const thrown = perDex((disk) => dexesOf(thrownOf(disk), edges));
    const wide = perDex((disk) => dexesOf(wideOf(disk), edges));
    const added = perDex(({ free }) => dexesOf(free?.added ?? [], edges));
    const over = perDex((disk) => {
      const present = dexesOf([...thrownOf(disk), ...wideOf(disk)], edges);
      return (disk.free?.wanted ?? []).map((count, dex) => Math.max(0, present[dex] - count));
    });
    const shares = thrown.map((one, dex) =>
      one + added[dex] > 0 ? `${((100 * one) / (one + added[dex])).toFixed(1)} %` : "none",
    );
    return [
      `Planets free or beyond ${FREE.wide} AU by powers of ten of mass, from ${edges.map((edge) => shownOf(edge)).join(", ")} Earths, a system: drawn by Sumi and others 2023 ${shownAll(wanted)}; thrown out by the encounters ${shownAll(thrown)}; bodies beyond ${FREE.wide} AU ${shownAll(wide)}; free planets drawn to fill the rest ${shownAll(added)}; the first two over the draw ${shownAll(over)}. Of the free planets, those thrown out by the encounters: ${shares.join(", ")}.`,
    ];
  })();
  return [
    shared(
      () =>
        `Giants in the rows of orbit, ${ORBIT_GROUPS.map((group) => idOf("orbit", group)).join(", ")}: ${orbitCounts.join(", ")}; in the rows of iron, ${METAL_GROUPS.map((group) => idOf("iron", group)).join(", ")}: ${metalCounts.join(", ")}.`,
    ),
    shared(
      () =>
        `Giants of 30 to 6000 Earths a hundred stars: ${between(2, 8)} from 2 to 8 AU, ${between(8, 32)} from 8 to 32 AU; disks with one inside 20 AU ${share((disk) => giantsOf(disk).some(({ orbit }) => orbit < 20))} %.`,
    ),
    shared(
      () =>
        `Giants of 30 to 6000 Earths from ${closest.toFixed(3)} to ${close.toFixed(3)} AU, the first bin of Fulton and others 2021: ${first} in all.`,
    ),
    shared(
      () =>
        `Stars with a giant inside ${SURVEYED.reach} AU pulling over ${SURVEYED.pull} m/s: ${((100 * hosts.filter((host) => host).length) / count).toFixed(1)} %; counted as Fischer and Valenti 2005, inside ${COUNTED.reach.toFixed(2)} AU over ${COUNTED.pull} m/s, rising as 10 to ${slopeOfIron(found, hostsOf(found, COUNTED)).toFixed(2)} times the iron.`,
    ),
    forming(
      () =>
        `Disks with a body of 2 to 10 Earths inside 1 AU at the gas's end: ${share(({ formed }) => small(formed) > 0)} %; bodies of an Earth or more then ${summed(({ formed }) => formed.filter(({ mass }) => mass >= 1).length).toFixed(1)} a disk.`,
    ),
    forming(
      () =>
        `Giants cross in ${((100 * crossed.length) / count).toFixed(1)} % of disks, median ${(crossed[crossed.length >> 1] / YEAR / 1e6).toFixed(1)} Myr, from ${(crossed[0] / YEAR / 1e6).toFixed(1)} to ${(crossed[crossed.length - 1] / YEAR / 1e6).toFixed(0)}.`,
    ),
    forming(
      () =>
        `Disks with a giant of 300 Earths: ${withGiant("formed")} % at the gas's end, ${withGiant("bodies")} % after; ${perHost("formed")} such giants a disk that has one at the gas's end, ${perHost("bodies")} after.`,
    ),
    shared(
      () => `Giants of 30 Earths or more beyond 30.7 AU: ${beyond.toFixed(1)} a hundred stars.`,
    ),
    ...(found.every(({ bodies }) => bodies.every(({ fluid }) => fluid !== undefined))
      ? [
          forming(() => {
            const { giant, small, clear } = LIKE_SUN;
            const like = found.map(likeSunOf);
            const shareOf = (test: (one: boolean[]) => boolean) =>
              ((100 * like.filter(test).length) / count).toFixed(2);
            const [far, inner, bare] = [0, 1, 2].map((at) => shareOf((one) => one[at]));
            return `Like the Solar System, of ${count} Suns: ${far} % with a giant of ${giant.least} Earths or more beyond ${giant.beyond} AU; ${inner} % with ${small.count} bodies or more of ${small.masses.join(" to ")} Earths without an envelope inside ${small.within} AU; ${bare} % with nothing of ${clear.least} Earths or more inside ${clear.within} AU; ${shareOf((one) => one.every(Boolean))} % with all three.`;
          }),
        ]
      : []),
    ...(leaned
      ? [
          shared(
            () =>
              `Stars with a planet of each class of the tie rows, whatever else they hold, as their surveys see them: Rosenthal and others 2022, inner ${sighted(SIGHTED.inner)} and outer ${sighted(SIGHTED.outer)}, theirs 0.276 and 0.176; Bonomo and others 2023, cold ${sighted(SIGHTED.cold2023)}, theirs 0.202 by Wittenmyer and others 2020; Bonomo and others 2025, small of 2 to 20 Earths inside 0.5 AU ${sighted(SIGHTED.small)} and cold ${sighted(SIGHTED.cold2025)}, theirs 0.281 by Rosenthal and others 2022 and 0.098; Zhu and Wu 2018, Kepler-like ${pickedShareOf(read, keplerLikeOf).toFixed(3)} and cold Jupiters ${sighted(SIGHTED.cold)}, theirs 0.30 and 0.10. M sin i is the mass along the census's line of sight of each disk.`,
          ),
        ]
      : []),
    ...(chains.length === 0
      ? []
      : [
          forming(
            () =>
              `Chains: ${chains.length} disks, ${broken.length} broken, median ${(broken[broken.length >> 1] / 1e6).toFixed(2)} Myr after start.`,
          ),
        ]),
    forming(
      () =>
        `Bodies of 2 to 10 Earths inside 1 AU: ${mean(found.map(({ bodies }) => small(bodies))).toFixed(2)} a star, ${mean(found.map(({ formed }) => small(formed))).toFixed(2)} at the gas's end.`,
    ),
    forming(() => {
      const ledger = (pick: (solids: Ledger) => number, digits = 1) =>
        mean(found.map(({ solids }) => (solids === undefined ? 0 : pick(solids)))).toFixed(digits);
      return `Solids of a disk on the mean: ${ledger(({ dust }) => dust)} Earths of dust, of which ${ledger(({ laid }) => laid)} become planetesimals, ${ledger(({ pebbles }) => pebbles, 2)} feed cores as pebbles and ${ledger(({ drained }) => drained)} go into the star. Of the planetesimals ${ledger(({ milled }) => milled)} are ground to pieces, of which ${ledger(({ strayed }) => strayed)} drift into the star, ${ledger(({ boiled }) => boiled, 2)} boil off and ${ledger(({ adrift }) => adrift, 2)} are left as the gas goes; cores throw ${ledger(({ thrown }) => thrown, 2)} out.`;
    }),
    shared(
      () =>
        `Planets crossing the Sun: ${readMean(({ seen }) => seen.found[0]).toFixed(3)} a disk and look, found by Kepler ${percentOf(1)} % in 16 months and ${percentOf(2)} % in 47.`,
    ),
    shared(() => {
      const { fall, at, depth } = valleyOf(read.flatMap(({ bodies }) => bodies));
      return `The valley, where planets of ${VALLEY_FIT.sizes[0]} to ${VALLEY_FIT.sizes[1]} Earth radii from ${VALLEY_FIT.days[0]} to ${VALLEY_FIT.days[1]} days are fewest against those ${(VALLEY_FIT.beside * VALLEY_FIT.width).toFixed(2)} beside it in the natural logarithm of the radius, smoothed over ${VALLEY_FIT.width}: ${at.toFixed(2)} Earth radii at 10 days, the radius falling as the period to the power ${fall.toFixed(2)}, holding ${depth.toFixed(2)} of what lies beside it; Zhu and Dong 2021 give 1.9 ± 0.2 Earth radii and 0.09.`;
    }),
    shared(
      () =>
        `Seen by number: ${FABRYCKY.map((_, index) => read.reduce((sum, { seen }) => sum + seen.counts[index], 0).toFixed(1)).join(", ")}, on ${read.length} disks.`,
    ),
    forming(
      () =>
        `Encounters: ${mean(found.map(({ events }) => events)).toFixed(1)} a disk, most ${Math.max(...found.map(({ events }) => events))}.`,
    ),
    forming(
      () =>
        `Thrown out ${summed(({ ejected }) => ejected.length).toFixed(2)}, fallen ${summed(({ fallen }) => fallen.length).toFixed(2)}, merged ${summed(({ joined }) => joined).toFixed(2)} a disk.`,
    ),
    forming(
      () =>
        `Drawn into the star by its tide: ${summed(({ drawn }) => drawn.length).toFixed(2)} a disk, ${summed(({ drawn }) => drawn.filter(({ mass }) => mass >= 1).length).toFixed(2)} of an Earth or more, ${(drawnTimes[drawnTimes.length >> 1] / 1e9).toFixed(2)} billion years after the start on the median.`,
    ),
    forming(
      () => `Fallen into the star in the gas: ${summed(({ fell }) => fell).toFixed(2)} a disk.`,
    ),
    forming(
      () =>
        `Bodies of an Earth or more at the gas's end inside ${INNERMOST[0]} AU: ${inside(INNERMOST[0])} in all, ${inside(INNERMOST[1])} inside ${INNERMOST[1]} AU; after, planets of ${HSU.sizes[0]} Earth radius or more under ${HSU.periods[0]} days: ${readMean(({ bodies }) => bodies.filter(({ orbit, size }) => size >= HSU.sizes[0] && daysOf(orbit) < HSU.periods[0]).length).toFixed(3)} a star.`,
    ),
    forming(
      () =>
        `The heaviest body under ${SMALL.most} Earths inside ${SMALL.within} AU of a disk, at the ${100 * SMALL.share}th percentile of disks: ${heaviest("formed")} Earths at the gas's end, ${heaviest("bodies")} after.`,
    ),
  ]
    .filter((one) => forms || !one.forming)
    .map(({ line }) => line())
    .concat(conditionings, giantLines, freeLines);
}
