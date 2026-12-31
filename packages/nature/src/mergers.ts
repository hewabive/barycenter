import { climbBy, gasWith, levelsOf } from "./growth.ts";
import type { Lot } from "./lots.ts";
import { litReach } from "./physics.ts";
import { distanceAt, legAt, lentAt } from "./record.ts";
import { shaped } from "./shaped.ts";
import type { Brought, Leaving, Posted } from "./sites.ts";
import { MISSES } from "./solve.ts";
import type { Before, Physics } from "./types.ts";
import type { Course } from "./water.ts";

interface Merger {
  share: number;
  from: number;
  until: number | null;
  first: boolean;
  struck: number | undefined;
}

interface Made {
  lot: Lot;
  share: number;
  course: Course;
}

type Coursed = Posted & { course: Course };

function mergersOf(course: Course, age: number): Merger[] {
  const reached = course.airborne ? [] : levelsOf(course).filter(({ time }) => time <= age);
  return reached.map(({ time, mass, struck }, at) => ({
    share: mass,
    from: time,
    until: reached[at + 1]?.time ?? null,
    first: at === 0,
    struck,
  }));
}

function wholeBy(lot: Lot, course: Course, { share, from, first, struck }: Merger): Made {
  if (first && share === 1) {
    return { lot, share, course };
  }
  const { levels: _, climb, ...own } = course;
  const grown = first && climb !== undefined ? { climb: climbBy(climb, levelsOf(course)[0]) } : {};
  const isTold = levelsOf(course).some((level) => level.struck !== undefined);
  const brought = struck ?? (first && isTold ? 0 : lot.struck);
  return {
    lot: {
      ...lot,
      mass: lot.mass * share,
      gas: gasWith(lot.gas, course, share),
      ...(brought === undefined ? {} : { struck: brought }),
    },
    share: 1,
    course: { ...own, done: from, ...(first ? grown : { born: from }) },
  };
}

export function madeBy(lot: Lot, course: Course, age: number, share: number): Made {
  const last = mergersOf(course, age).at(-1);
  return last === undefined ? { lot, share, course } : wholeBy(lot, course, last);
}

function siteAt(site: Coursed, from: number, time: number): Coursed {
  const { record, star } = site;
  const leg = legAt(record, time);
  const stretch = leg.stretch(time);
  const tied = leg.lock !== null;
  const distance = distanceAt(record, time);
  const { mass, glow } = record.shine(time);
  return {
    ...site,
    star: { ...star, age: time, mass, glow },
    distance,
    orbit: distance / litReach(1, stretch),
    stretch,
    lent: lentAt(record, time),
    past: null,
    tied,
    pulls: tied ? site.pulls?.filter(({ since }) => since >= from && since <= time) : undefined,
  };
}

function beforeOf(
  { mass, lost, radius, whole, vent, grounds }: Physics,
  { airy }: Leaving,
  from: number,
  until: number,
): Before {
  return {
    done: from,
    frozen: Math.min(whole?.frozen ?? from, until),
    mass: whole?.mass ?? mass + lost,
    radius: whole?.radius ?? radius,
    past: airy ? (vent?.past ?? []) : [],
    ...(grounds === undefined ? {} : { grounds }),
  };
}

export function merged(
  lot: Lot,
  site: Coursed,
  share: number,
  fed: number,
  followed: boolean,
): Physics {
  const { course, star } = site;
  const { age } = star;
  let brought: Brought | undefined;
  for (const merger of mergersOf(course, age)) {
    const { from, until } = merger;
    if (until === null) {
      break;
    }
    const made = wholeBy(lot, course, merger);
    const left: Leaving[] = [];
    const physics = shaped(
      made.lot,
      { ...siteAt(site, from, until), course: made.course, brought },
      made.share,
      0,
      null,
      followed,
      (leaving) => left.push(leaving),
    );
    const [leaving] = left;
    brought = {
      ...leaving,
      before: [...(brought?.before ?? []), beforeOf(physics, leaving, from, until)],
      misses: physics[MISSES] ?? new Set(),
    };
  }
  const made = madeBy(lot, course, age, share);
  const { tied, pulls } = site;
  const last = {
    ...site,
    course: made.course,
    brought,
    pulls: tied ? pulls?.filter(({ since }) => since >= made.course.done) : undefined,
  };
  return shaped(made.lot, last, made.share, fed, null, followed);
}
