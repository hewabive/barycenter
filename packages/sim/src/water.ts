import { SEA_SALT } from "./bands.ts";
import {
  GRAVITY,
  holdsSteam,
  RADIATION,
  RUNAWAY,
  SUN_GLOW,
  SUN_MASS,
  XUV_GLOW,
  XUV_SATURATED,
  XUV_SHARE,
  YEAR,
} from "./physics.ts";

export interface Shine {
  glow: number;
  mass: number;
  heat: number;
  hue: number;
}

export interface Course {
  shine: (time: number) => Shine;
  marks: number[];
  done: number;
  airborne: boolean;
  dawn: number;
  born?: number;
  steam?: number;
}

export interface Grown {
  whole: number;
  mass: number;
  radius: number;
  ice: number;
  room: number;
  age: number;
  distance: (time: number) => number;
  lent: (time: number) => number;
}

export interface Then {
  time: number;
  grown: number;
  light: number;
  distance: number;
  mass: number;
  radius: number;
  water: number;
  held: number;
  worst: number;
  ceiling: number;
  hue: number;
  lent: number;
  fall: number;
  salt: number;
}

export interface Past {
  lost: number;
  nodes: Then[];
}

export interface Walk extends Past {
  times: number[];
  to: (time: number, held?: number) => void;
}

const FIRST = 1e5 * YEAR;
const NODES = 8;
const WIDTH_POWER = 1 / 3.7;
const WATER_PER_HYDROGEN = 9;
export const BARE_ICE = 260;
export const KEPT_FROZEN = 0.2;
export const ROCK_WATER_MOST = 7e-3;

export function frozenAt(course: Course): number {
  return course.done + (course.steam ?? 0);
}

export function grownShare(course: Course, time: number): number {
  if (time >= course.done) {
    return 1;
  }
  const part = Math.max(0, time / course.done);
  return course.airborne ? part ** 3 : part;
}

function feedOf(course: Course, whole: number, time: number): number {
  if (time >= course.done) {
    return 0;
  }
  const part = Math.max(0, time / course.done);
  return ((course.airborne ? 3 * part ** 2 : 1) * whole) / course.done;
}

export function fallingLight(mass: number, radius: number, feed: number): number {
  return feed > 0 ? (GRAVITY * mass * feed) / (Math.PI * radius ** 3) : 0;
}

function hardBy(time: number): number {
  if (time <= XUV_SATURATED) {
    return time;
  }
  return XUV_SATURATED * (3 - 2 * Math.sqrt(XUV_SATURATED / time));
}

export function nodesTo(age: number, marks: number[] = []): number[] {
  const nodes: number[] = [...marks.filter((mark) => mark > FIRST && mark < age), age];
  for (let step = 1; FIRST * 10 ** (step / NODES) < age; step++) {
    nodes.push(FIRST * 10 ** (step / NODES));
  }
  return nodes.sort((left, right) => left - right);
}

export function pastOf(
  body: Grown,
  course: Course,
  airy: (mass: number, radius: number, heat: number) => boolean,
): Past {
  const walk = walkOf(body, course, airy);
  walk.to(body.age);
  return { lost: walk.lost, nodes: walk.nodes };
}

export function walkOf(
  body: Grown,
  course: Course,
  airy: (mass: number, radius: number, heat: number) => boolean,
): Walk {
  let before = Math.min(Math.max(FIRST, course.born ?? 0), body.age);
  let rock = 0;
  let frozen = false;
  const freezing = frozenAt(course);
  const nodes: Then[] = [];
  const times = nodesTo(body.age, [...course.marks, course.done, freezing]).filter(
    (time) => time > before,
  );
  const at = (time: number) => {
    const shine = course.shine(time);
    const distance = body.distance(time);
    const mass = Math.max(body.whole * grownShare(course, time), 1e-6 * body.whole);
    const radius = body.radius * (mass / body.mass) ** WIDTH_POWER;
    const lent = body.lent(time);
    const starlit = shine.glow / (4 * Math.PI * distance ** 2) + lent;
    const fall = course.airborne ? fallingLight(mass, radius, feedOf(course, body.whole, time)) : 0;
    const light = starlit + fall;
    const heat = (starlit / (4 * RADIATION)) ** 0.25;
    return {
      shine,
      distance,
      mass,
      radius,
      light,
      starlit,
      lent,
      fall,
      bared: heat > BARE_ICE && !holdsSteam(mass, radius, heat) && !airy(mass, radius, heat),
    };
  };
  let hottest = at(course.dawn).starlit;
  const walk: Walk = {
    lost: 0,
    nodes,
    times,
    to: (until, held) => {
      if (frozen && held !== undefined) {
        rock = held;
      }
      while (nodes.length < times.length && times[nodes.length] <= until) {
        const time = times[nodes.length];
        const middle = Math.sqrt(before * time);
        const { shine, distance, mass, radius, light, starlit, bared } = at(middle);
        const gathered = body.ice * body.whole * grownShare(course, time);
        const kept = Math.max(0, gathered - walk.lost);
        const bare = Math.max(0, kept - Math.min(rock, kept));
        const then = at(time);
        hottest = Math.max(
          hottest,
          middle >= course.dawn ? starlit : 0,
          time >= course.dawn ? then.starlit : 0,
        );
        const liftedBy = (from: number, to: number) => {
          const hard = (XUV_GLOW * SUN_GLOW * shine.mass) / SUN_MASS;
          const dose = (hard * (hardBy(to) - hardBy(from))) / (4 * Math.PI * distance ** 2);
          const taken =
            (WATER_PER_HYDROGEN * XUV_SHARE * Math.PI * radius ** 3 * dose) / (GRAVITY * mass);
          return Math.max(0, Math.min(bare, taken));
        };
        const steamFrom = Math.max(before, course.done);
        const steamTo = Math.min(time, course.done + (course.steam ?? 0));
        if (bared || then.bared) {
          walk.lost += bare;
        } else if (light >= RUNAWAY) {
          walk.lost += liftedBy(before, time);
        } else if (steamTo > steamFrom) {
          walk.lost += liftedBy(steamFrom, steamTo);
        }
        const water = Math.max(0, gathered - walk.lost);
        if (!frozen && time >= freezing) {
          frozen = true;
          rock = Math.min(KEPT_FROZEN * water, body.room);
        }
        nodes.push({
          time,
          grown: grownShare(course, time),
          light: then.light,
          distance: then.distance,
          mass: then.mass - walk.lost,
          radius: then.radius,
          water,
          held: frozen ? Math.min(rock, water) : 0,
          worst: (hottest / (4 * RADIATION)) ** 0.25,
          ceiling: then.shine.heat,
          hue: then.shine.hue,
          lent: then.lent,
          fall: then.fall,
          salt: SEA_SALT * gathered,
        });
        before = time;
      }
    },
  };
  return walk;
}

export function bornAt(course: Course, born: number): Course {
  return { ...course, done: born, dawn: Math.max(course.dawn, born), born, steam: 0 };
}

export function steadyCourse(glow: number, mass: number, heat: number, done = 0): Course {
  return {
    shine: () => ({ glow, mass, heat, hue: heat }),
    marks: [],
    done,
    airborne: false,
    dawn: 0,
  };
}
