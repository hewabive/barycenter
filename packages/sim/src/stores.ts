import { liquidDense, mostCap, type Phase, POINTS } from "./phases.ts";
import {
  aloftIn,
  type Climate,
  EARTH_GRAVITY,
  groundOf,
  HALF_BASINS,
  type Volatiles,
} from "./physics.ts";
import { GASES, type Gas } from "./types.ts";

export interface Lying {
  gas: Gas;
  column: number;
  partial: number;
  vapor: number;
  phase: Exclude<Phase, "gas">;
  most: number;
  sinks: boolean;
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
const SINKING_SHELL = 300;
const LEAST = 1e-9;
export const LEAST_COVER = 1e-3;

export function lyingOf(
  given: Volatiles,
  climate: Climate,
  cold: number,
  flow: number,
  shell: number,
): Lying[] {
  const found: Lying[] = [];
  if (!Number.isFinite(cold)) {
    return found;
  }
  const aloft = aloftIn(given.stock, cold);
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
    const phase = cold < points.triple[0] ? "ice" : "liquid";
    const most =
      phase === "ice"
        ? mostCap(gas, cold, climate.air, given.pull, flow)
        : (HALF_BASINS * EARTH_GRAVITY * liquidDense(gas)) / given.pull;
    const column = groundOf(given, index, partial) / given.pull;
    const vapor = aloft[index];
    const sinks = index === CARBON && shell >= SINKING_SHELL;
    found.push({ gas, column, partial, vapor, phase, most, sinks });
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
): Filled {
  const shares = new Array<number>(groups.length * groups[0].length).fill(0);
  let left = column * groups.length;
  const inner = phase === "ice" && most > 0 ? Math.min(1, Math.max(LEAST_COVER, left / most)) : 1;
  const lay = (group: number[], share: number) => {
    for (const band of group) {
      shares[band] = share;
    }
  };
  lay(groups[0], inner);
  left -= most;
  let full = 1;
  let part = 0;
  while (!sinks && full < groups.length && left > 0 && part === 0) {
    const share = Math.min(1, left / most);
    lay(groups[full], share);
    left -= most;
    if (share < 1) {
      part = share;
    } else {
      full += 1;
    }
  }
  return { full, part, inner, shares, under: sinks ? Math.max(0, left) / groups.length : 0 };
}

export function spansOf(shares: ArrayLike<number>): number[] {
  const count = shares.length;
  const width = 2 / count;
  const spans: number[] = [];
  for (let band = 0; band < count; band++) {
    const share = shares[band];
    if (!(share > 0)) {
      continue;
    }
    const below = band === 0 || shares[band - 1] >= share;
    const above = band === count - 1 || shares[band + 1] >= share;
    const low = -1 + band * width;
    const spare = (1 - share) * width;
    const from = below ? low : above ? low + spare : low + spare / 2;
    const to = from + share * width;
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
  const covered = rime.shares.reduce((sum, share) => sum + share, 0) / rime.shares.length;
  return 1 - covered * (1 - rime.shine);
}
