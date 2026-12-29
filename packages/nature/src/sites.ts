import type { Cloud } from "./cloud.ts";
import { frozenHeat } from "./physics.ts";
import {
  type Beacon,
  type Chronicle,
  type Leg,
  recordOf,
  starlightAt,
  steadyShine,
  widening,
} from "./record.ts";
import type { Ledger } from "./redox.ts";
import type { Misses } from "./solve.ts";
import { trim } from "./trims.ts";
import type { Before, Inner, Physics, Pull } from "./types.ts";
import type { Carried, Course } from "./water.ts";

export interface Past {
  star: Pick<Physics, "mass" | "glow">;
  distance: number;
  peak: number;
  lent: number;
  young: boolean;
}

export interface Site {
  star: Physics;
  distance: number;
  around: Physics;
  orbit: number;
  lent: number;
  stretch: number;
  tied: boolean;
  detail: number;
  lean?: number;
  past: Past | null;
  course?: Course | undefined;
  record?: Chronicle | undefined;
  hard?: number | undefined;
  pulls?: Pull[] | undefined;
  cloud?: Cloud | undefined;
  hot?: boolean;
  brought?: Brought | undefined;
}

export interface Leaving extends Carried {
  airy: boolean;
  carbon: number;
  fled: number[];
  ledger: Ledger;
  inner: Inner | null;
}

export interface Brought extends Leaving {
  before: Before[];
  misses: Misses;
}

export interface Posted extends Site {
  record: Chronicle;
}

export function turningAs(free: number | null): Leg["spin"] {
  const day = free === null ? null : trim(free);
  return day === null ? null : () => day;
}

export function stillOf(
  { star, distance, lent, stretch, tied, lean }: Omit<Site, "record" | "detail">,
  year: number,
  free: number | null = null,
  beacons: Beacon[] = [{ glow: () => 4 * Math.PI * lent, far: () => 1, slant: 0 }],
): Chronicle {
  const shine = steadyShine(star.glow, star.mass, star.heat, star.metals);
  return recordOf(shine, [], {
    distance: widening(distance, shine, star.age),
    stretch: () => stretch,
    year: () => year,
    month: null,
    spin: turningAs(free),
    lean: () => lean ?? 0,
    lock: tied ? () => 1 : null,
    kept: false,
    beacons,
    swing: null,
  });
}

interface Ride {
  month: (time: number) => number;
  flat: (time: number) => boolean;
  beacon: Beacon;
}

export function ridden(host: Chronicle, { month, flat, beacon }: Ride): Chronicle {
  return {
    ...host,
    legs: host.legs.map((leg) => ({
      ...leg,
      month,
      spin: null,
      lean: (time) => (leg.lock !== null || flat(time) ? 0 : leg.lean(time)),
      lock: null,
      kept: false,
      beacons: [...leg.beacons, beacon],
    })),
  };
}

export function facingOf(record: Chronicle): Chronicle {
  const faced = (leg: Leg): Leg => (leg.lock === null ? leg : { ...leg, lock: () => 1 });
  return { ...record, legs: record.legs.map(faced) };
}

export function groundOf(record: Chronicle): (time: number) => number {
  return (time) => frozenHeat(starlightAt(record, time), record.shine(time).hue);
}
