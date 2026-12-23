import { aloftOf, type Carried, EARTH_LAND, type Partition, stuckOf } from "./carbon.ts";
import { YEAR } from "./physics.ts";
import { pooledWith } from "./pool.ts";
import { bracketedRoot } from "./solve.ts";

export interface Shut {
  stood: number;
  brought: number;
  passing: number;
  frost: number;
  sea: Partition;
}

export interface Parted {
  aloft: number;
  over: number;
  under: number;
}

export const OPENING = 6e-5;
const EXCHANGED = 16 / YEAR;
const EXCHANGED_EARTH = 28.4;
const PARTED_CLOSE = 1e-12;

export function passingOf(face: number, span: number, weight: number, opening = OPENING): number {
  return (EXCHANGED / EXCHANGED_EARTH) * opening * face * span * weight;
}

export function sunkenOf(
  { given, molten, arced }: Pick<Carried, "given" | "molten" | "arced">,
  flooded: number,
  lidded: boolean,
): number {
  const landless = 1 - Math.min(1, (1 - flooded) / EARTH_LAND);
  return (
    flooded * molten + (lidded ? flooded : landless) * arced + landless * (given - molten - arced)
  );
}

function seaOf(
  rest: number,
  passing: number,
  { most, held, pool }: Partition,
): Omit<Parted, "aloft"> {
  if (!(rest > 0)) {
    return { over: 0, under: 0 };
  }
  if (pool !== undefined) {
    const { aloft, under } = pooledWith(rest, pool, passing);
    return { over: aloft, under };
  }
  const steep = 1 + (passing - 1) * most;
  const less = held - rest;
  const root = Math.sqrt(less * less + 4 * steep * rest * held);
  const both = less > 0 ? (2 * rest * held) / (less + root) : (root - less) / (2 * steep);
  return {
    over: (most * both * both) / (both + held),
    under: (both * ((1 - most) * both + held)) / (both + held),
  };
}

function skyOf(air: number, { frost, sea }: Shut): number {
  return Math.min(frost, aloftOf(air, { most: 1, held: 0, bound: sea.bound }));
}

export function sharedOf(whole: number, partition: Partition): Parted {
  const aloft = aloftOf(whole, partition);
  return { aloft, over: aloft, under: Math.max(0, whole - aloft - stuckOf(aloft, partition)) };
}

export function shutWithin(shut: Shut, passed: number): Shut {
  const { stood, brought, passing } = shut;
  return passed < 1
    ? { ...shut, brought: stood + (brought - stood) * passed, passing: passing * passed }
    : shut;
}

export function drawnBeside(left: number, balanced: number, drawn: number): number {
  return drawn > 0 ? (left * drawn) / (balanced + drawn) : 0;
}

export function fleeableOf(whole: number, gone: number, shut: Shut): number {
  return Math.max(0, whole - seaOf(whole + gone - shut.brought, shut.passing, shut.sea).under);
}

export function partedOf(whole: number, gone: number, shut: Shut): Parted {
  const { brought, passing, sea } = shut;
  const seaUnder = (air: number) =>
    seaOf(whole + gone - brought + passing * skyOf(air, shut), passing, sea);
  const most = fleeableOf(whole, gone, shut);
  let before = { at: 0, lack: most };
  const lackOf = (air: number) => whole - seaUnder(air).under - air;
  const air =
    most > 0
      ? bracketedRoot(lackOf, 0, most, PARTED_CLOSE * most, "root", {
          start: most,
          step: (at, lack) => {
            const next = at - (lack * (at - before.at)) / (lack - before.lack);
            before = { at, lack };
            return next;
          },
        }).value
      : 0;
  return {
    aloft: aloftOf(air, { most: 1, held: 0, bound: sea.bound }),
    over: seaUnder(air).over,
    under: Math.max(0, whole - air),
  };
}
