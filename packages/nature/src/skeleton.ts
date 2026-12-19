import { mixedOf } from "./architecture.ts";
import { BANDS, PLACES, placeAt, remapped, SIZES } from "./grid.ts";
import { EARTH_CONTINENTS, HEIGHT_SHARES, heightsOf, type Laid, type Top } from "./heights.ts";
import { cumulativeOf } from "./nebula.ts";
import { EARTH_MASS, EARTH_RADIUS, YEAR } from "./physics.ts";
import { type Bed, rockBedOf } from "./pour.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";
import { putKey, recallOf, sealKey, startKey } from "./recall.ts";
import type { Vector } from "./types.ts";
import { cross, dot, normalize } from "./vector.ts";

const MEGAYEAR = 1e6 * YEAR;
const DEGREE = Math.PI / 180;
export const CONTINENTS = 6;
export const CONTINENT_RATIO = 0.7;
const TENURE = [100 * MEGAYEAR, 300 * MEGAYEAR];
const DISPERSED = [300 * MEGAYEAR, 500 * MEGAYEAR];
const GIRDLE = [70 * DEGREE, 120 * DEGREE];
const CORE_AWAY = [0, 20 * DEGREE];
const TURN = Math.PI / 2;
export const LOW_DEGREES = [0.174, 0.2025, 0.1205, 0.062];
const BAND_ROWS = 3;
const BAND_COLUMNS = 12;
const PROTO_MOST = 6;
const PROTO_STEPS = 48;
const SPREAD_PASSES = 32;
const CHAINS_KEPT = 4096;
const LIDS_KEPT = 4096;
const CYCLES_KEY = 0x5c1e;
const START_KEY = 0x5c1f;
const LOW_KEY = 0x5c20;
const SKELETON_SALT = 0x59f111f1;
const NORTH: Vector = { x: 0, y: 0, z: 1 };
const ACROSS: Vector = { x: 1, y: 0, z: 0 };
export const EARTH_LAND_BANDS = [
  0.483, 0.006, 0.029, 0.067, 0.194, 0.24, 0.23, 0.215, 0.242, 0.217, 0.239, 0.274, 0.354, 0.417,
  0.428, 0.521, 0.591, 0.471,
];

export interface Continent {
  at: Vector;
  reach: number;
  share: number;
}

export interface Skeleton {
  top: Top;
  heights: number[];
  above: number[][];
  crust: number[] | null;
  continents: Continent[];
}

interface Cycle {
  tenure: number;
  dispersed: number;
  turn: number;
  core: [angle: number, azimuth: number];
  girdle: number[];
}

const drawn = (random: Random, [least, most]: number[]) => least + (most - least) * random.next();

const sharesOf = (land: number) => {
  const weights = Array.from({ length: CONTINENTS }, (_, at) => Real.pow(CONTINENT_RATIO, at));
  const whole = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight) => (land * weight) / whole);
};

function basisOf(at: Vector): [east: Vector, north: Vector] {
  const east = normalize(cross(Math.abs(at.z) < 0.9 ? NORTH : ACROSS, at));
  return [east, cross(at, east)];
}

function headed(from: Vector, toward: Vector, angle: number): Vector {
  const [cosine, sine] = [Real.cos(angle), Real.sin(angle)];
  return normalize({
    x: cosine * from.x + sine * toward.x,
    y: cosine * from.y + sine * toward.y,
    z: cosine * from.z + sine * toward.z,
  });
}

function aimed(at: Vector, azimuth: number): Vector {
  const [east, north] = basisOf(at);
  const [cosine, sine] = [Real.cos(azimuth), Real.sin(azimuth)];
  return {
    x: cosine * north.x + sine * east.x,
    y: cosine * north.y + sine * east.y,
    z: cosine * north.z + sine * east.z,
  };
}

function azimuthOf(at: Vector, seen: Vector): number {
  const [east, north] = basisOf(at);
  return Real.atan2(dot(seen, east), dot(seen, north));
}

function apart(first: Vector, second: Vector): number {
  return Real.acos(Math.max(-1, Math.min(1, dot(first, second))));
}

function along(from: Vector, to: Vector, share: number): Vector {
  const angle = apart(from, to);
  if (angle < 1e-9) {
    return { ...from };
  }
  const bent = cross(from, to);
  const axis =
    Real.hypot(bent.x, bent.y, bent.z) > 1e-9 * Real.sin(angle) + 1e-12
      ? normalize(bent)
      : normalize(cross(from, Math.abs(from.z) < 0.9 ? NORTH : ACROSS));
  return headed(from, cross(axis, from), share * angle);
}

function cycleOf(seed: number, index: number): Cycle {
  const random = createRandom(mixedOf(seed, CYCLES_KEY, index));
  const tenure = drawn(random, TENURE);
  const dispersed = drawn(random, DISPERSED);
  const turn = random.next() < 0.5 ? TURN : -TURN;
  const core: [number, number] = [drawn(random, CORE_AWAY), 2 * Math.PI * random.next()];
  const girdle = Array.from({ length: CONTINENTS - 1 }, () => drawn(random, GIRDLE));
  return { tenure, dispersed, turn, core, girdle };
}

function spreadAzimuths(wanted: number[], widths: number[]): number[] {
  const order = wanted.map((_, at) => at).sort((first, second) => wanted[first] - wanted[second]);
  const placed = order.map((at) => wanted[at]);
  const wide = order.map((at) => widths[at]);
  for (let pass = 0; pass < SPREAD_PASSES && placed.length > 1; pass++) {
    for (let at = 0; at < placed.length; at++) {
      const next = (at + 1) % placed.length;
      const gap = (((placed[next] - placed[at]) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      const short = (wide[at] + wide[next]) / 2 - gap;
      if (short > 0) {
        placed[at] -= short / 2;
        placed[next] += short / 2;
      }
    }
  }
  const out = new Array<number>(wanted.length);
  order.forEach((at, rank) => {
    out[at] = placed[rank];
  });
  return out;
}

function gatheredAt(centre: Vector, azimuths: number[], reaches: number[]): Vector[] {
  const ring = reaches.slice(1).map((reach) => reaches[0] + reach);
  const widths = ring.map(
    (distance, at) => 2 * Real.asin(Math.min(1, Real.sin(reaches[at + 1]) / Real.sin(distance))),
  );
  const spread = spreadAzimuths(azimuths, widths);
  return [
    centre,
    ...ring.map((distance, at) => headed(centre, aimed(centre, spread[at]), distance)),
  ];
}

function awayFrom(centre: Vector, gathered: Vector[], cycle: Cycle, reaches: number[]): Vector[] {
  const [angle, azimuth] = cycle.core;
  const ring = gathered.slice(1);
  const widths = ring.map(
    (_, at) => 2 * Real.asin(Math.min(1, Real.sin(reaches[at + 1]) / Real.sin(cycle.girdle[at]))),
  );
  const spread = spreadAzimuths(
    ring.map((at) => azimuthOf(centre, at)),
    widths,
  );
  return [
    headed(gathered[0], aimed(gathered[0], azimuth), angle),
    ...ring.map((_, at) => headed(centre, aimed(centre, spread[at]), cycle.girdle[at])),
  ];
}

function turnedOf(centre: Vector, turn: number): Vector {
  const [cosine, sine] = [Real.cos(turn), Real.sin(turn)];
  return { x: cosine * centre.x - sine * centre.y, y: sine * centre.x + cosine * centre.y, z: 0 };
}

interface Epoch {
  start: number;
  cycle: Cycle;
  gathered: Vector[];
  away: Vector[];
  next: Vector;
  following: Vector[];
}

const chains = recallOf<Epoch[]>(CHAINS_KEPT);

function epochOf(
  start: number,
  cycle: Cycle,
  centre: Vector,
  gathered: Vector[],
  reaches: number[],
): Epoch {
  const away = awayFrom(centre, gathered, cycle, reaches);
  const next = turnedOf(centre, cycle.turn);
  const following = gatheredAt(
    next,
    away.slice(1).map((at) => azimuthOf(next, at)),
    reaches,
  );
  return { start, cycle, gathered, away, next, following };
}

function firstEpoch(seed: number, reaches: number[]): Epoch {
  const random = createRandom(mixedOf(seed, START_KEY));
  const longitude = 2 * Math.PI * random.next();
  const centre: Vector = { x: Real.cos(longitude), y: Real.sin(longitude), z: 0 };
  const gathered = gatheredAt(
    centre,
    reaches.slice(1).map(() => 2 * Math.PI * random.next()),
    reaches,
  );
  const cycle = cycleOf(seed, 0);
  const start = -random.next() * (cycle.tenure + cycle.dispersed);
  return epochOf(start, cycle, centre, gathered, reaches);
}

const endOf = ({ start, cycle }: Epoch) => start + cycle.tenure + cycle.dispersed;

const PLACED = sharesOf(EARTH_CONTINENTS).map((share) => Real.acos(1 - 2 * share));

function epochAt(seed: number, age: number): Epoch {
  startKey();
  putKey(seed);
  const key = sealKey();
  const chain = chains.find(key) ?? chains.keep(key, [firstEpoch(seed, PLACED)]);
  for (let last = chain[chain.length - 1]; endOf(last) <= age; last = chain[chain.length - 1]) {
    chain.push(
      epochOf(endOf(last), cycleOf(seed, chain.length), last.next, last.following, PLACED),
    );
  }
  let [low, high] = [0, chain.length - 1];
  while (low < high) {
    const middle = (low + high + 1) >> 1;
    if (chain[middle].start <= age) {
      low = middle;
    } else {
      high = middle - 1;
    }
  }
  return chain[low];
}

function placesOf(seed: number, age: number): Vector[] {
  const { start, cycle, gathered, away, following } = epochAt(seed, age);
  const broken = start + cycle.tenure;
  if (age <= broken) {
    return gathered.map((at) => ({ ...at }));
  }
  const widest = broken + cycle.dispersed / 2;
  if (age <= widest) {
    const share = (age - broken) / (widest - broken);
    return gathered.map((at, place) => along(at, away[place], share));
  }
  const share = (age - widest) / (broken + cycle.dispersed - widest);
  return away.map((at, place) => along(at, following[place], share));
}

export function lensOf(first: number, second: number, between: number): number {
  if (first <= 0 || second <= 0) {
    return 0;
  }
  const capOf = (reach: number) => 2 * Math.PI * (1 - Real.cos(reach));
  if (between >= first + second) {
    return 0;
  }
  if (between + second <= first) {
    return capOf(second);
  }
  if (between + first <= second) {
    return capOf(first);
  }
  if (between >= 2 * Math.PI - first - second) {
    return capOf(first) + capOf(second) - 4 * Math.PI;
  }
  const cosine = Real.cos(between);
  const sine = Real.sin(between);
  const [firstCos, firstSin] = [Real.cos(first), Real.sin(first)];
  const [secondCos, secondSin] = [Real.cos(second), Real.sin(second)];
  const clamp = (value: number) => Math.max(-1, Math.min(1, value));
  const firstHalf = Real.acos(clamp((secondCos - cosine * firstCos) / (sine * firstSin)));
  const secondHalf = Real.acos(clamp((firstCos - cosine * secondCos) / (sine * secondSin)));
  const corner = Real.acos(clamp((cosine - firstCos * secondCos) / (firstSin * secondSin)));
  return Math.max(
    0,
    2 * Math.PI - 2 * firstCos * firstHalf - 2 * secondCos * secondHalf - 2 * corner,
  );
}

const EDGES = Array.from(PLACES, (place) => Real.acos(-1 + (2 * place) / BANDS));

function coveredOf(continents: Continent[], pole: Vector, land: number): number[] {
  const areas = Array.from(SIZES, (size) => (4 * Math.PI * size) / BANDS);
  const covered = new Array<number>(BANDS).fill(0);
  for (const { at, reach } of continents) {
    const between = apart(at, pole);
    const above = EDGES.map((edge) => lensOf(edge, reach, between));
    for (let at = 0; at < BANDS; at++) {
      covered[at] += Math.max(0, above[at] - above[at + 1]) / areas[at];
    }
  }
  const whole = covered.reduce((sum, share, at) => sum + share * SIZES[at], 0) / BANDS;
  if (whole <= 0) {
    return covered.map(() => land);
  }
  const crust = covered.map((share) => (share * land) / whole);
  for (let round = 0; round < BANDS; round++) {
    const over = crust.reduce((sum, share, at) => sum + Math.max(0, share - 1) * SIZES[at], 0);
    if (over <= 0) {
      break;
    }
    const room = crust.reduce((sum, share, at) => sum + (share < 1 ? share * SIZES[at] : 0), 0);
    for (let at = 0; at < BANDS; at++) {
      crust[at] = crust[at] >= 1 ? 1 : crust[at] + (over * crust[at]) / room;
    }
  }
  return crust;
}

function platedAbove(crust: number[], land: number): number[][] {
  return crust.map((share) =>
    HEIGHT_SHARES.map((node) => {
      if (land <= 0 || land >= 1) {
        return node;
      }
      return node <= land
        ? (share * node) / land
        : share + ((1 - share) * (node - land)) / (1 - land);
    }),
  );
}

function legendre(degree: number, x: number): number {
  const square = x * x;
  switch (degree) {
    case 1:
      return x;
    case 2:
      return (3 * square - 1) / 2;
    case 3:
      return ((5 * square - 3) * x) / 2;
    default:
      return (35 * square * square - 30 * square + 3) / 8;
  }
}

interface Wave {
  degree: number;
  axes: Vector[];
  weights: number[];
}

function wavesOf(seed: number): Wave[] {
  const random = createRandom(mixedOf(seed, LOW_KEY));
  return LOW_DEGREES.map((share, at) => {
    const degree = at + 1;
    const axes = Array.from({ length: 2 * degree + 1 }, () => {
      const z = 2 * random.next() - 1;
      const turn = 2 * Math.PI * random.next();
      const across = Math.sqrt(1 - z * z);
      return { x: across * Real.cos(turn), y: across * Real.sin(turn), z };
    });
    const weights = axes.map(() => {
      const [one, two] = [1 - random.next(), random.next()];
      return Math.sqrt(-2 * Real.log(one)) * Real.cos(2 * Math.PI * two);
    });
    let variance = 0;
    for (let first = 0; first < axes.length; first++) {
      for (let second = 0; second < axes.length; second++) {
        variance +=
          (weights[first] * weights[second] * legendre(degree, dot(axes[first], axes[second]))) /
          (2 * degree + 1);
      }
    }
    const scale = variance > 0 ? Math.sqrt(share / variance) : 0;
    return { degree, axes, weights: weights.map((weight) => weight * scale) };
  });
}

function termsOf(waves: Wave[]): Float64Array {
  const terms = waves.flatMap(({ degree, axes, weights }) =>
    axes.flatMap((axis, at) => [degree, weights[at], axis.x, axis.y, axis.z]),
  );
  return Float64Array.from(terms);
}

function lowAt(terms: Float64Array, x: number, y: number, z: number): number {
  let sum = 0;
  for (let at = 0; at < terms.length; at += 5) {
    sum +=
      terms[at + 1] *
      legendre(terms[at], x * terms[at + 2] + y * terms[at + 3] + z * terms[at + 4]);
  }
  return sum;
}

export function lowOf(seed: number): (at: Vector) => number {
  const terms = termsOf(wavesOf(seed));
  return ({ x, y, z }) => lowAt(terms, x, y, z);
}

const RING = Array.from({ length: BAND_ROWS * BAND_COLUMNS }, (_, at) => {
  const turn = (2 * Math.PI * (at + 0.5)) / (BAND_ROWS * BAND_COLUMNS);
  return [Real.cos(turn), Real.sin(turn)];
});

function lidMade(seed: number, pole: Vector): number[][] {
  const terms = termsOf(wavesOf(seed));
  const [first, second] = basisOf(pole);
  const rest = 1 - LOW_DEGREES.reduce((sum, share) => sum + share, 0);
  const count = BAND_ROWS * BAND_COLUMNS;
  const bands = Array.from({ length: BANDS }, (_, band) => {
    let sum = 0;
    let squares = 0;
    for (let at = 0; at < count; at++) {
      const row = at % BAND_ROWS;
      const z = -1 + (placeAt(band, (row + 0.5) / BAND_ROWS) * 2) / BANDS;
      const across = Math.sqrt(1 - z * z);
      const [cosine, sine] = [across * RING[at][0], across * RING[at][1]];
      const value = lowAt(
        terms,
        cosine * first.x + sine * second.x + z * pole.x,
        cosine * first.y + sine * second.y + z * pole.y,
        cosine * first.z + sine * second.z + z * pole.z,
      );
      sum += value;
      squares += value * value;
    }
    const mean = sum / count;
    return { mean, deviation: Math.sqrt(Math.max(0, squares / count - mean * mean) + rest) };
  });
  const levels = Array.from(
    { length: PROTO_STEPS + 1 },
    (_, at) => PROTO_MOST - (2 * PROTO_MOST * at) / PROTO_STEPS,
  );
  const shares = bands.map(({ mean, deviation }) => [
    0,
    ...levels.map((level) => cumulativeOf((mean - level) / deviation)),
    1,
  ]);
  const whole = shares[0].map(
    (_, at) => shares.reduce((sum, band, index) => sum + band[at] * SIZES[index], 0) / BANDS,
  );
  return shares.map((band) =>
    HEIGHT_SHARES.map((node) => {
      if (node <= 0) {
        return 0;
      }
      if (node >= 1) {
        return 1;
      }
      let at = 0;
      while (at < whole.length - 2 && whole[at + 1] < node) {
        at++;
      }
      const span = whole[at + 1] - whole[at];
      const part = span > 0 ? (node - whole[at]) / span : 0;
      return band[at] + part * (band[at + 1] - band[at]);
    }),
  );
}

const lids = recallOf<number[][]>(LIDS_KEPT);

function lidAbove(seed: number, pole: Vector): number[][] {
  startKey();
  putKey(seed);
  putKey(pole.x);
  putKey(pole.y);
  putKey(pole.z);
  const key = sealKey();
  const made = lids.find(key) ?? lids.keep(key, lidMade(seed, pole));
  return made.map((band) => [...band]);
}

export function continentsOf(seed: number, age: number, given: number): Continent[] {
  if (!Number.isFinite(age)) {
    throw new RangeError(`The continents need a finite age, not ${age}.`);
  }
  const land = Math.min(1, Math.max(0, given));
  const shares = sharesOf(land);
  const reaches = shares.map((share) => Real.acos(1 - 2 * share));
  return placesOf(seed, age).map((at, index) => ({
    at,
    reach: reaches[index],
    share: shares[index],
  }));
}

export function skeletonOf(laid: Laid, seed: number, age: number, pole: Vector = NORTH): Skeleton {
  const { top, heights } = heightsOf(laid);
  const axis = normalize(pole);
  if (top === "plates") {
    const land = Math.min(1, Math.max(0, laid.continents));
    const continents = continentsOf(seed, age, land);
    const crust = coveredOf(continents, axis, land);
    return { top, heights, above: platedAbove(crust, land), crust, continents };
  }
  const above =
    top === "lid" ? lidAbove(seed, axis) : Array.from({ length: BANDS }, () => [...HEIGHT_SHARES]);
  return { top, heights, above, crust: null, continents: [] };
}

export function skeletonSeedOf(vigor: number): number {
  return (Math.floor(vigor * 0x7fffffff) ^ SKELETON_SALT) >>> 0;
}

export function poleOf(facing: boolean): Vector {
  return facing ? ACROSS : NORTH;
}

export function bedOf(
  mass: number,
  radius: number,
  plates: boolean,
  piped: number,
  seed: number,
  age: number,
  pole: Vector = NORTH,
): Bed {
  const axis = normalize(pole);
  const made = [seed, age, axis.x, axis.y, axis.z];
  if (!plates) {
    return rockBedOf(mass, radius, false, piped, lidAbove(seed, axis), made);
  }
  const land = Math.min(1, Math.max(0, EARTH_CONTINENTS));
  const crust = coveredOf(continentsOf(seed, age, land), axis, land);
  return rockBedOf(mass, radius, true, piped, platedAbove(crust, land), made);
}

const EARTH_LAND_MEAN =
  EARTH_LAND_BANDS.reduce((sum, share) => sum + share, 0) / EARTH_LAND_BANDS.length;

export const EARTH_BED: Bed = rockBedOf(
  EARTH_MASS,
  EARTH_RADIUS,
  true,
  0,
  platedAbove(
    remapped(EARTH_LAND_BANDS).map((share) => (share * EARTH_CONTINENTS) / EARTH_LAND_MEAN),
    EARTH_CONTINENTS,
  ),
  [Number.NaN],
);
