import type {
  GatheredBody,
  GatheredFate,
  GatheredPoint,
  GatheringRecord,
} from "@barycenter/nature";
import { EARTH_MASS, SUN_MASS } from "@barycenter/nature";
import type { Choice } from "./choice.ts";
import { counted } from "./figures.ts";

export type Make = "solid" | "wrapped" | "gas";

export type Names = ReadonlyMap<number, string> | null;

export interface Dot {
  id: number;
  orbit: number;
  stretch: number;
  mass: number;
  make: Make;
  left: number;
  going: "thrown" | "fell" | "joined" | null;
  name: string | null;
}

export interface Tally {
  bodies: number;
  joined: number;
  thrown: number;
  fell: number;
  lost: number;
  forming: number;
}

export type Standing = "listed" | "forming" | "gone";

export interface Story {
  zone: GatheringRecord;
  names: Names;
  first: number;
  gasless: number;
  orbits: [low: number, high: number];
  masses: [low: number, high: number];
}

const GASLESS = 0.6;
const FIRST = { least: 1e-5, most: 0.5 };
const WRAPPED = 0.01;
const LEAVING = 0.035;
const ROOM = 1.5;
const LEAST = 0.005 * EARTH_MASS;
const FLOOR = 1e-4 * EARTH_MASS;

const massOf = ({ solids, gas }: GatheredPoint) => solids + gas;
const mixed = (from: number, to: number, share: number) =>
  from > 0 && to > 0 ? from * (to / from) ** share : from + (to - from) * share;

export function timeAt({ first, gasless, zone: { end, age } }: Story, share: number): number {
  if (share >= 1) {
    return age;
  }
  return share <= gasless
    ? mixed(first, Math.min(end, age), share / gasless)
    : mixed(end, age, (share - gasless) / (1 - gasless));
}

export function shareAt({ first, gasless, zone: { end, age } }: Story, time: number): number {
  if (time > age) {
    return Number.POSITIVE_INFINITY;
  }
  const along = (low: number, high: number) =>
    Math.max(0, Math.log(time / low) / Math.log(high / low));
  return time <= end
    ? gasless * along(first, Math.min(end, age))
    : gasless + (1 - gasless) * along(end, age);
}

function pointAt({ points }: GatheredBody, time: number): GatheredPoint {
  let [low, high] = [0, points.length - 1];
  if (time >= points[high].time) {
    return points[high];
  }
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (points[middle].time <= time) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const [from, to] = [points[low], points[high]];
  if (time <= from.time) {
    return from;
  }
  const share = (time - from.time) / (to.time - from.time);
  return {
    ...from,
    time,
    orbit: mixed(from.orbit, to.orbit, share),
    stretch: from.stretch + (to.stretch - from.stretch) * share,
    solids: mixed(from.solids, to.solids, share),
    gas: mixed(from.gas, to.gas, share),
  };
}

const makeOf = (point: GatheredPoint): Make =>
  point.gas > point.solids ? "gas" : point.gas > WRAPPED * massOf(point) ? "wrapped" : "solid";

const endOf = ({ fate }: GatheredBody): number =>
  "time" in fate ? fate.time : Number.POSITIVE_INFINITY;
export function standingOf(
  { fate }: GatheredBody,
  { age, prime }: GatheringRecord,
  names: Names,
): Standing {
  if (fate.kind === "listed") {
    return names === null || names.has(fate.seed) ? "listed" : age < prime ? "forming" : "gone";
  }
  return "time" in fate && fate.time > age ? "forming" : "gone";
}
const GOING: Record<GatheredFate["kind"], Dot["going"]> = {
  joined: "joined",
  thrown: "thrown",
  fallen: "fell",
  drawn: "fell",
  listed: null,
  freed: null,
  cut: null,
};

export function storyOf(zone: GatheringRecord, names: Names = null): Story {
  const points = zone.bodies.flatMap((body) => body.points);
  const orbits = points.map(({ orbit }) => orbit);
  const masses = points.map(massOf);
  const most = (values: number[]) => values.reduce((high, value) => Math.max(high, value), 0);
  const least = (values: number[]) =>
    values.reduce((low, value) => Math.min(low, value), Number.POSITIVE_INFINITY);
  const stirred = least(
    zone.bodies.flatMap(({ points }) => points.slice(1, 2)).map(({ time }) => time),
  );
  const lowest = Math.max(FLOOR, Math.min(LEAST, least(masses) / ROOM));
  const seen = least(
    zone.bodies.map(
      ({ points }) =>
        points.find((point) => massOf(point) >= lowest)?.time ?? Number.POSITIVE_INFINITY,
    ),
  );
  const last = Math.min(zone.end, zone.age);
  return {
    zone,
    names,
    first: Math.min(FIRST.most * last, Math.max(FIRST.least * last, seen > 0 ? seen : stirred)),
    gasless: zone.age > zone.end ? GASLESS : 1,
    orbits: [Math.min(least(orbits), zone.inner) / ROOM, most(orbits) * ROOM],
    masses: [lowest, most(masses) * 2 * ROOM],
  };
}

export function dotsAt(story: Story, share: number): Dot[] {
  const { zone, names } = story;
  const time = timeAt(story, share);
  const known = new Map(zone.bodies.map((body) => [body.id, body]));
  return zone.bodies.flatMap((body): Dot[] => {
    const { id, points, fate } = body;
    const end = endOf(body);
    const gone = (share - shareAt(story, end)) / LEAVING;
    const left = 1 - Math.min(1, Math.max(0, gone));
    if (
      points[0].time > time ||
      left === 0 ||
      (share >= 1 && standingOf(body, zone, names) === "gone")
    ) {
      return [];
    }
    const going = time >= end ? GOING[fate.kind] : null;
    const point = pointAt(body, time);
    const heir = going !== null && fate.kind === "joined" ? known.get(fate.into) : undefined;
    const to = heir === undefined ? point : pointAt(heir, time);
    return [
      {
        id,
        orbit: mixed(point.orbit, to.orbit, 1 - left),
        stretch: point.stretch,
        mass: mixed(massOf(point), massOf(to), 1 - left),
        make: makeOf(point),
        left,
        going,
        name: fate.kind === "listed" ? (names?.get(fate.seed) ?? null) : null,
      },
    ];
  });
}

export function talliedAt(story: Story, share: number): Tally {
  const time = timeAt(story, share);
  const tally = { bodies: 0, joined: 0, thrown: 0, fell: 0, lost: 0, forming: 0 };
  for (const body of story.zone.bodies) {
    const going = GOING[body.fate.kind];
    const standing = share < 1 ? null : standingOf(body, story.zone, story.names);
    if (body.points[0].time > time) {
      continue;
    }
    if (going !== null && time >= endOf(body)) {
      tally[going]++;
    } else if (standing === "gone") {
      tally.lost++;
    } else {
      tally.bodies++;
      tally.forming += standing === "forming" ? 1 : 0;
    }
  }
  return tally;
}

export function unformedTold({ run, layout }: Choice, unformed: number[]): string {
  if (run !== null) {
    return "The Solar System is given as it is known, so its planets have no history of forming here.";
  }
  if (layout === "empirical") {
    return "In the empirical layout planets are drawn from what is observed round other stars, so they have no history of forming.";
  }
  if (unformed.length === 0) {
    return "The model formed no planets in this system.";
  }
  const mass = unformed.reduce((sum, star) => sum + star, 0) / SUN_MASS;
  return `The model does not follow how planets form round a mass this ${mass < 1 ? "low" : "high"}, ${counted(mass, "sun")}. It places them by a rule that keeps no history.`;
}
