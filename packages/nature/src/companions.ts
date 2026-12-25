import { type Star, starOf } from "./kindling.ts";
import {
  ASTRONOMICAL_UNIT,
  BROWN_LEAST,
  DAY,
  litReach,
  nestOf,
  SUN_MASS,
  yearOf,
} from "./physics.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";
import { smooth } from "./spans.ts";
import { trim } from "./trims.ts";
import type { Physics } from "./types.ts";

export interface GivenStar {
  mass: number;
  orbit: number;
  stretch?: number;
  slant?: number;
  tilt?: number | null;
  vigor?: number;
  luck?: number;
  freed?: number;
  kin?: GivenStar[];
}

const KIN_SHARE = [
  [0.1, 0.22],
  [0.3, 0.26],
  [1, 0.46],
];
const KIN_RISE = [0.25, 0.8];
const KIN_NEXT = 0.3;
const KIN_RATIO = 0.15;
const KIN_NEAR = 4;
const KIN_WIDE = [
  [0.1, 4.5, 0.5],
  [0.3, 5.3, 1.3],
  [0.5, 5.3, 1.3],
  [1, 45, 2.3],
];
const KIN_POWER = 0.8;
const KIN_SLACK = 0.08;
const KIN_STRETCH = 0.6;
const KIN_ROUND = [10 * DAY, 15 * DAY];
export const KIN_TIED = 20 * DAY;
const KIN_LOOSE = [ASTRONOMICAL_UNIT, 50 * ASTRONOMICAL_UNIT];
const KIN_SLANT = 0.7;
const KIN_TRIPLE = 0.68;
const KIN_RANDOM = [500 * ASTRONOMICAL_UNIT, 1000 * ASTRONOMICAL_UNIT];
export const NEST_ROOM = 1.3;

function tabled(table: number[][], mass: number): number[] {
  const place = Real.log10(mass / SUN_MASS);
  const above = table.findIndex(([suns]) => Real.log10(suns) >= place);
  if (above <= 0) {
    return table.at(above)?.slice(1) ?? [];
  }
  const [low, high] = [table[above - 1], table[above]];
  const share = (place - Real.log10(low[0])) / (Real.log10(high[0]) - Real.log10(low[0]));
  return low.slice(1).map((value, column) => value + (high[column + 1] - value) * share);
}

export function likely(mass: number): number {
  const [share] = tabled(KIN_SHARE, mass);
  const [rise, most] = KIN_RISE;
  return Math.min(most, share + rise * Math.max(0, Real.log10(mass / SUN_MASS)));
}

function spacing(mass: number): { peak: number; spread: number } {
  const logs = KIN_WIDE.map(([suns, orbit, spread]) => [suns, Real.log10(orbit), spread]);
  const [peak, spread] = tabled(logs, mass);
  const above = KIN_POWER * Math.max(0, Real.log10(mass / SUN_MASS));
  return { peak: Real.log10(ASTRONOMICAL_UNIT) + peak + above, spread: (2 / 3) * spread };
}

function leaning(orbit: number, draw: number, triple: boolean): number {
  const [near, open] = KIN_LOOSE.map(Real.log10);
  const loose = smooth(near, open, Real.log10(orbit));
  if (triple) {
    return KIN_TRIPLE * draw * loose;
  }
  const [from, to] = KIN_RANDOM.map(Real.log10);
  const random = smooth(from, to, Real.log10(orbit));
  if (random === 0) {
    return KIN_SLANT * draw * loose;
  }
  const most = KIN_SLANT + (Math.PI - KIN_SLANT) * random;
  return Real.acos(1 - (1 - Real.cos(most)) * draw);
}

export function wideOf(physics: Pick<Physics, "orbit" | "stretch">): number {
  return litReach(physics.orbit, physics.stretch);
}

function join(star: Star, companion: Star, orbit: number, stretch: number): void {
  const { physics, weight, glow } = companion;
  const year = yearOf(orbit, star.weight + weight);
  const spin = year <= KIN_TIED ? { day: year, lock: 1 } : { day: physics.day };
  companion.physics = { ...physics, orbit, stretch, year, ...spin };
  star.kin.push(companion);
  star.weight += weight;
  star.glow += glow;
}

export function toldOf({ physics, vigor, luck, freed, slant, tilt, kin }: Star): GivenStar {
  const { mass, orbit, stretch } = physics;
  const own = { mass, orbit, stretch, slant, tilt, vigor, luck, kin: kin.map(toldOf) };
  return freed === undefined ? own : { ...own, freed };
}

export function luckOf(
  { vigor, luck, freed }: Partial<Pick<GivenStar, "vigor" | "luck" | "freed">>,
  drawn: Pick<Star, "vigor" | "luck">,
): Pick<Star, "vigor" | "luck" | "freed"> {
  const own = { vigor: vigor ?? drawn.vigor, luck: luck ?? drawn.luck };
  return freed === undefined ? own : { ...own, freed };
}

export function joinGiven(star: Star, given: GivenStar[], random: Random): void {
  for (const told of given) {
    const { mass, orbit, stretch = 0, slant = 0, tilt = null, kin = [] } = told;
    const drawn = starOf(mass, star.physics.age, random);
    if (trim(mass) > star.physics.mass) {
      throw new Error("a told companion is heavier than its star: tell the heavier one first");
    }
    const companion = { ...drawn, slant, tilt, ...luckOf(told, drawn) };
    joinGiven(companion, kin, random);
    join(star, companion, orbit, stretch);
  }
}

export function accompany(
  star: Star,
  most: number,
  odds: number,
  dice: Random,
  kin: Random,
  nested: boolean,
): void {
  let chance = odds;
  let within = 0;
  let cast = dice;
  for (;;) {
    const paired = cast.next() < chance;
    const bell = cast.next();
    const ratio = KIN_RATIO + (1 - KIN_RATIO) * cast.next();
    const drawnOut = cast.next();
    const spread = cast.next();
    const leaned = cast.next();
    cast = kin;
    const mass = ratio * star.physics.mass;
    if (!paired || mass < 1.05 * BROWN_LEAST) {
      return;
    }
    const companion = starOf(mass, star.physics.age, kin);
    const other = companion.physics;
    const touching = KIN_NEAR * (star.physics.radius + other.radius);
    const { peak, spread: width } = spacing(star.physics.mass);
    const stretched = (orbit: number) => {
      const turn = yearOf(orbit, star.weight + mass);
      const round = smooth(Real.log10(KIN_ROUND[0]), Real.log10(KIN_ROUND[1]), Real.log10(turn));
      return KIN_STRETCH * drawnOut * round;
    };
    const least = (stretch: number) =>
      Math.max(
        touching,
        (NEST_ROOM * nestOf(mass / star.weight, stretch) * within) / (1 - stretch),
      );
    const floor = Real.log10(least(0));
    const ceiling = Real.log10(most);
    if (floor + KIN_SLACK > ceiling) {
      return;
    }
    const gauss = Math.sqrt(-2 * Real.log(Math.max(bell, 1e-12))) * Real.cos(2 * Math.PI * spread);
    const aimed = peak + width * gauss;
    const drawn = Real.pow(
      10,
      aimed < floor || aimed > ceiling ? floor + (ceiling - floor) * spread : aimed,
    );
    const orbit = Math.max(drawn, least(stretched(drawn)));
    if (orbit > most) {
      return;
    }
    const stretch = stretched(orbit);
    companion.tilt = orbit > KIN_LOOSE[0] ? leaning(orbit, kin.next(), false) : null;
    const room = (orbit * (1 - stretch)) / (NEST_ROOM * nestOf(star.weight / mass, stretch));
    companion.physics = { ...other, orbit, stretch };
    const lesser = (KIN_NEXT * likely(mass) * odds) / likely(star.physics.mass);
    accompany(companion, room, lesser, kin, kin, true);
    const near = orbit * (1 - stretch);
    while (
      companion.kin.length > 0 &&
      near < NEST_ROOM * nestOf(companion.weight / star.weight, stretch) * within
    ) {
      const gone = companion.kin.pop();
      companion.weight -= gone?.weight ?? 0;
      companion.glow -= gone?.glow ?? 0;
    }
    companion.slant = leaning(orbit, leaned, within > 0 || nested);
    join(star, companion, orbit, stretch);
    within = orbit * (1 + stretch);
    chance *= KIN_NEXT;
  }
}
