import { CUTS, SIZES, WIDTHS } from "./grid.ts";
import {
  HYDRATE_HELD,
  hydrateVapor,
  liquidDense,
  mostCap,
  type Phase,
  POINTS,
  vaporAt,
} from "./phases.ts";
import {
  aloftIn,
  type Climate,
  EARTH_GRAVITY,
  groundOf,
  HALF_BASINS,
  ICE_CONDUCT,
  ICE_DENSE,
  type Volatiles,
} from "./physics.ts";
import * as Real from "./real.ts";
import { GASES, type Gas } from "./types.ts";

export interface Lying {
  gas: Gas;
  column: number;
  partial: number;
  vapor: number;
  phase: Exclude<Phase, "gas"> | "clathrate";
  most: number;
  sinks: number;
}

export interface Filled {
  full: number;
  part: number;
  inner: number;
  shares: number[];
  under: number;
}

const WATER = GASES.indexOf("water");
const CARBON = GASES.indexOf("carbon dioxide");
const ICE_THAWS = 273.15;
const LEAST = 1e-9;
export const LEAST_COVER = 1e-3;
export const CAPPED = 0.1;

function cageLeft({ stock, sunk, pull }: Volatiles): number {
  return Math.max(0, HYDRATE_HELD * stock[WATER] - (sunk ?? 0)) / pull;
}

function cagedIn(wet: number | null | undefined, cold: number): boolean {
  return typeof wet === "number" && hydrateVapor(wet) < vaporAt(CARBON, cold);
}

export function sealedUnder(layer: number, ground: number, flow: number, pull: number): boolean {
  const thawed = (ICE_CONDUCT * Real.log(ICE_THAWS / ground)) / flow;
  const shell = Math.min(layer, thawed);
  return ICE_DENSE * pull * shell >= vaporAt(CARBON, ICE_THAWS);
}

export function lyingOf(
  given: Volatiles,
  climate: Climate,
  cold: number,
  flow: number,
  sealed: boolean,
): Lying[] {
  const found: Lying[] = [];
  if (!Number.isFinite(cold)) {
    return found;
  }
  const aloft = aloftIn(given.stock, cold, given.wet);
  for (let index = 0; index < GASES.length; index++) {
    const stock = given.stock[index];
    const points = POINTS[GASES[index]];
    if (index === WATER || !(stock > 0) || points === null) {
      continue;
    }
    const partial = climate.air > 0 ? (climate.gases[index] ?? 0) * climate.air : aloft[index];
    if (stock - partial <= LEAST * stock) {
      continue;
    }
    const gas = GASES[index];
    const column = groundOf(given, index, partial) / given.pull;
    if (index === CARBON && cagedIn(given.wet, cold)) {
      found.push({
        gas,
        column,
        partial,
        vapor: 0,
        phase: "clathrate",
        most: Number.POSITIVE_INFINITY,
        sinks: 0,
      });
      continue;
    }
    const phase = cold < points.triple[0] ? "ice" : "liquid";
    const most =
      phase === "ice"
        ? mostCap(gas, cold, climate.air, given.pull, flow)
        : (HALF_BASINS * EARTH_GRAVITY * liquidDense(gas)) / given.pull;
    found.push({
      gas,
      column,
      partial,
      vapor: aloft[index],
      phase,
      most,
      sinks: index === CARBON && sealed ? cageLeft(given) : 0,
    });
  }
  return found;
}

export function coldestBands(heats: ArrayLike<number>, facing: boolean): number[] {
  const count = heats.length;
  let found = 0;
  let least = Number.POSITIVE_INFINITY;
  for (let band = 0; band < (facing ? count : count / 2); band++) {
    const heat = facing ? heats[band] : (heats[band] + heats[count - 1 - band]) / 2;
    if (heat < least) {
      least = heat;
      found = band;
    }
  }
  return facing ? [found] : [found, count - 1 - found];
}

export function groupedBands(heats: ArrayLike<number>, facing: boolean): number[][] {
  const count = heats.length;
  const groups: number[][] = [];
  for (let band = 0; band < (facing ? count : count / 2); band++) {
    groups.push(facing ? [band] : [band, count - 1 - band]);
  }
  const heatOf = (group: number[]) =>
    group.reduce((sum, band) => sum + heats[band], 0) / group.length;
  return groups.sort((left, right) => heatOf(left) - heatOf(right));
}

export function filledOf(
  groups: number[][],
  { column, most, phase, sinks }: Pick<Lying, "column" | "most" | "phase" | "sinks">,
  cool = groups.length,
): Filled {
  const shares = new Array<number>(groups.length * groups[0].length).fill(0);
  const sizes = groups.map(
    (group) => group.reduce((sum, band) => sum + SIZES[band], 0) / group.length,
  );
  const room = sizes.map((size) => most * size);
  let left = column * groups.length;
  const inner =
    phase === "ice" && most > 0 ? Math.min(1, Math.max(LEAST_COVER, left / room[0])) : 1;
  const lay = (group: number[], share: number) => {
    for (const band of group) {
      shares[band] = share;
    }
  };
  let reach = CAPPED * groups.length;
  let capped = 0;
  for (let at = 0; at < Math.max(1, cool) && reach > 0; at++) {
    capped += room[at] * Math.min(1, reach / sizes[at]);
    reach -= sizes[at];
  }
  const stays = phase === "liquid" && sinks > 0 ? 0 : capped;
  const under = Math.min(sinks, Math.max(0, left - stays) / groups.length);
  left -= under * groups.length;
  lay(groups[0], stays === 0 && left <= 0 ? 0 : inner);
  left -= room[0];
  let full = 1;
  let part = 0;
  while (full < groups.length && left > LEAST * column * groups.length && part === 0) {
    const share = Math.min(1, left / room[full]);
    lay(groups[full], share);
    left -= room[full];
    if (share < 1) {
      part = share;
    } else {
      full += 1;
    }
  }
  return { full, part, inner, shares, under };
}

export function spansOf(shares: ArrayLike<number>): number[] {
  const count = shares.length;
  const spans: number[] = [];
  for (let band = 0; band < count; band++) {
    const share = shares[band];
    if (!(share > 0)) {
      continue;
    }
    const below = band === 0 || shares[band - 1] >= share;
    const above = band === count - 1 || shares[band + 1] >= share;
    const width = WIDTHS[band];
    const low = CUTS[band];
    const spare = (1 - share) * width;
    const from = below ? low : above ? low + spare : low + spare / 2;
    const to = above && !below ? CUTS[band + 1] : from + share * width;
    if (spans.length > 0 && Math.abs(spans[spans.length - 1] - from) < 1e-9) {
      spans[spans.length - 1] = to;
    } else {
      spans.push(from, to);
    }
  }
  return spans;
}

export function shineOf(rime: { shares: number[]; shine: number } | null): number {
  if (rime === null) {
    return 1;
  }
  const covered =
    rime.shares.reduce((sum, share, band) => sum + share * SIZES[band], 0) / rime.shares.length;
  return 1 - covered * (1 - rime.shine);
}
