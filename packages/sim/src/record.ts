import type { Sky } from "./bands.ts";
import { hardOf, shiningGlare, type Ultraviolet } from "./glare.ts";
import { lightAt } from "./physics.ts";

export interface Shine {
  glow: number;
  mass: number;
  heat: number;
  hue: number;
  hard: number;
  ultraviolet: () => Ultraviolet;
}

export interface Beacon {
  glow: (time: number) => number;
  far: (time: number) => number;
}

export type Happening = "laid" | "held";

export interface Path {
  distance: (time: number) => number;
  stretch: (time: number) => number;
  year: (time: number) => number;
  month: ((time: number) => number) | null;
  lean: (time: number) => number;
  facing: (time: number) => boolean;
  beacons: Beacon[];
}

export interface Leg extends Path {
  from: number;
  what: Happening;
}

export interface Chronicle {
  shine: (time: number) => Shine;
  marks: number[];
  legs: Leg[];
}

export function recordOf(
  shine: (time: number) => Shine,
  marks: number[],
  path: Path,
  what: Happening = "laid",
): Chronicle {
  return { shine, marks, legs: [{ ...path, from: 0, what }] };
}

export function standing(distance: number, year: number): Path {
  return {
    distance: () => distance,
    stretch: () => 0,
    year: () => year,
    month: null,
    lean: () => 0,
    facing: () => false,
    beacons: [],
  };
}

export function legAt({ legs }: Chronicle, time: number): Leg {
  let at = legs.length - 1;
  while (at > 0 && legs[at].from > time) {
    at -= 1;
  }
  return legs[at];
}

export function changedAt(
  record: Chronicle,
  from: number,
  what: Happening,
  change: Partial<Path>,
): Chronicle {
  const kept = record.legs.filter((leg) => leg.from < from);
  return { ...record, legs: [...kept, { ...legAt(record, from), ...change, from, what }] };
}

export function distanceAt(record: Chronicle, time: number): number {
  return legAt(record, time).distance(time);
}

export function lentAt(record: Chronicle, time: number): number {
  return legAt(record, time).beacons.reduce(
    (sum, { glow, far }) => sum + lightAt(glow(time), far(time)),
    0,
  );
}

export function starlightAt(record: Chronicle, time: number): number {
  return lightAt(record.shine(time).glow, distanceAt(record, time)) + lentAt(record, time);
}

export function skyAt(
  record: Chronicle,
  time: number,
  spin: number | null,
  alone: number,
  facing = legAt(record, time).facing(time),
): Sky {
  const leg = legAt(record, time);
  const year = leg.year(time);
  return {
    lean: facing ? 0 : leg.lean(time),
    stretch: leg.stretch(time),
    year,
    day: facing ? year : (spin ?? leg.month?.(time) ?? alone),
    facing,
  };
}

export function widening(
  distance: number,
  shine: (time: number) => Shine,
  age: number,
): (time: number) => number {
  const held = distance * shine(age).mass;
  return (time) => held / shine(time).mass;
}

export function steadyShine(glow: number, mass: number, heat: number): (time: number) => Shine {
  const kept = new Map<number, Shine>();
  return (time) => {
    const known = kept.get(time);
    if (known !== undefined) {
      return known;
    }
    const made = {
      glow,
      mass,
      heat,
      hue: heat,
      hard: hardOf(mass, time, glow),
      ultraviolet: () => shiningGlare(mass, time, glow),
    };
    kept.set(time, made);
    return made;
  };
}
