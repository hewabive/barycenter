import { EARTH_MASS, GIGAYEAR } from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { type Misses, missesOf } from "../src/solve.ts";
import type { Physics } from "../src/types.ts";
import { spread } from "./spread.ts";

export const OCEAN = 1.4e21;
export const MARS_EARTHS = 0.107;
export const COLD_OCEANS = 0.32;
export const PASCAL_OCEANS = 0.28;
export const LEAVING_WATERS = [0.99, 1, 1.01];
export const NEAR_WATERS = [0.99, 0.995, 1, 1.005, 1.01];
const PARTS = 3;

interface ColdWorld {
  said: string;
  made: Physics;
  misses: Misses;
}

const laid = new Map<string, ColdWorld>();

const SHARED = [
  { detail: 4, share: 0.985, oceans: COLD_OCEANS },
  ...[4, 2, 1].flatMap((detail) => [
    ...NEAR_WATERS.map((share) => ({ detail, share, oceans: COLD_OCEANS })),
    ...LEAVING_WATERS.map((share) => ({ detail, share, oceans: PASCAL_OCEANS })),
  ]),
];

function laidAt(detail: number, light: number, share: number, oceans: number): ColdWorld {
  const said = `${detail} ${light} ${share} ${oceans}`;
  const kept = laid.get(said);
  if (kept !== undefined) {
    return kept;
  }
  const world = {
    said,
    ...missesOf(() =>
      probeOf({
        light,
        earths: MARS_EARTHS,
        suns: 1,
        age: 4.567 * GIGAYEAR,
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
  light = 0.431,
  share = 1,
  oceans = COLD_OCEANS,
): Physics {
  return laidAt(detail, light, share, oceans).made;
}

export function coldMisses(): [string, Misses][] {
  return [...laid.values()].map(({ said, misses }) => [said, misses]);
}

export function sharedColdWorlds(places: number[]): ColdWorld[] {
  return places.map((at) => {
    const { detail, share, oceans } = SHARED[at];
    return laidAt(detail, 0.431, share, oceans);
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
