import { GAS_COOLINGS } from "../src/coolings.ts";
import {
  balanceHeat,
  EARTH_MASS,
  JUPITER_MASS,
  type Physics,
  type Sketch,
  starborn,
  wrapped,
} from "../src/index.ts";
import { gasAlbedo, RAINY_MASS } from "../src/physics.ts";
import { countOf, type Tally } from "./rows.ts";

export type Untracked = "light" | "full";

export type Tracked = Pick<Physics, "mass" | "gas" | "ice"> & { lit: number };

type Axis = { from: number; step: number; count: number };

const READS = ["read", "light", "full"] as const;

export const trackedKey = (read: (typeof READS)[number]) => `tracked-${read}`;

function lowOf({ from, step, count }: Axis, value: number): number {
  const place = Math.max(0, Math.min(count - 1, (value - from) / step));
  return Math.min(count - 2, Math.floor(place));
}

function litOf({ mass, light }: Physics): number {
  return balanceHeat(4 * Math.PI * light, 1, gasAlbedo(mass));
}

export function untrackedOf({ mass, gas, ice, lit }: Tracked): Untracked[] {
  const { axes, holds } = GAS_COOLINGS;
  const heavy = Math.log(mass / EARTH_MASS);
  const one = lowOf(axes.mass, heavy);
  const two = lowOf(axes.lit, Math.log(lit));
  const most = lowOf(axes.gas, Math.log(gas / (1 - gas))) + 1;
  const icy = gas < 1 && ice > 0 ? [0, 1] : [0];
  const least = Math.min(
    ...[one, one + 1].flatMap((at) =>
      [two, two + 1].flatMap((lights) =>
        icy.map((ices) => holds[at][lights * axes.ice.count + ices]),
      ),
    ),
  );
  return [
    ...(heavy < axes.mass.from ? ["light" as const] : []),
    ...(most >= least ? ["full" as const] : []),
  ];
}

export function trackedEmpty(): Tally {
  return Object.fromEntries(READS.map((read) => [trackedKey(read), 0]));
}

export function trackedCount({ bodies }: Sketch, tally: Tally): void {
  for (const { physics } of bodies) {
    if (starborn(physics) || !wrapped(physics) || physics.mass >= RAINY_MASS[1] * JUPITER_MASS) {
      continue;
    }
    for (const read of ["read" as const, ...untrackedOf({ ...physics, lit: litOf(physics) })]) {
      tally[trackedKey(read)] += 1;
    }
  }
}

export function trackedSheet(tally: Tally): string[] {
  return [
    "Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.",
    "",
    "| Planets | Number |",
    "| --- | ---: |",
    `| read from the table | ${countOf(trackedKey("read"), tally)} |`,
    `| lighter than its lightest | ${countOf(trackedKey("light"), tally)} |`,
    `| next to a share of gas at which the full track finds no width | ${countOf(trackedKey("full"), tally)} |`,
    "",
  ];
}
