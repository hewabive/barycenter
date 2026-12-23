import * as Real from "./real.ts";

const COLD_VAPOR = [
  54.842763, 6763.22, 4.21, 0.000367, 0.0415, 218.8, 53.878, 1331.22, 9.44523, 0.014025,
];
const COLD_LEAST = 123;
const COLD_MOST = 332;
const LATENT = 1.91846e6;
const LATENT_HEAT = 33.91;
export const ICE_VAPOR = [9.550426, 5723.265, 3.53068, 0.00728332];
export const WATER_TRIPLE: [heat: number, pressure: number] = [273.16, 611.657];
export const WATER_CRITICAL: [heat: number, pressure: number] = [647.096, 22.064e6];
export const FREEZING = 273.15;
const LIQUIDUS = [-18.7, -0.519, -0.00535];
const EUTECTIC = [236.95, 0.2506];
const FUSION = 722.7;
const WARM_VAPOR = [
  [-7.85951783, 1],
  [1.84408259, 1.5],
  [-11.7866497, 3],
  [22.6807411, 3.5],
  [-15.9618719, 4],
  [1.80122502, 7.5],
];
const BOILING_TURNS = 30;
const BOILING_CLOSE = 1e-9;

const [ICE_BASE, ICE_COLD, ICE_LOG, ICE_LINEAR] = ICE_VAPOR;

export function iceVaporOf(heat: number): number {
  const at = Math.max(heat, 1);
  return Real.exp(ICE_BASE - ICE_COLD / at + ICE_LOG * Real.log(at) - ICE_LINEAR * at);
}

export function latentOf(heat: number): number {
  const part = heat / (heat - LATENT_HEAT);
  return LATENT * part * part;
}

function fittedVaporOf(heat: number): number {
  const [base, cold, log, linear, steep, middle, splice, spliceCold, spliceLog, spliceLinear] =
    COLD_VAPOR;
  return (
    base -
    cold / heat -
    log * Real.log(heat) +
    linear * heat +
    Real.tanh(steep * (heat - middle)) *
      (splice - spliceCold / heat - spliceLog * Real.log(heat) + spliceLinear * heat)
  );
}

const vapors = Float64Array.from({ length: COLD_MOST - COLD_LEAST + 1 }, (_, step) =>
  fittedVaporOf(COLD_LEAST + step),
);

function warmLog(heat: number): number {
  const [critical, pressure] = WATER_CRITICAL;
  const below = 1 - Math.min(1, heat / critical);
  let sum = 0;
  for (const [gain, power] of WARM_VAPOR) {
    sum += gain * Real.pow(below, power);
  }
  return Real.log(pressure) + (critical / Math.min(heat, critical)) * sum;
}

export function vaporLog(heat: number): number {
  if (heat > COLD_MOST) {
    return warmLog(heat);
  }
  const at = heat > COLD_LEAST ? heat - COLD_LEAST : 0;
  const step = Math.min(COLD_MOST - COLD_LEAST - 1, Math.floor(at));
  const low = vapors[step];
  return low + (at - step) * (vapors[step + 1] - low);
}

export function waterVapor(heat: number): number {
  return Real.exp(vaporLog(heat));
}

export function henryIn(heat: number, [base, bend, rise]: number[]): number {
  const warm = heat / WATER_CRITICAL[0];
  const cold = 1 - warm;
  const log =
    (base + bend * Real.pow(cold, 0.355)) / warm + rise * Real.pow(warm, -0.41) * Real.exp(cold);
  return waterVapor(heat) * Real.exp(log);
}

export function waterBoiling(pressure: number): number {
  const [critical, most] = WATER_CRITICAL;
  if (pressure >= most) {
    return critical;
  }
  const goal = Real.log(pressure);
  let low = COLD_LEAST;
  let high = critical;
  for (let turn = 0; turn < BOILING_TURNS && high - low > BOILING_CLOSE * high; turn++) {
    const middle = (low + high) / 2;
    if (vaporLog(middle) < goal) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
}

export function freezingOf(salt: number): number {
  const grams = 1000 * salt;
  if (grams <= 0) {
    return FREEZING;
  }
  if (salt >= EUTECTIC[1]) {
    return EUTECTIC[0];
  }
  const first = LIQUIDUS[0];
  const second = LIQUIDUS[1];
  const third = LIQUIDUS[2];
  let below = grams / first;
  for (let step = 0; step < 30; step++) {
    const value = first * below + second * Real.pow(below, 2) + third * Real.pow(below, 3) - grams;
    const slope = first + 2 * second * below + 3 * third * Real.pow(below, 2);
    const change = value / slope;
    below -= change;
    if (Math.abs(change) < 1e-9) {
      break;
    }
  }
  return Math.max(EUTECTIC[0], FREEZING + below);
}

export function activityOf(salt: number): number {
  return Real.exp(-FUSION * (1 / freezingOf(salt) - 1 / FREEZING));
}

export function saltinessOf(salt: number, liquid: number): number {
  return liquid > 0 && salt > 0 ? Math.min(EUTECTIC[1], salt / (salt + liquid)) : 0;
}
