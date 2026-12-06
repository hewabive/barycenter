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
  DRAWS,
  deviationOf,
  factorOf,
  type LayoutName,
  type Row,
  type Score,
  type Spread,
  scoreOf,
  slopeOf,
  spreadOf,
  type Tag,
  type Target,
} from "./rows.ts";
import type { Disk, Kept } from "./seen.ts";

export const STARS = [0.1, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6, 2];
export const STAR_DISKS = 1200;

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
    { suns: 0.4, theirs: 0.025, error: 0.009, drawn: true },
    { suns: 1, theirs: 0.065, error: 0.007, drawn: false },
    { suns: 1.6, theirs: 0.11, error: 0.02, drawn: false },
  ],
  slope: { theirs: 1, span: [0.7, 1.3] as [number, number] },
  reach: 2.5,
  pull: 20,
};
const WOLTHOFF = { level: 0.128, error: 0.027, middle: 1.68, width: 0.7, iron: 1.38 };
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
  | "ghezzi"
  | "dressing"
  | "dressingLarge"
  | "hardegree"
  | "mulders"
  | "bryant"
  | "montet";

type Tally = Record<Field, number>;

type Mean = (field: Field, suns: number[]) => number;

export interface StarTarget extends Target {
  covers: number[];
  tags: Record<LayoutName, Tag>;
  oursOf: (mean: Mean, slope: () => number) => number;
}

export interface StarRow extends StarTarget {
  ours: number;
}

export interface StarJudged {
  rows: StarRow[];
  tags: Tag[];
  sigmas: number[];
  score: Score;
  spread: Score;
}

const HELD: Record<LayoutName, Tag> = {
  module: "beside",
  ladder: "held",
  layer: "held",
  hybrid: "held",
};
const KEPT: Record<LayoutName, Tag> = { ...HELD, hybrid: "beside" };
const DRAWN: Record<LayoutName, Tag> = {
  module: "beside",
  ladder: "input",
  layer: "input",
  hybrid: "input",
};
const DWARFS: Record<LayoutName, Tag> = { ...HELD, layer: "input", hybrid: "input" };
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
      (body) => body.orbit < JOHNSON.reach && pullOf(body, suns) > JOHNSON.pull && body.mass >= 30,
    ),
    wolthoff: any(({ mass }, days) => jupitersOf(mass) >= 0.8 && days >= 89 && days <= 3168),
    ghezzi: any(({ mass, orbit }) => jupitersOf(mass) >= 0.5 && orbit < JOHNSON.reach),
    dressing: count(({ size }, days) => size >= 1 && size < 4 && days >= 0.5 && days < 200),
    dressingLarge: count(({ size }, days) => size >= 3 && size < 4 && days >= 0.5 && days < 200),
    hardegree: count(({ size }, days) => size >= 0.5 && size < 2.5 && days >= 0.5 && days < 10),
    mulders: count(({ size }, days) => size >= 1 && size < 4 && days < 50),
    bryant: count(
      ({ size }, days) =>
        size >= 0.6 * JUPITER_RADII && size <= 2 * JUPITER_RADII && days >= 1 && days <= 10,
    ),
    montet: any(({ mass, orbit }) => jupitersOf(mass) >= 1 && jupitersOf(mass) < 13 && orbit < 20),
  };
}

const shown = (value: number) => String(Number(value.toPrecision(3)));

const meanOf = (values: number[]) =>
  values.length > 0 ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

const named = (suns: number[]) => suns.map((one) => shown(one)).join(", ");

function fultonTargets(): StarTarget[] {
  return FULTON.groups.map((group) => {
    const theirs = meanOf(group.map((index) => FULTON.values[index]));
    const [least, most] = [FULTON.bins[group[0]], FULTON.bins[(group.at(-1) ?? 0) + 1]];
    const covers = STARS.filter((suns) => suns > least && suns < most);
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
      issues: {},
      says: `giants of 100 to 6000 Earths at 1 to 5 AU a hundred stars of ${shown(least)} to ${shown(most)} Suns, ours over Fulton and others 2021, their figure 7${group.length > 1 ? ", bins merged" : ""}`,
      covers,
      tags: KEPT,
      oursOf: (mean) => 100 * mean("fulton", covers),
    };
  });
}

function johnsonTargets(): StarTarget[] {
  const counted = `a giant inside ${JOHNSON.reach} AU pulling its star over ${JOHNSON.pull} m/s, seen edge on`;
  const bins = JOHNSON.bins.map(({ suns, theirs, error, drawn }): StarTarget => {
    const covers = [suns];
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
      issues: {},
      says: `stars with ${counted}, ours over their fit integrated over ${shown(suns - 0.3)} to ${shown(suns + 0.3)} Suns (Johnson and others 2010, section 6.2)`,
      covers,
      tags: drawn ? DRAWN : { ...DRAWN, hybrid: "beside" },
      oursOf: (mean) => mean("johnson", covers),
    };
  });
  const covers = STARS.filter((suns) => suns >= 0.2);
  const { theirs, span } = JOHNSON.slope;
  return [
    ...bins,
    {
      id: "johnson-slope",
      theirs,
      shown: `${span[0]} to ${span[1]}`,
      bound: span,
      error: null,
      issues: {},
      says: `stars with ${counted}, rising as the star's mass to this power from 0.2 to 2 Suns; theirs 1.0, 0.70 to 1.30 (Johnson and others 2010, table 1)`,
      covers,
      tags: DRAWN,
      oursOf: (_, slope) => slope(),
    },
  ];
}

function evolvedTargets(irons: number[]): StarTarget[] {
  return [1.6, 2].flatMap((suns): StarTarget[] => {
    const covers = [suns];
    const bell = Math.exp(-0.5 * ((suns - WOLTHOFF.middle) / WOLTHOFF.width) ** 2);
    const wolthoff = meanOf(
      irons.map((iron) => WOLTHOFF.level * bell * 10 ** (WOLTHOFF.iron * iron)),
    );
    const ghezzi = meanOf(
      irons.map((iron) => GHEZZI.level * suns ** GHEZZI.power * 10 ** (GHEZZI.iron * iron)),
    );
    const [down, up] = [0, 1].map((side) =>
      Math.hypot(GHEZZI.levelError[side] / GHEZZI.level, GHEZZI.powerError[side] * Math.log(suns)),
    );
    const ghezziSpread: Spread = {
      down,
      up,
      from: "Ghezzi and others 2018, equation 3, its level and power in quadrature",
    };
    return [
      {
        id: `wolthoff-${shown(suns)}`,
        theirs: wolthoff,
        shown: shown(wolthoff),
        bound: factorOf(wolthoff),
        error: spreadOf(
          wolthoff,
          [
            {
              weight: 1,
              error: [
                wolthoff * (WOLTHOFF.error / WOLTHOFF.level),
                wolthoff * (WOLTHOFF.error / WOLTHOFF.level),
              ],
            },
          ],
          "Wolthoff and others 2022, equation 6, the error of its level alone",
        ),
        issues: {},
        says: `stars of ${shown(suns)} Suns with a giant of 0.8 Jupiters or more on an orbit of 89 to 3168 days, ours over their fit at the iron of our clouds, a bell in the star's mass about 1.68 Suns (Wolthoff and others 2022, equation 6), contested by Ghezzi and others 2018`,
        covers,
        tags: FALLING,
        oursOf: (mean) => mean("wolthoff", covers),
      },
      {
        id: `ghezzi-${shown(suns)}`,
        theirs: ghezzi,
        shown: shown(ghezzi),
        bound: factorOf(ghezzi),
        error: ghezziSpread,
        issues: {},
        says: `stars of ${shown(suns)} Suns with a giant of 0.5 Jupiters or more inside ${JOHNSON.reach} AU, the reach of Johnson and others 2010 they draw on, ours over their fit at the iron of our clouds, rising as the star's mass to 1.05 (Ghezzi and others 2018, equation 3), contested by Wolthoff and others 2022`,
        covers,
        tags: KEPT,
        oursOf: (mean) => mean("ghezzi", covers),
      },
    ];
  });
}

function dwarfTargets(): StarTarget[] {
  const both = [0.4, 0.6];
  const late = [0.2, 0.4];
  const cool = [0.1, 0.2, 0.4, 0.6];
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
    says: string,
    covers: number[],
    oursOf: StarTarget["oursOf"],
    tags: Record<LayoutName, Tag> = HELD,
  ): StarTarget => ({
    id,
    theirs,
    shown: shown(theirs),
    bound: factorOf(theirs),
    error: spreadOf(theirs, [{ weight: 1, error }], from),
    issues: {},
    says,
    covers,
    tags,
    oursOf,
  });
  return [
    fixed(
      "dressing",
      2.5,
      [0.2, 0.2],
      "Dressing and Charbonneau 2015, section 7.1",
      "planets of 1 to 4 Earth radii a star on orbits of 0.5 to 200 days round early M dwarfs, theirs of 2661 to 3999 K, ours the mean of 0.4 and 0.6 Suns (Dressing and Charbonneau 2015)",
      both,
      (mean) => mean("dressing", both),
      DWARFS,
    ),
    fixed(
      "dressing-3-4",
      0.0968,
      [0.0281, 0.0508],
      "Dressing and Charbonneau 2015, table 5, summed in quadrature",
      "planets of 3 to 4 Earth radii a star on orbits of 0.5 to 200 days there, which are rare (Dressing and Charbonneau 2015, table 5)",
      both,
      (mean) => mean("dressingLarge", both),
    ),
    fixed(
      "hardegree",
      1.19,
      [0.49, 0.7],
      "Hardegree-Ullman and others 2019, table 1",
      "planets of 0.5 to 2.5 Earth radii a star on orbits of 0.5 to 10 days round mid M dwarfs, M3 V to M5.5 V, of a median 0.32 Suns, ours the mean of 0.2 and 0.4 Suns (Hardegree-Ullman and others 2019, tables 1, 3 and 4)",
      late,
      (mean) => mean("hardegree", late),
      DWARFS,
    ),
    ...typed.map(({ type, shownType, covers, theirs, error }) =>
      fixed(
        `hardegree-${type}`,
        theirs,
        error as [number, number],
        "Hardegree-Ullman and others 2019, table 1",
        `the same round ${shownType}, ours the mean of ${named(covers)} Suns by the median mass of their stars of the type (Hardegree-Ullman and others 2019, tables 3 and 4)`,
        covers,
        (mean) => mean("hardegree", covers),
        DWARFS,
      ),
    ),
    {
      id: "mulders-m-f",
      theirs: 1 / 0.35,
      shown: shown(1 / 0.35),
      bound: factorOf(1 / 0.35),
      error: null,
      issues: {},
      says: "planets of 1 to 4 Earth radii a star inside 50 days round M stars over F stars, theirs of a median 0.35 and 1.08 Suns by the factor 0.35 that sets the M stars on the F (Mulders and others 2015a, section 4), ours 0.4 Suns over the mean of 1 and 1.2",
      covers: [0.4, 1, 1.2],
      tags: HELD,
      oursOf: (mean) => mean("mulders", [0.4]) / Math.max(mean("mulders", [1, 1.2]), 1e-12),
    },
    fixed(
      "bryant",
      0.00194,
      [0.00072, 0.00072],
      "Bryant and others 2023, table 4",
      "giants of 0.6 to 2 Jupiter radii a star on orbits of 1 to 10 days round stars of 0.088 to 0.71 Suns, ours the mean of 0.1 to 0.6 Suns (Bryant and others 2023, table 4)",
      cool,
      (mean) => mean("bryant", cool),
    ),
    fixed(
      "montet",
      0.065,
      [0.03, 0.03],
      "Montet and others 2014, section 4.1",
      "M dwarfs of 0.1 to 0.64 Suns with a body of 1 to 13 Jupiters inside 20 AU, ours the mean of 0.1 to 0.6 Suns (Montet and others 2014)",
      cool,
      (mean) => mean("montet", cool),
    ),
  ];
}

export function starTargetsOf(irons: number[]): StarTarget[] {
  return [...fultonTargets(), ...johnsonTargets(), ...evolvedTargets(irons), ...dwarfTargets()];
}

function rowsFrom(targets: StarTarget[], tallies: Tally[][], picks: number[][]): StarRow[] {
  const means = new Map<string, number>();
  const mean: Mean = (field, suns) =>
    meanOf(
      suns.map((one) => {
        const at = STARS.indexOf(one);
        const key = `${field} ${at}`;
        const known = means.get(key);
        if (known !== undefined) {
          return known;
        }
        const value = meanOf(picks[at].map((index) => tallies[at][index][field]));
        means.set(key, value);
        return value;
      }),
    );
  let fitted: number | undefined;
  const slope = () => {
    if (fitted === undefined) {
      const lifts: number[] = [];
      const hosts: boolean[] = [];
      for (const [at, suns] of STARS.entries()) {
        if (suns < 0.2) {
          continue;
        }
        for (const index of picks[at]) {
          lifts.push(Math.log(suns));
          hosts.push(tallies[at][index].johnson > 0);
        }
      }
      fitted = slopeOf(lifts, hosts);
    }
    return fitted;
  };
  return targets.map((target) => ({ ...target, ours: target.oursOf(mean, slope) }));
}

export function starJudgedOf(made: Disk[][], layout: LayoutName): StarJudged {
  const tallies = made.map((disks, at) => disks.map((disk) => tallyOf(disk, STARS[at])));
  const targets = starTargetsOf(made[STARS.indexOf(1)].map(({ iron }) => iron));
  const all = made.map((disks) => disks.map((_, index) => index));
  const rows = rowsFrom(targets, tallies, all);
  const tags = rows.map(({ tags: own }) => own[layout]);
  const counted = (some: Row[]) => some.filter((_, index) => countedOf(rows[index], tags[index]));
  const random = createRandom(BOOTSTRAP_SEED);
  const drawn = Array.from({ length: DRAWS }, () =>
    rowsFrom(
      targets,
      tallies,
      made.map((disks) => disks.map(() => Math.floor(random.next() * disks.length))),
    ),
  );
  const scores = drawn.map((one) => scoreOf(counted(one)));
  return {
    rows,
    tags,
    sigmas: rows.map((_, index) => deviationOf(drawn.map((one) => one[index].ours))),
    score: scoreOf(counted(rows)),
    spread: {
      within: deviationOf(scores.map(({ within }) => within)),
      miss: deviationOf(scores.map(({ miss }) => miss)),
    },
  };
}

export function starLinesOf(made: Disk[][], ages: number[]): string[] {
  const percent = (value: number) => (100 * value).toFixed(1);
  return [
    ...STARS.map((suns, at) => {
      const disks = made[at];
      const tallies = disks.map((disk) => tallyOf(disk, suns));
      const share = (test: (disk: Disk) => boolean) => disks.filter(test).length / disks.length;
      const perDisk = (pick: (disk: Disk) => number) =>
        (disks.reduce((sum, disk) => sum + pick(disk), 0) / disks.length).toFixed(2);
      const thinned = disks.flatMap(({ conditioned }) =>
        conditioned?.thinned === undefined ? [] : [conditioned.thinned],
      );
      const replaced = disks.flatMap(({ conditioned }) =>
        conditioned?.replaced === undefined || conditioned.giants === undefined
          ? []
          : [{ ...conditioned.replaced, ...conditioned.giants }],
      );
      const tries = thinned.map(({ tries: one }) => one);
      const hybrid = [
        ...(replaced.length === 0
          ? []
          : [
              ` The module's bodies of 30 Earths or more replaced by the layer's giants: ${replaced.reduce((sum, { giants }) => sum + giants, 0)} in all; the layer's giants ${meanOf(replaced.map(({ count }) => count)).toFixed(3)} a system, their sets rejected ${meanOf(replaced.map(({ redrawn }) => redrawn)).toFixed(3)} times on the mean, ${meanOf(replaced.map(({ crowded }) => crowded)).toFixed(3)} by a body of the module, ${replaced.filter(({ lowered }) => lowered > 0).length} systems lowered.`,
            ]),
        ...(thinned.length === 0
          ? []
          : [
              ` A giant of Wolthoff and others 2022's class drawn round ${percent(meanOf(thinned.map(({ wanted }) => (wanted ? 1 : 0))))} % of stars; the module's disk run ${meanOf(tries).toFixed(2)} times a system on the mean, ${Math.max(...tries)} at most, until it has one or has none, ${thinned.filter(({ met }) => !met).length} systems never, ${thinned.filter(({ added }) => added).length} of them given one by the layer.`,
            ]),
      ].join("");
      return `${shown(suns)} Suns, ${disks.length} disks at ${(ages[at] / YEAR / 1e9).toFixed(2)} billion years: a giant of 300 Earths round ${percent(share(({ bodies }) => bodies.some(({ mass }) => mass >= 300)))} %, of 30 Earths round ${percent(share(({ bodies }) => bodies.some(({ mass }) => mass >= 30)))} %; counted as Johnson and others 2010 ${percent(meanOf(tallies.map(({ johnson }) => johnson)))} %; bodies ${perDisk(({ bodies }) => bodies.length)} a disk, of 1 to 4 Earth radii inside 200 days ${perDisk((disk) => tallyOf(disk, suns).dressing)}.${hybrid}`;
    }),
  ];
}
