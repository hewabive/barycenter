import { EARTH_MELT, EARTH_SEA, YEAR } from "./physics.ts";

export const SEAFLOOR = 4e7;
export const SOAKED_DENSE = 3000;
export const CRUST_DENSE = 2900;
const HYDRATED_DEPTH = [3e3, 6e3];
const SERPENTINE_PRESS = 5.3e9;
const SERPENTINE = 1.2e12 / YEAR / (EARTH_MELT * EARTH_SEA);
const BARED_HYDROGEN = 630;

const lastingTo = (floor: number, pull: number): number =>
  Math.max(0, SERPENTINE_PRESS - floor) / (SOAKED_DENSE * pull);

export function soakedTo(floor: number): number {
  const [now, most] = HYDRATED_DEPTH;
  return Math.min(most, (now * floor) / SEAFLOOR);
}

export function serpentinizedOf(melt: number, opened: number, floor: number, pull: number): number {
  const lasting = lastingTo(floor, pull);
  const crust = opened > 0 ? melt / (opened * CRUST_DENSE) : Number.POSITIVE_INFINITY;
  const bared = Math.max(0, Math.min(soakedTo(floor), lasting) - crust);
  const whole = Math.min(1, lasting / HYDRATED_DEPTH[1]);
  return SERPENTINE * melt * whole + (bared > 0 ? BARED_HYDROGEN * opened * bared : 0);
}
