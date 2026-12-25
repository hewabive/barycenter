import { EARTH_MASS, GIGAYEAR, lifeOf, SUN_MASS } from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { type Misses, missesOf } from "../src/solve.ts";
import type { Physics } from "../src/types.ts";
import { spread } from "./spread.ts";

export const OCEAN = 1.4e21;
export const MARS_EARTHS = 0.107;
export const COLD_OCEANS = 0.32;
export const PASCAL_OCEANS = 0.28;
export const COLD_LIGHT = 0.431;
export const LATE_AGE = 5 * GIGAYEAR;
export const LEAVING_WATERS = [0.99, 1, 1.01];
export const STOPPED_WATERS = [0.985, ...LEAVING_WATERS];
export const NEAR_WATERS = [0.99, 0.995, 1, 1.005, 1.01];
const COLD_AGE = 4.567 * GIGAYEAR;
const PARTS = 3;

interface ColdWorld {
  said: string;
  made: Physics;
  misses: Misses;
}

const laid = new Map<string, ColdWorld>();

const SHARED = [4, 2, 1].flatMap((detail) => [
  ...[STOPPED_WATERS[0], ...NEAR_WATERS].map((share) => ({
    detail,
    share,
    oceans: COLD_OCEANS,
    age: COLD_AGE,
  })),
  ...LEAVING_WATERS.map((share) => ({ detail, share, oceans: PASCAL_OCEANS, age: COLD_AGE })),
  ...NEAR_WATERS.map((share) => ({ detail, share, oceans: COLD_OCEANS, age: LATE_AGE })),
]);

function laidAt(
  detail: number,
  light: number,
  share: number,
  oceans: number,
  age: number,
): ColdWorld {
  const said = `${detail} ${light} ${share} ${oceans} ${age}`;
  const kept = laid.get(said);
  if (kept !== undefined) {
    return kept;
  }
  const world = {
    said,
    ...missesOf(() =>
      probeOf({
        light: (light * lifeOf(SUN_MASS, age).glow) / lifeOf(SUN_MASS, COLD_AGE).glow,
        earths: MARS_EARTHS,
        suns: 1,
        age,
        vigor: 0.7,
        detail,
        water: (share * oceans * OCEAN) / (MARS_EARTHS * EARTH_MASS),
      }),
    ),
  };
  laid.set(said, world);
  return world;
}

export function coldWorldAt(
  detail: number,
  light = COLD_LIGHT,
  share = 1,
  oceans = COLD_OCEANS,
  age = COLD_AGE,
): Physics {
  return laidAt(detail, light, share, oceans, age).made;
}

export function coldMisses(): [string, Misses][] {
  return [...laid.values()].map(({ said, misses }) => [said, misses]);
}

export function sharedColdWorlds(places: number[]): ColdWorld[] {
  return places.map((at) => {
    const { detail, share, oceans, age } = SHARED[at];
    return laidAt(detail, COLD_LIGHT, share, oceans, age);
  });
}

export async function coldWorldsLaid(): Promise<void> {
  const places = SHARED.map((_, at) => at);
  const worlds = await spread<ColdWorld[]>(
    new URL(import.meta.url),
    "sharedColdWorlds",
    places,
    PARTS,
  );
  for (const world of worlds.flat()) {
    laid.set(world.said, world);
  }
}
