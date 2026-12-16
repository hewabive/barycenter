import { type Cloud, type Mixture, metalsOf, REACH } from "./cloud.ts";
import { lobeOf } from "./pairs.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  DAY,
  GAS_WEIGHT,
  GRAVITY,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import {
  farHoleOf,
  ionizingReachOf,
  ionizingWindOf,
  outsideWindOf,
  ownShareFor,
  ownShareOf,
  ownWindOf,
  xrayLostOf,
  xrayShareFor,
  xrayWindOf,
} from "./winds.ts";

export interface Hearth {
  mass: number;
  glow: (time: number) => number;
  xray: (time: number) => number;
  ionizing: (time: number) => number;
  far: (time: number, feed: number) => number;
}

export interface Heats {
  lit: number;
  fed: number;
  evaporating: number;
  inner: number;
}

export interface Mate {
  mass: number;
  orbit: number;
  stretch: number;
}

export interface GasDisk {
  mass: number;
  radius: number;
  inner: number;
  rim: number;
  spreading: number;
  end: number;
  massAt(time: number): number;
  feedAt(time: number): number;
  surfaceAt(orbit: number, time: number): number;
  surfaceFallAt(orbit: number, time: number): number;
  blownAt(orbit: number, time: number): number;
  heatsAt(time: number): Heats;
  heatAt(orbit: number, time: number): number;
  heightAt(orbit: number, time: number): number;
}

const MEGAYEAR = 1e6 * YEAR;
const HELD_TURN = { mean: 0.67617866, spread: 0.3056733, least: 0.77 };
export const TURN = Real.pow(10, HELD_TURN.mean) * DAY;
const BORN = { mean: -0.7, spread: 0.35, least: 4e-3, most: 0.16, power: 1.9 };
export const SPREAD_LIT = MEGAYEAR;
export const SELF_LIFE = 10 * MEGAYEAR;
const STALL = { peak: 1.5, flow: 2 * Real.exp(-1.5) };
const EDGE_SURFACE = 1e-3;
const SEARCH = { first: 1e3 * YEAR, steps: 80, rounds: 40 };
const EULER = 0.5772156649015329;
const INTEGRAL_TERMS = 40;
const LIT = { heat: 150, mass: -1 / 7, glow: 2 / 7, fall: 3 / 7 };
const HARTMANN = {
  viscosity: 1e-2,
  heat: 10,
  mass: 0.5 * SUN_MASS,
  glow: SUN_GLOW,
  orbit: 100 * ASTRONOMICAL_UNIT,
  radius: 10 * ASTRONOMICAL_UNIT,
};
export const VISCOSITY =
  (HARTMANN.viscosity * HARTMANN.heat) /
  (LIT.heat *
    Real.pow(HARTMANN.mass / SUN_MASS, LIT.mass) *
    Real.pow(HARTMANN.glow / SUN_GLOW, LIT.glow) *
    Real.pow(HARTMANN.orbit / ASTRONOMICAL_UNIT, -LIT.fall));
export const BORN_REACH = HARTMANN.radius / REACH[0];
const FED = {
  heat: 280,
  rate: (1e-8 * SUN_MASS) / YEAR,
  mass: 3 / 8,
  viscosity: 1e-2,
  opacity: 1 / 4,
  fall: 9 / 8,
};
const OPACITY = 1e-3;
const EVAPORATING = { opacity: 2e77, heat: -24, power: 2 / 61, fall: 15 / 61 };
const TRUNCATION = {
  shares: [0.1, 0.2, 0.3, 0.4, 0.5],
  reynolds: [4, 5, 6],
  calm: 0.88,
  calmPower: 0.01,
  heavier: {
    scale: [
      [-0.66, -0.72, -0.76, -0.77, -0.78],
      [-0.75, -0.78, -0.8, -0.81, -0.81],
      [-0.78, -0.8, -0.81, -0.82, -0.82],
    ],
    power: [
      [0.84, 0.88, 0.92, 0.95, 0.94],
      [0.68, 0.72, 0.75, 0.78, 0.78],
      [0.56, 0.6, 0.63, 0.66, 0.66],
    ],
  },
  lighter: {
    scale: [
      [-0.81, -0.81, -0.79, -0.8, -0.79],
      [-0.81, -0.82, -0.82, -0.82, -0.81],
      [-0.83, -0.83, -0.83, -0.83, -0.82],
    ],
    power: [
      [0.98, 0.99, 0.97, 0.98, 0.95],
      [0.8, 0.82, 0.81, 0.8, 0.78],
      [0.69, 0.7, 0.69, 0.68, 0.66],
    ],
  },
};

const ACKLAM = {
  low: [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269],
  lowTail: [-30.66479806614716, 2.506628277459239],
  high: [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972],
  highTail: [-13.28068155288572, 1],
  edge: [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734],
  edgeTail: [4.374664141464968, 2.938163982698783],
  edgeLow: [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416],
};

function series(factors: number[], value: number): number {
  return factors.reduce((sum, factor) => sum * value + factor, 0);
}

export function deviateOf(share: number): number {
  const part = 0.02425;
  if (share < part || share > 1 - part) {
    const tail = Math.sqrt(-2 * Real.log(Math.min(share, 1 - share)));
    const found =
      series([...ACKLAM.edge, ...ACKLAM.edgeTail], tail) / series([...ACKLAM.edgeLow, 1], tail);
    return share < part ? found : -found;
  }
  const middle = share - 0.5;
  const square = middle * middle;
  return (
    (series([...ACKLAM.low, ...ACKLAM.lowTail], square) * middle) /
    series([...ACKLAM.high, ...ACKLAM.highTail], square)
  );
}

export function cumulativeOf(deviate: number): number {
  const part = 1 / (1 + (0.3275911 * Math.abs(deviate)) / Math.SQRT2);
  const sum = series([1.061405429, -1.453152027, 1.421413741, -0.284496736, 0.254829592, 0], part);
  const error = 1 - sum * Real.exp(-Real.pow(deviate, 2) / 2);
  return deviate < 0 ? (1 - error) / 2 : (1 + error) / 2;
}

function boundedOf(luck: number, least: number, most: number): number {
  const [low, high] = [cumulativeOf(least), cumulativeOf(most)];
  return deviateOf(low + luck * (high - low));
}

export function bornOf(mass: number, luck: number): number {
  const { spread, least, most, power } = BORN;
  const mean = BORN.mean + (power - 1) * Real.log10(mass / SUN_MASS);
  const deviate = boundedOf(
    luck,
    (Real.log10(least) - mean) / spread,
    (Real.log10(most) - mean) / spread,
  );
  return mass * Real.pow(10, mean + spread * deviate);
}

export function heldTurnOf(luck: number): number {
  const { mean, spread, least } = HELD_TURN;
  const deviate = boundedOf(luck, (Real.log10(least) - mean) / spread, Number.POSITIVE_INFINITY);
  return DAY * Real.pow(10, mean + spread * deviate);
}

export function opacityOf(heat: number, metals: number): number {
  return OPACITY * heat * Real.pow(10, metals);
}

export function gasOpacityOf(heat: number, density: number, metals: number): number {
  return Math.min(
    opacityOf(heat, metals),
    EVAPORATING.opacity * density * Real.pow(heat, EVAPORATING.heat),
  );
}

export function heaterOf(
  mass: number,
  metals: number,
  viscosity = VISCOSITY,
  inner = 0,
): (glow: number, feed: number) => Heats {
  const suns = mass / SUN_MASS;
  const sound = BOLTZMANN / (GAS_WEIGHT * DALTON);
  const thin =
    3 *
    Math.PI *
    Math.sqrt(2 * Math.PI) *
    viscosity *
    Real.pow(sound, 1.5) *
    Real.pow(ASTRONOMICAL_UNIT, 3);
  const litBy = LIT.heat * Real.pow(suns, LIT.mass);
  const fedBy = Real.pow(suns, FED.mass);
  const stirred = Real.pow(viscosity / FED.viscosity, -0.25);
  const veiled = Real.pow(10, FED.opacity * metals);
  const opaque = opacityOf(1, metals);
  return (glow, feed) => {
    const dense = (Math.max(0, feed) * GRAVITY * mass) / thin;
    return {
      lit: litBy * Real.pow(glow / SUN_GLOW, LIT.glow),
      fed: FED.heat * Math.sqrt(Math.max(0, feed) / FED.rate) * fedBy * stirred * veiled,
      evaporating: (EVAPORATING.opacity * dense) / opaque,
      inner,
    };
  };
}

export function heatsOf(
  mass: number,
  glow: number,
  feed: number,
  metals: number,
  viscosity = VISCOSITY,
  inner = 0,
): Heats {
  return heaterOf(mass, metals, viscosity, inner)(glow, feed);
}

const litOf = (heats: Heats, au: number) => heats.lit * Real.pow(au, -LIT.fall);
const taperOf = (heats: Heats, orbit: number) => Math.max(0, 1 - Math.sqrt(heats.inner / orbit));
const grainsOf = (heats: Heats, au: number, taper: number) =>
  heats.fed * Real.pow(au, -FED.fall) * Math.sqrt(taper);
const evaporatingOf = (heats: Heats, au: number, taper: number, grains: number) =>
  Real.pow(Real.pow(grains, 4) * heats.evaporating * taper * Real.pow(au, -3), EVAPORATING.power);

export function heatOf(heats: Heats, orbit: number): number {
  const au = orbit / ASTRONOMICAL_UNIT;
  const taper = taperOf(heats, orbit);
  const grains = grainsOf(heats, au, taper);
  return Math.max(litOf(heats, au), Math.min(grains, evaporatingOf(heats, au, taper, grains)));
}

export interface Warmed {
  heat: number;
  heatFall: number;
}

export function heatWithFall(heats: Heats, orbit: number, place: Warmed): void {
  const au = orbit / ASTRONOMICAL_UNIT;
  const taper = taperOf(heats, orbit);
  const lit = litOf(heats, au);
  const grains = grainsOf(heats, au, taper);
  const evaporating = evaporatingOf(heats, au, taper, grains);
  const fed = Math.min(grains, evaporating);
  place.heat = Math.max(lit, fed);
  if (fed <= lit) {
    place.heatFall = LIT.fall;
    return;
  }
  const steep = (1 - taper) / (2 * taper);
  place.heatFall =
    grains <= evaporating ? FED.fall - steep / 2 : EVAPORATING.fall - 3 * EVAPORATING.power * steep;
}

export function heatFallOf(heats: Heats, orbit: number): number {
  const place = { heat: 0, heatFall: 0 };
  heatWithFall(heats, orbit, place);
  return place.heatFall;
}

export function corotationOf(mass: number, turn = TURN): number {
  return Real.cbrt((GRAVITY * mass * turn * turn) / (4 * Math.PI * Math.PI));
}

const risenOf = (share: number) => (share > 1 ? share : 0);

function beyondOf(near: number, share: number): number {
  const risen = risenOf(share);
  if (risen === 0) {
    return Real.exp(-near) - 2 * Math.sqrt(Math.PI * share) * cumulativeOf(-Math.sqrt(2 * near));
  }
  let fraction = near + 2 * INTEGRAL_TERMS + 0.5;
  for (let index = INTEGRAL_TERMS; index >= 1; index--) {
    fraction = near + 2 * index - 1.5 - (index * (index - 0.5)) / fraction;
  }
  return Real.exp(risen - near) * (1 - Math.sqrt(share * near) / fraction);
}

function surfacingOf(
  { mass, radius, spreading }: Pick<GasDisk, "mass" | "radius" | "spreading">,
  inner: number,
): GasDisk["surfaceAt"] {
  const spread = { time: Number.NaN, span: 1, power: 1, risen: 0, tapered: 1 };
  const spreadAt = (time: number) => {
    if (time !== spread.time) {
      spread.time = time;
      spread.span = 1 + Math.max(0, time) / spreading;
      spread.power = Real.pow(spread.span, 1.5);
      const share = inner / (radius * spread.span);
      spread.risen = risenOf(share);
      spread.tapered = beyondOf(share, share);
    }
    return spread;
  };
  return (orbit, time) => {
    const { span, power, risen, tapered } = spreadAt(time);
    const near = orbit / radius;
    return (
      ((mass * Real.exp(risen - near / span)) /
        (2 * Math.PI * Real.pow(radius, 2) * near * power)) *
      ((1 - Math.sqrt(inner / orbit)) / tapered)
    );
  };
}

export function bornWithinOf(disk: GasDisk, orbit: number): number {
  if (!(orbit > disk.inner)) {
    return 0;
  }
  if (!Number.isFinite(orbit)) {
    return disk.mass;
  }
  const share = disk.inner / disk.radius;
  return disk.mass * (1 - beyondOf(orbit / disk.radius, share) / beyondOf(share, share));
}

export function heightOf(heat: number, orbit: number, mass: number): number {
  return Math.sqrt((BOLTZMANN * heat * orbit) / (GAS_WEIGHT * DALTON * GRAVITY * mass));
}

interface Place {
  low: number;
  share: number;
}

function placeOf(nodes: number[], at: number): Place {
  const held = Math.min(Math.max(at, nodes[0]), nodes[nodes.length - 1]);
  const low = Math.min(
    nodes.length - 2,
    nodes.findLastIndex((node) => node <= held),
  );
  return { low, share: (held - nodes[low]) / (nodes[low + 1] - nodes[low]) };
}

function tabledOf(rows: number[][], reynolds: Place, share: Place): number {
  const along = (row: number[]) =>
    row[share.low] + share.share * (row[share.low + 1] - row[share.low]);
  const [low, high] = [along(rows[reynolds.low]), along(rows[reynolds.low + 1])];
  return low + reynolds.share * (high - low);
}

export function tidalOf(mass: number, mate: Mate, heats: Heats): number {
  const share = Math.min(mass, mate.mass) / (mass + mate.mass);
  const lobe = mate.orbit * lobeOf(mass / mate.mass);
  const calm = TRUNCATION.calm * Real.pow(share, TRUNCATION.calmPower);
  const still = lobe * calm;
  const height = heightOf(heatOf(heats, still), still, mass);
  const reynolds = placeOf(TRUNCATION.reynolds, -Real.log10(VISCOSITY * height * height));
  const shares = placeOf(TRUNCATION.shares, share);
  const side = mass >= mate.mass ? TRUNCATION.heavier : TRUNCATION.lighter;
  const scale = tabledOf(side.scale, reynolds, shares);
  const power = tabledOf(side.power, reynolds, shares);
  return lobe * (scale * Real.pow(mate.stretch, power) + calm);
}

export function exponentialIntegralOf(value: number): number {
  if (value <= 1) {
    let [term, sum] = [1, 0];
    for (let index = 1; index <= INTEGRAL_TERMS; index++) {
      term *= -value / index;
      sum += term / index;
    }
    return -EULER - Real.log(value) - sum;
  }
  let fraction = value + 2 * INTEGRAL_TERMS + 1;
  for (let index = INTEGRAL_TERMS; index >= 1; index--) {
    fraction = value + 2 * index - 1 - (index * index) / fraction;
  }
  return Real.exp(-value) / fraction;
}

export interface Shed {
  mass: number;
  radius: number;
  spreading: number;
  light: number;
}

export interface Edged {
  edge(time: number): number;
  feed(time: number): number;
  outside(time: number): number;
}

export function edgedOf(star: Pick<Hearth, "mass">, shed: Shed): Edged {
  const { mass, radius, spreading, light } = shed;
  const born = mass / (2 * spreading);
  const span = (time: number) => 1 + Math.max(0, time) / spreading;
  const fed = (time: number) => born / Real.pow(span(time), 1.5);
  const hole = farHoleOf(star.mass);
  const pull = outsideWindOf(light, radius);
  const surfaceAt = (near: number, stretch: number) =>
    (mass * Real.exp(-near / stretch)) /
    (2 * Math.PI * radius * radius * near * Real.pow(stretch, 1.5));
  const freeOf = (stretch: number) => {
    let [low, high] = [1e-6, 1e3 * stretch];
    if (surfaceAt(high, stretch) >= EDGE_SURFACE) {
      return high * radius;
    }
    for (let round = 0; round < SEARCH.rounds; round++) {
      const middle = Math.sqrt(low * high);
      [low, high] = surfaceAt(middle, stretch) >= EDGE_SURFACE ? [middle, high] : [low, middle];
    }
    return low * radius;
  };
  const stalled =
    pull > 0
      ? Real.pow(born / ((STALL.peak / STALL.flow) * pull), 1 / 2.5)
      : Number.POSITIVE_INFINITY;
  const rootOf = (stretch: number) => {
    const outward = (near: number) =>
      (born / Real.pow(stretch, 1.5)) * ((2 * near) / stretch - 1) * Real.exp(-near / stretch) -
      pull * near;
    let [low, high] = [STALL.peak * stretch, 2 * STALL.peak * stretch];
    while (outward(high) > 0) {
      [low, high] = [high, 2 * high];
    }
    for (let round = 0; round < SEARCH.rounds; round++) {
      const middle = (low + high) / 2;
      [low, high] = outward(middle) > 0 ? [middle, high] : [low, middle];
    }
    return low * radius;
  };
  const start = { time: Number.POSITIVE_INFINITY, edge: Number.POSITIVE_INFINITY, cut: false };
  const eaten = { from: 0, to: 0 };
  if (Number.isFinite(stalled)) {
    if (stalled > 1) {
      const reach = freeOf(stalled);
      start.time = spreading * (stalled - 1);
      start.edge = Math.min(reach, Math.max(hole, STALL.peak * stalled * radius));
      start.cut = reach > hole;
    } else {
      const reach = freeOf(1);
      eaten.from = reach / radius;
      eaten.to = Math.min(born / pull, eaten.from);
      start.time =
        (mass / pull) *
        Math.max(0, exponentialIntegralOf(eaten.to) - exponentialIntegralOf(eaten.from));
      start.edge = Math.max(hole, eaten.to * radius);
      start.cut = reach > hole;
    }
  }
  const eatenAt = (time: number) => {
    const left = exponentialIntegralOf(eaten.from) + (time * pull) / mass;
    let [low, high] = [eaten.to, eaten.from];
    for (let round = 0; round < SEARCH.rounds; round++) {
      const middle = (low + high) / 2;
      [low, high] = exponentialIntegralOf(middle) > left ? [middle, high] : [low, middle];
    }
    return high * radius;
  };
  const late = { at: start.time + ((start.edge - hole) * spreading) / radius };
  const edge = (time: number) => {
    if (!start.cut) {
      return freeOf(span(time));
    }
    if (time <= start.time) {
      const held = stalled > 1 ? rootOf(span(time)) : eatenAt(time);
      return Math.min(freeOf(span(time)), Math.max(hole, held));
    }
    return Math.max(hole, start.edge - ((time - start.time) * radius) / spreading);
  };
  return {
    edge,
    feed: (time) => {
      if (!start.cut || time <= start.time) {
        return fed(time);
      }
      const kept = fed(start.time) / start.edge;
      if (time <= late.at) {
        return kept * edge(time);
      }
      return kept * hole * Real.exp(-((time - late.at) * radius) / (spreading * hole));
    },
    outside: (time) => {
      const reach = edge(time);
      return start.cut && reach > hole ? outsideWindOf(light, reach) : 0;
    },
  };
}

const ionizedWithin = (mass: number, reach: number) => {
  const ionized = ionizingReachOf(mass);
  return reach > ionized ? 1 - Math.sqrt(ionized / reach) : 0;
};

const searchedAt = (step: number) =>
  SEARCH.first * Real.pow(SELF_LIFE / SEARCH.first, step / SEARCH.steps);

export function innerWindAt(star: Hearth, time: number, reach: number, feed: number): number {
  const { mass } = star;
  const share = ionizedWithin(mass, reach);
  const hard =
    xrayLostOf(mass, star.xray(time), reach) + share * ionizingWindOf(mass, star.ionizing(time));
  return Math.max(hard, ownWindOf(mass, star.far(time, feed)) * ownShareOf(mass, reach));
}

export function shedEndOf(star: Hearth, shed: Shed): number {
  const edged = edgedOf(star, shed);
  const reach = (time: number) =>
    Math.min(shed.radius * (1 + time / shed.spreading), edged.edge(time));
  const holds = (time: number) => {
    const feed = edged.feed(time);
    return feed > innerWindAt(star, time, reach(time), feed);
  };
  const born = shed.mass / (2 * shed.spreading);
  const blown = innerWindAt(star, 0, reach(0), born) + edged.outside(0);
  const fromBirth = shed.mass / (born + blown);
  if (!holds(searchedAt(0))) {
    return Math.min(SELF_LIFE, fromBirth);
  }
  let found = 1;
  while (found <= SEARCH.steps && holds(searchedAt(found))) {
    found++;
  }
  if (found > SEARCH.steps) {
    return SELF_LIFE;
  }
  let [low, high] = [searchedAt(found - 1), searchedAt(found)];
  for (let round = 0; round < SEARCH.rounds; round++) {
    const middle = Math.sqrt(low * high);
    [low, high] = holds(middle) ? [middle, high] : [low, middle];
  }
  return Math.min(SELF_LIFE, Math.max(high, fromBirth));
}

export function blownOf(star: Hearth, shed: Shed): (orbit: number, time: number) => number {
  const { mass } = star;
  const edged = edgedOf(star, shed);
  const [xrayShare, ownShare] = [xrayShareFor(mass), ownShareFor(mass)];
  const nodes = SEARCH.steps + 1;
  const [reaches, xrays, ionizings, owns, hards, blowns] = Array.from(
    { length: 6 },
    () => new Float64Array(nodes),
  );
  for (let step = 0; step < nodes; step++) {
    const time = searchedAt(step);
    const reach = Math.min(shed.radius * (1 + time / shed.spreading), edged.edge(time));
    reaches[step] = reach;
    xrays[step] = xrayWindOf(mass, star.xray(time));
    ionizings[step] = ionizingWindOf(mass, star.ionizing(time));
    owns[step] = ownWindOf(mass, star.far(time, edged.feed(time)));
    hards[step] = xrays[step] * xrayShare(reach) + ionizings[step] * ionizedWithin(mass, reach);
    blowns[step] = owns[step] * ownShare(reach);
  }
  const stride = Real.log(SELF_LIFE / SEARCH.first) / SEARCH.steps;
  return (orbit, time) => {
    const at = Math.min(
      SEARCH.steps,
      Math.max(0, Real.log(Math.max(time, SEARCH.first) / SEARCH.first) / stride),
    );
    const step = Math.min(SEARCH.steps - 1, Math.floor(at));
    const part = at - step;
    const read = (row: Float64Array) => row[step] + (row[step + 1] - row[step]) * part;
    if (orbit >= read(reaches)) {
      return 0;
    }
    const hard =
      read(hards) - read(xrays) * xrayShare(orbit) - read(ionizings) * ionizedWithin(mass, orbit);
    return Math.max(0, hard, read(blowns) - read(owns) * ownShare(orbit));
  };
}

export function gasDiskOf(
  star: Hearth,
  cloud: Pick<Cloud, "reach" | "crowd"> & Mixture,
  luck: number,
  spin: number,
  mate: Mate | null = null,
): GasDisk {
  const metals = metalsOf(cloud);
  const lit = heatsOf(star.mass, star.glow(SPREAD_LIT), 0, metals);
  const rim = mate === null ? Number.POSITIVE_INFINITY : tidalOf(star.mass, mate, lit);
  const reach = cloud.reach * BORN_REACH;
  const radius = Math.min(reach, rim);
  const inner = corotationOf(star.mass, heldTurnOf(spin));
  const turn = Math.sqrt((GRAVITY * star.mass) / Real.pow(radius, 3));
  const outer = heatOf(lit, radius);
  const spreading = 1 / (3 * VISCOSITY * Real.pow(heightOf(outer, radius, star.mass), 2) * turn);
  const born = bornOf(star.mass, luck);
  const mass = radius < reach ? (born * radius) / reach : born;
  const fed = (span: number) => mass / (2 * spreading * Real.pow(span, 1.5));
  const shed = { mass, radius, spreading, light: cloud.crowd.light };
  const end = shedEndOf(star, shed);
  const stretched = (time: number) => 1 + Math.max(0, time) / spreading;
  const surfaceAt = surfacingOf({ mass, radius, spreading }, inner);
  const feedAt = (time: number) => (time < end ? fed(stretched(time)) : 0);
  let blowing: ((orbit: number, time: number) => number) | undefined;
  const heater = heaterOf(star.mass, metals, VISCOSITY, inner);
  const heatsAt = (time: number) => heater(star.glow(time), feedAt(time));
  const heatAt = (orbit: number, time: number) => heatOf(heatsAt(time), orbit);
  return {
    mass,
    radius,
    inner,
    rim,
    spreading,
    end,
    massAt: (time) => (time < end ? mass / Math.sqrt(stretched(time)) : 0),
    feedAt,
    surfaceAt: (orbit, time) =>
      time >= end || orbit <= inner || orbit > rim ? 0 : surfaceAt(orbit, time),
    surfaceFallAt: (orbit, time) => {
      const root = Math.sqrt(inner / Math.max(orbit, inner));
      return 1 + orbit / (radius * stretched(time)) - (root < 1 ? root / (2 * (1 - root)) : 0);
    },
    blownAt: (orbit, time) => {
      const feed = feedAt(time);
      if (!(feed > 0)) {
        return 0;
      }
      blowing ??= blownOf(star, shed);
      return Math.min(1, blowing(orbit, time) / feed);
    },
    heatsAt,
    heatAt,
    heightAt: (orbit, time) => heightOf(heatAt(orbit, time), orbit, star.mass),
  };
}

const thinningFallOf = (edge: number, orbit: number) => {
  const root = Math.sqrt(edge / Math.max(orbit, edge));
  return root < 1 ? root / (2 * (1 - root)) : 0;
};

export function windowOf(disk: GasDisk, near: number, far: number, closing: number): GasDisk {
  const inner = Math.max(disk.inner, near);
  const rim = Math.min(disk.rim, far);
  const end = Math.min(disk.end, closing);
  if (inner === disk.inner && rim === disk.rim && end === disk.end) {
    return disk;
  }
  const surfaceAt = inner === disk.inner ? disk.surfaceAt : surfacingOf(disk, inner);
  return {
    ...disk,
    inner,
    rim,
    end,
    massAt: (time) => (time < end ? disk.massAt(time) : 0),
    feedAt: (time) => (time < end ? disk.feedAt(time) : 0),
    surfaceAt: (orbit, time) =>
      time >= end || orbit <= inner || orbit > rim ? 0 : surfaceAt(orbit, time),
    surfaceFallAt: (orbit, time) =>
      disk.surfaceFallAt(orbit, time) +
      thinningFallOf(disk.inner, orbit) -
      thinningFallOf(inner, orbit),
  };
}
