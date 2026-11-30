import type { Gas } from "./types.ts";
import { WATER_CRITICAL } from "./vapor.ts";

export interface Points {
  triple: [heat: number, pressure: number];
  critical: [heat: number, pressure: number];
}

export const POINTS: Record<Gas, Points | null> = {
  hydrogen: null,
  helium: null,
  methane: { triple: [90.6941, 11696], critical: [190.564, 4.5992e6] },
  ammonia: { triple: [195.492, 6054.38], critical: [405.56, 1.13634e7] },
  water: { triple: [273.16, 611.657], critical: WATER_CRITICAL },
  nitrogen: { triple: [63.151, 12519.8], critical: [126.192, 3.3958e6] },
  oxygen: { triple: [54.3611, 146.28], critical: [154.581, 5.043e6] },
  "carbon dioxide": { triple: [216.592, 517950], critical: [304.1282, 7.3773e6] },
};
