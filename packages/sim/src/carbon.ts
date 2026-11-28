import { ERUPTED, type Flows } from "./heat.ts";
import { EARTH_AIR, YEAR } from "./physics.ts";

export interface Hoard {
  time: number;
  gathered: number;
  mantle: number;
  crust: number;
  surface: number;
  flows: Flows;
}

export interface Moment {
  time: number;
  gathered: number;
  flows: Flows;
  closed: boolean;
  baked: boolean;
}

export interface Carried {
  mantle: number;
  crust: number;
  given: number;
  span: number;
  kept: number;
  back: number;
  down: number;
}

export interface Sinks {
  land: number;
  sea: number;
  supply: number;
  lidded: boolean;
}

export interface Hoarding {
  hoard: Hoard;
  dioxide: number;
  giving: number;
  fled: number;
}

export interface Partition {
  most: number;
  held: number;
}

export const CARBON_WEIGHT = 0.012011;
export const DIOXIDE_WEIGHT = 0.04401;
export const CARBON_PER_WATER = 0.144;
export const CARBON_SPREAD = 0.4;
export const CARBON_KEPT = 1e-4;
export const CLOSED_FLOOR = 1e9;
export const EARTH_DIOXIDE = 4.2e-4 * EARTH_AIR;
export const EARTH_HEAT = 287.9;
export const EARTH_LAND = 1 - 0.7134;
export const EARTH_THAWED = 1 - 0.1028;
export const EARTH_SEA = 0.7134;
export const EARTH_MELT = 8.9e13 / YEAR;
export const EARTH_OCEAN = 1.4e21;
const ARC_SHARE = 0.27;
const LAND_WEATHERING = 6.15e12 / YEAR;
const SEA_WEATHERING = 0.45e12 / YEAR;
const CARBON_POWER = 0.33;
const FOLDING = 34;
const BASALT_ENERGY = 75e3;
const GAS_CONSTANT = 8.314;
const SPREAD_POWER = 0.47;
const SEA_CARBON_POWER = 0.27 / 1.34;
const DEEP_SLOPE = 1.02;
const DEEP_EARTH = 274;
const DEEP_LEAST = 270;
const PORE_WARMER = 9;
const EROSION = 0.01 / YEAR;
const REGOLITH = 2500;
const CATIONS = 0.08 / 0.032;
const BASALT_DEMAND = 5.8;
const AIR_MOST = 0.78;
const OCEAN_HELD = 1e20;
const ICE_HELD = 5.3;
const EARTH_PORE = DEEP_EARTH + PORE_WARMER;
const BALANCE_STEPS = 40;
const BALANCE_EXACT = 1e-3;
const BALANCE_DEEPEST = 1e-12;
const BALANCE_SLOPE = 0.6;

export function shiftedFlows(flows: Flows, from: Flows): Flows {
  return {
    swept: flows.swept - from.swept,
    renewed: flows.renewed - from.renewed,
    buried: flows.buried - from.buried,
    sunk: flows.sunk - from.sunk,
    melted: flows.melted - from.melted,
  };
}

export function carriedOf(hoard: Hoard, moment: Moment): Carried {
  const span = Math.max(0, moment.time - hoard.time);
  const mantle = hoard.mantle + Math.max(0, moment.gathered - hoard.gathered);
  if (moment.closed) {
    return { mantle, crust: hoard.crust, given: 0, span, kept: 1, back: 0, down: 0 };
  }
  const step = shiftedFlows(moment.flows, hoard.flows);
  const vented = -mantle * Math.expm1(-Math.max(0, step.swept));
  const [renewed, buried, sunk] = [step.renewed, step.buried, step.sunk].map((share) =>
    Math.max(0, share),
  );
  const lost = renewed + buried + sunk;
  const rising = lost > 0 ? (ARC_SHARE * renewed + buried) / lost : 0;
  const gone = -Math.expm1(-lost);
  const kept = lost > 0 ? gone / lost : 1;
  const left = hoard.crust * (1 - gone);
  const baked = moment.baked ? left : 0;
  return {
    mantle: mantle - vented + (1 - rising) * gone * hoard.crust,
    crust: left - baked,
    given: vented + rising * gone * hoard.crust + baked,
    span,
    kept,
    back: rising * (1 - kept),
    down: (1 - rising) * (1 - kept),
  };
}

export function sinksOf(
  land: number,
  thawed: number,
  sea: number,
  melt: number,
  face: number,
  lidded: boolean,
): Sinks {
  const spread = (melt / EARTH_MELT) ** SPREAD_POWER;
  return {
    land: (LAND_WEATHERING * land * thawed) / (EARTH_LAND * EARTH_THAWED),
    sea: (SEA_WEATHERING * spread * sea) / EARTH_SEA,
    supply: lidded ? ERUPTED * BASALT_DEMAND * melt : land * face * EROSION * REGOLITH * CATIONS,
    lidded,
  };
}

export function weatheredOf(sinks: Sinks, dioxide: number, heat: number): number {
  const pressed = Math.max(0, dioxide) / EARTH_DIOXIDE;
  const land = sinks.land * pressed ** CARBON_POWER * Math.exp((heat - EARTH_HEAT) / FOLDING);
  const pore = Math.max(DEEP_LEAST, DEEP_EARTH + DEEP_SLOPE * (heat - EARTH_HEAT)) + PORE_WARMER;
  const sea =
    sinks.sea *
    pressed ** SEA_CARBON_POWER *
    Math.exp((BASALT_ENERGY / GAS_CONSTANT) * (1 / EARTH_PORE - 1 / pore));
  const capped = (flux: number) =>
    sinks.supply > 0 ? -sinks.supply * Math.expm1(-flux / sinks.supply) : 0;
  return sinks.lidded ? capped(land + sea) : capped(land) + sea;
}

export function partitionOf(liquid: number, frozen: boolean): Partition {
  if (!(liquid > 0)) {
    return { most: 1, held: 0 };
  }
  const oceans = liquid / EARTH_OCEAN;
  return {
    most: 1 / (1 + (1 / AIR_MOST - 1) * oceans),
    held: OCEAN_HELD * oceans * (frozen ? ICE_HELD : 1),
  };
}

export function aloftOf(surface: number, partition: Partition): number {
  return partition.held > 0
    ? (partition.most * surface * surface) / (surface + partition.held)
    : surface;
}

export function balancedOf(
  before: number,
  given: number,
  span: number,
  weathering: (surface: number) => number,
): number {
  const top = before + given;
  if (!(top > 0) || !(span > 0)) {
    return Math.max(0, top);
  }
  const ceiling = Math.log(top);
  const floor = Math.log(BALANCE_DEEPEST * top);
  const missOf = (at: number) => {
    const surface = Math.exp(at);
    return Math.log(surface + weathering(surface) * span) - ceiling;
  };
  let near = before > 0 && before < top ? Math.log(before) : ceiling;
  let nearMiss = missOf(near);
  if (Math.abs(nearMiss) <= BALANCE_EXACT) {
    return Math.exp(near);
  }
  let far = near;
  let farMiss = nearMiss;
  for (let step = 0; step < BALANCE_STEPS && Math.sign(farMiss) === Math.sign(nearMiss); step++) {
    near = far;
    nearMiss = farMiss;
    far = Math.max(floor, Math.min(ceiling, near - (nearMiss / BALANCE_SLOPE) * 2 ** step));
    if (far === near) {
      return Math.exp(far);
    }
    farMiss = missOf(far);
    if (Math.abs(farMiss) <= BALANCE_EXACT) {
      return far === ceiling ? top : Math.exp(far);
    }
  }
  if (Math.sign(farMiss) === Math.sign(nearMiss)) {
    return Math.exp(far);
  }
  let low = Math.min(near, far);
  let high = Math.max(near, far);
  let lowMiss = low === near ? nearMiss : farMiss;
  let highMiss = high === near ? nearMiss : farMiss;
  let side = 0;
  for (let step = 0; step < BALANCE_STEPS; step++) {
    const guess = (low * highMiss - high * lowMiss) / (highMiss - lowMiss);
    const miss = missOf(guess);
    if (Math.abs(miss) <= BALANCE_EXACT || high - low <= BALANCE_EXACT) {
      return Math.exp(guess);
    }
    if (miss < 0) {
      low = guess;
      lowMiss = miss;
      highMiss = side < 0 ? highMiss / 2 : highMiss;
      side = -1;
    } else {
      high = guess;
      highMiss = miss;
      lowMiss = side > 0 ? lowMiss / 2 : lowMiss;
      side = 1;
    }
  }
  return Math.exp((low + high) / 2);
}
