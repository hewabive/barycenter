import type { Lantern, Sky } from "./bands.ts";
import { trim } from "./digits.ts";
import { hardOf, ionizingOf, shiningGlare, type Ultraviolet, windOf } from "./glare.ts";
import { lightAt } from "./physics.ts";
import * as Real from "./real.ts";

export interface Shine {
  glow: number;
  mass: number;
  heat: number;
  hue: number;
  hard: number;
  ionizing: number;
  wind: number;
  ultraviolet: () => Ultraviolet;
}

export interface Beacon {
  glow: (time: number) => number;
  far: (time: number) => number;
  slant: number | null;
}

export type Happening = "laid" | "held" | "slips" | "kept" | "freed" | "swings";

export interface Ends {
  least: number;
  most: number;
}

export interface Swinging {
  oval: (time: number) => number;
  ends: (time: number) => Ends;
}

export interface Path {
  distance: (time: number) => number;
  stretch: (time: number) => number;
  year: (time: number) => number;
  month: ((time: number) => number) | null;
  spin: ((time: number) => number) | null;
  lean: (time: number) => number;
  lock: ((time: number) => number) | null;
  kept: boolean;
  beacons: Beacon[];
  swing: Swinging | null;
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

const EVE = 1e-3;
export const APART = 0.5 * EVE;
const OVAL_STEP = 0.005;

export function eventful(at: number): number[] {
  return at > 0 && at < Number.POSITIVE_INFINITY ? [at * (1 - EVE), at] : [];
}

export function afterward(at: number): number[] {
  return at > 0 && at < Number.POSITIVE_INFINITY ? [at, at * (1 + EVE)] : [];
}

export function recordOf(shine: (time: number) => Shine, marks: number[], path: Path): Chronicle {
  return { shine, marks, legs: [{ ...path, from: 0, what: "laid" }] };
}

export function standing(distance: number, year: number): Path {
  return {
    distance: () => distance,
    stretch: () => 0,
    year: () => year,
    month: null,
    spin: null,
    lean: () => 0,
    lock: null,
    kept: false,
    beacons: [],
    swing: null,
  };
}

export function legAt({ legs }: Chronicle, time: number): Leg {
  let at = legs.length - 1;
  while (at > 0 && legs[at].from >= time) {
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
  const before = record.legs.filter((leg) => leg.from < from);
  const after = record.legs.filter((leg) => leg.from > from);
  const begun = record.legs.findLast((leg) => leg.from <= from) ?? record.legs[0];
  const opened = { ...begun, ...change, from, what };
  return {
    ...record,
    marks: [...record.marks, ...freshIn(record, afterward(from))],
    legs: [...before, opened, ...after.map((leg) => ({ ...leg, ...change }))],
  };
}

function freshIn(record: Chronicle, marks: number[]): number[] {
  return marks.filter((mark) =>
    record.marks.every((known) => Math.abs(known - mark) > APART * mark),
  );
}

export function spunAs(record: Chronicle, spin: Path["spin"], marks: number[] = []): Chronicle {
  const fresh = freshIn(record, marks);
  return {
    ...record,
    marks: fresh.length === 0 ? record.marks : [...record.marks, ...fresh],
    legs: record.legs.map((leg) => ({ ...leg, spin })),
  };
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

export function gainOf(from: number, to: number): number {
  return Math.sqrt((1 - Real.pow(from, 2)) / (1 - Real.pow(to, 2)));
}

export function peakAt(record: Chronicle, time: number): number {
  const { stretch, swing } = legAt(record, time);
  return swing === null ? 1 : gainOf(stretch(time), swing.ends(time).most);
}

export function leaned(...leans: number[]): number {
  const turned = leans.reduce((part, lean) => part * (1.5 * Real.pow(Real.cos(lean), 2) - 0.5), 1);
  return Real.acos(Math.sqrt(Math.max(0, Math.min(1, (2 * turned + 1) / 3))));
}

function lanternsAt(beacons: Beacon[], time: number, lean: number): Lantern[] {
  const lights = beacons.map(({ glow, far }) => lightAt(glow(time), far(time)));
  const whole = lights.reduce((sum, light) => sum + light, 0);
  return whole > 0
    ? beacons.map(({ slant }, at) => ({
        share: lights[at] / whole,
        lean: slant === null ? 0 : leaned(lean, slant),
      }))
    : [];
}

export function skyAt(record: Chronicle, time: number, alone: number): Sky {
  const {
    lock: lockAt,
    kept,
    stretch,
    lean: leanAt,
    year: yearAt,
    month,
    spin,
    beacons,
  } = legAt(record, time);
  const year = yearAt(time);
  const lock = lockAt === null ? null : trim(lockAt(time));
  const lean = lock === null ? leanAt(time) : 0;
  const lanterns = lanternsAt(beacons, time, lock === 1 ? Math.PI / 2 : lean);
  return {
    lean,
    stretch: lock === null ? stretch(time) : Math.round(stretch(time) / OVAL_STEP) * OVAL_STEP,
    year,
    day: lock === null ? ((kept ? null : spin)?.(time) ?? month?.(time) ?? alone) : year / lock,
    facing: lock === 1,
    ...(lanterns.length > 0 ? { lanterns } : {}),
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

export function steadyShine(
  glow: number,
  mass: number,
  heat: number,
  metals = 0,
): (time: number) => Shine {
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
      hard: hardOf(mass, time, glow, 0.5, null, metals),
      ionizing: ionizingOf(mass, time, glow, 0.5, null, metals),
      wind: windOf(mass, time, glow, 0.5, null, metals),
      ultraviolet: () => shiningGlare(mass, time, glow, 0.5, null, metals),
    };
    kept.set(time, made);
    return made;
  };
}
