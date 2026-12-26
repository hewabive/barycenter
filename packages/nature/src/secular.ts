import * as Real from "./real.ts";

const LAPLACE_POINTS = 512;
const ROUNDED = 1e-9;

let turns: { once: Float64Array; twice: Float64Array } | undefined;

function turnsOf(): { once: Float64Array; twice: Float64Array } {
  if (turns === undefined) {
    const once = new Float64Array(LAPLACE_POINTS);
    const twice = new Float64Array(LAPLACE_POINTS);
    for (let step = 0; step < LAPLACE_POINTS; step++) {
      const angle = (2 * Math.PI * step) / LAPLACE_POINTS;
      once[step] = Real.cos(angle);
      twice[step] = Real.cos(2 * angle);
    }
    turns = { once, twice };
  }
  return turns;
}

export function laplaceOf(ratio: number): [number, number] {
  const { once, twice } = turnsOf();
  const square = 1 + ratio * ratio;
  let [first, second] = [0, 0];
  for (let step = 0; step < LAPLACE_POINTS; step++) {
    const base = square - 2 * ratio * once[step];
    const weight = 1 / (base * Math.sqrt(base));
    first += once[step] * weight;
    second += twice[step] * weight;
  }
  return [(2 * first) / LAPLACE_POINTS, (2 * second) / LAPLACE_POINTS];
}

export function tugsOf(ratio: number, slow: number): [inner: number, outer: number] {
  const { once } = turnsOf();
  const square = 1 + ratio * ratio;
  const weighed = (order: number, many: number) => {
    let sum = 0;
    for (let step = 0; step < LAPLACE_POINTS; step++) {
      const base = square - 2 * ratio * once[step];
      const steep = (ratio * (once[step] - ratio)) / base;
      sum += (once[(order * step) % LAPLACE_POINTS] * (many + steep)) / Math.sqrt(base);
    }
    return sum / LAPLACE_POINTS;
  };
  const indirect = slow === 1 ? 2 * ratio : 0;
  return [-weighed(slow + 1, 2 * slow + 2), weighed(slow, 2 * slow + 1) - indirect];
}

export function turningOf(ratio: number): number {
  let [large, small, gap, weight] = [1, Math.sqrt(1 - ratio * ratio), ratio, 0.5];
  let off = weight * gap * gap;
  while (gap > ROUNDED * large) {
    [large, small, gap] = [(large + small) / 2, Math.sqrt(large * small), (large - small) / 2];
    weight *= 2;
    off += weight * gap * gap;
  }
  const even = 2 / large;
  const first = (even * off) / ratio;
  const square = ratio * ratio;
  return (2 * ratio * even - (1 + square) * first) / Real.pow(1 - square, 2);
}

export interface Oval {
  mass: number;
  orbit: number;
  stretch: number;
}

export function stretchesOf(inner: Oval, outer: Oval): [inner: number, outer: number] {
  const ratio = inner.orbit / outer.orbit;
  const weight = (inner.mass / outer.mass) * Math.sqrt(ratio);
  const [first, second] = laplaceOf(ratio);
  const lent = Math.sqrt(weight) * (second / (1 - outer.stretch * outer.stretch));
  const turned = Real.atan2(2 * lent, Math.abs(1 - weight) * first);
  const deficitOf = (held: number, stretch: number) =>
    held * (1 - Math.sqrt(1 - stretch * stretch));
  const [one, two] = [deficitOf(weight, inner.stretch), deficitOf(1, outer.stretch)];
  const split = Real.atan2(Math.sqrt(two), Math.sqrt(one));
  const mostOf = (held: number, from: number) => {
    const taken = (one + two) * Real.pow(Real.cos(Math.max(0, from - turned)), 2);
    const left = Math.max(0, 1 - taken / held);
    return Math.sqrt(1 - left * left);
  };
  return [mostOf(weight, split), mostOf(1, Math.PI / 2 - split)];
}
