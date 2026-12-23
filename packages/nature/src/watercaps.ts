import { ICE_CONDUCT, ICE_DENSE } from "./physics.ts";
import * as Real from "./real.ts";
import { FREEZING, iceVaporOf } from "./vapor.ts";

export const CAP_SPREAD = 0.24;
export const COLD_WIND = 5;
export const AIR_DRAG = 2.5e-3;
export const FUSION = 3.34e5;

const GAS_CONSTANT = 8.314462;
const STEAM_WEIGHT = 0.018015;
const NORMAL_FAR = 6;
const NORMAL_LEAST = 1e-12;
const SHARE_CLOSE = 1e-9;
const SHARE_PART = 0.8;
const CLOSING_EVEN = 1e-3;

export const MELTS_FROM = Real.exp(-NORMAL_FAR * CAP_SPREAD);

export interface Melting {
  share: number;
  spent: number;
}

const DRY: Melting = { share: 0, spent: 0 };

function normalBelow(at: number): number {
  if (Math.abs(at) >= NORMAL_FAR) {
    return at > 0 ? 1 : 0;
  }
  let term = at;
  let sum = at;
  for (let odd = 3; Math.abs(term) > NORMAL_LEAST; odd += 2) {
    term *= (at * at) / odd;
    sum += term;
  }
  return 0.5 + (sum * Real.exp(-0.5 * at * at)) / Math.sqrt(2 * Math.PI);
}

export function meltingDepthOf(heat: number, flow: number): number {
  return flow > 0
    ? (ICE_CONDUCT * Math.max(0, Real.log(FREEZING / heat))) / flow
    : Number.POSITIVE_INFINITY;
}

export function closingOf(depth: number, heat: number, flow: number, melting = FREEZING): number {
  const carried = ICE_CONDUCT * Math.max(0, Real.log(melting / heat));
  const met = (flow * depth) / carried;
  if (!(met < 1)) {
    return Number.POSITIVE_INFINITY;
  }
  const shape = met < CLOSING_EVEN ? 0.5 + met / 3 : -(Real.log1p(-met) + met) / Real.pow(met, 2);
  return ((ICE_DENSE * FUSION * Real.pow(depth, 2)) / carried) * shape;
}

export function meltingOf(thickness: number, depth: number, spread = CAP_SPREAD): Melting {
  if (!(thickness > 0) || !(depth < Number.POSITIVE_INFINITY)) {
    return DRY;
  }
  if (depth === 0) {
    return { share: 1, spent: 1 };
  }
  const over = Real.log(thickness / depth) / spread;
  const share = normalBelow(over - spread / 2);
  const carried =
    (depth / thickness) * Real.exp(spread * spread) * normalBelow(over - 1.5 * spread);
  return { share, spent: Math.max(0, share - carried) };
}

export function returningOf(thickness: number, heat: number, flow: number): number {
  return (flow * meltingOf(thickness, meltingDepthOf(heat, flow)).spent) / FUSION;
}

export function leavingOf(heat: number, airless: boolean): number {
  const at = Math.max(heat, 1);
  const weight = STEAM_WEIGHT / (GAS_CONSTANT * at);
  return (
    iceVaporOf(at) * (airless ? Math.sqrt(weight / (2 * Math.PI)) : AIR_DRAG * COLD_WIND * weight)
  );
}

export function meetingOf(gainOf: (share: number) => number): number {
  let low = 0;
  let high = 1;
  while (high - low > SHARE_CLOSE) {
    const middle = (low + high) / 2;
    if (gainOf(middle) > 0) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return low === 0 ? 0 : high;
}

export function shareAfter(share: number, span: number, gainOf: (share: number) => number): number {
  const meeting = meetingOf(gainOf);
  const paceOf = (away: number) => -away / gainOf(meeting + away);
  let away = share - meeting;
  let left = span;
  while (Math.abs(away) > SHARE_CLOSE) {
    const next = away * SHARE_PART;
    const takes = (-Real.log(SHARE_PART) * (paceOf(away) + paceOf(next))) / 2;
    if (!(takes < left)) {
      return meeting + away * Real.pow(SHARE_PART, left / takes);
    }
    left -= takes;
    away = next;
  }
  return meeting;
}
