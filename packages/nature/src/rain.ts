import { CUTS, SIZES } from "./grid.ts";
import { DAY, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import type { Rain } from "./types.ts";
import { latentOf, waterVapor } from "./vapor.ts";

export interface Moist {
  heat: number[];
  seasons: [land: number[], sea: number[]][];
  links: number[];
  taken: number[];
  open: number[];
  bare: number[];
  iced: number[];
  land: number[];
  sea: number[];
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
const STEAM_WEIGHT = 0.018015;
const HUMID = 0.8;
const CELL_TOP = 1.06;
const CELL_WIDTH = 0.3;
const CELL_POWER = 0.5;
const ROUNDS = 40;
const EXACT = 1e-4;
const SCALE_MOST = 1e3;
const SLOPE_STEP = 0.05;
const FREEZING = 273.15;
const KOPPEN_WARM = 18;
const KOPPEN_SUMMER = 10;
const KOPPEN_DRY = [2, 14, 10, 5];

export function rainfallOf(heat: number, taken: number): number {
  const linear = RAIN_EARTH * Math.max(0, 1 + RAIN_GAIN * (heat - RAIN_HEAT));
  return Math.min(linear, boiledBy(taken, heat));
}

function boiledBy(taken: number, heat: number): number {
  const latent = latentOf(heat);
  return latent > 0 ? taken / latent : Number.POSITIVE_INFINITY;
}

function evaporatedOf(dryness: number): [share: number, slope: number] {
  if (!(dryness > 0)) {
    return [0, 0];
  }
  const tanh = Real.tanh(1 / dryness);
  const kept = -Real.expm1(-dryness);
  const share = Math.sqrt(dryness * tanh * kept);
  const growth = 1 / dryness - (1 - tanh * tanh) / (tanh * dryness * dryness) + (1 - kept) / kept;
  return [share, (share * growth) / 2];
}

export function landEvaporationOf(fall: number, potential: number): number {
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
  return CELL_WIDTH * Real.pow(spin / DAY, CELL_POWER);
}

function humidityOf(moist: Moist, heat: number): number {
  return Math.min(
    1,
    (STEAM_WEIGHT / moist.weight) * Math.min(1, (HUMID * waterVapor(heat)) / moist.air),
  );
}

function energyOf(moist: Moist, heat: number): number {
  return moist.warmth * heat + latentOf(heat) * humidityOf(moist, heat);
}

function fluxesOf(moist: Moist, heats: number[], sigma: number, top: number): number[] {
  const count = heats.length;
  const humidity = (heat: number) => humidityOf(moist, heat);
  const latents = heats.map(latentOf);
  const wets = heats.map(humidity);
  const energy = heats.map((heat, band) => moist.warmth * heat + latents[band] * wets[band]);
  const flux = new Array<number>(count + 1).fill(0);
  for (let face = 1; face < count; face++) {
    const below = heats[face - 1];
    const above = heats[face];
    const carried = moist.links[face] * (below - above);
    const x = CUTS[face];
    const off = moist.facing ? (1 - x) / 2 : x;
    const cell = Real.exp(-(off * off) / (sigma * sigma));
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
  const times: [number[], number[]][] =
    seasonal && moist.seasons.length > 0 ? moist.seasons : [[moist.heat, moist.heat]];
  const shares = [moist.land, moist.sea];
  const kinds = shares.map((each) => each.some((share) => share > 0));
  const fluxes = shares.map(() => new Array<number>(count + 1).fill(0));
  for (const fields of times) {
    let most = Number.NEGATIVE_INFINITY;
    fields.forEach((heats, kind) => {
      for (let band = 0; band < count && kinds[kind]; band++) {
        most = Math.max(most, energyOf(moist, heats[band]));
      }
    });
    fields.forEach((heats, kind) => {
      if (kinds[kind]) {
        fluxesOf(moist, heats, sigma, CELL_TOP * most).forEach((each, face) => {
          fluxes[kind][face] += each / times.length;
        });
      }
    });
  }
  return moist.heat.map(
    (_, band) =>
      shares.reduce(
        (sum, share, kind) => sum + share[band] * (fluxes[kind][band + 1] - fluxes[kind][band]),
        0,
      ) / SIZES[band],
  );
}

export function fallsOf(
  divergence: number[],
  given: number[],
  land: number[],
  potential: number[],
  sizes: ArrayLike<number>,
): number[] {
  let taken = 0;
  let sent = 0;
  divergence.forEach((each, band) => {
    taken += Math.max(0, -each) * sizes[band];
    sent += Math.max(0, Math.min(each, given[band])) * sizes[band];
  });
  const carried = Math.min(taken, sent);
  const into = taken > 0 ? carried / taken : 0;
  const out = sent > 0 ? carried / sent : 0;
  return divergence.map((each, band) =>
    fallIn(
      given[band] - (each > 0 ? out * Math.min(each, given[band]) : into * each),
      land[band],
      potential[band],
    ),
  );
}

function seaHeatOf(heat: number, { air, weight, warmth }: Moist): number {
  const saturated = (at: number) => (STEAM_WEIGHT / weight) * Math.min(1, waterVapor(at) / air);
  const slope = (saturated(heat + SLOPE_STEP) - saturated(heat - SLOPE_STEP)) / (2 * SLOPE_STEP);
  return slope > 0 ? latentOf(heat) + warmth / slope : Number.POSITIVE_INFINITY;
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
    land: moist.land,
  });
  const { land, sea } = moist;
  const opens = moist.open.some((open, band) => open > 0 && sea[band] > 0);
  if (!opens) {
    return dry();
  }
  const taken = moist.taken.reduce((sum, light, band) => sum + light * SIZES[band], 0) / count;
  const goal = rainfallOf(moist.mean, taken);
  if (!(goal > 0)) {
    return dry();
  }
  const divergence = divergenceOf(moist);
  const wet = moist.heat.map((heat, band) => moist.taken[band] / seaHeatOf(heat, moist));
  const most = moist.heat.map((heat, band) => boiledBy(moist.taken[band], heat));
  const fallsAt = (scale: number) => {
    const wetted = wet.map((each, band) => Math.min(scale * each, most[band]));
    return fallsOf(
      divergence,
      wetted.map((each, band) => sea[band] * each * moist.open[band]),
      land,
      wetted.map((each, band) => each * moist.bare[band]),
      SIZES,
    );
  };
  const meanOf = (falls: number[]) =>
    falls.reduce((sum, fall, band) => sum + fall * SIZES[band], 0) / count;
  const reach = moist.heat.reduce(
    (sum, _, band) =>
      sum +
      wet[band] * SIZES[band] * (sea[band] * moist.open[band] + land[band] * moist.bare[band]),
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
    land,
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
  const land = rain.land.reduce((sum, share, band) => sum + share * SIZES[band], 0);
  if (!(land > 0)) {
    return shares;
  }
  climatesOf(rain).forEach((kind, band) => {
    const iced = Math.min(1, Math.max(0, rain.iced[band]));
    shares.EF += (rain.land[band] * SIZES[band] * iced) / land;
    shares[kind] += (rain.land[band] * SIZES[band] * (1 - iced)) / land;
  });
  return shares;
}
