import { type Cloud, cloudOf } from "./cloud.ts";
import { ASTRONOMICAL_UNIT, GRAVITY, SUN_GLOW, SUN_MASS, YEAR } from "./physics.ts";

export interface Hearth {
  mass: number;
  glow: (time: number) => number;
}

export interface GasDisk {
  mass: number;
  radius: number;
  spreading: number;
  end: number;
  massAt(time: number): number;
  feedAt(time: number): number;
  surfaceAt(orbit: number, time: number): number;
  heatAt(orbit: number, time: number): number;
  heightAt(orbit: number, time: number): number;
}

const MEGAYEAR = 1e6 * YEAR;
const BORN = { mean: -1.49, spread: 0.35, least: 4e-3, most: 0.16 };
export const VISCOSITY = 2e-3;
export const SPREAD_LIT = MEGAYEAR;
export const SELF_LIFE = 10 * MEGAYEAR;
const WIND = { mean: -6, spread: 0.5, reach: 1000 * ASTRONOMICAL_UNIT };
const HEAT = 280;
const HEIGHT = 0.05;
export const HEAT_FALL = 0.5;
export const HEIGHT_RISE = 0.25;
const RANKS = 4096;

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
    const tail = Math.sqrt(-2 * Math.log(Math.min(share, 1 - share)));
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

function cumulativeOf(deviate: number): number {
  const part = 1 / (1 + (0.3275911 * Math.abs(deviate)) / Math.SQRT2);
  const sum = series([1.061405429, -1.453152027, 1.421413741, -0.284496736, 0.254829592, 0], part);
  const error = 1 - sum * Math.exp(-(deviate ** 2) / 2);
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
    (Math.log10(least) - mean) / spread,
    (Math.log10(most) - mean) / spread,
  );
  return mass * 10 ** (mean + spread * deviate);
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

export function windOf(mass: number, light: number): number {
  const { mean, spread } = WIND;
  return (mass * 10 ** (mean + spread * deviateOf(lightShareOf(light)))) / YEAR;
}

export function gasDiskOf(
  star: Hearth,
  cloud: Pick<Cloud, "reach" | "crowd">,
  luck: number,
): GasDisk {
  const radius = cloud.reach;
  const heightAt = (orbit: number, time: number) =>
    HEIGHT *
    (orbit / ASTRONOMICAL_UNIT) ** HEIGHT_RISE *
    (star.glow(time) / SUN_GLOW) ** 0.125 *
    (star.mass / SUN_MASS) ** -0.5;
  const heatAt = (orbit: number, time: number) =>
    HEAT * (orbit / ASTRONOMICAL_UNIT) ** -HEAT_FALL * (star.glow(time) / SUN_GLOW) ** 0.25;
  const turn = Math.sqrt((GRAVITY * star.mass) / radius ** 3);
  const spreading = 1 / (3 * VISCOSITY * heightAt(radius, SPREAD_LIT) ** 2 * turn);
  const mass = bornOf(star.mass, luck);
  const fed = (span: number) => mass / (2 * spreading * span ** 1.5);
  const wind = windOf(star.mass, cloud.crowd.light);
  const blown = (wind * radius ** 2) / WIND.reach ** 2;
  const switched = spreading * (Math.max(1, (fed(1) / blown) ** (2 / 3)) - 1);
  const end = Math.min(SELF_LIFE, Math.max(switched, mass / (fed(1) + blown)));
  const stretched = (time: number) => 1 + Math.max(0, time) / spreading;
  return {
    mass,
    radius,
    spreading,
    end,
    massAt: (time) => (time < end ? mass / Math.sqrt(stretched(time)) : 0),
    feedAt: (time) => (time < end ? fed(stretched(time)) : 0),
    surfaceAt: (orbit, time) => {
      if (time >= end) {
        return 0;
      }
      const span = stretched(time);
      const near = orbit / radius;
      return (mass * Math.exp(-near / span)) / (2 * Math.PI * radius ** 2 * near * span ** 1.5);
    },
    heatAt,
    heightAt,
  };
}
