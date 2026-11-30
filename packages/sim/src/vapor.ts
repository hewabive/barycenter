const COLD_VAPOR = [
  54.842763, 6763.22, 4.21, 0.000367, 0.0415, 218.8, 53.878, 1331.22, 9.44523, 0.014025,
];
const COLD_RANGE = [123, 332];
const LATENT = [1.91846e6, 33.91];
export const WATER_CRITICAL: [heat: number, pressure: number] = [647.096, 22.064e6];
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

export function latentOf(heat: number): number {
  return LATENT[0] * (heat / (heat - LATENT[1])) ** 2;
}

function fittedVaporOf(heat: number): number {
  const [base, cold, log, linear, steep, middle, splice, spliceCold, spliceLog, spliceLinear] =
    COLD_VAPOR;
  return (
    base -
    cold / heat -
    log * Math.log(heat) +
    linear * heat +
    Math.tanh(steep * (heat - middle)) *
      (splice - spliceCold / heat - spliceLog * Math.log(heat) + spliceLinear * heat)
  );
}

const vapors = Float64Array.from({ length: COLD_RANGE[1] - COLD_RANGE[0] + 1 }, (_, step) =>
  fittedVaporOf(COLD_RANGE[0] + step),
);

export function vaporLog(heat: number): number {
  const [least, most] = COLD_RANGE;
  if (heat > most) {
    const [critical, pressure] = WATER_CRITICAL;
    const below = 1 - Math.min(1, heat / critical);
    let sum = 0;
    for (const [gain, power] of WARM_VAPOR) {
      sum += gain * below ** power;
    }
    return Math.log(pressure) + (critical / Math.min(heat, critical)) * sum;
  }
  const at = Math.max(0, heat - least);
  const step = Math.min(most - least - 1, Math.floor(at));
  const part = at - step;
  return vapors[step] + part * (vapors[step + 1] - vapors[step]);
}

export function waterVapor(heat: number): number {
  return Math.exp(vaporLog(heat));
}

export function waterBoiling(pressure: number): number {
  const [critical, most] = WATER_CRITICAL;
  if (pressure >= most) {
    return critical;
  }
  const goal = Math.log(pressure);
  let low = COLD_RANGE[0];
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
