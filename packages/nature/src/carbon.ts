import type { Reach } from "./glacials.ts";
import { SIZES } from "./grid.ts";
import { ERUPTED, type Flows } from "./heat.ts";
import { EARTH_CHARGE, saturationFor } from "./limestone.ts";
import { TRAPPED } from "./nitrogen.ts";
import {
  ADSORBED_POWER,
  type Brine,
  EARTH_AIR,
  EARTH_FACE,
  EARTH_MELT,
  EARTH_SEA,
  YEAR,
} from "./physics.ts";
import { type Pool, pooledWith } from "./pool.ts";
import * as Real from "./real.ts";
import type { Solver } from "./solve.ts";

export interface Hoard {
  time: number;
  gathered: number;
  mantle: number;
  crust: number;
  store: number;
  surface: number;
  under: number;
  stands?: number;
  salt?: Salt;
  fled: number;
  organic: number;
  methane: number;
  flows: Flows;
}

export interface Salt {
  met: number;
  spare: number;
  closed: boolean;
}

export interface Moment {
  time: number;
  gathered: number;
  freed: number;
  flows: Flows;
  redox: number;
  closed: boolean;
  bathed?: boolean;
  baked: boolean;
  face: number;
}

export interface Carried {
  mantle: number;
  crust: number;
  store: number;
  given: number;
  sudden: number;
  molten: number;
  arced: number;
  span: number;
  kept: number;
  back: number;
  down: number;
  piled: number;
  stocked: number;
}

export interface Wash {
  land: number[];
  runoff: number[];
  bare: number[];
  heat: number;
  gain: number;
}

export interface Sinks {
  land: number;
  wash: Wash;
  sea: number;
  supply: number;
  lidded: boolean;
}

export interface Hoarding {
  hoard: Hoard;
  brought: number;
  asked: number;
  booked: (part: number) => Hoard;
  reach: Reach;
  miss: number;
  dioxide: number;
  over: number;
  soaked: number;
  charge: number;
  unlimed: number | null;
  brine: Brine;
  giving: number;
  fallen: number;
  fled: number[];
  weathered: Weathered;
  outrun: boolean;
  unmet: Solver[];
}

export interface Weathered {
  land: number;
  sea: number;
}

export interface Laid {
  mantle: number;
  crust: number;
  store: number;
  back: number;
}

export interface Partition {
  pool?: Pool;
  bound: number;
  melt?: number;
}

export const CARBON_WEIGHT = 0.012011;
export const DIOXIDE_WEIGHT = 0.04401;
export const CARBON_PER_WATER = 0.073;
export const CARBON_SPREAD = 0.4;
export const CARBON_KEPT = 1e-4;
export const CLOSED_FLOOR = 1e9;
export const EARTH_DIOXIDE = 4.2e-4 * EARTH_AIR;
export const EARTH_HEAT = 287.9;
export const EARTH_LAND = 1 - 0.7134;
export const EARTH_THAWED = 1 - 0.1028;
export const EARTH_OCEAN = 1.4e21;
const ARC_SHARE = 0.27;
const ADSORBED = 2.38e6;
const ADSORBED_HEAT = 35;
const ADSORBED_ROUNDS = 80;
const ADSORBED_EXACT = 1e-12;
const BAR = 1e5;
export const LAND_WEATHERING = 6.15e12 / YEAR;
const STORE_GIVING = 6.65e12 / YEAR;
const STORE_EARTH = 5.0e21;
export const CARBONATE_WEATHERING = 8e12 / YEAR;
const STORE_PACE = STORE_GIVING / (STORE_EARTH * EARTH_MELT);
const SHELF_SHARE = 0.59;
const ORGANIC_EARTH = 1.25e21;
export const OXIDATIVE = 3.75e12 / YEAR;
const OXIDATIVE_POWER = 0.5;
const OXYGEN_NOW = 0.2095;
const HEATING = 1.25e12 / YEAR;
const HEATED_PACE = HEATING / (ORGANIC_EARTH * EARTH_MELT);
const MELT_DIOXIDE = 4.57e-12;
const STEAM_WEIGHT = 0.018015;
const CARBONATED = [85e-6, 0.55];
const METHANATED = [Real.pow(10, 2.83 - 6), 0.96, -0.25];
const GRAPHITE_UNDER = 1.7;
const OXIDE_WEIGHT = 0.061;
const WETTEST = 0.024;
const SEA_WEATHERING = 0.45e12 / YEAR;
const CARBON_POWER = 0.33;
const WEATHERED_FOLDING = 34;
const WASHED_FOLDING = 36.8;
const FOLDING = 1 / (1 / WEATHERED_FOLDING - 1 / WASHED_FOLDING);
const WASH_LIMIT = (Real.pow(Math.E, 2) * 0.03 * 1000) / YEAR;
export const EARTH_WASH = 8.85e-7;
const EARTH_GAIN = 0.027;
const EARTH_WASHED = EARTH_WASH / (EARTH_LAND * EARTH_THAWED);
const EARTH_RUNOFF = (WASH_LIMIT * EARTH_WASHED) / (WASH_LIMIT - EARTH_WASHED);
const EARTH_DRAINED = EARTH_LAND * EARTH_THAWED * EARTH_RUNOFF;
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
const EXTRUDED = 1 / 5;
const CRUST_SODIUM = 0.028 / 0.03099;
const SODIUM_GIVEN = 0.155;
const EARTH_PORE = DEEP_EARTH + PORE_WARMER;
const BALANCE_STEPS = 40;
const BALANCE_EXACT = 1e-3;
const BALANCE_DEPTH = Real.log(1e-12);
const BALANCE_SLOPE = 0.6;
const BALANCE_STRIDE = Math.LN2;
const PACE_STILL = 1e-6;
const WALK_PARTS = 16;
const WALK_STILL = 1e-4;
const WALK_LEAST = 1e-9;
const WALK_DEEPEST = 30;
const WALK_ROUNDS = 40;
const WALK_EVEN = 1e-6;
const WALK_NONE = 1e-270;
export const FALL_FAR = 10;

export function facesOf(face: number): number {
  return face / EARTH_FACE;
}

export function shiftedFlows(flows: Flows, from: Flows): Flows {
  return {
    swept: flows.swept - from.swept,
    renewed: flows.renewed - from.renewed,
    buried: flows.buried - from.buried,
    sunk: flows.sunk - from.sunk,
    melted: flows.melted - from.melted,
    drawn: flows.drawn - from.drawn,
    vented: flows.vented - from.vented,
    crust: flows.crust,
    metamorphosed: flows.metamorphosed - from.metamorphosed,
    serpentinized: flows.serpentinized - from.serpentinized,
  };
}

export function meltCarbon(redox: number, water: number): number {
  if (redox > GRAPHITE_UNDER) {
    return Number.POSITIVE_INFINITY;
  }
  const wet = Math.min(WETTEST, water);
  const steam = wet / STEAM_WEIGHT;
  const share = steam / (steam + (1 - wet) / OXIDE_WEIGHT);
  const [carbonate, rising] = CARBONATED;
  const [methane, moist, falling] = METHANATED;
  return Math.max(
    carbonate * Real.pow(10, rising * redox),
    methane * Real.pow(share, moist) * Real.pow(10, falling * redox),
  );
}

export function sweptCarbon(
  mantle: number,
  { swept, melted, drawn }: Pick<Flows, "swept" | "melted" | "drawn">,
  redox: number,
): number {
  const rising = -mantle * Real.expm1(-Math.max(0, swept));
  if (!(melted > 0)) {
    return rising;
  }
  const water = Math.max(0, drawn) / melted;
  return Math.min(rising, (meltCarbon(redox, water) * melted) / CARBON_WEIGHT);
}

export function carriedOf(hoard: Hoard, moment: Moment): Carried {
  const span = Math.max(0, moment.time - hoard.time);
  const gathered = hoard.mantle + Math.max(0, moment.gathered - hoard.gathered);
  const freed = gathered * moment.freed;
  const mantle = gathered - freed;
  if (moment.closed) {
    const melt = shiftedFlows(moment.flows, hoard.flows);
    const altered = moment.bathed === true ? EXTRUDED * sweptCarbon(mantle, melt, moment.redox) : 0;
    return {
      mantle: mantle - altered,
      crust: hoard.crust,
      store: hoard.store,
      given: freed + altered,
      sudden: freed,
      molten: freed + altered,
      arced: 0,
      span,
      kept: 1,
      back: 0,
      down: 0,
      piled: 1,
      stocked: 0.5,
    };
  }
  const step = shiftedFlows(moment.flows, hoard.flows);
  const piling = (STORE_PACE * Math.max(0, step.melted)) / facesOf(moment.face);
  const stored = hoard.store * Real.exp(-piling);
  const unstored = moment.baked ? stored : 0;
  const vented = sweptCarbon(mantle, step, moment.redox);
  const [renewed, buried, sunk] = [step.renewed, step.buried, step.sunk].map((share) =>
    Math.max(0, share),
  );
  const lost = renewed + buried + sunk;
  const rising = lost > 0 ? (ARC_SHARE * renewed + buried) / lost : 0;
  const gone = -Real.expm1(-lost);
  const kept = lost > 0 ? gone / lost : 1;
  const left = hoard.crust * (1 - gone);
  const baked = moment.baked ? left : 0;
  const molten = freed + vented;
  const arced = rising * gone * hoard.crust;
  return {
    mantle: mantle - vented + (1 - rising) * gone * hoard.crust,
    crust: left - baked,
    store: stored - unstored,
    given: molten + arced + baked + hoard.store - stored + unstored,
    molten,
    arced,
    sudden: freed + baked + unstored,
    span,
    kept,
    back: rising * (1 - kept),
    down: (1 - rising) * (1 - kept),
    piled: piling > 0 ? -Real.expm1(-piling) / piling : 1,
    stocked: piling > 0 ? (piling + Real.expm1(-piling)) / (piling * piling) : 0.5,
  };
}

export function soakedIn(carried: Carried, surface: number, holds: number): Carried {
  const { mantle, given, sudden, molten } = carried;
  const soaked = Math.min(sudden, ((surface + sudden) * holds) / (1 + holds));
  return {
    ...carried,
    mantle: mantle + soaked,
    given: given - soaked,
    sudden: sudden - soaked,
    molten: molten - soaked,
  };
}

export function organicPaceOf(share: number, land: number): number {
  const exposed = Math.max(0, land) / EARTH_LAND;
  const oxygen = Math.max(0, share) / OXYGEN_NOW;
  return (OXIDATIVE * exposed * Real.pow(oxygen, OXIDATIVE_POWER)) / ORGANIC_EARTH;
}

export function organicHeated(organic: number, melted: number, face: number): number {
  return organic * -Real.expm1((-HEATED_PACE * Math.max(0, melted)) / facesOf(face));
}

export function organicBack(organic: number, span: number, pace: number): number {
  return organic * -Real.expm1(-pace * Math.max(0, span));
}

export function organicStaying(span: number, pace: number): number {
  const paced = pace * Math.max(0, span);
  return paced > 0 ? -Real.expm1(-paced) / paced : 1;
}

export function freedOf(mantle: number, face: number, pull: number, melt = 0): number {
  return 1 / (1 + meltHolds(melt, mantle, face, pull));
}

export function meltHolds(melt: number, mantle: number, face: number, pull: number): number {
  return (pull * Math.max(melt, TRAPPED * mantle) * MELT_DIOXIDE) / face;
}

export function lastingOf(weathered: Weathered, carried: Carried, lidded: boolean): number {
  const plated = 1 - carried.back;
  return lidded
    ? (weathered.land + weathered.sea) * plated
    : weathered.land * (SHELF_SHARE * carried.piled + (1 - SHELF_SHARE) * plated) +
        weathered.sea * plated;
}

export function returningOf(laying: Weathered, carried: Carried, lidded: boolean): number {
  const shelved = lidded ? 0 : SHELF_SHARE * laying.land;
  const plated = laying.land + laying.sea - shelved;
  return carried.back * plated + (1 - carried.piled) * shelved;
}

export function storedOf(
  store: number,
  laying: Weathered,
  carried: Carried,
  lidded: boolean,
): number {
  const shelved = lidded ? 0 : SHELF_SHARE * laying.land;
  return store * carried.piled + shelved * carried.span * carried.stocked;
}

export function laidOf(
  removed: number,
  weathered: Weathered,
  carried: Carried,
  lidded: boolean,
): Laid {
  const lasting = lastingOf(weathered, carried, lidded);
  if (!(removed > 0) || !(lasting > 0)) {
    return { mantle: 0, crust: 0, store: 0, back: 0 };
  }
  const land = (removed * weathered.land) / lasting;
  const sea = (removed * weathered.sea) / lasting;
  const piled = lidded ? 0 : SHELF_SHARE * land;
  const plated = land + sea - piled;
  return {
    mantle: carried.down * plated,
    crust: carried.kept * plated,
    store: carried.piled * piled,
    back: returningOf({ land, sea }, carried, lidded),
  };
}

export function washedOf(wash: Wash, heat: number): number {
  const scale = Real.exp(wash.gain * (heat - wash.heat));
  let sum = 0;
  for (let band = 0; band < wash.runoff.length; band++) {
    const runoff = scale * wash.runoff[band];
    sum +=
      (wash.land[band] * SIZES[band] * wash.bare[band] * runoff * WASH_LIMIT) /
      (runoff + WASH_LIMIT);
  }
  return wash.runoff.length > 0 ? sum / wash.runoff.length : 0;
}

export function drainedOf(wash: Wash): number {
  let sum = 0;
  for (let band = 0; band < wash.runoff.length; band++) {
    sum += wash.land[band] * SIZES[band] * wash.bare[band] * wash.runoff[band];
  }
  return wash.runoff.length > 0 ? sum / wash.runoff.length : 0;
}

export function carbonateWeatheredOf(store: number, wash: Wash): number {
  return (
    (CARBONATE_WEATHERING * Math.max(0, store) * drainedOf(wash)) / (STORE_EARTH * EARTH_DRAINED)
  );
}

export function halfwayWash(used: Wash, found: Wash): Wash {
  if (
    used.runoff.length !== found.runoff.length ||
    used.bare.length !== found.bare.length ||
    used.land.length !== found.land.length
  ) {
    return found;
  }
  const { heat, gain } = found.runoff.some((each) => each > 0) ? found : used;
  const grownTo = (wash: Wash) => Real.exp(wash.gain * (heat - wash.heat));
  const [before, after] = [grownTo(used), grownTo(found)];
  return {
    land: found.land.map((land, band) => (land + used.land[band]) / 2),
    runoff: found.runoff.map((runoff, band) => (after * runoff + before * used.runoff[band]) / 2),
    bare: found.bare.map((bare, band) => (bare + used.bare[band]) / 2),
    heat,
    gain,
  };
}

export function earthlyWash(land: number, thawed: number, count: number): Wash {
  return {
    land: new Array<number>(count).fill(land),
    runoff: new Array<number>(count).fill(EARTH_RUNOFF),
    bare: new Array<number>(count).fill(thawed),
    heat: EARTH_HEAT,
    gain: EARTH_GAIN,
  };
}

export function sinksOf(
  wash: Wash,
  sea: number,
  melt: number,
  face: number,
  lidded: boolean,
): Sinks {
  const faces = facesOf(face);
  const spread = faces * Real.pow(melt / (EARTH_MELT * faces), SPREAD_POWER);
  const land =
    wash.land.length > 0
      ? wash.land.reduce((sum, share, band) => sum + share * SIZES[band], 0) / wash.land.length
      : 0;
  return {
    land: (LAND_WEATHERING * faces) / EARTH_WASH,
    wash,
    sea: (SEA_WEATHERING * spread * sea) / EARTH_SEA,
    supply: lidded ? ERUPTED * BASALT_DEMAND * melt : land * face * EROSION * REGOLITH * CATIONS,
    lidded,
  };
}

export function saturationOf(
  { land, sea }: Weathered,
  carbonate: number,
  dry: number,
  face: number,
): number {
  const shelf = (LAND_WEATHERING + CARBONATE_WEATHERING) / EARTH_LAND;
  const floor = SEA_WEATHERING / EARTH_SEA;
  const taking = facesOf(face) * (shelf * dry + floor * (1 - dry));
  return saturationFor((land + sea + carbonate) / taking);
}

export function alteredOf(altered: number, melt: number, before: number): number {
  return before > 0 ? altered * Real.pow(Math.max(0, melt) / before, SPREAD_POWER) : altered;
}

export function halfwayWeathered(from: Weathered, to: Weathered): Weathered {
  return { land: (from.land + to.land) / 2, sea: (from.sea + to.sea) / 2 };
}

export function weatheredOf(sinks: Sinks, dioxide: number, heat: number): Weathered {
  const pressed = Math.max(0, dioxide) / EARTH_DIOXIDE;
  const land =
    sinks.land *
    washedOf(sinks.wash, heat) *
    Real.pow(pressed, CARBON_POWER) *
    Real.exp((heat - EARTH_HEAT) / FOLDING);
  const pore = Math.max(DEEP_LEAST, DEEP_EARTH + DEEP_SLOPE * (heat - EARTH_HEAT)) + PORE_WARMER;
  const sea =
    sinks.sea *
    Real.pow(pressed, SEA_CARBON_POWER) *
    Real.exp((BASALT_ENERGY / GAS_CONSTANT) * (1 / EARTH_PORE - 1 / pore));
  const capped = (flux: number) =>
    sinks.supply > 0 ? -sinks.supply * Real.expm1(-flux / sinks.supply) : 0;
  if (!sinks.lidded) {
    return { land: capped(land), sea };
  }
  const both = land + sea;
  const whole = capped(both);
  return both > 0
    ? { land: (whole * land) / both, sea: (whole * sea) / both }
    : { land: 0, sea: 0 };
}

export const NO_SALT: Salt = { met: 0, spare: 0, closed: false };

export function saltedOf(
  { met, spare, closed }: Salt,
  now: { closed: boolean; water: number; melted: number },
): { spare: number; charge: number } {
  if (!now.closed) {
    return { spare: 0, charge: EARTH_CHARGE };
  }
  const given = SODIUM_GIVEN * CRUST_SODIUM * EXTRUDED * Math.max(0, now.melted);
  const offered = (closed ? spare : met) + given;
  return { spare: offered, charge: offered / now.water };
}

export function adsorbingOf(heat: number, pull: number, dry: number): number {
  return (
    (pull * ADSORBED * Math.max(0, dry) * Real.exp(-heat / ADSORBED_HEAT)) /
    Real.pow(BAR, ADSORBED_POWER)
  );
}

export function stuckOf(aloft: number, { bound }: Partition): number {
  return bound > 0 && aloft > 0 ? bound * Real.pow(aloft, ADSORBED_POWER) : 0;
}

export function aloftOf(surface: number, partition: Partition): number {
  const { bound, pool, melt = 0 } = partition;
  if (!(surface > 0)) {
    return 0;
  }
  if (pool === undefined) {
    return unstuckOf(surface, 1 / (1 + melt), partition);
  }
  const { aloft, under } = pool.least;
  return surface <= aloft + under + stuckOf(aloft, partition)
    ? unstuckOf(surface, aloft / (aloft + under), partition)
    : pooledWith(surface, pool, 1, { bound, power: ADSORBED_POWER }).aloft;
}

function unstuckOf(surface: number, most: number, partition: Partition): number {
  const { bound } = partition;
  const wet = most * surface;
  if (!(bound > 0)) {
    return wet;
  }
  let low = 0;
  let high = Math.min(wet, Real.pow(surface / bound, 1 / ADSORBED_POWER));
  let aloft = high;
  for (let round = 0; round < ADSORBED_ROUNDS; round++) {
    const sticking = stuckOf(aloft, partition);
    const miss = aloft / most + sticking - surface;
    if (Math.abs(miss) <= ADSORBED_EXACT * surface) {
      break;
    }
    if (miss > 0) {
      high = aloft;
    } else {
      low = aloft;
    }
    const next = aloft - miss / (1 / most + (ADSORBED_POWER * sticking) / aloft);
    aloft = next > low && next < high ? next : low > 0 ? Math.sqrt(low * high) : high / 2;
  }
  return aloft;
}

export interface Walk {
  mean: number;
  reached: number[];
  held: number[];
  speed: number[];
}

export interface Course {
  stood: number;
  end: number;
  pace: number;
  walk?: Walk | null;
}

export interface Draw {
  stood: number;
  first: number;
  end: number;
  last: number;
  span: number;
}

function slownessOf(one: number, other: number): number {
  return Math.abs(one / other - 1) < WALK_EVEN ? 1 / other : Real.log(one / other) / (one - other);
}

export function drawnThrough({ stood, first, end, last, span }: Draw): Walk | null {
  const most = Math.max(first, last);
  const way = Math.abs(stood - end);
  const still = Math.max(WALK_NONE, WALK_STILL * end);
  if (!(most > 0) || !(span > 0) || !(stood > 0) || !(end > 0) || !(way > still)) {
    return null;
  }
  const from = Math.max(WALK_NONE, stood);
  const [begun, met] = [first, last].map((rate) => Math.max(rate, WALK_LEAST * most));
  const nodes = Array.from({ length: WALK_PARTS + 1 }, (_, at) => at / WALK_PARTS);
  const held = nodes.map((at) => from * Real.pow(end / from, at));
  const falls = stood > end;
  const edge = falls ? Math.min(begun, met) : Math.max(begun, met);
  const beyond = nodes.map((at) => Math.abs(begun * Real.pow(met / begun, at) - edge));
  const timesWith = (spare: number) => {
    let passed = 0;
    return nodes.map((_, at) => {
      if (at > 0) {
        const slow = slownessOf(beyond[at] + spare, beyond[at - 1] + spare);
        passed += Math.abs(held[at] - held[at - 1]) * slow;
      }
      return passed;
    });
  };
  const even = way / span;
  let high = Real.log(even);
  let low = high - WALK_DEEPEST;
  for (let round = 0; round < WALK_ROUNDS; round++) {
    const middle = (low + high) / 2;
    if (timesWith(Real.exp(middle))[WALK_PARTS] > span) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const spare = Real.exp(high);
  return {
    mean: Math.max(0, edge + (falls ? even - spare : spare - even)),
    reached: timesWith(spare).map((time) => time / span),
    held,
    speed: beyond.map((rate) => rate + spare),
  };
}

export function drawnBetween(begun: Weathered, met: Weathered, mean: number): Weathered {
  const both = [begun, met].filter(({ land, sea }) => land + sea > 0);
  const meanOf = (sink: keyof Weathered) =>
    both.reduce((sum, drawn) => sum + (mean * drawn[sink]) / (drawn.land + drawn.sea), 0) /
    Math.max(1, both.length);
  return { land: meanOf("land"), sea: meanOf("sea") };
}

export function fallenIn(walk: Walk | null): number {
  const at = walk?.held.findIndex((amount) => FALL_FAR * amount <= walk.held[0]) ?? -1;
  return walk === null || at < 0 ? 1 : walk.reached[at];
}

export interface Falling {
  from: number;
  soon: number;
  stood: number;
}

export function fallingBy(before: Falling | null, now: Falling): Falling {
  const still =
    before !== null && before.soon === now.from && now.stood > before.stood / Math.sqrt(FALL_FAR);
  return still ? { ...now, soon: Math.max(now.soon, 3 * now.from - 2 * before.from) } : now;
}

function heldOn({ reached, held, speed }: Walk, passed: number): number {
  const at = reached.findIndex((time) => time >= passed);
  if (at <= 0) {
    return held[at < 0 ? WALK_PARTS : 0];
  }
  const even = (passed - reached[at - 1]) / (reached[at] - reached[at - 1]);
  const slowing = Real.log(speed[at] / speed[at - 1]);
  const part =
    Math.abs(slowing) < WALK_EVEN ? even : Real.expm1(even * slowing) / Real.expm1(slowing);
  return held[at - 1] + part * (held[at] - held[at - 1]);
}

export function surfaceWithin({ stood, end, pace, walk = null }: Course, passed: number): number {
  if (walk !== null) {
    return heldOn(walk, passed) + (end - walk.held[WALK_PARTS]) * passed;
  }
  const paced = Math.min(pace, Number.MAX_VALUE);
  const gone = pace < PACE_STILL ? passed : Real.expm1(-paced * passed) / Real.expm1(-paced);
  return end + (stood - end) * (1 - gone);
}

export function balancedOf(
  before: number,
  given: number,
  span: number,
  weathering: (surface: number) => number,
  atEnd: (() => number) | null = null,
  stood = before,
): number {
  const top = before + given;
  if (!(top > 0) || !(span > 0)) {
    return Math.max(0, top);
  }
  const ceiling = Real.log(top);
  const floor = ceiling + BALANCE_DEPTH;
  const surfaceOf = (at: number) => (at === ceiling ? top : Real.exp(at));
  let met = false;
  let taken = 0;
  const missOf = (at: number) => {
    const surface = surfaceOf(at);
    taken = weathering(surface) * span;
    const over = surface + taken - top;
    if (atEnd === null) {
      met = over === 0 || Math.abs(over) <= BALANCE_EXACT * (given + taken);
      return Real.log(surface + taken) - ceiling;
    }
    const flow = surface + atEnd() * span;
    met = Math.abs(over) <= BALANCE_EXACT * Math.min(given + taken, flow);
    return Math.sign(over) * Real.log1p(Math.abs(over) / Math.min(top, flow));
  };
  const answerOf = (at: number) => (taken > 0 ? surfaceOf(at) : top);
  let near = stood > 0 && stood < top ? Real.log(stood) : ceiling;
  let nearMiss = missOf(near);
  if (met) {
    return answerOf(near);
  }
  let far = near;
  let farMiss = nearMiss;
  for (let step = 0; Math.sign(farMiss) === Math.sign(nearMiss); step++) {
    near = far;
    nearMiss = farMiss;
    const wanted = (nearMiss / BALANCE_SLOPE) * Real.pow(2, step);
    const stride = Math.max(-BALANCE_STRIDE, Math.min(BALANCE_STRIDE, wanted));
    far = Math.max(floor, Math.min(ceiling, near - stride));
    if (far === near) {
      return answerOf(far);
    }
    farMiss = missOf(far);
    if (met) {
      return answerOf(far);
    }
  }
  let low = Math.min(near, far);
  let high = Math.max(near, far);
  let lowMiss = low === near ? nearMiss : farMiss;
  let highMiss = high === near ? nearMiss : farMiss;
  let side = 0;
  for (let step = 0; step < BALANCE_STEPS; step++) {
    const guess = (low * highMiss - high * lowMiss) / (highMiss - lowMiss);
    if (!(guess > low && guess < high)) {
      break;
    }
    const miss = missOf(guess);
    if (met) {
      return answerOf(guess);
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
  missOf(high);
  return answerOf(high);
}
