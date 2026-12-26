import { rimOf } from "../src/disks.ts";
import {
  ASTRONOMICAL_UNIT,
  BROWN_LEAST,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  GRAVITY,
  JUPITER_MASS,
  type Physics,
  STAR_LEAST,
  SUN_GLOW,
  SUN_MASS,
  starborn,
  wrapped,
  YEAR,
} from "../src/index.ts";
import { holdOf, transitRadius } from "../src/physics.ts";
import { withinOf } from "../src/stars.ts";
import type { BodyRow, Mate, Seen, Sky, Tally } from "./rows.ts";

const POOR = -0.2;
const RICH = 0.2;
const SUN_LIKE = [0.8, 1.25];
const LIGHT_STARS = [0.2, 0.6];
const HEAVY_STARS = [1.3, 2];
const IMAGED_STARS = [1.5, 5];
const SURVEYED_STARS = [0.2, 5];
const GIANT = [30, 6000];
const GIANT_BINS: [string, number, number][] = [
  ["0.03", 0.03, 0.105],
  ["0.1", 0.105, 0.37],
  ["0.4", 0.37, 1.3],
  ["1.3", 1.3, 4.6],
  ["4.6", 4.6, 16],
  ["16", 16, 30],
];
const SEEN_SPEED = 20;
const SEEN_REACH = 2.5;
const FISCHER_SPEED = 30;
const FISCHER_YEARS = 4;
const FISCHER_IRON = [-0.5, 0, 0.25, 0.5];
const HOT = [0.1, 10];
const IMAGED_MASS = [5, 13];
const IMAGED_REACH = [10, 100];
const DWARF_MASS = [13, 80];
const DWARF_PIVOT = 1.75;
const DWARF_POWER = -0.85;
const NIELSEN_DISTANCE = 45.2;
const NIELSEN_ANGLES = [0.02, 3];
const NIELSEN_LIGHT = 0.01;
const HSU_LIGHT = 0.75;
const M_DWARFS = [0.1, 0.64];
const M_SPLIT = 0.41;
const SETTLED_REACH = 30;
const SETTLED_STRETCH = 0.5;
const WIDE_MASS = [1, 13];
const WIDE_REACH = 20;
const M_BINS: [string, string, boolean][] = [
  ["light", "0.41 Suns or less", true],
  ["heavy", "over 0.41 Suns", false],
];
const LOW_STARS = [0.088, 0.71];
const JUPITER_RADII = 11.21;
const HOT_SIZES = [0.6, 2];
const HOT_DAYS = [1, 10];
const FGK = [3900, 7500];
const HAB = [4800, 6300];
const HAB_SIZE = [0.5, 1.5];
const HAB_SUN = 5780;
const ROCKY_HEAT = [4500, 6500];
const ROCKY_SIZE = 2;
const LENSES = [0.1, 1.1];
const LENS_RATIOS = [5e-5, 0.03];
const LENS_APARTS = [0.3, 5];
const LENS_PIVOT = 8.1;
const LENS_BINARY = 0.03;
const LENS_SEEN = [0.1, 10];
const RUNAWAY = [1.107, 1.332e-4, 1.58e-8, -8.308e-12, -1.931e-15];
const MOST_GREENHOUSE = [0.356, 6.171e-5, 1.698e-9, -3.198e-12, -5.575e-16];
const SMALL_SIZES: [string, number, number][] = [
  ["1", 1, 2],
  ["2", 2, 4],
];
const SMALL_PERIODS: [string, number, number][] = [
  ["0.5", 0.5, 8],
  ["8", 8, 32],
  ["32", 32, 128],
];
const INNER_DAYS = 100;
const INNER_SIZE = 1;
const LIKE_SIZE = 1.14;
const HILL_BINS: [string, string, number, number][] = [
  ["10", "under 10", 0, 10],
  ["20", "10 to 20", 10, 20],
  ["wide", "20 or more", 20, Number.POSITIVE_INFINITY],
];
const NEAR_GIANTS = 5;
const GIANT_STRETCHES: [string, number, number][] = [
  ["0", 0, 0.1],
  ["0.1", 0.1, 0.3],
  ["0.3", 0.3, 0.5],
  ["0.5", 0.5, 1],
];
const ROUND = 0.05;
const STRETCHED = 0.1;
const ROCKY_ICE = 0.05;
const ROCKY_MASS = [0.5, 10];
const IRON_BINS: [string, string, number, number][] = [
  ["poor", "under 0.25", 0, 0.25],
  ["rich", "of 0.40 or more", 0.4, 1],
];
const STONE_BINS: [string, string, number, number][] = [
  ["below", "under that of the solids of their cloud by more than 0.05", -1, -0.05],
  ["own", "within 0.05 of that of the solids of their cloud", -0.05, 0.05],
  ["above", "over that of the solids of their cloud by 0.05 or more", 0.05, 1],
];
const YOUNG: [string, string, number, number, number][] = [
  ["3", "under 3 million years", 0, 3e6, 0.13],
  ["10", "from 3 to 10 million years", 3e6, 1e7, 0.85],
];
const RIM_HEAT = 1500;
const DUST_HEAT = 900;

function within(value: number, [least, most]: number[]): boolean {
  return value >= least && value < most;
}

function earths({ mass }: Physics): number {
  return mass / EARTH_MASS;
}

function days({ year }: Physics): number {
  return year / DAY;
}

function reach({ orbit }: Physics): number {
  return orbit / ASTRONOMICAL_UNIT;
}

function radii(physics: Physics): number {
  return transitRadius(physics) / EARTH_RADIUS;
}

function isPlanet(physics: Physics): boolean {
  return !starborn(physics) && physics.mass < BROWN_LEAST;
}

function isStar(physics: Physics): boolean {
  return starborn(physics) && physics.mass >= STAR_LEAST;
}

function skyOf({ sighted }: Seen, physics: Physics): Sky {
  return sighted.sky.get(physics) ?? { lean: 1, apart: physics.orbit };
}

function leastOf(seen: Seen, physics: Physics): number {
  return physics.mass * skyOf(seen, physics).lean;
}

function starMatesOf({ sighted }: Seen, star: Physics): Mate[] {
  return (sighted.mates.get(star) ?? []).filter(({ physics }) => isStar(physics));
}

function alone(seen: Seen, star: Physics): boolean {
  return starMatesOf(seen, star).length === 0;
}

function settled(seen: Seen): boolean {
  const star = seen.physics;
  return starMatesOf(seen, star).every(
    ({ physics, orbit }) =>
      holdOf(physics.mass / (star.mass + physics.mass), SETTLED_STRETCH) * orbit >=
      SETTLED_REACH * ASTRONOMICAL_UNIT,
  );
}

function hsuClear(seen: Seen, star: Physics): boolean {
  return starMatesOf(seen, star).every(({ physics }) => physics.glow < HSU_LIGHT * star.glow);
}

function nielsenClear(seen: Seen, star: Physics): boolean {
  return starMatesOf(seen, star).every(
    ({ physics, apart }) =>
      !within(apart / ASTRONOMICAL_UNIT / NIELSEN_DISTANCE, NIELSEN_ANGLES) ||
      physics.glow < NIELSEN_LIGHT * star.glow,
  );
}

function lensClear({ sighted }: Seen, star: Physics): boolean {
  return (sighted.mates.get(star) ?? []).every(
    ({ physics, apart }) =>
      Math.min(physics.mass, star.mass) / Math.max(physics.mass, star.mass) < LENS_BINARY ||
      !within(apart / ASTRONOMICAL_UNIT / (LENS_PIVOT * (star.mass / SUN_MASS)), LENS_SEEN),
  );
}

function inPrime(star: Physics): boolean {
  return isStar(star) && withinOf(star)?.stage === "prime";
}

function suns(star: Physics): boolean {
  return inPrime(star) && within(star.mass / SUN_MASS, SUN_LIKE);
}

function speedOf(seen: Seen, planet: Physics, star: Physics): number {
  const pull = Math.cbrt((2 * Math.PI * GRAVITY) / planet.year);
  return (
    (pull * leastOf(seen, planet)) /
    (star.mass + planet.mass) ** (2 / 3) /
    Math.sqrt(1 - planet.stretch ** 2)
  );
}

function isGiant(seen: Seen): boolean {
  return (
    seen.host !== null &&
    !isStar(seen.physics) &&
    within(leastOf(seen, seen.physics) / EARTH_MASS, GIANT)
  );
}

function planetsOf({ children }: Seen): Physics[] {
  return children.filter(isPlanet);
}

function namedPlanetsOf(seen: Seen): Physics[] {
  return seen.children.filter((child) => !isStar(child) && leastOf(seen, child) < BROWN_LEAST);
}

function hostAlone(seen: Seen): boolean {
  return seen.host !== null && alone(seen, seen.host);
}

function hostIs(test: (star: Physics) => boolean): (seen: Seen) => boolean {
  return ({ host }) => host !== null && test(host);
}

function hasSeenGiant(seen: Seen): boolean {
  return namedPlanetsOf(seen).some(
    (planet) => reach(planet) < SEEN_REACH && speedOf(seen, planet, seen.physics) > SEEN_SPEED,
  );
}

function hasFischerGiant(seen: Seen): boolean {
  return namedPlanetsOf(seen).some(
    (planet) =>
      speedOf(seen, planet, seen.physics) > FISCHER_SPEED && planet.year < FISCHER_YEARS * YEAR,
  );
}

function isInner(physics: Physics): boolean {
  return isPlanet(physics) && days(physics) < INNER_DAYS && radii(physics) >= INNER_SIZE;
}

function innerNext({ physics, kin }: Seen): Physics | null {
  const inside = kin.filter((other) => isInner(other) && other.orbit < physics.orbit);
  return inside.reduce<Physics | null>(
    (nearest, other) => (nearest === null || other.orbit > nearest.orbit ? other : nearest),
    null,
  );
}

function pairOf(test: (outer: Physics, inner: Physics, star: Physics) => boolean) {
  return (seen: Seen) => {
    const inner = innerNext(seen);
    return inner !== null && seen.host !== null && test(seen.physics, inner, seen.host);
  };
}

function hillApart(outer: Physics, inner: Physics, star: Physics): number {
  const hill = Math.cbrt((outer.mass + inner.mass) / (3 * star.mass)) * (outer.orbit + inner.orbit);
  return (2 * (outer.orbit - inner.orbit)) / hill;
}

function edgeOf(terms: number[], heat: number): number {
  return terms.reduceRight((sum, term) => sum * (heat - HAB_SUN) + term, 0);
}

function isHab(star: Physics): boolean {
  return inPrime(star) && within(star.heat, HAB);
}

function inZone(planet: Physics, star: Physics): boolean {
  const light = star.glow / SUN_GLOW / reach(planet) ** 2;
  return light >= edgeOf(MOST_GREENHOUSE, star.heat) && light <= edgeOf(RUNAWAY, star.heat);
}

function isLens(seen: Seen, star: Physics): boolean {
  return inPrime(star) && within(star.mass / SUN_MASS, LENSES) && lensClear(seen, star);
}

function isFgk(seen: Seen, star: Physics): boolean {
  return inPrime(star) && within(star.heat, FGK) && hsuClear(seen, star);
}

function isSurveyed(seen: Seen, star: Physics, masses: number[]): boolean {
  return inPrime(star) && within(star.mass / SUN_MASS, masses) && nielsenClear(seen, star);
}

function hotDust(star: Physics): boolean {
  const reach = rimOf(star.glow) * (RIM_HEAT / DUST_HEAT) ** 2;
  return star.disks.some((disk) => disk.gas > 0 && disk.mass > 0 && disk.inner <= reach);
}

function lensedAround(seen: Seen, planet: Physics, star: Physics): boolean {
  const apart =
    skyOf(seen, planet).apart / ASTRONOMICAL_UNIT / (LENS_PIVOT * (star.mass / SUN_MASS));
  return within(planet.mass / star.mass, LENS_RATIOS) && within(apart, LENS_APARTS);
}

function ironShare({ iron, rock }: Physics): number {
  return iron / (iron + rock);
}

const starRows: BodyRow[] = [
  {
    id: "stars",
    of: "bodies",
    says: "Bodies born as stars of 0.075 Suns or more, remnants among them.",
    holds: ({ physics }) => isStar(physics),
  },
  {
    id: "stars-poor",
    of: "stars",
    says: "Those with [Fe/H] under −0.2, the iron of the cloud of their system.",
    holds: ({ iron }) => iron < POOR,
  },
  {
    id: "stars-rich",
    of: "stars",
    says: "Those with [Fe/H] of +0.2 or more.",
    holds: ({ iron }) => iron >= RICH,
  },
  {
    id: "stars-white",
    of: "stars",
    says: "Those whose class is white dwarf.",
    holds: ({ kind }) => kind === "white dwarf",
  },
  {
    id: "stars-giant",
    of: "stars",
    says: "Those whose class is a giant of any shade, supergiants and subgiants not among them.",
    holds: ({ kind }) => kind.endsWith(" giant"),
  },
  {
    id: "stars-subgiant",
    of: "stars",
    says: "Those whose class is a subgiant of any shade.",
    holds: ({ kind }) => kind.endsWith(" subgiant"),
  },
  {
    id: "stars-prime",
    of: "stars",
    says: "Those in their prime, on the main sequence.",
    holds: ({ physics }) => inPrime(physics),
  },
  {
    id: "suns",
    of: "stars-prime",
    says: "Those of 0.8 to 1.25 Suns.",
    holds: ({ physics }) => suns(physics),
  },
  {
    id: "suns-giant",
    of: "suns",
    says: "Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight.",
    holds: hasSeenGiant,
  },
  {
    id: "suns-hot",
    of: "suns",
    says: "Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days.",
    holds: (seen) =>
      namedPlanetsOf(seen).some(
        (planet) => leastOf(seen, planet) >= HOT[0] * JUPITER_MASS && days(planet) < HOT[1],
      ),
  },
  {
    id: "suns-poor",
    of: "suns",
    says: "Those with [Fe/H] from −0.5 to 0.",
    holds: ({ iron }) => within(iron, FISCHER_IRON.slice(0, 2)),
  },
  {
    id: "suns-rich",
    of: "suns",
    says: "Those with [Fe/H] from +0.25 to +0.5.",
    holds: ({ iron }) => within(iron, FISCHER_IRON.slice(2)),
  },
  {
    id: "suns-fischer",
    of: "suns",
    says: "Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight.",
    holds: hasFischerGiant,
  },
  {
    id: "suns-fischer-poor",
    of: "suns-fischer",
    says: "Those with [Fe/H] from −0.5 to 0.",
    holds: ({ iron }) => within(iron, FISCHER_IRON.slice(0, 2)),
  },
  {
    id: "suns-fischer-rich",
    of: "suns-fischer",
    says: "Those with [Fe/H] from +0.25 to +0.5.",
    holds: ({ iron }) => within(iron, FISCHER_IRON.slice(2)),
  },
  {
    id: "stars-light",
    of: "stars-prime",
    says: "Those of 0.2 to 0.6 Suns.",
    holds: ({ physics }) => within(physics.mass / SUN_MASS, LIGHT_STARS),
  },
  {
    id: "stars-light-giant",
    of: "stars-light",
    says: "Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight.",
    holds: hasSeenGiant,
  },
  {
    id: "stars-heavy",
    of: "stars",
    says: "Those of 1.3 to 2.0 Suns whose class is a subgiant.",
    holds: ({ physics, kind }) =>
      within(physics.mass / SUN_MASS, HEAVY_STARS) && kind.endsWith(" subgiant"),
  },
  {
    id: "stars-heavy-giant",
    of: "stars-heavy",
    says: "Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight.",
    holds: hasSeenGiant,
  },
  {
    id: "stars-surveyed",
    of: "stars-prime",
    says: "Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs.",
    holds: (seen) => isSurveyed(seen, seen.physics, SURVEYED_STARS),
  },
  {
    id: "stars-surveyed-weighed",
    of: "stars-surveyed",
    says: "Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star.",
    holds: () => true,
    weighs: ({ physics }) => (physics.mass / SUN_MASS / DWARF_PIVOT) ** DWARF_POWER,
  },
  {
    id: "stars-imaging",
    of: "stars-surveyed",
    says: "Those of 1.5 to 5 Suns.",
    holds: ({ physics }) => within(physics.mass / SUN_MASS, IMAGED_STARS),
  },
  {
    id: "stars-m",
    of: "stars-prime",
    says: "Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5.",
    holds: (seen) => within(seen.physics.mass / SUN_MASS, M_DWARFS) && settled(seen),
  },
  ...M_BINS.flatMap(([key, words, light]) => [
    {
      id: `stars-m-${key}`,
      of: "stars-m",
      says: `Those of ${words}.`,
      holds: ({ physics }: Seen) => physics.mass / SUN_MASS <= M_SPLIT === light,
    },
    {
      id: `stars-m-${key}-giant`,
      of: `stars-m-${key}`,
      says: "Those with a planet of 1 to 13 Jupiters inside 20 AU.",
      holds: (seen: Seen) =>
        planetsOf(seen).some(
          (planet) => within(planet.mass / JUPITER_MASS, WIDE_MASS) && reach(planet) < WIDE_REACH,
        ),
    },
  ]),
  {
    id: "stars-low",
    of: "stars-prime",
    says: "Those of 0.088 to 0.71 Suns.",
    holds: ({ physics }) => within(physics.mass / SUN_MASS, LOW_STARS),
  },
  {
    id: "stars-low-hot",
    of: "stars-low",
    says: "Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days.",
    holds: (seen) =>
      planetsOf(seen).some(
        (planet) =>
          radii(planet) >= HOT_SIZES[0] * JUPITER_RADII &&
          radii(planet) <= HOT_SIZES[1] * JUPITER_RADII &&
          days(planet) >= HOT_DAYS[0] &&
          days(planet) <= HOT_DAYS[1],
      ),
  },
  {
    id: "fgk",
    of: "stars-prime",
    says: "Those from 3900 to 7500 K with no other star giving three quarters of their light or more.",
    holds: (seen) => isFgk(seen, seen.physics),
  },
  {
    id: "hab",
    of: "stars-prime",
    says: "Those from 4800 to 6300 K.",
    holds: ({ physics }) => isHab(physics),
  },
  {
    id: "hab-alone",
    of: "hab",
    says: "Those with no other star.",
    holds: (seen) => alone(seen, seen.physics),
  },
  {
    id: "lenses",
    of: "stars-prime",
    says: "Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns.",
    holds: (seen) => isLens(seen, seen.physics),
  },
];

const planetRows: BodyRow[] = [
  {
    id: "planets",
    of: "bodies",
    says: "Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant.",
    holds: (seen) => seen.host !== null && isPlanet(seen.physics),
  },
  {
    id: "imaged",
    of: "planets",
    says: "Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted.",
    holds: (seen) =>
      seen.host !== null &&
      isSurveyed(seen, seen.host, IMAGED_STARS) &&
      within(seen.physics.mass / JUPITER_MASS, IMAGED_MASS) &&
      within(reach(seen.physics), IMAGED_REACH),
  },
  {
    id: "dwarfs",
    of: "bodies",
    says: "Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted.",
    holds: (seen) =>
      seen.host !== null &&
      isSurveyed(seen, seen.host, SURVEYED_STARS) &&
      within(seen.physics.mass / JUPITER_MASS, DWARF_MASS) &&
      within(reach(seen.physics), IMAGED_REACH),
  },
  {
    id: "giants",
    of: "bodies",
    says: "Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths.",
    holds: isGiant,
  },
  {
    id: "giants-near",
    of: "giants",
    says: `Those within ${NEAR_GIANTS} AU.`,
    holds: ({ physics }) => reach(physics) < NEAR_GIANTS,
  },
  ...GIANT_STRETCHES.map(([key, least, most]) => ({
    id: `giants-stretch-${key}`,
    of: "giants-near",
    says: `Those with a stretch from ${least} to ${most === 1 ? "1" : most}.`,
    holds: ({ physics }: Seen) => within(physics.stretch, [least, most]),
  })),
  {
    id: "giants-sun",
    of: "giants",
    says: "Those that circle a star in `suns`.",
    holds: hostIs(suns),
  },
  ...GIANT_BINS.map(([key, least, most]) => ({
    id: `giants-sun-${key}`,
    of: "giants-sun",
    says: `Those from ${least} to ${most} AU.`,
    holds: ({ physics }: Seen) => within(reach(physics), [least, most]),
  })),
  {
    id: "small-fgk",
    of: "planets",
    says: "Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`.",
    holds: (seen) =>
      seen.host !== null &&
      isFgk(seen, seen.host) &&
      within(radii(seen.physics), [1, 4]) &&
      within(days(seen.physics), [0.5, 128]),
  },
  ...SMALL_SIZES.flatMap(([size, least, most]) =>
    SMALL_PERIODS.map(([period, shortest, longest]) => ({
      id: `small-fgk-${size}-${period}`,
      of: "small-fgk",
      says: `Those of ${least} to ${most} Earth radii on orbits of ${shortest} to ${longest} days.`,
      holds: ({ physics }: Seen) =>
        within(radii(physics), [least, most]) && within(days(physics), [shortest, longest]),
    })),
  ),
  {
    id: "hab-zone",
    of: "planets",
    says: "Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014).",
    holds: (seen) =>
      seen.host !== null &&
      isHab(seen.host) &&
      within(radii(seen.physics), HAB_SIZE) &&
      inZone(seen.physics, seen.host),
  },
  {
    id: "hab-zone-alone",
    of: "hab-zone",
    says: "Those whose star has no other star.",
    holds: hostAlone,
  },
  {
    id: "lenses-cold",
    of: "planets",
    says: "Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5.",
    holds: (seen) =>
      seen.host !== null && isLens(seen, seen.host) && lensedAround(seen, seen.physics, seen.host),
  },
  {
    id: "pairs",
    of: "planets",
    says: "Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet.",
    holds: (seen) => isInner(seen.physics) && pairOf(() => true)(seen),
  },
  ...HILL_BINS.map(([key, words, least, most]) => ({
    id: `pairs-hill-${key}`,
    of: "pairs",
    says: `Those whose orbits lie ${words} mutual Hill radii apart.`,
    holds: pairOf((outer, inner, star) => within(hillApart(outer, inner, star), [least, most])),
  })),
  {
    id: "pairs-like",
    of: "pairs",
    says: "Those whose outer planet is under 1.14 times as wide as the inner one.",
    holds: pairOf((outer, inner) => radii(outer) < LIKE_SIZE * radii(inner)),
  },
  {
    id: "pairs-larger",
    of: "pairs",
    says: "Those whose outer planet is the larger.",
    holds: pairOf((outer, inner) => radii(outer) > radii(inner)),
  },
  {
    id: "inner-many",
    of: "planets",
    says: "Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star.",
    holds: ({ physics, kin }) =>
      isInner(physics) && kin.some((other) => other !== physics && isInner(other)),
  },
  {
    id: "inner-many-round",
    of: "inner-many",
    says: "Those with a stretch under 0.05.",
    holds: ({ physics }) => physics.stretch < ROUND,
  },
  {
    id: "inner-many-stretched",
    of: "inner-many",
    says: "Those with a stretch of 0.1 or more.",
    holds: ({ physics }) => physics.stretch >= STRETCHED,
  },
  {
    id: "rocky",
    of: "planets",
    says: "Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K.",
    holds: (seen) =>
      hostIs((star) => inPrime(star) && within(star.heat, ROCKY_HEAT))(seen) &&
      !wrapped(seen.physics) &&
      seen.physics.gas === 0 &&
      seen.physics.ice < ROCKY_ICE &&
      within(earths(seen.physics), ROCKY_MASS) &&
      radii(seen.physics) < ROCKY_SIZE,
  },
  ...IRON_BINS.map(([key, words, least, most]) => ({
    id: `rocky-${key}`,
    of: "rocky",
    says: `Those whose iron is ${words} of their iron and rock.`,
    holds: ({ physics }: Seen) => within(ironShare(physics), [least, most]),
  })),
  ...STONE_BINS.map(([key, words, least, most]) => ({
    id: `rocky-${key}`,
    of: "rocky",
    says: `Those whose iron share is ${words} inside the sulfur line.`,
    holds: ({ physics, stone }: Seen) => within(ironShare(physics) - stone, [least, most]),
  })),
];

const youngRows: BodyRow[] = YOUNG.flatMap(([key, words, least, most, lightest]) => [
  {
    id: `young-${key}`,
    of: "stars",
    says: `Stars of ${lightest} Suns or more read at ${words}.`,
    holds: ({ physics }: Seen) =>
      within(physics.age / YEAR, [least, most]) && physics.mass / SUN_MASS >= lightest,
  },
  {
    id: `young-${key}-gas`,
    of: `young-${key}`,
    says: "Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K.",
    holds: ({ physics }: Seen) => hotDust(physics),
  },
]);

export const TARGET_ROWS: BodyRow[] = [...starRows, ...planetRows, ...youngRows];

const IRON_STEP = 1e-3;
const IRON_KEY = "iron:";

type Irons = [iron: number, stars: number][];

interface MetalRow {
  id: string;
  says: string;
  measured: string;
  of: (irons: Irons) => number;
}

function starsIn(irons: Irons): number {
  return irons.reduce((sum, [, stars]) => sum + stars, 0);
}

function meanIron(irons: Irons): number {
  return irons.reduce((sum, [iron, stars]) => sum + iron * stars, 0) / starsIn(irons);
}

function medianIron(irons: Irons): number {
  const middle = starsIn(irons) / 2;
  let passed = 0;
  return (
    irons.find(([, stars]) => {
      passed += stars;
      return passed >= middle;
    })?.[0] ?? Number.NaN
  );
}

function spreadIron(irons: Irons): number {
  const mean = meanIron(irons);
  const off = irons.reduce((sum, [iron, stars]) => sum + stars * (iron - mean) ** 2, 0);
  return Math.sqrt(off / starsIn(irons));
}

export const METAL_ROWS: MetalRow[] = [
  { id: "metals-mean", says: "Their mean.", measured: "−0.04 to −0.02", of: meanIron },
  { id: "metals-median", says: "Their median.", measured: "−0.02 to −0.01", of: medianIron },
  {
    id: "metals-spread",
    says: "The root of the mean square of what each is off their mean.",
    measured: "0.19 to 0.21",
    of: spreadIron,
  },
];

export function metalsCount({ iron }: Seen, tally: Tally): void {
  const key = `${IRON_KEY}${Math.round(iron / IRON_STEP)}`;
  tally[key] = (tally[key] ?? 0) + 1;
}

export function metalsSheet(tally: Tally): string[] {
  const irons = Object.entries(tally)
    .filter(([key]) => key.startsWith(IRON_KEY))
    .map(([key, stars]): Irons[number] => [Number(key.slice(IRON_KEY.length)) * IRON_STEP, stars])
    .sort(([left], [right]) => left - right);
  const rows = METAL_ROWS.map(
    ({ id, says, measured, of }) =>
      `| \`${id}\` | ${of(irons).toFixed(3).replace("-", "−")} | ${measured} | ${says} |`,
  );
  return [
    "Metals: [Fe/H] of the bodies in `stars`, the iron of the cloud of their system, each star counted once, to the nearest 0.001. Beside it what Casagrande and others (2011, their table 1) find for the stars near the Sun.",
    "",
    "| Row | Value | Measured | What it is |",
    "| --- | ---: | ---: | --- |",
    ...rows,
    "",
  ];
}
