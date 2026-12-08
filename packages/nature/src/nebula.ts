import { type Cloud, cloudOf, type Mixture, metalsOf } from "./cloud.ts";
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

export interface Hearth {
  mass: number;
  glow: (time: number) => number;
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
  heatsAt(time: number): Heats;
  heatAt(orbit: number, time: number): number;
  heightAt(orbit: number, time: number): number;
}

const MEGAYEAR = 1e6 * YEAR;
const HELD_TURN = { mean: 0.67617866, spread: 0.3056733, least: 0.77 };
export const TURN = Real.pow(10, HELD_TURN.mean) * DAY;
const BORN = { mean: -1.49, spread: 0.35, least: 4e-3, most: 0.16 };
export const VISCOSITY = 3e-3;
export const SPREAD_LIT = MEGAYEAR;
export const SELF_LIFE = 10 * MEGAYEAR;
const WIND = { mean: -6, spread: 0.5, reach: 1000 * ASTRONOMICAL_UNIT };
export const INNER_WIND = 2e-11;
const INNER_POWER = 0.75;
const SWEPT = {
  radius: 40 * ASTRONOMICAL_UNIT,
  star: -0.2,
  reach: 0.27,
  at: 37 * ASTRONOMICAL_UNIT,
};
const LIT = { heat: 150, mass: -1 / 7, glow: 2 / 7, fall: 3 / 7 };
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
const RANKS = 4096;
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
  const { mean, spread, least, most } = BORN;
  const deviate = boundedOf(
    luck,
    (Real.log10(least) - mean) / spread,
    (Real.log10(most) - mean) / spread,
  );
  return mass * Real.pow(10, mean + spread * deviate);
}

let lights: number[] | null = null;

export function lightShareOf(light: number): number {
  lights ??= Array.from({ length: RANKS }, (_, rank) => cloudOf(rank + 1).crowd.light).sort(
    (left, right) => left - right,
  );
  let [low, high] = [0, RANKS];
  while (low < high) {
    const middle = (low + high) >> 1;
    if (lights[middle] < light) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }
  return (low + 0.5) / (RANKS + 1);
}

export function heldTurnOf(luck: number): number {
  const { mean, spread, least } = HELD_TURN;
  const deviate = boundedOf(luck, (Real.log10(least) - mean) / spread, Number.POSITIVE_INFINITY);
  return DAY * Real.pow(10, mean + spread * deviate);
}

export function windOf(mass: number, light: number): number {
  const { mean, spread } = WIND;
  return (mass * Real.pow(10, mean + spread * deviateOf(lightShareOf(light)))) / YEAR;
}

export function innerWindOf(mass: number): number {
  return ((INNER_WIND * SUN_MASS) / YEAR) * Real.pow(mass / SUN_MASS, INNER_POWER);
}

export function sweptOf(mass: number, radius: number): number {
  return (
    SWEPT.radius * Real.pow(mass / SUN_MASS, SWEPT.star) * Real.pow(radius / SWEPT.at, SWEPT.reach)
  );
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

function beyondOf(near: number, share: number): number {
  return Real.exp(-near) - 2 * Math.sqrt(Math.PI * share) * cumulativeOf(-Math.sqrt(2 * near));
}

export function taperedOf(share: number): number {
  return beyondOf(share, share);
}

export function bornWithinOf(disk: GasDisk, orbit: number): number {
  if (!(orbit > disk.inner)) {
    return 0;
  }
  if (!Number.isFinite(orbit)) {
    return disk.mass;
  }
  const share = disk.inner / disk.radius;
  return disk.mass * (1 - beyondOf(orbit / disk.radius, share) / taperedOf(share));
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
  const radius = Math.min(cloud.reach, rim);
  const inner = corotationOf(star.mass, heldTurnOf(spin));
  const turn = Math.sqrt((GRAVITY * star.mass) / Real.pow(radius, 3));
  const outer = heatOf(lit, radius);
  const spreading = 1 / (3 * VISCOSITY * Real.pow(heightOf(outer, radius, star.mass), 2) * turn);
  const born = bornOf(star.mass, luck);
  const mass = radius < cloud.reach ? (born * radius) / cloud.reach : born;
  const fed = (span: number) => mass / (2 * spreading * Real.pow(span, 1.5));
  const wind = windOf(star.mass, cloud.crowd.light);
  const blown =
    innerWindOf(star.mass) +
    (wind * Real.pow(sweptOf(star.mass, radius), 2)) / Real.pow(WIND.reach, 2);
  const switched = spreading * (Math.max(1, Real.pow(fed(1) / blown, 2 / 3)) - 1);
  const end = Math.min(SELF_LIFE, Math.max(switched, mass / (fed(1) + blown)));
  const stretched = (time: number) => 1 + Math.max(0, time) / spreading;
  const spread = { time: Number.NaN, span: 1, power: 1, tapered: 1 };
  const spreadAt = (time: number) => {
    if (time !== spread.time) {
      spread.time = time;
      spread.span = stretched(time);
      spread.power = Real.pow(spread.span, 1.5);
      spread.tapered = taperedOf(inner / (radius * spread.span));
    }
    return spread;
  };
  const feedAt = (time: number) => (time < end ? fed(stretched(time)) : 0);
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
    surfaceAt: (orbit, time) => {
      if (time >= end || orbit <= inner || orbit > rim) {
        return 0;
      }
      const { span, power, tapered } = spreadAt(time);
      const near = orbit / radius;
      return (
        ((mass * Real.exp(-near / span)) / (2 * Math.PI * Real.pow(radius, 2) * near * power)) *
        ((1 - Math.sqrt(inner / orbit)) / tapered)
      );
    },
    surfaceFallAt: (orbit, time) => {
      const root = Math.sqrt(inner / Math.max(orbit, inner));
      return 1 + orbit / (radius * stretched(time)) - (root < 1 ? root / (2 * (1 - root)) : 0);
    },
    heatsAt,
    heatAt,
    heightAt: (orbit, time) => heightOf(heatAt(orbit, time), orbit, star.mass),
  };
}

const thinningOf = (edge: number, orbit: number) => {
  const root = Math.sqrt(edge / Math.max(orbit, edge));
  return { left: 1 - root, fall: root < 1 ? root / (2 * (1 - root)) : 0 };
};

export function windowOf(disk: GasDisk, near: number, far: number, closing: number): GasDisk {
  const inner = Math.max(disk.inner, near);
  const rim = Math.min(disk.rim, far);
  const end = Math.min(disk.end, closing);
  if (inner === disk.inner && rim === disk.rim && end === disk.end) {
    return disk;
  }
  const last = { time: Number.NaN, kept: 1 };
  const kept = (time: number) => {
    if (time !== last.time) {
      const span = disk.radius * (1 + Math.max(0, time) / disk.spreading);
      last.time = time;
      last.kept = taperedOf(disk.inner / span) / taperedOf(inner / span);
    }
    return last.kept;
  };
  return {
    ...disk,
    inner,
    rim,
    end,
    massAt: (time) => (time < end ? disk.massAt(time) : 0),
    feedAt: (time) => (time < end ? disk.feedAt(time) : 0),
    surfaceAt: (orbit, time) => {
      if (time >= end || orbit <= inner || orbit > rim) {
        return 0;
      }
      const surface = disk.surfaceAt(orbit, time);
      return inner === disk.inner
        ? surface
        : (surface * thinningOf(inner, orbit).left * kept(time)) /
            thinningOf(disk.inner, orbit).left;
    },
    surfaceFallAt: (orbit, time) =>
      disk.surfaceFallAt(orbit, time) +
      thinningOf(disk.inner, orbit).fall -
      thinningOf(inner, orbit).fall,
  };
}
