import { BOLTZMANN, ICE_CONDUCT, ICE_DENSE } from "./physics.ts";
import * as Real from "./real.ts";
import { FREEZING, iceVaporOf } from "./vapor.ts";

export const CAP_SPREAD = 0.24;
export const COLD_WIND = 5;
export const AIR_DRAG = 2.5e-3;
export const FUSION = 3.34e5;
export const CONVECTING = 0.17;
export const DIFFUSING = [1.4, 2.2];
export const VISCOUS = [1.37e-5, 1.72e-5];
export const NAMED_HEAT = 273.15;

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

export interface Over {
  dry: number;
  weight: number;
  carbon: number;
  pull: number;
}

function namedOf([carbon, other]: readonly number[], share: number): number {
  const kept = Math.max(0, Math.min(1, share));
  return kept * carbon + (1 - kept) * other;
}

function riserOf(over: Over): (held: number, heat: number) => number {
  const { dry, weight, carbon, pull } = over;
  const heavier = weight - STEAM_WEIGHT;
  const named = GAS_CONSTANT * NAMED_HEAT;
  const thin = (namedOf(VISCOUS, carbon) * named) / (dry * weight);
  const rising =
    ((CONVECTING * namedOf(DIFFUSING, carbon) * STEAM_WEIGHT) / (dry * named)) *
    Real.cbrt(pull / (thin * thin));
  return (held, heat) => {
    const lighter = (heavier * held) / (weight * dry - heavier * held);
    return lighter > 0 ? (rising * held * Real.cbrt(lighter)) / Math.sqrt(heat / NAMED_HEAT) : 0;
  };
}

export function risingOf(held: number, heat: number, over: Over): number {
  return riserOf(over)(held, heat);
}

export function leaverOf(over: Over): (heat: number) => number {
  const { dry } = over;
  const rising = dry > 0 ? riserOf(over) : null;
  return (heat) => {
    const at = Math.max(heat, 1);
    const perPascal = STEAM_WEIGHT / (GAS_CONSTANT * at);
    const vapor = iceVaporOf(at);
    const vacuum = vapor * Math.sqrt(perPascal / (2 * Math.PI));
    if (rising === null) {
      return vacuum;
    }
    const held = Math.min(vapor, dry);
    const blown = AIR_DRAG * COLD_WIND * held * perPascal;
    const burst = Math.sqrt(2 * vapor * perPascal * Math.max(0, vapor - dry));
    return Math.min(vacuum, Math.max(blown + rising(held, at), burst));
  };
}

export function leavingOf(heat: number, over: Over): number {
  return leaverOf(over)(heat);
}

export function flyingOf({ dry, weight, carbon, pull }: Over): number {
  if (!(dry > 0)) {
    return 1;
  }
  const speed = Math.sqrt((8 * GAS_CONSTANT * NAMED_HEAT) / (Math.PI * STEAM_WEIGHT));
  const crossing = (BOLTZMANN * NAMED_HEAT * speed) / (3 * namedOf(DIFFUSING, carbon));
  const column = (GAS_CONSTANT * dry) / (BOLTZMANN * weight * pull);
  return Real.exp(-crossing * column);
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
