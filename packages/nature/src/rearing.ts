import type { Cloud } from "./cloud.ts";
import { fieldOf, VACUUM } from "./field.ts";
import { type Gathering, gatheredAt } from "./gathering.ts";
import { climbOf, fedUntil, gasWith, gatheredBy, TRICKLE } from "./growth.ts";
import { type History, heldBy, type Line } from "./history.ts";
import { framed, type Lot, type Made, sharesOf } from "./lots.ts";
import { makeUpOf } from "./makeup.ts";
import { type Cradle, makesOf, partingOf, risenIn, warmedIn } from "./parted.ts";
import {
  densityOf,
  GRAVITY,
  glowOf,
  hillOf,
  lightAt,
  RADIATION,
  READ_MOST,
  YEAR,
  yearOf,
} from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import { heatIn, type Nursery, raisedBy, type Satellite, type Stream } from "./satellites.ts";
import type { Site } from "./sites.ts";
import { FREEZING, solidsOf } from "./solids.ts";
import { decades } from "./spans.ts";
import { tornAt } from "./tides.ts";
import type { Physics } from "./types.ts";
import { type Course, grownShare } from "./water.ts";

export interface Raising {
  history: History | null;
  cloud: Cloud;
  glowAt: (time: number) => number;
}

export interface Reared {
  course: Course;
  host: Course;
  line: History;
  cradle: Cradle;
}

export interface Raised {
  mass: number;
  orbit: number;
  made: Made;
  reared: Reared;
}

type Rearing = Site & { course: Course };

type Nursed = Pick<Physics, "orbit" | "stretch" | "day">;

const REACH = 1 / 25;
const STIRRING = [-3, -2];
const WANING = { gathering: 5e6 * YEAR, nodes: 40 };
const REARING_SALT = 0x2f6b1d93;

interface Youth {
  mass: number;
  width: number;
  glow: number;
  field: number;
}

function heldAt(lot: Lot, course: Course, time: number): { mass: number; gas: number } {
  const share = grownShare(course, time);
  return { mass: lot.mass * share, gas: gasWith(lot.gas, course, share) };
}

function youthOf({ orbit, stretch, day }: Nursed, lot: Lot, site: Rearing, age: number): Youth {
  const held = heldAt(lot, site.course, age);
  const young = framed({ ...lot, ...held }, { ...site, star: { ...site.star, age } });
  const { iron, rock, ice, radius: width, inner: heat, light } = young;
  const glow = glowOf(width, heat);
  const whole: Physics = {
    ...held,
    radius: width,
    iron,
    rock,
    ice,
    lost: 0,
    heat,
    coldest: heat,
    hottest: heat,
    glow,
    light,
    air: 0,
    gases: [],
    life: 0,
    vigor: lot.vigor,
    age,
    orbit,
    stretch,
    year: yearOf(orbit, site.around.mass),
    day,
    disks: [],
  };
  return { mass: held.mass, width, glow, field: fieldOf(whole, site.star)?.surface ?? 0 };
}

function edgeOf(mass: number, { width, field }: Youth, fed: number): number {
  return Real.pow(
    (4 * Real.pow(Math.PI, 2) * Real.pow(field, 4) * Real.pow(width, 12)) /
      (Real.pow(VACUUM, 2) * GRAVITY * mass * Real.pow(fed, 2)),
    1 / 7,
  );
}

const LAST_FED = 0.01;

export function lastFedOf(streams: Pick<Stream, "time" | "mass" | "gas">[]): number {
  const last = streams[streams.length - 1];
  const least = last.gas - LAST_FED * last.mass;
  const next = streams.findIndex(({ gas }) => gas > least);
  if (next <= 0) {
    return 0;
  }
  const [from, to] = [streams[next - 1], streams[next]];
  const since = from.time + ((to.time - from.time) * (least - from.gas)) / (to.gas - from.gas);
  return LAST_FED / (last.time - since);
}

export function walledOf(
  planet: Nursed,
  lot: Lot,
  site: Rearing,
  done: number,
  moon: Physics,
  history: History | null,
): boolean {
  const youth = youthOf(planet, lot, site, done);
  const fed = history === null ? lot.inflow : lastFedOf(streamsOf(history, site.around.mass));
  const edge = fed > 0 ? edgeOf(youth.mass, youth, fed * youth.mass) : Number.POSITIVE_INFINITY;
  const dense = densityOf(youth.mass, youth.width);
  return edge > tornAt(youth.width, dense, densityOf(moon.mass, moon.radius), true);
}

export function streamsOf(history: History, star: number): Stream[] {
  const streams: Stream[] = [];
  for (const { time, solids, gas } of heldBy(history)) {
    const { orbit, stretch } = gatheredAt(history.growth, time);
    const mass = solids + gas;
    const reach = REACH * hillOf(orbit * (1 - stretch), mass, star);
    if (streams.at(-1)?.time === time) {
      streams.pop();
    }
    streams.push({ time, mass, gas, reach });
  }
  return streams;
}

function wanedOf(
  { mass, orbit, stretch }: Pick<Physics, "mass" | "orbit" | "stretch">,
  star: number,
  done: number,
): Stream[] {
  const reach = REACH * hillOf(orbit * (1 - stretch), mass, star);
  const pace = Real.log(1 / TRICKLE) / done;
  const whole = mass / (WANING.gathering * pace);
  return Array.from({ length: WANING.nodes + 1 }, (_, node) => {
    const time = (done * node) / WANING.nodes;
    return { time, mass, gas: whole * (1 - Real.exp(-pace * time)), reach };
  });
}

function farAt(host: Nursed, history: History | null, time: number): number {
  return history === null ? host.orbit : gatheredAt(history.growth, time).orbit;
}

export function nurseryOf(
  host: Nursed,
  lot: Lot,
  site: Rearing,
  { history, cloud, glowAt }: Raising,
  stirring: number,
): Nursery {
  const { around, course } = site;
  const ended = gatheredBy(course);
  const whole = { ...host, mass: heldAt(lot, course, ended).mass };
  const streams =
    history === null ? wanedOf(whole, around.mass, ended) : streamsOf(history, around.mass);
  const last = streams[streams.length - 1].time;
  const until = history === null ? last : Math.min(fedUntil(course), last);
  const [glow, distance] = [glowAt(until), farAt(host, history, until)];
  const youth = youthOf(host, lot, { ...site, distance, star: { ...site.star, glow } }, until);
  const open = lightAt(glow, distance) / (4 * RADIATION);
  const fallen = FREEZING.map((heat, band) => ({ band, dust: solidsOf(cloud, heat).dust }));
  const nothing = { band: FREEZING.length - 1, dust: 0 };
  return {
    streams,
    until,
    width: youth.width,
    rimAt: (mass, flow) => {
      const edge = flow > 0 ? edgeOf(mass, youth, flow) : 0;
      return { orbit: edge, held: edge > youth.width };
    },
    lamps: { glow: youth.glow, width: youth.width, open },
    stirring,
    bands: FREEZING.length,
    fallingAt: (heat) => fallen[FREEZING.findIndex((freezing) => heat <= freezing)] ?? nothing,
  };
}

function flowsIn({ streams, until }: Nursery): (time: number) => { mass: number; flow: number } {
  return (time) => {
    const next = streams.findIndex((stream) => stream.time > time);
    if (time >= until || next <= 0) {
      return { mass: 0, flow: 0 };
    }
    const [from, to] = [streams[next - 1], streams[next]];
    return { mass: from.mass, flow: Math.max(0, to.gas - from.gas) / (to.time - from.time) };
  };
}

export function rearedTo(reared: Reared | undefined, time: number): Gathering | null {
  return reared === undefined || time >= reared.line.since
    ? null
    : gatheredAt(reared.line.growth, time);
}

function broughtIn({ growth, joinings }: Pick<Line, "growth" | "joinings">): number[] {
  return joinings.reduce(
    (held, { joined }) => {
      const met = broughtIn(joined);
      return held.map((mass, band) => mass + met[band]);
    },
    growth[growth.length - 1].pebbles,
  );
}

function shiftedIn(line: Line, shift: number): Pick<Line, "growth" | "joinings"> {
  return {
    growth: line.growth.map((entry) => ({ ...entry, orbit: entry.orbit * shift })),
    joinings: line.joinings.map((joining) => ({
      ...joining,
      joined: { ...joining.joined, ...shiftedIn(joining.joined, shift) },
    })),
  };
}

export function shiftedBy(reared: Reared, shift: number): Reared {
  const { line } = reared;
  return shift === 1 ? reared : { ...reared, line: { ...line, ...shiftedIn(line, shift) } };
}

export function partedAs(physics: Physics, reared: Reared | undefined, age: number): Physics {
  return reared === undefined
    ? physics
    : { ...physics, ...partingOf(reared.line, reared.cradle, physics, age) };
}

export function rearedBy(
  host: Nursed,
  lot: Lot,
  site: Rearing,
  raising: Raising,
  shone: (time: number) => number,
): Raised[] {
  const { course } = site;
  const { history, cloud, glowAt } = raising;
  if (history === null ? !(gatheredBy(course) > 0) : history.growth.length < 2) {
    return [];
  }
  const random = createRandom(Math.floor(lot.vigor * 0x7fffffff) ^ REARING_SALT);
  const nursery = nurseryOf(host, lot, site, raising, decades(random, STIRRING[0], STIRRING[1]));
  const makes = makesOf(cloud);
  const flowAt = flowsIn(nursery);
  const starlitAt = (time: number) => lightAt(glowAt(time), farAt(host, history, time));
  const nursedAt = (orbit: number, time: number) => {
    const { mass, flow } = flowAt(time);
    const { glow, width } = nursery.lamps;
    return heatIn({ glow, width, open: starlitAt(time) / (4 * RADIATION) }, mass, flow, orbit);
  };
  const coldAt = (orbit: number, time: number) =>
    time < nursery.until
      ? nursedAt(orbit, time)
      : Real.pow((starlitAt(time) + lightAt(shone(time), orbit)) / (4 * RADIATION), 0.25);
  const raisedAs = ({ mass, orbit, growth, joinings }: Satellite): Raised => {
    const last = growth[growth.length - 1];
    const brought = broughtIn({ growth, joinings });
    const ice = brought.reduce((sum, held, band) => sum + held * makes[band].ice, 0) / mass;
    const line: History = {
      origin: 0,
      since: last.time,
      orbit,
      solids: mass,
      gas: 0,
      growth,
      joinings,
      marks: [],
    };
    const { metal, sulfur } = makeUpOf(line, cloud, nursedAt);
    const cradle: Cradle = {
      cloud,
      gas: nursery.until,
      sulfur,
      glowAt,
      coldAt,
    };
    const { dawn, clear } = course;
    const whole = { time: last.time, mass: 1, gas: 1 };
    const { iron, rock } = sharesOf(0, ice, metal);
    const shares = { iron, rock, ice };
    const own: Course = {
      done: last.time,
      born: growth[0].time,
      levels: [whole],
      climb: climbOf(heldBy(line), whole, 0),
      airborne: false,
      dawn,
      ...(clear === undefined ? {} : { clear }),
      steam: 0,
      risen: risenIn(line, cradle, shares, READ_MOST),
      warmed: warmedIn(line, cradle, shares, last.time),
    };
    const made: Made = { water: ice, metal, sulfur };
    return { mass, orbit, made, reared: { course: own, host: course, line, cradle } };
  };
  return raisedBy(nursery, random).satellites.map(raisedAs);
}
