import { type Cloud, cloudOf, metalsOf } from "../src/cloud.ts";
import { accompany, likely } from "../src/companions.ts";
import { glowsOf, type Star, starOf, windingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import {
  type GasDisk,
  gasDiskOf,
  type Hearth,
  type Mate,
  passedOn,
  type Sent,
  sentFor,
  sentTo,
} from "../src/nebula.ts";
import { deviateOf } from "../src/normal.ts";
import { ASTRONOMICAL_UNIT, clearOf, GRAVITY, SUN_GLOW, SUN_MASS, YEAR } from "../src/physics.ts";
import { createRandom, type Random } from "../src/random.ts";
import { solidsOf } from "../src/solids.ts";
import { KIN_EDGE } from "../src/system.ts";
import { type Fineness, HORIZON, levelOf, ROUGH, SHELTERED } from "../src/viscous.ts";
import { COARSE } from "../test/disks.ts";
import type { Share } from "./verdict.ts";

export interface History {
  bared: number;
  around: number;
  light: number;
  births: { at: number; share: number; half: number }[];
}

export interface Spread {
  low: number;
  middle: number;
  high: number;
}

export type Lit = number | Spread | History | null;

export interface Region {
  name: string;
  light: Lit;
  age: number;
}

export interface Counted extends Share {
  suns: [number, number];
  ages: [number, number];
}

export interface Fed extends Counted {
  over: (suns: number, time: number) => number;
}

export interface Read {
  fed: number;
  kept: boolean;
  cool: boolean;
}

export interface Standing {
  suns: number;
  apart: number;
  born: number;
  at: (age: number) => Read;
}

export const MEGAYEAR = 1e6 * YEAR;
const AU = ASTRONOMICAL_UNIT;
const COOL_WITHIN = 50 * AU;
export const STARS = 300;

export const TAURUS = { name: "Taurus", light: 2.9, age: 1.5 } satisfies Region;
export const LUPUS = { name: "Lupus", light: 3.5, age: 2 } satisfies Region;
export const CHAMAELEON = { name: "Chamaeleon I", light: 4.6, age: 2 } satisfies Region;
export const SCORPIUS = { name: "Upper Scorpius", light: 20, age: 6.3 } satisfies Region;
const CHAMAELEON_II = { name: "Chamaeleon II", light: 2.8, age: 2 } satisfies Region;
const SERPENS = { name: "Serpens", light: 3.9, age: 2 } satisfies Region;
const CORONA = { name: "Corona Australis", light: 9.9, age: 2 } satisfies Region;
const SIGMA_ORIONIS = {
  name: "sigma Orionis",
  light: { low: 129, middle: 233, high: 1179 },
  age: 2.5,
} satisfies Region;
const LAMBDA_ORIONIS = {
  name: "lambda Orionis",
  light: { low: 100, middle: 537, high: 3139 },
  age: 4,
} satisfies Region;
const TRUMPLER_37 = {
  name: "Trumpler 37",
  light: { low: 48, middle: 110, high: 234 },
  age: 4,
} satisfies Region;
const ORIONIS_25 = { name: "25 Orionis", light: 18, age: 8.5 } satisfies Region;

const LINE = { active: -3.3, power: 1.13, level: 1.74, freed: 1.25 };

export const leastSeenOf = (suns: number, time: number) => {
  const mass = suns * SUN_MASS;
  const { glow, radius } = lifeIn(mass, 0, time);
  const line = LINE.active + Math.log10(glow / SUN_GLOW);
  const falling = 10 ** (LINE.power * line + LINE.level) * SUN_GLOW;
  return (LINE.freed * falling * radius) / (GRAVITY * mass) / (SUN_MASS / YEAR);
};
const leastWideOf = () => 1e-11;

const SUNLIKE = { suns: [0.25, 2] satisfies [number, number], over: leastSeenOf };
export const manaraOf = (suns: number) => {
  const mass = Math.log10(suns);
  const broken = mass < -0.53 ? -6.45 + 4.31 * mass : -8.44 + 0.56 * mass;
  return [Math.min(broken, -8.1 + 2.3 * mass), Math.max(broken, -8.1 + 2.3 * mass)];
};

export const SMALLEST = { suns: [0.08, 0.15] satisfies [number, number], over: () => 1e-12 };

export const FEEDING: { region: Region; counted: Fed[] }[] = [
  {
    region: TAURUS,
    counted: [
      { ...SUNLIKE, ages: [1, 4], share: 0.59, error: 0.09 },
      { ...SMALLEST, ages: [1, 4], share: 0.32, error: 0.1, second: [0.45, 0.12] },
    ],
  },
  {
    region: CHAMAELEON,
    counted: [
      { ...SUNLIKE, ages: [1.5, 4], share: 0.44, error: 0.08 },
      { ...SMALLEST, ages: [1.5, 4], share: 0.32, error: 0.1, second: [0.52, 0.13] },
    ],
  },
  {
    region: SCORPIUS,
    counted: [
      { ...SUNLIKE, ages: [5, 13], share: 0.07, error: 0.02 },
      { ...SMALLEST, ages: [5, 13], share: 0.05, error: 0.05, second: [0.2, 0.1] },
    ],
  },
  {
    region: SIGMA_ORIONIS,
    counted: [{ ...SUNLIKE, ages: [2, 6], over: leastWideOf, share: 0.3, error: 0.17 }],
  },
  {
    region: TRUMPLER_37,
    counted: [{ ...SUNLIKE, suns: [0.4, 2], ages: [3, 5], share: 0.4, error: 0.05 }],
  },
  {
    region: ORIONIS_25,
    counted: [{ ...SUNLIKE, ages: [7, 20], share: 0.06, error: 0.02 }],
  },
];

export const DUSTY: { region: Region; ages: [number, number]; warm: Share; cool?: Share }[] = [
  {
    region: LUPUS,
    ages: [1, 3],
    warm: { share: 0.53, error: 0.05 },
    cool: { share: 0.57, error: 0.06 },
  },
  {
    region: TAURUS,
    ages: [1, 4],
    warm: { share: 0.61, error: 0.04 },
    cool: { share: 0.76, error: 0.06 },
  },
  {
    region: CHAMAELEON,
    ages: [2, 4],
    warm: { share: 0.51, error: 0.04 },
    cool: { share: 0.71, error: 0.06 },
  },
  {
    region: CHAMAELEON_II,
    ages: [0, 8],
    warm: { share: 0.75, error: 0.08 },
    cool: { share: 0.82, error: 0.07 },
  },
  {
    region: SERPENS,
    ages: [2, 4],
    warm: { share: 0.57, error: 0.04 },
    cool: { share: 0.57, error: 0.07 },
  },
  { region: CORONA, ages: [1, 6], warm: { share: 0.4, error: 0.1 } },
  { region: SIGMA_ORIONIS, ages: [2, 6], warm: { share: 0.34, error: 0.06 } },
  { region: LAMBDA_ORIONIS, ages: [4, 8], warm: { share: 0.23, error: 0.07 } },
  { region: ORIONIS_25, ages: [7, 20], warm: { share: 0.12, error: 0.07 } },
  {
    region: SCORPIUS,
    ages: [9, 13],
    warm: { share: 0.09, error: 0.02 },
    cool: { share: 0.14, error: 0.03 },
  },
];
export const DUSTY_SUNS = { warm: [0.1, 3], cool: [0.4, 3] } satisfies Record<
  string,
  [number, number]
>;

export const BY_MASS: Counted[] = [
  { suns: [0.1, 0.3], ages: [2, 4], share: 0.43, error: 0.05 },
  { suns: [0.3, 1], ages: [2, 4], share: 0.64, error: 0.06 },
  { suns: [1, 3], ages: [2, 4], share: 0.74, error: 0.1 },
];

export const KIN = {
  region: TAURUS,
  suns: [0.25, 2.5] satisfies [number, number],
  ages: [1, 4] satisfies [number, number],
  count: 1500,
  from: 3 * AU,
  within: 40 * AU,
  close: { share: 0.37, error: 0.07, up: 0.09 } satisfies Share,
  lone: { share: 0.8, error: 0.06, up: 0.04 } satisfies Share,
};

export const ORION = {
  name: "Trapezium",
  light: {
    bared: 2,
    around: 0.4,
    light: 2000,
    births: [
      { at: 0, share: 4, half: 0.98 },
      { at: 1, share: 2, half: 0.72 },
      { at: 2, share: 1, half: 0.62 },
    ],
  },
  age: 2.8,
} satisfies Region;

export const HOT: { region: Region; counted: Counted }[] = [
  {
    region: { name: "NGC 2024", light: 126463, age: 0.3 },
    counted: { suns: [0.13, 3], ages: [0, 1.5], share: 0.85, error: 0.08 },
  },
  {
    region: ORION,
    counted: { suns: [0.16, 3], ages: [2.8, 3.3], share: 0.8, error: 0.05 },
  },
  {
    region: { name: "IC 348", light: null, age: 2.3 },
    counted: { suns: [0.19, 3], ages: [1.1, 3.5], share: 0.65, error: 0.08 },
  },
  {
    region: { name: "NGC 2264", light: null, age: 3.2 },
    counted: { suns: [0.85, 3], ages: [2, 4.4], share: 0.52, error: 0.1 },
  },
];

export const born = (dice: Random) => {
  const luck = 3.954 * dice.next();
  return luck < 3.008
    ? (2.1335 - 0.3 * luck) ** (-1 / 0.3)
    : (2.4623 - 2.6 * (luck - 3.008)) ** (-1 / 1.3);
};

const bornIn = ([least, most]: [number, number], dice: Random): number => {
  for (;;) {
    const suns = born(dice);
    if (suns >= least && suns < most) {
      return suns;
    }
  }
};

const HALF_WITHIN = 2 ** (2 / 3) - 1;

export function seatIn({ bared, around, light, births }: History, dice: Random) {
  const whole = births.reduce((sum, { share }) => sum + share, 0);
  for (;;) {
    const lot = whole * dice.next();
    const before = births.map((_, index) =>
      births.slice(0, index).reduce((sum, { share }) => sum + share, 0),
    );
    const { at: born, half } = births[before.findLastIndex((sum) => lot >= sum)];
    const far = half * Math.sqrt(HALF_WITHIN / (dice.next() ** (-2 / 3) - 1));
    const up = 2 * dice.next() - 1;
    if (far * Math.sqrt(1 - up * up) < around) {
      return { born, hidden: (bared - born) * MEGAYEAR, light: light / far ** 2 };
    }
  }
}

export function lightIn({ low, middle, high }: Spread, share: number): number {
  const off = deviateOf(share);
  return middle * (off < 0 ? middle / low : high / middle) ** off;
}

export function seatOf(light: Lit, dice: Random) {
  if (light !== null && typeof light === "object") {
    return "births" in light
      ? seatIn(light, dice)
      : { born: 0, hidden: SHELTERED, light: lightIn(light, dice.next()) };
  }
  return { born: 0, hidden: SHELTERED, light };
}

export function diskUnder(
  star: Hearth,
  cloud: Cloud,
  luck: number,
  hidden: number,
  mate: Mate | null = null,
  hole = 0,
  sent?: Sent,
  finer = COARSE,
): Pick<GasDisk, "end" | "feedAt" | "inner" | "level" | "rim"> {
  const disk = gasDiskOf(star, cloud, luck, mate, hole, finer, sent);
  if (hidden <= SHELTERED) {
    return disk;
  }
  const { cells, infall } = disk.level;
  const level = levelOf(star, {
    laid: ({ places }) => new Float64Array(places.length),
    ...(infall === undefined ? {} : { infall, reach: infall.landing(1) }),
    light: cloud.crowd.light,
    hidden,
    inner: cells.inner,
    rim: cells.open ? Number.POSITIVE_INFINITY : cells.outer,
    metals: metalsOf(cloud),
    dustAt: (heat) => solidsOf(cloud, heat).dust,
    kept: true,
    finer,
  });
  level.advance(HORIZON);
  return { ...disk, end: level.end, feedAt: level.feedAt, level };
}

function whenAsked(lay: () => Standing["at"]): Standing["at"] {
  let laid: Standing["at"] | undefined;
  return (when) => {
    laid ??= lay();
    return laid(when);
  };
}

function drawnIn(light: Lit, age: number, range: [number, number]): (seed: number) => Standing {
  const [dice, kin, seats] = [createRandom(23), createRandom(24), createRandom(25)];
  return (seed) => {
    const suns = bornIn(range, dice);
    const seat = seatOf(light, seats);
    const { born, hidden } = seat;
    const star = starOf(suns * SUN_MASS, (age - born) * MEGAYEAR, dice);
    const { mass } = star.physics;
    accompany(star, KIN_EDGE * Math.sqrt(suns), likely(mass), dice, kin, false);
    const cloud = cloudOf(seed + 1);
    const crowd = { ...cloud.crowd, light: seat.light ?? cloud.crowd.light };
    const held = { ...cloud, crowd };
    const laidBy = (within: Star[], mate: Mate | null, hole = 0, sent?: Sent, finer = COARSE) => {
      const weighed = within.reduce((sum, { physics }) => sum + physics.mass, 0);
      const lit = { mass: weighed, glow: glowsOf(within), ...windingOf(within) };
      return diskUnder(lit, held, star.luck, hidden, mate, hole, sent, finer);
    };
    const readOf =
      (disk: ReturnType<typeof diskUnder>) =>
      (when: number): Read => {
        const time = (when - born) * MEGAYEAR;
        const kept = disk.end > time;
        return { fed: disk.feedAt(time) / (SUN_MASS / YEAR), kept, cool: kept };
      };
    const next = star.kin.at(0);
    if (next === undefined) {
      const at = whenAsked(() => readOf(laidBy([star], null)));
      return { suns, apart: 0, born, at };
    }
    const { mass: other, orbit, stretch } = next.physics;
    if (orbit < AU) {
      const both = sentTo([mass, other]);
      const at = whenAsked(() => readOf(laidBy([star, next], null, 0, both)));
      return { suns, apart: orbit, born, at };
    }
    const hole = clearOf(other / (mass + other), stretch) * orbit;
    const pourBy = (sent: Sent, finer: Fineness) => {
      const round = laidBy([star, next], null, hole, sent, finer);
      const [mine, theirs] = passedOn(round.level, sent, [[mass], [other]]);
      const own = [
        laidBy([star], { mass: other, orbit, stretch }, 0, mine, finer),
        laidBy([next], { mass, orbit, stretch }, 0, theirs, finer),
      ];
      const taken = own.map(({ inner, rim, level }, at) =>
        rim > inner ? level.fallen : [mine, theirs][at].whole,
      );
      return { round, own, taken };
    };
    const at = whenAsked(() => {
      const sent = sentFor([mass, other], (tried) => pourBy(tried, ROUGH).taken);
      const { round, own } = pourBy(sent, COARSE);
      const [roundAt, ...eachAt] = [round, ...own].map(readOf);
      return (when) => {
        const [round, each] = [roundAt(when), eachAt.map((read) => read(when))];
        const kept = each.some((one) => one.kept);
        return {
          fed: round.kept ? round.fed : Math.max(...each.map(({ fed }) => fed)),
          kept,
          cool: kept || (round.kept && hole < COOL_WITHIN),
        };
      };
    });
    return { suns, apart: orbit, born, at };
  };
}

export const standingIn = (light: Lit, age: number, range: [number, number], count = STARS) => {
  const drawn = drawnIn(light, age, range);
  return Array.from({ length: count }, (_, seed) => drawn(seed));
};

const toldBy =
  (reads: Map<number, Read>): Standing["at"] =>
  (when) => {
    const read = reads.get(when);
    if (read === undefined) {
      throw new Error(`A star of a region was not read at ${when} million years.`);
    }
    return read;
  };

const readAt = ({ born, at }: Standing, times: number[]) =>
  new Map(times.filter((time) => time >= born).map((time) => [time, at(time)]));

export const readIn = (
  light: Lit,
  age: number,
  range: [number, number],
  count: number,
  times: number[],
) => {
  const drawn = drawnIn(light, age, range);
  return Array.from({ length: count }, (_, seed): Standing => {
    const star = drawn(seed);
    return { ...star, at: toldBy(readAt(star, times)) };
  });
};

export const seenIn = (
  light: Lit,
  age: number,
  range: [number, number],
  count = STARS,
  sought = (_: Standing) => true,
) => {
  const drawn = drawnIn(light, age, range);
  return Array.from({ length: count }, (_, seed) => seed).flatMap((seed) => {
    const star = drawn(seed);
    const { suns, apart, at } = star;
    return sought(star) ? [{ suns, apart, ...at(age) }] : [];
  });
};
