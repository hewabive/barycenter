import { type Mixture, SUN_MIXTURE } from "./cloud.ts";
import { BOLTZMANN, DALTON, GAS_WEIGHT } from "./physics.ts";
import * as Real from "./real.ts";
import { solidsOf } from "./solids.ts";

export interface Lying {
  turn: number;
  kinds: Float64Array;
  large: number;
}

export interface Bed {
  time: number;
  rows: Float32Array;
}

export interface Opacity {
  opacity: number;
  climb: number;
}

export type Opaque = (heat: number, surface: number) => Opacity;

export const KINDS = ["enduring", "yielding", "water", "cold"] as const;
export const [WATER, ICES] = [KINDS.indexOf("water"), KINDS.indexOf("cold")];
export const FRESH = 1e-6;
const VAPOUR = { level: 28.868, slope: 6132.9, weight: 18.015 };
const ROCK = { heats: [1400, 1000], steep: 40 };
const COLD = 47;
const READ_AT = { rock: 700, dry: 200, wet: 100, cold: 25 };
const MOLECULES = 3e-4;
const GRAINED = {
  heats: [10, 20, 40, 79, 126, 200, 316, 398, 501, 631, 794, 1000].map(Real.log),
  sizes: [1e-5, 1e-3].map(Real.log),
  curves: [
    [0.245, 0.958, 4.13, 18.8, 45.8, 80.4, 115, 126, 105, 115, 94.6, 106],
    [2.8, 4.76, 7.63, 11.4, 14, 14.6, 15.7, 16.1, 12.1, 12.8, 11.1, 12.1],
  ].map((curve) => curve.map(Real.log)),
};

export function sharesOf(cloud: Mixture): number[] {
  const dustAt = (heat: number) => solidsOf(cloud, heat).dust;
  const rock = dustAt(READ_AT.rock);
  const wet = dustAt(READ_AT.wet);
  return [rock / 2, rock / 2, wet - dustAt(READ_AT.dry), dustAt(READ_AT.cold) - wet];
}

const PLAIN = sharesOf(SUN_MIXTURE);

export const plainSharesOf = (metals: number) => PLAIN.map((share) => share * Real.pow(10, metals));

export function lay(bed: Bed, cell: number, into: Lying): Lying {
  const kinds = into.kinds.length;
  const cells = bed.rows.length / (kinds + 1);
  for (let kind = 0; kind < kinds; kind++) {
    into.kinds[kind] = bed.rows[kind * cells + cell];
  }
  into.large = bed.rows[kinds * cells + cell];
  return into;
}

export function keptOf(last: Bed | undefined, now: Bed, memory: number): Bed {
  if (last === undefined) {
    return now;
  }
  const part = 1 - Real.pow(last.time / now.time, 1 / memory);
  const then = last.rows;
  return {
    time: now.time,
    rows: now.rows.map((value, at) => then[at] + part * (value - then[at])),
  };
}

export const freshOf = (shares: number[], turn: number): Lying => ({
  turn,
  kinds: Float64Array.from(shares),
  large: Real.log(FRESH),
});

export function vapourMostOf(heat: number, turn: number): number {
  const pressure = Real.exp(VAPOUR.level - VAPOUR.slope / heat);
  const density = (pressure * VAPOUR.weight * DALTON) / (BOLTZMANN * heat);
  const squared = (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);
  return (density * Math.sqrt(2 * Math.PI) * Math.sqrt(squared)) / turn;
}

function fortiethOf(value: number): number {
  const fourth = value * value * value * value;
  const eighth = fourth * fourth;
  const squared = eighth * eighth;
  return squared * squared * eighth;
}

export function frozenOf(kind: number, heat: number, turn: number, lying: number): number {
  if (kind === ICES) {
    return heat <= COLD ? 1 : 0;
  }
  if (kind === WATER) {
    const most = vapourMostOf(heat, turn);
    return lying > most ? 1 - most / lying : 0;
  }
  return 1 / (1 + fortiethOf(heat / ROCK.heats[kind]));
}

function climbOf(kind: number, heat: number, frozen: number): number {
  if (kind === ICES || frozen === 0) {
    return 0;
  }
  return kind === WATER
    ? (frozen - 1) * (VAPOUR.slope / heat - 0.5)
    : -ROCK.steep * frozen * (1 - frozen);
}

export function grainedOf(heat: number, large: number, into: Opacity): Opacity {
  const { heats, sizes, curves } = GRAINED;
  const warm = Real.log(heat);
  let at = 1;
  while (at < heats.length - 1 && heats[at] <= warm) {
    at++;
  }
  const apart = heats[at] - heats[at - 1];
  const along = Math.max(0, Math.min(1, (warm - heats[at - 1]) / apart));
  const grown = Math.max(0, Math.min(1, (large - sizes[0]) / (sizes[1] - sizes[0])));
  const [fine, coarse] = curves;
  const low = fine[at - 1] + grown * (coarse[at - 1] - fine[at - 1]);
  const high = fine[at] + grown * (coarse[at] - fine[at]);
  into.opacity = Real.exp(low + along * (high - low) - Math.max(0, large - sizes[1]) / 2);
  into.climb = along > 0 && along < 1 ? (high - low) / apart : 0;
  return into;
}

export function opaqueOf(lying: Lying): Opaque {
  const [grained, told] = [
    { opacity: 0, climb: 0 },
    { opacity: 0, climb: 0 },
  ];
  return (heat, surface) => {
    const { turn, kinds, large } = lying;
    let dust = 0;
    let climbing = 0;
    for (let kind = 0; kind < kinds.length; kind++) {
      const frozen = frozenOf(kind, heat, turn, kinds[kind] * surface);
      dust += frozen * kinds[kind];
      climbing += climbOf(kind, heat, frozen) * kinds[kind];
    }
    grainedOf(heat, large, grained);
    told.opacity = grained.opacity * dust;
    told.climb = grained.climb + (dust > 0 ? climbing / dust : 0);
    if (!(told.opacity > MOLECULES)) {
      [told.opacity, told.climb] = [MOLECULES, 0];
    }
    return told;
  };
}
