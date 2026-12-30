import { BOLTZMANN, DALTON, GAS_WEIGHT } from "./physics.ts";
import * as Real from "./real.ts";

export interface Grains {
  breaking: number;
  unlike: number;
  lagging: number;
  emptied: number;
  steep: { swept: number; broken: number; slow: number };
  bulk: { icy: number; rocky: number };
  least: number;
  fresh: number;
}

export interface Surroundings {
  heat: number;
  gas: number;
  squared: number;
  turn: number;
  pull: number;
  stirring: number;
  bulk: number;
}

export interface Milled {
  sweeping: number;
  breaking: number;
  grown: number;
  middle: number;
  small: number;
  large: number;
}

export const GRAINS: Grains = {
  breaking: 2,
  unlike: 0.4,
  lagging: 0.8,
  emptied: 0.425,
  steep: { swept: 3, broken: 3.5, slow: 3.75 },
  bulk: { icy: 1000, rocky: 3000 },
  least: 1e-7,
  fresh: 1e-6,
};

const CROSSING = 2e-19;
const EDDY = 1.6;
const SLOWEST = 5;
const EVEN = 1e-6;
const SHARPER = 5;

const awayFrom = (value: number) => (Math.abs(value) < EVEN ? EVEN : value);

export function stokesOf(size: number, bulk: number, gas: number): number {
  return ((Math.PI / 2) * bulk * size) / gas;
}

export function leanOf(small: number, large: number, ratio: number): number {
  return awayFrom(Real.log(large / small) / -Real.log(ratio));
}

export function underOf(part: number, lean: number, ratio: number): number {
  if (part >= 1) {
    return 1;
  }
  const least = ratio * ratio;
  if (part <= least) {
    return 0;
  }
  const lowest = Real.pow(least, lean);
  return (Real.pow(part, lean) - lowest) / (1 - lowest);
}

export function meanSizeOf(low: number, high: number, lean: number): number {
  const above = awayFrom(lean + 1);
  const [under, within] = [Real.pow(low, lean), Real.pow(high, lean)];
  const [lower, upper] = [Real.pow(low, above), Real.pow(high, above)];
  return ((lean / above) * (upper - lower)) / (within - under);
}

export function drivenOver(part: number, lean: number, ratio: number): number {
  const power = awayFrom(lean + 1);
  return (1 - Real.pow(Math.max(ratio, part), power)) / (1 - Real.pow(ratio, power));
}

const spreadOf = (ending: number, power: number, wide: number) =>
  Math.abs(power) < EVEN ? wide : (1 - ending) / power;

function lumpOf(kept: number, ratio: number): number {
  const wide = -Real.log(ratio);
  const lean = -Real.log(kept) / wide;
  return spreadOf(kept * ratio, lean + 1, wide) / spreadOf(kept, lean, wide);
}

export function gustsOf(high: number, low: number, eddy: number): number {
  const apart = high > low ? (high - low) / (high + low) : 0;
  const like = apart * ((high * high) / (high + eddy) - (low * low) / (low + eddy));
  if (high < eddy) {
    return like;
  }
  if (high >= 1) {
    return 1 / (1 + high) + 1 / (1 + low);
  }
  const ratio = low / high;
  const cubed = ratio * ratio * ratio;
  const kicks = (2 / (1 + ratio)) * (1 / (1 + EDDY) + cubed / (EDDY + ratio));
  const amid = high * (2 * EDDY - (1 + ratio) + kicks);
  const edge = SLOWEST * eddy;
  return high < edge ? like + ((amid - like) * (high - eddy)) / (edge - eddy) : amid;
}

function weightOf(size: number, bulk: number): number {
  return (4 / 3) * Math.PI * bulk * size * size * size;
}

export function growthOf(speed: number, growing: number): number {
  const cubed = speed * speed * speed;
  if (!(cubed > 0) || cubed === 1) {
    return 1;
  }
  const from = (cubed / ((1 - cubed) * (1 - cubed))) * Real.exp(Math.min(500, 1.5 * growing));
  const root = 2 * from + 1 + Math.sqrt(4 * from + 1);
  const until = cubed < 1 ? (2 * from) / root : root / (2 * from);
  const risen = Real.cbrt(until / cubed);
  return risen * risen;
}

export function millOf(
  { heat, gas, squared, turn, pull, stirring, bulk }: Surroundings,
  small: number,
  large: number,
  size: number,
  span: number,
  grains: Grains,
  into: Milled,
): void {
  const { least, unlike, lagging, steep } = grains;
  const height = Math.sqrt(squared) / turn;
  const eddy = 1 / Math.sqrt(Math.max(1, (stirring * gas * CROSSING) / (2 * GAS_WEIGHT * DALTON)));
  const swings = 1.5 * stirring * squared;
  const tallOf = (stokes: number) => height / Math.sqrt(1 + stokes / stirring);
  const driftOf = (stokes: number) => (stokes / (1 + stokes * stokes)) * pull;
  const slipOf = (high: number, low: number) => driftOf(high) - driftOf(low);
  const speedOf = (one: number, two: number) => {
    const high = stokesOf(one, bulk, gas);
    const low = stokesOf(two, bulk, gas);
    const heavy = weightOf(one, bulk);
    const light = weightOf(two, bulk);
    const shaken = (8 * BOLTZMANN * heat * (heavy + light)) / (Math.PI * heavy * light);
    const slip = slipOf(high, low);
    const sink = (tallOf(high) * high - tallOf(low) * low) * turn;
    return Math.sqrt(shaken + slip * slip + sink * sink + swings * gustsOf(high, low, eddy));
  };
  const meanIn = (top: number) => {
    return top * lumpOf(small / large, Math.sqrt(least / top));
  };
  const crash = speedOf(size, unlike * size) / grains.breaking;
  const thin = tallOf(stokesOf(meanIn(size), bulk, gas));
  const rate = (large * crash * grains.breaking) / (bulk * Math.sqrt(2 * Math.PI) * thin * size);
  const risen = growthOf(crash, rate * span);
  const middle = size * Math.sqrt(risen);
  const ratio = Math.sqrt(least / middle);
  const lumps = meanIn(middle);
  const bits = lumps * ratio;
  const high = stokesOf(lumps, bulk, gas);
  const low = stokesOf(bits, bulk, gas);
  const thick = Real.hypot(tallOf(high), tallOf(low));
  const meeting = Math.PI * (lumps + bits) * (lumps + bits) * speedOf(lumps, bits);
  const sweeping = (large * meeting) / (weightOf(lumps, bulk) * Math.sqrt(2 * Math.PI) * thick);
  const nearing = SHARPER * (Math.min(1, crash * Math.sqrt(Math.sqrt(risen))) - 1);
  const breaks = Real.exp(-nearing * nearing);
  const top = stokesOf(middle, bulk, gas);
  const slip = slipOf(top, stokesOf(unlike * middle, bulk, gas));
  const swinging = swings * gustsOf(top, unlike * top, eddy);
  const over = slip === 0 ? Number.POSITIVE_INFINITY : swinging / (slip * slip);
  const drifts = 1 / (1 + over * over * over);
  const slowness = Real.pow((SLOWEST * eddy) / top, 4);
  const stirred = steep.broken + (steep.slow - steep.broken) * (1 - 1 / (1 + slowness));
  const broken = drifts * steep.slow + (1 - drifts) * stirred;
  const wanted = breaks * broken + (1 - breaks) * steep.swept;
  into.sweeping = sweeping;
  into.breaking = sweeping * Real.pow(ratio, 4 - wanted);
  into.grown = size * risen;
  into.middle = middle;
  into.small = lagging * low;
  into.large = lagging * high;
}
