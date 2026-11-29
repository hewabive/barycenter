import { DAY, YEAR } from "./physics.ts";
import type { Rain } from "./types.ts";

export interface Moist {
  heat: number[];
  seasons: number[][];
  links: number[];
  taken: number[];
  open: number[];
  bare: number[];
  iced: number[];
  land: number;
  sea: number;
  air: number;
  weight: number;
  warmth: number;
  mean: number;
  spin: number;
  facing: boolean;
  ground: number[];
  hottest: number[];
  coldest: number[];
}

export type Koppen = "A" | "BWh" | "BWk" | "BSh" | "BSk" | "C" | "D" | "ET" | "EF";

export const KOPPEN: Koppen[] = ["A", "BWh", "BWk", "BSh", "BSk", "C", "D", "ET", "EF"];

const RAIN_EARTH = 2.69 / DAY;
const RAIN_HEAT = 288;
const RAIN_GAIN = 0.02;
const LATENT = [1.91846e6, 33.91];
const STEAM_WEIGHT = 0.018015;
const GAS_CONSTANT = 8.314;
const HUMID = 0.8;
const CELL_TOP = 1.06;
const CELL_WIDTH = 0.3;
const CELL_POWER = 0.5;
const VAPOR = [
  54.842763, 6763.22, 4.21, 0.000367, 0.0415, 218.8, 53.878, 1331.22, 9.44523, 0.014025,
];
const VAPOR_RANGE = [123, 332];
const ROUNDS = 40;
const EXACT = 1e-4;
const SCALE_MOST = 1e3;
const SLOPE_STEP = 0.05;
const FREEZING = 273.15;
const KOPPEN_WARM = 18;
const KOPPEN_SUMMER = 10;
const KOPPEN_DRY = [2, 14, 10, 5];

export function latentOf(heat: number): number {
  return LATENT[0] * (heat / (heat - LATENT[1])) ** 2;
}

function fittedVaporOf(heat: number): number {
  const [base, cold, log, linear, steep, middle, splice, spliceCold, spliceLog, spliceLinear] =
    VAPOR;
  return (
    base -
    cold / heat -
    log * Math.log(heat) +
    linear * heat +
    Math.tanh(steep * (heat - middle)) *
      (splice - spliceCold / heat - spliceLog * Math.log(heat) + spliceLinear * heat)
  );
}

const vapors = Float64Array.from({ length: VAPOR_RANGE[1] - VAPOR_RANGE[0] + 1 }, (_, step) =>
  fittedVaporOf(VAPOR_RANGE[0] + step),
);

function vaporOf(heat: number): number {
  const [least, most] = VAPOR_RANGE;
  if (heat > most) {
    return Math.exp(
      vapors[most - least] +
        ((latentOf(heat) * STEAM_WEIGHT) / GAS_CONSTANT) * (1 / most - 1 / heat),
    );
  }
  const at = Math.max(0, heat - least);
  const step = Math.min(most - least - 1, Math.floor(at));
  const part = at - step;
  return Math.exp(vapors[step] + part * (vapors[step + 1] - vapors[step]));
}

export function rainfallOf(heat: number, taken: number): number {
  const linear = RAIN_EARTH * Math.max(0, 1 + RAIN_GAIN * (heat - RAIN_HEAT));
  return Math.min(linear, taken / latentOf(heat));
}

function evaporatedOf(dryness: number): [share: number, slope: number] {
  if (!(dryness > 0)) {
    return [0, 0];
  }
  const tanh = Math.tanh(1 / dryness);
  const kept = -Math.expm1(-dryness);
  const share = Math.sqrt(dryness * tanh * kept);
  const growth = 1 / dryness - (1 - tanh * tanh) / (tanh * dryness * dryness) + (1 - kept) / kept;
  return [share, (share * growth) / 2];
}

function landEvaporationOf(fall: number, potential: number): number {
  return fall > 0 ? fall * evaporatedOf(potential / fall)[0] : 0;
}

function fallIn(given: number, land: number, potential: number): number {
  if (!(given > 0)) {
    return 0;
  }
  if (!(land > 0) || !(potential > 0)) {
    return given;
  }
  let low = given;
  let high = given + land * potential;
  let fall = given + 0.5 * land * Math.min(given, potential);
  for (let round = 0; round < ROUNDS; round++) {
    const dryness = potential / fall;
    const [share, slope] = evaporatedOf(dryness);
    const miss = fall - land * fall * share - given;
    if (Math.abs(miss) <= EXACT * given) {
      return fall;
    }
    if (miss > 0) {
      high = fall;
    } else {
      low = fall;
    }
    const next = fall - miss / (1 - land * (share - dryness * slope));
    fall = next > low && next < high ? next : (low + high) / 2;
  }
  return fall;
}

export function cellWidthOf(spin: number): number {
  return CELL_WIDTH * (spin / DAY) ** CELL_POWER;
}

function fluxesOf(moist: Moist, heats: number[], sigma: number): number[] {
  const count = heats.length;
  const width = 2 / count;
  const humidity = (heat: number) =>
    Math.min(1, (STEAM_WEIGHT / moist.weight) * Math.min(1, (HUMID * vaporOf(heat)) / moist.air));
  const latents = heats.map(latentOf);
  const wets = heats.map(humidity);
  const energy = heats.map((heat, band) => moist.warmth * heat + latents[band] * wets[band]);
  const top = CELL_TOP * Math.max(...energy);
  const flux = new Array<number>(count + 1).fill(0);
  for (let face = 1; face < count; face++) {
    const below = heats[face - 1];
    const above = heats[face];
    const carried = moist.links[face] * (below - above);
    const x = -1 + face * width;
    const off = moist.facing ? (1 - x) / 2 : x;
    const cell = Math.exp(-(off * off) / (sigma * sigma));
    const latent = (latents[face - 1] + latents[face]) / 2;
    const wet = (wets[face - 1] + wets[face]) / 2;
    const step = above - below;
    const heat = (below + above) / 2;
    const slope =
      Math.abs(step) > SLOPE_STEP
        ? (wets[face] - wets[face - 1]) / step
        : (humidity(heat + SLOPE_STEP) - humidity(heat - SLOPE_STEP)) / (2 * SLOPE_STEP);
    const share = (latent * slope) / (moist.warmth + latent * slope);
    const gross = top - (energy[face - 1] + energy[face]) / 2;
    flux[face] = ((1 - cell) * carried * share - (cell * carried * latent * wet) / gross) / latent;
  }
  return flux;
}

export function divergenceOf(moist: Moist, seasonal = true): number[] {
  const count = moist.heat.length;
  const sigma = cellWidthOf(moist.spin);
  const times = seasonal && moist.seasons.length > 0 ? moist.seasons : [moist.heat];
  const flux = new Array<number>(count + 1).fill(0);
  for (const heats of times) {
    fluxesOf(moist, heats, sigma).forEach((each, face) => {
      flux[face] += each / times.length;
    });
  }
  return moist.heat.map((_, band) => flux[band + 1] - flux[band]);
}

function bowenOf(heat: number, air: number, weight: number, warmth: number): number {
  const saturated = (at: number) => (STEAM_WEIGHT / weight) * Math.min(1, vaporOf(at) / air);
  const slope = (saturated(heat + SLOPE_STEP) - saturated(heat - SLOPE_STEP)) / (2 * SLOPE_STEP);
  return slope > 0 ? warmth / (latentOf(heat) * slope) : Number.POSITIVE_INFINITY;
}

export function rainOf(moist: Moist): Rain {
  const count = moist.heat.length;
  const dry = (): Rain => ({
    fall: new Array<number>(count).fill(0),
    runoff: new Array<number>(count).fill(0),
    aridity: new Array<number>(count).fill(0),
    heat: moist.ground,
    hottest: moist.hottest,
    coldest: moist.coldest,
    iced: moist.iced,
  });
  const { land, sea } = moist;
  const opens = moist.open.some((open) => open > 0);
  if (!(sea > 0) || !opens) {
    return dry();
  }
  const taken = moist.taken.reduce((sum, light) => sum + light, 0) / count;
  const goal = rainfallOf(moist.mean, taken);
  if (!(goal > 0)) {
    return dry();
  }
  const divergence = divergenceOf(moist);
  const wet = moist.heat.map(
    (heat, band) =>
      moist.taken[band] /
      (latentOf(heat) * (1 + bowenOf(heat, moist.air, moist.weight, moist.warmth))),
  );
  const most = moist.heat.map((heat, band) => moist.taken[band] / latentOf(heat));
  const fallsAt = (scale: number) => {
    const wetted = wet.map((each, band) => Math.min(scale * each, most[band]));
    const given = wetted.map((each, band) => sea * each * moist.open[band]);
    let exported = 0;
    let carried = 0;
    divergence.forEach((each, band) => {
      exported += Math.max(0, each);
      carried += Math.max(0, Math.min(each, given[band]));
    });
    const ratio = exported > 0 ? carried / exported : 1;
    return divergence.map((each, band) =>
      fallIn(
        given[band] - (each > 0 ? Math.min(each, given[band]) : ratio * each),
        land,
        wetted[band] * moist.bare[band],
      ),
    );
  };
  const meanOf = (falls: number[]) => falls.reduce((sum, fall) => sum + fall, 0) / count;
  const reach = moist.heat.reduce(
    (sum, _, band) => sum + wet[band] * (sea * moist.open[band] + land * moist.bare[band]),
    0,
  );
  let before = 0;
  let beforeMean = 0;
  let scale = Math.min(SCALE_MOST, (goal * count) / reach);
  let fall = fallsAt(scale);
  for (let round = 0; round < ROUNDS; round++) {
    const mean = meanOf(fall);
    if (!(mean > 0) || Math.abs(mean / goal - 1) <= EXACT || mean === beforeMean) {
      break;
    }
    const next = Math.min(
      SCALE_MOST,
      Math.max(0, scale + ((goal - mean) * (scale - before)) / (mean - beforeMean)),
    );
    if (next === scale) {
      break;
    }
    before = scale;
    beforeMean = mean;
    scale = next;
    fall = fallsAt(scale);
  }
  const runoff: number[] = [];
  const aridity: number[] = [];
  for (let band = 0; band < count; band++) {
    const potential = Math.min(scale * wet[band], most[band]) * moist.bare[band];
    runoff.push(Math.max(0, fall[band] - landEvaporationOf(fall[band], potential)));
    aridity.push(potential > 0 ? fall[band] / potential : 0);
  }
  return {
    fall,
    runoff,
    aridity,
    heat: moist.ground,
    hottest: moist.hottest,
    coldest: moist.coldest,
    iced: moist.iced,
  };
}

export function koppenOf(rain: number, heat: number, hottest: number, coldest: number): Koppen {
  const hot = hottest - FREEZING;
  const cold = coldest - FREEZING;
  const mean = heat - FREEZING;
  const millimetres = rain * YEAR;
  const [twice, even, dry, desert] = KOPPEN_DRY;
  const threshold = twice * mean + even;
  if (millimetres < dry * threshold) {
    const warm = mean >= KOPPEN_WARM;
    return millimetres < desert * threshold ? (warm ? "BWh" : "BWk") : warm ? "BSh" : "BSk";
  }
  if (hot < KOPPEN_SUMMER) {
    return hot > 0 ? "ET" : "EF";
  }
  if (cold >= KOPPEN_WARM) {
    return "A";
  }
  return cold > 0 ? "C" : "D";
}

export function climatesOf(rain: Rain): Koppen[] {
  return rain.fall.map((fall, band) =>
    koppenOf(fall, rain.heat[band], rain.hottest[band], rain.coldest[band]),
  );
}

export function climateSharesOf(rain: Rain): Record<Koppen, number> {
  const shares = Object.fromEntries(KOPPEN.map((kind) => [kind, 0])) as Record<Koppen, number>;
  const count = rain.fall.length;
  climatesOf(rain).forEach((kind, band) => {
    const iced = Math.min(1, Math.max(0, rain.iced[band]));
    shares.EF += iced / count;
    shares[kind] += (1 - iced) / count;
  });
  return shares;
}
