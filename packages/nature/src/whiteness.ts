import * as Real from "./real.ts";

const SPLIT = 14388;
const ICE_FIT = [0.069, 0.648];
const SNOW_FIT = [0.248, 0.76];
const FIT_HEATS = [3400, 6600];
export const BRIGHT_MIX = 0.11;

export function planck(heat: number): number {
  const x = SPLIT / heat;
  let sum = 0;
  for (let term = 1; term <= 20; term++) {
    sum +=
      (Real.exp(-term * x) / term) *
      (Real.pow(x, 3) + (3 * x * x) / term + (6 * x) / Real.pow(term, 2) + 6 / Real.pow(term, 3));
  }
  return (15 / Real.pow(Math.PI, 4)) * sum;
}

export function fittedShare(heat: number): number {
  return planck(Math.min(FIT_HEATS[1], Math.max(FIT_HEATS[0], heat)));
}

export type Whiteness = readonly [ice: number, snow: number];

let last: { heat: number; white: Whiteness } | null = null;

export function iceAlbedo(heat: number): Whiteness {
  if (last?.heat !== heat) {
    const share = fittedShare(heat);
    const white: Whiteness = [ICE_FIT[0] + ICE_FIT[1] * share, SNOW_FIT[0] + SNOW_FIT[1] * share];
    last = { heat, white };
  }
  return last.white;
}

export function brightWith(ice: number, risen = 1): number {
  return BRIGHT_MIX + (ice - BRIGHT_MIX) * risen;
}
