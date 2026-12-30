import { TURBULENCE } from "./disks.ts";
import type { Dust } from "./dust.ts";
import { type Filling, filledAfterOf, filledRateOf, fillingOf } from "./filling.ts";
import { lighterOf } from "./heaviest.ts";
import { stirredBy } from "./midplane.ts";
import { type GasDisk, heightOf } from "./nebula.ts";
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
import { bracketedRoot } from "./solve.ts";
import { DRIVE, TORQUE } from "./torque.ts";
import type { Around } from "./viscous.ts";

export interface Place {
  surface: number;
  height: number;
  heat: number;
  surfaceFall: number;
  heatFall: number;
  flux: number;
  layer: number;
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

export interface Path {
  stretch: number;
  lean: number;
}

export interface Pebbles {
  stokes: number;
  layer: number;
  slower: number;
  height: number;
  turbulence: number;
}

export interface Beside {
  thinned: number;
  cooled: number;
  flow: number;
}

export interface Tail {
  first: number;
  left: number;
}

export interface Medium {
  beside?: Beside;
  star: number;
  end: number;
  viscosity: number;
  flow?: number;
  turbulence: number;
  evenly?: boolean;
  viscosityAt?(orbit: number, time: number): number;
  aroundAt?(orbit: number, time: number, stretch: number, thinned: number): Around;
  bare?: boolean;
  coreBulk?: number;
  grinds?: boolean;
  girth?: number;
  oval?: number;
  lean?: number;
  sweeps?: boolean;
  fill(place: Place, orbit: number, time: number): void;
  solidsIn?(inner: number, outer: number): number;
  bodyIn?(inner: number, outer: number): number;
  tailIn?(inner: number, outer: number): Tail;
  torqueAt?(place: Place): Torque;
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

export const STEP = {
  growth: 0.2,
  uneven: 0.02,
  envelope: 0.1,
  drift: 0.05,
  rest: 1e-4,
  leave: 0.01,
  time: 0.25,
  swarm: 0.5,
  over: 2,
  near: 1.1,
  first: YEAR,
  most: 4000,
};
const SWELLING_ROUNDS = 6;
const SWARM_NUDGE = 1e-6;
const NUDGED = 1 + SWARM_NUDGE;
const NUDGED_LOG = Real.log(NUDGED);
const HILL_STOKES = 0.1;
const ROUND: Path = { stretch: 0, lean: 0 };
const SETTLED = { mass: 4, tail: 0.65, most: 2 };
const PASSED = { reach: 1.7, speed: 3.2, wind: 0.7, steep: 5 };
const ISOLATION = { share: (25 * EARTH_MASS) / SUN_MASS, height: 0.05, turbulence: 1e-3 };
const GAP = { depth: 0.04, corotation: 20 };
const ROUNDING = 0.78;
const LEVELLING = 0.544;
const STRAYING = { flat: 0.32, thick: 0.39, bent: 5.7, shear: 0.52, along: 0.76, across: 0.68 };
const SWEPT = { along: 0.868, across: 0.088, nudge: 1e-4 };
const WEAKENING = { turned: 2.02, low: 2.25, power: 1.2, high: 2.84, half: 0.5, least: 0.01 };
const CAPTURE = 0.29;
const GAS_REACH = 0.5;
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
export const PLANETESIMALS = {
  rocky: 3200,
  icy: 1000,
  zone: 5,
  stirring: 10,
  cold: 2.31,
};
const STRENGTH = {
  rocky: { held: 3.5e3, fall: -0.38, pull: 0.3e-7, rise: 1.36 },
  icy: { held: 7e3, fall: -0.45, pull: 2.1e-7, rise: 1.19 },
  size: 0.01,
  bound: 9,
};
const BORN = { share: 0.5, least: 1e-5 };
const PIECES = { stirred: 73, calm: 0.5 };
const WEARING = { crumbs: 5 / 3, largest: 0.2, calming: 2 / 15, reach: 60, step: 0.05 };
const BREAKING = { rounds: 12, close: 1e-9 };
export const DRAG = { coefficient: 1, friction: 1.211, reynolds: 20, crossing: 2e-19 };
const ENVELOPE_OPACITY = 1e-3;
const CORE_FIT = { bend: [-0.20945, 0.0804, 0.394], rocky: [6.41, 3.19], icy: [6.88, 4.02] };

export interface CoreState {
  time: number;
  orbit: number;
  solids: number;
  pebbles: number;
  gas: number;
  eccentricity: number;
  inclination: number;
  lean: number;
  removed: number;
  thinned: number;
  ground: number;
  pieces: number;
}

export interface Mill {
  grind: number;
  fed: number;
  pace: number;
}

export interface CoreRates {
  flux: number;
  layer: number;
  height: number;
  viscosity: number;
  inflow: number;
  solids: number;
  pebbles: number;
  gas: number;
  filling: Filling | null;
  held: number;
  round: {
    lindblad: number;
    corotation: number;
    height: number;
    sweptAt?(stretch: number): { drift: number; rounding: number };
  };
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
  stirred: [number, number];
  damped: [number, number];
  cold: number;
  peer: number;
  squares: [number, number];
  pull: [number, number];
  bend: [number, number];
  mill: Mill;
}

export interface Core {
  state: CoreState;
  rates: CoreRates;
  middle?: CoreRates;
  isolated: number | undefined;
  crossover: number | undefined;
  feeding: number;
  fed: number;
  held: boolean;
  standing: boolean;
  stretch: number;
  ended: "gas" | "edge";
  refresh(): void;
  roundAt(orbit: number): CoreRates["round"];
  stretchTo(stretch: number): void;
  settle(): void;
  spanOf(): number;
  step(asked: number): number;
}

const restingRates = (): CoreRates => ({
  flux: 0,
  layer: 0,
  height: 1,
  viscosity: 0,
  inflow: 0,
  solids: 0,
  pebbles: 0,
  gas: 0,
  filling: null,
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
  stirred: [0, 0],
  damped: [0, 0],
  cold: 0,
  peer: 0,
  squares: [0, 0],
  pull: [0, 0],
  bend: [0, 0],
  mill: { grind: 0, fed: 0, pace: 0 },
});

export function driftedBy(first: number, middle: number, span: number): number {
  const bend = first === 0 ? 0 : 2 * (middle / first - 1);
  return bend < 0 ? (first * span * Real.expm1(bend)) / bend : middle * span;
}

function fallenBy(first: number, half: number, beyond: number, span: number): number {
  const fall = first === 0 ? 0 : (first - beyond) / half;
  return fall > 0 ? (-first * Real.expm1(-fall * span)) / fall : beyond * span;
}

const isStanding = (stood: boolean, first: number, beyond: number, moved: number) =>
  first * beyond < 0 || (stood && Math.abs(moved) < STEP.leave);

export function carriedBy(
  first: number,
  half: number,
  beyond: number,
  span: number,
  close: number,
  driftAt: (moved: number) => number,
): number {
  if (first * beyond >= 0) {
    return driftedBy(first, beyond, span);
  }
  return settledBy(first, restOf(first, half, beyond, close, driftAt), span);
}

const settledBy = (first: number, rest: number, span: number) =>
  -Math.sign(first) * rest * Real.expm1((-Math.abs(first) * span) / rest);

function restOf(
  first: number,
  half: number,
  beyond: number,
  close: number,
  driftAt: (moved: number) => number,
): number {
  const way = Math.sign(first);
  let last = { at: 0, drift: Math.abs(first) };
  const step = (at: number, drift: number) => {
    const { at: from, drift: was } = last;
    last = { at, drift };
    return at + (drift * (at - from)) / (was - drift);
  };
  const start = (Math.abs(half) * first) / (first - beyond);
  const pulled = (at: number) => way * driftAt(way * at);
  return bracketedRoot(pulled, 0, Math.abs(half), close, null, { start, step }).value;
}

export const emptyPlace = (): Place => ({
  surface: 0,
  height: 0,
  heat: 0,
  surfaceFall: 0,
  heatFall: 0,
  flux: 0,
  layer: 0,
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

export const EMBRYO = 0.01 * EARTH_MASS;

export const seedRingOf = (orbit: number, star: number): [near: number, far: number] => {
  const half = zoneOf(orbit, EMBRYO, star);
  return [orbit - half, orbit + half];
};

export const standingOf = (dust: Dust, orbit: number, first: number, star: number) =>
  dust.holdingOf?.(dust.madeIn(...seedRingOf(orbit, star)).mass, first) ?? first;

export interface Member {
  mass: number;
  orbit: number;
}

export const STABLE = 2 * Math.sqrt(3);

export function apartOf(inner: Member, outer: Member, star: number): number {
  const middle = (inner.orbit + outer.orbit) / 2;
  return (outer.orbit - inner.orbit) / (middle * Real.cbrt((inner.mass + outer.mass) / (3 * star)));
}

export function boundaryOf(inner: Member, outer: Member): number {
  const [near, far] = [Math.sqrt(inner.mass), Math.sqrt(outer.mass)];
  return (outer.orbit * near + inner.orbit * far) / (near + far);
}

export interface Reach {
  near: number;
  far: number;
  width: number;
}

export function reachOf(orbit: number, half: number, oval: number): Reach {
  if (oval === 0) {
    return { near: orbit - half, far: orbit + half, width: 4 * Math.PI * orbit * half };
  }
  const [near, far] = [Math.max(0, orbit * (1 - oval) - half), orbit * (1 + oval) + half];
  return { near, far, width: Math.PI * (far * far - near * near) };
}

export interface Passing {
  mass: number;
  radius: number;
  orbit: number;
  stretch: number;
  tilt: number;
}

export function passingOf(
  { mass, radius, orbit, stretch, tilt }: Passing,
  met: Pick<Passing, "mass" | "radius">,
  star: number,
): Reach & { pace: number; share: number } {
  const whole = mass + met.mass;
  const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const hill = orbit * Real.cbrt(whole / (3 * star));
  const capture = radius + met.radius;
  const reach = reachOf(orbit, STABLE * hill, stretch);
  const past = orbit / hill;
  const taking = turn * hill * hill * collisionOf(past * stretch, past * tilt, capture / hill);
  const thrown = (whole * orbit) / (2 * star * capture);
  const leaving = 1 + thrown * thrown;
  return { ...reach, pace: (taking * leaving) / reach.width, share: 1 / leaving };
}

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
  { lindblad, corotation, height, sweptAt }: CoreRates["round"],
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
  const swept = sweptAt?.(stretch).drift ?? 0;
  const further = swept > 0 ? (sweptAt?.(stretch * (1 + SWEPT.nudge)).drift ?? 0) : 0;
  return {
    drift: (lindblad * (1 - against)) / whole + held + swept,
    slope:
      (-lindblad * (4 * against * whole + (1 - against) * (power * slow + 6 * fast))) /
        (whole * whole) -
      fading * held +
      (further - swept) / SWEPT.nudge,
  };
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
const shapeHandedP = (ratio: number) =>
  (1.90233 + 0.83739 * ratio) / (1 + 2.50429 * ratio + 1.06402 * ratio * ratio);
const shapeHandedQ = (ratio: number) =>
  (ratio * (0.7854 + 0.055626 * ratio)) / (1 + 2.49329 * ratio + 1.0363 * ratio * ratio);

export function collisionOf(eccentricity: number, inclination: number, reach: number): number {
  const ratio = eccentricity > 0 ? Math.min(1, inclination / eccentricity) : 1;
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
  const spreadTilted = 10 * square * eccentricity;
  const tilted = spreadTilted > 0 ? (flat * Real.log1p(spreadTilted)) / spreadTilted : flat;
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

export function handedOf(eccentricity: number, inclination: number): [number, number] {
  const square = stirSquareOf(eccentricity, inclination);
  const spread = 8 * stirSpreadOf(eccentricity, inclination, square);
  const calm = square > 0 ? Real.log1p(10 * square) / square : 10;
  const ratio = Math.min(1, inclination / eccentricity);
  return [
    calm * eccentricity * eccentricity + shapeHandedP(ratio) * spread,
    calm * inclination * inclination + shapeHandedQ(ratio) * spread,
  ];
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

export function bornStretchOf({ surface, height, surfaceFall, heatFall }: Place): number {
  const headwind = 0.5 * height * height * Math.abs(pressureFallOf(surfaceFall, heatFall));
  return surface > 0 ? Math.max(BORN.least, BORN.share * headwind) : 0;
}

export const drinkingReachOf = (mass: number, star: number) =>
  GAS_REACH * Real.cbrt(mass / (3 * star));

const isMostlyIce = (bulk: number) => bulk < (PLANETESIMALS.rocky + PLANETESIMALS.icy) / 2;

export const bulkOf = (ice: number) =>
  1 / (ice / PLANETESIMALS.icy + (1 - ice) / PLANETESIMALS.rocky);

export const radiusOf = (mass: number, bulk: number) =>
  Real.cbrt((3 * mass) / (4 * Math.PI * bulk));

const massOf = (size: number, bulk: number) => (4 / 3) * Math.PI * size * size * size * bulk;

const strengthIn = (bulk: number) => (isMostlyIce(bulk) ? STRENGTH.icy : STRENGTH.rocky);

function strengthsOf(size: number, bulk: number): [number, number, number] {
  const { held, fall, pull, rise } = strengthIn(bulk);
  const across = size / STRENGTH.size;
  return [
    held * Real.pow(across, fall),
    pull * bulk * Real.pow(across, rise),
    STRENGTH.bound * (8 / 3) * Math.PI * GRAVITY * bulk * size * size,
  ];
}

export function strengthOf(size: number, bulk: number): number {
  const [crust, pull, weight] = strengthsOf(size, bulk);
  return crust + pull + weight;
}

export function breakingOf(speed: number, size: number, bulk: number): number {
  const { fall, rise } = strengthIn(bulk);
  const calmed = 3 * WEARING.calming;
  let breaking = size;
  for (let round = 0; round < BREAKING.rounds; round++) {
    const [crust, pull, weight] = strengthsOf(breaking, bulk);
    const strength = crust + pull + weight;
    const steeper = (fall * crust + rise * pull + 2 * weight) / strength - calmed;
    if (!(steeper > 0)) {
      return 0;
    }
    const hit = (speed * speed * Real.pow(breaking / size, calmed)) / (2 * strength);
    const step = Real.log(hit) / steeper;
    breaking *= Real.exp(step);
    if (Math.abs(step) < BREAKING.close) {
      break;
    }
  }
  return breaking;
}

export function wearingOf(rise: number): { power: number; pace: number; largest: number } {
  const { crumbs, calming, reach, step } = WEARING;
  const harder = rise / 3 - calming;
  const slope = (11 + 3 * harder) / (6 + 3 * harder);
  let worn = 0;
  for (let at = -reach; at < reach; at += step) {
    const hit = Real.exp(at);
    const lost =
      hit / (2 - crumbs) -
      hit * Real.log((WEARING.largest * hit) / ((1 + hit) * (1 + hit))) +
      Real.log1p(hit);
    worn += (lost * Real.exp((1 - slope) * at) * step) / (1 + hit);
  }
  return {
    power: slope - 1,
    pace: Real.pow(2 - slope, 2) * worn,
    largest: Real.pow(2, 1 / (3 * (2 - slope))),
  };
}

const WORN = { rocky: wearingOf(STRENGTH.rocky.rise), icy: wearingOf(STRENGTH.icy.rise) };

export function grindOf(
  column: number,
  turn: number,
  speed: number,
  tilt: number,
  size: number,
  bulk: number,
  tail: Tail,
): number {
  const { power, pace, largest } = isMostlyIce(bulk) ? WORN.icy : WORN.rocky;
  const breaking = breakingOf(speed, size, bulk);
  const breaks = lighterOf(massOf(breaking, bulk), massOf(size, bulk), tail.first);
  const lying = Math.max(0, tail.left - (1 - breaks)) / tail.left;
  if (!(lying > 0)) {
    return 0;
  }
  const top = largest * size;
  const quick = speed * speed * Real.pow(largest, 3 * WEARING.calming);
  const hit = quick / (2 * strengthOf(top, bulk));
  const facing = shapeF(Math.min(1, tilt)) / ((8 / 3) * Math.PI * Math.PI * top * bulk);
  return lying * pace * column * turn * facing * Real.pow(hit, power);
}

export function pieceOf(
  place: Place,
  orbit: number,
  star: number,
  mass: number,
  bulk: number,
): number {
  const { held, fall } = strengthIn(bulk);
  const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const sound = Math.sqrt((BOLTZMANN * place.heat) / (GAS_WEIGHT * DALTON));
  const gas = place.surface / (Math.sqrt(2 * Math.PI) * place.height * orbit);
  const kick = (turn * mass) / (6 * Math.PI * PLANETESIMALS.stirring * star);
  const slowed =
    (2 * PIECES.calm * held) / (PIECES.stirred * kick * Real.pow(orbit * turn, 2) * bulk);
  const { size } = STRENGTH;
  const viscous = (1.5 * GAS_WEIGHT * DALTON * sound) / DRAG.crossing;
  return (
    size *
    Math.min(
      Real.pow((slowed * sound * gas) / size, 1 / (1 - fall)),
      Real.pow((slowed * viscous) / (size * size), 1 / (2 - fall)),
    )
  );
}

export function stoppingOf(
  { heat, height, surface, surfaceFall, heatFall }: Place,
  orbit: number,
  star: number,
  bulk: number,
  size: number,
): { stokes: number; slower: number } {
  const gas = surface / (Math.sqrt(2 * Math.PI) * height * orbit);
  const slower = 0.5 * height * height * pressureFallOf(surfaceFall, heatFall);
  if (!(gas > 0)) {
    return { stokes: Number.POSITIVE_INFINITY, slower };
  }
  const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const sound = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON));
  const path = (GAS_WEIGHT * DALTON) / (gas * DRAG.crossing);
  const speed = Math.abs(slower) * orbit * turn;
  const slowing =
    size < path
      ? (bulk * size) / (sound * gas)
      : (3 * speed * size) / (path * sound) <= DRAG.reynolds
        ? (bulk * size * size) / (1.5 * path * sound * gas)
        : (8 * bulk * size) / (3 * DRAG.coefficient * gas * speed);
  return { stokes: slowing * turn, slower };
}

export function entryOf(
  mass: number,
  star: number,
  orbit: number,
  height: number,
  viscosity: number,
): number {
  const ratio = mass / star;
  const thin = height * height;
  const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const opened = 1 + (GAP.depth * ratio * ratio) / (thin * thin * height * viscosity);
  return (CAPTURE * ratio * Real.cbrt(ratio) * orbit * orbit * turn) / (thin * opened);
}

export function haltOf(edge: number, mass: number, star: number): number {
  return edge / (1 - drinkingReachOf(mass, star));
}

const sharedLeanOf = (square: number, peer: number, mass: number) =>
  Math.sqrt((square * peer) / Math.max(peer, mass));

export function strayingOf(
  ratio: number,
  { stokes, slower, height, turbulence }: Omit<Pebbles, "layer">,
  { stretch, lean }: Path,
): number {
  if (!(stretch > 0 || lean > 0)) {
    return 1;
  }
  const headwind = Math.abs(slower);
  const cube = Real.pow(headwind, 3);
  const circling =
    (headwind * cube) / (cube + STRAYING.bent * ratio * stokes) +
    STRAYING.shear * Real.cbrt(ratio * stokes);
  const settling = Real.cbrt(ratio / stokes);
  const thick = height * Math.sqrt(turbulence / (turbulence + stokes));
  const takenAt = (along: number, tilt: number) => {
    const across = STRAYING.across * tilt;
    const settled = Real.exp(-(along * along + across * across) / (2 * settling * settling));
    const above = -(Math.PI / 2) * tilt * tilt * Real.expm1(-tilt / (2 * thick));
    const flat = STRAYING.flat * Math.sqrt((ratio / stokes) * along) * settled;
    const deep = (STRAYING.thick * ratio * settled * settled) / Math.sqrt(thick * thick + above);
    return (flat * deep) / Math.sqrt(flat * flat + deep * deep);
  };
  const strayed = takenAt(Math.max(circling, STRAYING.along * stretch), lean);
  return strayed > 0 ? strayed / takenAt(circling, 0) : 0;
}

export function pebblesTakenOf(
  ratio: number,
  orbit: number,
  turn: number,
  pebbles: Pebbles,
  path: Path = ROUND,
  capture = 0,
) {
  const { stokes, layer, height, turbulence } = pebbles;
  const slower = Math.abs(pebbles.slower);
  const headwind = slower * orbit * turn;
  const settling =
    slower > 0
      ? Math.min(SETTLED.most, (SETTLED.mass * ratio) / (slower * slower * slower))
      : SETTLED.most;
  const caught = Real.exp(-Real.pow(stokes / settling, SETTLED.tail));
  const wide = Real.cbrt((Math.min(stokes, HILL_STOKES) / HILL_STOKES) * (ratio / 3)) * orbit;
  const passing = Math.max(turn * wide, headwind);
  const reach = caught * wide * Math.sqrt((turn * wide) / passing);
  const thick = height * orbit * Math.min(1, Math.sqrt(turbulence / stokes));
  const sweptBy = (half: number, speed: number) =>
    2 * half * speed * layer * Math.min(1, (Math.PI * half) / (2 * Math.sqrt(2 * Math.PI) * thick));
  const settled = sweptBy(reach, passing) * strayingOf(ratio, pebbles, path);
  if (!(capture > 0)) {
    return settled;
  }
  const hill = Real.cbrt(ratio / 3) * orbit;
  const wind = (PASSED.wind * slower * orbit) / (hill * stokes);
  const bent = PASSED.reach * Math.sqrt(capture * hill) * Real.exp(-Real.pow(wind, PASSED.steep));
  return Math.max(settled, sweptBy(bent, PASSED.speed * turn * hill));
}

function fallenThrough({ time, orbit, solids, gas }: CoreState, drift: number, span: number) {
  const [hour, years] = [time, span].map((seconds) => (seconds / YEAR).toFixed(0));
  const [earths, from, to] = [
    (solids + gas) / EARTH_MASS,
    orbit / ASTRONOMICAL_UNIT,
    (orbit + (drift * span) / 2) / ASTRONOMICAL_UNIT,
  ].map((value) => value.toPrecision(4));
  return `at ${hour} years half a step of ${years} years takes a core of ${earths} Earths from ${from} to ${to} AU`;
}

function swellingSpanOf(filling: Filling, from: CoreState, most: number, span: number): number {
  const beyond = (at: number) =>
    filledAfterOf(filling, from.gas, at, from.solids) - from.gas - most;
  let [low, high] = [0, span];
  let [under, over] = [-most, beyond(span)];
  if (over <= 0) {
    return span;
  }
  const crossed = () => low + ((high - low) * under) / (under - over);
  for (let round = 0; round < SWELLING_ROUNDS; round++) {
    const at = crossed();
    const off = beyond(at);
    if (off > 0) {
      [high, over, under] = [at, off, under / 2];
    } else {
      [low, under, over] = [at, off, over / 2];
    }
  }
  return crossed();
}

export function coreOf(seed: Seed, medium: Medium, stepShare = 1): Core {
  const { star, flow = 1, turbulence } = medium;
  const place = emptyPlace();
  const isolating = (isolationShareOf(turbulence) * star) / Real.pow(ISOLATION.height, 3);
  const streamAt = (orbit: number, time: number) => {
    medium.fill(place, orbit, time);
    const viscosity = medium.viscosityAt?.(orbit, time) ?? medium.viscosity;
    const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
    const thin = place.height * place.height;
    const churning = medium.evenly ? turbulence : stirredBy(turbulence, place.heat);
    const spread = viscosity * thin * orbit * orbit * turn;
    const passing = 3 * Math.PI * flow * spread;
    return { turn, thin, churning, spread, passing, carried: passing * place.surface };
  };
  const roundIn = (
    { turn, thin, churning, carried }: ReturnType<typeof streamAt>,
    { time, orbit, solids, gas }: CoreState,
    drinking: number,
  ) => {
    const { surface, height } = place;
    const ratio = (solids + gas) / star;
    const gapped = (ratio * ratio) / (thin * thin * height * churning);
    const opened = 1 + GAP.depth * gapped;
    const { lindblad, corotation } =
      medium.torqueAt?.(place) ??
      torqueOf(place, ratio, churning * thin, coolingOf(place, orbit, star));
    const waved = (ratio * orbit * orbit * turn) / (star * thin * opened);
    const wave = waved * surface;
    const deep = (GAP.depth * gapped) / opened;
    const seen =
      medium.beside === undefined && carried > 0 ? 1 - (deep * Math.max(0, drinking)) / carried : 1;
    const thinned = medium.beside?.thinned ?? 1;
    const sweptBy = (stretch: number) => {
      const { whole, ahead, wide } =
        stretch > 0 && medium.aroundAt !== undefined
          ? medium.aroundAt(orbit, time, stretch, thinned)
          : { whole: surface, ahead: 0, wide: surface / 2 };
      const { along, across } = SWEPT;
      const eased = (2 * (along * wide - across * (whole - wide))) / (along - across);
      return {
        stretch,
        drift: ((2 * along * stretch * Math.max(0, ahead) * waved) / thin) * seen * orbit,
        rounding: (ROUNDING * waved * eased) / thin,
      };
    };
    let last: ReturnType<typeof sweptBy> | undefined;
    return {
      lindblad: 2 * lindblad * wave * seen * orbit,
      corotation: 2 * corotation * Real.exp(-gapped / GAP.corotation) * wave * seen * orbit,
      height,
      sweptAt: (stretch: number) => {
        last = last?.stretch === stretch ? last : sweptBy(stretch);
        return last;
      },
    };
  };
  const ratesOf = (state: CoreState): CoreRates => {
    const { time, orbit } = state;
    const stream = streamAt(orbit, time);
    const { turn, thin, churning, spread, passing, carried } = stream;
    const { surface, height, flux, stokes } = place;
    const mass = state.solids + state.gas;
    const fall = pressureFallOf(place.surfaceFall, place.heatFall);
    const ratio = mass / star;
    const path = { stretch: growing.stretch, lean: state.lean };
    let pebbles = 0;
    if (growing.isolated === undefined && place.layer > 0) {
      const slower = 0.5 * thin * fall;
      const lying = { stokes, layer: place.layer, slower, height, turbulence };
      pebbles = pebblesTakenOf(ratio, orbit, turn, lying, path);
    } else if (growing.isolated === undefined && flux > 0) {
      const slower = 0.5 * thin * fall;
      const headwind = slower * orbit * turn;
      const speed = (2 * stokes * headwind + 1.5 * flow * (spread / orbit)) / (1 + stokes * stokes);
      const layer = flux / (2 * Math.PI * orbit * speed);
      const lying = { stokes, layer, slower, height, turbulence };
      pebbles = Math.min(flux, pebblesTakenOf(ratio, orbit, turn, lying, path));
    }
    const hill = orbit * Real.cbrt(mass / (3 * star));
    const half = PLANETESIMALS.zone * hill;
    const { oval = 0, lean = 0 } = medium;
    const { near, far, width } = reachOf(orbit, half, oval);
    const pastOf = (eccentricitySquare: number, inclinationSquare: number): [number, number] => [
      (orbit * Math.sqrt(eccentricitySquare + oval * oval)) / hill,
      (orbit * Math.sqrt(inclinationSquare + lean * lean)) / hill,
    ];
    const zone = medium.solidsIn
      ? Math.max(0, medium.solidsIn(near, far) - state.removed - state.ground)
      : 0;
    if (medium.bodyIn !== undefined) {
      place.size = radiusOf(medium.bodyIn(near, far), place.bulk);
    }
    const mill: Mill = { grind: 0, fed: growing.fed, pace: 0 };
    const piece = medium.grinds && surface > 0 ? pieceOf(place, orbit, star, mass, place.bulk) : 0;
    const held = medium.solidsIn ? zone / width : place.solids;
    const core =
      medium.coreBulk === undefined
        ? Math.max(coreRadiusOf(state.solids, isMostlyIce(place.bulk)), medium.girth ?? 0)
        : radiusOf(state.solids, medium.coreBulk);
    let capture = core;
    let planetesimals = 0;
    let taking = 0;
    let stirred: [number, number] = [0, 0];
    let damped: [number, number] = [0, 0];
    let at: [number, number] = [0, 0];
    let pull: [number, number] = [0, 0];
    let bend: [number, number] = [0, 0];
    const cold = coldOf(place, orbit, star, held);
    const dense = surface / (Math.sqrt(2 * Math.PI) * height * orbit);
    const caughtAt = (rate: number, size: number, eccentricity: number) =>
      medium.bare
        ? core
        : captureOf(mass, core, hill, dense, place.heat, rate, size, place.bulk, eccentricity);
    let rate = growing.feeding;
    if ((state.eccentricity > 0 || cold > 0) && place.size > 0) {
      const squares: [number, number] =
        state.eccentricity > 0
          ? [state.eccentricity, state.inclination || state.eccentricity / 4]
          : [cold * cold, (cold * cold) / 4];
      const [eccentricity, inclination] = pastOf(...squares);
      const take = (rate: number) => {
        capture = caughtAt(rate, place.size, eccentricity);
        taking =
          turn *
          hill *
          hill *
          collisionOf(eccentricity, inclination, (capture + place.size) / hill);
        planetesimals = held * taking;
      };
      take(rate);
      for (let pass = 0; pass < 2; pass++) {
        const next = pebbles + planetesimals + mill.fed;
        if (!Object.is(next, rate)) {
          rate = next;
          take(rate);
        }
      }
      if (medium.grinds) {
        const tilt = Math.sqrt(squares[1] / squares[0]);
        const speed = Math.sqrt(squares[0]) * orbit * turn;
        const tail = medium.tailIn?.(near, far) ?? {
          first: massOf(place.size, place.bulk),
          left: 1,
        };
        mill.grind = grindOf(held, turn, speed, tilt, place.size, place.bulk, tail);
      }
      const own = Real.cbrt((8 * Math.PI * Real.pow(place.size, 3) * place.bulk) / (9 * star));
      const kick = medium.sweeps
        ? 0
        : (turn * mass) / (6 * Math.PI * PLANETESIMALS.stirring * star);
      const self = (Math.sqrt((GRAVITY * orbit) / star) * held * own) / 6;
      const swarmOf = (eccentricitySquare: number, inclinationSquare: number) => {
        const [near, tilted] = stirringOf(...pastOf(eccentricitySquare, inclinationSquare));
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
        const [eccentricity, inclination] = pastOf(eccentricitySquare, inclinationSquare);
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
    if (piece > 0) {
      const lying = {
        ...stoppingOf(place, orbit, star, place.bulk, piece),
        layer: 1,
        height,
        turbulence,
      };
      const reach = caughtAt(rate, piece, 0) + piece;
      mill.pace = pebblesTakenOf(ratio, orbit, turn, lying, path, reach) / width;
    }
    const reaching = entryOf(mass, star, orbit, height, churning);
    const entering =
      medium.beside === undefined
        ? (reaching / (reaching + passing)) * carried
        : Math.min(reaching * surface, medium.beside.flow);
    const filling =
      surface > 0
        ? fillingOf(
            state.solids,
            place.heat,
            dense,
            orbit * Real.cbrt(state.solids / (3 * star)),
            (GRAVITY * state.solids) / core,
            0,
            entering,
          )
        : null;
    const isolation = isolating * thin * height * (1 + (fall - 2.5) / 6);
    const thrown = (mass * orbit) / (2 * star * capture);
    const solids = pebbles + planetesimals + mill.fed;
    const removed = planetesimals * (1 + thrown * thrown);
    const thinning = medium.solidsIn ? (taking * (1 + thrown * thrown)) / width : 0;
    growing.feeding = solids;
    let gas = 0;
    if (filling !== null) {
      filling.solids = solids;
      gas = filledRateOf(filling, state.gas);
    }
    const { stretch } = growing;
    const round = roundIn(stream, state, gas);
    const rounding = round.sweptAt(stretch).rounding;
    const { drift, slope } = weakenedOf(round, stretch);
    return {
      flux,
      layer: place.layer,
      height,
      viscosity: churning,
      inflow: carried,
      solids,
      pebbles,
      gas,
      filling,
      held: entering,
      round,
      drift,
      slope,
      rounding,
      isolation,
      heat: place.heat,
      capture,
      removed,
      zone,
      pace: thinning,
      share: 1 / (1 + thrown * thrown),
      stirred,
      damped,
      cold,
      peer: held > 0 ? (4 / 3) * Math.PI * Real.pow(place.size, 3) * place.bulk : 0,
      squares: at,
      pull,
      bend,
      mill,
    };
  };
  const squaresOf = ({ eccentricity, inclination }: CoreState, { cold }: CoreRates) => [
    eccentricity || Real.pow(cold, 2),
    inclination || Real.pow(cold, 2) / 4,
  ];
  const stretchedOf = (from: CoreState, rates: CoreRates, span: number) =>
    squaresOf(from, rates).map((square, along) =>
      swarmAfterOf(square, rates.squares[along], rates.pull[along], rates.bend[along], span),
    );
  const advance = (
    from: CoreState,
    rates: CoreRates,
    span: number,
    orbit: number,
    stirring = rates,
    pool = rates.zone,
  ): CoreState => {
    const [eccentricity, inclination] = stretchedOf(from, stirring, span);
    const { pace, share, mill } = rates;
    const thinned = (pace + mill.grind) * span;
    const leaving = -pool * Real.expm1(-thinned);
    const removed = pace > 0 ? (leaving * pace) / (pace + mill.grind) : rates.removed * span;
    const ground = pace > 0 ? leaving - removed : 0;
    const pebbles = rates.pebbles * span;
    const pieces = mill.fed * span;
    const taken = pace > 0 ? share * removed + pebbles + pieces : rates.solids * span;
    const solids = from.solids + taken;
    const gas =
      rates.filling === null
        ? from.gas
        : filledAfterOf(
            { ...rates.filling, solids: span > 0 ? taken / span : rates.solids },
            from.gas,
            span,
            solids,
          );
    const mass = solids + gas;
    const levelled = Real.exp((-LEVELLING / ROUNDING) * rates.rounding * span);
    return {
      time: from.time + span,
      orbit,
      solids,
      pebbles: from.pebbles + pebbles,
      gas,
      eccentricity,
      inclination,
      lean: Math.max(
        (from.lean * levelled * (from.solids + from.gas)) / mass,
        sharedLeanOf(inclination, rates.peer, mass),
      ),
      removed: from.removed + removed,
      thinned,
      ground: from.ground + ground,
      pieces: from.pieces + pieces,
    };
  };
  const calmFor = (from: CoreState, rates: CoreRates) => {
    const { squares, pull, bend, mill } = rates;
    const most = stepShare * STEP.swarm;
    const spans = squaresOf(from, rates).map((square, along) =>
      square > 0 && squares[along] > 0
        ? swarmSpanOf(
            pull[along] + bend[along] * Real.log(square / squares[along]),
            bend[along],
            most,
          )
        : Number.POSITIVE_INFINITY,
    );
    return Math.min(...spans, most / Math.max(mill.grind, Number.MIN_VALUE));
  };
  const roomFor = ({ solids, gas }: CoreState, { pebbles, isolation }: CoreRates) => {
    const mass = solids + gas;
    const most = stepShare * STEP.growth * mass;
    return growing.isolated === undefined && pebbles > 0
      ? Math.min(most, Math.max(STEP.rest * mass, (1 + STEP.rest) * isolation - mass))
      : most;
  };
  const state: CoreState = {
    time: seed.time,
    orbit: seed.orbit,
    solids: seed.mass,
    pebbles: 0,
    gas: 0,
    eccentricity: Real.pow(seed.stirred ?? 0, 2),
    inclination: Real.pow(seed.stirred ?? 0, 2) / 4,
    lean: 0,
    removed: 0,
    thinned: 0,
    ground: 0,
    pieces: 0,
  };
  const turnsNear = () => {
    const { feeding, rates } = growing;
    const { orbit } = growing.state;
    const beyond = orbit * (1 + Math.sign(rates.drift) * STEP.leave);
    const turned = ratesOf({ ...growing.state, orbit: beyond }).drift * rates.drift <= 0;
    growing.feeding = feeding;
    return turned;
  };
  const growing: Core = {
    state,
    rates: restingRates(),
    isolated: undefined,
    crossover: undefined,
    feeding: 0,
    fed: 0,
    held: false,
    standing: false,
    stretch: 0,
    ended: "gas",
    refresh: () => {
      growing.rates = ratesOf(growing.state);
      growing.standing &&= turnsNear();
    },
    roundAt: (orbit) => {
      const { state, rates } = growing;
      return roundIn(streamAt(orbit, state.time), { ...state, orbit }, rates.gas);
    },
    stretchTo: (stretch) => {
      growing.stretch = stretch;
      const { round, rounding } = growing.rates;
      growing.rates = {
        ...growing.rates,
        ...weakenedOf(round, stretch),
        rounding: round.sweptAt?.(stretch).rounding ?? rounding,
      };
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
      const span = Math.min(
        medium.end - now.time,
        stepShare * STEP.time * Math.max(now.time, STEP.first),
        roomFor(now, rates) / Math.max(rates.solids, Number.MIN_VALUE),
        growing.held || growing.standing
          ? Number.POSITIVE_INFINITY
          : (stepShare * STEP.drift * now.orbit) /
              Math.max(Math.abs(rates.drift), Number.MIN_VALUE),
        calmFor(now, rates),
      );
      const swelling = stepShare * STEP.growth * (now.gas + STEP.envelope * now.solids);
      return rates.filling === null ? span : swellingSpanOf(rates.filling, now, swelling, span);
    },
    step: (asked) => {
      const now = growing.state;
      const { rates } = growing;
      const first = growing.held ? 0 : rates.drift;
      const farthest = stepShare * STEP.drift * now.orbit;
      const halt = haltOf(seed.edge, now.solids + now.gas, star);
      const triedOver = (span: number) => {
        const pushed = Math.max(-farthest / 2, Math.min(farthest / 2, (first * span) / 2));
        const half = growing.standing ? Math.max(halt - now.orbit, pushed) : pushed;
        const middle = advance(now, rates, span / 2, now.orbit + half);
        if (!(middle.orbit > 0)) {
          throw new Error(fallenThrough(now, first, span));
        }
        const met = ratesOf(middle);
        const beyond = growing.held ? 0 : met.drift;
        if (!(first * beyond < 0)) {
          return { span, beyond, met, drifted: fallenBy(first, half, beyond, span) };
        }
        const at = (moved: number) => ratesOf({ ...middle, orbit: now.orbit + moved });
        const close = STEP.rest * now.orbit;
        const rest = restOf(first, half, beyond, close, (moved) => at(moved).drift);
        const way = Math.sign(first) * rest;
        return { span, beyond, met: at(way), drifted: settledBy(first, rest, span) };
      };
      const boundAfter = ({ isolation }: CoreRates) => {
        if (!(isolation < rates.isolation && Number.isFinite(rates.isolation))) {
          return rates.isolation;
        }
        return isolation > 0 ? (isolation * isolation) / rates.isolation : isolation;
      };
      const nearFor = ({ span, drifted }: ReturnType<typeof triedOver>) =>
        (farthest * span) / Math.max(Math.abs(drifted), Number.MIN_VALUE);
      const allowedOver = ({ span, met }: ReturnType<typeof triedOver>) => {
        const uneven = Math.abs(met.solids - rates.solids) * span;
        const most = stepShare * STEP.uneven * (now.solids + now.gas);
        return Math.min(
          roomFor(now, { ...rates, isolation: boundAfter(met) }) /
            Math.max(met.solids, Number.MIN_VALUE),
          span * Math.sqrt(most / Math.max(uneven, Number.MIN_VALUE)),
          calmFor(now, met),
        );
      };
      let tried = triedOver(asked);
      let [near, allowed] = [nearFor(tried), allowedOver(tried)];
      let isPast = Math.min(near, allowed) < tried.span;
      while (isPast) {
        tried = triedOver(Math.max(Math.min(near, allowed), tried.span / STEP.over));
        [near, allowed] = [nearFor(tried), STEP.over * allowedOver(tried)];
        isPast = Math.min(STEP.near * near, allowed) < tried.span;
      }
      const { span, beyond, met, drifted } = tried;
      growing.standing =
        !growing.held && isStanding(growing.standing, first, beyond, drifted / now.orbit);
      growing.state = advance(now, met, span, Math.max(halt, now.orbit + drifted), met, rates.zone);
      growing.middle = met;
      if (growing.state.orbit <= halt) {
        growing.ended = "edge";
      }
      return span;
    },
  };
  growing.refresh();
  growing.state.lean = sharedLeanOf(
    squaresOf(growing.state, growing.rates)[1],
    growing.rates.peer,
    seed.mass,
  );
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

export function mediumOf(disk: GasDisk, star: number, dust?: Dust, beside?: Beside): Medium {
  return {
    star,
    end: disk.end,
    ...(beside === undefined ? {} : { beside }),
    viscosity: DRIVE.stirring,
    viscosityAt: (orbit, time) => disk.stirAt(orbit, time),
    aroundAt: (orbit, time, stretch, thinned) => {
      const { whole, ahead, wide } = disk.aroundAt(orbit, time, stretch);
      const left = thinned * (dust?.leftAt(orbit) ?? 1);
      return { whole: left * whole, ahead: left * ahead, wide: left * wide };
    },
    flow: TORQUE.flow,
    turbulence: TURBULENCE,
    ...(dust === undefined
      ? {}
      : {
          solidsIn: (near: number, far: number) => dust.madeIn(near, far).mass,
          bodyIn: (near: number, far: number) =>
            standingOf(dust, Math.sqrt(near * far), dust.madeIn(near, far).body, star),
        }),
    fill: (place, orbit, time) => {
      disk.readAt(orbit, time, place);
      if (beside !== undefined) {
        place.surface *= beside.thinned;
        place.heat *= beside.cooled;
      }
      place.height = heightOf(place.heat, orbit, star);
      place.surface *= dust?.leftAt(orbit) ?? 1;
      const dip = dust?.dipAt(orbit, place.height);
      place.surfaceFall += dip ?? 0;
      place.opacity = disk.opacityAt(orbit, time, place.heat, place.surface);
      place.size = 0;
      place.bulk = bulkOf(dust?.iceAt(orbit) ?? 0);
      place.solids = 0;
      const thin = place.height * place.height;
      const headwind = 0.5 * thin * pressureFallOf(place.surfaceFall, place.heatFall);
      const stokes = dust?.stokesAt(orbit) ?? 0;
      place.layer = 0;
      if (dust !== undefined && dip !== undefined && place.surface > 0 && stokes > 0) {
        place.flux = 0;
        place.stokes = stokes;
        place.layer = dust.solidAt(orbit);
        return;
      }
      if (dust === undefined || !(place.surface > 0) || !(headwind > 0) || !(stokes > 0)) {
        place.flux = 0;
        place.stokes = 0;
        return;
      }
      const turning = orbit * Math.sqrt((GRAVITY * star) / orbit);
      const speed =
        (2 * stokes * headwind * turning + 1.5 * TORQUE.flow * DRIVE.stirring * thin * turning) /
        (1 + stokes * stokes);
      place.stokes = stokes;
      place.flux = 2 * Math.PI * speed * dust.solidAt(orbit);
    },
  };
}
