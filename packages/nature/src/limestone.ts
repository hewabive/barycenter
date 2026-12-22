import * as Real from "./real.ts";

const WATER_MOLES = 55.5;
const DISSOLVING = 0.16e9;
const DISSOCIATING = 1.83e-8 * 1.38e-11;
const LIMESTONE = 1.54e-10;
const SEA_CALCIUM = 0.0103;
const CARBONATE = (LIMESTONE * WATER_MOLES * WATER_MOLES) / SEA_CALCIUM;

export function acidityOf(dioxide: number): number {
  const calcium = SEA_CALCIUM / WATER_MOLES;
  const protons = (dioxide * DISSOCIATING * calcium) / (DISSOLVING * LIMESTONE);
  return -Real.log10(protons) / 2 - Real.log10(WATER_MOLES);
}

export function settlingOf(carbon: number, sea: number): number {
  return sea > 0 ? Math.min(1, Math.max(0, carbon / (CARBONATE * sea) - 1)) : 1;
}
