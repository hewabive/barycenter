import { type Mixture, metalsOf } from "./cloud.ts";
import { TURBULENCE } from "./disks.ts";
import { type GasDisk, heatFallOf, heatOf, heightOf, opacityOf, VISCOSITY } from "./nebula.ts";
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
import { FREEZING, solidsOf } from "./solids.ts";
import { corotationOf } from "./viscous.ts";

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
  bare?: boolean;
  fill(place: Place, orbit: number, time: number): void;
  solidsIn?(inner: number, outer: number): number;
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
  contracting: number | undefined;
  ended: "gas" | "edge";
}

const STEP = { growth: 0.2, drift: 0.05, time: 0.25, swarm: 0.5, first: YEAR, most: 4000 };
const HILL_STOKES = 0.1;
const ISOLATION = { share: (25 * EARTH_MASS) / SUN_MASS, height: 0.05, turbulence: 1e-3 };
const GAP = { torque: 0.04, capture: 0.034, corotation: 20 };
const CAPTURE = 0.29;
const OPACITY = 0.05;
const CRITICAL_RATE = { normal: (1e-7 * EARTH_MASS) / YEAR, least: (1e-10 * EARTH_MASS) / YEAR };
const CRITICAL_TABLE = [
  [-4, 1.15, 0.191],
  [-3, 1.39, 0.224],
  [-2, 2.15, 0.276],
  [-1, 3.74, 0.291],
  [0, 7.31, 0.288],
];
const CONTRACTION = { time: 1e8 * YEAR, power: -2.5, start: Math.exp(-3) };
const LINDBLAD = [-2.5, -1.7, 0.1];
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
  rise: (16 / 25) * at ** -0.75,
  fall: (9 / 25) * at ** (4 / 3),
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
const CORE_FIT = { bend: [-0.20945, 0.0804, 0.394], rocky: [6.41, 2.84], icy: [6.88, 4.02] };
const SOLIDS_GRID = { from: 1e-4, to: 4, cells: 512 };
const FRONT = { growth: 0.05, pebbles: 0.5 };

const [CRITICAL_MASS, CRITICAL_POWER] = (() => {
  const at = Math.log10(OPACITY);
  const index = CRITICAL_TABLE.findIndex(([opacity]) => opacity > at);
  const [low, high] = [CRITICAL_TABLE[index - 1], CRITICAL_TABLE[index]];
  const share = (at - low[0]) / (high[0] - low[0]);
  return [(low[1] + share * (high[1] - low[1])) * EARTH_MASS, low[2] + share * (high[2] - low[2])];
})();

export interface CoreState {
  time: number;
  orbit: number;
  solids: number;
  pebbles: number;
  gas: number;
  eccentricity: number;
  inclination: number;
  removed: number;
}

export interface CoreRates {
  flux: number;
  solids: number;
  pebbles: number;
  gas: number;
  drift: number;
  isolation: number;
  heat: number;
  capture: number;
  removed: number;
  stirred: [number, number];
  damped: [number, number];
  cold: number;
}

export interface Core {
  state: CoreState;
  rates: CoreRates;
  middle?: CoreRates;
  isolated: number | undefined;
  contracting: number | undefined;
  feeding: number;
  held: boolean;
  ended: "gas" | "edge";
  refresh(): void;
  settle(): void;
  spanOf(): number;
  step(span: number): void;
}

const restingRates = (): CoreRates => ({
  flux: 0,
  solids: 0,
  pebbles: 0,
  gas: 0,
  drift: 0,
  isolation: Number.POSITIVE_INFINITY,
  heat: 0,
  capture: 0,
  removed: 0,
  stirred: [0, 0],
  damped: [0, 0],
  cold: 0,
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
  PLANETESIMALS.zone * orbit * Math.cbrt(mass / (3 * star));

export const pressureFallOf = (surfaceFall: number, heatFall: number) =>
  surfaceFall + heatFall / 2 + 1.5;

export function isolationOf(height: number, turbulence: number, fall: number, star: number) {
  return (
    isolationShareOf(turbulence) * star * (height / ISOLATION.height) ** 3 * (1 + (fall - 2.5) / 6)
  );
}

function isolationShareOf(turbulence: number): number {
  return (
    ISOLATION.share * (0.34 * (Math.log(ISOLATION.turbulence) / Math.log(turbulence)) ** 4 + 0.66)
  );
}

function bendOf(saturation: number, { edge, rise, fall }: (typeof BENDS)[number]): number {
  return saturation < edge
    ? rise * saturation * Math.sqrt(saturation)
    : 1 - fall / (saturation * Math.cbrt(saturation)) ** 2;
}

const fadingOf = (saturation: number) => 1 / (1 + (saturation / COROTATION.fading) ** 2);

export function coolingOf(place: Place, orbit: number, star: number): number {
  const { heat, height, surface, opacity } = place;
  const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const thick = height * orbit;
  const density = surface / (Math.sqrt(2 * Math.PI) * thick);
  const held = 3 * opacity * density * density * thick * thick * turn * turn;
  if (!(held > 0)) {
    return Number.POSITIVE_INFINITY;
  }
  const diffusion = (CONDUCTION * ADIABATIC * (ADIABATIC - 1) * RADIATION * heat ** 4) / held;
  return diffusion / (orbit * orbit * turn);
}

export function effectiveOf(cooling: number, height: number): number {
  const share = (2 * cooling) / (3 * height * height * height);
  if (!Number.isFinite(share)) {
    return 1;
  }
  const gamma = ADIABATIC;
  const root = Math.sqrt(
    (gamma * gamma * share * share + 1) ** 2 - 16 * share * share * (gamma - 1),
  );
  const rest = (gamma ** 4 * share * share + 2 * gamma * gamma - 16 * (gamma - 1)) / (root + 1);
  return (2 * gamma) / (gamma + 0.5 * Math.sqrt(2 * (rest + gamma * gamma)));
}

export function torqueOf(place: Place, ratio: number, viscous: number, cooling: number): Torque {
  const { surfaceFall, heatFall, height } = place;
  const { horseshoe, linear, entropy, rise, fall, width } = COROTATION;
  const effective = effectiveOf(cooling, height);
  const ideal = heatFall - (ADIABATIC - 1) * surfaceFall;
  const lindblad = (LINDBLAD[0] + LINDBLAD[1] * heatFall + LINDBLAD[2] * surfaceFall) / effective;
  const half = (width / effective ** 0.25) * Math.sqrt(ratio / height);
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

export function criticalOf(rate: number): number {
  const { normal, least } = CRITICAL_RATE;
  return CRITICAL_MASS * (Math.max(rate, least) / normal) ** CRITICAL_POWER;
}

export function contractionOf(core: number): number {
  return CONTRACTION.time * (core / EARTH_MASS) ** CONTRACTION.power * OPACITY;
}

export function coreRadiusOf(mass: number, icy: boolean): number {
  const [scale, size] = icy ? CORE_FIT.icy : CORE_FIT.rocky;
  const [first, bend, power] = CORE_FIT.bend;
  const scaled = mass / (scale * EARTH_MASS);
  return size * EARTH_RADIUS * 10 ** (first + Math.log10(scaled) / 3 - bend * scaled ** power);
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
    (3 * ENVELOPE_OPACITY * rate * gas * sound) / (64 * Math.PI * RADIATION * core * heat ** 4);
  const turning = Math.max(1, 1 / (5 * bright));
  const isothermal = (density: number) =>
    1 + (2 * bright * (density - 1) + Math.log(density)) / ADIABATIC;
  const inverse =
    dense <= turning
      ? isothermal(dense)
      : isothermal(turning) +
        ((4 * Math.cbrt(4 * bright)) / ADIABATIC) * (Math.cbrt(dense) - Math.cbrt(turning));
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
  return Math.min(middle, (high ** -2 + low ** -2) ** -0.5);
}

export function stirringOf(eccentricity: number, inclination: number): [number, number] {
  const ratio = Math.min(1, inclination / eccentricity);
  const lambda = (inclination * (eccentricity * eccentricity + inclination * inclination)) / 12;
  const square = lambda * lambda;
  const spread = (72 * Math.log1p(square)) / (Math.PI * eccentricity * inclination);
  const flat = 4 * inclination * inclination + 0.2 * inclination * eccentricity ** 3;
  const near =
    square > 0
      ? ((73 * eccentricity * eccentricity) / (10 * square)) *
        Math.log1p((10 * square) / (eccentricity * eccentricity))
      : 73;
  const tilted =
    square > 0
      ? (flat / (10 * square * eccentricity)) *
        Math.log1p(10 * square * eccentricity * eccentricity)
      : flat * eccentricity;
  return [near + shapeP(ratio) * spread, tilted + shapeQ(ratio) * spread];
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

export function coldOf(place: Place, orbit: number, star: number, solids: number): number {
  const { size, bulk, height, surface } = place;
  const gas = surface / (Math.sqrt(2 * Math.PI) * height * orbit);
  if (!(gas > 0) || !(solids > 0) || !(size > 0)) {
    return 0;
  }
  const body = (4 / 3) * Math.PI * size ** 3 * bulk;
  return (
    (PLANETESIMALS.cold * body ** (4 / 15) * (solids * orbit) ** 0.2 * bulk ** (2 / 15)) /
    ((DRAG.coefficient * gas) ** 0.2 * star ** 0.4)
  );
}

export function coreOf(seed: Seed, medium: Medium): Core {
  const { star, viscosity, turbulence } = medium;
  const place = emptyPlace();
  const isolating = (isolationShareOf(turbulence) * star) / ISOLATION.height ** 3;
  const ratesOf = (state: CoreState): CoreRates => {
    const { time, orbit } = state;
    medium.fill(place, orbit, time);
    const { surface, height, flux, stokes } = place;
    const mass = state.solids + state.gas;
    const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
    const thin = height * height;
    const fall = pressureFallOf(place.surfaceFall, place.heatFall);
    const ratio = mass / star;
    const gapped = (ratio * ratio) / (thin * thin * height * turbulence);
    const spread = viscosity * thin * orbit * orbit * turn;
    const { lindblad, corotation } =
      medium.torqueAt?.(place) ??
      torqueOf(place, ratio, viscosity * thin, coolingOf(place, orbit, star));
    const torque =
      (lindblad + corotation * Math.exp(-gapped / GAP.corotation)) / (1 + GAP.torque * gapped);
    const drift = (2 * torque * ratio * surface * orbit * orbit * orbit * turn) / (star * thin);
    let pebbles = 0;
    if (growing.isolated === undefined && flux > 0) {
      const headwind = 0.5 * thin * fall * orbit * turn;
      const speed = (2 * stokes * headwind + 1.5 * (spread / orbit)) / (1 + stokes * stokes);
      const layer = flux / (2 * Math.PI * orbit * speed);
      const reach = Math.cbrt((Math.min(stokes, HILL_STOKES) / HILL_STOKES) * (ratio / 3)) * orbit;
      const thick = height * orbit * Math.min(1, Math.sqrt(turbulence / stokes));
      pebbles =
        2 *
        reach *
        reach *
        turn *
        layer *
        Math.min(1, (Math.PI * reach) / (2 * Math.sqrt(2 * Math.PI) * thick));
    }
    const hill = orbit * Math.cbrt(mass / (3 * star));
    const half = PLANETESIMALS.zone * hill;
    const held = medium.solidsIn
      ? Math.max(0, medium.solidsIn(orbit - half, orbit + half) - state.removed) /
        (4 * Math.PI * orbit * half)
      : place.solids;
    const core = coreRadiusOf(state.solids, place.bulk < PLANETESIMALS.rocky);
    let capture = core;
    let planetesimals = 0;
    let stirred: [number, number] = [0, 0];
    let damped: [number, number] = [0, 0];
    const cold = coldOf(place, orbit, star, held);
    if (held > 0 && cold > 0) {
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
          turn *
          held *
          hill *
          hill *
          collisionOf(eccentricity, inclination, (capture + place.size) / hill)
        );
      };
      planetesimals = reached(growing.feeding);
      for (let pass = 0; pass < 2; pass++) {
        planetesimals = reached(Math.max(pebbles, planetesimals));
      }
      const own = Math.cbrt((8 * Math.PI * place.size ** 3 * place.bulk) / (9 * star));
      const kick = (turn * mass) / (6 * Math.PI * PLANETESIMALS.stirring * star);
      const self = (Math.sqrt((GRAVITY * orbit) / star) * held * own) / 6;
      const [near, tilted] = stirringOf(eccentricity, inclination);
      const [nearSelf, tiltedSelf] = stirringOf(
        (2 * Math.sqrt(squares[0])) / own,
        (2 * Math.sqrt(squares[1])) / own,
      );
      stirred = [kick * near + self * nearSelf, kick * tilted + self * tiltedSelf];
      damped = dampingOf(place, orbit, turn, squares);
    }
    let gas = 0;
    if (growing.contracting !== undefined) {
      const contracted = state.gas / contractionOf(state.solids);
      const captured =
        (CAPTURE * ratio * Math.cbrt(ratio) * orbit * orbit * turn * surface) /
        (thin * (1 + GAP.capture * gapped));
      gas = Math.min(contracted, captured, 3 * Math.PI * spread * surface);
    }
    const isolation = isolating * thin * height * (1 + (fall - 2.5) / 6);
    const eaten = planetesimals > pebbles;
    const thrown = (mass * orbit) / (2 * star * capture);
    const solids = eaten ? planetesimals : pebbles;
    growing.feeding = solids;
    return {
      flux,
      solids,
      pebbles: eaten ? 0 : pebbles,
      gas,
      drift,
      isolation,
      heat: place.heat,
      capture,
      removed: eaten ? planetesimals * (1 + thrown * thrown) : 0,
      stirred,
      damped,
      cold,
    };
  };
  const swarmOf = (square: number, cold: number, stirred: number, damped: number, span: number) => {
    const start = square > 0 ? square : cold;
    const calmed = stirred < 0 && start > 0 ? -stirred / start : 0;
    return (start + span * Math.max(0, stirred)) / (1 + span * (damped + calmed));
  };
  const advance = (from: CoreState, rates: CoreRates, span: number, orbit: number): CoreState => ({
    time: from.time + span,
    orbit,
    solids: from.solids + rates.solids * span,
    pebbles: from.pebbles + rates.pebbles * span,
    gas: from.gas + rates.gas * span,
    eccentricity: swarmOf(
      from.eccentricity,
      rates.cold ** 2,
      rates.stirred[0],
      rates.damped[0],
      span,
    ),
    inclination: swarmOf(
      from.inclination,
      rates.cold ** 2 / 4,
      rates.stirred[1],
      rates.damped[1],
      span,
    ),
    removed: from.removed + rates.removed * span,
  });
  const swarmSpanOf = (square: number, stirred: number, damped: number) =>
    square > 0
      ? (STEP.swarm * square) / Math.max(Math.abs(stirred - damped * square), Number.MIN_VALUE)
      : Number.POSITIVE_INFINITY;
  const state: CoreState = {
    time: seed.time,
    orbit: seed.orbit,
    solids: seed.mass,
    pebbles: 0,
    gas: 0,
    eccentricity: (seed.stirred ?? 0) ** 2,
    inclination: (seed.stirred ?? 0) ** 2 / 4,
    removed: 0,
  };
  const growing: Core = {
    state,
    rates: restingRates(),
    isolated: undefined,
    contracting: undefined,
    feeding: 0,
    held: false,
    ended: "gas",
    refresh: () => {
      growing.rates = ratesOf(growing.state);
    },
    settle: () => {
      const now = growing.state;
      if (growing.isolated === undefined && now.solids + now.gas >= growing.rates.isolation) {
        growing.isolated = now.time;
        growing.refresh();
      }
      if (growing.contracting === undefined && now.solids >= criticalOf(growing.rates.solids)) {
        growing.contracting = now.time;
        now.gas = Math.max(now.gas, CONTRACTION.start * now.solids);
        growing.refresh();
      }
    },
    spanOf: () => {
      const { rates } = growing;
      const now = growing.state;
      return Math.min(
        medium.end - now.time,
        STEP.time * Math.max(now.time, STEP.first),
        (STEP.growth * (now.solids + now.gas)) /
          Math.max(rates.solids + rates.gas, Number.MIN_VALUE),
        growing.held
          ? Number.POSITIVE_INFINITY
          : (STEP.drift * now.orbit) / Math.max(Math.abs(rates.drift), Number.MIN_VALUE),
        swarmSpanOf(now.eccentricity, rates.stirred[0], rates.damped[0]),
        swarmSpanOf(now.inclination, rates.stirred[1], rates.damped[1]),
      );
    },
    step: (span) => {
      const now = growing.state;
      const { rates } = growing;
      const moving = growing.held ? 0 : 1;
      const middle = advance(now, rates, span / 2, now.orbit + (moving * rates.drift * span) / 2);
      const second = ratesOf(middle);
      growing.state = advance(
        now,
        second,
        span,
        Math.max(seed.edge, now.orbit + moving * second.drift * span),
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
  return { nodes, isolated: core.isolated, contracting: core.contracting, ended: core.ended };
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
  const edge = cut * disk.radius;
  const taper = corotationOf(star);
  const shapeOf = (orbit: number) =>
    (orbit / reference) ** -fall *
    Math.exp(-((orbit / edge) ** 2)) *
    Math.max(0, 1 - Math.sqrt(taper / orbit));
  const condensedAt = (orbit: number) => (whole > 0 ? dustOf(heatOf(born, orbit)) / whole : 0);
  const { from, to, cells } = SOLIDS_GRID;
  const [inner, step] = [Math.log(from * edge), Math.log(to / from) / cells];
  const held = [0];
  let plain = 0;
  for (let cell = 0; cell < cells; cell++) {
    const middle = Math.exp(inner + (cell + 0.5) * step);
    const ring = shapeOf(middle) * 2 * Math.PI * middle * middle * step;
    plain += ring;
    held.push(held[cell] + ring * condensedAt(middle));
  }
  const scale = plain > 0 ? (whole * disk.mass) / plain : 0;
  for (let cell = 0; cell <= cells; cell++) {
    held[cell] *= scale;
  }
  const solidsAt = (orbit: number) => scale * shapeOf(orbit) * condensedAt(orbit);
  const heldWithin = (orbit: number) => {
    const at = orbit > 0 ? (Math.log(orbit) - inner) / step : -1;
    if (at <= 0) {
      return 0;
    }
    if (at >= cells) {
      return held[cells];
    }
    const cell = Math.floor(at);
    return held[cell] + (at - cell) * (held[cell + 1] - held[cell]);
  };
  const reach = (3 / 16) ** (1 / 3) * (GRAVITY * star) ** (1 / 3);
  const frozen = (FRONT.growth * dustOf(0)) ** (2 / 3);
  const lit = {
    time: Number.NaN,
    heats: { lit: 0, fed: 0 },
    front: 0,
    made: 0,
    share: 0,
    stretch: 0,
  };
  const litAt = (time: number) => {
    if (time !== lit.time) {
      lit.time = time;
      lit.heats = disk.heatsAt(time);
      lit.stretch = disk.radius * (1 + Math.max(0, time) / disk.spreading);
      const far = reach * frozen * time ** (2 / 3);
      lit.share = dustOf(heatOf(lit.heats, far));
      lit.front = reach * (FRONT.growth * lit.share) ** (2 / 3) * time ** (2 / 3);
      lit.made =
        time > 0 && lit.share > 0
          ? ((4 * Math.PI * lit.front ** 2) / (3 * time)) * lit.share * disk.surfaceAt(lit.front, 0)
          : 0;
    }
    return lit;
  };
  return {
    star,
    end: disk.end,
    viscosity: VISCOSITY,
    turbulence: TURBULENCE,
    solidsIn: (near, far) => heldWithin(far) - heldWithin(near),
    fill: (place, orbit, time) => {
      const { heats, front, made, share, stretch } = litAt(time);
      place.heat = heatOf(heats, orbit);
      place.height = heightOf(place.heat, orbit, star);
      place.surface = disk.surfaceAt(orbit, time);
      place.surfaceFall = 1 + orbit / stretch;
      place.heatFall = heatFallOf(heats, orbit);
      place.opacity = opacityOf(place.heat, metals);
      const local = dustOf(place.heat);
      place.solids = solidsAt(orbit);
      place.size = size;
      place.bulk = bandOf(heatOf(born, orbit)).icy ? icy : rocky;
      if (orbit >= front || made <= 0 || place.surface <= 0) {
        place.flux = 0;
        place.stokes = 0;
        return;
      }
      place.flux = (made * local) / share;
      const pebbles = Math.sqrt(
        (2 * place.flux * place.surface) /
          (Math.sqrt(3) * Math.PI * FRONT.pebbles * orbit * Math.sqrt((GRAVITY * star) / orbit)),
      );
      const headwind = 0.5 * place.height ** 2 * pressureFallOf(place.surfaceFall, place.heatFall);
      place.stokes = ((Math.sqrt(3) / 8) * (FRONT.pebbles / headwind) * pebbles) / place.surface;
    },
  };
}
