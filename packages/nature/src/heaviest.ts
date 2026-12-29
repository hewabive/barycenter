import * as Real from "./real.ts";

const BORN = { slope: 0.6, taper: 0.4 };
const ROUNDS = 40;
const CLOSE = 1e-14;

export function heaviestOf(made: number, first: number, rarity: number): number {
  if (!(made > 0 && first > 0 && rarity < Number.POSITIVE_INFINITY)) {
    return 0;
  }
  const { slope, taper } = BORN;
  const bend = slope / taper;
  const level = Real.log((taper * made) / (first * rarity));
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
