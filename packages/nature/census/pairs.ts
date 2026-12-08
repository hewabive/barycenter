import {
  ASTRONOMICAL_UNIT,
  type Body,
  BROWN_LEAST,
  DAY,
  EARTH_MASS,
  type Sketch,
  STAR_LEAST,
  SUN_MASS,
  starborn,
} from "../src/index.ts";
import { withinOf } from "../src/stars.ts";
import type { Tally } from "./rows.ts";

const MASSES = [0.1, 0.18, 0.32, 0.56, 0.8, 1, 1.25, 1.6, 2];
const APARTS = [0, 1, 3.2, 10, 32, 100, 320];
const HOST_DAYS = 300;
const HOST_EARTHS = 1;
const MEASURED = [
  "0, their model",
  "under 0.07",
  "0.14 (0.06 to 0.25)",
  "0.29 (0.19 to 0.48)",
  "0.62 (0.39 to 0.85)",
  "0.87 (0.65 to 1.09)",
];

const binOf = (bounds: number[], value: number) =>
  bounds.findIndex((low, at) => at < bounds.length - 1 && value >= low && value < bounds[at + 1]);

const singleKey = (mass: number) => `sbin-single-${mass}`;
const singleHostKey = (mass: number) => `sbin-single-${mass}-hosts`;
const primaryKey = (apart: number, mass: number) => `sbin-primary-${apart}-${mass}`;
const primaryHostKey = (apart: number) => `sbin-primary-${apart}-hosts`;

export function pairsEmpty(): Tally {
  const keys = [
    ...MASSES.slice(1).flatMap((_, mass) => [singleKey(mass), singleHostKey(mass)]),
    ...APARTS.slice(1).flatMap((_, apart) => [
      primaryHostKey(apart),
      ...MASSES.slice(1).map((_, mass) => primaryKey(apart, mass)),
    ]),
  ];
  return Object.fromEntries(keys.map((key) => [key, 0]));
}

function hosts(system: Sketch, star: Body, kin: Body[]): boolean {
  const reach = kin[0]?.physics.orbit ?? Number.POSITIVE_INFINITY;
  return system.bodies.some(
    ({ parent, physics }) =>
      parent === star.id &&
      !starborn(physics) &&
      physics.mass < BROWN_LEAST &&
      physics.orbit < reach &&
      physics.mass >= HOST_EARTHS * EARTH_MASS &&
      physics.year < HOST_DAYS * DAY,
  );
}

export function pairsCount(system: Sketch, tally: Tally): void {
  const stars = system.bodies.filter(({ physics }) => starborn(physics));
  const stellar = stars.filter(({ physics }) => physics.mass >= STAR_LEAST).length;
  for (const star of stars) {
    const suns = star.physics.mass / SUN_MASS;
    const mass = binOf(MASSES, suns);
    if (mass < 0 || withinOf(star.physics)?.stage !== "prime") {
      continue;
    }
    const kin = stars
      .filter(({ parent }) => parent === star.id)
      .sort((left, right) => left.physics.orbit - right.physics.orbit);
    const above = star.parent === null ? null : system.bodies[star.parent];
    const mates = [
      ...kin.map(({ physics }) => ({ mass: physics.mass, orbit: physics.orbit })),
      ...(above === null ? [] : [{ mass: above.physics.mass, orbit: star.physics.orbit }]),
    ]
      .filter((mate) => mate.mass >= STAR_LEAST)
      .sort((left, right) => left.orbit - right.orbit);
    const near = mates[0] ?? null;
    const held = hosts(system, star, kin) ? 1 : 0;
    if (near === null) {
      if (stellar === 1) {
        tally[singleKey(mass)] += 1;
        tally[singleHostKey(mass)] += held;
      }
      continue;
    }
    const apart = binOf(APARTS, near.orbit / ASTRONOMICAL_UNIT);
    if (star.physics.mass >= near.mass && apart >= 0) {
      tally[primaryKey(apart, mass)] += 1;
      tally[primaryHostKey(apart)] += held;
    }
  }
}

const fixed = (value: number) => (Number.isFinite(value) ? value.toFixed(2) : "none");

export function pairsSheet(tally: Tally): string[] {
  const rates = MASSES.slice(1).map(
    (_, mass) => tally[singleHostKey(mass)] / Math.max(1, tally[singleKey(mass)]),
  );
  const singles = MASSES.slice(1).map(
    (_, mass) =>
      `| ${MASSES[mass]} to ${MASSES[mass + 1]} | ${tally[singleKey(mass)]} | ${tally[singleHostKey(mass)]} | ${fixed(rates[mass])} |`,
  );
  const pairs = APARTS.slice(1).map((_, apart) => {
    const counts = MASSES.slice(1).map((__, mass) => tally[primaryKey(apart, mass)]);
    const primaries = counts.reduce((sum, count) => sum + count, 0);
    const expected = counts.reduce((sum, count, mass) => sum + count * rates[mass], 0);
    const held = tally[primaryHostKey(apart)];
    const error = Math.sqrt(Math.max(held, 1)) / expected;
    return `| ${APARTS[apart]} to ${APARTS[apart + 1]} | ${primaries} | ${held} | ${fixed(expected)} | ${fixed(held / expected)} ± ${fixed(error)} | ${MEASURED[apart]} |`;
  });
  return [
    "S_bin: a star of 0.1 to 2 Suns in its prime hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days. A star alone is one with no other star of at least 0.075 Suns in its system; a primary is one at least as heavy as its nearest companion of at least 0.075 Suns, by half-axis.",
    "",
    "| Mass of a star alone (Suns) | Stars alone | Hosts | Rate |",
    "| --- | ---: | ---: | ---: |",
    ...singles,
    "",
    "S_bin of primaries is their hosts over the hosts their stars would have alone, at the rate of a star alone of their mass, with the Poisson error of their hosts; beside it the measured S_bin Moe and Kratter (2021) give.",
    "",
    "| Half-axis of the companion (AU) | Primaries | Hosts | Hosts if alone | S_bin | Measured |",
    "| --- | ---: | ---: | ---: | ---: | --- |",
    ...pairs,
    "",
  ];
}
