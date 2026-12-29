import { audits } from "../src/books.ts";
import type { Hoard } from "../src/carbon.ts";
import { EARTH_MASS, GIGAYEAR, lifeOf, SUN_MASS } from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { MISSES, type Misses, missesBoth, missesOf } from "../src/solve.ts";
import type { Physics } from "../src/types.ts";
import { spread } from "./spread.ts";

export const OCEAN = 1.4e21;
export const MARS_EARTHS = 0.107;
export const COLD_OCEANS = 0.352;
export const COLD_LIGHT = 0.436;
export const KEPT_LIGHT = 0.423;
export const KEPT_WATERS = [0.957, 0.9935, 1, 1.01, 1.0185];
export const PASCAL_NITROGEN = [42, 44];
export const LATE_AGE = 5 * GIGAYEAR;
export const LEAVING_WATERS = [0.99, 1, 1.01];
export const STOPPED_WATERS = [0.985, ...LEAVING_WATERS];
export const NEAR_WATERS = [0.99, 0.995, 1, 1.005, 1.01];
const COLD_AGE = 4.567 * GIGAYEAR;
const PARTS = 3;

export interface Booked {
  time: number;
  surface: number;
  under: number;
  apart: number;
}

interface ColdWorld {
  said: string;
  made: Physics;
  misses: Misses;
  books: Booked[];
}

const wholeOf = (hoard: Hoard) =>
  hoard.mantle +
  hoard.crust +
  hoard.store +
  hoard.surface +
  hoard.fled +
  hoard.organic +
  hoard.methane;

function bookedOf<T>(make: () => T): { made: T; books: Booked[] } {
  const kept = new Map<number, Booked>();
  const audit = (hoard: Hoard) => {
    const { time, surface, under, gathered } = hoard;
    kept.set(time, { time, surface, under, apart: Math.abs(wholeOf(hoard) - gathered) / gathered });
  };
  audits.push(audit);
  try {
    return { made: make(), books: [...kept.values()] };
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
}

const laid = new Map<string, ColdWorld>();

const SHARED = [4, 2, 1].flatMap((detail) => [
  ...[STOPPED_WATERS[0], ...NEAR_WATERS].map((share) => ({
    detail,
    light: COLD_LIGHT,
    share,
    age: COLD_AGE,
    nitrogen: 1,
  })),
  ...KEPT_WATERS.map((share) => ({
    detail,
    light: KEPT_LIGHT,
    share,
    age: COLD_AGE,
    nitrogen: 1,
  })),
  ...PASCAL_NITROGEN.map((nitrogen) => ({
    detail,
    light: COLD_LIGHT,
    share: 1,
    age: COLD_AGE,
    nitrogen,
  })),
  ...NEAR_WATERS.map((share) => ({
    detail,
    light: COLD_LIGHT,
    share,
    age: LATE_AGE,
    nitrogen: 1,
  })),
]);

function laidAt(
  detail: number,
  light: number,
  share: number,
  age: number,
  nitrogen: number,
): ColdWorld {
  const said = `${detail} ${light} ${share} ${age} ${nitrogen}`;
  const kept = laid.get(said);
  if (kept !== undefined) {
    return kept;
  }
  const { made: booked, misses } = missesOf(() =>
    bookedOf(() =>
      probeOf({
        light: (light * lifeOf(SUN_MASS, age).glow) / lifeOf(SUN_MASS, COLD_AGE).glow,
        earths: MARS_EARTHS,
        suns: 1,
        age,
        vigor: 0.7,
        detail,
        nitrogen,
        water: (share * COLD_OCEANS * OCEAN) / (MARS_EARTHS * EARTH_MASS),
      }),
    ),
  );
  const { made, books } = booked;
  const world = { said, made, misses: missesBoth(misses, made[MISSES] ?? misses), books };
  laid.set(said, world);
  return world;
}

export function coldWorldAt(
  detail: number,
  light = COLD_LIGHT,
  share = 1,
  age = COLD_AGE,
  nitrogen = 1,
): Physics {
  return laidAt(detail, light, share, age, nitrogen).made;
}

export function coldBooksAt(
  detail: number,
  light = COLD_LIGHT,
  share = 1,
  age = COLD_AGE,
  nitrogen = 1,
): Booked[] {
  return laidAt(detail, light, share, age, nitrogen).books;
}

export function coldMisses(): [string, Misses][] {
  return [...laid.values()].map(({ said, misses }) => [said, misses]);
}

export function sharedColdWorlds(places: number[]): ColdWorld[] {
  return places.map((at) => {
    const { detail, light, share, age, nitrogen } = SHARED[at];
    return laidAt(detail, light, share, age, nitrogen);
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
