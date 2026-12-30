import type { Cloud } from "./cloud.ts";
import type { GivenMoon, Share } from "./drafts.ts";
import { type Growth, type Level, levelsOf } from "./growth.ts";
import { bulgeOf, turningOf, wrapped } from "./interior.ts";
import {
  brokenOff,
  doubleOdds,
  framed,
  givingOf,
  ICY_MOONS,
  ICY_MOONS_MOST,
  type Lot,
  lotOf,
  type Made,
  RING_HEAT,
  remains,
  SUBMOON_REST,
} from "./lots.ts";
import { type Birth, birthOf, debrisOf } from "./mix.ts";
import type { Spin } from "./momentum.ts";
import {
  circledMassOf,
  densityOf,
  EARTH_MASS,
  glowFrom,
  glowOf,
  hillOf,
  holdOf,
  ICY_SHARE,
  laplaceOf,
  lightAt,
  rocheOf,
  starborn,
  starHeat,
  yearOf,
} from "./physics.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";
import { type Raising, type Reared, rearedBy, shiftedBy } from "./rearing.ts";
import { type Chronicle, spunAs, starlightAt } from "./record.ts";
import { shaped } from "./shaped.ts";
import { type Posted, ridden, turningAs } from "./sites.ts";
import { between, decades } from "./spans.ts";
import { bornAs, bornOf, ICE_LOST, RING_ICY } from "./stages.ts";
import { gentle } from "./swings.ts";
import {
  type Bearer,
  type Fate,
  type Feed,
  type Lock,
  lockOf,
  MOON_STRETCH,
  MOONS_APART,
  type Path,
  type Rider,
  tideOf,
  tornAt,
} from "./tides.ts";
import type { Physics } from "./types.ts";
import { type Course, followerOf, sentOf } from "./water.ts";

interface Dice {
  random: Random;
  turns: Random;
  rare: Random;
}

export interface Kin {
  locking: number;
  slant: number | null;
  lean: number | null;
  tip: number | null;
  level: (bulge: number) => number;
  physics: Physics;
  lot: Lot;
  site: Posted;
  moons: Kin[];
  shared: (Share & { lead: Kin }) | null;
  apart: boolean;
  stray: boolean;
  crowding?: Kin[];
  begun?: number;
  reared?: Reared;
}

export function levelBy(host: Physics, within: number): number {
  const { mass, orbit, stretch } = host;
  return laplaceOf(bulgeOf(host) + within / mass, orbit, stretch, mass, circledMassOf(host));
}

export function oustedBy(moon: Kin, made: (one: Kin) => boolean): boolean {
  return (moon.shared?.lead ?? moon).crowding?.some(made) ?? false;
}

export interface Seat {
  orbit: number;
  far: number;
  mass: number;
}

export interface Room {
  most: number;
  eased: number;
}

export interface Braced {
  far: () => number;
  roomy: number;
  ease: (room: Room) => void;
}

export interface Sway {
  lead: Kin | null;
  since: number;
  born: number;
  bearer: Bearer;
  riders: Kin[];
  paths: Path[];
  spin: Spin;
  bulge: (time: number) => number;
  crowd: Path[];
  locks: Lock[];
  seats: Map<Kin, Rider>;
  at(age: number): Map<Kin, Fate>;
  orbit(moon: Kin, time: number): number;
  month(moon: Kin, time: number): number;
  torn(age: number): Feed[];
  freed(moon: Kin): number | null;
}

const CAUGHT_SHARE = 0.3;
const CAUGHT_STRETCH = 0.2;
const CAUGHT_GIANT = 4;
const RING_DENSE = 0.55;
const CHASE_SHARE = 1 / 30;
const CHASE_WIDE = [1.6, 4];
const CHASE_APART = 5.5;
const CHASE_HORN = 2.5;
const TROJAN_MOONS = 0.2;
const TROJAN_BOTH = 0.3;
const TROJAN_LIGHT = [-6, -4];
export const TROJAN_SWAY = [0.05, 0.35];
const PASSED = {
  moons: [0.3, 0.05],
  doubles: [0.08, 6],
  twin: [0.05, 0.45],
  share: [-3.2, -1.8],
  reach: [25, 65],
};
const LAYING_SALT = 0x3956c25b;
const TIDE_SALT = 0x1b873593;
const MOON_GRAIN = 2000;
export const MOON_REST = 0.36;
export const SHARE_REST = 0.05;
export const STEEP_BAND = [0.9, 1.25];
const HOLD_STEPS = 24;
const SUBMOON_SHARE = 0.02;
const SUBMOON_MASS = [-4.5, -2.5];
const REARED_SALT = 0x51c64e6d;
const MOON_DEPTH = 3;
const STRAY_SHARE = 0.1;
const STRAY_NEAR = 1.9;
const STRAY_FLUID = [17, 20];
const STRAY_SOLID = [15.3, 18.5];
const STRAY_MOST = 1e-4;

export function tideFor(physics: Physics): number | null {
  if (starborn(physics) || !wrapped(physics)) {
    return null;
  }
  const tide = tideOf(
    physics,
    createRandom(Math.floor(physics.vigor * 0x7fffffff) ^ TIDE_SALT).next(),
  );
  return tide > 0 ? tide : null;
}

function givingBy(
  host: Physics,
  growth: Growth,
  shone: number,
): (time: number, lit: number) => number {
  const levels = levelsOf(growth);
  const reachedAt = (time: number) => levels.findLast((level) => level.time <= time) ?? levels[0];
  const now = reachedAt(host.age);
  const known = new Map<Level, (age: number, lit: number) => number>();
  const laidAt = (level: Level) => {
    const mass = (host.mass * level.mass) / now.mass;
    const gas = now.gas > 0 ? (host.gas * host.mass * level.gas) / now.gas / mass : host.gas;
    const thinned = host.gas < 1 ? (1 - gas) / (1 - host.gas) : 1;
    const [iron, rock, ice] = [host.iron, host.rock, host.ice].map((share) => share * thinned);
    const body = { ...host, mass, iron, rock, ice, gas };
    return wrapped(body) ? givingOf(body, level.time, shone) : () => 0;
  };
  return (time, lit) => {
    const level = reachedAt(time);
    const giving = known.get(level) ?? laidAt(level);
    known.set(level, giving);
    return giving(Math.max(time, level.time), lit);
  };
}

export function glowingOf(
  host: Physics,
  growth: Growth,
  record: Chronicle | null = null,
  laid = record,
): (time: number) => number {
  const fluid = wrapped(host);
  const sunned = laid === null ? 1 : host.light;
  const lit = fluid
    ? Math.max(0, Real.pow(host.heat, 4) - Real.pow(starHeat(host.glow, host.radius), 4))
    : Real.pow(host.radiant ?? host.heat, 4);
  const shone = Real.pow(lit, 0.25);
  const giving = givingBy(host, growth, shone);
  const known = new Map<number, number>();
  return (time) => {
    const found = known.get(time);
    if (found !== undefined) {
      return found;
    }
    const sun = record === null ? 1 : starlightAt(record, time) / sunned;
    const kept = fluid ? giving(time, Real.pow(sun * lit, 0.25)) : 0;
    const glow = sun * glowOf(host.radius, shone) + kept;
    known.set(time, glow);
    return glow;
  };
}

export function moonsOf(
  host: Physics,
  around: Physics,
  star: Physics,
  distance: number,
  lent: number,
  record: Chronicle,
  depth: number,
  lying: boolean,
  age: number,
  dice: Dice,
  course: Course,
  detail: number,
  cloud: Cloud | undefined,
  bearing: Lot | null = null,
  given: GivenMoon[] | null = null,
  raising: Raising | null = null,
): Kin[] {
  const { random, turns, rare } = dice;
  const fluid = wrapped(host);
  const earths = host.mass / EARTH_MASS;
  const glowAt = glowingOf(host, course, record);
  const moonCourse = followerOf(course);
  const siteAt = (mass: number, orbit: number, stretch: number): Posted => {
    const warmed = lent + lightAt(glowFrom(host), orbit);
    const month = yearOf(orbit, host.mass + mass);
    const far = beyond(orbit);
    return {
      star,
      distance,
      around: host,
      orbit,
      lent: warmed,
      stretch,
      tied: false,
      detail,
      past: null,
      course,
      record: ridden(record, {
        month: () => month,
        flat: () => far,
        beacon: { glow: glowAt, far: () => orbit, slant: null },
      }),
      hard: sentOf(record.shine, course.clear ?? 0),
      cloud,
    };
  };
  let bulging: number | null = null;
  const natal = () => {
    bulging ??= bulgeOf(host);
    return bulging;
  };
  let girth = 0;
  const seats: Seat[] = [];
  const levelWithin = (inner: number) => (bulge: number) =>
    laplaceOf(bulge + inner, host.orbit, host.stretch, host.mass, around.mass);
  const levelOf = () => levelWithin(girth)(natal());
  const beyond = (orbit: number) => orbit > levelOf();
  const unsteady = (orbit: number) =>
    lying && orbit > STEEP_BAND[0] * levelOf() && orbit < STEEP_BAND[1] * levelOf();
  const settle = (moon: Kin, stretch = moon.physics.stretch) => {
    const { mass, orbit } = bornOf(moon.physics);
    girth += (0.5 * mass * Real.pow(orbit, 2)) / host.mass;
    seats.push({ orbit, far: orbit * (1 + stretch), mass });
  };
  const wedgeOf = (seat: Seat, mass: number) =>
    (MOONS_APART / 2) * Real.cbrt((seat.mass + mass) / (3 * host.mass));
  const kin = (
    mass: number,
    orbit: number,
    caught: boolean,
    birth: Birth | null,
    by = dice,
    own: Partial<GivenMoon> & { made?: Made; reared?: Reared } = {},
  ): Kin => {
    const drawnOut = (caught ? CAUGHT_STRETCH : MOON_STRETCH) * by.turns.next();
    const stretch = own.stretch ?? drawnOut;
    const tip = caught ? Math.PI * by.turns.next() : (own.tip ?? null);
    const level = levelWithin(girth);
    const far = orbit > level(natal());
    const begun = own.begun === undefined ? undefined : Math.max(own.begun, course.done);
    const { reared } = own;
    const grown = reared?.course ?? followerOf(course, begun);
    const laid = {
      ...siteAt(mass, orbit, stretch),
      ...(begun === undefined && reared === undefined ? {} : { course: grown }),
    };
    const { made, told } = own;
    const born = lotOf(mass, laid, by.random, false, caught, undefined, undefined, made);
    const drawn = { ...born, ...told };
    const lot = bearing === null || birth === null ? drawn : brokenOff(drawn, bearing, birth, laid);
    const site = { ...laid, record: spunAs(laid.record, turningAs(lot.free)) };
    const loose = shaped(lot, { ...site, course: grown });
    const spun = { ...loose, tide: tideFor(loose), turning: turningOf(loose) };
    const locking = lockOf(spun, host.mass, orbit);
    const physics = locking > age ? loose : bornAs({ ...loose, day: loose.year, lock: 1 }, loose);
    const moons = moonsOf(
      physics,
      host,
      star,
      distance,
      site.lent,
      site.record,
      depth + 1,
      false,
      age,
      by,
      grown,
      detail,
      cloud,
      lot,
    );
    return {
      locking,
      physics,
      lot,
      site,
      slant: far ? null : tip,
      lean: far ? gentle(tip ?? 0) : null,
      tip,
      level,
      moons,
      shared: null,
      apart: false,
      stray: false,
      ...(begun === undefined ? {} : { begun }),
      ...(reared === undefined ? {} : { reared }),
    };
  };
  const sharing = (lead: Kin, mass: number, share: Share): Kin => {
    const site = siteAt(mass, lead.physics.orbit, lead.physics.stretch);
    const { year } = lead.physics;
    const lot = lotOf(mass, site, rare, true);
    const physics = { ...shaped(lot, { ...site, course: moonCourse }), year, day: year, lock: 1 };
    return {
      locking: 0,
      physics,
      lot,
      site,
      slant: lead.slant,
      lean: lead.lean,
      tip: lead.tip,
      level: lead.level,
      moons: [],
      shared: { ...share, lead },
      apart: true,
      stray: false,
    };
  };
  const near = Math.max(
    1.3 * Math.max(0, ...host.disks.map((disk) => disk.outer)),
    1.2 * rocheOf(host.radius, densityOf(host.mass, host.radius), MOON_GRAIN),
  );
  const low = Math.max(3 * host.radius, near);
  const hold = hillOf(host.orbit * (1 - host.stretch), host.mass, around.mass);
  const high = depth === 0 ? (MOON_REST * hold) / (1 + MOON_STRETCH) : SUBMOON_REST * hold;
  if (depth >= MOON_DEPTH || !remains(host)) {
    return [];
  }
  const moons: Kin[] = [];
  if (given !== null) {
    for (const each of [...given].sort((one, two) => one.orbit - two.orbit)) {
      const moon = kin(each.mass, each.orbit, false, null, dice, each);
      settle(moon);
      moons.push(moon);
      if (each.beside !== undefined) {
        const sway = between(rare, TROJAN_SWAY[0], TROJAN_SWAY[1]);
        const share = trojan(1, sway, moon.physics.mass / host.mass, moon.physics.year);
        moons.push(sharing(moon, each.beside, share));
      }
    }
    return moons;
  }
  const clearOf = (inner: Seat, outer: Pick<Seat, "mass" | "orbit">, stretch: number) =>
    outer.orbit * (1 - stretch) - inner.far >=
    wedgeOf(inner, outer.mass) * (inner.orbit + outer.orbit);
  const tornBy = ({ mass, radius, orbit, stretch }: Physics) =>
    orbit * (1 - stretch) <=
    tornAt(host.radius, densityOf(host.mass, host.radius), densityOf(mass, radius));
  const laying = bearing?.moon ?? null;
  const made =
    laying === null ? null : { mass: laying.share * host.mass, orbit: laying.reach * host.radius };
  const lead = made === null || made.orbit > high || unsteady(made.orbit) ? null : made;
  const strays =
    depth > 0
      ? 0
      : fluid
        ? Math.floor(2.5 * Real.pow(random.next(), 2))
        : random.next() < STRAY_SHARE
          ? 1 + Math.floor(2 * random.next())
          : 0;
  const nearest = Math.max(
    STRAY_NEAR * host.radius,
    1.12 * Math.max(0, ...host.disks.map((disk) => disk.outer)),
  );
  const farthest = Math.min(low / 1.2, (MOON_REST * hold) / (1 + CAUGHT_STRETCH));
  for (let index = 0; index < strays && farthest > 1.1 * nearest; index++) {
    const share = (index + between(random, 0.2, 0.8)) / strays;
    const [least, most] = fluid ? STRAY_FLUID : STRAY_SOLID;
    const mass = Math.min(STRAY_MOST * host.mass, decades(random, least, most));
    const place = nearest * Real.pow(farthest / nearest, share);
    const caught = !fluid && turns.next() < CAUGHT_SHARE;
    if (unsteady(place)) {
      continue;
    }
    const birth = fluid || caught || bearing === null ? null : debrisOf(bearing.beyond);
    const moon = { ...kin(mass, place, caught, birth), stray: true };
    const { orbit, stretch } = moon.physics;
    if (tornBy(moon.physics)) {
      continue;
    }
    const seat = seats.at(-1);
    const own = { mass, orbit, far: orbit * (1 + stretch) };
    if (seat === undefined || clearOf(seat, own, stretch)) {
      settle(moon);
      if (lead === null || clearOf(own, lead, MOON_STRETCH)) {
        moons.push(moon);
      }
    }
  }
  const ringed = host.disks.some((disk) => disk.depth >= RING_DENSE);
  if (depth === 0 && fluid && ringed && farthest > 1.1 * nearest && rare.next() < CHASE_SHARE) {
    const [least, most] = STRAY_FLUID;
    const heavy = Math.min(STRAY_MOST * host.mass, decades(rare, least, most));
    const light = heavy / (1 + 4 * rare.next());
    const part = (heavy + light) / host.mass;
    const room = 1 / (CHASE_APART * Real.cbrt(part / 3)) - CHASE_HORN;
    const wide = Math.min(between(rare, CHASE_WIDE[0], CHASE_WIDE[1]), Math.sqrt(room));
    const lane = wide * Math.sqrt((8 * part) / 3);
    const closest = 1 / (Real.pow(wide, 2) + CHASE_HORN);
    const orbit = nearest * between(rare, 1.02, 1.15);
    const round = yearOf(orbit, host.mass);
    const chase = ((4 * round) / (3 * lane)) * (1 - closest / Math.PI);
    const site = siteAt(heavy, orbit, 0);
    const lot = lotOf(heavy, site, rare, true);
    const pair = { mass: heavy + light, orbit, far: orbit };
    const crowding = moons.filter(({ physics: { mass, orbit: place, stretch } }) => {
      const seat = { mass, orbit: place, far: place * (1 + stretch) };
      return !(place < orbit ? clearOf(seat, pair, 0) : clearOf(pair, seat, stretch));
    });
    const lead: Kin = {
      locking: 0,
      physics: shaped(lot, { ...site, course: moonCourse }),
      lot,
      site,
      slant: null,
      lean: beyond(orbit) ? 0 : null,
      tip: null,
      level: levelWithin(girth),
      moons: [],
      shared: null,
      apart: true,
      stray: false,
      crowding,
    };
    const share = { ahead: Math.PI, sway: Math.PI - closest, lane, chase };
    moons.push(lead, sharing(lead, light, share));
  }
  const pastOf = (seat: Seat | undefined, mass: number, orbit: number): number | null => {
    if (seat === undefined) {
      return orbit;
    }
    const wedge = wedgeOf(seat, mass);
    const least = (seat.far + wedge * seat.orbit) / (1 - MOON_STRETCH - wedge);
    const place = Math.max(orbit, least);
    return wedge >= 1 - MOON_STRETCH || place > high ? null : place;
  };
  const passed = (mass: number, orbit: number): void => {
    const stretch = MOON_STRETCH * turns.next();
    const site = siteAt(mass, orbit, stretch);
    const { lent, record } = site;
    const lot = lotOf(mass, site, random, false);
    const { iron, rock, ice, radius, worst } = framed(lot, site);
    const { gas, vigor } = lot;
    const disks = lot.ring.filter(({ ice }) => worst <= (ice > RING_ICY ? ICE_LOST : RING_HEAT));
    const own = { mass, radius, iron, rock, ice, gas, vigor, orbit, stretch, disks };
    const moon = { ...host, ...own };
    moonsOf(
      moon,
      host,
      star,
      distance,
      lent,
      record,
      depth + 1,
      false,
      age,
      dice,
      course,
      detail,
      cloud,
    );
  };
  const passOver = (): void => {
    const icy = host.ice >= ICY_SHARE;
    const lone = earths > ICY_MOONS_MOST ? PASSED.moons[0] : icy ? ICY_MOONS : PASSED.moons[1];
    const rocky = earths > PASSED.doubles[1] ? 0 : PASSED.doubles[0];
    const doubles = icy ? (doubleOdds(earths) * ICY_MOONS) / lone : rocky;
    const made = random.next() < lone;
    const reach = host.radius * between(random, PASSED.reach[0], PASSED.reach[1]);
    if (!made) {
      return;
    }
    const usual = decades(random, PASSED.share[0], PASSED.share[1]);
    const double = turns.next() < doubles;
    const twin = PASSED.twin[0] + PASSED.twin[1] * Real.pow(turns.next(), 2);
    const mass = host.mass * (double ? twin : usual);
    const place = pastOf(seats.at(-1), mass, Math.max(low, Math.min(high, reach)));
    if (place === null) {
      return;
    }
    if (!unsteady(place)) {
      passed(mass, place);
    }
    random.next();
  };
  if (depth === 0 && !fluid) {
    if (high > low) {
      passOver();
    }
    if (lead === null || laying === null || bearing === null) {
      return moons;
    }
    const own = createRandom(Math.floor(host.vigor * 0x7fffffff) ^ LAYING_SALT);
    const birth = birthOf(laying.icy, laying.whole, laying.share);
    const by = { random: own, turns: own, rare: own };
    const moon = kin(lead.mass, lead.orbit, false, birth, by);
    return tornBy(moon.physics) ? moons : [...moons, moon];
  }
  if (high <= low) {
    return moons;
  }
  const seated = (moon: Kin) => {
    moons.push(moon);
    settle(moon);
  };
  if (depth > 0) {
    const kept = random.next() < SUBMOON_SHARE;
    const orbit = low * Real.pow(high / low, between(random, 0.1, 0.8));
    if (kept) {
      const mass = host.mass * decades(random, SUBMOON_MASS[0], SUBMOON_MASS[1]);
      const place = pastOf(seats.at(-1), mass, orbit);
      if (place !== null && !unsteady(place)) {
        seated(kin(mass, place, false, "whole"));
      }
    }
    return moons;
  }
  const own = createRandom(Math.floor(host.vigor * 0x7fffffff) ^ REARED_SALT);
  const by = { random: own, turns: own, rare: own };
  const { orbit, stretch } = host;
  const seat = { star, distance, around, orbit, lent, stretch, tied: false, detail, past: null };
  const raised =
    raising === null || bearing === null
      ? []
      : rearedBy(host, bearing, { ...seat, course, record }, raising, glowAt);
  for (const { mass, orbit, made, reared } of raised) {
    const place = orbit < near ? null : pastOf(seats.at(-1), mass, orbit);
    if (place === null || place > high || unsteady(place)) {
      continue;
    }
    const moon = kin(mass, place, false, null, by, {
      made,
      reared: shiftedBy(reared, place / orbit),
    });
    seated(moon);
    const inside = place * (1 + moon.physics.stretch) <= SHARE_REST * hold;
    if (rare.next() < TROJAN_MOONS && inside) {
      const part = moon.physics.mass / host.mass;
      const both = rare.next() < TROJAN_BOTH;
      const side = rare.next() < 0.5 ? 1 : -1;
      for (const ahead of both ? [side, -side] : [side]) {
        const mass = moon.lot.mass * decades(rare, TROJAN_LIGHT[0], TROJAN_LIGHT[1]);
        const sway = between(rare, TROJAN_SWAY[0], TROJAN_SWAY[1]);
        moons.push(sharing(moon, mass, trojan(ahead, sway, part, moon.physics.year)));
      }
    }
  }
  const captures = depth === 0 && fluid ? Math.floor(CAUGHT_GIANT * Real.pow(random.next(), 2)) : 0;
  const inner = Math.max(low, levelOf(), ...seats.map((seat) => seat.far));
  const outer = (MOON_REST * hold) / (1 + CAUGHT_STRETCH);
  const places = Array.from({ length: outer > inner ? captures : 0 }, () => random.next());
  for (const share of places.sort((left, right) => left - right)) {
    const [least, most] = STRAY_FLUID;
    const mass = Math.min(STRAY_MOST * host.mass, decades(random, least, most));
    const place = inner * Real.pow(outer / inner, share);
    if (unsteady(place)) {
      continue;
    }
    const moon = kin(mass, place, true, null);
    const { orbit } = moon.physics;
    const swung = Math.max(moon.physics.stretch, stirredOf(moon.lean ?? 0));
    const seat = seats.at(-1);
    if (
      orbit * (1 + swung) <= MOON_REST * hold &&
      (seat === undefined ||
        orbit * (1 - swung) - seat.far >= wedgeOf(seat, mass) * (seat.orbit + orbit))
    ) {
      moons.push(moon);
      settle(moon, swung);
    }
  }
  return moons;
}

function stirredOf(lean: number): number {
  return Math.sqrt(Math.max(0, (1 - 5 * Real.cos(2 * lean)) / 6));
}

export function trojan(side: number, sway: number, part: number, round: number): Share {
  return {
    ahead: (side * Math.PI) / 3,
    sway,
    lane: sway * Math.sqrt(3 * part),
    chase: round / Math.sqrt((27 * part) / 4),
  };
}

export function weightOfKin(kin: Kin): number {
  return kin.moons.reduce((sum, moon) => sum + weightOfKin(moon), kin.physics.mass);
}

export function looseOf(share: number, needed: number): number {
  let low = 0;
  let high = 1;
  for (let step = 0; step < HOLD_STEPS; step++) {
    const middle = (low + high) / 2;
    if (holdOf(share, middle) >= needed) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return low;
}

export function glimmering(
  host: Physics,
  growth: Growth,
  laid: Chronicle,
): (hosting: Chronicle) => (time: number) => number {
  const known = new WeakMap<Chronicle, (time: number) => number>();
  return (hosting) => {
    const glow = known.get(hosting) ?? glowingOf(host, growth, hosting, laid);
    known.set(hosting, glow);
    return glow;
  };
}
