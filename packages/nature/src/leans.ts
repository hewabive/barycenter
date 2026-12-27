import * as Real from "./real.ts";
import { gentle } from "./swings.ts";

export type Parts = readonly [number, number, number, number, number];

export interface Lean {
  near: Parts;
  beyond: Parts;
  level: number;
}

const ORDERS = [2, 1, 0, -1, -2] as const;
const NODES = 5;

export type Met = readonly boolean[];

export const WAVES_REACH = 2;
const WAVES_SLACK = 0.01;

export const UPRIGHT: Parts = [1, 0, 0, 0, 0];
export const ALL_MET: Met = [true, true, true, true, true];
export const NONE_MET: Met = [false, false, false, false, false];

function partsAt(across: number): Parts {
  if (across === 1) {
    return UPRIGHT;
  }
  const along = (1 + across) / 2;
  const off = (1 - across) / 2;
  return [
    Real.pow(along, 4),
    4 * Real.pow(along, 3) * off,
    6 * Real.pow(along * off, 2),
    4 * along * Real.pow(off, 3),
    Real.pow(off, 4),
  ];
}

export function partsOf(lean: number): Parts {
  return partsAt(Real.cos(lean));
}

export function partsAround(tilt: number, lean: number): Parts {
  if (Math.min(tilt, lean) === 0) {
    return partsOf(Math.max(tilt, lean));
  }
  const level = Real.cos(tilt) * Real.cos(lean);
  const swing = Real.sin(tilt) * Real.sin(lean);
  const sum = [0, 0, 0, 0, 0];
  for (let node = 0; node < NODES; node++) {
    const parts = partsAt(level + swing * Real.cos((2 * Math.PI * node) / NODES));
    parts.forEach((part, at) => {
      sum[at] += part / NODES;
    });
  }
  const [two, one, none, minus, back] = sum;
  return [two, one, none, minus, back];
}

export function leanOf(tilt: number, tip: number | null, level: number): Lean {
  return tip === null
    ? { near: UPRIGHT, beyond: partsOf(Math.min(tilt, Math.PI - tilt)), level }
    : { near: partsOf(tip), beyond: partsAround(tilt, gentle(tip)), level };
}

export function wavedAt(order: number): number {
  return (9 - Real.pow(order, 2)) / 5;
}

function meets(at: number, month: number, turn: number, met: Met): boolean {
  const most = WAVES_REACH * turn * (met[at] ? 1 : 1 - WAVES_SLACK);
  return Math.abs(2 * month - ORDERS[at] * turn) < most;
}

export function metBy(month: number, turn: number, met: Met): Met {
  return ORDERS.map((_, at) => meets(at, month, turn, met));
}

export function edgeUnder(parts: Parts, month: number, turn: number, met: Met): number {
  return ORDERS.reduce((least, order, at) => {
    const edge = ((WAVES_REACH + order) * turn) / 2;
    return parts[at] > 0 && met[at] && edge > month ? Math.min(least, edge) : least;
  }, Number.POSITIVE_INFINITY);
}

export function pushOf(
  parts: Parts,
  month: number,
  turn: number,
  waved: boolean,
  met = ALL_MET,
): number {
  let push = 0;
  parts.forEach((part, at) => {
    const beat = 2 * month - ORDERS[at] * turn;
    if (part > 0 && (!waved || meets(at, month, turn, met))) {
      push -= (waved ? wavedAt(ORDERS[at]) : 1) * (beat < 0 ? -part : part);
    }
  });
  return push;
}

export function drawnBack(parts: Parts, waved: boolean): boolean {
  return pushOf(parts, 0, 1, waved) < 0;
}
