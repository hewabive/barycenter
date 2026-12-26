import { type Mixture, metalsOf } from "./cloud.ts";
import { TURBULENCE } from "./disks.ts";
import {
  bornWithinOf,
  type GasDisk,
  gasOpacityOf,
  type Heats,
  heatOf,
  heatWithFall,
  heightOf,
  VISCOSITY,
} from "./nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  EARTH_RADIUS,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_MASS,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import { FREEZING, solidsOf } from "./solids.ts";

export interface Place {
  surface: number;
  height: number;
  heat: number;
  surfaceFall: number;
  heatFall: number;
  flux: number;
  stokes: number;
  solids: number;
  size: number;
  bulk: number;
  opacity: number;
}

export interface Torque {
  lindblad: number;
  corotation: number;
}

export interface Medium {
  star: number;
  end: number;
  viscosity: number;
  turbulence: number;
  gapViscosity?: number;
  bare?: boolean;
  fill(place: Place, orbit: number, time: number): void;
  solidsIn?(inner: number, outer: number): number;
  torqueAt?(place: Place): Torque;
  laid?: number;
  dust?: number;
  frontAt?(time: number): Front;
  madeIn?(near: number, far: number, share: number): number;
  turnAfter?(time: number, until: number): number;
  leftBeyond?(orbit: number): number;
  vapourIn?(near: number, far: number, share: number): number;
}

export interface Front {
  orbit: number;
  share: number;
}

export interface Seed {
  mass: number;
  orbit: number;
  time: number;
  edge: number;
  stirred?: number;
}

export interface CoreNode {
  time: number;
  orbit: number;
  heat: number;
  solids: number;
  pebbles: number;
  gas: number;
  capture: number;
  eccentricity: number;
  inclination: number;
}

export interface CoreTrack {
  nodes: CoreNode[];
  isolated: number | undefined;
  crossover: number | undefined;
  ended: "gas" | "edge";
}

const STEP = { growth: 0.2, drift: 0.05, time: 0.25, swarm: 0.5, first: YEAR, most: 4000 };
const SWARM_NUDGE = 1e-6;
const NUDGED = 1 + SWARM_NUDGE;
const NUDGED_LOG = Real.log(NUDGED);
const HILL_STOKES = 0.1;
const ISOLATION = { share: (25 * EARTH_MASS) / SUN_MASS, height: 0.05, turbulence: 1e-3 };
const GAP = { depth: 0.04, corotation: 20 };
const ROUNDING = 0.78;
const WEAKENING = { turned: 2.02, low: 2.25, power: 1.2, high: 2.84, half: 0.5, least: 0.01 };
const CAPTURE = 0.29;
const ENVELOPE = {
  cooling: [-13.139, 3.771, 1.362, 0.125, 0.202, 0.546, -0.35, -0.67],
  contracting: [1.718, 6.503, 6.171, -2.936, 0.214, -1.983, 5.4, -0.422],
  solids: Real.exp(-2.626),
  core: 10 * EARTH_MASS,
  share: 0.1,
  heat: 100,
  density: 1e-9,
  hill: 1 / 4,
  least: 1e-8,
  rounds: 200,
  close: 4e-15,
  stride: 0.05,
  turns: 8,
};
const LINDBLAD = [-2.5, -1.7, 0.1];
const TESTED_WARMING = -0.2;
const COROTATION = {
  horseshoe: 1.1,
  linear: 0.7,
  entropy: 7.9,
  rise: 2.2,
  fall: 1.4,
  width: 1.1,
  fading: 1.3,
};
const ADIABATIC = 1.4;
const CONDUCTION = 16;
const BENDS = [8 / (45 * Math.PI), 28 / (45 * Math.PI)].map((at) => ({
  edge: Math.sqrt(at),
  rise: (16 / 25) * Real.pow(at, -0.75),
  fall: (9 / 25) * Real.pow(at, 4 / 3),
}));
const SEED = 0.01 * EARTH_MASS;
const PLANETESIMALS = {
  size: 300,
  rocky: 3200,
  icy: 1000,
  reference: 5.2 * ASTRONOMICAL_UNIT,
  fall: 1.5,
  cut: 0.5,
  zone: 5,
  stirring: 10,
  cold: 2.31,
};
const DRAG = { coefficient: 1, friction: 1.211, reynolds: 20, crossing: 2e-19 };
const ENVELOPE_OPACITY = 1e-3;
const CORE_FIT = { bend: [-0.20945, 0.0804, 0.394], rocky: [6.41, 3.19], icy: [6.88, 4.02] };
const SOLIDS_GRID = { from: 1e-4, to: 4, cells: 512 };
const DUST_GRID = { reach: 40, cells: 1024 };
const CONDENSED: [number, number][] = [
  [670, 0.373],
  [159, 0.404],
  [133, 0.725],
  [92, 0.8],
  [79, 0.818],
  [28, 0.937],
  [21, 0.984],
];
const LAID = { mass: 2e-3 * SUN_MASS, radius: 10 * ASTRONOMICAL_UNIT, power: 1.6 };
const FRONT = { growth: 0.05, pebbles: 0.5 };

export interface CoreState {
  time: number;
  orbit: number;
  solids: number;
  pebbles: number;
  gas: number;
  eccentricity: number;
  inclination: number;
  removed: number;
  thinned: number;
}

export interface CoreRates {
  flux: number;
  inflow: number;
  solids: number;
  pebbles: number;
  gas: number;
  core: number;
  cooling: number;
  contracting: number;
  held: number;
  round: { lindblad: number; corotation: number; height: number };
  drift: number;
  slope: number;
  rounding: number;
  isolation: number;
  heat: number;
  capture: number;
  removed: number;
  zone: number;
  pace: number;
  share: number;
  offered: number;
  stirred: [number, number];
  damped: [number, number];
  cold: number;
  squares: [number, number];
  pull: [number, number];
  bend: [number, number];
}

export interface Core {
  state: CoreState;
  rates: CoreRates;
  middle?: CoreRates;
  isolated: number | undefined;
  crossover: number | undefined;
  feeding: number;
  held: boolean;
  stretch: number;
  ended: "gas" | "edge";
  refresh(): void;
  stretchTo(stretch: number): void;
  settle(): void;
  spanOf(): number;
  step(span: number): void;
}

const restingRates = (): CoreRates => ({
  flux: 0,
  inflow: 0,
  solids: 0,
  pebbles: 0,
  gas: 0,
  core: 0,
  cooling: 0,
  contracting: 0,
  held: 0,
  round: { lindblad: 0, corotation: 0, height: 1 },
  drift: 0,
  slope: 0,
  rounding: 0,
  isolation: Number.POSITIVE_INFINITY,
  heat: 0,
  capture: 0,
  removed: 0,
  zone: 0,
  pace: 0,
  share: 0,
  offered: 0,
  stirred: [0, 0],
  damped: [0, 0],
  cold: 0,
  squares: [0, 0],
  pull: [0, 0],
  bend: [0, 0],
});

export const emptyPlace = (): Place => ({
  surface: 0,
  height: 0,
  heat: 0,
  surfaceFall: 0,
  heatFall: 0,
  flux: 0,
  stokes: 0,
  solids: 0,
  size: 0,
  bulk: 0,
  opacity: 0,
});

export const seedOf = (orbit: number, edge: number): Seed => ({
  mass: SEED,
  orbit,
  time: 0,
  edge,
});

export const zoneOf = (orbit: number, mass: number, star: number) =>
  PLANETESIMALS.zone * orbit * Real.cbrt(mass / (3 * star));

export const pressureFallOf = (surfaceFall: number, heatFall: number) =>
  surfaceFall + heatFall / 2 + 1.5;

export function isolationOf(height: number, turbulence: number, fall: number, star: number) {
  return (
    isolationShareOf(turbulence) *
    star *
    Real.pow(height / ISOLATION.height, 3) *
    (1 + (fall - 2.5) / 6)
  );
}

function isolationShareOf(turbulence: number): number {
  return (
    ISOLATION.share *
    (0.34 * Real.pow(Real.log(ISOLATION.turbulence) / Real.log(turbulence), 4) + 0.66)
  );
}

function bendOf(saturation: number, { edge, rise, fall }: (typeof BENDS)[number]): number {
  return saturation < edge
    ? rise * saturation * Math.sqrt(saturation)
    : 1 - fall / Real.pow(saturation * Real.cbrt(saturation), 2);
}

const fadingOf = (saturation: number) => 1 / (1 + Real.pow(saturation / COROTATION.fading, 2));

export function coolingOf(place: Place, orbit: number, star: number): number {
  const { heat, height, surface, opacity } = place;
  const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const thick = height * orbit;
  const density = surface / (Math.sqrt(2 * Math.PI) * thick);
  const held = 3 * opacity * density * density * thick * thick * turn * turn;
  if (!(held > 0)) {
    return Number.POSITIVE_INFINITY;
  }
  const diffusion =
    (CONDUCTION * ADIABATIC * (ADIABATIC - 1) * RADIATION * Real.pow(heat, 4)) / held;
  return diffusion / (orbit * orbit * turn);
}

export function effectiveOf(cooling: number, height: number): number {
  const share = (2 * cooling) / (3 * height * height * height);
  if (!Number.isFinite(share)) {
    return 1;
  }
  const gamma = ADIABATIC;
  const root = Math.sqrt(
    Real.pow(gamma * gamma * share * share + 1, 2) - 16 * share * share * (gamma - 1),
  );
  const rest =
    (Real.pow(gamma, 4) * share * share + 2 * gamma * gamma - 16 * (gamma - 1)) / (root + 1);
  return (2 * gamma) / (gamma + 0.5 * Math.sqrt(2 * (rest + gamma * gamma)));
}

export function torqueOf(place: Place, ratio: number, viscous: number, cooling: number): Torque {
  const { surfaceFall, heatFall, height } = place;
  const { horseshoe, linear, entropy, rise, fall, width } = COROTATION;
  const effective = effectiveOf(cooling, height);
  const ideal = heatFall - (ADIABATIC - 1) * surfaceFall;
  const lindblad =
    (LINDBLAD[0] + LINDBLAD[1] * Math.max(heatFall, TESTED_WARMING) + LINDBLAD[2] * surfaceFall) /
    effective;
  const half = (width / Real.pow(effective, 0.25)) * Math.sqrt(ratio / height);
  const turned = (half * half * half) / (2 * Math.PI);
  const stirred = (2 / 3) * Math.sqrt(turned / viscous);
  const cooled = Math.sqrt(turned / cooling);
  const [heldStirred, heldCooled] = [bendOf(stirred, BENDS[0]), bendOf(cooled, BENDS[0])];
  const [lostStirred, lostCooled] = [bendOf(stirred, BENDS[1]), bendOf(cooled, BENDS[1])];
  const barotropic =
    ((horseshoe * fadingOf(stirred) * heldStirred + (1 - lostStirred) * linear) *
      (1.5 - surfaceFall)) /
    effective;
  const entropic =
    ((entropy / effective) *
      fadingOf(stirred) *
      fadingOf(cooled) *
      Math.sqrt(heldStirred * heldCooled) +
      Math.sqrt((1 - lostStirred) * (1 - lostCooled)) * (rise - fall / effective)) *
    (ideal / effective);
  return { lindblad, corotation: barotropic + entropic };
}

export function weakenedOf(
  { lindblad, corotation, height }: CoreRates["round"],
  stretch: number,
): { drift: number; slope: number } {
  if (stretch === 0) {
    return { drift: lindblad + corotation, slope: 0 };
  }
  const { turned, low, power, high, half, least } = WEAKENING;
  const share = stretch / height;
  const [beside, beyond] = [(share / turned) * (share / turned), (share / high) * (share / high)];
  const against = beside * beside;
  const [slow, fast] = [Real.pow(share / low, power), beyond * beyond * beyond];
  const whole = 1 + slow + fast;
  const fading = stretch / (half * height + least);
  const held = corotation * Real.exp(-fading);
  return {
    drift: (lindblad * (1 - against)) / whole + held,
    slope:
      (-lindblad * (4 * against * whole + (1 - against) * (power * slow + 6 * fast))) /
        (whole * whole) -
      fading * held,
  };
}

export interface EnvelopeTerms {
  core: number;
  cooling: number;
  contracting: number;
  solids: number;
  held: number;
}

export function envelopeTermsOf(
  core: number,
  solids: number,
  heat: number,
  density: number,
  orbit: number,
  star: number,
  held: number,
): EnvelopeTerms {
  const [scale, byCore, , byHeat, byDensity, byOrbit, byOuter, bySquare] = ENVELOPE.cooling;
  const [high, byCoreHigh, , byHeatHigh, byDensityHigh, byOrbitHigh, byOuterHigh, bySquareHigh] =
    ENVELOPE.contracting;
  const earths = Real.log(core / ENVELOPE.core);
  const bondi = (GRAVITY * core * GAS_WEIGHT * DALTON) / (BOLTZMANN * heat);
  const hill = orbit * Real.cbrt(core / (3 * star));
  const [warmth, thickness, distance, outer] = [
    Real.log(heat / ENVELOPE.heat),
    Real.log(density / ENVELOPE.density),
    Real.log(orbit / ASTRONOMICAL_UNIT),
    -Real.log(1 + bondi / (ENVELOPE.hill * hill)),
  ];
  return {
    core,
    cooling:
      (Real.exp(
        scale +
          byCore * earths +
          byHeat * warmth +
          byDensity * thickness +
          byOrbit * distance +
          byOuter * outer +
          bySquare * warmth * warmth,
      ) *
        EARTH_MASS) /
      YEAR,
    contracting:
      (Real.exp(
        high +
          byCoreHigh * earths +
          byHeatHigh * warmth +
          byDensityHigh * thickness +
          byOrbitHigh * distance +
          byOuterHigh * outer +
          bySquareHigh * warmth * warmth,
      ) *
        EARTH_MASS) /
      YEAR,
    solids,
    held,
  };
}

const [, COOLING_BY_CORE, COOLING_FALL] = ENVELOPE.cooling;
const [, CONTRACTING_BY_CORE, CONTRACTING_RISE] = ENVELOPE.contracting;
const ENVELOPE_LEAST = ENVELOPE.least;
const ENVELOPE_SHARE = ENVELOPE.share;
const ENVELOPE_SOLIDS = ENVELOPE.solids;

function grownRateOf(
  cooled: number,
  contracted: number,
  envelope: number,
  core: number,
  solids: number,
  held: number,
): number {
  const share = Math.max(envelope, ENVELOPE_LEAST * core) / core;
  const radiated =
    cooled * Real.pow(share / ENVELOPE_SHARE, -COOLING_FALL) +
    contracted * Real.pow(share, CONTRACTING_RISE);
  return Math.min((radiated - solids) / ENVELOPE_SOLIDS, held);
}

export function envelopeRateOf(terms: EnvelopeTerms, envelope: number, core = terms.core): number {
  const { cooling, contracting, solids, held } = terms;
  if (!(cooling > 0) || !(core > 0)) {
    return 0;
  }
  const grown = core / terms.core;
  return grownRateOf(
    cooling * Real.pow(grown, COOLING_BY_CORE),
    contracting * Real.pow(grown, CONTRACTING_BY_CORE),
    envelope,
    core,
    solids,
    held,
  );
}

export function envelopeAfterOf(
  terms: EnvelopeTerms,
  envelope: number,
  span: number,
  core: number,
): number {
  const least = ENVELOPE.least * core;
  const from = Math.max(envelope, least);
  if (!(terms.cooling > 0) || !(span > 0) || !(core > 0)) {
    return envelope;
  }
  const most = from + span * Math.max(0, terms.held);
  const grown = core / terms.core;
  const cooled = terms.cooling * Real.pow(grown, COOLING_BY_CORE);
  const contracted = terms.contracting * Real.pow(grown, CONTRACTING_BY_CORE);
  const { solids, held } = terms;
  const missOf = (level: number) => {
    const mass = Real.exp(level);
    return mass - from - span * grownRateOf(cooled, contracted, mass, core, solids, held);
  };
  const start = Real.log(from);
  let [low, high] = [start, start];
  let [lowMiss, highMiss] = [missOf(low), 0];
  if (lowMiss < 0) {
    const top = Real.log(most);
    const isMetBy = (edge: number) => {
      for (let stride = ENVELOPE.stride; low < edge; stride *= 2) {
        high = Math.min(edge, low + stride);
        highMiss = missOf(high);
        if (highMiss >= 0) {
          return true;
        }
        [low, lowMiss] = [high, highMiss];
      }
      return false;
    };
    const rise = CONTRACTING_RISE * contracted;
    const slack = (ENVELOPE_SOLIDS * core) / span;
    const fall = COOLING_FALL * cooled * Real.pow(ENVELOPE_SHARE, COOLING_FALL);
    const turnedOf = (falling: number) =>
      Real.pow((slack + falling) / rise, 1 / (CONTRACTING_RISE - 1));
    let turn = turnedOf(0);
    if (!isMetBy(Math.min(top, Real.log(turn * core)))) {
      for (let round = 0; low < top && round < ENVELOPE.turns; round++) {
        turn = turnedOf(fall * Real.pow(turn, -COOLING_FALL - 1));
      }
      if (!isMetBy(Math.min(top, Real.log(turn * core)))) {
        return most;
      }
    }
  } else if (from === least) {
    return least;
  } else {
    [high, highMiss] = [low, lowMiss];
    const bottom = Real.log(least);
    for (let stride = ENVELOPE.stride; ; stride *= 2) {
      low = Math.max(bottom, high - stride);
      lowMiss = missOf(low);
      if (lowMiss < 0) {
        break;
      }
      if (low <= bottom) {
        return least;
      }
      [high, highMiss] = [low, lowMiss];
    }
  }
  const close = ENVELOPE.close * Math.max(1, Math.abs(low));
  let [lowSize, highSize] = [-lowMiss, highMiss];
  for (let round = 0; round < ENVELOPE.rounds && high - low > close; round++) {
    const level = (low * highMiss - high * lowMiss) / (highMiss - lowMiss);
    if (!(level > low && level < high)) {
      break;
    }
    const miss = missOf(level);
    if (miss < 0) {
      [low, lowMiss, lowSize] = [level, miss, -miss];
      highMiss /= 2;
    } else {
      [high, highMiss, highSize] = [level, miss, miss];
      lowMiss /= 2;
    }
  }
  return Real.exp(lowSize < highSize ? low : high);
}

export function coreRadiusOf(mass: number, icy: boolean): number {
  const [scale, size] = icy ? CORE_FIT.icy : CORE_FIT.rocky;
  const [first, bend, power] = CORE_FIT.bend;
  const scaled = mass / (scale * EARTH_MASS);
  return (
    size *
    EARTH_RADIUS *
    Real.pow(10, first + Real.log10(scaled) / 3 - bend * Real.pow(scaled, power))
  );
}

export function captureOf(
  mass: number,
  core: number,
  hill: number,
  gas: number,
  heat: number,
  rate: number,
  size: number,
  bulk: number,
  eccentricity: number,
): number {
  if (!(gas > 0) || !(heat > 0)) {
    return core;
  }
  const sound = (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);
  const bondi = (GRAVITY * mass) / (ADIABATIC * sound);
  const most = Math.min(hill, bondi);
  const needed = ((6 + eccentricity * eccentricity) * size * bulk) / (9 * hill);
  const dense = needed / gas;
  if (dense <= 1) {
    return Math.max(core, most);
  }
  const bright =
    (3 * ENVELOPE_OPACITY * rate * gas * sound) /
    (64 * Math.PI * RADIATION * core * Real.pow(heat, 4));
  const turning = Math.max(1, 1 / (5 * bright));
  const isothermal = (density: number) =>
    1 + (2 * bright * (density - 1) + Real.log(density)) / ADIABATIC;
  const inverse =
    dense <= turning
      ? isothermal(dense)
      : isothermal(turning) +
        ((4 * Real.cbrt(4 * bright)) / ADIABATIC) * (Real.cbrt(dense) - Real.cbrt(turning));
  return Math.max(core, Math.min(bondi / inverse, most));
}

const shapeF = (ratio: number) =>
  (1 + 0.95925 * ratio + 0.77251 * ratio * ratio) / (ratio * (0.13142 + 0.12295 * ratio));
const shapeG = (ratio: number) =>
  (1 + 0.3996 * ratio) / (ratio * (0.0369 + 0.048333 * ratio + 0.006874 * ratio * ratio));
const shapeP = (ratio: number) =>
  (ratio - 0.36251) / (0.061547 + 0.16112 * ratio + 0.054473 * ratio * ratio);
const shapeQ = (ratio: number) =>
  (0.71946 - ratio) / (0.21239 + 0.49764 * ratio + 0.14369 * ratio * ratio);

export function collisionOf(eccentricity: number, inclination: number, reach: number): number {
  const ratio = Math.min(1, inclination / eccentricity);
  const high =
    ((reach * reach) / (2 * Math.PI)) *
    (shapeF(ratio) + (6 * shapeG(ratio)) / (reach * eccentricity * eccentricity));
  const middle = ((reach * reach) / (4 * Math.PI * inclination)) * (17.3 + 232 / reach);
  const low = 11.3 * Math.sqrt(reach);
  return Math.min(middle, Real.pow(Real.pow(high, -2) + Real.pow(low, -2), -0.5));
}

type Along = 0 | 1;

function stirSquareOf(eccentricity: number, inclination: number): number {
  const lambda = (inclination * (eccentricity * eccentricity + inclination * inclination)) / 12;
  return lambda * lambda;
}

function stirSpreadOf(eccentricity: number, inclination: number, square: number): number {
  const wide = eccentricity * eccentricity + inclination * inclination;
  const lambda = (inclination * wide) / 12;
  const spread = square > 0 ? Real.log1p(square) / square : 1;
  return (6 * spread * lambda * wide) / (Math.PI * eccentricity);
}

function nearStirOf(eccentricity: number, inclination: number, square: number, spread: number) {
  const spreadNear = (10 * square) / (eccentricity * eccentricity);
  const near = spreadNear > 0 ? (73 * Real.log1p(spreadNear)) / spreadNear : 73;
  return near + shapeP(Math.min(1, inclination / eccentricity)) * spread;
}

function tiltedStirOf(eccentricity: number, inclination: number, square: number, spread: number) {
  const flat = 4 * inclination * inclination + 0.2 * inclination * Real.pow(eccentricity, 3);
  const spreadTilted = 10 * square * eccentricity * eccentricity;
  const tilted =
    spreadTilted > 0
      ? (flat * eccentricity * Real.log1p(spreadTilted)) / spreadTilted
      : flat * eccentricity;
  return tilted + shapeQ(Math.min(1, inclination / eccentricity)) * spread;
}

export function stirringOf(eccentricity: number, inclination: number): [number, number] {
  const square = stirSquareOf(eccentricity, inclination);
  const spread = stirSpreadOf(eccentricity, inclination, square);
  return [
    nearStirOf(eccentricity, inclination, square, spread),
    tiltedStirOf(eccentricity, inclination, square, spread),
  ];
}

function stirringAlong(eccentricity: number, inclination: number, along: Along): number {
  const square = stirSquareOf(eccentricity, inclination);
  const spread = stirSpreadOf(eccentricity, inclination, square);
  return along === 0
    ? nearStirOf(eccentricity, inclination, square, spread)
    : tiltedStirOf(eccentricity, inclination, square, spread);
}

export function dampingOf(
  place: Place,
  orbit: number,
  turn: number,
  squares: [number, number],
): [number, number] {
  const { size, bulk, heat, height, surface } = place;
  const gas = surface / (Math.sqrt(2 * Math.PI) * height * orbit);
  if (!(gas > 0)) {
    return [0, 0];
  }
  const sound = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON));
  const path = (GAS_WEIGHT * DALTON) / (gas * DRAG.crossing);
  if (size < path) {
    const rate = (sound * gas) / (bulk * size);
    return [rate, rate / 2];
  }
  const [eccentricity, inclination] = squares;
  const headwind = 0.5 * height * height * pressureFallOf(place.surfaceFall, place.heatFall);
  const speed =
    orbit * turn * Math.sqrt(headwind * headwind + (5 / 8) * eccentricity + 0.5 * inclination);
  if ((3 * speed * size) / (path * sound) <= DRAG.reynolds) {
    const rate = (1.5 * path * sound * gas) / (bulk * size * size);
    return [rate, rate / 2];
  }
  const { coefficient, friction } = DRAG;
  const time = (8 * bulk * size) / (3 * coefficient * gas * orbit * turn);
  const rubbed = friction * friction * eccentricity;
  return [
    (2 / time) *
      Math.sqrt(2.25 * headwind * headwind + (9 / (4 * Math.PI)) * rubbed + inclination / Math.PI),
    (1 / time) * Math.sqrt(headwind * headwind + rubbed / Math.PI + (4 / Math.PI) * inclination),
  ];
}

function swarmSpanOf(pull: number, bend: number, swarm: number): number {
  if (!(Math.abs(pull) > 0)) {
    return Number.POSITIVE_INFINITY;
  }
  const reach = (swarm * bend) / Math.abs(pull);
  if (reach <= -1) {
    return Number.POSITIVE_INFINITY;
  }
  return bend === 0 ? swarm / Math.abs(pull) : Real.log1p(reach) / bend;
}

export function swarmAfterOf(
  square: number,
  at: number,
  pull: number,
  bend: number,
  span: number,
): number {
  if (!(square > 0) || !(at > 0)) {
    return square;
  }
  const spread = bend === 0 ? span : Real.expm1(bend * span) / bend;
  return square * Real.exp((pull + bend * Real.log(square / at)) * spread);
}

export function coldOf(place: Place, orbit: number, star: number, solids: number): number {
  const { size, bulk, height, surface } = place;
  const gas = surface / (Math.sqrt(2 * Math.PI) * height * orbit);
  if (!(gas > 0) || !(solids > 0) || !(size > 0)) {
    return 0;
  }
  const body = (4 / 3) * Math.PI * Real.pow(size, 3) * bulk;
  return (
    (PLANETESIMALS.cold *
      Real.pow(body, 4 / 15) *
      Real.pow(solids * orbit, 0.2) *
      Real.pow(bulk, 2 / 15)) /
    (Real.pow(DRAG.coefficient * gas, 0.2) * Real.pow(star, 0.4))
  );
}

export function coreOf(seed: Seed, medium: Medium, stepShare = 1): Core {
  const { star, viscosity, turbulence, gapViscosity = viscosity } = medium;
  const place = emptyPlace();
  const isolating = (isolationShareOf(turbulence) * star) / Real.pow(ISOLATION.height, 3);
  const ratesOf = (state: CoreState): CoreRates => {
    const { time, orbit } = state;
    medium.fill(place, orbit, time);
    const { surface, height, flux, stokes } = place;
    const mass = state.solids + state.gas;
    const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
    const thin = height * height;
    const fall = pressureFallOf(place.surfaceFall, place.heatFall);
    const ratio = mass / star;
    const gapped = (ratio * ratio) / (thin * thin * height * gapViscosity);
    const opened = 1 + GAP.depth * gapped;
    const spread = viscosity * thin * orbit * orbit * turn;
    const { lindblad, corotation } =
      medium.torqueAt?.(place) ??
      torqueOf(place, ratio, viscosity * thin, coolingOf(place, orbit, star));
    const wave = (ratio * surface * orbit * orbit * turn) / (star * thin * opened);
    const rounding = (ROUNDING * wave) / thin;
    let pebbles = 0;
    if (growing.isolated === undefined && flux > 0) {
      const headwind = 0.5 * thin * fall * orbit * turn;
      const speed = (2 * stokes * headwind + 1.5 * (spread / orbit)) / (1 + stokes * stokes);
      const layer = flux / (2 * Math.PI * orbit * speed);
      const reach = Real.cbrt((Math.min(stokes, HILL_STOKES) / HILL_STOKES) * (ratio / 3)) * orbit;
      const thick = height * orbit * Math.min(1, Math.sqrt(turbulence / stokes));
      pebbles = Math.min(
        flux,
        2 *
          reach *
          reach *
          turn *
          layer *
          Math.min(1, (Math.PI * reach) / (2 * Math.sqrt(2 * Math.PI) * thick)),
      );
    }
    const hill = orbit * Real.cbrt(mass / (3 * star));
    const half = PLANETESIMALS.zone * hill;
    const zone = medium.solidsIn
      ? Math.max(0, medium.solidsIn(orbit - half, orbit + half) - state.removed)
      : 0;
    const held = medium.solidsIn ? zone / (4 * Math.PI * orbit * half) : place.solids;
    const core = coreRadiusOf(state.solids, place.bulk < PLANETESIMALS.rocky);
    let capture = core;
    let planetesimals = 0;
    let taking = 0;
    let stirred: [number, number] = [0, 0];
    let damped: [number, number] = [0, 0];
    let at: [number, number] = [0, 0];
    let pull: [number, number] = [0, 0];
    let bend: [number, number] = [0, 0];
    const cold = coldOf(place, orbit, star, held);
    if ((state.eccentricity > 0 || cold > 0) && surface > 0 && place.size > 0) {
      const squares: [number, number] =
        state.eccentricity > 0
          ? [state.eccentricity, state.inclination]
          : [cold * cold, (cold * cold) / 4];
      const [eccentricity, inclination] = squares.map(
        (square) => (orbit * Math.sqrt(square)) / hill,
      );
      const gas = surface / (Math.sqrt(2 * Math.PI) * height * orbit);
      const reached = (rate: number) => {
        capture = medium.bare
          ? core
          : captureOf(
              mass,
              core,
              hill,
              gas,
              place.heat,
              rate,
              place.size,
              place.bulk,
              eccentricity,
            );
        return (
          turn * hill * hill * collisionOf(eccentricity, inclination, (capture + place.size) / hill)
        );
      };
      let rate = growing.feeding;
      taking = reached(rate);
      planetesimals = held * taking;
      for (let pass = 0; pass < 2; pass++) {
        const next = Math.max(pebbles, planetesimals);
        if (!Object.is(next, rate)) {
          rate = next;
          taking = reached(rate);
          planetesimals = held * taking;
        }
      }
      const own = Real.cbrt((8 * Math.PI * Real.pow(place.size, 3) * place.bulk) / (9 * star));
      const kick = (turn * mass) / (6 * Math.PI * PLANETESIMALS.stirring * star);
      const self = (Math.sqrt((GRAVITY * orbit) / star) * held * own) / 6;
      const swarmOf = (eccentricitySquare: number, inclinationSquare: number) => {
        const [near, tilted] = stirringOf(
          (orbit * Math.sqrt(eccentricitySquare)) / hill,
          (orbit * Math.sqrt(inclinationSquare)) / hill,
        );
        const [nearSelf, tiltedSelf] = stirringOf(
          (2 * Math.sqrt(eccentricitySquare)) / own,
          (2 * Math.sqrt(inclinationSquare)) / own,
        );
        const kicked = [kick * near + self * nearSelf, kick * tilted + self * tiltedSelf];
        const slowed = dampingOf(place, orbit, turn, [eccentricitySquare, inclinationSquare]);
        return {
          kicked,
          slowed,
          pulls: [
            kicked[0] / eccentricitySquare - slowed[0],
            kicked[1] / inclinationSquare - slowed[1],
          ],
        };
      };
      const pullAlong = (eccentricitySquare: number, inclinationSquare: number, along: Along) => {
        const [eccentricity, inclination] = [
          (orbit * Math.sqrt(eccentricitySquare)) / hill,
          (orbit * Math.sqrt(inclinationSquare)) / hill,
        ];
        const [eccentricitySelf, inclinationSelf] = [
          (2 * Math.sqrt(eccentricitySquare)) / own,
          (2 * Math.sqrt(inclinationSquare)) / own,
        ];
        const kicked =
          kick * stirringAlong(eccentricity, inclination, along) +
          self * stirringAlong(eccentricitySelf, inclinationSelf, along);
        const slowed = dampingOf(place, orbit, turn, [eccentricitySquare, inclinationSquare]);
        return kicked / (along === 0 ? eccentricitySquare : inclinationSquare) - slowed[along];
      };
      const here = swarmOf(squares[0], squares[1]);
      stirred = [here.kicked[0], here.kicked[1]];
      damped = here.slowed;
      at = squares;
      pull = [here.pulls[0], here.pulls[1]];
      bend = [
        (pullAlong(squares[0] * NUDGED, squares[1], 0) - pull[0]) / NUDGED_LOG,
        (pullAlong(squares[0], squares[1] * NUDGED, 1) - pull[1]) / NUDGED_LOG,
      ];
    }
    const reaching = (CAPTURE * ratio * Real.cbrt(ratio) * orbit * orbit * turn) / (thin * opened);
    const passing = 3 * Math.PI * spread;
    const carried = passing * surface;
    const terms = envelopeTermsOf(
      state.solids,
      0,
      place.heat,
      surface / (Math.sqrt(2 * Math.PI) * height * orbit),
      orbit,
      star,
      (reaching / (reaching + passing)) * carried,
    );
    const isolation = isolating * thin * height * (1 + (fall - 2.5) / 6);
    const eaten = planetesimals > pebbles;
    const thrown = (mass * orbit) / (2 * star * capture);
    const solids = eaten ? planetesimals : pebbles;
    const swept = planetesimals * (1 + thrown * thrown);
    const thinning = medium.solidsIn
      ? (taking * (1 + thrown * thrown)) / (4 * Math.PI * orbit * half)
      : 0;
    growing.feeding = solids;
    terms.solids = solids;
    const gas = surface > 0 ? envelopeRateOf(terms, state.gas) : 0;
    const deep = (GAP.depth * gapped) / opened;
    const seen = carried > 0 ? 1 - (deep * Math.max(0, gas)) / carried : 1;
    const round = {
      lindblad: 2 * lindblad * wave * seen * orbit,
      corotation: 2 * corotation * Real.exp(-gapped / GAP.corotation) * wave * seen * orbit,
      height,
    };
    const { drift, slope } = weakenedOf(round, growing.stretch);
    return {
      flux,
      inflow: carried,
      solids,
      pebbles: eaten ? 0 : pebbles,
      gas,
      core: state.solids,
      cooling: surface > 0 ? terms.cooling : 0,
      contracting: terms.contracting,
      held: terms.held,
      round,
      drift,
      slope,
      rounding,
      isolation,
      heat: place.heat,
      capture,
      removed: eaten ? swept : 0,
      zone,
      pace: thinning,
      share: 1 / (1 + thrown * thrown),
      offered: pebbles,
      stirred,
      damped,
      cold,
      squares: at,
      pull,
      bend,
    };
  };
  const stretchedOf = (from: CoreState, rates: CoreRates, span: number): [number, number] => {
    const { squares, pull, bend, cold } = rates;
    return [
      swarmAfterOf(from.eccentricity || Real.pow(cold, 2), squares[0], pull[0], bend[0], span),
      swarmAfterOf(from.inclination || Real.pow(cold, 2) / 4, squares[1], pull[1], bend[1], span),
    ];
  };
  const advance = (
    from: CoreState,
    rates: CoreRates,
    span: number,
    orbit: number,
    stirring = rates,
    pool = rates.zone,
  ): CoreState => {
    const [eccentricity, inclination] = stretchedOf(from, stirring, span);
    const { pace, share, offered } = rates;
    const first = share * pace * pool;
    const until =
      first > offered ? (offered > 0 ? Math.min(span, Real.log(first / offered) / pace) : span) : 0;
    const thinned = pace * until;
    const removed = pace > 0 ? -pool * Real.expm1(-thinned) : rates.removed * span;
    const pebbles = pace > 0 ? offered * (span - until) : rates.pebbles * span;
    const taken = pace > 0 ? share * removed + pebbles : rates.solids * span;
    return {
      time: from.time + span,
      orbit,
      solids: from.solids + taken,
      pebbles: from.pebbles + pebbles,
      gas: envelopeAfterOf(
        {
          core: rates.core,
          cooling: rates.cooling,
          contracting: rates.contracting,
          solids: span > 0 ? taken / span : rates.solids,
          held: rates.held,
        },
        from.gas,
        span,
        from.solids + taken,
      ),
      eccentricity,
      inclination,
      removed: from.removed + removed,
      thinned,
    };
  };
  const state: CoreState = {
    time: seed.time,
    orbit: seed.orbit,
    solids: seed.mass,
    pebbles: 0,
    gas: 0,
    eccentricity: Real.pow(seed.stirred ?? 0, 2),
    inclination: Real.pow(seed.stirred ?? 0, 2) / 4,
    removed: 0,
    thinned: 0,
  };
  const growing: Core = {
    state,
    rates: restingRates(),
    isolated: undefined,
    crossover: undefined,
    feeding: 0,
    held: false,
    stretch: 0,
    ended: "gas",
    refresh: () => {
      growing.rates = ratesOf(growing.state);
    },
    stretchTo: (stretch) => {
      growing.stretch = stretch;
      growing.rates = { ...growing.rates, ...weakenedOf(growing.rates.round, stretch) };
    },
    settle: () => {
      const now = growing.state;
      if (growing.isolated === undefined && now.solids + now.gas >= growing.rates.isolation) {
        growing.isolated = now.time;
        growing.refresh();
      }
      if (growing.crossover === undefined && now.gas >= now.solids) {
        growing.crossover = now.time;
      }
    },
    spanOf: () => {
      const { rates } = growing;
      const now = growing.state;
      return Math.min(
        medium.end - now.time,
        stepShare * STEP.time * Math.max(now.time, STEP.first),
        (stepShare * STEP.growth * (now.solids + now.gas)) /
          Math.max(rates.solids + Math.max(0, rates.gas), Number.MIN_VALUE),
        growing.held
          ? Number.POSITIVE_INFINITY
          : (stepShare * STEP.drift * now.orbit) /
              Math.max(Math.abs(rates.drift), Number.MIN_VALUE),
        swarmSpanOf(rates.pull[0], rates.bend[0], stepShare * STEP.swarm),
        swarmSpanOf(rates.pull[1], rates.bend[1], stepShare * STEP.swarm),
      );
    },
    step: (span) => {
      const now = growing.state;
      const { rates } = growing;
      const moving = growing.held ? 0 : 1;
      const middle = advance(now, rates, span / 2, now.orbit + (moving * rates.drift * span) / 2);
      const second = ratesOf(middle);
      const pacing =
        rates.pace > 0 && !(second.pace > 0)
          ? { ...second, pace: rates.pace, share: rates.share }
          : second;
      growing.state = advance(
        now,
        pacing,
        span,
        Math.max(seed.edge, now.orbit + moving * second.drift * span),
        second.squares[0] > 0 ? second : rates,
        rates.zone,
      );
      growing.middle = second;
      if (growing.state.orbit <= seed.edge) {
        growing.ended = "edge";
      }
    },
  };
  growing.refresh();
  return growing;
}

export function coreTrackOf(seed: Seed, medium: Medium): CoreTrack {
  const nodes: CoreNode[] = [];
  const core = coreOf(seed, medium);
  for (let step = 0; step < STEP.most; step++) {
    const { state, rates } = core;
    const [eccentricity, inclination] = [state.eccentricity, state.inclination].map(Math.sqrt);
    nodes.push({
      time: state.time,
      orbit: state.orbit,
      heat: rates.heat,
      solids: state.solids,
      pebbles: state.pebbles,
      gas: state.gas,
      capture: rates.capture,
      eccentricity,
      inclination,
    });
    if (state.time >= medium.end || core.ended === "edge") {
      break;
    }
    core.settle();
    core.step(core.spanOf());
    core.refresh();
  }
  return { nodes, isolated: core.isolated, crossover: core.crossover, ended: core.ended };
}

interface LitDisk {
  heats: Heats;
  front: number;
  made: number;
  share: number;
}

const LITS_KEPT = 1024;

export const condensedOf = (heat: number) =>
  heat > FREEZING[FREEZING.length - 1] ? 0 : (CONDENSED.find(([above]) => heat > above)?.[1] ?? 1);

export const laidRadiusOf = (mass: number) =>
  LAID.radius * Real.pow(mass / LAID.mass, 1 / LAID.power);

interface Sown {
  inner: number;
  step: number;
  gas: Float64Array;
  taken: Float64Array;
  kept: Float64Array;
}

function sownOf(
  disk: GasDisk,
  whole: number,
  laidWithin: (orbit: number) => number,
  outer: number,
): Sown {
  const { reach, cells } = DUST_GRID;
  const inner = Real.log(disk.inner);
  const step = Real.log(Math.max(outer, reach * disk.radius) / disk.inner) / cells;
  const gas = new Float64Array(cells);
  const taken = new Float64Array(cells);
  let below = 0;
  let owed = 0;
  for (let cell = 0; cell < cells; cell++) {
    const middle = Real.exp(inner + (cell + 0.5) * step);
    gas[cell] = disk.surfaceAt(middle, 0) * 2 * Math.PI * middle * middle * step;
    const within = laidWithin(
      cell === cells - 1 ? Number.POSITIVE_INFINITY : Real.exp(inner + (cell + 1) * step),
    );
    const wanted = within - below + owed;
    below = within;
    taken[cell] = Math.min(whole * gas[cell], wanted);
    owed = wanted - taken[cell];
  }
  for (let cell = cells - 1; cell >= 0 && owed > 0; cell--) {
    const more = Math.min(whole * gas[cell] - taken[cell], owed);
    taken[cell] += more;
    owed -= more;
  }
  const kept = gas.map((mass, cell) => (mass > 0 ? taken[cell] / mass : 0));
  return { inner, step, gas, taken, kept };
}

export function mediumOf(disk: GasDisk, star: number, mixture: Mixture): Medium {
  const bands = new Map<number, { dust: number; icy: boolean }>();
  const bandOf = (heat: number) => {
    const band = FREEZING.findIndex((freezing) => heat <= freezing);
    let found = bands.get(band);
    if (found === undefined) {
      const solids = band < 0 ? undefined : solidsOf(mixture, FREEZING[band]);
      found = { dust: solids?.dust ?? 0, icy: (solids?.water ?? 0) > 0 };
      bands.set(band, found);
    }
    return found;
  };
  const dustOf = (heat: number) => bandOf(heat).dust;
  const metals = metalsOf(mixture);
  const born = disk.heatsAt(0);
  const whole = dustOf(0);
  const { reference, fall, cut, size, rocky, icy } = PLANETESIMALS;
  const laid = laidRadiusOf(disk.mass);
  const edge = cut * laid;
  const taper = disk.inner;
  const shapeOf = (orbit: number) =>
    Real.pow(orbit / reference, -fall) *
    Real.exp(-Real.pow(orbit / edge, 2)) *
    Math.max(0, 1 - Math.sqrt(taper / orbit));
  const condensedAt = (orbit: number, bornHeat?: number) =>
    orbit > disk.rim ? 0 : condensedOf(bornHeat ?? heatOf(born, orbit));
  const { from, to, cells } = SOLIDS_GRID;
  const [inner, step] = [Real.log(from * edge), Real.log(to / from) / cells];
  const held = [0];
  let plain = 0;
  for (let cell = 0; cell < cells; cell++) {
    const middle = Real.exp(inner + (cell + 0.5) * step);
    const ring = middle > disk.rim ? 0 : shapeOf(middle) * 2 * Math.PI * middle * middle * step;
    plain += ring;
    held.push(held[cell] + ring * condensedAt(middle));
  }
  const scale = plain > 0 ? (whole * bornWithinOf(disk, disk.rim)) / plain : 0;
  for (let cell = 0; cell <= cells; cell++) {
    held[cell] *= scale;
  }
  const solidsAt = (orbit: number, bornHeat: number) =>
    scale * shapeOf(orbit) * condensedAt(orbit, bornHeat);
  const heldWithin = (orbit: number) => {
    const at = orbit > 0 ? (Real.log(orbit) - inner) / step : -1;
    if (at <= 0) {
      return 0;
    }
    if (at >= cells) {
      return held[cells];
    }
    const cell = Math.floor(at);
    return held[cell] + (at - cell) * (held[cell + 1] - held[cell]);
  };
  const sown = sownOf(disk, whole, heldWithin, to * edge);
  const last = DUST_GRID.cells - 1;
  const sownAt = (orbit: number) => Math.floor((Real.log(orbit) - sown.inner) / sown.step);
  const leftAt = (orbit: number, share: number) => {
    const cell = sownAt(orbit);
    return cell >= 0 && cell <= last ? Math.max(0, share - sown.kept[cell]) : 0;
  };
  const sweep = (near: number, far: number, per: (cell: number) => number) => {
    const [low, high] = [Real.log(Math.max(near, disk.inner)), Real.log(far)];
    if (!(high > low)) {
      return 0;
    }
    let sum = 0;
    for (let cell = Math.max(0, sownAt(near)); cell <= Math.min(last, sownAt(far)); cell++) {
      const bottom = sown.inner + cell * sown.step;
      const part = (Math.min(high, bottom + sown.step) - Math.max(low, bottom)) / sown.step;
      if (part > 0) {
        sum += part * per(cell);
      }
    }
    return sum;
  };
  const reach = Real.pow(3 / 16, 1 / 3) * Real.pow(GRAVITY * star, 1 / 3);
  const frozen = Real.pow(FRONT.growth * dustOf(0), 2 / 3);
  const litOf = (time: number): LitDisk => {
    const heats = disk.heatsAt(time);
    const far = reach * frozen * Real.pow(time, 2 / 3);
    const share = dustOf(heatOf(heats, far));
    const front = reach * Real.pow(FRONT.growth * share, 2 / 3) * Real.pow(time, 2 / 3);
    const made =
      time > 0 && share > 0
        ? ((4 * Math.PI * Real.pow(front, 2)) / (3 * time)) *
          leftAt(front, share) *
          disk.surfaceAt(front, 0)
        : 0;
    return { heats, front, made, share };
  };
  const lits = new Map<number, LitDisk>();
  const litAt = (time: number): LitDisk => {
    const known = lits.get(time);
    if (known !== undefined) {
      return known;
    }
    if (lits.size >= LITS_KEPT) {
      lits.clear();
    }
    const lit = litOf(time);
    lits.set(time, lit);
    return lit;
  };
  const opened = Real.pow(disk.inner / (reach * frozen), 1.5);
  const crossing = Real.exp(1.5 * sown.step);
  const spanned = sown.step > 0;
  const reachedAt = (cell: number, share: number) =>
    Real.pow(
      Real.exp(sown.inner + cell * sown.step) / (reach * Real.pow(FRONT.growth * share, 2 / 3)),
      1.5,
    );
  const making = (cell: number, share: number) => cell <= last && sown.kept[cell] < share;
  const crossedAt = (front: number, share: number) => {
    const at = sownAt(front);
    if (!(share > 0) || at > last) {
      return Number.POSITIVE_INFINITY;
    }
    const now = at >= 0 && making(at, share);
    for (let cell = Math.max(0, at + 1); cell <= last; cell++) {
      if (making(cell, share) !== now) {
        return reachedAt(cell, share);
      }
    }
    return Number.POSITIVE_INFINITY;
  };
  return {
    star,
    end: disk.end,
    viscosity: VISCOSITY,
    turbulence: TURBULENCE,
    laid,
    dust: whole * sown.gas.reduce((sum, mass) => sum + mass, 0),
    frontAt: (time) => {
      const { front, share } = litAt(time);
      return { orbit: front, share };
    },
    madeIn: (near, far, share) =>
      sweep(near, far, (cell) => sown.gas[cell] * Math.max(0, share - sown.kept[cell])),
    vapourIn: (near, far, share) =>
      sweep(
        near,
        far,
        (cell) => whole * sown.gas[cell] - Math.max(share * sown.gas[cell], sown.taken[cell]),
      ),
    leftBeyond: (orbit) =>
      sweep(orbit, Number.POSITIVE_INFINITY, (cell) => whole * sown.gas[cell] - sown.taken[cell]),
    turnAfter: (time, until) => {
      if (!spanned) {
        return Number.POSITIVE_INFINITY;
      }
      const lit = litAt(time);
      const now = lit.made > 0;
      const at = sownAt(lit.front);
      const opening = now && at >= 0 && at < last && (at === 0 || !making(at - 1, lit.share));
      const bound = Math.min(
        until,
        opening ? reachedAt(at + 1, lit.share) : Number.POSITIVE_INFINITY,
        crossedAt(lit.front, lit.share) * crossing,
      );
      let low = Math.max(time, opened);
      while (low < bound) {
        let high = Math.min(bound, low * crossing);
        if (litOf(high).made > 0 !== now) {
          for (let middle = (low + high) / 2; middle > low && middle < high; ) {
            if (litOf(middle).made > 0 !== now) {
              high = middle;
            } else {
              low = middle;
            }
            middle = (low + high) / 2;
          }
          return high;
        }
        low = high;
      }
      return bound;
    },
    solidsIn: (near, far) => heldWithin(far) - heldWithin(near),
    fill: (place, orbit, time) => {
      const { heats, front, made, share } = litAt(time);
      heatWithFall(heats, orbit, place);
      place.height = heightOf(place.heat, orbit, star);
      place.surface = disk.surfaceAt(orbit, time);
      place.surfaceFall = disk.surfaceFallAt(orbit, time);
      const density = place.surface / (Math.sqrt(2 * Math.PI) * place.height * orbit);
      place.opacity = gasOpacityOf(place.heat, density, metals);
      const local = dustOf(place.heat);
      const bornHeat = heatOf(born, orbit);
      place.solids = solidsAt(orbit, bornHeat);
      place.size = size;
      place.bulk = bandOf(bornHeat).icy ? icy : rocky;
      const headwind =
        0.5 * Real.pow(place.height, 2) * pressureFallOf(place.surfaceFall, place.heatFall);
      if (orbit >= front || made <= 0 || place.surface <= 0 || headwind <= 0) {
        place.flux = 0;
        place.stokes = 0;
        return;
      }
      place.flux = (made * local) / share;
      const pebbles = Math.sqrt(
        (2 * place.flux * place.surface) /
          (Math.sqrt(3) * Math.PI * FRONT.pebbles * orbit * Math.sqrt((GRAVITY * star) / orbit)),
      );
      place.stokes = ((Math.sqrt(3) / 8) * (FRONT.pebbles / headwind) * pebbles) / place.surface;
    },
  };
}
