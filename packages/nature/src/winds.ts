import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  GRAVITY,
  LIGHT_SPEED,
  SUN_MASS,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";

const RATE = SUN_MASS / YEAR;
const ERG = 1e-7;
const PLANCK = 6.626e-34;
const LYMAN_EDGE = 2.179e-18;
const CUMULATIVE: [suns: number, factors: number[]][] = [
  [0.1, [-3.8337, 22.91, -55.1282, 67.8919, -45.0138, 16.2977, -3.5426]],
  [0.3, [-1.3206, 13.0475, -53.699, 117.6027, -144.3769, 94.7854, -26.7363]],
  [0.5, [-1.232, 10.8505, -38.6939, 71.2489, -71.4279, 37.8707, -9.3508]],
  [1, [-0.6344, 6.3587, -26.1445, 56.4477, -67.7403, 43.9212, -13.2316]],
];
const PEAK_STEPS = 3500;
const SOFT = [0.95, 1.19];
const XRAY_SHAPE = { a: -1.947e17, b: -1.572e-4, c: -0.2866 };
const XRAY_MEAN = [1.54, 30.31];
const XRAY_RATE = 3.93e-8;
export const XRAY_DIVIDED = 10;
const OUTSIDE = { rate: 1e-7, light: 1e4, reach: 100 * ASTRONOMICAL_UNIT };
export const FAR_HOLE = { share: 0.14, heat: 1e3, weight: 1.35 };
const IONIZING = { rate: 1.3e-5, photons: 1e49, mass: 10 * SUN_MASS, reach: 1e13 };
const LYMAN_HEATS = [
  26, 27, 29, 32, 34, 35, 36, 37, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
].map((heat) => heat * 1e3);
const LYMAN_FLUX = [
  21.657, 21.811, 22.229, 23.077, 23.505, 23.655, 23.819, 23.941, 24.094, 24.2, 24.277, 24.352,
  24.42, 24.477, 24.539, 24.593, 24.643, 24.7, 24.744, 24.793,
];
const LYMAN_SLOPE = 0.0786e-3;
const PLANCK_TERMS = 40;
const OWN: [suns: number, light: number, thousandths: number[]][] = [
  [0.5, 30.9, [1060, -1050, -236, 570, -1620, -12700]],
  [0.7, 31.3, [693, -950, -38, 678, -1670, -12600]],
  [1, 31.7, [131, -465, 451, 376, -1670, -12600]],
  [1.7, 32.3, [1370, -1410, -1420, 1300, -1060, -12600]],
  [3, 32.9, [33, -786, 786, 557, -1580, -13100]],
  [7, 36.5, [594, -1000, 234, 513, -1850, -12100]],
];
export const OWN_LEAST = 0.5 * SUN_MASS;
const OWN_POWER = 0.518;
const OWN_SPEED = 1e4;
const OWN_REACH = [0.1, 20];
const OWN_STEPS = 400;
const FACE = 10;
const FAR_HEATS = [3500, 50000];
const FAR_SHARE = [177.14306, -4452.9922, 46546.37, -258939.74, 808484.59, -1343172, 927492.51];
const FAR_STIRRED = Real.pow(10, -3.3);
const FAR_FALL = 0.04 * 0.8;
const SQUARE_CENTIMETRE = 1e-4;

function polynomialOf(factors: number[], value: number): number {
  return factors.reduce((sum, factor) => sum * value + factor, 0);
}

const peaks = CUMULATIVE.map(([, factors]) => {
  let [best, at] = [Number.NEGATIVE_INFINITY, 0];
  for (let step = 0; step <= PEAK_STEPS; step++) {
    const place = step / 1000;
    const value = polynomialOf(factors, place);
    if (value > best) {
      [best, at] = [value, place];
    }
  }
  return at;
});

function rowOf(mass: number): number {
  const suns = Real.log10(mass / SUN_MASS);
  let nearest = 0;
  for (let row = 1; row < CUMULATIVE.length; row++) {
    const off = Math.abs(Real.log10(CUMULATIVE[row][0]) - suns);
    if (off < Math.abs(Real.log10(CUMULATIVE[nearest][0]) - suns)) {
      nearest = row;
    }
  }
  return nearest;
}

export function xrayShareFor(mass: number): (orbit: number) => number {
  const row = rowOf(mass);
  return (orbit) => {
    const place = Math.min(Math.max(0, Real.log10(orbit / ASTRONOMICAL_UNIT)), peaks[row]);
    return Real.pow(10, polynomialOf(CUMULATIVE[row][1], place));
  };
}

export function xrayShareOf(mass: number, orbit: number): number {
  return xrayShareFor(mass)(orbit);
}

function xrayLevelOf(xray: number): number {
  const { a, b, c } = XRAY_SHAPE;
  const soft = SOFT[0] * Real.log10(xray / ERG) + SOFT[1];
  return a * Real.exp(Real.pow(Real.log(soft) - b, 2) / c);
}

export function xrayMeanOf(mass: number): number {
  return Real.pow(10, XRAY_MEAN[0] * Real.log10(mass / SUN_MASS) + XRAY_MEAN[1]) * ERG;
}

export function xrayGainOf(mass: number, xray: number): number {
  if (!(xray > 0)) {
    return 0;
  }
  return Real.pow(10, xrayLevelOf(xray) - xrayLevelOf(xrayMeanOf(mass)));
}

export function xrayWindOf(mass: number, xray: number): number {
  return (xrayGainOf(mass, xray) * XRAY_RATE * (mass / SUN_MASS) * RATE) / XRAY_DIVIDED;
}

export function xrayLostOf(mass: number, xray: number, orbit: number): number {
  return xrayWindOf(mass, xray) * xrayShareOf(mass, orbit);
}

const ownStride = Real.log(OWN_REACH[1] / OWN_REACH[0]) / OWN_STEPS;

const ownRows = OWN.map(([suns, light, thousandths]) => {
  const taken = [0];
  for (let step = 0; step < OWN_STEPS; step++) {
    const place = OWN_REACH[0] * Real.exp((step + 0.5) * ownStride);
    const flux = FACE * Real.pow(10, polynomialOf(thousandths, Real.log10(place)) / 1000);
    taken.push(taken[step] + 2 * Math.PI * place * place * flux * ownStride);
  }
  return { suns, light, taken };
});

function ownOf(mass: number): (read: (row: (typeof ownRows)[number]) => number) => number {
  const suns = mass / SUN_MASS;
  const found = ownRows.findIndex((row) => row.suns >= suns);
  const above = found < 0 ? ownRows.length - 1 : Math.max(1, found);
  const [light, heavy] = [ownRows[above - 1], ownRows[above]];
  const part = Math.max(
    0,
    Math.min(1, Real.log(suns / light.suns) / Real.log(heavy.suns / light.suns)),
  );
  return (read) => read(light) + (read(heavy) - read(light)) * part;
}

export function ownShareFor(mass: number): (orbit: number) => number {
  const read = ownOf(mass);
  return (orbit) => {
    const place = (orbit * OWN_SPEED * OWN_SPEED) / (GRAVITY * mass);
    if (place <= OWN_REACH[0]) {
      return 0;
    }
    const step = Math.min(OWN_STEPS, Real.log(place / OWN_REACH[0]) / ownStride);
    const below = Math.min(OWN_STEPS - 1, Math.floor(step));
    return Real.exp(
      read(({ taken }) => {
        const inside = taken[below] + (taken[below + 1] - taken[below]) * (step - below);
        return Real.log(inside / taken[OWN_STEPS]);
      }),
    );
  };
}

export function ownShareOf(mass: number, orbit: number): number {
  return ownShareFor(mass)(orbit);
}

export function ownWindOf(mass: number, far: number): number {
  if (mass < OWN_LEAST || !(far > 0)) {
    return 0;
  }
  const read = ownOf(mass);
  const bound = (GRAVITY * mass) / (OWN_SPEED * OWN_SPEED);
  const whole = Real.exp(read(({ taken }) => Real.log(taken[OWN_STEPS])));
  const light = read((row) => row.light);
  return whole * bound * bound * Real.pow(far / (Real.pow(10, light) * ERG), OWN_POWER);
}

export function farShareOf(heat: number): number {
  const [least, most] = FAR_HEATS;
  return !(heat >= least)
    ? FAR_STIRRED
    : FAR_STIRRED + Real.pow(10, polynomialOf(FAR_SHARE, Real.log10(Math.min(heat, most))));
}

export function fallFarOf(feed: number, depth: number): number {
  return FAR_FALL * GRAVITY * feed * depth;
}

export function outsideWindOf(light: number, edge: number): number {
  return OUTSIDE.rate * RATE * (light / OUTSIDE.light) * (edge / OUTSIDE.reach);
}

export function farHoleOf(mass: number): number {
  const { share, heat, weight } = FAR_HOLE;
  return (share * GRAVITY * mass * weight * DALTON) / (BOLTZMANN * heat);
}

export function ionizingWindOf(mass: number, photons: number): number {
  return (
    IONIZING.rate *
    RATE *
    Math.sqrt(Math.max(0, photons) / IONIZING.photons) *
    Math.sqrt(mass / IONIZING.mass)
  );
}

export function ionizingReachOf(mass: number): number {
  return (IONIZING.reach * mass) / IONIZING.mass;
}

export function blackLymanOf(heat: number): number {
  const edge = LYMAN_EDGE / (BOLTZMANN * heat);
  let sum = 0;
  for (let term = 1; term <= PLANCK_TERMS; term++) {
    sum +=
      Real.exp(-term * edge) *
      ((edge * edge) / term + (2 * edge) / (term * term) + 2 / (term * term * term));
  }
  return (
    ((2 * Math.PI) / (LIGHT_SPEED * LIGHT_SPEED)) * Real.pow((BOLTZMANN * heat) / PLANCK, 3) * sum
  );
}

function lymanOffOf(heat: number): number {
  const last = LYMAN_HEATS.length - 1;
  const offAt = (index: number) =>
    LYMAN_FLUX[index] - Real.log10(blackLymanOf(LYMAN_HEATS[index]) * SQUARE_CENTIMETRE);
  if (heat >= LYMAN_HEATS[last]) {
    return 0;
  }
  if (heat <= LYMAN_HEATS[0]) {
    return offAt(0) - LYMAN_SLOPE * (LYMAN_HEATS[0] - heat);
  }
  let index = 0;
  while (LYMAN_HEATS[index + 1] < heat) {
    index++;
  }
  const share = (heat - LYMAN_HEATS[index]) / (LYMAN_HEATS[index + 1] - LYMAN_HEATS[index]);
  return offAt(index) + share * (offAt(index + 1) - offAt(index));
}

export function lymanOf(heat: number): number {
  if (!(heat > 0)) {
    return 0;
  }
  return blackLymanOf(heat) * Real.pow(10, lymanOffOf(heat));
}
