import { aboveOf, gammaOf } from "./gamma.ts";
import * as Real from "./real.ts";

export const BORN = { slope: 0.036, taper: 0.298 };
const POWER = (1 - BORN.slope) / BORN.taper;
const WHOLE = gammaOf(POWER);
const MEAN = WHOLE / BORN.taper;
const ROUNDS = 40;
const CLOSE = 1e-14;
const HALVES = { stride: 0.25, count: 97, rounds: 50 };

const heldUnder = (bent: number) =>
  (WHOLE - Real.exp(-bent) * aboveOf(POWER, bent)) / BORN.taper -
  Real.pow(bent, POWER) * Real.exp(-bent);

export function lighterOf(body: number, middle: number, first: number): number {
  if (!(body > 0 && middle > 0 && first > 0)) {
    return 0;
  }
  const underOf = (mass: number) => heldUnder(Real.pow(mass / first, BORN.taper));
  return Math.min(1, Math.max(0, underOf(body)) / (2 * underOf(middle)));
}

const LAGS = Array.from({ length: HALVES.count }, (_, node) => {
  const most = Real.exp(BORN.taper * node * HALVES.stride);
  const half = heldUnder(most) / 2;
  let [low, high] = [0, most];
  for (let round = 0; round < HALVES.rounds; round++) {
    const middle = (low + high) / 2;
    [low, high] = heldUnder(middle) < half ? [middle, high] : [low, middle];
  }
  return Real.log((2 * most) / (low + high)) / BORN.taper;
});

export function heaviestOf(made: number, first: number, rarity: number): number {
  if (!(made > 0 && first > 0 && rarity < Number.POSITIVE_INFINITY)) {
    return 0;
  }
  const { slope, taper } = BORN;
  const bend = slope / taper;
  const level = Real.log(made / (MEAN * first * rarity));
  let root = Real.log(Math.max(1, level));
  for (let round = 0; round < ROUNDS; round++) {
    const risen = Real.exp(root);
    const step = (risen + bend * root - level) / (risen + bend);
    root -= step;
    if (Math.abs(step) < CLOSE) {
      break;
    }
  }
  return Math.min(made, first * Real.exp(root / taper));
}

export function holdingOf(made: number, first: number): number {
  if (!(made > 0 && first > 0)) {
    return 0;
  }
  const most = Math.max(first, heaviestOf(made, first, 1));
  const at = Real.log(most / first) / HALVES.stride;
  const low = Math.min(HALVES.count - 2, Math.floor(at));
  return most * Real.exp(-LAGS[low] - (at - low) * (LAGS[low + 1] - LAGS[low]));
}
