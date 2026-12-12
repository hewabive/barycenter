import {
  ASTRONOMICAL_UNIT,
  type Body,
  BROWN_LEAST,
  DAY,
  EARTH_MASS,
  type Physics,
  type Sketch,
  STAR_LEAST,
  SUN_MASS,
  starborn,
} from "../src/index.ts";
import { withinOf } from "../src/stars.ts";
import type { Sighted, Tally } from "./rows.ts";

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

const SEEN_FROM = 4;

const binOf = (bounds: number[], value: number) =>
  bounds.findIndex((low, at) => at < bounds.length - 1 && value >= low && value < bounds[at + 1]);

const starsKey = (mass: number) => `sbin-stars-${mass}`;
const hostsKey = (mass: number) => `sbin-hosts-${mass}`;
const matedKey = (apart: number, mass: number) => `sbin-mated-${apart}-${mass}`;
const heldKey = (apart: number) => `sbin-held-${apart}`;

export function pairsEmpty(): Tally {
  const keys = [
    ...MASSES.slice(1).flatMap((_, mass) => [starsKey(mass), hostsKey(mass)]),
    ...APARTS.slice(1).flatMap((_, apart) => [
      heldKey(apart),
      ...MASSES.slice(1).map((_, mass) => matedKey(apart, mass)),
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

function apartsOf(mates: { physics: Physics; orbit: number; apart: number }[]): Set<number> {
  const aparts = new Set<number>();
  for (const { physics, orbit, apart } of mates) {
    const near = binOf(APARTS, orbit / ASTRONOMICAL_UNIT);
    const seen = binOf(APARTS, apart / ASTRONOMICAL_UNIT);
    if (near >= 0 && near < SEEN_FROM) {
      aparts.add(near);
    }
    if (seen >= SEEN_FROM && withinOf(physics)?.stage === "prime") {
      aparts.add(seen);
    }
  }
  return aparts;
}

export function pairsCount(system: Sketch, tally: Tally, { sky }: Sighted): void {
  const stars = system.bodies.filter(({ physics }) => starborn(physics));
  const stellar = stars.filter(({ physics }) => physics.mass >= STAR_LEAST).length;
  const apartOf = (physics: Physics) => sky.get(physics)?.apart ?? physics.orbit;
  for (const star of stars) {
    const mass = binOf(MASSES, star.physics.mass / SUN_MASS);
    if (mass < 0 || withinOf(star.physics)?.stage !== "prime") {
      continue;
    }
    const kin = stars
      .filter(({ parent }) => parent === star.id)
      .sort((left, right) => left.physics.orbit - right.physics.orbit);
    const above = star.parent === null ? null : system.bodies[star.parent];
    const mates = [
      ...kin.map(({ physics }) => ({ physics, orbit: physics.orbit, apart: apartOf(physics) })),
      ...(above === null
        ? []
        : [
            {
              physics: above.physics,
              orbit: star.physics.orbit,
              apart: apartOf(star.physics),
            },
          ]),
    ].filter(({ physics }) => physics.mass >= STAR_LEAST);
    const primary = mates.every(({ physics }) => star.physics.mass >= physics.mass);
    if (!primary || (mates.length === 0 && stellar > 1)) {
      continue;
    }
    const held = hosts(system, star, kin) ? 1 : 0;
    tally[starsKey(mass)] += 1;
    tally[hostsKey(mass)] += held;
    for (const apart of apartsOf(mates)) {
      tally[matedKey(apart, mass)] += 1;
      tally[heldKey(apart)] += held;
    }
  }
}

const fixed = (value: number) => (Number.isFinite(value) ? value.toFixed(2) : "none");

export function pairsSheet(tally: Tally): string[] {
  const masses = MASSES.slice(1).map(
    (_, mass) =>
      `| ${MASSES[mass]} to ${MASSES[mass + 1]} | ${tally[starsKey(mass)]} | ${tally[hostsKey(mass)]} |`,
  );
  const pairs = APARTS.slice(1).map((_, apart) => {
    const mated = MASSES.slice(1).map((__, mass) => tally[matedKey(apart, mass)]);
    const expected = mated.reduce(
      (sum, count, mass) =>
        sum + (tally[hostsKey(mass)] * count) / Math.max(1, tally[starsKey(mass)]),
      0,
    );
    const held = tally[heldKey(apart)];
    const error = Math.sqrt(Math.max(held, 1)) / expected;
    const by = apart < SEEN_FROM ? "half-axis" : "sky";
    return `| ${APARTS[apart]} to ${APARTS[apart + 1]} | ${by} | ${mated.reduce((sum, count) => sum + count, 0)} | ${held} | ${fixed(expected)} | ${fixed(held / expected)} ± ${fixed(error)} | ${MEASURED[apart]} |`;
  });
  return [
    "S_bin: stars of 0.1 to 2 Suns in their prime, alone in their system or at least as heavy as each star of at least 0.075 Suns they circle or that circles them. A star hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days.",
    "",
    "| Mass (Suns) | Stars | Hosts |",
    "| --- | ---: | ---: |",
    ...masses,
    "",
    "S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.",
    "",
    "| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |",
    "| --- | --- | ---: | ---: | ---: | ---: | --- |",
    ...pairs,
    "",
  ];
}
