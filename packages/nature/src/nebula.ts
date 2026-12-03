import { type Cloud, lightSpan } from "./cloud.ts";
import { ASTRONOMICAL_UNIT, SUN_GLOW, SUN_MASS, YEAR } from "./physics.ts";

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
const ANDREWS = { level: -2.5, slope: 1.1, spread: 0.7 };
export const MEASURED_AT = 2 * MEGAYEAR;
const BELL_MOST = 3;
const SPREADING = { time: MEGAYEAR, radius: 40 * ASTRONOMICAL_UNIT };
export const SELF_LIFE = 10 * MEGAYEAR;
const HEAT = 280;
const HEIGHT = 0.05;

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

const BELL_FLOOR = cumulativeOf(-BELL_MOST);

export function measuredOf(mass: number, luck: number): number {
  const deviate = deviateOf(BELL_FLOOR + luck * (1 - 2 * BELL_FLOOR));
  const { level, slope, spread } = ANDREWS;
  return SUN_MASS * 10 ** (level + slope * Math.log10(mass / SUN_MASS) + spread * deviate);
}

export function spreadingOf(mass: number, radius: number): number {
  return SPREADING.time * (radius / SPREADING.radius) ** 1.5 * (mass / SUN_MASS) ** -0.5;
}

export function gasDiskOf(
  star: Hearth,
  cloud: Pick<Cloud, "reach" | "crowd">,
  luck: number,
): GasDisk {
  const radius = cloud.reach;
  const spreading = spreadingOf(star.mass, radius);
  const end = Math.min(SELF_LIFE, lightSpan(spreading, star.mass, cloud.crowd.light));
  const mass = measuredOf(star.mass, luck) * Math.sqrt(1 + MEASURED_AT / spreading);
  const stretched = (time: number) => 1 + Math.max(0, time) / spreading;
  const heatAt = (orbit: number, time: number) =>
    HEAT * (orbit / ASTRONOMICAL_UNIT) ** -0.5 * (star.glow(time) / SUN_GLOW) ** 0.25;
  const heightAt = (orbit: number, time: number) =>
    HEIGHT *
    (orbit / ASTRONOMICAL_UNIT) ** 0.25 *
    (star.glow(time) / SUN_GLOW) ** 0.125 *
    (star.mass / SUN_MASS) ** -0.5;
  return {
    mass,
    radius,
    spreading,
    end,
    massAt: (time) => (time < end ? mass / Math.sqrt(stretched(time)) : 0),
    feedAt: (time) => (time < end ? mass / (2 * spreading * stretched(time) ** 1.5) : 0),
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
