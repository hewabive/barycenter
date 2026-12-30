import { toDigits } from "./digits.ts";
import {
  BANDS,
  CUTS,
  coveredShare,
  faceAt,
  lineAt,
  MEAN_WIDTH,
  MIDDLES,
  SIZES,
  STEPS,
  sampleAt,
  WIDTHS,
} from "./grid.ts";
import { iceballHeats, peakOf, SLOPE_LEAST, vaporSent } from "./iceball.ts";
import { coatedShare, coatOf, coatWeight, condensingAt, liquidDense, vaporOf } from "./phases.ts";
import {
  BRIGHT_AIR,
  boilsAt,
  type Climate,
  climateOf,
  DAMP_LEAST,
  DAY,
  EARTH_AIR,
  EARTH_GRAVITY,
  EARTH_LIGHT,
  EARTH_RADIUS,
  GIGAYEAR,
  givenOff,
  gravityOf,
  heldHeat,
  holdsAny,
  ICE_CONDUCT,
  ICE_DENSE,
  ICY_SHARE,
  lightAt,
  molarOf,
  moleShareOf,
  partialOf,
  putVolatiles,
  RADIATION,
  ROCK_CREEP,
  ROCK_STORE,
  SEA_DEPTH,
  type Sent,
  seaLit,
  smooth,
  THICK_AIR,
  type Volatiles,
  WATER_STORE,
} from "./physics.ts";
import { type Bed, coverOf, DRY, overWaterOf, pouredOf, seaLaid, spreadOver } from "./pour.ts";
import { type Fallen, type Moist, rainOf } from "./rain.ts";
import * as Real from "./real.ts";
import { putKey, putKeyFlag, putKeyMaybe, putKeys, recallOf, sealKey, startKey } from "./recall.ts";
import {
  bracketedRoot,
  fixedPoint,
  type Misses,
  missedAt,
  missesAgain,
  missesSince,
  missMark,
} from "./solve.ts";
import {
  coldestBands,
  filledOf,
  groupedBands,
  LEAST_COVER,
  type Lying,
  lyingOf,
  meltingBetween,
  sealedUnder,
  shineOf,
  spansOf,
} from "./stores.ts";
import { type Bands, GASES, type Gas, type Store, type Winter } from "./types.ts";
import {
  activityOf,
  CURVE_LEAST,
  FREEZING,
  freezingOf,
  ICE_VAPOR,
  latentOf,
  saltinessOf,
  vaporRiseOf,
  waterBoiling,
  waterVapor,
} from "./vapor.ts";
import { closingOf, flyingOf, leaverOf, MELTS_FROM, type Over } from "./watercaps.ts";
import { brightWith, fittedShare, iceAlbedo, planck, type Whiteness } from "./whiteness.ts";
import { NO_SPELLS, spanOf, spelled, spellsUnder } from "./winters.ts";

export interface Lantern {
  share: number;
  lean: number;
}

export interface Sky {
  lean: number;
  stretch: number;
  year: number;
  day: number;
  facing: boolean;
  lanterns?: Lantern[];
}

export interface Place {
  sky: Sky;
  host: number;
  lent: number;
  fall: number;
  mass: number;
  radius: number;
  water: number;
  salt: number;
  bed: Bed;
  rise?: number;
  ground?: number;
  flow?: number;
  steady?: boolean;
  white?: Whiteness;
}

export interface Frost {
  sea: number[];
  cover: number[];
  snow: number[];
  veil: number;
  rime: Rime | null;
  shut?: boolean;
  settling?: number[];
}

export interface Rime {
  gas: Gas;
  shares: number[];
  bright: number;
  shine: number;
  wet: boolean;
  lift: number;
}

export interface Decking {
  sky: Sky;
  light: number;
  hue: number;
  radius: number;
  air: number;
}

export interface Margins {
  melt: number;
  through: number;
  open: number;
}

export interface Zoned {
  climate: Climate;
  shift: number;
  bands: Bands;
  winter: Winter;
  frost: Frost;
  profile: Profile;
  rain: Fallen | null;
  taken: number;
  cold: number;
  wet: number | null;
  frozen: boolean;
  laid: boolean;
  caps: number[];
  melts: boolean;
  through: boolean;
  closing: number;
  moving: Moving | null;
  margins: Margins;
}

export interface Moving {
  pace: number;
  cover: number;
  held: number;
  thaw: number;
}

interface Shape {
  count: number;
  rounds: number;
  lit: Float64Array;
  mean: Float64Array;
  real: Float64Array;
  imaginary: Float64Array;
  peak: Float64Array;
  dim: Float64Array;
  zenith: Float64Array;
  cos: Float64Array;
  sin: Float64Array;
  rises: Float64Array;
  reaches: Float64Array;
  facing: boolean;
  days: Map<number, Float64Array>;
}

const PARTS = 4;
const RING_PARTS = 24;
const PERIHELION = Math.PI / 2;
const ZENITH = 0.08;
const LAYER = [0.277, 0.2977];
const OPEN_SEA = 0.07;
const OPEN_LAND = 0.335;
const DECK_LEVEL = 0.45;
const DECK_RISE = 0.3;
const DECK_FALL = 0.15;
const DECK_MOST = 0.7;
const DECK_HEATS = [3400, 5780];
const DECK_TURN = 5 * DAY;
const DECK_TURNS = 4;
const DECK_DAYS = [3 * DAY, 64 * DAY];
export const DECK_AIR = [1e3, 2.5e4];
const BRIM_VAPOR = 1000;
export const NIGHT_APART = 2;
const MASKING = [3e5, 1e6];
export const CARRIED = 0.32;
export const EARTH_ICE = 0.0095;
const HUMID = 0.6;
const STEAMED = 0.97;
const STEAMED_NIGHT = 0.99;
const SPREAD_ROUNDS = 30;
const SPREAD_CLOSE = 1e-2;
export const MARGIN = 0.05;
const SENT_LEAST = 0.02;
const INVERSE_CLOSE = 1e-4;
const INVERSE_ROUNDS = 20;
const BRACKET_ROUNDS = 64;
const RELAX_ROUNDS = 60;
const PART_CLOSE = 1e-3;
const ALONG_CLOSE = 1e-10;
const MOST = 0.5;
const CARRY_POWERS = [0.4, -0.8, -1.2];
const [CARRY_COLUMN, CARRY_TURN, CARRY_WIDTH] = CARRY_POWERS;
const TESTED_AIR = 2e4;
const NIGHT_CARRY = 0.2;
const NIGHT_DRAG = 1.9e-3;
const WIDENING = 2;
const SHARE_ROUNDS = 60;
const SHARE_CLOSE = 1e-3;
const SHARE_PACE = 0.5;
const SHARE_LEAST = 0.2;
const SHARE_MOST = 2;
const SHARE_EVEN = 20;
const ENGINE_LINES = [0.4694716, 0.9271839];
const ENGINE_POWER = 0.6;
const STIR_CLOSE = 1e-4;
const STIR_ROUNDS = 40;
const STIR_STRIDE = 1;
const STIR_PATIENCE = BRACKET_ROUNDS / 2;
const EARTH_ENGINE = 19.75;
const EARTH_ENGINE_LIGHT = 203;
export const SEA_SALT = 35 / 965;
const GAS_CONSTANT = 8.314;
const MOLAR: Record<Gas, [heat: number, weight: number]> = {
  hydrogen: [3.5, 2.016],
  helium: [2.5, 4.003],
  methane: [4, 16.04],
  ammonia: [4, 17.03],
  water: [4.04, 18.02],
  nitrogen: [3.5, 28.01],
  oxygen: [3.5, 32],
  "carbon dioxide": [4.47, 44.01],
};
const STEAM_WEIGHT = 0.018015;
const YIELD = 1e5;
const LASTING = 1;
const INERTIA = 200;
const HOURS = [
  [-0.8611363116, 0.3478548451],
  [-0.3399810436, 0.6521451549],
  [0.3399810436, 0.6521451549],
  [0.8611363116, 0.3478548451],
];
const ACROSS = [
  [-0.9324695142, 0.1713244924],
  [-0.6612093865, 0.360761573],
  [-0.2386191861, 0.4679139346],
  [0.2386191861, 0.4679139346],
  [0.6612093865, 0.360761573],
  [0.9324695142, 0.1713244924],
];
const REACH_CLOSE = 1e-9;
const LOSS_ROUNDS = 12;
const LOSS_CLOSE = 1e-12;
const ORBIT_ROUNDS = 50;
const ORBIT_CLOSE = 1e-12;
const ROOM_STEPS = 64;
const THAW_STEPS = 16;
const MONTH = 1 / 12;
const MONTH_STEPS = 36;
const MONTH_ROUNDS = 6;
const SEASONS_KEPT = 8;
const SPAN_LEAST = 1e-5;
const EXCHANGE = 0.8;
const NEAR_POLE = [1, 0.995, 0.98];
const DARK = 0.75;
const PINNED = 1e4;
const LAID = 0.5;
const MOVING = 0.01;
export const VAPOR_STILL = 170;
const FROZEN_LEAST = 0.95;
const SCANT = 1e-9;
const FILM_LEAST = 1e-12;
const EXCHANGED = 5e-3;
const SENSED = 0.1;
const VOLATILE = 1e-2;
const STEADY = 1e-3;
const RIME_ROUNDS = 4;
const RISE_ROUNDS = 32;
const ICE_ROUNDS = 32;
const RISE_STRIDES = 128;
const RIPPLE = 0.04;
const RISE_CLOSED = 1e-5;
const RIME_CLOSE = 0.02;
const WET_BRIGHT: Partial<Record<Gas, number>> = { methane: OPEN_SEA };
const COLD_TURNS = 16;
const COLD_CLOSE = 5e-5;
const FROST_CLOSE = 1e-6;
const QUICK: Steps = { most: 4, plain: 2 };
const CAREFUL: Steps = { most: 1.5, plain: 1 };
const EVEN = 1e12;
const SETTLED = 2e-4;
const RISES = [-0.05, 0.7];
const SEASONS_STRETCH = 0.99;
const SEASONS_STEEP = 6;
const SEASONS_ROUNDS_MOST = 32;
const SAMPLES_MOST = Real.pow(
  2,
  Math.ceil(Real.log2(SEASONS_STEEP * Real.pow(1 - SEASONS_STRETCH, -1.5))),
);
const SHAPES_KEPT = 4096;
const ZONED_KEPT = 4096;
const WATER = GASES.indexOf("water");
const CARBON = GASES.indexOf("carbon dioxide");
const OXYGEN = GASES.indexOf("oxygen");

const shapes = new Map<string, { shape: Shape; misses: Misses }>();
const zonings = recallOf<Zoned>(ZONED_KEPT);
const faces = Float64Array.from(CUTS, (x) => 1 - x * x);

function daily(x: number, rise: number): number {
  const across = Math.sqrt(Math.max(0, 1 - x * x));
  const tilted = Math.sqrt(Math.max(0, 1 - rise * rise));
  const both = across * tilted;
  const cut = both === 0 ? (x * rise > 0 ? -2 : 2) : -(x * rise) / both;
  const hour = cut <= -1 ? Math.PI : cut >= 1 ? 0 : Real.acos(cut);
  return (4 / Math.PI) * (hour * x * rise + both * Real.sin(hour));
}

function eccentricOf(mean: number, stretch: number): number {
  return fixedPoint(
    { anomaly: stretch < 0.8 ? mean : Math.PI, change: Number.POSITIVE_INFINITY },
    ({ anomaly }) => {
      const change =
        (anomaly - stretch * Real.sin(anomaly) - mean) / (1 - stretch * Real.cos(anomaly));
      return { anomaly: anomaly - change, change };
    },
    ({ change }) => Math.abs(change) < ORBIT_CLOSE,
    ORBIT_ROUNDS,
    "orbit",
  ).value.anomaly;
}

const skies = new Map<number, { facing: boolean; lean: number; shape: Shape; misses: Misses }[]>();

function shapeOf(sky: Sky): Shape {
  const kept = skies.get(sky.stretch);
  if (kept !== undefined) {
    for (const entry of kept) {
      if (entry.facing === sky.facing && entry.lean === sky.lean) {
        missesAgain(entry.misses);
        return entry.shape;
      }
    }
  }
  missMark();
  const shape = shapeFor(sky);
  const entry = { facing: sky.facing, lean: sky.lean, shape, misses: missesSince() };
  if (kept !== undefined) {
    kept.push(entry);
  } else {
    if (skies.size >= SHAPES_KEPT) {
      skies.clear();
    }
    skies.set(sky.stretch, [entry]);
  }
  return shape;
}

function shapeFor(sky: Sky): Shape {
  const stretch = toDigits(Math.min(SEASONS_STRETCH, Math.max(0, sky.stretch)), 6);
  const lean = sky.facing ? 0 : toDigits(sky.lean, 6);
  const key = `${sky.facing ? 1 : 0} ${lean} ${stretch}`;
  const known = shapes.get(key);
  if (known !== undefined) {
    missesAgain(known.misses);
    return known.shape;
  }
  missMark();
  const rounds = stretch < 0.1 ? 2 : stretch < 0.3 ? 8 : stretch < 0.6 ? 16 : SEASONS_ROUNDS_MOST;
  const count = Math.max(
    4 * rounds,
    Real.pow(2, Math.ceil(Real.log2(SEASONS_STEEP * Real.pow(1 - stretch, -1.5)))),
  );
  const lit = new Float64Array(count * BANDS);
  const rises = new Float64Array(count);
  const reaches = new Float64Array(count);
  const kept = Math.sqrt(1 - stretch * stretch);
  const tilt = Real.sin(lean);
  for (let sample = 0; sample < count; sample++) {
    const anomaly = eccentricOf((2 * Math.PI * sample) / count, stretch);
    const near = 1 - stretch * Real.cos(anomaly);
    const truly =
      2 *
      Real.atan2(
        Math.sqrt(1 + stretch) * Real.sin(anomaly / 2),
        Math.sqrt(1 - stretch) * Real.cos(anomaly / 2),
      );
    const reach = kept / (near * near);
    const rise = tilt * Real.sin(truly + PERIHELION);
    rises[sample] = rise;
    reaches[sample] = reach;
    for (let band = 0; band < BANDS; band++) {
      let sum = 0;
      for (let part = 0; part < PARTS; part++) {
        const x = sampleAt(band, (part + 0.5) / PARTS);
        sum += sky.facing ? 4 * Math.max(0, x) : daily(x, rise);
      }
      lit[sample * BANDS + band] = (reach * sum) / PARTS;
    }
  }
  const mean = new Float64Array(BANDS);
  const peak = new Float64Array(BANDS);
  const dim = new Float64Array(BANDS).fill(Number.POSITIVE_INFINITY);
  const real = new Float64Array(rounds * BANDS);
  const imaginary = new Float64Array(rounds * BANDS);
  const turned = new Float64Array(rounds * count);
  const raised = new Float64Array(rounds * count);
  const cos = new Float64Array(rounds * count);
  const sin = new Float64Array(rounds * count);
  for (let round = 1; round <= rounds; round++) {
    for (let sample = 0; sample < count; sample++) {
      const angle = (2 * Math.PI * round * sample) / count;
      const at = (round - 1) * count + sample;
      turned[at] = Real.cos(angle);
      raised[at] = Real.sin(angle);
      cos[at] = 2 * turned[at];
      sin[at] = 2 * raised[at];
    }
  }
  for (let sample = 0; sample < count; sample++) {
    for (let band = 0; band < BANDS; band++) {
      const value = lit[sample * BANDS + band];
      mean[band] += value / count;
      peak[band] = Math.max(peak[band], value);
      dim[band] = Math.min(dim[band], value);
      for (let round = 1; round <= rounds; round++) {
        const at = (round - 1) * count + sample;
        real[(round - 1) * BANDS + band] += (value * turned[at]) / count;
        imaginary[(round - 1) * BANDS + band] -= (value * raised[at]) / count;
      }
    }
  }
  const zenith = new Float64Array(BANDS);
  for (let band = 0; band < BANDS; band++) {
    const x = MIDDLES[band];
    zenith[band] = sky.facing ? 1 - 1.5 * x * x : 1.5 * x * x - 0.5;
  }
  const shape = {
    count,
    rounds,
    lit,
    mean,
    real,
    imaginary,
    peak,
    dim,
    zenith,
    cos,
    sin,
    rises,
    reaches,
    facing: sky.facing,
    days: new Map<number, Float64Array>(),
  };
  if (shapes.size >= SHAPES_KEPT) {
    shapes.clear();
  }
  shapes.set(key, { shape, misses: missesSince() });
  return shape;
}

interface Ring {
  scale: number;
  lit: Float64Array;
}

const rings = new Map<number, Ring>();
const UNLENT = new Float64Array(BANDS);
const turns = Float64Array.from({ length: RING_PARTS }, (_, part) =>
  Real.cos(((part + 0.5) * Math.PI) / RING_PARTS),
);

function ringLight(x: number, lean: number): number {
  const breadth = Math.sqrt(Math.max(0, 1 - x * x));
  if (lean === 0) {
    return (4 / Math.PI) * breadth;
  }
  const along = Math.abs(x * Real.cos(lean));
  const across = breadth * Real.sin(lean);
  let sum = 0;
  for (let part = 0; part < RING_PARTS; part++) {
    const off = across * turns[part] - along;
    sum += Math.sqrt(Math.max(0, 1 - off * off));
  }
  return (4 / Math.PI) * (sum / RING_PARTS);
}

function ringOf(lean: number): Ring {
  const key = toDigits(lean, 6);
  const known = rings.get(key);
  if (known !== undefined) {
    return known;
  }
  const lit = new Float64Array(BANDS);
  let whole = 0;
  for (let band = 0; band < BANDS; band++) {
    for (let part = 0; part < PARTS; part++) {
      lit[band] += ringLight(sampleAt(band, (part + 0.5) / PARTS), key) / PARTS;
    }
    whole += (lit[band] * SIZES[band]) / BANDS;
  }
  const ring = { scale: 1 / whole, lit: lit.map((light) => light / whole) };
  if (rings.size >= SHAPES_KEPT) {
    rings.clear();
  }
  rings.set(key, ring);
  return ring;
}

function lanternsOf(sky: Sky): Lantern[] {
  return sky.lanterns ?? [{ share: 1, lean: sky.facing ? Math.PI / 2 : sky.lean }];
}

function lanternLight(sky: Sky, x: number): number {
  return lanternsOf(sky).reduce(
    (sum, { share, lean }) => sum + share * ringOf(lean).scale * ringLight(x, lean),
    0,
  );
}

export function lentBands(sky: Sky): Float64Array {
  const lit = new Float64Array(BANDS);
  for (const { share, lean } of lanternsOf(sky)) {
    const ring = ringOf(lean);
    for (let band = 0; band < BANDS; band++) {
      lit[band] += share * ring.lit[band];
    }
  }
  return lit;
}

const upper = new Float64Array(BANDS * 2);
const carried = new Float64Array(BANDS * 2);

function solve(
  links: Float64Array,
  real: Float64Array,
  imaginary: Float64Array | null,
  right: Float64Array,
  rightImaginary: Float64Array | null,
  out: Float64Array,
  outImaginary: Float64Array | null,
): void {
  let upRe = 0;
  let upIm = 0;
  let carryRe = 0;
  let carryIm = 0;
  for (let band = 0; band < BANDS; band++) {
    const below = links[band] / SIZES[band];
    const above = links[band + 1] / SIZES[band];
    const pivotRe = real[band] + below + above + below * upRe;
    const pivotIm = (imaginary?.[band] ?? 0) + below * upIm;
    const size = pivotRe * pivotRe + pivotIm * pivotIm;
    const inverseRe = pivotRe / size;
    const inverseIm = -pivotIm / size;
    const valueRe = right[band] + below * carryRe;
    const valueIm = (rightImaginary?.[band] ?? 0) + below * carryIm;
    carryRe = valueRe * inverseRe - valueIm * inverseIm;
    carryIm = valueRe * inverseIm + valueIm * inverseRe;
    upRe = -above * inverseRe;
    upIm = -above * inverseIm;
    upper[2 * band] = upRe;
    upper[2 * band + 1] = upIm;
    carried[2 * band] = carryRe;
    carried[2 * band + 1] = carryIm;
  }
  let nextRe = 0;
  let nextIm = 0;
  for (let band = BANDS - 1; band >= 0; band--) {
    const re = upper[2 * band];
    const im = upper[2 * band + 1];
    const thenRe = carried[2 * band] - (re * nextRe - im * nextIm);
    const thenIm = carried[2 * band + 1] - (re * nextIm + im * nextRe);
    nextRe = thenRe;
    nextIm = thenIm;
    out[band] = nextRe;
    if (outImaginary !== null) {
      outImaginary[band] = nextIm;
    }
  }
}

const whitenessOf = ({ hue }: Volatiles, { white }: Place): Whiteness => white ?? iceAlbedo(hue);

const DECK_SHARES = DECK_HEATS.map((heat) => planck(heat));

export interface Deck {
  deck: number;
  slow: number;
}

export const NO_DECK: Deck = { deck: 0, slow: 0 };

export function deckOf(decking: Decking): number {
  return deckingOf(decking).deck;
}

export function deckShare({ sky, radius, air }: Pick<Decking, "sky" | "radius" | "air">): number {
  if (air <= DECK_AIR[0]) {
    return 0;
  }
  const spin = sky.facing ? sky.year : sky.day;
  const turning = Real.log(spin / ((DECK_TURN * radius) / EARTH_RADIUS)) / Real.log(DECK_TURNS);
  const across = sky.facing ? 0 : Math.abs(1 / sky.day - Real.cos(sky.lean) / sky.year);
  const sunned = across > 0 ? Real.log(1 / across) : Number.POSITIVE_INFINITY;
  const slow = Math.min(
    smooth(0, 1, turning),
    smooth(Real.log(DECK_DAYS[0]), Real.log(DECK_DAYS[1]), sunned),
  );
  const aired = smooth(Real.log(DECK_AIR[0]), Real.log(DECK_AIR[1]), Real.log(air));
  return slow <= 0 ? 0 : slow * aired;
}

export function deckingOf(decking: Decking): Deck {
  const { light } = decking;
  const slow = light > 0 ? deckShare(decking) : 0;
  if (slow <= 0) {
    return NO_DECK;
  }
  const share = fittedShare(decking.hue);
  const rise =
    (DECK_RISE * Math.max(0, share - DECK_SHARES[0])) / (DECK_SHARES[1] - DECK_SHARES[0]);
  const above = Real.log(light / EARTH_LIGHT);
  const full = Math.min(
    DECK_MOST,
    DECK_LEVEL + (above >= 0 ? rise : Math.max(rise, DECK_FALL)) * above,
  );
  return { deck: slow * Math.max(0, full - BRIGHT_AIR), slow };
}

function openOf(
  sea: ArrayLike<number>,
  cover: ArrayLike<number>,
  light: ArrayLike<number>,
): number {
  let lit = 0;
  let open = 0;
  for (let band = 0; band < BANDS; band++) {
    lit += light[band] * SIZES[band];
    open += light[band] * SIZES[band] * Math.max(0, 1 - sea[band] - cover[band]);
  }
  return lit > 0 ? open / lit : 0;
}

const seaLifts = new Float64Array(BANDS);
const coverLifts = new Float64Array(BANDS);
const snowLifts = new Float64Array(BANDS);
const groundLifts = new Float64Array(BANDS);
const rimeSeaLifts = new Float64Array(BANDS);
const rimeLandLifts = new Float64Array(BANDS);
const decks = new Float64Array(BANDS);

function liftsOf(
  shape: Shape,
  zenith: number,
  brighter: number,
  albedo: Whiteness,
  kept: number,
  ground = OPEN_LAND,
): void {
  const ice = albedo[0];
  const snow = albedo[1];
  const clear = Math.sqrt(LAYER[1]);
  for (let band = 0; band < BANDS; band++) {
    const slant = ZENITH * (shape.zenith[band] - zenith) + decks[band];
    const layer = LAYER[0] + brighter + slant;
    const through = kept * Real.pow(Math.max(0, clear - brighter - slant), 2);
    seaLifts[band] = through * (seenOf(layer, ice) - seenOf(layer, OPEN_SEA));
    coverLifts[band] = through * (seenOf(layer, snow) - seenOf(layer, OPEN_SEA));
    snowLifts[band] = through * (seenOf(layer, snow) - seenOf(layer, OPEN_LAND));
    groundLifts[band] = through * (seenOf(layer, ground) - seenOf(layer, OPEN_LAND));
  }
}

function rimedLifts(
  shape: Shape,
  zenith: number,
  bright: number,
  thick: boolean,
  masked: number,
  coat: number,
): void {
  if (!thick) {
    rimeSeaLifts.fill(coat - bright);
    rimeLandLifts.fill(coat - bright);
    return;
  }
  const brighter = Math.max(bright, BRIGHT_AIR) - BRIGHT_AIR;
  const clear = Math.sqrt(LAYER[1]);
  for (let band = 0; band < BANDS; band++) {
    const slant = ZENITH * (shape.zenith[band] - zenith) + decks[band];
    const layer = LAYER[0] + brighter + slant;
    const through = masked * Real.pow(Math.max(0, clear - brighter - slant), 2);
    rimeSeaLifts[band] = through * (seenOf(layer, coat) - seenOf(layer, OPEN_SEA));
    rimeLandLifts[band] = through * (seenOf(layer, coat) - seenOf(layer, OPEN_LAND));
  }
}

function coveredLift(band: number, snowed: number, afloat: boolean): number {
  return snowed * coverLifts[band] + (afloat ? (1 - snowed) * seaLifts[band] : 0);
}

function icedLift(
  band: number,
  sea: number,
  ice: number,
  cover: number,
  snow: number,
  grounded: boolean,
  snowed = 1,
  afloat = false,
): number {
  return (
    sea * (ice * seaLifts[band] + cover * coveredLift(band, snowed, afloat)) +
    (1 - sea) * (afloat ? 1 : snowed) * snow * snowLifts[band] +
    (grounded ? (1 - sea) * (1 - snow) * groundLifts[band] : 0)
  );
}

function rimedLift(
  band: number,
  sea: number,
  ice: number,
  cover: number,
  snow: number,
  grounded: boolean,
  wet: boolean,
  snowed = 1,
  afloat = false,
): number {
  const overSea = rimeSeaLifts[band];
  const overLand = rimeLandLifts[band];
  const over = (lift: number, coat: number) => (wet ? coat : Math.max(lift, coat));
  return (
    sea *
      (ice * over(seaLifts[band], overSea) +
        cover * over(coveredLift(band, snowed, afloat), overSea) +
        (1 - ice - cover) * over(0, overSea)) +
    (1 - sea) *
      (snow * over((afloat ? 1 : snowed) * snowLifts[band], overLand) +
        (1 - snow) * over(grounded ? groundLifts[band] : 0, overLand))
  );
}

function seenOf(layer: number, ground: number): number {
  return ground / (1 - layer * ground);
}

function veilOf(brighter: number): number {
  const clear = Math.sqrt(LAYER[1]);
  return Real.pow(Math.max(0, clear - brighter) / clear, 2);
}

export function fallenOf(water: number, steam: number): number {
  return water - steam > FILM_LEAST * water ? water - steam : 0;
}

export const MOLAR_HEAT = GASES.map((gas) => MOLAR[gas][0]);
export const MOLAR_GRAMS = GASES.map((gas) => MOLAR[gas][1]);

function airHeatOf(gases: number[]): number {
  let heat = 0;
  let mass = 0;
  for (let index = 0; index < GASES.length; index++) {
    const share = gases[index] ?? 0;
    heat += (1000 * share * MOLAR_HEAT[index] * GAS_CONSTANT) / MOLAR_GRAMS[index];
    mass += share;
  }
  return mass > 0 ? heat / mass : 0;
}

export interface Dry {
  weight: number;
  warmth: number;
}

export function dryOf(gases: number[]): Dry {
  let mass = 0;
  let moles = 0;
  let heat = 0;
  for (let index = 0; index < GASES.length; index++) {
    const share = index === WATER ? 0 : (gases[index] ?? 0);
    const molar = share / MOLAR_GRAMS[index];
    mass += share;
    moles += molar;
    heat += molar * MOLAR_HEAT[index];
  }
  return moles > 0
    ? { weight: mass / moles / 1000, warmth: (heat * GAS_CONSTANT * 1000) / mass }
    : { weight: STEAM_WEIGHT, warmth: (MOLAR.water[0] * GAS_CONSTANT) / STEAM_WEIGHT };
}

function thinOf(climate: Climate): { air: number; gases: number[] } {
  const { trace } = climate;
  const thin =
    climate.air > 0 || trace === undefined ? 0 : trace.reduce((sum, part) => sum + part, 0);
  return thin > 0 && trace !== undefined
    ? { air: thin, gases: trace.map((part) => part / thin) }
    : { air: climate.air, gases: climate.gases };
}

function overOf(climate: Climate, pull: number): Over {
  const { air, gases } = thinOf(climate);
  const wet = gases[WATER] ?? 0;
  const dry = air * Math.max(0, 1 - wet);
  return {
    dry,
    weight: dryOf(gases).weight,
    carbon: dry > 0 ? ((gases[CARBON] ?? 0) * air) / dry : 0,
    pull,
  };
}

interface Damp {
  gain: number;
  air: number;
  bound: number;
  slope: number;
  held: number;
}

const spreadHeats = new Float64Array(BANDS);
const spreadStart = new Float64Array(BANDS);
const spreadStep = new Float64Array(BANDS);
const spreadEnergy = new Float64Array(BANDS);
const spreadSteep = new Float64Array(BANDS);
const spreadSlopes = new Float64Array(BANDS);
const spreadSent = new Float64Array(BANDS);
const spreadKept = new Float64Array(BANDS);
const spreadPush = new Float64Array(BANDS);
const spreadGoal = new Float64Array(BANDS);
const spreadEased = new Float64Array(BANDS);
const spreadBefore = new Float64Array(BANDS);
const dryLinks = new Float64Array(BANDS + 1);
const shared = new Float64Array(BANDS);
const vapors = new Float64Array(BANDS);
const vaporSteeps = new Float64Array(BANDS);
const drying = new Float64Array(BANDS);
let damped = false;
let energyAt = 0;
let steepAt = 1;
let vaporAt = 0;
let vaporSteepAt = 0;

function dampOf(gases: number[], air: number, mean: number, steamed: number): Damp {
  const { weight, warmth } = dryOf(gases);
  const bound = steamed * air;
  return {
    gain: (HUMID * latentOf(mean) * STEAM_WEIGHT) / (weight * warmth),
    air,
    bound,
    slope: air / Real.pow(air - bound, 2),
    held: bound / (air - bound),
  };
}

function moistened(damp: Damp, heat: number): void {
  const lasting = Math.max(heat, CURVE_LEAST);
  const vapor = waterVapor(lasting);
  const rise = (vapor * vaporRiseOf(lasting)) / lasting;
  const { gain, air, bound } = damp;
  if (vapor < bound) {
    vaporAt = (gain * vapor) / (air - vapor);
    vaporSteepAt = (gain * air * rise) / Real.pow(air - vapor, 2);
  } else {
    vaporAt = gain * (damp.held + damp.slope * (vapor - bound));
    vaporSteepAt = gain * damp.slope * rise;
  }
  energyAt = heat + vaporAt;
  steepAt = heat > CURVE_LEAST ? 1 + vaporSteepAt : 1;
}

function weighVapor(damp: Damp): void {
  for (let band = 0; band < BANDS; band++) {
    moistened(damp, spreadHeats[band]);
    vapors[band] = vaporAt;
    vaporSteeps[band] = vaporSteepAt;
  }
}

function driesBy(band: number, lost: number, held: number): number {
  const steep = held * vaporSteeps[band];
  return steep > 0 ? lost / steep : 0;
}

interface Spreading {
  mean: number;
  slope: number;
  absorbed: number;
  flow: number;
  sent: Sent | undefined;
  damp: Damp | null;
  engine: boolean;
  onward?: boolean;
}

function mirroredAt(values: Float64Array, line: number): number {
  return (lineAt(values, line) + lineAt(values, -line)) / 2;
}

function takenBetween(from: number, to: number): number {
  let sum = 0;
  for (let band = 0; band < BANDS; band++) {
    const line = Math.abs(MIDDLES[band]);
    const half = WIDTHS[band] / 2;
    const within = Math.min(line + half, to) - Math.max(line - half, from);
    sum += Math.max(0, within) * forced[band];
  }
  return sum / (2 * (to - from));
}

function engineOf(light: number): number {
  const [inner, outer] = ENGINE_LINES;
  const warm = mirroredAt(spreadHeats, inner);
  const apart = Math.abs(warm - mirroredAt(spreadHeats, outer));
  return (apart / warm) * light;
}

function emit(given: Spreading, band: number): void {
  spreadSent[band] = lightOf(given, band, spreadHeats[band]);
  spreadSlopes[band] = tiltOf(given, band, spreadHeats[band]);
}

function spreadFrom(given: Spreading): void {
  for (let band = 0; band < BANDS; band++) {
    placeBand(given, band, given.mean);
  }
}

function wholeOf({ mean, absorbed, flow, sent }: Spreading): number {
  return wholeAt(
    sent === undefined ? absorbed + flow : meanOf(shining) * sent.light(mean),
    absorbed,
    flow,
  );
}

const UNSHINING = new Float64Array(BANDS).fill(1);

function sentLinear(mean: number, slope: number, balance: number): Sent {
  return { light: (heat) => balance + slope * (heat - mean), slope: () => slope };
}

function wholeAt(balance: number, absorbed: number, flow: number): number {
  return absorbed > 0 ? Math.max(0, balance - flow) / absorbed : 0;
}

function heldUnder(given: Spreading, band: number, brightest: number, whole: number): number {
  const { mean, absorbed, flow, sent } = given;
  const brought = spreadSent[band] - whole * forced[band] - flow;
  const light = whole * brightest + flow + Math.max(0, brought);
  const held = heatSending(given, band, light);
  const balance = absorbed + flow;
  return sent === undefined && balance > 0
    ? Math.min(held, mean * Real.pow(light / balance, 0.25))
    : held;
}

function settle(given: Spreading, band: number, goal: number, close = INVERSE_CLOSE): void {
  let steep = spreadSteep[band];
  let last = Number.NaN;
  let lastLack = Number.NaN;
  const slopeAt = (heat: number, lack: number) => {
    const secant = (lastLack - lack) / (heat - last);
    last = heat;
    lastLack = lack;
    return secant > 0 && Number.isFinite(secant) ? secant : steep;
  };
  spreadHeats[band] = bracketedRoot(
    (heat) => {
      if (given.damp === null) {
        energyAt = heat;
      } else {
        moistened(given.damp, heat);
      }
      steep = steepAt;
      spreadEnergy[band] = energyAt;
      spreadSteep[band] = steepAt;
      return goal - energyAt;
    },
    0,
    Number.POSITIVE_INFINITY,
    close,
    null,
    {
      start: spreadHeats[band],
      known: goal - spreadEnergy[band],
      step: (heat, lack) => Math.max(heat / 2, heat + lack / slopeAt(heat, lack)),
      most: INVERSE_ROUNDS,
    },
  ).tried;
  emit(given, band);
}

function lightOf(
  { mean, slope, absorbed, flow, sent }: Spreading,
  band: number,
  heat: number,
): number {
  return sent === undefined
    ? absorbed + flow + slope * (heat - mean)
    : shining[band] * sent.light(heat);
}

function heatSending(given: Spreading, band: number, light: number): number {
  const { sent } = given;
  const flat = (heat: number) => sent !== undefined && !(sent.slope(heat) > 0);
  const low = fixedPoint(
    given.mean,
    (heat) => heat / 2,
    (heat) => !(lightOf(given, band, heat) > light),
    BRACKET_ROUNDS,
    "sending",
  ).value;
  const high = fixedPoint(
    given.mean,
    (heat) => 2 * heat,
    (heat) => !(lightOf(given, band, heat) < light) || flat(heat),
    BRACKET_ROUNDS,
    "sending",
  ).value;
  if (sent !== undefined && lightOf(given, band, high) < light && flat(high)) {
    return peakOf(sent, Math.min(low, high / 2), high);
  }
  return bracketedRoot(
    (heat) => (lightOf(given, band, heat) < light ? 1 : -1),
    low,
    high,
    INVERSE_CLOSE,
    "sending",
    { most: BRACKET_ROUNDS },
  ).value;
}

function heatsSending(given: Spreading, least: number, most: number): [number, number] {
  let low = Number.POSITIVE_INFINITY;
  let high = Number.NEGATIVE_INFINITY;
  for (let band = 0; band < BANDS; band++) {
    if (shining.indexOf(shining[band]) === band) {
      low = Math.min(low, heatSending(given, band, least));
      high = Math.max(high, heatSending(given, band, most));
    }
  }
  return [low, high];
}

function energize(damp: Damp | null, heat: number): void {
  if (damp === null) {
    energyAt = heat;
    steepAt = 1;
  } else {
    moistened(damp, heat);
  }
}

function lackOf(given: Spreading, band: number, supply: number, heat: number): number {
  const size = SIZES[band];
  const below = band > 0 ? (links[band] / size) * (energyAt - spreadEnergy[band - 1]) : 0;
  const above =
    band < BANDS - 1 ? (links[band + 1] / size) * (energyAt - spreadEnergy[band + 1]) : 0;
  return supply - lightOf(given, band, heat) - below - above;
}

function tiltOf({ slope, sent }: Spreading, band: number, heat: number): number {
  return sent === undefined
    ? slope
    : shining[band] * Math.max((SLOPE_LEAST * sent.light(heat)) / heat, sent.slope(heat));
}

function closedBands(given: Spreading, whole: number): boolean {
  const { slope, sent } = given;
  let stands = true;
  let up = 0;
  for (let band = 0; band < BANDS; band++) {
    const heat = spreadHeats[band];
    energize(given.damp, heat);
    spreadKept[band] = (sent === undefined ? slope : shining[band] * sent.slope(heat)) / steepAt;
    spreadPush[band] = lackOf(given, band, forced[band] * whole + given.flow, heat);
    const [below, above] = [links[band] / SIZES[band], links[band + 1] / SIZES[band]];
    const pivot = spreadKept[band] + below + above + below * up;
    stands = stands && pivot > 0;
    up = -above / pivot;
  }
  for (let band = 0; !stands && band < BANDS; band++) {
    spreadKept[band] = tiltOf(given, band, spreadHeats[band]) / spreadSteep[band];
  }
  solve(links, spreadKept, null, spreadPush, null, spreadGoal, null);
  return (
    stands && spreadGoal.every((step, band) => Math.abs(step / spreadSteep[band]) <= SPREAD_CLOSE)
  );
}

function rootWithin(
  lack: (at: number) => number,
  fall: (at: number) => number,
  low: number,
  high: number,
  start: number,
  boiling: number,
): number {
  return bracketedRoot(lack, low, high, INVERSE_CLOSE, "root", {
    start,
    most: BRACKET_ROUNDS,
    step: (at, missing) => {
      const step = at + missing / fall(at);
      return (at - boiling) * (step - boiling) < 0 ? Number.NaN : step;
    },
  }).value;
}

function placeBand(given: Spreading, band: number, heat: number): void {
  energize(given.damp, heat);
  spreadHeats[band] = heat;
  spreadEnergy[band] = energyAt;
  spreadSteep[band] = steepAt;
  emit(given, band);
}

function relaxBands(given: Spreading, whole: number): boolean {
  for (let band = 0; band < BANDS; band++) {
    placeBand(given, band, heatSending(given, band, forced[band] * whole + given.flow));
  }
  const coldest = coldestSending(given, whole);
  const along = (part: number) => {
    for (let band = 0; band < BANDS; band++) {
      const goal = spreadStart[band] + part * spreadStep[band];
      if (goal > coldest.energy) {
        settle(given, band, goal, ALONG_CLOSE);
      } else {
        placeBand(given, band, coldest.heat);
      }
    }
    let push = 0;
    for (let band = 0; band < BANDS; band++) {
      const heat = spreadHeats[band];
      energize(given.damp, heat);
      push +=
        SIZES[band] *
        spreadStep[band] *
        lackOf(given, band, forced[band] * whole + given.flow, heat);
    }
    return push;
  };
  const stride = () => {
    spreadStart.set(spreadEnergy);
    spreadStep.set(spreadGoal);
    along(bracketedRoot(along, 0, 1, PART_CLOSE, null, { start: 1, most: BRACKET_ROUNDS }).value);
    return null;
  };
  return fixedPoint(null, stride, () => closedBands(given, whole), RELAX_ROUNDS, null).converged;
}

function linkFaces(transport: number): void {
  links[0] = 0;
  links[BANDS] = 0;
  for (let face = 1; face < BANDS; face++) {
    links[face] = (transport * faces[face]) / (STEPS[face] * MEAN_WIDTH);
  }
}

export interface Spread {
  forced: readonly number[];
  mean: number;
  slope: number;
  flow: number;
  sent: Sent | undefined;
  gases: number[];
  air: number;
  transport: number;
}

function spreadingOf(given: Spread): Spreading {
  forced.set(given.forced);
  shining.fill(1);
  linkFaces(given.transport);
  const spreading = {
    mean: given.mean,
    slope: given.slope,
    absorbed: meanOf(forced),
    flow: given.flow,
    sent: given.sent,
    damp: dampOf(given.gases, given.air, given.mean, STEAMED),
    engine: true,
  };
  spreadHeat(spreading);
  return spreading;
}

export function spreadBands(given: Spread): number[] {
  spreadingOf(given);
  return listOf(spreadHeats);
}

export function heldBands(given: Spread, brightest: ArrayLike<number>): number[] {
  const spreading = spreadingOf(given);
  const whole = wholeOf(spreading);
  return Array.from({ length: BANDS }, (_, band) =>
    heldUnder(spreading, band, brightest[band], whole),
  );
}

interface Coldest {
  heat: number;
  energy: number;
}

const UNBOUNDED: Coldest = { heat: 0, energy: Number.NEGATIVE_INFINITY };

function coldestSending(given: Spreading, whole: number): Coldest {
  let least = Number.POSITIVE_INFINITY;
  for (let band = 0; band < BANDS; band++) {
    least = Math.min(least, forced[band] * whole + given.flow);
  }
  const [heat] = heatsSending(given, least, least);
  energize(given.damp, heat);
  return { heat, energy: energyAt };
}

function bandsAt(given: Spreading, whole: number, stirring: number): boolean {
  for (let face = 1; face < BANDS; face++) {
    links[face] = dryLinks[face] * stirring;
  }
  let coldest = UNBOUNDED;
  let turning = false;
  fixedPoint(
    Number.POSITIVE_INFINITY,
    (_, round) => {
      for (let band = 0; band < BANDS; band++) {
        const held = spreadSlopes[band] / spreadSteep[band];
        spreadKept[band] = held;
        spreadPush[band] =
          forced[band] * whole + given.flow - spreadSent[band] + held * spreadEnergy[band];
      }
      solve(links, spreadKept, null, spreadPush, null, spreadGoal, null);
      if (coldest === UNBOUNDED && spreadGoal.some((goal) => goal <= 0)) {
        coldest = coldestSending(given, whole);
      }
      let moved = 0;
      turning = round > 1 && (SPREAD_ROUNDS - round) % 2 === 1;
      for (let band = 0; band < BANDS; band++) {
        const before = spreadHeats[band];
        if (spreadGoal[band] < coldest.energy) {
          placeBand(given, band, coldest.heat);
        } else {
          settle(given, band, spreadGoal[band]);
        }
        moved = Math.max(moved, Math.abs(spreadHeats[band] - before));
        turning = turning && spreadHeats[band] === spreadBefore[band];
        spreadBefore[band] = before;
      }
      return moved;
    },
    (moved) => turning || moved <= SPREAD_CLOSE,
    SPREAD_ROUNDS,
    null,
  );
  return closedBands(given, whole) || relaxBands(given, whole);
}

function stirredAt(given: Spreading, whole: number, light: number): boolean {
  let closed = true;
  let least = Number.POSITIVE_INFINITY;
  const missOf = (at: number) => {
    closed = bandsAt(given, whole, Real.exp(at));
    if (!closed) {
      return Number.POSITIVE_INFINITY;
    }
    least = Math.min(least, at);
    const goal = engineOf(light) / EARTH_ENGINE;
    return goal > 0 ? ENGINE_POWER * Real.log(goal) - at : Number.NEGATIVE_INFINITY;
  };
  const first = ENGINE_POWER * Real.log(light / EARTH_ENGINE_LIGHT);
  const begun = missOf(first);
  if (begun === Number.NEGATIVE_INFINITY) {
    return true;
  }
  const marched = fixedPoint(
    { at: first, miss: begun, other: first, otherMiss: begun },
    ({ at, miss }, round) => {
      const hurried = Real.pow(2, round - STIR_PATIENCE) * miss;
      const next =
        at +
        (round < STIR_PATIENCE
          ? Math.min(STIR_STRIDE, miss)
          : Math.max(-STIR_STRIDE, Math.min(STIR_STRIDE, hurried)));
      return { at: next, miss: missOf(next), other: at, otherMiss: miss };
    },
    ({ miss, otherMiss }, before) =>
      Math.abs(miss) <= STIR_CLOSE || (before !== null && !(miss * otherMiss > 0)),
    BRACKET_ROUNDS,
    "stirring",
  ).value;
  const { at, miss } = marched;
  if (!(miss * marched.otherMiss < 0) || Math.abs(miss) <= STIR_CLOSE) {
    return closed;
  }
  let { other, otherMiss } = marched;
  let last = at;
  let lastMiss = miss;
  let side = 0;
  const lackOf = (stirring: number) => {
    const lack = missOf(stirring);
    return Math.abs(lack) <= STIR_CLOSE ? 0 : lack;
  };
  bracketedRoot(lackOf, Math.min(at, other), Math.max(at, other), STIR_CLOSE, "stirring", {
    start: at,
    known: miss,
    most: STIR_ROUNDS,
    step: (now, nowMiss) => {
      if (now !== last) {
        if (nowMiss * lastMiss > 0) {
          otherMiss = side === -1 ? otherMiss / 2 : otherMiss;
          side = -1;
        } else {
          other = last;
          otherMiss = lastMiss;
          side = 1;
        }
        last = now;
        lastMiss = nowMiss;
      }
      return Number.isFinite(nowMiss) && Number.isFinite(otherMiss)
        ? (other * nowMiss - now * otherMiss) / (nowMiss - otherMiss)
        : (now + other) / 2;
    },
  });
  return closed || bandsAt(given, whole, Real.exp(least));
}

function spreadHeat(given: Spreading): void {
  const { damp } = given;
  const whole = wholeOf(given);
  spreadFrom(given);
  dryLinks.set(links);
  const light = given.engine ? takenBetween(ENGINE_LINES[0], ENGINE_LINES[1]) : 0;
  if (!(light > 0 ? stirredAt(given, whole, light) : bandsAt(given, whole, 1))) {
    missedAt("relax");
  }
  damped = damp !== null;
  if (damp === null) {
    return;
  }
  weighVapor(damp);
  for (let band = 0; band < BANDS; band++) {
    const below = band > 0 ? links[band] : 0;
    const above = band + 1 < BANDS ? links[band + 1] : 0;
    const lost =
      (below > 0 ? below * (vapors[band] - vapors[band - 1]) : 0) +
      (above > 0 ? above * (vapors[band] - vapors[band + 1]) : 0);
    drying[band] = driesBy(band, lost, below + above);
  }
  for (let face = 1; face < BANDS; face++) {
    const apart = spreadHeats[face] - spreadHeats[face - 1];
    links[face] *=
      Math.abs(apart) > SPREAD_CLOSE
        ? (spreadEnergy[face] - spreadEnergy[face - 1]) / apart
        : (spreadSteep[face] + spreadSteep[face - 1]) / 2;
  }
}

interface Shared extends Spreading {
  plain: number;
  reach: number;
}

interface Nightward {
  plain: number;
  reach: number;
  sent: Sent;
}

function nightwardOf(
  climate: Climate,
  pull: number,
  radius: number,
  absorbed: number,
): Nightward | null {
  const { air, gases, passed } = climate;
  if (!(air > 0 && passed > 0 && absorbed > 0)) {
    return null;
  }
  const depth = 2 * (1 / passed - 1);
  const constant = GAS_CONSTANT / dryOf(gases).weight;
  const stirred = Real.cbrt((constant * air * air * depth) / (NIGHT_DRAG * RADIATION * absorbed));
  return {
    plain: ((NIGHT_CARRY * constant) / (WIDENING * pull * radius)) * stirred,
    reach: 1 / (1 + Real.exp(-depth)),
    sent: climate.sent ?? {
      light: (heat) => passed * givenOff(heat),
      slope: (heat) => 4 * passed * RADIATION * Real.pow(heat, 3),
    },
  };
}

interface Pooled {
  pace: number;
  grounded: number;
  common: number;
}

function leverOf({ pace, grounded, common }: Pooled, energy: number): number {
  return pace * (energy < common ? grounded : 1);
}

function pooledLack(given: Shared, pooled: Pooled, band: number, heat: number): number {
  return (
    shared[band] -
    lightOf(given, band, heat) -
    leverOf(pooled, energyAt) * (energyAt - pooled.common)
  );
}

function pooledFall(given: Shared, pooled: Pooled, band: number, heat: number): number {
  return tiltOf(given, band, heat) + leverOf(pooled, energyAt) * steepAt;
}

function pooledClosed(given: Shared, pooled: Pooled): boolean {
  let own = 0;
  let tied = 0;
  for (let band = 0; band < BANDS; band++) {
    const heat = spreadHeats[band];
    energize(given.damp, heat);
    const kept = pooledFall(given, pooled, band, heat) / steepAt;
    spreadKept[band] = kept;
    spreadEased[band] = leverOf(pooled, energyAt);
    spreadPush[band] = pooledLack(given, pooled, band, heat);
    own += SIZES[band] * (energyAt - pooled.common + spreadPush[band] / kept);
    tied += (SIZES[band] * spreadEased[band]) / kept;
  }
  const ahead = own / (BANDS - tied);
  return spreadPush.every((lack, band) => {
    const step = (lack + spreadEased[band] * ahead) / spreadKept[band];
    return Math.abs(step / spreadSteep[band]) <= SPREAD_CLOSE;
  });
}

function poolBands(given: Shared, pace: number, grounded: number): number {
  const { damp } = given;
  const least = shared.reduce((low, light) => Math.min(low, light), Number.POSITIVE_INFINITY);
  const most = highestOf(shared);
  const [low, high] = heatsSending(given, least, most);
  const boiling = damp === null ? Number.POSITIVE_INFINITY : waterBoiling(damp.bound);
  const aheadOf = (common: number): number => {
    const pooled = { pace, grounded, common };
    for (let band = 0; band < BANDS; band++) {
      const lack = (heat: number) => {
        energize(damp, heat);
        return pooledLack(given, pooled, band, heat);
      };
      const fall = (heat: number) => {
        energize(damp, heat);
        return pooledFall(given, pooled, band, heat);
      };
      const start = Math.max(low, Math.min(high, spreadHeats[band]));
      placeBand(given, band, rootWithin(lack, fall, low, high, start, boiling));
    }
    return meanOf(spreadEnergy) - common;
  };
  const step = (common: number, ahead: number): number => {
    const pooled = { pace, grounded, common };
    let followed = 0;
    for (let band = 0; band < BANDS; band++) {
      const heat = spreadHeats[band];
      energize(damp, heat);
      const drawn = leverOf(pooled, energyAt) * steepAt;
      followed += (SIZES[band] * drawn) / pooledFall(given, pooled, band, heat) / BANDS;
    }
    return common + ahead / (1 - followed);
  };
  energize(damp, low);
  const coldest = energyAt;
  energize(damp, high);
  return bracketedRoot(aheadOf, coldest, energyAt, INVERSE_CLOSE, "sharing", {
    start: meanOf(spreadEnergy),
    most: BRACKET_ROUNDS,
    step,
  }).tried;
}

export interface Sharing extends Omit<Spread, "transport"> {
  plain: number;
  reach: number;
}

export function sharedBands(given: Sharing): number[] {
  const { mean, slope, flow, sent, gases, air, plain, reach } = given;
  forced.set(given.forced);
  shining.fill(1);
  const damp = dampOf(gases, air, mean, STEAMED_NIGHT);
  const absorbed = meanOf(forced);
  shareHeat({ mean, slope, absorbed, flow, sent, damp, engine: false, plain, reach });
  return listOf(spreadHeats);
}

let paceLast = 0;
let groundedLast = 0;

function shareHeat(given: Shared): void {
  const { slope, absorbed, flow, damp, plain, reach, onward = false } = given;
  const whole = wholeOf(given);
  for (let band = 0; band < BANDS; band++) {
    shared[band] = forced[band] * whole + flow;
  }
  if (!onward) {
    spreadFrom(given);
  }
  let common = spreadEnergy[0];
  let pace = onward ? paceLast : plain * slope;
  let grounded = onward ? groundedLast : reach;
  const held = plain * slope;
  const [least, most] = [SHARE_LEAST * held, SHARE_MOST * held];
  const paced = (): number => {
    const apart = common - spreadEnergy[0];
    const warmer = meanOf(spreadHeats) - spreadHeats[0];
    const moist = damp === null || !(warmer > 0 && apart > warmer) ? 1 : apart / warmer;
    grounded = 1 - (1 - reach) / moist;
    const ratio = plain * moist;
    const brought = Math.min(1, (pace * apart) / absorbed);
    const turn = brought > 0 ? (ratio * (1 - brought)) / brought : 1;
    const eased = pace * Real.pow(Math.max(0.2, Math.min(5, turn)), SHARE_PACE);
    return ratio > SHARE_EVEN ? held : Math.max(least, Math.min(most, eased));
  };
  const round = () => {
    let own = 0;
    let tied = 0;
    for (let band = 0; band < BANDS; band++) {
      const held = spreadSlopes[band] / spreadSteep[band];
      const lever = pace * (spreadEnergy[band] < common ? grounded : 1);
      spreadKept[band] = held + lever;
      spreadEased[band] = lever;
      spreadPush[band] = shared[band] - spreadSent[band] + held * spreadEnergy[band];
      own += (SIZES[band] * spreadPush[band]) / spreadKept[band];
      tied += (SIZES[band] * lever) / spreadKept[band];
    }
    common = own / (BANDS - tied);
    let moved = 0;
    for (let band = 0; band < BANDS; band++) {
      const before = spreadHeats[band];
      const goal = (spreadPush[band] + spreadEased[band] * common) / spreadKept[band];
      settle(given, band, goal);
      moved = Math.max(moved, Math.abs(spreadHeats[band] - before));
    }
    const last = pace;
    pace = paced();
    return (
      moved <= SPREAD_CLOSE &&
      Math.abs(pace - last) <= SHARE_CLOSE * last &&
      pooledClosed(given, { pace, grounded, common })
    );
  };
  const quick = fixedPoint(false, round, (settled) => settled, SHARE_ROUNDS, null);
  if (!quick.converged) {
    spreadFrom(given);
    grounded = reach;
    const alike = (now: number, last: number | null) =>
      last !== null && Math.abs(now - last) <= SHARE_CLOSE * last;
    const lacking = (at: number): number => {
      pace = at;
      let next = at;
      const pooled = (share: number): number => {
        common = poolBands(given, at, share);
        next = paced();
        return grounded;
      };
      fixedPoint(grounded, pooled, alike, SHARE_ROUNDS, "sharing");
      return alike(next, at) ? 0 : next - at;
    };
    bracketedRoot(lacking, least, most, SHARE_CLOSE * least, "sharing", {
      start: held,
      step: (at, lack) => at + lack,
    });
  }
  paceLast = pace;
  groundedLast = grounded;
  damped = damp !== null;
  if (damp !== null) {
    weighVapor(damp);
    let vapor = 0;
    let levers = 0;
    for (let band = 0; band < BANDS; band++) {
      const lever = SIZES[band] * (spreadEnergy[band] < common ? grounded : 1);
      vapor += lever * vapors[band];
      levers += lever;
    }
    for (let band = 0; band < BANDS; band++) {
      drying[band] = driesBy(band, vapors[band] - vapor / levers, 1);
    }
  }
  sharedLinks();
}

function sharedLinks(): void {
  let carried = 0;
  let last = 0;
  for (let face = BANDS - 1; face > 0; face--) {
    carried += (shared[face] - spreadSent[face]) * SIZES[face];
    const apart = spreadHeats[face] - spreadHeats[face - 1];
    if (apart > SPREAD_CLOSE || last === 0) {
      last = Math.max(0, carried / Math.max(apart, SPREAD_CLOSE));
    }
    links[face] = last;
  }
}

let earthHeat = 0;

export function carriedOf(
  gases: number[],
  air: number,
  pull: number,
  radius: number,
  turning: number,
): number {
  earthHeat ||= airHeatOf(
    GASES.map(
      (gas, index) =>
        (gas === "nitrogen" ? 0.79 : gas === "oxygen" ? 0.21 : 0) * MOLAR_GRAMS[index],
    ),
  );
  return (
    CARRIED *
    (airHeatOf(gases) / earthHeat) *
    Real.pow(Math.max(air, TESTED_AIR) / pull / (EARTH_AIR / EARTH_GRAVITY), CARRY_COLUMN) *
    Math.min(1, air / TESTED_AIR) *
    Real.pow(turning, CARRY_TURN) *
    Real.pow(radius / EARTH_RADIUS, CARRY_WIDTH)
  );
}

function floorOf(gases: number[], air: number): number {
  const most = gases.findIndex((_, index) => index !== WATER && moleShareOf(gases, index) > MOST);
  return most < 0 ? 0 : condensingAt(GASES[most], partialOf({ gases, air }, most));
}

function warmestQuarter(series: Float64Array, count: number, band: number, stride = BANDS): number {
  const span = Math.max(1, Math.round(count / 4));
  let sum = 0;
  for (let sample = 0; sample < span; sample++) {
    sum += series[sample * stride + band];
  }
  let most = sum;
  for (let sample = 0; sample < count; sample++) {
    sum += series[((sample + span) % count) * stride + band] - series[sample * stride + band];
    most = Math.max(most, sum);
  }
  return most / span;
}

const [, ICE_COLD, ICE_LOG, ICE_LINEAR] = ICE_VAPOR;

const SUBLIMATION = ICE_VAPOR[0] + 0.5 * Real.log(STEAM_WEIGHT / (2 * Math.PI * GAS_CONSTANT));

const LOSS_TURN =
  (ICE_LOG - 0.5 + Math.sqrt(Real.pow(ICE_LOG - 0.5, 2) + 4 * ICE_LINEAR * ICE_COLD)) /
  (2 * ICE_LINEAR);
const LOSS_MOST = 0.999 * LOSS_TURN;

function sublimatedOf(heat: number): number {
  const at = Math.max(1, Math.min(LOSS_TURN, heat));
  return Real.exp(SUBLIMATION - ICE_COLD / at + (ICE_LOG - 0.5) * Real.log(at) - ICE_LINEAR * at);
}

function dayOf(shape: Shape, line: number): Float64Array {
  const known = shape.days.get(line);
  if (known !== undefined) {
    return known;
  }
  const width = HOURS.length + 1;
  const day = new Float64Array(shape.count * width);
  for (let sample = 0; sample < shape.count; sample++) {
    const rise = shape.rises[sample];
    const both = Math.sqrt(Math.max(0, 1 - line * line) * Math.max(0, 1 - rise * rise));
    const cut = both === 0 ? 2 : -(line * rise) / both;
    const lit = cut <= -1 ? Math.PI : cut >= 1 ? 0 : Real.acos(cut);
    const mean = (lit * line * rise + both * Real.sin(lit)) / Math.PI;
    if (lit > 0 && mean > 0) {
      day[sample * width] = lit / Math.PI;
      HOURS.forEach(([node], at) => {
        const hour = (lit * (node + 1)) / 2;
        day[sample * width + 1 + at] = Math.max(0, line * rise + both * Real.cos(hour)) / mean;
      });
    }
  }
  shape.days.set(line, day);
  return day;
}

function dailyLoss(
  day: Float64Array,
  sample: number,
  heat: number,
  dark: number,
  pace: number,
): number {
  const width = HOURS.length + 1;
  const shone = day[sample * width];
  if (shone === 0) {
    return sublimatedOf(heat);
  }
  const lag = (INERTIA * Math.sqrt(pace)) / (4 * RADIATION * Real.pow(heat, 3));
  const swing = 1 / Math.sqrt(1 + Math.SQRT2 * lag + lag * lag);
  const least = Real.pow(Math.min(dark, heat), 4);
  const lit = Real.pow(heat, 4) - least;
  let sum = 0;
  for (let at = 0; at < HOURS.length; at++) {
    const shine = day[sample * width + 1 + at];
    const fourth = least + lit * (1 - swing + swing * shine);
    sum += HOURS[at][1] * sublimatedOf(Math.sqrt(Math.sqrt(fourth)));
  }
  const night = sublimatedOf(Math.sqrt(Math.sqrt(least + lit * (1 - swing))));
  return (1 - shone) * night + (shone / 2) * sum;
}

const columnLight = new Float64Array(SAMPLES_MOST);

function columnSeries(
  shape: Shape,
  line: number,
  place: Place,
  taken: number,
  warming: number,
  own: number,
  floor: number,
  store: number,
  turn: number,
  out: Float64Array,
): void {
  const { count, rounds } = shape;
  let mean = 0;
  let peak = 0;
  let dim = Number.POSITIVE_INFINITY;
  for (let sample = 0; sample < count; sample++) {
    const light =
      shape.reaches[sample] *
      (shape.facing ? 4 * Math.max(0, line) : daily(line, shape.rises[sample]));
    columnLight[sample] = light;
    mean += light / count;
    peak = Math.max(peak, light);
    dim = Math.min(dim, light);
  }
  const side = place.lent > 0 ? lanternLight(place.sky, line) : 0;
  const shine = (light: number) => (place.host * light + place.lent * side + place.fall) / 4;
  const heldAt = (light: number) => heldHeat(warming * taken * shine(light) + own);
  const middle = Math.max(floor, heldAt(mean));
  const top = Math.max(middle, heldAt(peak));
  const bottom = Math.max(floor, heldAt(dim));
  const held = (4 * RADIATION * Real.pow(middle, 3)) / warming;
  const push = (taken * place.host) / 4 / count;
  out.fill(middle, 0, count);
  for (let round = 1; round <= rounds; round++) {
    const wave = (round - 1) * count;
    let pushRe = 0;
    let pushIm = 0;
    for (let sample = 0; sample < count; sample++) {
      pushRe += (push * columnLight[sample] * shape.cos[wave + sample]) / 2;
      pushIm -= (push * columnLight[sample] * shape.sin[wave + sample]) / 2;
    }
    const kept = round * turn * store;
    const size = held * held + kept * kept;
    const re = (pushRe * held + pushIm * kept) / size;
    const im = (pushIm * held - pushRe * kept) / size;
    for (let sample = 0; sample < count; sample++) {
      out[sample] += re * shape.cos[wave + sample] - im * shape.sin[wave + sample];
    }
  }
  for (let sample = 0; sample < count; sample++) {
    out[sample] = Math.max(bottom, Math.min(top, out[sample]));
  }
}

function spreadOf(middle: number, reach: number, toward: number, across: number): number {
  const low = Math.sqrt(reach - Math.min(reach, toward));
  const high = Math.sqrt(reach);
  let sum = 0;
  for (const [node, weight] of ACROSS) {
    const along = low + ((high - low) * (node + 1)) / 2;
    sum += weight * 2 * along * along * Real.cos(middle + across * (reach - along * along));
  }
  return ((high - low) / 2) * sum;
}

interface Caps {
  spans: number[];
  room: number;
  mobile: number;
  blown: number;
  thaw: number;
}

function valueAt(lines: number[], values: number[], line: number): number {
  let at = 1;
  while (at < lines.length - 1 && lines[at] < line) {
    at += 1;
  }
  const part = (line - lines[at - 1]) / (lines[at] - lines[at - 1]);
  return values[at - 1] + (values[at] - values[at - 1]) * Math.max(0, Math.min(1, part));
}

function roomOf(
  meltingAt: (line: number) => number,
  middle: number,
  reach: number,
  [below, above]: [number, number],
  radius: number,
  pull: number,
): number {
  const step = (above - below) / ROOM_STEPS;
  let volume = 0;
  for (let at = 0; at < ROOM_STEPS; at++) {
    const place = below + (at + 0.5) * step;
    const away = Math.max(0, reach - Math.abs(place - middle));
    const flowing = Math.sqrt((2 * YIELD * radius * away) / (ICE_DENSE * pull));
    const thick = Math.min(flowing, meltingAt(Real.sin(place)));
    volume += thick * 2 * Math.PI * Real.pow(radius, 2) * Real.cos(place) * step;
  }
  return volume * ICE_DENSE;
}

function cappedOf(
  lines: number[],
  losses: number[],
  margins: number[],
  mirrored: boolean,
  water: number,
  radius: number,
  pull: number,
  melting: number[],
  thawing: number[],
  blowing: number[],
): Caps {
  let cold = -1;
  for (let at = 0; at < lines.length; at++) {
    if (margins[at] >= 0 && (cold < 0 || losses[at] < losses[cold])) {
      cold = at;
    }
  }
  if (cold < 0) {
    return { spans: [], room: 0, mobile: water, blown: 0, thaw: 0 };
  }
  const crossing = (from: number, to: number) =>
    lines[from] + ((lines[to] - lines[from]) * margins[from]) / (margins[from] - margins[to]);
  let low = cold;
  while (low > 0 && margins[low - 1] >= 0) {
    low -= 1;
  }
  let high = cold;
  while (high < lines.length - 1 && margins[high + 1] >= 0) {
    high += 1;
  }
  const above = Real.asin(high === lines.length - 1 ? lines[high] : crossing(high, high + 1));
  const middle = Real.asin(lines[cold]);
  const below =
    mirrored && cold === 0 ? -above : Real.asin(low === 0 ? lines[0] : crossing(low, low - 1));
  const scale =
    (mirrored && cold > 0 ? 2 : 1) *
    2 *
    Math.PI *
    Real.pow(radius, 2.5) *
    Math.sqrt((2 * YIELD) / (ICE_DENSE * pull));
  const held = (reach: number) =>
    scale *
    (spreadOf(middle, reach, middle - below, -1) + spreadOf(middle, reach, above - middle, 1));
  const goal = water / ICE_DENSE;
  let reach = Math.max(middle - below, above - middle);
  const room =
    (mirrored && cold > 0 ? 2 : 1) *
    roomOf(
      (line) => valueAt(lines, melting, mirrored ? Math.abs(line) : line),
      middle,
      reach,
      [below, above],
      radius,
      pull,
    );
  if (water <= 0) {
    return { spans: [], room, mobile: water, blown: 0, thaw: 0 };
  }
  if (held(reach) > goal) {
    reach = bracketedRoot((at) => (held(at) > goal ? -1 : 1), 0, reach, REACH_CLOSE, "reach").tried;
  }
  const start = Real.sin(Math.max(below, middle - reach));
  const end = Real.sin(Math.min(above, middle + reach));
  const spans =
    end - start < SPAN_LEAST
      ? []
      : !mirrored
        ? [start, end]
        : cold === 0 || start <= 0
          ? [-end, end]
          : [-end, -start, start, end];
  let thaw = 0;
  for (let at = 0; at < THAW_STEPS; at++) {
    const line = start + ((end - start) * (at + 0.5)) / THAW_STEPS;
    thaw += 1 / valueAt(lines, thawing, mirrored ? Math.abs(line) : line) / THAW_STEPS;
  }
  return { spans, room, mobile: water, blown: blowing[cold], thaw };
}

function lossHeat(lost: number): number {
  if (lost <= 0) {
    return 0;
  }
  if (lost >= sublimatedOf(LOSS_MOST)) {
    return LOSS_MOST;
  }
  const cold = ICE_COLD;
  const log = ICE_LOG;
  const linear = ICE_LINEAR;
  const start = SUBLIMATION;
  const goal = Real.log(lost);
  const first = cold / Math.max(1, start + (log - 0.5) * Real.log(150) - linear * 150 - goal);
  return fixedPoint(
    first,
    (heat) => {
      const miss = start - cold / heat + (log - 0.5) * Real.log(heat) - linear * heat - goal;
      return Math.max(1, heat - miss / (cold / Real.pow(heat, 2) + (log - 0.5) / heat - linear));
    },
    (heat, before) => before !== null && Math.abs(heat - before) <= LOSS_CLOSE * heat,
    LOSS_ROUNDS,
    "loss-heat",
  ).value;
}

const columnHeats = new Float64Array(SAMPLES_MOST);

const poleLines = (sky: Sky): number[] => (sky.facing ? [1] : NEAR_POLE);

interface Year {
  lines: number[];
  losses: number[];
  warmest: number[];
  grounds: number[];
}

function yearOf(
  shape: Shape,
  place: Place,
  series: Float64Array,
  taken: Float64Array,
  warming: number,
  own: number,
  floor: number,
  store: number,
  turn: number,
): Year {
  const { sky } = place;
  const { count } = shape;
  const pace = 2 * Math.PI * Math.abs(1 / Math.max(sky.day, 1) - 1 / Math.max(sky.year, 1));
  const dark = heldHeat(own);
  const polar = poleLines(sky);
  const lines = [...polar.map((line) => -line), ...MIDDLES, ...[...polar].reverse()];
  const year: Year = { lines, losses: [], warmest: [], grounds: [] };
  for (const line of lines) {
    const band = MIDDLES.indexOf(line);
    const day = sky.facing ? null : dayOf(shape, line);
    const [heats, stride, first] = band < 0 ? [columnHeats, 1, 0] : [series, BANDS, band];
    if (band < 0) {
      const lit = taken[line < 0 ? 0 : BANDS - 1];
      columnSeries(shape, line, place, lit, warming, own, floor, store, turn, columnHeats);
    }
    let lost = 0;
    let mean = 0;
    for (let sample = 0; sample < count; sample++) {
      const heat = heats[sample * stride + first];
      mean += heat / count;
      lost +=
        (day === null ? sublimatedOf(heat) : dailyLoss(day, sample, heat, dark, pace)) / count;
    }
    year.losses.push(lost);
    year.warmest.push(warmestQuarter(heats, count, first, stride));
    year.grounds.push(mean);
  }
  return year;
}

function capsOf(
  { count }: Shape,
  place: Place,
  over: Over,
  water: number,
  pull: number,
  { lines, losses, warmest, grounds }: Year,
  gathered: boolean,
  white: Float64Array,
): Caps {
  const { sky } = place;
  const lasting = (ICE_DENSE * LASTING) / GIGAYEAR;
  const flying = flyingOf(over);
  const polar = poleLines(sky);
  const acrossOf = (reads: (iced: number) => number) =>
    lines.map((_, at) => {
      const band = Math.max(0, Math.min(BANDS - 1, at - polar.length));
      let sum = 0;
      for (let sample = 0; sample < count; sample++) {
        sum += reads(white[sample * BANDS + band]) / count;
      }
      return sum;
    });
  const leaving = gathered ? leaverOf(over) : null;
  const blowing = acrossOf((iced) => (leaving === null ? 0 : leaving(iced)));
  const tops = acrossOf((iced) => iced);
  const lot = 4 * Math.PI * Real.pow(place.radius, 2) * GIGAYEAR;
  const mobile = gathered
    ? water
    : MIDDLES.reduce(
        (sum, line, band) =>
          sum +
          Math.min(
            (water * SIZES[band]) / BANDS,
            losses[lines.indexOf(line)] * ((lot * SIZES[band]) / BANDS),
          ),
        0,
      );
  const flow = place.flow ?? 0;
  const meltingOf = (heats: number[]) =>
    heats.map((heat) =>
      flow > 0
        ? (ICE_CONDUCT * Math.max(0, Real.log(FREEZING / heat))) / flow
        : Number.POSITIVE_INFINITY,
    );
  const even = heldHeat(
    grounds
      .slice(polar.length, -polar.length)
      .reduce((sum, heat, band) => sum + givenOff(heat) * SIZES[band], 0) / BANDS,
  );
  const capsBy = (
    at: number[],
    lost: number[],
    warm: number[],
    heats: number[],
    blows: number[],
    whites: number[],
  ): Caps => {
    const mirrored = !sky.facing;
    const melting = meltingOf(heats);
    const thawing = meltingOf(whites);
    const capsIn = (margins: number[]) =>
      cappedOf(at, lost, margins, mirrored, mobile, place.radius, pull, melting, thawing, blows);
    const kept = capsIn(
      lost.map((each, line) =>
        Math.min(
          FREEZING - warm[line],
          flying > 0 ? lossHeat(lasting / flying) - lossHeat(each) : Number.POSITIVE_INFINITY,
        ),
      ),
    );
    if (place.steady !== true || water <= kept.room) {
      return kept;
    }
    const cold = capsIn(heats.map((heat, line) => Math.min(even - heat, FREEZING - warm[line])));
    return cold.room > kept.room ? cold : kept;
  };
  if (sky.facing) {
    return capsBy(lines, losses, warmest, grounds, blowing, tops);
  }
  const north = lines.slice(lines.length / 2);
  const fold = (values: number[], join: (south: number, north: number) => number) => {
    const folded = north.map((_, at) =>
      join(values[lines.length / 2 - 1 - at], values[lines.length / 2 + at]),
    );
    return [folded[0], ...folded];
  };
  const halved = (south: number, other: number) => (south + other) / 2;
  return capsBy(
    [0, ...north],
    fold(losses, halved),
    fold(warmest, Math.max),
    fold(grounds, halved),
    fold(blowing, halved),
    fold(tops, halved),
  );
}

function lowOf(values: number[], band: number): number {
  if (band > 0) {
    return faceAt(values, band);
  }
  const middle = values[0];
  const reach = WIDTHS[0] / STEPS[1];
  const below = (1 + reach) * middle - reach * values[1];
  return (below + middle) / 2;
}

function highOf(values: number[], band: number): number {
  if (band < BANDS - 1) {
    return faceAt(values, band + 1);
  }
  const middle = values[band];
  const reach = WIDTHS[band] / STEPS[band];
  const above = (1 + reach) * middle - reach * values[band - 1];
  return (middle + above) / 2;
}

function partBelow(from: number, to: number): number {
  if (from < 0 && to < 0) {
    return 1;
  }
  if (from >= 0 && to >= 0) {
    return 0;
  }
  const cut = from / (from - to);
  return from < 0 ? cut : 1 - cut;
}

function listOf(values: Float64Array): number[] {
  const list: number[] = [];
  for (let index = 0; index < values.length; index++) {
    list.push(values[index]);
  }
  return list;
}

function shareBelow(values: number[], band: number): number {
  const middle = values[band];
  return (partBelow(lowOf(values, band), middle) + partBelow(middle, highOf(values, band))) / 2;
}

function spansBelow(values: number[]): number[] {
  if (values.length === 0) {
    return [];
  }
  let inside = lowOf(values, 0) < 0;
  const found: number[] = inside ? [-1] : [];
  for (let band = 0; band < values.length; band++) {
    const low = lowOf(values, band);
    const middle = values[band];
    const high = highOf(values, band);
    if (low < 0 !== middle < 0) {
      const half = WIDTHS[band] / 2;
      found.push(MIDDLES[band] - half + half * (low / (low - middle)));
      inside = middle < 0;
    }
    if (middle < 0 !== high < 0) {
      found.push(MIDDLES[band] + (WIDTHS[band] / 2) * (middle / (middle - high)));
      inside = high < 0;
    }
  }
  if (inside) {
    found.push(1);
  }
  return found;
}

function spansWithin(spans: number[], others: number[]): number[] {
  const found: number[] = [];
  for (let at = 0; at + 1 < spans.length; at += 2) {
    for (let other = 0; other + 1 < others.length; other += 2) {
      const from = Math.max(spans[at], others[other]);
      const until = Math.min(spans[at + 1], others[other + 1]);
      if (from < until) {
        found.push(from, until);
      }
    }
  }
  return found;
}

export function spannedShare(spans: number[]): number {
  let share = 0;
  for (let at = 0; at + 1 < spans.length; at += 2) {
    share += (spans[at + 1] - spans[at]) / 2;
  }
  return share;
}

function bare(): Frost {
  return {
    sea: new Array(BANDS).fill(0),
    cover: new Array(BANDS).fill(0),
    snow: new Array(BANDS).fill(0),
    veil: 1,
    rime: null,
  };
}

export function rimeOnly({ rime }: Frost): Frost | null {
  return rime === null ? null : { ...bare(), rime };
}

export interface Profile {
  heat: number[];
  low: number[];
  high: number[];
  albedo: number[];
}

interface Read {
  bands: Bands;
  winter: Winter;
  frost: Frost;
  heat: number;
  rise: number;
  profile: Profile;
  moist: Moist | null;
  taken: number;
  rimed: number;
  wet: number | null;
  frozen: boolean;
  covering: boolean;
  stuck: boolean;
  caps: number[];
  melts: boolean;
  through: boolean;
  closing: number;
  moving: Moving | null;
  margins: Margins;
}

const annual = new Float64Array(BANDS);
const forced = new Float64Array(BANDS);
const absorbing = new Float64Array(BANDS);
const albedos = new Float64Array(BANDS);
const ceiling = new Float64Array(BANDS);
const basement = new Float64Array(BANDS);
const links = new Float64Array(BANDS + 1);
const steady = new Float64Array(BANDS);
const base = new Float64Array(BANDS);
const local = new Float64Array(BANDS);
const heats = new Float64Array(BANDS);
const store = new Float64Array(BANDS);
const swingRe = new Float64Array(BANDS);
const swingIm = new Float64Array(BANDS);
const pushRe = new Float64Array(BANDS);
const pushIm = new Float64Array(BANDS);
const onLand = new Float64Array(SAMPLES_MOST * BANDS);
const onIce = new Float64Array(SAMPLES_MOST * BANDS);
const onCaps = new Float64Array(SAMPLES_MOST * BANDS);
const whitened = new Float64Array(BANDS);
const whiteHeats = new Float64Array(BANDS);
const atSea = new Float64Array(SAMPLES_MOST * BANDS);
const atIce = new Float64Array(SAMPLES_MOST * BANDS);
const seaMargins = new Array<number>(BANDS).fill(0);
const openMargins = new Array<number>(BANDS).fill(0);
const landMargins = new Array<number>(BANDS).fill(0);
const seaCold = new Float64Array(BANDS);
const landCold = new Float64Array(BANDS);
const seaWinter = new Float64Array(BANDS);
const landWinter = new Float64Array(BANDS);
const lasting = new Array<number>(BANDS).fill(0);
const bared = new Float64Array(BANDS);
const opened = new Float64Array(BANDS);
const annualLight = new Float64Array(BANDS);
const landStores = new Float64Array(BANDS);
const seaStores = new Float64Array(BANDS);
const toSea = new Float64Array(BANDS);
const toLand = new Float64Array(BANDS);

const monthCos = Float64Array.from({ length: MONTH_ROUNDS * MONTH_STEPS }, (_, at) =>
  Real.cos((2 * Math.PI * (Math.floor(at / MONTH_STEPS) + 1) * (at % MONTH_STEPS)) / MONTH_STEPS),
);
const monthSin = Float64Array.from({ length: MONTH_ROUNDS * MONTH_STEPS }, (_, at) =>
  Real.sin((2 * Math.PI * (Math.floor(at / MONTH_STEPS) + 1) * (at % MONTH_STEPS)) / MONTH_STEPS),
);

function monthsOf(
  shape: Shape,
  series: Float64Array,
): [mean: number[], hottest: number[], coldest: number[]] {
  const { count } = shape;
  const rounds = Math.min(shape.rounds, MONTH_ROUNDS);
  const mean: number[] = [];
  const hottest: number[] = [];
  const coldest: number[] = [];
  const re = new Float64Array(rounds);
  const im = new Float64Array(rounds);
  for (let band = 0; band < BANDS; band++) {
    let middle = 0;
    for (let sample = 0; sample < count; sample++) {
      middle += series[sample * BANDS + band] / count;
    }
    for (let round = 1; round <= rounds; round++) {
      const wave = (round - 1) * count;
      let cos = 0;
      let sin = 0;
      for (let sample = 0; sample < count; sample++) {
        const heat = series[sample * BANDS + band];
        cos += (heat * shape.cos[wave + sample]) / count;
        sin += (heat * shape.sin[wave + sample]) / count;
      }
      const spread = Real.sin(Math.PI * round * MONTH) / (Math.PI * round * MONTH);
      re[round - 1] = cos * spread;
      im[round - 1] = sin * spread;
    }
    let high = Number.NEGATIVE_INFINITY;
    let low = Number.POSITIVE_INFINITY;
    for (let step = 0; step < MONTH_STEPS; step++) {
      let heat = middle;
      for (let round = 1; round <= rounds; round++) {
        const at = (round - 1) * MONTH_STEPS + step;
        heat += re[round - 1] * monthCos[at] + im[round - 1] * monthSin[at];
      }
      high = Math.max(high, heat);
      low = Math.min(low, heat);
    }
    mean.push(middle);
    hottest.push(high);
    coldest.push(low);
  }
  return [mean, hottest, coldest];
}

function seriesOf(
  shape: Shape,
  host: number,
  turn: number,
  banding: boolean,
  middle: Float64Array,
  taken: Float64Array,
  series: Float64Array,
): void {
  const { rounds } = shape;
  for (let round = 1; round <= rounds; round++) {
    const row = (round - 1) * BANDS;
    for (let band = 0; band < BANDS; band++) {
      const scale = taken[band] * host;
      pushRe[band] = scale * shape.real[row + band];
      pushIm[band] = scale * shape.imaginary[row + band];
      store[band] = round * turn * heats[band];
    }
    if (banding) {
      solve(links, base, store, pushRe, pushIm, swingRe, swingIm);
    } else {
      for (let band = 0; band < BANDS; band++) {
        const re = local[band];
        const im = store[band];
        const size = re * re + im * im;
        swingRe[band] = (pushRe[band] * re + pushIm[band] * im) / size;
        swingIm[band] = (pushIm[band] * re - pushRe[band] * im) / size;
      }
    }
    swingsRe.set(swingRe, row);
    swingsIm.set(swingIm, row);
  }
  seriesFrom(shape, swingsRe, swingsIm, middle, basement, ceiling, series);
}

const swingsRe = new Float64Array(SEASONS_ROUNDS_MOST * BANDS);
const swingsIm = new Float64Array(SEASONS_ROUNDS_MOST * BANDS);
const seaSwingsRe = new Float64Array(SEASONS_ROUNDS_MOST * BANDS);
const seaSwingsIm = new Float64Array(SEASONS_ROUNDS_MOST * BANDS);
const spectrumRe = new Float64Array(2 * SEASONS_ROUNDS_MOST * BANDS);
const spectrumIm = new Float64Array(2 * SEASONS_ROUNDS_MOST * BANDS);
const floors = new Float64Array(BANDS);
const reversals = new Map<number, Int32Array>();

function reversalOf(width: number): Int32Array {
  const known = reversals.get(width);
  if (known !== undefined) {
    return known;
  }
  const reversal = Int32Array.from({ length: width }, (_, index) => {
    let turned = 0;
    for (let bit = 1, mirror = width >> 1; bit < width; bit <<= 1, mirror >>= 1) {
      turned |= index & bit ? mirror : 0;
    }
    return turned;
  });
  reversals.set(width, reversal);
  return reversal;
}

function seriesFrom(
  shape: Shape,
  re: Float64Array,
  im: Float64Array,
  middle: Float64Array,
  lows: Float64Array,
  highs: Float64Array,
  series: Float64Array,
): void {
  const { count, rounds } = shape;
  const width = 2 * rounds;
  const stride = count / width;
  const order = reversalOf(width);
  for (let first = 0; first < stride; first += 2) {
    spectrumRe.fill(0, 0, BANDS);
    spectrumIm.fill(0, 0, BANDS);
    for (let round = 1; round <= rounds; round++) {
      const at = (round - 1) * count + first;
      const cos = shape.cos[at];
      const sin = shape.sin[at];
      const nextCos = shape.cos[at + 1];
      const nextSin = shape.sin[at + 1];
      const row = (round - 1) * BANDS;
      const up = order[round] * BANDS;
      const down = order[width - round] * BANDS;
      if (round === rounds) {
        for (let band = 0; band < BANDS; band++) {
          const waveRe = re[row + band];
          const waveIm = im[row + band];
          spectrumRe[up + band] = waveRe * cos - waveIm * sin;
          spectrumIm[up + band] = waveRe * nextCos - waveIm * nextSin;
        }
        continue;
      }
      for (let band = 0; band < BANDS; band++) {
        const waveRe = re[row + band];
        const waveIm = im[row + band];
        const hereRe = (waveRe * cos - waveIm * sin) / 2;
        const hereIm = (waveRe * sin + waveIm * cos) / 2;
        const nextRe = (waveRe * nextCos - waveIm * nextSin) / 2;
        const nextIm = (waveRe * nextSin + waveIm * nextCos) / 2;
        spectrumRe[up + band] = hereRe - nextIm;
        spectrumIm[up + band] = hereIm + nextRe;
        spectrumRe[down + band] = hereRe + nextIm;
        spectrumIm[down + band] = nextRe - hereIm;
      }
    }
    for (let size = 2; size <= width; size *= 2) {
      const half = size / 2;
      const step = (width / size) * stride;
      for (let part = 0; part < half; part++) {
        const cos = shape.cos[part * step] / 2;
        const sin = shape.sin[part * step] / 2;
        for (let start = part; start < width; start += size) {
          const low = start * BANDS;
          const high = (start + half) * BANDS;
          for (let band = 0; band < BANDS; band++) {
            const farRe = spectrumRe[high + band];
            const farIm = spectrumIm[high + band];
            const turnedRe = farRe * cos - farIm * sin;
            const turnedIm = farRe * sin + farIm * cos;
            const nearRe = spectrumRe[low + band];
            const nearIm = spectrumIm[low + band];
            spectrumRe[low + band] = nearRe + turnedRe;
            spectrumIm[low + band] = nearIm + turnedIm;
            spectrumRe[high + band] = nearRe - turnedRe;
            spectrumIm[high + band] = nearIm - turnedIm;
          }
        }
      }
    }
    for (let place = 0; place < width; place++) {
      const from = place * BANDS;
      const into = (first + stride * place) * BANDS;
      for (let band = 0; band < BANDS; band++) {
        series[into + band] = Math.max(
          lows[band],
          Math.min(highs[band], middle[band] + spectrumRe[from + band]),
        );
        series[into + BANDS + band] = Math.max(
          lows[band],
          Math.min(highs[band], middle[band] + spectrumIm[from + band]),
        );
      }
    }
  }
}

const pairs = new Float64Array(BANDS * 8);
const pairCarried = new Float64Array(BANDS * 4);
const pairSwing = new Float64Array(BANDS * 4);
const pairPush = new Float64Array(BANDS * 4);
const landKept = new Float64Array(BANDS);
const seaKept = new Float64Array(BANDS);

const block = new Float64Array(8);
const vector = new Float64Array(4);

function times(at: number, into: Float64Array, offset: number): void {
  const re = vector[0];
  const im = vector[1];
  const otherRe = vector[2];
  const otherIm = vector[3];
  into[offset] =
    pairs[at] * re - pairs[at + 1] * im + pairs[at + 2] * otherRe - pairs[at + 3] * otherIm;
  into[offset + 1] =
    pairs[at] * im + pairs[at + 1] * re + pairs[at + 2] * otherIm + pairs[at + 3] * otherRe;
  into[offset + 2] =
    pairs[at + 4] * re - pairs[at + 5] * im + pairs[at + 6] * otherRe - pairs[at + 7] * otherIm;
  into[offset + 3] =
    pairs[at + 4] * im + pairs[at + 5] * re + pairs[at + 6] * otherIm + pairs[at + 7] * otherRe;
}

function solvePaired(toSea: Float64Array, toLand: Float64Array): void {
  for (let band = 0; band < BANDS; band++) {
    const below = links[band] / SIZES[band];
    const held = base[band] + below + links[band + 1] / SIZES[band];
    const over = band > 0 ? links[band] / SIZES[band - 1] : 0;
    block[0] = held + toSea[band];
    block[1] = landKept[band];
    block[2] = -toSea[band];
    block[3] = 0;
    block[4] = -toLand[band];
    block[5] = 0;
    block[6] = held + toLand[band];
    block[7] = seaKept[band];
    for (let part = 0; part < 4; part++) {
      pairCarried[band * 4 + part] = pairPush[band * 4 + part];
    }
    if (band > 0) {
      const at = (band - 1) * 8;
      for (let part = 0; part < 8; part++) {
        block[part] -= below * over * pairs[at + part];
      }
      for (let part = 0; part < 4; part++) {
        vector[part] = pairCarried[(band - 1) * 4 + part];
      }
      times(at, pairSwing, 0);
      for (let part = 0; part < 4; part++) {
        pairCarried[band * 4 + part] += below * pairSwing[part];
      }
    }
    const aRe = block[0];
    const aIm = block[1];
    const bRe = block[2];
    const bIm = block[3];
    const cRe = block[4];
    const cIm = block[5];
    const dRe = block[6];
    const dIm = block[7];
    const detRe = aRe * dRe - aIm * dIm - (bRe * cRe - bIm * cIm);
    const detIm = aRe * dIm + aIm * dRe - (bRe * cIm + bIm * cRe);
    const size = detRe * detRe + detIm * detIm;
    const overRe = detRe / size;
    const overIm = -detIm / size;
    const at = band * 8;
    block[0] = dRe;
    block[1] = dIm;
    block[2] = -bRe;
    block[3] = -bIm;
    block[4] = -cRe;
    block[5] = -cIm;
    block[6] = aRe;
    block[7] = aIm;
    for (let part = 0; part < 8; part += 2) {
      pairs[at + part] = block[part] * overRe - block[part + 1] * overIm;
      pairs[at + part + 1] = block[part] * overIm + block[part + 1] * overRe;
    }
  }
  for (let band = BANDS - 1; band >= 0; band--) {
    const above = band === BANDS - 1 ? 0 : links[band + 1] / SIZES[band];
    for (let part = 0; part < 4; part++) {
      vector[part] =
        pairCarried[band * 4 + part] +
        above * (band === BANDS - 1 ? 0 : pairSwing[(band + 1) * 4 + part]);
    }
    times(band * 8, pairSwing, band * 4);
  }
}

function boiledDown(series: Float64Array, count: number, most: number): void {
  for (let at = 0; at < count * BANDS; at++) {
    series[at] = Math.min(most, series[at]);
  }
}

function pairedOf(
  shape: Shape,
  host: number,
  turn: number,
  floor: number,
  stores: [land: Float64Array, sea: Float64Array],
  middles: [land: Float64Array, sea: Float64Array],
  taken: [land: Float64Array, sea: Float64Array],
  exchange: [toSea: Float64Array, toLand: Float64Array],
  out: [land: Float64Array, sea: Float64Array],
): void {
  const { rounds } = shape;
  for (let round = 1; round <= rounds; round++) {
    const row = (round - 1) * BANDS;
    for (let band = 0; band < BANDS; band++) {
      const re = host * shape.real[row + band];
      const im = host * shape.imaginary[row + band];
      pairPush.set(
        [taken[0][band] * re, taken[0][band] * im, taken[1][band] * re, taken[1][band] * im],
        band * 4,
      );
      landKept[band] = round * turn * stores[0][band];
      seaKept[band] = round * turn * stores[1][band];
    }
    solvePaired(exchange[0], exchange[1]);
    for (let band = 0; band < BANDS; band++) {
      swingsRe[row + band] = pairSwing[band * 4];
      swingsIm[row + band] = pairSwing[band * 4 + 1];
      seaSwingsRe[row + band] = pairSwing[band * 4 + 2];
      seaSwingsIm[row + band] = pairSwing[band * 4 + 3];
    }
  }
  floors.fill(floor);
  seriesFrom(shape, swingsRe, swingsIm, middles[0], floors, ceiling, out[0]);
  seriesFrom(shape, seaSwingsRe, seaSwingsIm, middles[1], floors, ceiling, out[1]);
}

const pinnedKept = new Float64Array(BANDS);
const pinnedPush = new Float64Array(BANDS);
const pinnedToward = new Float64Array(BANDS);
const pinnedFrom = new Float64Array(BANDS);

function pinThick(inside: number[], stirred: number, out: Float64Array): number {
  for (let band = 0; band < BANDS; band++) {
    pinnedKept[band] = base[band];
    pinnedPush[band] = 0;
  }
  for (const band of inside) {
    pinnedPush[band] = Math.min(PINNED * base[band], stirred);
    pinnedKept[band] += pinnedPush[band];
  }
  solve(links, pinnedKept, null, pinnedPush, null, pinnedToward, null);
  for (const band of inside) {
    pinnedPush[band] *= steady[band];
  }
  solve(links, pinnedKept, null, pinnedPush, null, pinnedFrom, null);
  let held = 0;
  let pulled = 0;
  for (const band of inside) {
    const tied = Math.min(PINNED * base[band], stirred) * SIZES[band];
    held += tied * (steady[band] - pinnedFrom[band]);
    pulled += tied * (1 - pinnedToward[band]);
  }
  const heat = held / pulled;
  for (let band = 0; band < BANDS; band++) {
    out[band] = steady[band] + heat * pinnedToward[band] - pinnedFrom[band];
  }
  return heat;
}

function pinThin(inside: number[], out: Float64Array): number {
  let given = 0;
  let sent = 0;
  for (const band of inside) {
    given += gained[band] * SIZES[band];
    sent += shining[band] * SIZES[band];
  }
  const heat = heldHeat(given / sent);
  out.set(steady);
  for (const band of inside) {
    out[band] = heat;
  }
  return heat;
}

const pinnedNear = new Float64Array(BANDS);
const pinnedFar = new Float64Array(BANDS);
const gained = new Float64Array(BANDS);
const shining = new Float64Array(BANDS);

function outerLight(shape: Shape, share: number): number {
  const { count, reaches, rises } = shape;
  let sum = 0;
  for (let part = 0; part < PARTS; part++) {
    const x = 1 - (WIDTHS[BANDS - 1] * share * (part + 0.5)) / PARTS;
    for (let sample = 0; sample < count; sample++) {
      sum += reaches[sample] * daily(x, rises[sample]);
    }
  }
  return sum / (PARTS * count);
}

function outerLent(sky: Sky, share: number): number {
  let sum = 0;
  for (let part = 0; part < PARTS; part++) {
    sum += lanternLight(sky, 1 - (WIDTHS[BANDS - 1] * share * (part + 0.5)) / PARTS);
  }
  return sum / PARTS;
}

function pinnedOuter(
  group: number[],
  share: number,
  shape: Shape,
  place: Place,
  side: Float64Array,
  warming: number,
  thick: boolean,
): number {
  const last = group[group.length - 1];
  const end = group[0] === 0 ? 0 : last === BANDS - 1 ? BANDS - 1 : -1;
  const heat = group.reduce((sum, band) => sum + steady[band], 0) / group.length;
  if (end < 0) {
    return heat;
  }
  if (thick) {
    const inner = group.reduce(
      (sum, band) => sum + steady[band === 0 ? 1 : BANDS - 2] / group.length,
      0,
    );
    const reach = WIDTHS[end] / STEPS[end === 0 ? 1 : BANDS - 1];
    return Math.max(1, heat + Math.min(0, heat - inner) * (((1 - share) / 2) * reach));
  }
  if (shape.facing) {
    return heat;
  }
  const lost =
    ((shape.mean[end] - outerLight(shape, share)) * place.host +
      (place.lent > 0 ? (side[end] - outerLent(place.sky, share)) * place.lent : 0)) /
    4;
  const gain = gained[end] - warming * absorbing[end] * lost;
  return heldHeat(Math.max(0, gain) / shining[end]);
}

function pinned(
  groups: number[][],
  full: number,
  part: number,
  thick: boolean,
  stirred: number,
): number {
  const pin = (count: number, out: Float64Array) => {
    const inside = groups.slice(0, count).flat();
    return thick ? pinThick(inside, stirred, out) : pinThin(inside, out);
  };
  const near = pin(full, pinnedNear);
  if (!(part > 0)) {
    steady.set(pinnedNear);
    return near;
  }
  const far = pin(full + 1, pinnedFar);
  for (let band = 0; band < BANDS; band++) {
    steady[band] = (1 - part) * pinnedNear[band] + part * pinnedFar[band];
  }
  return (1 - part) * near + part * far;
}

function carriedBy(gas: Gas, vapor: number, heat: number): number {
  const weight = MOLAR[gas][1] / 1000;
  const ahead = vaporOf(gas, heat + SENSED) / vaporOf(gas, heat);
  const latent = ((GAS_CONSTANT * heat * heat) / weight) * (Real.log(ahead) / SENSED);
  const dense = (vapor * weight) / (GAS_CONSTANT * heat);
  return (EXCHANGED * latent * dense * Real.log(ahead)) / SENSED;
}

function loftiest(lying: Lying[], before: Rime | null): Lying | null {
  let found: Lying | null = null;
  for (const each of lying) {
    const least = each.gas === before?.gas ? VOLATILE * STEADY : VOLATILE;
    if (each.vapor >= least && each.vapor > (found?.vapor ?? 0)) {
      found = each;
    }
  }
  return found;
}

function heatIn(group: number[]): number {
  return group.reduce((sum, band) => sum + steady[band], 0) / group.length;
}

function coolOf({ gas, sinks }: Lying, groups: number[][]): number {
  const warm =
    sinks > 0 ? groups.findIndex((group) => vaporOf(gas, heatIn(group)) >= BRIM_VAPOR) : -1;
  return warm < 0 ? groups.length : warm;
}

function brimOf(lying: Lying[], upper: Lying | null, groups: number[][], cools: number[]): number {
  let warmest = 0;
  for (const [index, each] of lying.entries()) {
    if (each === upper || each.phase !== "ice" || !Number.isFinite(each.most)) {
      continue;
    }
    const { full, part } = filledOf(groups, each, cools[index]);
    const reached = Math.min(groups.length, part > 0 ? full + 1 : full);
    if (reached === 1) {
      continue;
    }
    const heat = heatIn(groups[reached - 1]);
    if (vaporOf(each.gas, heat) >= BRIM_VAPOR) {
      warmest = Math.max(warmest, heat);
    }
  }
  return warmest;
}

function coveredBy(shares: number[]): number {
  return shares.reduce((sum, share, band) => sum + share * SIZES[band], 0) / BANDS;
}

function rimeOf(
  lying: Lying | null,
  shares: number[],
  frost: number[] | null,
  radius: number,
  floor: Bed,
): Omit<Rime, "lift"> | null {
  if (lying === null) {
    return null;
  }
  const { gas } = lying;
  if (frost !== null) {
    const coat = coatOf(gas);
    return coat === null ? null : { gas, shares: frost, ...coat, wet: false };
  }
  const cover = coveredBy(shares);
  if (lying.phase === "liquid") {
    const bright = WET_BRIGHT[gas];
    if (bright === undefined) {
      return null;
    }
    const flooded = wettedOf(gas, lying.column, cover, radius, floor);
    return { gas, shares: shares.map((share) => share * flooded), bright, shine: 1, wet: true };
  }
  const coat = coatOf(gas);
  if (coat === null) {
    return null;
  }
  const laid = Math.min(lying.column / cover, lying.most);
  const coated = coatedShare(gas, laid);
  return { gas, shares: shares.map((share) => share * coated), ...coat, wet: false };
}

function wettedOf(gas: Gas, column: number, cover: number, radius: number, floor: Bed): number {
  const layer = (4 * Math.PI * Real.pow(radius, 2) * column) / cover;
  return spreadOver(layer / liquidDense(gas), radius, floor);
}

function storesOf(
  lying: Lying[],
  groups: number[][],
  cools: number[],
  radius: number,
  floor: Bed,
  sunk: number,
): Store[] {
  const stores: Store[] = [];
  let caged = sunk;
  for (const [index, each] of lying.entries()) {
    if (each.phase === "clathrate") {
      caged += each.column;
      continue;
    }
    const { shares: laid, frost, under } = filledOf(groups, each, cools[index]);
    const shares = frost === null ? laid : laid.map((share, band) => share - frost[band]);
    const reached = coveredBy(shares);
    const rimed = frost === null ? 0 : coveredBy(frost);
    const lies = each.column - under;
    const most = reached > 0 ? lies * (rimed / (rimed + reached)) : each.column;
    const coat = Math.min(rimed * coatWeight(each.gas), most);
    caged += under - Math.max(0, coat - lies);
    if (lies > SCANT * each.column) {
      const wetted = each.phase === "liquid" ? wettedOf(each.gas, lies, reached, radius, floor) : 1;
      stores.push({
        gas: each.gas,
        phase: each.phase,
        column: lies - coat,
        cover: reached * wetted,
        spans: spansOf(shares.map((share) => share * wetted)),
      });
    }
    if (frost !== null && rimed > 0) {
      stores.push({
        gas: each.gas,
        phase: "ice",
        column: coat,
        cover: rimed,
        spans: spansOf(frost),
      });
    }
  }
  if (caged > 0) {
    stores.push({
      gas: "carbon dioxide",
      phase: "clathrate",
      column: caged,
      cover: 0,
      spans: [],
    });
  }
  return stores;
}

const settled = new Float64Array(BANDS);

function settledOf(
  climate: Climate,
  banding: boolean,
  shut: boolean,
  absorbed: number,
  flow: number,
  slope: number,
): number[] {
  if (!banding && !shut) {
    settled.fill(0);
    return new Array<number>(BANDS).fill(1);
  }
  const { sent, heat } = climate;
  const whole = wholeAt(
    sent === undefined ? absorbed + flow : meanOf(shining) * sent.light(heat),
    absorbed,
    flow,
  );
  const margins: number[] = [];
  for (let band = 0; band < BANDS; band++) {
    if (banding && damped) {
      margins.push(drying[band] + MARGIN);
      continue;
    }
    const taken = forced[band] * whole + flow;
    const glow = sent === undefined ? 1 : shining[band];
    const out = banding
      ? spreadSent[band]
      : sent === undefined
        ? absorbed + flow + slope * (steady[band] - heat)
        : glow * sent.light(steady[band]);
    const steep = banding
      ? spreadSlopes[band]
      : Math.max(SENT_LEAST * slope, sent === undefined ? slope : glow * sent.slope(steady[band]));
    margins.push((taken - out) / steep + MARGIN);
  }
  for (let band = 0; band < BANDS; band++) {
    settled[band] = shareBelow(margins, band);
  }
  return margins;
}

function basinedOf({ laid, left = 1 }: Volatiles, water: number): number {
  return laid === true ? left * water : water;
}

function banded(
  climate: Climate,
  given: Volatiles,
  place: Place,
  frost: Frost,
  shape: Shape,
  side: Float64Array,
  exempt: boolean,
  rained: boolean,
  trap: number,
  frosted: number | null,
  again: (cold: number) => boolean,
): Read | null {
  const { sky } = place;
  const { count } = shape;
  const air = climate.air;
  const aloft = overOf(climate, given.pull);
  const thick = air >= THICK_AIR;
  const laidSea = given.laid === true;
  const clouded = thick || seaLit(given);
  const mean = climate.heat;
  const light = place.host + place.lent + place.fall;
  const bright = climate.bright ?? BRIGHT_AIR;
  const area = 4 * Math.PI * Real.pow(place.radius, 2);
  const steam = ((climate.gases[WATER] ?? 0) * air * area) / given.pull;
  const liquid = fallenOf(place.water, steam);
  const basined = basinedOf(given, liquid);
  const deck = given.deck ?? 0;
  const steaming = light >= boilsAt(given);
  const poured = steaming
    ? DRY
    : seaLaid(laidSea, climate, basined, place.mass, place.radius, place.bed, place.rise);
  const sea = poured.flooded;
  const land = 1 - sea;
  const lands = poured.lands ?? new Array<number>(BANDS).fill(land);
  const seas = lands.map((share) => 1 - share);
  const salt = saltinessOf(place.salt, basined);
  const melting = freezingOf(salt);
  const boiling = sea > 0 ? waterBoiling(air / activityOf(salt)) : Number.POSITIVE_INFINITY;
  const covered = !laidSea && given.iced !== undefined;
  const steamy = air === 0 || moleShareOf(climate.gases, WATER) > MOST;
  const shut = steamy && (covered || sea > 0);
  const icy = place.water >= ICY_SHARE * place.mass;
  const capping = (basined < liquid || !laidSea) && !covered && liquid > 0 && !icy;
  const snowy = sea > 0 ? !capping : !laidSea && !capping && place.water >= DAMP_LEAST * place.mass;
  const year = Math.max(sky.year, 1);
  const turn = (2 * Math.PI) / year;
  const ground = ROCK_STORE * Math.sqrt((ROCK_CREEP * year) / Math.PI);
  const airStore = (airHeatOf(climate.gases) * air) / given.pull;
  const landStore = airStore + ground;
  const depth = sea > 0 ? basined / (1000 * sea * area) : 0;
  const seaStore = airStore + WATER_STORE * Math.min(SEA_DEPTH, depth);
  const carbon = (climate.gases[CARBON] ?? 0) * air;
  const brighter = Math.max(bright, BRIGHT_AIR) - BRIGHT_AIR;
  const snowing = covered && !exempt;
  const afloat = sky.facing && !covered && !exempt && sea > 0 && !steaming;
  const masked = clouded || snowing ? 1 - smooth(MASKING[0], MASKING[1], carbon) : 0;
  const kept = exempt ? 0 : masked;
  const veil = kept * veilOf(brighter);
  const offset = veil * EARTH_ICE;
  let lit = 0;
  let zenith = 0;
  for (let band = 0; band < BANDS; band++) {
    annual[band] = (place.host * shape.mean[band] + place.lent * side[band] + place.fall) / 4;
    annualLight[band] = annual[band];
    lit += annual[band] * SIZES[band];
    zenith += annual[band] * SIZES[band] * shape.zenith[band];
  }
  zenith = lit > 0 ? zenith / lit : 0;
  const over =
    sea > 0 ? Math.max(0, BRIGHT_AIR + deck - bright) * openOf(frost.sea, frost.cover, annual) : 0;
  let under = 0;
  for (let band = 0; band < BANDS; band++) {
    under += annual[band] * SIZES[band] * shape.mean[band];
  }
  for (let band = 0; band < BANDS; band++) {
    decks[band] = under > 0 ? (over * shape.mean[band] * lit) / under : 0;
  }
  const grounded = place.ground !== undefined;
  liftsOf(shape, zenith, brighter, whitenessOf(given, place), kept, place.ground);
  const { rime } = frost;
  if (rime !== null) {
    rimedLifts(shape, zenith, bright, clouded, masked, rime.bright);
  }
  const floorAir = air > 0 ? floorOf(climate.gases, air) : 0;
  const shine = thick ? 1 : shineOf(rime);
  const flow = place.flow ?? 0;
  const own = shine * givenOff(climate.dark);
  const shown = shine * givenOff(mean) - own;
  const slope = climate.slope ?? 4 * RADIATION * Real.pow(mean, 3);
  const sloped = slope > 0 && Number.isFinite(slope);
  const banding = sloped && air > 0 && !shut;
  let absorbed = 0;
  let warming = 1;
  let heldAt = (_: number, brightest: number) => heldHeat(warming * brightest + own);
  let floor = floorAir;
  const heatsOver = (settled: Float64Array, onward = false): void => {
    absorbed = 0;
    for (let band = 0; band < BANDS; band++) {
      const ice = frost.sea[band];
      const cover = frost.cover[band];
      const snow = frost.snow[band];
      const snowed = settled[band];
      const iced = icedLift(band, seas[band], ice, cover, snow, grounded, snowed, afloat);
      const share = rime?.shares[band] ?? 0;
      const albedo =
        bright -
        offset +
        decks[band] +
        (clouded ? ZENITH * (shape.zenith[band] - zenith) : 0) +
        (rime === null || share === 0
          ? iced
          : (1 - share) * iced +
            share *
              rimedLift(band, seas[band], ice, cover, snow, grounded, rime.wet, snowed, afloat));
      albedos[band] = Math.max(0, Math.min(0.95, albedo));
      absorbing[band] = 1 - albedos[band];
      forced[band] = absorbing[band] * annual[band];
      absorbed += (forced[band] * SIZES[band]) / BANDS;
    }
    warming = absorbed > 0 && shown > 0 ? shown / absorbed : 1;
    const nightward = sky.facing ? nightwardOf(climate, given.pull, place.radius, absorbed) : null;
    for (let band = 0; band < BANDS; band++) {
      shining[band] = thick || rime === null ? 1 : 1 - rime.shares[band] * (1 - rime.shine);
    }
    floor = floorAir;
    if (banding) {
      const turning = DAY / Math.max(1, sky.day);
      linkFaces(carriedOf(climate.gases, air, given.pull, place.radius, turning));
      const spreading: Spreading = {
        mean,
        slope,
        absorbed,
        flow,
        sent: climate.sent,
        damp:
          sea > 0 || (covered && mean < melting)
            ? dampOf(climate.gases, air, mean, sky.facing ? STEAMED_NIGHT : STEAMED)
            : null,
        engine: !sky.facing,
        onward,
      };
      if (nightward === null) {
        spreadHeat(spreading);
      } else {
        shareHeat({ ...spreading, ...nightward });
      }
      const whole = wholeOf(spreading);
      heldAt = (band, brightest) => heldUnder(spreading, band, brightest, whole);
      let dark = Number.POSITIVE_INFINITY;
      for (let band = 0; band < BANDS; band++) {
        steady[band] = spreadHeats[band];
        base[band] = Math.max(SENT_LEAST * slope, spreadSlopes[band]);
        dark = Math.min(dark, steady[band] - spreadSent[band] / base[band]);
      }
      floor = Math.max(floor, dark);
    } else if (shut) {
      const { sent = sentLinear(mean, slope, absorbed + flow) } = climate;
      const glows = climate.sent === undefined ? UNSHINING : shining;
      const whole = wholeAt(meanOf(glows) * sent.light(mean), absorbed, flow);
      for (let band = 0; band < BANDS; band++) {
        shared[band] = forced[band] * whole + flow;
        gained[band] = warming * forced[band] + own;
      }
      const turning = (2 * Math.PI) / Math.max(1, sky.day);
      const { radius } = place;
      const { pull } = given;
      const facing = sky.facing;
      iceballHeats(
        { taken: shared, sent, shining: glows, radius, pull, turning, facing, mean },
        steady,
      );
    } else {
      for (let band = 0; band < BANDS; band++) {
        gained[band] = warming * forced[band] + own;
        shining[band] = rime === null ? 1 : 1 - rime.shares[band] * (1 - rime.shine);
      }
      for (let band = 0; band < BANDS; band++) {
        steady[band] = sloped ? heldHeat(gained[band] / shining[band]) : mean;
      }
    }
  };
  let leaving: number[] = [];
  if (snowing || afloat) {
    settled.fill(0);
    heatsOver(settled);
    leaving = settledOf(climate, banding, shut, absorbed, flow, slope).map((margin) => -margin);
    if (settled.some((share, band) => share > 0 && frost.cover[band] + frost.snow[band] > 0)) {
      heatsOver(settled, true);
    }
  } else {
    settled.fill(1);
    heatsOver(settled);
  }
  const shell = basined / (ICE_DENSE * area);
  const closed = given.wet === null || (given.wet === undefined && given.frozen);
  const sealed =
    closed &&
    sealedUnder(liquid / (ICE_DENSE * area), Math.min(meanOf(steady), trap), flow, given.pull);
  const lying = lyingOf(given, climate, trap, flow, sealed, frosted);
  const upper = loftiest(lying, rime);
  const groups = lying.length > 0 ? groupedBands(steady, sky.facing) : [];
  const coldestGroup = groups[0] ?? coldestBands(steady, sky.facing);
  const cools = lying.map((each) => (each === upper ? groups.length : coolOf(each, groups)));
  const filled = upper === null ? null : filledOf(groups, upper);
  const laid = filled?.shares ?? [];
  const small = filled === null ? LEAST_COVER : filled.inner;
  let cold = sloped ? pinnedOuter(coldestGroup, small, shape, place, side, warming, banding) : mean;
  if (shut) {
    const band = steady[coldestGroup[0]];
    const lone = heldHeat(gained[coldestGroup[0]]);
    const outer = band - Real.pow(Math.min(1, lone / band), 4) * Math.max(0, lone - cold);
    cold = Math.max(outer, brimOf(lying, upper, groups, cools));
  } else if (filled !== null && small < 1) {
    for (const band of coldestGroup) {
      steady[band] += small * (cold - steady[band]);
    }
  } else if (filled !== null && sloped) {
    const lone = upper === null || upper.partial > MOST * air;
    const stirred = lone ? Number.POSITIVE_INFINITY : carriedBy(upper.gas, upper.vapor, trap);
    cold = pinned(groups, filled.full, filled.part, banding, stirred);
  }
  if (!shut && sloped) {
    cold = Math.max(cold, brimOf(lying, upper, groups, cools));
  }
  if (again(cold)) {
    return null;
  }
  if (!banding) {
    for (let band = 0; band < BANDS; band++) {
      steady[band] = Math.max(floorAir, steady[band]);
      local[band] = sloped
        ? (4 * RADIATION * shining[band] * Real.pow(steady[band], 3)) / warming
        : EVEN;
    }
  }
  for (let band = 0; band < BANDS; band++) {
    steady[band] = Math.max(floor, steady[band]);
    const peak = (place.host * shape.peak[band] + place.lent * side[band] + place.fall) / 4;
    ceiling[band] = Math.max(steady[band], heldAt(band, absorbing[band] * peak));
    const dim = (place.host * shape.dim[band] + place.lent * side[band] + place.fall) / 4;
    const least = heldHeat(warming * absorbing[band] * dim + own);
    basement[band] = Math.max(floor, Math.min(steady[band], least));
  }
  const average = meanOf(steady);
  if (upper !== null && upper.partial > MOST * air) {
    for (let band = 0; band < BANDS; band++) {
      ceiling[band] = laid[band] >= LAID ? steady[band] : ceiling[band];
    }
  }
  const seriesFor = (
    stored: number,
    frozen: number,
    shares: number[] | null,
    out: Float64Array,
    middle = steady,
    taken = absorbing,
  ) => {
    for (let band = 0; band < BANDS; band++) {
      const share = shares === null ? 0 : shares[band];
      heats[band] = share * frozen + (1 - share) * stored;
    }
    seriesOf(shape, place.host / 4, turn, banding, middle, taken, out);
  };
  seriesFor(landStore, landStore, null, onLand);
  let landed: Year | null = null;
  const landYear = (): Year =>
    (landed ??= yearOf(shape, place, onLand, absorbing, warming, own, floor, landStore, turn));
  const capped = capping
    ? capsOf(
        shape,
        place,
        aloft,
        laidSea ? liquid - basined : liquid,
        given.pull,
        landYear(),
        laidSea,
        onLand,
      )
    : null;
  const warmest = highestOf(steady);
  const holding = place.steady === true;
  const loose = laidSea || covered || liquid < DAMP_LEAST * place.mass;
  const stuck =
    !loose &&
    capped !== null &&
    capped.mobile < MOVING * liquid &&
    coverOf(liquid, place.mass, place.radius, place.bed, place.rise) >= LAID;
  const covering = loose
    ? false
    : capped === null
      ? holding && icy && !(given.frozen && warmest < VAPOR_STILL)
      : (holding && liquid > capped.room) || stuck;
  const coupled = banding && sea > 0 && land > 0;
  for (let band = 0; band < BANDS; band++) {
    const both = coupled && lands[band] > 0 && seas[band] > 0;
    toSea[band] = both ? EXCHANGE / lands[band] : 0;
    toLand[band] = both ? EXCHANGE / seas[band] : 0;
  }
  if (sea > 0) {
    for (let band = 0; band < BANDS; band++) {
      const albedo =
        bright - offset + decks[band] + (clouded ? ZENITH * (shape.zenith[band] - zenith) : 0);
      bared[band] = 1 - Math.max(0, Math.min(0.95, albedo));
      const held = banding
        ? base[band] + links[band] / SIZES[band] + links[band + 1] / SIZES[band]
        : local[band];
      const shared = held + (toLand[band] * held) / (held + toSea[band]);
      opened[band] = steady[band] + ((bared[band] - absorbing[band]) * annualLight[band]) / shared;
    }
    if (coupled) {
      landStores.fill(landStore);
      seaStores.fill(seaStore);
      pairedOf(
        shape,
        place.host / 4,
        turn,
        floor,
        [landStores, seaStores],
        [steady, opened],
        [absorbing, bared],
        [toSea, toLand],
        [onLand, atSea],
      );
      landed = null;
    } else {
      seriesFor(seaStore, seaStore, null, atSea, opened, bared);
    }
    boiledDown(atSea, count, boiling);
  }
  let frozenAny = false;
  const seaSpells: number[][] = [];
  const landSpells: number[][] = [];
  for (let band = 0; band < BANDS && sea > 0; band++) {
    let weight = 0;
    let warmest = Number.NEGATIVE_INFINITY;
    let coldest = Number.POSITIVE_INFINITY;
    let seaColdBand = 0;
    let seaFrozen = 0;
    for (let sample = 0; sample < count; sample++) {
      const at = sample * BANDS + band;
      const shine = shape.lit[at] + 1e-9;
      const heat = atSea[at];
      weight += shine;
      warmest = Math.max(warmest, heat);
      coldest = Math.min(coldest, heat);
      seaColdBand += heat < melting ? shine : 0;
      seaFrozen += heat < melting ? 1 : 0;
    }
    seaCold[band] = seaColdBand / weight;
    seaSpells[band] =
      seaFrozen > 0 && seaFrozen < count ? spellsUnder(atSea, band, count, melting) : NO_SPELLS;
    seaWinter[band] = seaSpells[band].length > 0 ? spanOf(seaSpells[band]) : seaFrozen / count;
    seaMargins[band] = warmest - melting;
    openMargins[band] = coldest - melting;
  }
  for (let band = 0; band < BANDS && sea > 0; band++) {
    lasting[band] = shareBelow(seaMargins, band);
    frozenAny ||= lasting[band] > 0;
  }
  if (frozenAny && coupled) {
    landStores.fill(landStore);
    for (let band = 0; band < BANDS; band++) {
      seaStores[band] = lasting[band] * landStore + (1 - lasting[band]) * seaStore;
    }
    pairedOf(
      shape,
      place.host / 4,
      turn,
      floor,
      [landStores, seaStores],
      [steady, steady],
      [absorbing, absorbing],
      [toSea, toLand],
      [onLand, atIce],
    );
    landed = null;
  } else if (frozenAny) {
    seriesFor(seaStore, landStore, lasting, atIce);
  }
  if (frozenAny) {
    boiledDown(atIce, count, boiling);
  }
  for (let band = 0; band < BANDS; band++) {
    let weight = 0;
    let landColdBand = 0;
    let landFrozen = 0;
    for (let sample = 0; sample < count; sample++) {
      const at = sample * BANDS + band;
      const shine = shape.lit[at] + 1e-9;
      weight += shine;
      landColdBand += onLand[at] < FREEZING ? shine : 0;
      landFrozen += onLand[at] < FREEZING ? 1 : 0;
    }
    landCold[band] = landColdBand / weight;
    landSpells[band] =
      snowy && landFrozen > 0 && landFrozen < count
        ? spellsUnder(onLand, band, count, FREEZING)
        : NO_SPELLS;
    landWinter[band] = landSpells[band].length > 0 ? spanOf(landSpells[band]) : landFrozen / count;
    landMargins[band] = snowy ? warmestQuarter(onLand, count, band) - FREEZING : 1;
  }
  const seaIce = new Array<number>(BANDS).fill(0);
  const seaCover = new Array<number>(BANDS).fill(0);
  const snowIce = new Array<number>(BANDS).fill(0);
  const iced = new Array<number>(BANDS).fill(0);
  let open = 0;
  let openMost = Number.NEGATIVE_INFINITY;
  let wet = 0;
  let frozen = 0;
  for (let band = 0; band < BANDS; band++) {
    const permanent = covered
      ? 1
      : capped !== null
        ? coveredShare(capped.spans, band)
        : snowy
          ? shareBelow(landMargins, band)
          : 0;
    snowIce[band] = snowy ? permanent + (1 - permanent) * landCold[band] : permanent;
    iced[band] = permanent;
    frozen += (lands[band] * permanent * SIZES[band]) / BANDS;
    if (sea > 0) {
      const perennial = lasting[band];
      seaCover[band] = Math.min(perennial, permanent);
      seaIce[band] = perennial - seaCover[band] + (1 - perennial) * seaCold[band];
      open += (seas[band] * (1 - shareBelow(openMargins, band)) * SIZES[band]) / BANDS;
      openMost =
        seas[band] > 0
          ? Math.max(
              openMost,
              lowOf(openMargins, band),
              openMargins[band],
              highOf(openMargins, band),
            )
          : openMost;
      wet += (seas[band] * (1 - perennial) * SIZES[band]) / BANDS;
      frozen += (seas[band] * perennial * SIZES[band]) / BANDS;
    } else {
      lasting[band] = permanent;
    }
  }
  const lows = new Array<number>(BANDS).fill(Number.POSITIVE_INFINITY);
  const highs = new Array<number>(BANDS).fill(Number.NEGATIVE_INFINITY);
  const water = frozenAny ? atIce : atSea;
  for (let sample = 0; sample < count; sample++) {
    for (let band = 0; band < BANDS; band++) {
      const at = sample * BANDS + band;
      const heat = sea > 0 ? lands[band] * onLand[at] + seas[band] * water[at] : onLand[at];
      lows[band] = Math.min(lows[band], heat);
      highs[band] = Math.max(highs[band], heat);
    }
  }
  let low = Number.POSITIVE_INFINITY;
  let high = Number.NEGATIVE_INFINITY;
  let coldest = Number.POSITIVE_INFINITY;
  let warm = Number.NEGATIVE_INFINITY;
  let rise = 0;
  let rimed = 0;
  const overWater = overWaterOf(basinedOf(given, place.water), place.mass, place.radius, place.bed);
  const coat = rimeOf(upper, laid, filled?.frost ?? null, place.radius, overWater);
  if (coat !== null) {
    rimedLifts(shape, zenith, bright, clouded, masked, coat.bright);
  }
  for (let band = 0; band < BANDS; band++) {
    low = Math.min(low, lows[band]);
    high = Math.max(high, highs[band]);
    coldest = Math.min(coldest, steady[band]);
    warm = Math.max(warm, steady[band]);
    const shine = (place.host * shape.mean[band] + place.lent * side[band] + place.fall) / 4;
    const ice = seaIce[band];
    const cover = seaCover[band];
    const snow = snowIce[band];
    const snowed = settled[band];
    const iced = icedLift(band, seas[band], ice, cover, snow, grounded, snowed, afloat);
    rise += shine * SIZES[band] * iced;
    if (coat !== null) {
      const share = coat.shares[band];
      rimed +=
        shine *
        SIZES[band] *
        share *
        (rimedLift(band, seas[band], ice, cover, snow, grounded, coat.wet, snowed, afloat) - iced);
    }
  }
  rise = lit > 0 ? rise / lit : 0;
  rimed = lit > 0 ? rimed / lit : 0;
  let moist: Moist | null = null;
  if (rained && banding) {
    const [ground, hottest, coldest] = monthsOf(shape, onLand);
    const every = Math.max(1, Math.round(count / SEASONS_KEPT));
    const seasons: [land: number[], sea: number[]][] = [];
    const overSea = sea > 0 ? water : onLand;
    for (let sample = 0; sample < count; sample += every) {
      const at = sample * BANDS;
      seasons.push([
        listOf(onLand.subarray(at, at + BANDS)),
        listOf(overSea.subarray(at, at + BANDS)),
      ]);
    }
    moist = {
      heat: listOf(steady),
      seasons,
      links: listOf(links),
      taken: listOf(forced),
      given: listOf(annual),
      open: seaIce.map((iced, band) => Math.max(0, 1 - iced - seaCover[band])),
      bare: snowIce.map((snowed) => Math.max(0, 1 - snowed)),
      iced,
      land: lands,
      sea: seas,
      air,
      weight: molarOf(climate.gases) / 1000,
      warmth: airHeatOf(climate.gases),
      pull: given.pull,
      hue: given.hue,
      carbon: (climate.gases[CARBON] ?? 0) * air,
      oxygen: (climate.gases[OXYGEN] ?? 0) * air,
      spin: Math.max(sky.day, 1),
      facing: sky.facing,
      ground,
      hottest,
      coldest,
    };
  }
  const decked =
    sea > 0 ? Math.max(0, BRIGHT_AIR + deck - bright) * openOf(seaIce, seaCover, annualLight) : 0;
  const damp = liquid >= DAMP_LEAST * place.mass;
  const vaporHeld = air >= activityOf(salt) * waterVapor(melting);
  const opens = vaporHeld && warmest >= melting;
  const beyond = capped === null || covering || liquid > capped.room;
  const frozenSea = laidSea && sea > 0 && !(wet > 0);
  let warmestSea = Number.NEGATIVE_INFINITY;
  for (let band = 0; band < BANDS && frozenSea; band++) {
    warmestSea = seas[band] > 0 ? Math.max(warmestSea, steady[band]) : warmestSea;
  }
  const through =
    frozenSea &&
    (flow > 0
      ? shell / sea <=
        (ICE_CONDUCT * Math.max(0, Real.log(melting / Math.min(warmestSea, melting)))) / flow
      : warmestSea < melting);
  const throughBy = !frozenSea
    ? Number.NEGATIVE_INFINITY
    : !(flow > 0)
      ? melting - warmestSea
      : shell === 0
        ? Number.POSITIVE_INFINITY
        : melting * Real.exp(-(shell / sea) * (flow / ICE_CONDUCT)) - warmestSea;
  const whiteFor = (white: number, lifts: Float64Array, out: Float64Array): void => {
    for (let band = 0; band < BANDS; band++) {
      const plain =
        bright - offset + decks[band] + (clouded ? ZENITH * (shape.zenith[band] - zenith) : 0);
      const albedo = thick ? plain + lifts[band] : white;
      whitened[band] = 1 - Math.max(0, Math.min(0.95, albedo));
      const alone = (4 * RADIATION * Real.pow(steady[band], 3)) / warming;
      const held = banding
        ? base[band] + links[band] / SIZES[band] + links[band + 1] / SIZES[band]
        : local[band];
      const more = (whitened[band] - absorbing[band]) * annualLight[band] * warming;
      whiteHeats[band] = Math.max(
        floor,
        heldHeat(Math.max(0, givenOff(steady[band]) + Math.min(1, alone / held) * more)),
      );
    }
    seriesFor(landStore, landStore, null, out, whiteHeats, whitened);
  };
  const gatheredBy = (mass: number): Caps =>
    capsOf(shape, place, aloft, mass, given.pull, landYear(), true, onCaps);
  const cappedThick = (caps: Caps): boolean =>
    caps.mobile * caps.thaw > MELTS_FROM * spannedShare(caps.spans) * area * ICE_DENSE;
  const movingOf = (): Moving | null => {
    if (!(laidSea ? through : capped !== null && cappedThick(capped))) {
      return null;
    }
    const [bare, snowed] = whitenessOf(given, place);
    whiteFor(bare, seaLifts, onIce);
    whiteFor(snowed, snowLifts, onCaps);
    const held = laidSea ? Math.max(liquid - basined, MOVING * liquid) : (capped?.mobile ?? liquid);
    const caps = gatheredBy(held);
    const cover = spannedShare(caps.spans);
    if (!(cover > 0)) {
      return null;
    }
    const laidShare = (band: number) => (sea > 0 ? seas[band] / sea : 1);
    const leaving = leaverOf(aloft);
    let blown = 0;
    for (let sample = 0; sample < count; sample++) {
      for (let band = 0; band < BANDS; band++) {
        const share = laidShare(band);
        blown +=
          share > 0
            ? (leaving(onIce[sample * BANDS + band]) * share * SIZES[band]) / (count * BANDS)
            : 0;
      }
    }
    return { pace: Math.max(0, blown - caps.blown), cover, held, thaw: caps.thaw };
  };
  const moving = given.leaving === true ? movingOf() : null;
  const edges = covered
    ? [-1, 1]
    : sea > 0
      ? spansBelow(seaMargins)
      : (capped?.spans ?? spansBelow(snowy ? landMargins : []));
  return {
    bands: {
      open,
      wet,
      flooded: sea,
      ice: Math.min(1, frozen),
      cold: coldest,
      warm,
      low,
      high,
      edges,
      snow: covered ? [-1, 1] : (capped?.spans ?? (snowy ? spansBelow(landMargins) : [])),
      bare: spansWithin(edges, spansBelow(leaving)),
      salt,
      facing: sky.facing,
      stores: storesOf(
        lying,
        groups,
        cools,
        place.radius,
        overWater,
        (given.sunk ?? 0) / given.pull,
      ),
    },
    winter: {
      sea: sea > 0 ? listOf(seaWinter) : [],
      land: snowy ? listOf(landWinter) : [],
      lands: sea > 0 ? [...lands] : [],
      ...spelled(seaSpells, landSpells),
    },
    frost: {
      sea: seaIce,
      cover: covered ? FROZEN_OVER.cover : seaCover,
      snow: snowIce,
      veil: covered && !thick && !snowing ? FROZEN_OVER.veil : veil,
      shut: covered,
      ...(snowing || afloat ? { settling: listOf(settled) } : {}),
      rime: coat === null ? null : { ...coat, lift: rimed },
    },
    heat: average,
    rise: rise + rimed - offset + decked,
    rimed,
    profile: { heat: listOf(steady), low: lows, high: highs, albedo: listOf(albedos) },
    moist,
    taken: absorbed,
    wet: wet > 0 ? Math.max(melting, coldest) : null,
    frozen: laidSea
      ? sea > 0 && !(wet > 0)
      : liquid > 0 && !covering && (capped === null ? warmest < FREEZING : liquid <= capped.room),
    covering,
    stuck,
    caps: capped?.spans ?? [],
    melts: !laidSea && !steaming && damp && beyond && opens,
    through,
    closing: through ? closingOf(shell / sea, warmestSea, flow, melting) : Number.POSITIVE_INFINITY,
    moving,
    margins: {
      melt:
        !laidSea && !steaming && damp && beyond && vaporHeld
          ? warmest - melting
          : Number.NEGATIVE_INFINITY,
      through: throughBy,
      open: openMost,
    },
  };
}

function meanOf(values: Float64Array): number {
  return values.reduce((sum, value, band) => sum + value * SIZES[band], 0) / values.length;
}

function highestOf(values: Float64Array): number {
  return values.reduce((most, value) => Math.max(most, value), 0);
}

function frostedOf(given: Volatiles, place: Place, frost: Frost, shape: Shape): number {
  const rimed = frost.rime?.lift ?? 0;
  if (given.frozen) {
    return rimed;
  }
  const lying = basinedOf(given, place.water);
  const poured = pouredOf(lying, place.mass, place.radius, place.bed, place.rise);
  const sea = poured.flooded;
  let lit = 0;
  let zenith = 0;
  for (let band = 0; band < BANDS; band++) {
    lit += shape.mean[band] * SIZES[band];
    zenith += shape.mean[band] * SIZES[band] * shape.zenith[band];
  }
  decks.fill(0);
  const grounded = place.ground !== undefined;
  liftsOf(shape, lit > 0 ? zenith / lit : 0, 0, whitenessOf(given, place), 1, place.ground);
  let rise = 0;
  for (let band = 0; band < BANDS; band++) {
    rise +=
      shape.mean[band] *
      SIZES[band] *
      icedLift(
        band,
        poured.lands === null ? sea : 1 - poured.lands[band],
        frost.sea[band],
        frost.cover[band],
        frost.snow[band],
        grounded,
        frost.settling?.[band] ?? 1,
        frost.shut !== true,
      );
  }
  const decked = sea > 0 ? (given.deck ?? 0) * openOf(frost.sea, frost.cover, shape.mean) : 0;
  return frost.veil * ((lit > 0 ? rise / lit : 0) - EARTH_ICE) + decked + rimed;
}

function apartIn(before: Rime | null, after: Rime | null): boolean {
  if (before === null || after === null) {
    return before !== after;
  }
  return (
    before.gas !== after.gas ||
    before.wet !== after.wet ||
    before.shares.some((share, band) => Math.abs(share - after.shares[band]) > RIME_CLOSE)
  );
}

function movedIn(before: Frost, after: Frost): boolean {
  const apart = (one: number[], other: number[]) =>
    one.some((share, band) => Math.abs(share - other[band]) > RIME_CLOSE);
  return (
    apart(before.sea, after.sea) ||
    apart(before.cover, after.cover) ||
    apart(before.snow, after.snow)
  );
}

export interface Lifted {
  rise: number;
  rimed: number;
  shine: number;
}

export function frostedRise(given: Volatiles, place: Place, before: Frost | null): Lifted {
  const frost = before !== null && !place.sky.facing ? before : bare();
  return {
    rise: frostedOf(given, place, frost, shapeOf(place.sky)),
    rimed: frost.rime?.lift ?? 0,
    shine: shineOf(frost.rime),
  };
}

export function thawedOf(before: Frost | null): number {
  if (before === null) {
    return 1;
  }
  const snow = before.snow.reduce((sum, share, band) => sum + share * SIZES[band], 0);
  return 1 - snow / before.snow.length;
}

function putPlace(place: Place): void {
  putKey(place.sky.lean);
  putKey(place.sky.stretch);
  putKey(place.sky.year);
  putKey(place.sky.day);
  putKeyFlag(place.sky.facing);
  if (place.lent > 0) {
    const lanterns = lanternsOf(place.sky);
    putKey(lanterns.length);
    for (const { share, lean } of lanterns) {
      putKey(share);
      putKey(lean);
    }
  }
  putKey(place.host);
  putKey(place.lent);
  putKey(place.fall);
  putKey(place.mass);
  putKey(place.radius);
  putKey(place.water);
  putKey(place.salt);
  putKeys(place.bed.made);
  putKey(place.rise ?? 0);
  putKeyFlag(place.ground !== undefined);
  putKey(place.ground ?? 0);
  putKeyMaybe(place.flow);
  putKeyFlag(place.steady === true);
  putKeyMaybe(place.white?.[0]);
  putKeyMaybe(place.white?.[1]);
}

function putFrost(frost: Frost | null): void {
  putKeyFlag(frost !== null);
  if (frost !== null) {
    putKeyFlag(frost.shut === true);
    putKeys(frost.sea);
    putKeys(frost.cover);
    putKeys(frost.snow);
    putKey(frost.veil);
    putKeyFlag(frost.settling !== undefined);
    if (frost.settling !== undefined) {
      putKeys(frost.settling);
    }
    putKeyFlag(frost.rime !== null);
    if (frost.rime !== null) {
      putKey(GASES.indexOf(frost.rime.gas));
      putKeys(frost.rime.shares);
      putKey(frost.rime.bright);
      putKey(frost.rime.shine);
      putKeyFlag(frost.rime.wet);
      putKey(frost.rime.lift);
    }
  }
}

export function zonedClimate(
  given: Volatiles,
  place: Place,
  before: Frost | null,
  rained = false,
): Zoned {
  if (given.laid === undefined) {
    const wet = zonedClimate({ ...given, laid: true }, place, before, rained);
    return wet.bands.flooded > 0 && wet.wet !== null
      ? wet
      : zonedClimate({ ...given, laid: false }, place, before, rained);
  }
  startKey();
  putVolatiles(given);
  putPlace(place);
  putFrost(before);
  putKeyFlag(rained);
  const key = sealKey();
  const zoned = zonings.find(key) ?? zonings.keep(key, zonedOf(given, place, before, rained));
  return zoned;
}

interface Tried {
  cold: number;
  miss: number;
}

interface Steps {
  most: number;
  plain: number;
}

interface Between {
  under: Tried | null;
  over: Tried | null;
  last: Tried | null;
}

function nextCold(tried: Tried, between: Between, steps: Steps): number {
  const { cold, miss } = tried;
  const { last } = between;
  if (miss > 0) {
    between.under = tried;
  } else {
    between.over = tried;
  }
  between.last = tried;
  const { under, over } = between;
  if (under !== null && over !== null && under.cold < over.cold) {
    const part = under.miss / (under.miss - over.miss);
    return under.cold + Math.max(0.1, Math.min(0.9, part)) * (over.cold - under.cold);
  }
  if (last === null) {
    return Math.max(1, cold + miss);
  }
  const bend = (miss - last.miss) / (cold - last.cold);
  const most = steps.most * Math.abs(miss);
  const step = bend < 0 ? -miss / bend : steps.plain * miss;
  return Math.max(1, cold + Math.max(-most, Math.min(most, step)));
}

function boxed({ under, over }: Between): boolean {
  return (
    under !== null &&
    over !== null &&
    under.cold < over.cold &&
    over.cold - under.cold <= COLD_CLOSE * over.cold
  );
}

export function turnedMean(sky: Sky, lent: number): number {
  const { mean } = shapeOf(sky);
  const side = lent > 0 ? lentBands(sky) : UNLENT;
  let heat = 0;
  let whole = 0;
  for (let band = 0; band < BANDS; band++) {
    const light = (1 - lent) * mean[band] + lent * side[band];
    heat += (Real.pow(light, 0.25) * SIZES[band]) / BANDS;
    whole += (light * SIZES[band]) / BANDS;
  }
  return heat / Real.pow(whole, 0.25);
}

export function loneCold(sky: Sky): number {
  const { mean } = shapeOf(sky);
  let least = Number.POSITIVE_INFINITY;
  let sum = 0;
  for (let band = 0; band < BANDS; band++) {
    least = Math.min(least, mean[band]);
    sum += (mean[band] * SIZES[band]) / BANDS;
  }
  return Math.max(DARK, Real.pow(least / sum, 0.25));
}

export const FROZEN_OVER: Frost = {
  sea: new Array(BANDS).fill(0),
  cover: new Array(BANDS).fill(1),
  snow: new Array(BANDS).fill(1),
  veil: 1,
  rime: null,
  shut: true,
};

export function vaporOpening(_light: number, boil: number, hue: number): number {
  const opens = (4 * vaporSent(FREEZING)) / (1 - iceAlbedo(hue)[0]);
  return Math.max(boil, opens);
}

function frozenOver(frost: Frost): boolean {
  const cover = frost.sea.map((ice, band) => ice + frost.cover[band]);
  return (
    frost.snow.every((share) => share >= FROZEN_LEAST) &&
    (cover.every((share) => share >= FROZEN_LEAST) || cover.every((share) => share === 0))
  );
}

function sheetMost(mass: number, radius: number): number {
  const pull = gravityOf(mass, radius);
  const thick = Math.sqrt((2 * YIELD * Math.PI * radius) / (ICE_DENSE * pull));
  return ICE_DENSE * 4 * Math.PI * Real.pow(radius, 2) * thick;
}

function zonedOf(given: Volatiles, place: Place, before: Frost | null, rained: boolean): Zoned {
  const { mass, radius, water, steady } = place;
  const [ice] = whitenessOf(given, place);
  const iced = given.frozen ? brightWith(ice, given.risen) : ice;
  const shut =
    steady === true &&
    before !== null &&
    frozenOver(before) &&
    lightAt(given.glow, given.distance) < boilsAt(given);
  const laid = given.laid === true;
  if (
    steady === true &&
    !laid &&
    !given.frozen &&
    !place.sky.facing &&
    water >= DAMP_LEAST * mass
  ) {
    return branchedOf(given, place, before, rained, shut);
  }
  if (!laid && shut && before.shut === true && !given.frozen && water > sheetMost(mass, radius)) {
    const still = solvedOf({ ...given, iced }, place, before, rained);
    if (still.frozen) {
      return still;
    }
  }
  const found = solvedOf(given, place, before, rained);
  if (
    laid ||
    (found.melts && !(found.covering && water >= ICY_SHARE * mass)) ||
    (!found.covering && (!shut || found.frozen))
  ) {
    return found;
  }
  const over = solvedOf({ ...given, iced, cold: found.cold }, place, before, rained);
  return over.frozen ? over : found;
}

function branchedOf(
  given: Volatiles,
  place: Place,
  before: Frost | null,
  rained: boolean,
  shut: boolean,
): Zoned {
  const { mass, radius, water } = place;
  const iced = { ...given, iced: whitenessOf(given, place)[0] };
  if (shut) {
    const still = solvedOf(iced, place, before, rained);
    return still.frozen ? still : solvedOf(given, place, before, rained);
  }
  const found = solvedOf(given, place, before, rained);
  const capped = water <= sheetMost(mass, radius) && water < ICY_SHARE * mass;
  const warm = capped
    ? found.melts || !(found.stuck || frozenOver(found.frost))
    : (found.melts && !(found.covering && water >= ICY_SHARE * mass)) || !found.covering;
  if (warm) {
    return found;
  }
  const over = solvedOf({ ...iced, cold: found.cold }, place, before, rained);
  return over.frozen ? over : found;
}

interface Sought extends Zoned, Pick<Read, "covering" | "stuck"> {
  rise: number;
}

function solvedOf(given: Volatiles, place: Place, before: Frost | null, rained: boolean): Sought {
  const found = soughtFrom(given, place, before, rained, null, false);
  const from = given.cold ?? Number.POSITIVE_INFINITY;
  const leapt = ({ cold, climate }: Sought) =>
    Number.isFinite(from) &&
    Math.max(cold, from) > NIGHT_APART * Math.min(cold, from) &&
    holdsAny(given, climate, from, cold);
  if (!place.sky.facing || !leapt(found)) {
    return found;
  }
  const stood = soughtFrom(given, place, before, rained, null, true);
  return soughtFrom(given, place, before, rained, stood, false);
}

function soughtFrom(
  given: Volatiles,
  place: Place,
  before: Frost | null,
  rained: boolean,
  start: Pick<Sought, "frost" | "rise"> | null,
  held: boolean,
): Sought {
  const shape = shapeOf(place.sky);
  const side = place.lent > 0 ? lentBands(place.sky) : UNLENT;
  const facing = place.sky.facing;
  let frost = start?.frost ?? (before !== null && !facing ? before : bare());
  const opening = frost;
  const exempt = given.frozen;
  const snowing = !exempt && given.laid !== true && given.iced !== undefined;
  const rise = start?.rise ?? frostedOf(given, place, frost, shape);
  let cold = given.cold ?? Number.POSITIVE_INFINITY;
  interface Reckoned {
    at: number;
    climate: Climate;
    read: Read;
    miss: number;
    iced: Frost;
    near: boolean;
    met: boolean;
    cold: number;
    capped: boolean;
  }
  const reckon = (at: number, rimed: number, hint?: number): Reckoned => {
    let near = hint;
    let last = cold;
    const asked: number[] = [];
    const between: Between = { under: null, over: null, last: null };
    const climateNow = (): Climate =>
      climateOf({
        ...given,
        ...(place.flow === undefined ? {} : { flow: place.flow }),
        salt: saltinessOf(place.salt, basinedOf(given, place.water)),
        rise: at,
        rimed,
        shine: shineOf(frost.rime),
        cold,
        ...(near === undefined ? {} : { hint: near }),
      });
    const bandedAt = (
      climate: Climate,
      frosted: number | null,
      again: (cold: number) => boolean,
    ) => {
      const told = (coldest: number) => {
        if (Number.isNaN(coldest)) {
          missedAt("number");
        }
        return again(coldest);
      };
      return banded(climate, given, place, frost, shape, side, exempt, rained, cold, frosted, told);
    };
    const reckonedOf = (climate: Climate, read: Read, capped: boolean): Reckoned => {
      const thin = climate.air < THICK_AIR && !snowing && !seaLit(given);
      const used = thin ? rimed : at;
      const miss = (exempt || thin ? read.rimed : read.rise) - used;
      const near = Math.abs(miss) <= SETTLED;
      const met = near && (exempt || thin || !movedIn(frost, read.frost));
      return { at: used, climate, read, miss, iced: frost, near, met, cold, capped };
    };
    const meltingAt = (point: number): Reckoned | null => {
      const frozen = given.cold !== undefined && last < point;
      const aimed = cold;
      cold = point;
      const climate = climateNow();
      const missOf = (frosted: number): number => {
        let miss = 0;
        bandedAt(climate, frosted, (coldest) => {
          miss = Math.abs(coldest - point) > COLD_CLOSE * coldest ? coldest - point : 0;
          return true;
        });
        return miss;
      };
      let frosted = frozen ? 1 : 0;
      let miss = missOf(frosted);
      if (frozen ? miss > 0 : miss < 0) {
        frosted = 1 - frosted;
        miss = missOf(frosted);
        if (frozen ? miss < 0 : miss > 0) {
          frosted = bracketedRoot((share) => -missOf(share), 0, 1, FROST_CLOSE, "cold-trap").value;
          miss = 0;
        }
      }
      if (miss === 0) {
        const read = bandedAt(climate, frosted, () => false);
        return read === null ? null : reckonedOf(climate, read, false);
      }
      if ((aimed - point) * miss > 0) {
        cold = aimed;
      } else {
        last = point;
        cold = nextCold({ cold, miss }, between, facing ? CAREFUL : QUICK);
      }
      return null;
    };
    const nextMelting = () => (held ? null : meltingBetween(given, last, cold, asked));
    const turnOf = (_: Reckoned | null, turn: number): Reckoned | null => {
      for (let point = nextMelting(); point !== null; point = nextMelting()) {
        asked.push(point);
        const melting = meltingAt(point);
        if (melting !== null) {
          return melting;
        }
      }
      const climate = climateNow();
      let found = cold;
      let capped = false;
      const again = (coldest: number) => {
        found = held ? cold : coldest;
        const apart =
          !boxed(between) &&
          Math.abs(found - cold) > COLD_CLOSE * found &&
          holdsAny(given, climate, cold, found);
        capped = apart && turn >= COLD_TURNS;
        return apart && turn < COLD_TURNS;
      };
      const read = bandedAt(climate, null, again);
      if (read !== null) {
        cold = turn >= COLD_TURNS || boxed(between) ? cold : found;
        return reckonedOf(climate, read, capped);
      }
      last = Number.isFinite(cold) ? cold : found;
      cold = Number.isFinite(cold)
        ? nextCold({ cold, miss: found - cold }, between, facing ? CAREFUL : QUICK)
        : found;
      near = climate.heat;
      return null;
    };
    return fixedPoint(
      null,
      turnOf,
      (now) => now !== null && !now.capped,
      COLD_TURNS + 1,
      "cold-trap",
    ).value as Reckoned;
  };
  const done = (found: Reckoned): Sought => ({
    rise: found.at,
    climate: { ...found.climate, heat: found.read.heat },
    shift: found.read.heat - found.climate.heat,
    bands: found.read.bands,
    winter: found.read.winter,
    frost: found.read.frost,
    profile: found.read.profile,
    rain: found.read.moist === null ? null : rainOf(found.read.moist),
    taken: found.read.taken,
    cold: found.cold,
    wet: found.read.wet,
    frozen: found.read.frozen,
    laid: given.laid === true,
    covering: found.read.covering,
    stuck: found.read.stuck,
    caps: found.read.caps,
    melts: found.read.melts,
    through: found.read.through,
    closing: found.read.closing,
    moving: found.read.moving,
    margins: found.read.margins,
  });
  const rimed = fixedPoint(
    reckon(rise, frost.rime?.lift ?? 0),
    (last) => {
      frost = last.read.frost;
      const near = last.at + last.miss;
      return reckon(near, near, last.climate.heat);
    },
    (last) => !apartIn(frost.rime, last.read.frost.rime),
    RIME_ROUNDS,
    "rime",
  ).value;
  interface Marching {
    last: Reckoned;
    other: Reckoned | null;
    ended: boolean;
  }
  interface Balance {
    found: Reckoned;
    stands: boolean;
  }
  let restless = false;
  let rewalking = false;
  let leap: Reckoned | null = null;
  const openIn = ({ read }: Reckoned) => read.bands.open > 0;
  const settledAt = (at: number, hint: number): Reckoned => {
    const seen: Reckoned[] = [];
    const turnFrom = ({ read }: Reckoned) =>
      seen.findIndex(({ iced }) => !movedIn(iced, read.frost));
    const { value } = fixedPoint(
      reckon(at, at, hint),
      (last) => {
        seen.push(last);
        frost = last.read.frost;
        return reckon(at, at, last.climate.heat);
      },
      (last) => !movedIn(last.iced, last.read.frost) || turnFrom(last) >= 0,
      ICE_ROUNDS,
      null,
    );
    if (!movedIn(value.iced, value.read.frost)) {
      return value;
    }
    const from = turnFrom(value);
    if (from < 0) {
      restless = true;
      return value;
    }
    const sides = [...seen.slice(from), value].sort(
      (one, other) => Math.abs(one.miss) - Math.abs(other.miss),
    );
    const [nearest] = sides;
    const parted = nearest.near || sides.some(({ miss }) => miss * nearest.miss < 0);
    const shuts = !rewalking && given.laid === true && sides.some(({ read }) => read.wet === null);
    restless ||= parted && shuts;
    return parted && !shuts ? { ...nearest, met: true } : nearest;
  };
  const overFrom = ({ read, climate }: Reckoned): Balance | null => {
    const { wet, profile } = read;
    if (given.laid !== true || (wet !== null && profile.heat.some((heat) => heat >= wet))) {
      return null;
    }
    const { sea, cover } = FROZEN_OVER;
    frost = { ...read.frost, sea, cover };
    const at = frostedOf(given, place, frost, shape);
    const over = reckon(at, at, climate.heat);
    if (movedIn(over.iced, over.read.frost)) {
      return null;
    }
    restless = false;
    const { found } = balanceFrom(over, true);
    return found.met && !movedIn(over.iced, found.read.frost) ? { found, stands: true } : null;
  };
  const balanceFrom = (start: Reckoned, settling = false): Balance => {
    const weighed = settling ? settledAt : (at: number, hint: number) => reckon(at, at, hint);
    const solver = settling ? null : "rise";
    let reach = 1;
    const march = fixedPoint<Marching>(
      { last: start, other: null, ended: false },
      ({ last }) => {
        frost = last.read.frost;
        const wide = Math.abs(last.miss) > RIPPLE;
        const stride = wide ? reach * last.miss : last.miss;
        const near = Math.max(RISES[0], Math.min(RISES[1], last.at + stride));
        const next = weighed(near, last.climate.heat);
        if (!settling && (wide || openIn(next) !== openIn(last))) {
          leap ??= last;
        }
        const ringed = last.near && next.near && !movedIn(last.iced, next.read.frost);
        if (next.met || ringed || (settling && restless)) {
          return { last: next, other: null, ended: true };
        }
        const first = last.iced === opening && movedIn(opening, last.read.frost);
        if (!first && !last.near && !next.near && next.miss * last.miss < 0) {
          return { last, other: next, ended: false };
        }
        const slow = Math.abs(next.miss) > 0.5 * Math.abs(last.miss);
        reach = wide ? (slow ? 2 * reach : reach) : 1;
        return { last: next, other: null, ended: !last.near && next.at === last.at };
      },
      ({ other, ended }) => ended || other !== null,
      RISE_STRIDES,
      solver,
    );
    restless ||= settling && !march.converged;
    const marched = march.value;
    if (marched.other === null) {
      return { found: marched.last, stands: true };
    }
    let near = marched.last;
    let far = marched.other;
    let latest = near;
    const ahead = Math.sign(near.miss);
    const root = bracketedRoot(
      (at) => {
        frost = near.read.frost;
        latest = weighed(at, near.climate.heat);
        return latest.met || (settling && restless) ? 0 : latest.miss;
      },
      Math.min(near.at, far.at),
      Math.max(near.at, far.at),
      RISE_CLOSED,
      solver,
      {
        start: near.at,
        known: near.miss,
        most: RISE_ROUNDS,
        step: (at) => {
          if (at !== near.at) {
            if (Math.sign(latest.miss) === ahead) {
              near = latest;
            } else {
              far = latest;
            }
          }
          const weight = near.miss / (near.miss - far.miss);
          return near.at + Math.max(0.1, Math.min(0.9, weight)) * (far.at - near.at);
        },
      },
    );
    restless ||= settling && !root.converged;
    const best = root.converged && Math.abs(latest.miss) <= Math.abs(near.miss) ? latest : near;
    const back = start.near && Math.abs(best.at - start.at) <= RISE_CLOSED;
    const jumped = root.converged && !best.met && (back || !best.near);
    if (jumped && !settling) {
      frost = near.read.frost;
      restless = false;
      const settled = settledAt(near.at, near.climate.heat);
      const second = restless ? null : balanceFrom(settled, true);
      if (second !== null && !restless) {
        return second;
      }
      const over = overFrom(near);
      if (over !== null) {
        return over;
      }
    }
    if (jumped && !rewalking) {
      missedAt("rise-jump");
    }
    return { found: best, stands: best.met || jumped || !best.near };
  };
  const { found } = fixedPoint<Balance>(
    { found: rimed, stands: rimed.met },
    ({ found }) => balanceFrom(found),
    ({ stands }) => stands,
    RIME_ROUNDS,
    "rise",
  ).value;
  const from = leap ?? rimed;
  if (!facing || !found.met || openIn(found) || !openIn(from) || found.at - from.at <= RIPPLE) {
    return done(found);
  }
  cold = from.cold;
  frost = from.read.frost;
  restless = false;
  rewalking = true;
  const { found: nearer } = balanceFrom(settledAt(from.at, from.climate.heat), true);
  const passed = nearer.met && !restless && found.at - nearer.at > RIPPLE;
  return done(passed ? nearer : found);
}
