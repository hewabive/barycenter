import type { Opaque } from "./opacity.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_GLOW,
} from "./physics.ts";
import * as Real from "./real.ts";
import { missedAt } from "./solve.ts";

export interface Shone {
  glow: number;
  grazing: number;
}

export interface Warmth {
  flat: number;
  flared: number;
  freed: number;
}

export interface Veil {
  depth: number;
  rise: number;
}

export interface Face {
  height: number;
  flare: number;
}

export const SHONE = { flat: 2 / (3 * Math.PI), down: 1 / 2, flare: 9 / 7 - 1, cloud: 10 };
const CLOUD = SHONE.cloud * SHONE.cloud * SHONE.cloud * SHONE.cloud;
const DEPTHS = { thick: (1 / 2) * (3 / 8), thin: 2 * 2 * 2.4 };
const WARMED = { rounds: 60, moved: 1e-4, close: 1e-6, steep: 0.5 };
export const VEIL = { opacity: 130, share: 1e-3, ring: 0.4, bend: 8 / 7 };
const FACED = { rounds: 100, close: 1e-9, most: 12, first: 3 };
export const HOT = { stirring: 3e-2, heat: 900, wide: 12.5 };
const WALL = {
  glow: 1.92 * SUN_GLOW,
  power: 0.6,
  beyond: 201.28,
  heats: [
    [0.05, 1556],
    [0.069, 1506],
    [0.0719, 1470],
    [0.075, 1356],
    [0.0783, 1221],
    [0.0817, 1074],
    [0.0853, 1034],
    [0.0929, 995],
    [0.097, 972],
    [0.1012, 936],
    [0.1056, 905],
    [0.1102, 896],
    [0.1201, 884],
    [0.1253, 859],
    [0.1308, 839],
    [0.1365, 819],
    [0.1424, 777],
    [0.1487, 717],
    [0.1551, 649],
    [0.1619, 584],
    [0.169, 531],
    [0.1764, 502],
    [0.2, 465],
    [0.3, 367.5],
  ],
};
const WALLED = WALL.heats.map(([orbit, heat]) => ({
  at: Real.log(orbit * ASTRONOMICAL_UNIT),
  heat: Real.log(heat),
}));

export const gasSoundOf = (heat: number) => (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);

export function stirredBy(stirring: number, heat: number): number {
  const more = HOT.stirring - stirring;
  return more > 0 ? stirring + more / (1 + Real.exp((HOT.heat - heat) / HOT.wide)) : stirring;
}

export function wallOf(glow: number): (logOrbit: number) => number {
  const shift = WALL.power * Real.log(WALL.glow / glow);
  const [first, last] = [WALLED[0], WALLED[WALLED.length - 1]];
  return (logOrbit) => {
    const at = logOrbit + shift;
    if (at >= last.at) {
      return 0;
    }
    const next = WALLED.findIndex((one) => one.at > at);
    const [low, high] = [WALLED[Math.max(0, next - 1)], WALLED[next]];
    const heat =
      at <= first.at
        ? first.heat - (at - first.at) / 2
        : low.heat + ((high.heat - low.heat) * (at - low.at)) / (high.at - low.at);
    const beyond = Real.log(WALL.beyond) - (at - Real.log(ASTRONOMICAL_UNIT)) / 2;
    return Math.max(0, Real.exp(4 * heat) - Real.exp(4 * beyond));
  };
}

export function faceOf(
  { depth, rise }: Veil,
  ring: number,
  slim: number,
  guess = FACED.first,
): Face {
  const above = depth / Math.sqrt(2 * Math.PI);
  let low = 0;
  let high = FACED.most;
  let height = guess;
  let flare = 0;
  let last = Number.POSITIVE_INFINITY;
  for (let round = 0; round < FACED.rounds; round++) {
    const root = Math.sqrt(height * height + 8);
    const [wide, widening] = [3 * height + root, 3 + height / root];
    const steep = (height * wide) / 4;
    flare = Math.max(0, (steep * SHONE.flare + VEIL.bend * rise) / (steep + VEIL.bend));
    const caught = ring + flare * height * slim;
    const left = ((4 * above) / wide) * Real.exp(-(height * height) / 2);
    const miss = left > 0 ? Real.log(left / caught) : Number.NEGATIVE_INFINITY;
    if (miss > 0) {
      low = height;
    } else {
      high = height;
    }
    if (Math.abs(miss) < FACED.close || high - low < FACED.close) {
      return { height, flare };
    }
    const steepening = (wide + height * widening) / 4;
    const bending = flare > 0 ? (steepening * (SHONE.flare - flare)) / (steep + VEIL.bend) : 0;
    const falling = height + widening / wide + (slim * (flare + bending * height)) / caught;
    const next = height + miss / falling;
    const isNearer = 2 * Math.abs(miss) <= Math.abs(last) && next > low && next < high;
    height = isNearer ? next : (low + high) / 2;
    last = miss;
  }
  missedAt("face");
  return { height, flare };
}

export function warmthOf(mass: number, viscosity: number, orbit: number): Warmth {
  const cubed = orbit * orbit * orbit;
  const turn = Math.sqrt((GRAVITY * mass) / cubed);
  const sound = gasSoundOf(1);
  const spread = 4 * Math.PI * RADIATION * cubed;
  return {
    flat: SHONE.flat / spread,
    flared: (SHONE.down * SHONE.flare * Math.sqrt(sound)) / (turn * spread),
    freed: ((9 / 4) * viscosity * sound * turn) / RADIATION,
  };
}

const thickOf = (freed: number, surface: number, heat: number, opacity: number) =>
  freed * heat * DEPTHS.thick * opacity * surface * surface;
const thinOf = (freed: number, surface: number, heat: number, opacity: number) =>
  surface > 0 ? (freed * heat) / (DEPTHS.thin * opacity) : 0;

export function raisedOf(
  { flat, flared, freed }: Warmth,
  { glow, grazing }: Shone,
  surface: number,
  heat: number,
  opaque: Opaque,
): number {
  const { opacity } = opaque(heat, surface);
  const lit = flared * glow * Math.sqrt(heat);
  const own = thickOf(freed, surface, heat, opacity) + thinOf(freed, surface, heat, opacity);
  const rest = flat * grazing + CLOUD + own;
  return lit > 0 ? Math.max(0, heat * heat * heat * heat - rest) / lit : 1;
}

export function midHeatOf(
  { flat, flared, freed }: Warmth,
  { glow, grazing }: Shone,
  surface: number,
  opaque: Opaque,
  guess = 100,
  wall = 0,
  raised = 1,
): number {
  const rest = flat * grazing + CLOUD + wall;
  const lit = flared * glow * raised;
  let heat = guess;
  let [low, high] = [0, Number.POSITIVE_INFINITY];
  let [before, last] = [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY];
  for (let round = 0; round < WARMED.rounds; round++) {
    const fourth = heat * heat * heat * heat;
    const { opacity, climb } = opaque(heat, surface);
    const shone = lit * Math.sqrt(heat);
    const thick = thickOf(freed, surface, heat, opacity);
    const thin = thinOf(freed, surface, heat, opacity);
    const sum = rest + shone + thick + thin;
    const climbing = (shone / 2 + (1 + climb) * thick + (1 - climb) * thin) / sum;
    const steep = Math.max(WARMED.steep, 4 - climbing);
    const move = (2 * (sum - fourth)) / (sum + fourth) / steep;
    if (sum > fourth) {
      low = heat;
    } else {
      high = heat;
    }
    heat *= 1 + move + 0.5 * move * move;
    const size = Math.abs(move);
    if (size * Math.max(1, steep / 4) < WARMED.moved) {
      return heat;
    }
    if (high - low < WARMED.close * low) {
      return low;
    }
    const isSwinging = low > 0 && high < Number.POSITIVE_INFINITY && 2 * size > before;
    if (isSwinging || !(heat > low && heat < high)) {
      heat = (low + high) / 2;
    }
    before = last;
    last = size;
  }
  missedAt("warmth");
  return heat;
}
