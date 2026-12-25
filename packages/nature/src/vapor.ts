import * as Real from "./real.ts";

const COLD_VAPOR = [
  54.842763, 6763.22, 4.21, 0.000367, 0.0415, 218.8, 53.878, 1331.22, 9.44523, 0.014025,
];
export const CURVE_LEAST = 123;
const CURVE_MOST = 332;
export const STEAM_GAS = 461.5;
const STEAM_MOLE = 0.018015;
const COOLED_LATENT = [56579, 42.212, 0.1149, 281.6];
const COOLED_LEAST = 236;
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
const CRITICAL_DENSE = 322;
const WATER_DENSE = [
  [1.99274064, 1],
  [1.09965342, 2],
  [-0.510839303, 5],
  [-1.75493479, 16],
  [-45.5170352, 43],
  [-6.7469445e5, 110],
];
const STEAM_DENSE = [
  [-2.0315024, 2],
  [-2.6830294, 4],
  [-5.38626492, 8],
  [-17.2991605, 18],
  [-44.7586581, 37],
  [-63.9201063, 71],
];
const BOILING_TURNS = 30;
const BOILING_CLOSE = 1e-9;

const [ICE_BASE, ICE_COLD, ICE_LOG, ICE_LINEAR] = ICE_VAPOR;

export function iceVaporOf(heat: number): number {
  const at = Math.max(heat, 1);
  return Real.exp(ICE_BASE - ICE_COLD / at + ICE_LOG * Real.log(at) - ICE_LINEAR * at);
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

function fittedLatentOf(heat: number): number {
  const [, cold, log, linear, steep, middle, splice, spliceCold, spliceLog, spliceLinear] =
    COLD_VAPOR;
  const bent = Real.tanh(steep * (heat - middle));
  const spliced = splice - spliceCold / heat - spliceLog * Real.log(heat) + spliceLinear * heat;
  const rise =
    cold / (heat * heat) -
    log / heat +
    linear +
    steep * (1 - bent * bent) * spliced +
    bent * (spliceCold / (heat * heat) - spliceLog / heat + spliceLinear);
  return STEAM_GAS * heat * heat * rise;
}

function cooledLatentOf(heat: number): number {
  const [base, fall, steep, middle] = COOLED_LATENT;
  return (base - fall * heat + Real.exp(steep * (middle - heat))) / STEAM_MOLE;
}

const curve = Float64Array.from({ length: CURVE_MOST - CURVE_LEAST + 1 }, (_, step) =>
  fittedVaporOf(CURVE_LEAST + step),
);
const latents = Float64Array.from(
  { length: Math.ceil(WATER_TRIPLE[0]) - CURVE_LEAST + 1 },
  (_, step) => {
    const heat = CURVE_LEAST + step;
    return heat < COOLED_LEAST ? fittedLatentOf(heat) : cooledLatentOf(heat);
  },
);

const cooled = Float64Array.from(
  { length: Math.ceil(WATER_CRITICAL[0] - WATER_TRIPLE[0]) + 1 },
  (_, step) => WATER_CRITICAL[0] - step,
);
const boiled = cooled.map((heat) => Real.pow(warmLatentOf(heat), 3));
const rises = cooled.map(warmRiseOf);

function betweenOf(knots: Float64Array, past: number): number {
  const at = Math.max(0, past);
  const step = Math.min(knots.length - 2, Math.floor(at));
  const low = knots[step];
  return low + (at - step) * (knots[step + 1] - low);
}

export function latentOf(heat: number): number {
  if (heat < WATER_TRIPLE[0]) {
    return betweenOf(latents, heat - CURVE_LEAST);
  }
  return Real.cbrt(betweenOf(boiled, WATER_CRITICAL[0] - heat));
}

export function vaporRiseOf(heat: number): number {
  if (heat < WATER_TRIPLE[0]) {
    return latentOf(heat) / (STEAM_GAS * heat);
  }
  return heat < WATER_CRITICAL[0] ? betweenOf(rises, WATER_CRITICAL[0] - heat) : 0;
}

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
  return heat > CURVE_MOST ? warmLog(heat) : betweenOf(curve, heat - CURVE_LEAST);
}

export function waterVapor(heat: number): number {
  return Real.exp(vaporLog(heat));
}

export function steamDense(heat: number): number {
  const [triple] = WATER_TRIPLE;
  if (heat < triple) {
    return (steamDense(triple) * waterVapor(heat) * triple) / (waterVapor(triple) * heat);
  }
  const below = 1 - Math.min(1, heat / WATER_CRITICAL[0]);
  let sum = 0;
  for (const [gain, power] of STEAM_DENSE) {
    sum += gain * Real.pow(below, power / 6);
  }
  return CRITICAL_DENSE * Real.exp(sum);
}

function waterDense(heat: number): number {
  const below = 1 - heat / WATER_CRITICAL[0];
  let sum = 1;
  for (const [gain, power] of WATER_DENSE) {
    sum += gain * Real.pow(below, power / 3);
  }
  return CRITICAL_DENSE * sum;
}

function warmRiseOf(heat: number): number {
  const [critical, most] = WATER_CRITICAL;
  const below = 1 - heat / critical;
  let rise = Real.log(most) - warmLog(heat);
  for (const [gain, power] of WARM_VAPOR) {
    rise -= gain * power * Real.pow(below, power - 1);
  }
  return rise;
}

function warmLatentOf(heat: number): number {
  const apart = 1 / steamDense(heat) - 1 / waterDense(heat);
  return Real.exp(warmLog(heat)) * warmRiseOf(heat) * apart;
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
  let low = CURVE_LEAST;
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
