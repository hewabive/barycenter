import type { Body, Physics } from "../src/index.ts";

export const DETAIL_SYSTEMS = 200;
export const DETAILS = [1, 2, 4];
export const APART_HEAT = 5;
export const APART_AIR = 2;
export const AIR_LEAST = 1;
export const SETTLING = 0.5;
export const UNSETTLED_HEAT = 5;

export interface Read {
  seed: number;
  name: string;
  kind: string;
  heat: number;
  air: number;
}

export type Reads = Map<string, Read>;

export interface Lens {
  classOf: (physics: Physics) => string;
  starborn: (physics: Physics) => boolean;
  wrapped: (physics: Physics) => boolean;
}

export interface Sets {
  bodies: Set<string>;
  lone: Set<string>;
  heat: Set<string>;
  class: Set<string>;
  unsettled: Set<string> | null;
}

export const SPLITS = ["heat", "class", "unsettled"] as const;

export type Split = (typeof SPLITS)[number];

export interface Moved {
  entered: string[];
  left: string[];
}

export function keyOf(seed: number, name: string): string {
  return `${seed} ${name}`;
}

export function readsOf(
  bodies: Pick<Body, "name" | "physics">[],
  seed: number,
  lens: Lens,
): Read[] {
  return bodies
    .filter(({ physics }) => !lens.starborn(physics) && !lens.wrapped(physics))
    .map(({ name, physics }) => ({
      seed,
      name,
      kind: lens.classOf(physics),
      heat: physics.heat,
      air: physics.air,
    }));
}

export function keyedOf(reads: Read[]): Reads {
  return new Map(reads.map((read) => [keyOf(read.seed, read.name), read]));
}

export function heatApart(one: Read, two: Read): boolean {
  return Math.abs(one.heat - two.heat) > APART_HEAT;
}

export function airApart(one: Read, two: Read): boolean {
  const [low, high] = [one.air, two.air]
    .map((air) => Math.max(air, AIR_LEAST))
    .sort((left, right) => left - right);
  return high > APART_AIR * low;
}

export function unsettledOf(first: Read, second: Read, third: Read | undefined): boolean {
  if (third === undefined || third.kind !== second.kind) {
    return true;
  }
  const late = Math.abs(third.heat - second.heat);
  return late > UNSETTLED_HEAT && late > SETTLING * Math.abs(second.heat - first.heat);
}

export function setsOf([first, second, third]: Reads[]): Sets {
  const keys = new Set([...first.keys(), ...second.keys()]);
  const bodies = new Set([...keys].filter((key) => first.has(key) && second.has(key)));
  const kept = (holds: (one: Read, two: Read) => boolean) =>
    new Set([...bodies].filter((key) => holds(first.get(key) as Read, second.get(key) as Read)));
  return {
    bodies,
    lone: new Set([...keys].filter((key) => !bodies.has(key))),
    heat: kept(heatApart),
    class: kept((one, two) => one.kind !== two.kind),
    unsettled:
      third === undefined
        ? null
        : kept((one, two) => unsettledOf(one, two, third.get(keyOf(two.seed, two.name)))),
  };
}

export function movedOf(before: Set<string>, after: Set<string>): Moved {
  return {
    entered: [...after].filter((key) => !before.has(key)),
    left: [...before].filter((key) => !after.has(key)),
  };
}

export interface Change {
  key: string;
  one: Read;
  two: Read;
}

export interface Changes {
  both: number;
  one: string[];
  two: string[];
  class: Change[];
  heat: Change[];
  air: Change[];
}

export function changesOf(one: Reads, two: Reads): Changes {
  const both = [...one.keys()].filter((key) => two.has(key));
  const paired = both.map((key) => ({ key, one: one.get(key) as Read, two: two.get(key) as Read }));
  return {
    both: both.length,
    one: [...one.keys()].filter((key) => !two.has(key)),
    two: [...two.keys()].filter((key) => !one.has(key)),
    class: paired.filter((change) => change.one.kind !== change.two.kind),
    heat: paired.filter((change) => heatApart(change.one, change.two)),
    air: paired.filter((change) => airApart(change.one, change.two)),
  };
}
