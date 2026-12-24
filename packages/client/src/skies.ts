import {
  ASTRONOMICAL_UNIT,
  type Body,
  balanceHeat,
  classOf,
  columnOf,
  dot,
  floodedOf,
  GASES,
  type Physics,
  planeOf,
  poleOf,
  type Sketch,
  SUN_RADIUS,
} from "@barycenter/nature";
import { sunny } from "./roster.ts";

const DIGIT = 1e-4;
const SENT_DOUBT = 0.02;
const SEA_LEAST = 0.01;
const SEA_DENSE = 1000;
const WATER = GASES.indexOf("water");
const PARTS_MOST = 8;
const RATIO_NEAR = [0.02, 0.01];
const STILL = 1e-6;

export const spreadOf = (radius: number, distance: number): number =>
  distance > radius ? 2 * Math.asin(radius / distance) : Math.PI;

export const SUN_WIDTH = spreadOf(SUN_RADIUS, ASTRONOMICAL_UNIT);

export function sentBackOf(physics: Physics, inner: number, fluid: boolean): number | null {
  const { light, radiant, heat, glow, radius, pulls } = physics;
  const steamed = classOf(physics) === "steam world" || pulls?.at(-1)?.steamed !== undefined;
  const shown = radiant ?? (fluid ? heat : null);
  if (shown === null || steamed || light <= 0) {
    return null;
  }
  const sent = (shown / balanceHeat(4 * Math.PI * light, 1, 0)) ** 4;
  const own = radiant === undefined ? glow / (4 * Math.PI * radius ** 2) : inner;
  const back = 1 - sent + (4 * own) / light;
  return 4 * DIGIT * sent < SENT_DOUBT && back > 0 && back < 1 ? back : null;
}

export function seaDepthOf(physics: Physics): number | null {
  const { ice, gases, air, mass, radius, vent } = physics;
  const flooded = floodedOf(physics);
  const vapor = ((gases[WATER] ?? 0) * air) / columnOf(mass, radius);
  const loose = ice - vapor - (vent?.held ?? 0) / mass;
  return flooded > 0 && loose > SEA_LEAST * ice
    ? (loose * mass) / (SEA_DENSE * 4 * Math.PI * radius ** 2 * flooded)
    : null;
}

export interface Noon {
  every: number;
  west: boolean;
}

export function noonOf(system: Sketch, body: Body): Noon | null {
  let circling = body;
  while (circling.parent !== null && !sunny(system.bodies[circling.parent])) {
    circling = system.bodies[circling.parent];
  }
  if (circling.parent === null) {
    return null;
  }
  const along = dot(poleOf(body), planeOf(circling)) >= 0 ? 1 : -1;
  const turns = 1 / body.physics.day - along / circling.physics.year;
  return Math.abs(turns) * circling.physics.year < STILL
    ? null
    : { every: 1 / Math.abs(turns), west: turns * along < 0 };
}

export interface Beat {
  more: number;
  less: number;
  off: number;
}

export function beatOf(ratio: number): Beat | null {
  const beats: Beat[] = [];
  for (const [at, near] of RATIO_NEAR.entries()) {
    for (let less = 1; less + at < PARTS_MOST; less += at + 1) {
      const more = less + at + 1;
      const off = (ratio * less) / more - 1;
      if (Math.abs(off) <= near) {
        beats.push({ more, less, off });
      }
    }
  }
  return beats.sort((left, right) => Math.abs(left.off) - Math.abs(right.off))[0] ?? null;
}

export function besideOf(system: Sketch, body: Body): { inner: Body | null; outer: Body | null } {
  const kin = system.bodies
    .filter(
      (other) =>
        other.parent === body.parent &&
        !sunny(other) &&
        (other === body || (other.shared === null && body.shared?.with !== other.id)),
    )
    .sort((left, right) => left.physics.year - right.physics.year);
  const at = kin.indexOf(body);
  return { inner: kin[at - 1] ?? null, outer: kin[at + 1] ?? null };
}
