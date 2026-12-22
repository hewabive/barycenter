import type { Random } from "./random.ts";
import * as Real from "./real.ts";

export const amid = (from: number, to: number, share: number) => from + (to - from) * share;
export const between = (random: Random, from: number, to: number) => amid(from, to, random.next());
export const decades = (random: Random, from: number, to: number) =>
  Real.pow(10, between(random, from, to));

export function smooth(from: number, to: number, value: number): number {
  const share = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return share * share * (3 - 2 * share);
}

export function firstOf(
  points: number[],
  holds: (at: number) => boolean,
  halvings: number,
): number | null {
  const found = points.findIndex(holds);
  if (found < 0) {
    return null;
  }
  let [before, reached] = [points[found - 1] ?? points[found], points[found]];
  for (let halving = 0; halving < halvings && before < reached; halving++) {
    const middle = (before + reached) / 2;
    if (holds(middle)) {
      reached = middle;
    } else {
      before = middle;
    }
  }
  return reached;
}
