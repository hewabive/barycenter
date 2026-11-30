import { SEA_SALT } from "./bands.ts";
import { hardOf, shiningGlare, type Ultraviolet } from "./glare.ts";
import {
  columnOf,
  condensesAt,
  EARTH_MASS,
  EARTH_RADIUS,
  GRAVITY,
  holdsSteam,
  meltingAt,
  RADIATION,
  runawayLight,
  sentAfter,
  sentBetween,
  steamedGround,
  steamTipping,
  type Tipping,
  XUV_SHARE,
  YEAR,
} from "./physics.ts";
import type { Beneath } from "./steam.ts";
import { type Seep, seepedOf } from "./trap.ts";

export interface Shine {
  glow: number;
  mass: number;
  heat: number;
  hue: number;
  hard: number;
  ultraviolet: () => Ultraviolet;
}

export interface Course {
  shine: (time: number) => Shine;
  marks: number[];
  done: number;
  airborne: boolean;
  dawn: number;
  born?: number;
  steam?: number;
  clear?: number;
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
  molten: number;
  freed: number;
  boil: number;
}

export interface Lifted {
  water: number;
  left: number;
}

export interface Past {
  lost: number;
  nodes: Then[];
}

export interface Walk extends Past {
  times: number[];
  to: (time: number, held?: number, beneath?: Beneath) => void;
  wet: () => void;
}

const FIRST = 1e5 * YEAR;
const NODES = 8;
const WET_STEP = 2.5e8 * YEAR;
const NODE_SLACK = 1e-9;
export const WIDTH_POWER = 1 / 3.7;
const WATER_PER_HYDROGEN = 9;
const OXYGEN_PER_HYDROGEN = 8;
const DRAGGING = [0.18, 0.3];
const OXYGEN_IN_WATER = 8 / 9;
const SENTS_KEPT = 4096;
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

const sents = new WeakMap<(time: number) => Shine, Map<number, number>>();

export function sentOf(shine: (time: number) => Shine, from: number): number {
  const kept = sents.get(shine) ?? new Map<number, number>();
  sents.set(shine, kept);
  const known = kept.get(from);
  if (known !== undefined) {
    return known;
  }
  const sent = sentAfter((time) => shine(time).hard, Math.max(from, FIRST));
  if (kept.size >= SENTS_KEPT) {
    kept.clear();
  }
  kept.set(from, sent);
  return sent;
}

export function liftedOf(mass: number, radius: number, dose: number, span: number): Lifted {
  const [flux, share] = DRAGGING;
  const critical =
    flux * (mass / EARTH_MASS) ** 2 * (radius / EARTH_RADIUS) ** -3 * (share / XUV_SHARE);
  const over = dose / span / critical;
  const dragged = over < 1 ? 0 : (over - 1) / (over + 8);
  const lifted = (XUV_SHARE * Math.PI * radius ** 3 * dose) / (GRAVITY * mass);
  return {
    water: (WATER_PER_HYDROGEN * lifted) / (1 + OXYGEN_PER_HYDROGEN * dragged),
    left: OXYGEN_IN_WATER * (1 - dragged),
  };
}

export function nodesTo(age: number, marks: number[] = []): number[] {
  const nodes: number[] = [...marks.filter((mark) => mark > FIRST && mark < age), age];
  for (let step = 1; FIRST * 10 ** (step / NODES) < age; step++) {
    nodes.push(FIRST * 10 ** (step / NODES));
  }
  return nodes.sort((left, right) => left - right);
}

function nodeAround(time: number, marks: number[]): [from: number, to: number] {
  const step = Math.floor(NODES * Math.log10(time / FIRST) + NODE_SLACK);
  let from = FIRST * 10 ** (step / NODES);
  let to = FIRST * 10 ** ((step + 1) / NODES);
  for (const mark of marks) {
    if (mark <= time) {
      from = Math.max(from, mark);
    } else {
      to = Math.min(to, mark);
    }
  }
  return [from, to];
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

export interface Moment {
  time: number;
  light: number;
  mass: number;
  radius: number;
  hue: number;
  worst: number;
}

export interface Sight extends Tipping {
  born: boolean;
}

export type Tipped = (moment: Moment) => Sight;

export type Seeping = (mass: number, radius: number) => Seep | null;

const unseen: Tipped = ({ mass, radius, hue }) => ({
  ...steamTipping(mass, radius, hue),
  born: true,
});

export function walkOf(
  body: Grown,
  course: Course,
  airy: (mass: number, radius: number, heat: number) => boolean,
  tipped: Tipped = unseen,
  seeping: Seeping = () => null,
): Walk {
  let before = Math.min(Math.max(FIRST, course.born ?? 0), body.age);
  let rock = 0;
  let frozen = false;
  let molten = 0;
  let freed = 0;
  const freezing = frozenAt(course);
  const nodes: Then[] = [];
  const clear = course.clear ?? 0;
  const marks = [...course.marks, course.done, freezing];
  const times = nodesTo(body.age, marks).filter((time) => time > before);
  const marked = marks.filter((mark) => mark > FIRST);
  const hard = (time: number) => course.shine(time).hard;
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
  let boiled: Sight | null = null;
  let sight: Sight | null = null;
  const boilOf = (time: number, state: ReturnType<typeof at>) => {
    const { light, mass, radius, shine, bared } = state;
    const worst = (hottest / (4 * RADIATION)) ** 0.25;
    const seen = tipped({ time, light, mass, radius, hue: shine.hue, worst });
    sight = seen;
    const boil =
      boiled === null
        ? runawayLight(seen)
        : condensesAt(boiled.born ? seen : { ...seen, air: boiled.air, carbon: boiled.carbon });
    boiled = bared || light < boil ? null : (boiled ?? seen);
    return boil;
  };
  const walk: Walk = {
    lost: 0,
    nodes,
    times,
    to: (until, held, beneath) => {
      if (frozen && held !== undefined) {
        rock = held;
      }
      while (nodes.length < times.length && times[nodes.length] <= until) {
        const time = times[nodes.length];
        const middle = Math.sqrt(before * time);
        const now = at(middle);
        const { distance, mass, radius, light, starlit, bared } = now;
        const gathered = body.ice * body.whole * grownShare(course, time);
        const kept = Math.max(0, gathered - walk.lost);
        const bare = Math.max(0, kept - Math.min(rock, kept));
        const then = at(time);
        hottest = Math.max(
          hottest,
          middle >= course.dawn ? starlit : 0,
          time >= course.dawn ? then.starlit : 0,
        );
        const liftedBy = (start: number, to: number, melted: boolean, seep: Seep | null = null) => {
          const from = Math.max(start, clear);
          const dose = sentBetween(hard, from, to) / (4 * Math.PI * distance ** 2);
          if (!(to > from)) {
            return 0;
          }
          const most = liftedOf(mass, radius, dose, to - from);
          const lifted = seep === null ? most : seepedOf(seep, most.water, most.left, to - from);
          const water = Math.max(0, Math.min(bare, lifted.water));
          if (melted) {
            molten += lifted.left * water;
          } else {
            freed += lifted.left * water;
          }
          return water;
        };
        const steamFrom = Math.max(before, course.done);
        const steamTo = Math.min(time, course.done + (course.steam ?? 0));
        const steamed = boiled !== null;
        const boiling = light >= boilOf(middle, now);
        if (bared || then.bared) {
          walk.lost += bare;
        } else if (boiling) {
          const steam = (columnOf(mass, radius) * bare) / mass;
          const melted =
            time <= freezing ||
            (sight !== null && steamedGround(light, sight, steam, beneath) >= meltingAt(steam));
          walk.lost += liftedBy(before, time, melted);
        } else if (steamTo > steamFrom) {
          walk.lost += liftedBy(steamFrom, steamTo, true);
        } else {
          const seep = before >= freezing && !steamed ? seeping(mass, radius) : null;
          walk.lost += seep === null ? 0 : liftedBy(before, time, seep.molten, seep);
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
          molten,
          freed,
          boil: boilOf(time, then),
        });
        before = time;
      }
    },
    wet: () => {
      const last = nodes[nodes.length - 1]?.time;
      const next = times[nodes.length];
      if (last === undefined || next === undefined) {
        return;
      }
      const [from, to] = nodeAround(last, marked);
      const parts = Math.ceil((to - from) / WET_STEP);
      const width = (to - from) / parts;
      const part = Math.round((last - from) / width) + 1;
      const fine = from + width * part;
      if (part < parts && fine < next) {
        times.splice(nodes.length, 0, fine);
      }
    },
  };
  return walk;
}

export function bornAt(course: Course, born: number): Course {
  return { ...course, done: born, dawn: Math.max(course.dawn, born), born, steam: 0 };
}

export function steadyCourse(glow: number, mass: number, heat: number, done = 0): Course {
  const kept = new Map<number, Shine>();
  return {
    shine: (time) => {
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
    },
    marks: [],
    done,
    airborne: false,
    dawn: 0,
  };
}
