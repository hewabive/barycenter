import { gammaOf } from "./gamma.ts";

export interface Drive {
  stirring: number;
  draining: number;
  lever: number;
  warming?: number;
}

export interface Torque extends Drive {
  rise: number;
  order: number;
  turn: number;
  whole: number;
  flow: number;
}

export const DRIVE = { stirring: 2.2e-3, draining: 2.2e-3, lever: 3, warming: 0 };

export function torqueOf(drive: Drive): Torque {
  const ratio = drive.draining / drive.stirring;
  const half = (1 + ratio) / 2;
  const rise = (half / 2) * (Math.sqrt(1 + ratio / ((drive.lever - 1) * half * half)) - 1);
  return {
    ...drive,
    rise,
    order: 2 * rise + half,
    turn: rise + half,
    whole: gammaOf(rise + 1),
    flow: 1 + 2 * rise + ratio,
  };
}

export const TORQUE = torqueOf(DRIVE);
