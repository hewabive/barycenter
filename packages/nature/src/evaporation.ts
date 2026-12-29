import { planckShare, RADIATION, SUN_HEAT } from "./physics.ts";
import * as Real from "./real.ts";
import { latentOf, waterVapor } from "./vapor.ts";

export interface Lower {
  air: number;
  weight: number;
  warmth: number;
  pull: number;
  hue: number;
  carbon: number;
  oxygen: number;
}

interface Lit {
  bands: number[];
  rest: number;
}

const BAR = 1e5;
const GAS = 8.314;
const STEAM_WEIGHT = 0.018015;
const STEAM_GAS = GAS / STEAM_WEIGHT;

export const HUMID = 0.8;
const DRAG = 0.0014;
const WIND = 7.4;

const CLOUDED = 56 / 84;
const COOLING_HEATS = [210, 220, 230, 240, 250, 260, 270, 280, 288, 300, 310, 316, 340, 360];
const COOLING = [
  [858, 829, 783, 741, 696, 620],
  [807, 772, 728, 685, 635, 547],
  [752, 715, 672, 625, 572, 473],
  [693, 655, 610, 566, 508, 400],
  [629, 592, 547, 506, 445, 331],
  [557, 521, 481, 441, 381, 265],
  [465, 438, 407, 373, 317, 211],
  [362, 346, 329, 302, 255, 169],
  [270, 262, 250, 237, 202, 137],
  [135, 131, 127, 121, 105, 76],
  [60, 57, 54, 50, 46, 38],
  [41, 40, 38, 36, 35, 32],
  [2.5, 2.5, 2.5, 2.5, 2.5, 2.5],
  [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
];
const THOUSANDTH = 1e-3;
const COOLING_CARBON = 0.1;
const COOLING_PULL = 10;
const COOLING_WET = 0.6;
const CLAUSIUS = 5417;

const NEAR = [
  [0.7e-6, 1.22e-6],
  [1.22e-6, 2.27e-6],
  [2.27e-6, 10e-6],
];
const NEAR_TAKING = [0.001, 0.0133, 0.0422, 0.1334, 0.4217, 1.334, 5.623, 31.62, 177.8, 1000];
const NEAR_SHARES = [
  [0.20673, 0.03497, 0.03011, 0.0226, 0.01336, 0.00696, 0.00441, 0.00115, 0.00026, 0],
  [0.08236, 0.01157, 0.01133, 0.01143, 0.0124, 0.01258, 0.01381, 0.0065, 0.00244, 0.00094],
  [0.01074, 0.0036, 0.00411, 0.00421, 0.00389, 0.00326, 0.00499, 0.00465, 0.00245, 0.00145],
];
const SEEN = [0.4e-6, 0.7e-6];
const SEEN_SHARE = 0.3664;
const SEEN_TAKING = 0.00075;
const SEEN_LINED = 0.2;
const SHORT = [0.175e-6, 0.4e-6];
const OZONE_SHORT = 0.02;
const OZONE_SEEN = 0.0171;
const HAZE = 0.0479;
const OZONE_OXYGEN = 0.01;
const TAKING_PRESSURE = 3e4;
const TAKING_POWER = 0.8;
const TAKING_WARMTH = [0.00135, 254];
const SLANTED = 1.66;
const STEEPER = 1.35;
const STEAM_PART = 0.95;

const GROUND_ROUNDS = 40;
const GROUND_EXACT = 1e-3;
const GROUND_SPAN = [80, 120];
const SLOPE_STEP = 0.05;

function coolingAt(kelvin: number, carbon: number): number {
  const along = Math.max(0, Math.min(5, Real.log10(Math.max(carbon, 1e-9) / COOLING_CARBON)));
  const left = Math.min(4, Math.floor(along));
  const rowAt = (row: number) =>
    (COOLING[row][left] + (COOLING[row][left + 1] - COOLING[row][left]) * (along - left)) *
    THOUSANDTH;
  const last = COOLING_HEATS.length - 1;
  if (kelvin <= COOLING_HEATS[0]) {
    return rowAt(0);
  }
  if (kelvin >= COOLING_HEATS[last]) {
    return rowAt(last);
  }
  const row = COOLING_HEATS.findIndex((heat) => heat > kelvin) - 1;
  const part = (kelvin - COOLING_HEATS[row]) / (COOLING_HEATS[row + 1] - COOLING_HEATS[row]);
  return rowAt(row) + (rowAt(row + 1) - rowAt(row)) * part;
}

export function coolingOf(heat: number, { air, pull, carbon }: Lower): number {
  const denser = (Math.max(air, BAR) / BAR) * (COOLING_PULL / pull);
  const like = 1 / (1 / heat - (COOLING_WET * Real.log(denser)) / CLAUSIUS);
  return coolingAt(like > 0 ? like : Number.POSITIVE_INFINITY, carbon * denser);
}

const SUNLIT: Lit = { bands: [1, 1, 1, 1], rest: OZONE_SHORT + OZONE_SEEN };
let lately = { hue: SUN_HEAT, lit: SUNLIT };

function litBy(hue: number): Lit {
  if (lately.hue !== hue) {
    const beside = (from: number, to: number) =>
      planckShare(hue, from, to) / planckShare(SUN_HEAT, from, to);
    lately = {
      hue,
      lit: {
        bands: [...NEAR, SEEN].map(([from, to]) => beside(from, to)),
        rest: OZONE_SHORT * beside(SHORT[0], SHORT[1]) + OZONE_SEEN * beside(SEEN[0], SEEN[1]),
      },
    };
  }
  return lately.lit;
}

function moistLapse(heat: number, latent: number, { air, weight, warmth, pull }: Lower): number {
  const share = Math.min(STEAM_PART, waterVapor(heat) / air);
  const mixed = ((STEAM_WEIGHT / weight) * share) / (1 - share);
  const lifted = (latent * mixed) / heat;
  return (
    ((pull / warmth) * (1 + (lifted * weight) / GAS)) /
    (1 + (lifted * latent) / (warmth * STEAM_GAS * heat))
  );
}

function vaporPath(heat: number, lower: Lower): number {
  const { air, weight, pull } = lower;
  const latent = latentOf(heat);
  if (!(latent > 0)) {
    return Number.POSITIVE_INFINITY;
  }
  const lapse = STEEPER * moistLapse(heat, latent, lower);
  const tall = (STEAM_GAS * heat * heat) / (latent * lapse);
  const wide = (GAS * heat) / weight / pull;
  const column = ((HUMID * waterVapor(heat)) / (STEAM_GAS * heat)) * tall;
  const [gain, from] = TAKING_WARMTH;
  return (
    (SLANTED *
      0.1 *
      column *
      Real.pow(air / TAKING_PRESSURE, TAKING_POWER) *
      Math.max(0, 1 + gain * (heat - from))) /
    (1 + (TAKING_POWER * tall) / wide)
  );
}

function sharesOver(path: number): number[] {
  const near = NEAR_SHARES.map((shares) => {
    let share = 0;
    for (let at = 0; at < NEAR_TAKING.length; at++) {
      share -= shares[at] * Real.expm1(-NEAR_TAKING[at] * path);
    }
    return share;
  });
  const lined = -SEEN_LINED * Real.expm1((-SEEN_TAKING / SEEN_LINED) * path);
  return [...near, lined];
}

function takenBy(shares: number[], { bands, rest }: Lit, ozone: number): number {
  let sum = HAZE + ozone * rest;
  for (let band = 0; band < NEAR.length; band++) {
    sum += bands[band] * shares[band];
  }
  return Math.min(1, sum + bands[NEAR.length] * SEEN_SHARE * shares[NEAR.length]);
}

export function airTakes(heat: number, lower: Lower): [star: number, sun: number] {
  const shares = sharesOver(vaporPath(heat, lower));
  const ozone = lower.oxygen > OZONE_OXYGEN * BAR ? 1 : 0;
  return [takenBy(shares, litBy(lower.hue), ozone), takenBy(shares, SUNLIT, ozone)];
}

export function groundLit(heat: number, taken: number, given: number, lower: Lower): number {
  if (!(taken > 0) || !(given > 0)) {
    return 0;
  }
  const [star, sun] = airTakes(heat, lower);
  const under = sun < 1 ? Math.max(0, (taken / given - sun) / (1 - sun)) : 0;
  const passed = under * (1 - star);
  return passed > 0 ? (taken * passed) / (star + passed) : 0;
}

export function evaporationOf(heat: number, lit: number, lower: Lower, wind = WIND): number {
  const { air, weight, warmth } = lower;
  const latent = latentOf(heat);
  if (!(latent > 0) || !(air > 0)) {
    return 0;
  }
  const swept = ((air * weight) / (GAS * heat)) * DRAG * wind;
  const wetAt = (kelvin: number) => (STEAM_WEIGHT / weight) * Math.min(1, waterVapor(kelvin) / air);
  const aloft = HUMID * wetAt(heat);
  const sent = RADIATION * Real.pow(heat, 4);
  const cooled = CLOUDED * coolingOf(heat, lower) * sent;
  const lackAt = (ground: number) =>
    lit -
    cooled -
    (RADIATION * Real.pow(ground, 4) - sent) -
    swept * (warmth * (ground - heat) + latent * (wetAt(ground) - aloft));
  let low = heat - GROUND_SPAN[0];
  let high = heat + GROUND_SPAN[1];
  let ground = heat;
  for (let round = 0; round < GROUND_ROUNDS; round++) {
    const lack = lackAt(ground);
    if (lack > 0) {
      low = ground;
    } else {
      high = ground;
    }
    const slope = (lackAt(ground + SLOPE_STEP) - lack) / SLOPE_STEP;
    const next = slope < 0 ? ground - lack / slope : Number.NaN;
    const to = next > low && next < high ? next : (low + high) / 2;
    const moved = Math.abs(to - ground);
    ground = to;
    if (moved <= GROUND_EXACT) {
      break;
    }
  }
  return Math.max(0, swept * (wetAt(ground) - aloft));
}
