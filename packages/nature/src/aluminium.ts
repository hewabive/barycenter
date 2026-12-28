import { YEAR } from "./physics.ts";
import * as Real from "./real.ts";

export const ALUMINIUM = {
  begins: 0.06e6 * YEAR,
  life: (0.717e6 * YEAR) / Math.LN2,
  heat: 1.085e7,
};

export const aliveAt = (time: number) => Real.exp((ALUMINIUM.begins - time) / ALUMINIUM.life);
