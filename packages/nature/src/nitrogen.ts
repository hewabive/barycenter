import { EARTH_AIR } from "./physics.ts";
import * as Real from "./real.ts";

export const NITROGEN_PER_CARBON = 14.007 / (12.011 * 49);
export const NITROGEN_SPREAD = 0.1;
const SOLUBLE = [-0.6934, -1.7002];
const DISSOLVED = 0.2;
export const TRAPPED = 0.3;
const PER_MILLION = 1e-6;
const MAGMA_BELOW = 4.5;
const MAGMA_LEAST = -3.5;

export interface Nitrogen {
  air: number;
  rock: number;
}

export function frozenNitrogen(
  total: number,
  mantle: number,
  face: number,
  pull: number,
  redox: number,
): Nitrogen {
  if (!(total > 0)) {
    return { air: 0, rock: 0 };
  }
  const buffer = Math.max(redox - MAGMA_BELOW, MAGMA_LEAST);
  const bound = Real.pow(10, SOLUBLE[0] * buffer + SOLUBLE[1]);
  const trapped = TRAPPED * mantle * PER_MILLION;
  const square = (EARTH_AIR * face) / pull + trapped * DISSOLVED;
  const linear = trapped * bound;
  const root = (Math.sqrt(linear * linear + 4 * square * total) - linear) / (2 * square);
  const air = Math.min(total, (EARTH_AIR * face * root * root) / pull);
  return { air, rock: total - air };
}

export function nitrogenGiven(frozen: Nitrogen, degassed: number): number {
  return frozen.air + frozen.rock * degassed;
}
