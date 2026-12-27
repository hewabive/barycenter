import { encountersOf, type Grown, massOf } from "../src/encounters.ts";
import type { GivenPlanet } from "../src/given.ts";
import { levelsBy } from "../src/growth.ts";
import { historiesOf } from "../src/history.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, SUN_MASS, SUN_RADIUS, YEAR } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";

const RING = [0.5, 1.5];
const APART = 10;
const EMBRYO = 0.16 * EARTH_MASS;
const BEGUN = 1e7 * YEAR;
const AGE = 2e8 * YEAR;

export function protoplanetsOf(run: number): Grown["bodies"] {
  const random = createRandom(run);
  const bodies: Grown["bodies"] = [];
  const massAt = (units: number) => EMBRYO * units ** 0.75;
  const wideAt = (units: number) => APART * Math.cbrt((2 * massAt(units)) / (3 * SUN_MASS)) * units;
  let units = RING[0] + random.next() * wideAt(RING[0]);
  while (units < RING[1]) {
    const mass = massAt(units);
    const orbit = units * ASTRONOMICAL_UNIT;
    bodies.push({ solids: mass, gas: 0, gathered: [mass], seeds: 1, orbit });
    units += wideAt(units);
  }
  return bodies;
}

export function oligarchsOf(run: number): GivenPlanet[] {
  const grown = { bodies: protoplanetsOf(run), end: BEGUN };
  const { bodies, encounters } = encountersOf(grown, {
    star: SUN_MASS,
    age: AGE,
    luck: run,
    surfaceAt: () => SUN_RADIUS,
  });
  const histories = historiesOf(grown, encounters);
  return bodies.flatMap((planet) => {
    const history = histories.get(planet.id);
    if (history === undefined) {
      return [];
    }
    const met = history.marks.filter(({ blow }) => blow !== undefined);
    const { since, solids, gas } = history;
    const levels = levelsBy([{ time: since, solids, gas }, ...met], planet);
    return {
      orbit: planet.orbit,
      mass: massOf(planet),
      stretch: planet.stretch,
      made: { gas: 0, water: 0, blows: met.flatMap(({ blow }) => blow ?? []) },
      levels,
      done: levels[levels.length - 1].time,
      moves: history,
    };
  });
}
