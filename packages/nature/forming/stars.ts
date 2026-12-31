import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  GRAVITY,
  JUPITER_MASS,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import {
  countedOf,
  factorOf,
  type LayoutName,
  LONE,
  primariesOf,
  type Score,
  scoreOf,
  slopeOf,
  spreadOf,
  spreadOver,
  type Tag,
  type Target,
} from "./rows.ts";
import type { Disk, Kept } from "./seen.ts";
import { FEW } from "./sure.ts";

export interface Reading {
  suns: number;
  stage?: number;
}

export const STAGES = { turn: 1, climb: 2, core: 3 };
const STAGE_NAMES = ["", "subgiant", "RGB", "HB"];
const MAIN = [0.1, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4];
const TURNED = [1.6, 2];
const CLIMBING = [1.6];
const BURNING = [1.6, 2, 2.5, 3, 4];
export const READINGS: Reading[] = [
  ...MAIN.map((suns) => ({ suns })),
  ...TURNED.map((suns) => ({ suns, stage: STAGES.turn })),
  ...CLIMBING.map((suns) => ({ suns, stage: STAGES.climb })),
  ...BURNING.map((suns) => ({ suns, stage: STAGES.core })),
];
export const STAR_DISKS = 1200;
const RISE_ISSUE = 166;
const CLOSE_IN_ISSUE = 236;
const INNER_ISSUE = 389;
const COLD_GIANTS_ISSUE = 394;
const MULDERS_ISSUE = 436;
const BROWN_ISSUE = 438;
const THICK_GAS_ISSUE = 688;
const LIGHT_STARS_ISSUE = 718;
const SCARCE_ISSUE = 773;

const JUPITER_RADII = 11.21;
const BOOTSTRAP_SEED = 1;
const FULTON = {
  bins: [0.3, 0.5, 0.7, 0.9, 1.1, 1.3, 1.5],
  values: [5.7, 0.42, 6.26, 16.04, 18.78, 17.14],
  low: [5.03, 0.4, 4.77, 13.63, 14.42, 13.25],
  high: [11.81, 3.52, 8.88, 19.76, 24.62, 34.4],
  groups: [[0, 1], [2], [3], [4], [5]],
};
const JOHNSON = {
  bins: [
    { suns: 0.4, theirs: 0.025, error: 0.009 },
    { suns: 1, theirs: 0.065, error: 0.007 },
    { suns: 1.6, theirs: 0.11, error: 0.02 },
  ],
  slope: { theirs: 1, span: [0.7, 1.3] as [number, number] },
  reach: 2.5,
  pull: 20,
};
const WOLTHOFF = {
  level: 0.128,
  error: 0.027,
  middle: 1.68,
  width: 0.7,
  iron: 1.38,
  most: 30,
  climbing: 19,
  burning: 29,
  masses: [1.6, 2, 2.5, 3],
  drops: [
    { level: 0.673, power: 3.41, iron: 1.45, drop: 0.47 },
    { level: 0.268, power: 1.57, iron: 1.57, drop: 0.9 },
  ],
  near: { days: [80, 285], theirs: 0.0122, error: [0.0034, 0.0081] as [number, number] },
  stars: [
    { suns: [0.8, 1], count: 95 },
    { suns: [1, 1.2], count: 129 },
    { suns: [1.4], count: 117 },
    { suns: [1.6], count: 48 },
    { suns: [2], count: 79 },
    { suns: [2.5], count: 94 },
    { suns: [3], count: 56 },
    { suns: [4], count: 21 },
  ],
};
const CATALOGUED = 24;
const REFFERT = { theirs: 0, most: 0.016, pull: 30, years: 4, jupiters: 30, low: 83, high: 36 };
const GRETHER = { theirs: 0.001, span: [0, 0.003] as [number, number], years: 5 };
const KIEFER = { theirs: 0.017, error: 0.005, days: 10000, least: 13.5, most: 90 };
const BROWN = { least: 13, most: 80 };
const GHEZZI = {
  level: 0.085,
  levelError: [0.01, 0.008],
  power: 1.05,
  powerError: [0.24, 0.28],
  iron: 1.05,
};

type Field =
  | "fulton"
  | "johnson"
  | "wolthoff"
  | "wolthoffNear"
  | "ghezzi"
  | "dressing"
  | "dressingLarge"
  | "hardegree"
  | "mulders"
  | "bryant"
  | "montet"
  | "reffert"
  | "grether"
  | "kiefer";

type Tally = Record<Field, number>;

const READ_FIELDS: Field[] = ["dressing", "dressingLarge", "hardegree", "mulders", "bryant"];

type Mean = (field: Field, readings: Reading[]) => number;

export interface StarTarget extends Target {
  covers: Reading[];
  tags: Record<LayoutName, Tag>;
  oursOf: (mean: Mean, slope: () => number) => number;
}

export interface StarRow extends StarTarget {
  ours: number;
  few?: number;
}

export interface StarJudged {
  rows: StarRow[];
  tags: Tag[];
  sigmas: number[];
  valueless: number[];
  score: Score;
  spread: Score;
}

const HELD: Record<LayoutName, Tag> = {
  module: "beside",
  ladder: "held",
  layer: "held",
};
const DRAWN: Record<LayoutName, Tag> = {
  module: "beside",
  ladder: "input",
  layer: "input",
};
const DWARFS: Record<LayoutName, Tag> = { ...HELD, layer: "input" };
const FALLING: Record<LayoutName, Tag> = DWARFS;

const daysOf = (orbit: number, suns: number) =>
  (2 * Math.PI * Math.sqrt((orbit * ASTRONOMICAL_UNIT) ** 3 / (GRAVITY * suns * SUN_MASS))) / DAY;

const jupitersOf = (mass: number) => (mass * EARTH_MASS) / JUPITER_MASS;

const pullOf = ({ mass, orbit }: Kept, suns: number) =>
  ((mass * EARTH_MASS) / (suns * SUN_MASS)) *
  Math.sqrt((GRAVITY * suns * SUN_MASS) / (orbit * ASTRONOMICAL_UNIT));

function tallyOf(disk: Disk, suns: number): Tally {
  const count = (test: (body: Kept, days: number) => boolean) =>
    disk.bodies.filter((body) => test(body, daysOf(body.orbit, suns))).length;
  const any = (test: (body: Kept, days: number) => boolean) => (count(test) > 0 ? 1 : 0);
  return {
    fulton: count(({ mass, orbit }) => mass >= 100 && mass < 6000 && orbit >= 1 && orbit < 5),
    johnson: any(
      (body) =>
        body.orbit < JOHNSON.reach &&
        pullOf(body, suns) > JOHNSON.pull &&
        body.mass >= 30 &&
        jupitersOf(body.mass) <= CATALOGUED,
    ),
    wolthoff: any(
      ({ mass }, days) =>
        jupitersOf(mass) >= 0.8 && jupitersOf(mass) <= WOLTHOFF.most && days >= 89 && days <= 3168,
    ),
    wolthoffNear: any(
      ({ mass }, days) =>
        jupitersOf(mass) >= 0.8 &&
        jupitersOf(mass) <= WOLTHOFF.most &&
        days >= WOLTHOFF.near.days[0] &&
        days < WOLTHOFF.near.days[1],
    ),
    ghezzi: any(
      ({ mass, orbit }) =>
        jupitersOf(mass) >= 0.5 && jupitersOf(mass) <= CATALOGUED && orbit < JOHNSON.reach,
    ),
    dressing: count(({ size }, days) => size >= 1 && size < 4 && days >= 0.5 && days < 200),
    dressingLarge: count(({ size }, days) => size >= 3 && size < 4 && days >= 0.5 && days < 200),
    hardegree: count(({ size }, days) => size >= 0.5 && size < 2.5 && days >= 0.5 && days < 10),
    mulders: count(({ size }, days) => size >= 1 && size < 4 && days < 50),
    bryant: count(
      ({ size }, days) =>
        size >= 0.6 * JUPITER_RADII && size <= 2 * JUPITER_RADII && days >= 1 && days <= 10,
    ),
    montet: any(({ mass, orbit }) => jupitersOf(mass) >= 1 && jupitersOf(mass) < 13 && orbit < 20),
    reffert: any(
      (body, days) =>
        pullOf(body, suns) > REFFERT.pull &&
        days < (REFFERT.years * YEAR) / DAY &&
        jupitersOf(body.mass) <= REFFERT.jupiters,
    ),
    grether: any(
      ({ mass }, days) =>
        jupitersOf(mass) >= BROWN.least &&
        jupitersOf(mass) < BROWN.most &&
        days < (GRETHER.years * YEAR) / DAY,
    ),
    kiefer: any(
      ({ mass }, days) =>
        jupitersOf(mass) >= KIEFER.least && jupitersOf(mass) < KIEFER.most && days < KIEFER.days,
    ),
  };
}

const shown = (value: number) => String(Number(value.toPrecision(3)));

const meanOf = (values: number[]) =>
  values.length > 0 ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

const named = (suns: number[]) => suns.map((one) => shown(one)).join(", ");

function readingOf(suns: number, stage?: number): Reading {
  const found = READINGS.find((one) => one.suns === suns && one.stage === stage);
  if (found === undefined) {
    throw new Error(`No reading of ${suns} Suns at stage ${stage}.`);
  }
  return found;
}

const mains = (suns: number[]) => suns.map((one) => readingOf(one));

export const readingNamed = ({ suns, stage }: Reading) =>
  stage === undefined ? shown(suns) : `${shown(suns)} ${STAGE_NAMES[stage]}`;

const johnsonReadings = () => [
  ...mains(MAIN.filter((suns) => suns >= 0.2)),
  ...TURNED.map((suns) => readingOf(suns, STAGES.turn)),
];

function fultonTargets(): StarTarget[] {
  return FULTON.groups.map((group) => {
    const theirs = meanOf(group.map((index) => FULTON.values[index]));
    const [least, most] = [FULTON.bins[group[0]], FULTON.bins[(group.at(-1) ?? 0) + 1]];
    const covers = mains(MAIN.filter((suns) => suns > least && suns < most));
    return {
      id: `mass-${shown(least)}-${shown(most)}`,
      theirs,
      shown: shown(theirs),
      bound: factorOf(theirs),
      error: spreadOf(
        theirs,
        group.map((index) => ({
          weight: 1 / group.length,
          error: [
            FULTON.values[index] - FULTON.low[index],
            FULTON.high[index] - FULTON.values[index],
          ] as [number, number],
        })),
        `Fulton and others 2021, figure 7, 15.9 to 84.1 %${group.length > 1 ? ", summed in quadrature" : ""}`,
      ),
      issues: { module: { low: COLD_GIANTS_ISSUE } },
      says: `giants of 100 to 6000 Earths at 1 to 5 AU a hundred stars of ${shown(least)} to ${shown(most)} Suns, ours over Fulton and others 2021, their figure 7${group.length > 1 ? ", bins merged" : ""}`,
      covers,
      tags: HELD,
      oursOf: (mean) => 100 * mean("fulton", covers),
    };
  });
}

function johnsonTargets(): StarTarget[] {
  const counted = `a giant of 30 Earths to ${CATALOGUED} Jupiters inside ${JOHNSON.reach} AU pulling its star over ${JOHNSON.pull} m/s, seen edge on`;
  const bins = JOHNSON.bins.map(({ suns, theirs, error }): StarTarget => {
    const turned = TURNED.includes(suns);
    const covers = [turned ? readingOf(suns, STAGES.turn) : readingOf(suns)];
    return {
      id: `johnson-${shown(suns)}`,
      theirs,
      shown: shown(theirs),
      bound: factorOf(theirs),
      error: spreadOf(
        theirs,
        [{ weight: 1, error: [error, error] }],
        "Johnson and others 2010, section 6.2",
      ),
      issues:
        suns > 1
          ? { module: { high: RISE_ISSUE, low: SCARCE_ISSUE } }
          : suns === 1
            ? { module: { high: INNER_ISSUE, low: SCARCE_ISSUE } }
            : { module: { low: SCARCE_ISSUE } },
      says: `stars with ${counted}, ours${turned ? " read as subgiants" : ""} over their fit integrated over ${shown(suns - 0.3)} to ${shown(suns + 0.3)} Suns (Johnson and others 2010, section 6.2)`,
      covers,
      tags: DRAWN,
      oursOf: (mean) => mean("johnson", covers),
    };
  });
  const covers = johnsonReadings();
  const { theirs, span } = JOHNSON.slope;
  return [
    ...bins,
    {
      id: "johnson-slope",
      theirs,
      shown: `${span[0]} to ${span[1]}`,
      bound: span,
      error: null,
      issues: { module: { high: RISE_ISSUE } },
      says: `stars with ${counted}, rising as the star's mass to this power from 0.2 to 2 Suns, those of 1.6 and 2 Suns read as subgiants; theirs 1.0, 0.70 to 1.30 (Johnson and others 2010, table 1)`,
      covers,
      tags: DRAWN,
      oursOf: (_, slope) => slope(),
    },
  ];
}

function climbed(suns: number, mean: Mean, field: Field): number {
  const burning = mean(field, [readingOf(suns, STAGES.core)]);
  if (!CLIMBING.includes(suns)) {
    return burning;
  }
  const share = WOLTHOFF.climbing / (WOLTHOFF.climbing + WOLTHOFF.burning);
  return share * mean(field, [readingOf(suns, STAGES.climb)]) + (1 - share) * burning;
}

function wolthoffTargets(irons: number[]): StarTarget[] {
  return WOLTHOFF.masses.map((suns): StarTarget => {
    const bell = Math.exp(-0.5 * ((suns - WOLTHOFF.middle) / WOLTHOFF.width) ** 2);
    const theirs = meanOf(
      irons.map((iron) => WOLTHOFF.level * bell * 10 ** (WOLTHOFF.iron * iron)),
    );
    const dropped = WOLTHOFF.drops.map(({ level, power, iron: rise, drop }) =>
      meanOf(
        irons.map((iron) => level * suns ** power * Math.exp(-suns / drop) * 10 ** (rise * iron)),
      ),
    );
    const whole = WOLTHOFF.error / WOLTHOFF.level;
    const [least, most] = [Math.min(theirs, ...dropped), Math.max(theirs, ...dropped)];
    const burning = readingOf(suns, STAGES.core);
    const climbing = CLIMBING.includes(suns) ? readingOf(suns, STAGES.climb) : null;
    return {
      id: `wolthoff-${shown(suns)}`,
      theirs,
      shown: shown(theirs),
      bound: factorOf(theirs),
      error: spreadOf(
        theirs,
        [
          {
            weight: 1,
            error: [theirs - least * (1 - whole), most * (1 + whole) - theirs],
          },
        ],
        "Wolthoff and others 2022, the span of equations 6, 8 and 10, between which their stars cannot decide, each with the error of the level of equation 6",
      ),
      issues: { module: { high: RISE_ISSUE, low: SCARCE_ISSUE } },
      says: `giants of ${shown(suns)} Suns${climbing === null ? " burning helium" : `, ${WOLTHOFF.climbing} of ${WOLTHOFF.climbing + WOLTHOFF.burning} on the red giant branch and the rest burning helium as the stars of 1.5 to 1.75 Suns of Wolthoff and others 2022, figure 3`}, with a companion of 0.8 to ${WOLTHOFF.most} Jupiters on an orbit of 89 to 3168 days, ours over their fit at the iron of our clouds, a bell in the star's mass about 1.68 Suns (Wolthoff and others 2022, equation 6)${suns <= 2 ? ", contested by Ghezzi and others 2018" : ""}`,
      covers: climbing === null ? [burning] : [climbing, burning],
      tags: FALLING,
      oursOf: (mean) => climbed(suns, mean, "wolthoff"),
    };
  });
}

function nearTarget(): StarTarget {
  const { near, stars } = WOLTHOFF;
  const isMain = (suns: number) => MAIN.includes(suns);
  const whole = stars.reduce((sum, { count }) => sum + count, 0);
  const masses = [...new Set(stars.flatMap(({ suns }) => suns))];
  return {
    id: `wolthoff-${near.days.join("-")}`,
    theirs: near.theirs,
    shown: shown(near.theirs),
    bound: factorOf(near.theirs),
    error: spreadOf(
      near.theirs,
      [{ weight: 1, error: near.error }],
      "Wolthoff and others 2022, section 7.1",
    ),
    issues: { module: { high: RISE_ISSUE } },
    says: `giant stars with a companion of 0.8 to ${WOLTHOFF.most} Jupiters on an orbit of ${near.days.join(" to ")} days, the first of three equal parts of the logarithm of the period to 3600 days; theirs 1.22, 6.2 and 3.75 % in the three, ours the mean of ${named(masses.filter(isMain))} Suns on the main sequence and 1.6 to 4 Suns as giants, weighed as their stars (Wolthoff and others 2022, section 7.1 and figure 3)`,
    covers: masses.flatMap((one) => {
      if (isMain(one)) {
        return mains([one]);
      }
      const burning = readingOf(one, STAGES.core);
      return CLIMBING.includes(one) ? [readingOf(one, STAGES.climb), burning] : [burning];
    }),
    tags: HELD,
    oursOf: (mean) =>
      stars.reduce(
        (sum, { suns, count }) =>
          sum +
          (count / whole) *
            (isMain(suns[0])
              ? mean("wolthoffNear", mains(suns))
              : climbed(suns[0], mean, "wolthoffNear")),
        0,
      ),
  };
}

function ghezziTargets(irons: number[]): StarTarget[] {
  return TURNED.map((suns): StarTarget => {
    const covers = [readingOf(suns, STAGES.turn)];
    const theirs = meanOf(
      irons.map((iron) => GHEZZI.level * suns ** GHEZZI.power * 10 ** (GHEZZI.iron * iron)),
    );
    const [down, up] = [0, 1].map((side) =>
      Math.hypot(GHEZZI.levelError[side] / GHEZZI.level, GHEZZI.powerError[side] * Math.log(suns)),
    );
    return {
      id: `ghezzi-${shown(suns)}`,
      theirs,
      shown: shown(theirs),
      bound: factorOf(theirs),
      error: {
        down,
        up,
        from: "Ghezzi and others 2018, equation 3, its level and power in quadrature",
      },
      issues: { module: { high: RISE_ISSUE, low: SCARCE_ISSUE } },
      says: `subgiants of ${shown(suns)} Suns with a giant of 0.5 to ${CATALOGUED} Jupiters inside ${JOHNSON.reach} AU, the reach of Johnson and others 2010 they draw on, ours over their fit at the iron of our clouds, rising as the star's mass to 1.05 (Ghezzi and others 2018, equation 3), contested by Wolthoff and others 2022`,
      covers,
      tags: HELD,
      oursOf: (mean) => mean("ghezzi", covers),
    };
  });
}

function reffertTarget(): StarTarget {
  const [low, high] = [3, 4].map((suns) => readingOf(suns, STAGES.core));
  return {
    id: "reffert-2.7-5",
    theirs: REFFERT.theirs,
    shown: `0, under ${REFFERT.most}`,
    bound: [REFFERT.theirs, REFFERT.most],
    error: null,
    issues: { module: { high: RISE_ISSUE } },
    says: `giants of 2.7 to 5 Suns burning helium with a companion of up to ${REFFERT.jupiters} Jupiters pulling its star over ${REFFERT.pull} m/s on an orbit under ${REFFERT.years} years, seen edge on, ours the mean of 3 and 4 Suns weighed ${REFFERT.low} to ${REFFERT.high} as their stars under and over 3.5 Suns; theirs none in ${REFFERT.low + REFFERT.high} stars, under 1.6 % at 68.3 % (Reffert and others 2015, section 5.1)`,
    covers: [low, high],
    tags: HELD,
    oursOf: (mean) =>
      (REFFERT.low * mean("reffert", [low]) + REFFERT.high * mean("reffert", [high])) /
      (REFFERT.low + REFFERT.high),
  };
}

function brownTargets(): StarTarget[] {
  const sunLike = mains([0.8, 1, 1.2]);
  const wide = mains([0.8, 1, 1.2, 1.4]);
  return [
    {
      id: "grether-brown",
      theirs: GRETHER.theirs,
      shown: shown(GRETHER.theirs),
      bound: GRETHER.span,
      error: null,
      issues: { module: { high: BROWN_ISSUE } },
      says: `Sun-like stars, F7 to K3 on the main sequence, with a companion of ${BROWN.least} to ${BROWN.most} Jupiters on an orbit under ${GRETHER.years} years, ours the mean of 0.8, 1 and 1.2 Suns; theirs 0.1 +0.2 −0.1 % in their sample within 50 pc, none of 464 stars within 25 pc (Grether and Lineweaver 2006, section 3)`,
      covers: sunLike,
      tags: HELD,
      oursOf: (mean) => mean("grether", sunLike),
    },
    {
      id: "kiefer-brown",
      theirs: KIEFER.theirs,
      shown: shown(KIEFER.theirs),
      bound: factorOf(KIEFER.theirs),
      error: spreadOf(
        KIEFER.theirs,
        [{ weight: 1, error: [KIEFER.error, KIEFER.error] }],
        "Kiefer and others 2019, section 8.1",
      ),
      issues: { module: { high: BROWN_ISSUE } },
      says: `FGK stars of B − V 0.35 to 1 on the main sequence with a companion of ${KIEFER.least} to ${KIEFER.most} Jupiters on an orbit under ${KIEFER.days} days, ours the mean of 0.8 to 1.4 Suns; theirs the 35 of their 44 candidates whose mass lies among brown dwarfs, to 90 Jupiters, in 2950 stars within 60 pc, a least share of 1.7 ± 0.5 % (Kiefer and others 2019, sections 1 and 8.1)`,
      covers: wide,
      tags: HELD,
      oursOf: (mean) => mean("kiefer", wide),
    },
  ];
}

function dwarfTargets(): StarTarget[] {
  const both = mains([0.4, 0.6]);
  const late = mains([0.2, 0.4]);
  const cool = mains([0.1, 0.2, 0.4, 0.6]);
  const typed = [
    {
      type: "m3",
      shownType: "M3 V to M3.5 V",
      covers: [0.4],
      theirs: 0.86,
      error: [0.68, 1.32],
    },
    {
      type: "m4",
      shownType: "M4 V to M4.5 V",
      covers: [0.2, 0.4],
      theirs: 1.36,
      error: [1.02, 2.3],
    },
    {
      type: "m5",
      shownType: "M5 V to M5.5 V",
      covers: [0.2],
      theirs: 3.07,
      error: [2.49, 5.49],
    },
  ];
  const fixed = (
    id: string,
    theirs: number,
    error: [number, number],
    from: string,
    words: Pick<StarTarget, "says">,
    covers: Reading[],
    oursOf: StarTarget["oursOf"],
    tags: Record<LayoutName, Tag> = HELD,
  ): StarTarget => ({
    id,
    theirs,
    shown: shown(theirs),
    bound: factorOf(theirs),
    error: spreadOf(theirs, [{ weight: 1, error }], from),
    issues: {},
    ...words,
    covers,
    tags,
    oursOf,
  });
  const overPrimaries = (...told: Parameters<typeof fixed>): StarTarget => {
    const [, theirs, error, from] = told;
    const row = fixed(...told);
    return {
      ...row,
      ...primariesOf(theirs, error, from, LONE.red),
      says: `${row.says}, over all primaries`,
    };
  };
  return [
    {
      ...overPrimaries(
        "dressing",
        2.5,
        [0.2, 0.2],
        "Dressing and Charbonneau 2015, section 7.1",
        {
          says: "planets of 1 to 4 Earth radii a star on orbits of 0.5 to 200 days round early M dwarfs, theirs of 2661 to 3999 K, ours the mean of 0.4 and 0.6 Suns (Dressing and Charbonneau 2015)",
        },
        both,
        (mean) => mean("dressing", both),
        DWARFS,
      ),
      issues: { module: { low: LIGHT_STARS_ISSUE } },
    },
    {
      ...overPrimaries(
        "dressing-3-4",
        0.0968,
        [0.0281, 0.0508],
        "Dressing and Charbonneau 2015, table 5, summed in quadrature",
        {
          says: "planets of 3 to 4 Earth radii a star on orbits of 0.5 to 200 days there, which are rare (Dressing and Charbonneau 2015, table 5)",
        },
        both,
        (mean) => mean("dressingLarge", both),
      ),
      issues: { module: { low: THICK_GAS_ISSUE } },
    },
    {
      ...overPrimaries(
        "hardegree",
        1.19,
        [0.49, 0.7],
        "Hardegree-Ullman and others 2019, table 1",
        {
          says: "planets of 0.5 to 2.5 Earth radii a star on orbits of 0.5 to 10 days round mid M dwarfs, M3 V to M5.5 V, of a median 0.32 Suns, ours the mean of 0.2 and 0.4 Suns (Hardegree-Ullman and others 2019, tables 1, 3 and 4)",
        },
        late,
        (mean) => mean("hardegree", late),
        DWARFS,
      ),
      issues: { module: { high: THICK_GAS_ISSUE } },
    },
    ...typed.map(({ type, shownType, covers, theirs, error }) => ({
      ...overPrimaries(
        `hardegree-${type}`,
        theirs,
        error as [number, number],
        "Hardegree-Ullman and others 2019, table 1",
        {
          says: `the same round ${shownType}, ours the mean of ${named(covers)} Suns by the median mass of their stars of the type (Hardegree-Ullman and others 2019, tables 3 and 4)`,
        },
        mains(covers),
        (mean) => mean("hardegree", mains(covers)),
        DWARFS,
      ),
      issues: { module: { high: CLOSE_IN_ISSUE } },
    })),
    {
      id: "mulders-m-f",
      theirs: 1 / 0.35,
      shown: shown(1 / 0.35),
      bound: factorOf(1 / 0.35),
      error: null,
      issues: { module: { low: MULDERS_ISSUE } },
      says: "planets of 1 to 4 Earth radii a star inside 50 days round M stars over F stars, theirs of a median 0.35 and 1.08 Suns by the factor 0.35 that sets the M stars on the F (Mulders and others 2015a, section 4), ours 0.4 Suns over the mean of 1 and 1.2",
      covers: mains([0.4, 1, 1.2]),
      tags: HELD,
      oursOf: (mean) =>
        mean("mulders", mains([0.4])) / Math.max(mean("mulders", mains([1, 1.2])), 1e-12),
    },
    {
      ...fixed(
        "bryant",
        0.00194,
        [0.00072, 0.00072],
        "Bryant and others 2023, table 4",
        {
          says: "giants of 0.6 to 2 Jupiter radii a star on orbits of 1 to 10 days round stars of 0.088 to 0.71 Suns, ours the mean of 0.1 to 0.6 Suns (Bryant and others 2023, table 4)",
        },
        cool,
        (mean) => mean("bryant", cool),
      ),
      issues: { module: { high: INNER_ISSUE, low: RISE_ISSUE } },
    },
    {
      ...fixed(
        "montet",
        0.065,
        [0.03, 0.03],
        "Montet and others 2014, section 4.1",
        {
          says: "M dwarfs of 0.1 to 0.64 Suns with a body of 1 to 13 Jupiters inside 20 AU, ours the mean of 0.1 to 0.6 Suns (Montet and others 2014)",
        },
        cool,
        (mean) => mean("montet", cool),
      ),
      issues: { module: { low: RISE_ISSUE } },
    },
  ];
}

export function starTargetsOf(irons: number[]): StarTarget[] {
  return [
    ...fultonTargets(),
    ...johnsonTargets(),
    ...wolthoffTargets(irons),
    nearTarget(),
    ...ghezziTargets(irons),
    reffertTarget(),
    ...brownTargets(),
    ...dwarfTargets(),
  ];
}

function rowsFrom(targets: StarTarget[], tallies: Tally[][], picks: number[][]): StarRow[] {
  const means = new Map<string, number>();
  const mean: Mean = (field, readings) =>
    meanOf(
      readings.map((one) => {
        const at = READINGS.indexOf(one);
        const key = `${field} ${at}`;
        const known = means.get(key);
        if (known !== undefined) {
          return known;
        }
        const value = meanTold(picks[at].map((index) => tallies[at][index][field]));
        means.set(key, value);
        return value;
      }),
    );
  const orFew: Mean = (field, readings) => {
    const value = mean(field, readings);
    const counted = readings.flatMap((one) => {
      const at = READINGS.indexOf(one);
      return picks[at].filter((index) => !Number.isNaN(tallies[at][index][field]));
    });
    return value > 0 ? value : FEW / counted.length;
  };
  let fitted: number | undefined;
  const slope = () => {
    if (fitted === undefined) {
      const lifts: number[] = [];
      const hosts: boolean[] = [];
      for (const reading of johnsonReadings()) {
        const at = READINGS.indexOf(reading);
        for (const index of picks[at]) {
          lifts.push(Math.log(reading.suns));
          hosts.push(tallies[at][index].johnson > 0);
        }
      }
      fitted = slopeOf(lifts, hosts);
    }
    return fitted;
  };
  return targets.map((target) => {
    const ours = target.oursOf(mean, slope);
    return { ...target, ours, ...(ours === 0 ? { few: target.oursOf(orFew, slope) } : {}) };
  });
}

const meanTold = (values: number[]) => meanOf(values.filter((value) => !Number.isNaN(value)));

function talliedOf(disks: Disk[], suns: number): Tally[] {
  const tallies = disks.map((disk) => tallyOf(disk, suns));
  if (disks.every(({ read }) => read === undefined)) {
    return tallies;
  }
  return disks.map((disk, index) => {
    const read = disk.read === undefined ? null : tallyOf({ ...disk, ...disk.read }, suns);
    const told = READ_FIELDS.map((field) => [field, read?.[field] ?? Number.NaN]);
    return { ...tallies[index], ...Object.fromEntries(told) };
  });
}

const talliesOf = (made: Disk[][]) => made.map((disks, at) => talliedOf(disks, READINGS[at].suns));

const ironsIn = (made: Disk[][]) => made[READINGS.indexOf(readingOf(1))].map(({ iron }) => iron);

export function starDrawnOf(
  made: Disk[][],
  from: number,
  to: number,
  irons: number[] = ironsIn(made),
): number[][] {
  const tallies = talliesOf(made);
  const targets = starTargetsOf(irons);
  const random = createRandom(BOOTSTRAP_SEED);
  const each = made.reduce((sum, disks) => sum + disks.length, 0);
  for (let passed = 0; passed < from * each; passed++) {
    random.next();
  }
  return Array.from({ length: to - from }, () =>
    rowsFrom(
      targets,
      tallies,
      made.map((disks) => disks.map(() => Math.floor(random.next() * disks.length))),
    ).map(({ ours }) => ours),
  );
}

export function starJudgedOf(
  made: Disk[][],
  layout: LayoutName,
  drawn: number[][],
  irons: number[] = ironsIn(made),
): StarJudged {
  const all = made.map((disks) => disks.map((_, index) => index));
  const rows = rowsFrom(starTargetsOf(irons), talliesOf(made), all);
  const tags = rows.map(({ tags: own }) => own[layout]);
  return {
    rows,
    tags,
    score: scoreOf(rows.filter((row, index) => countedOf(row, tags[index]))),
    ...spreadOver(rows, tags, drawn),
  };
}

export function starLinesOf(made: Disk[][], ages: number[]): string[] {
  const percent = (value: number) => (100 * value).toFixed(1);
  return [
    ...READINGS.map(({ suns, stage }, at) => {
      const disks = made[at];
      const tallies = talliedOf(disks, suns);
      const share = (test: (disk: Disk) => boolean) => disks.filter(test).length / disks.length;
      const perDisk = (pick: (disk: Disk) => number) =>
        (disks.reduce((sum, disk) => sum + pick(disk), 0) / disks.length).toFixed(2);
      return `${shown(suns)} Suns${stage === undefined ? "" : `, ${STAGE_NAMES[stage]} stars`}, ${disks.length} disks at ${(ages[at] / YEAR / 1e9).toFixed(2)} billion years${stage === undefined ? "" : " on the mean"}: a giant of 300 Earths round ${percent(share(({ bodies }) => bodies.some(({ mass }) => mass >= 300)))} %, of 30 Earths round ${percent(share(({ bodies }) => bodies.some(({ mass }) => mass >= 30)))} %; counted as Johnson and others 2010 ${percent(meanOf(tallies.map(({ johnson }) => johnson)))} %; bodies ${perDisk(({ bodies }) => bodies.length)} a disk, of 1 to 4 Earth radii inside 200 days ${meanTold(tallies.map(({ dressing }) => dressing)).toFixed(2)}.`;
    }),
  ];
}
