import { flattenedOf, fullOf, limitOf, softOf } from "./figure.ts";
import type { Blow } from "./history.ts";
import { ASTRONOMICAL_UNIT, densityOf, EARTH_MASS, GRAVITY } from "./physics.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";
import type { Vector } from "./types.ts";
import { add, cross, dot, lengthOf, normalize, scale } from "./vector.ts";

export const LAID = { share: 0.4, reach: 2.15 };
export const LARGE_MOST = { rock: 6 * EARTH_MASS, ice: EARTH_MASS };
export const INTACT_MOST = 0.01 * EARTH_MASS;
export const MOON_LEAST = 1e-5;
const MERGING = [2.43, -0.0408, 1.86, 1.08];
const DISK = [2.8, 0.1, 1.25];
const CORE = [0.5, 2];
const SLICES = 60;
const ROCHE = 2.456;
const GRAIN = { rock: 3300, ice: 1000 };
const VAPOR = { rock: 3.5, ice: 23 };
const VAPOR_KEPT = { rock: 0.2, ice: 0.06 };
const THROWN = 0.05;
const SHED_MOST = 0.5;
const INTACT_GRAZE = [Real.sin(Math.PI / 4), Real.sin((65 * Math.PI) / 180)];
const INTACT_SHARES = [
  [1e-3, 1e-1],
  [0.044, 0.163],
];
const INTACT_REACH = 5;
const CAUGHT_SHY = 0.03;
const CAUGHT_GRAZE = 0.8;
const CAUGHT_REACH = 2.7;
const SHARES = [0.05, 0.5];
const HASTE = 0.96;
const STIRRED = 0.215 * 0.4;
const HALVINGS = 60;
const HEAD_ON = 0.999;
const CIRCLING = 0.5;
const ISOLATED = [0.16 * EARTH_MASS, 0.75];

export interface Striker {
  mass: number;
  radius: number;
  spin: Vector;
}

export interface Strike {
  target: Striker;
  impactor: Striker;
  offset: Vector;
  rate: Vector;
  radius: number;
  turning: number;
  icy: boolean;
  luck: number;
}

export interface Struck {
  merged: boolean;
  energy: number;
  mass: number;
  disk: number;
  escaped: { mass: number; spin: Vector };
  moon: { mass: number; orbit: number; spin: Vector; whole: boolean } | null;
  spin: Vector;
}

export interface Merging {
  mass: number;
  radius: number;
  turning: number;
  icy: boolean;
  calm: boolean;
  spin: Vector;
}

interface Meeting {
  share: number;
  graze: number;
  pace: number;
}

const STILL: Vector = { x: 0, y: 0, z: 0 };

export function isolationOf(orbit: number): number {
  const [usual, power] = ISOLATED;
  return usual * Real.pow(orbit / ASTRONOMICAL_UNIT, power);
}

export function mergingPace(share: number, graze: number): number {
  const uneven = Real.pow(1 - 2 * share, 2);
  const steep = Real.pow(1 - graze, 2.5);
  const [both, unlike, alone, least] = MERGING;
  return both * uneven * steep + unlike * uneven + alone * steep + least;
}

function angleOf(cosine: number): number {
  return Real.acos(Math.max(-1, Math.min(1, cosine)));
}

function metOf(away: number, target: number, impactor: number): number {
  let met = 0;
  for (let slice = 0; slice < SLICES; slice++) {
    const wide = impactor * Real.sin(((slice + 0.5) * Math.PI) / SLICES);
    const deep = (wide * Math.PI) / SLICES;
    if (away + wide <= target) {
      met += Math.PI * Real.pow(wide, 2) * deep;
    } else if (away - wide < target) {
      const inner = angleOf(
        (Real.pow(away, 2) + Real.pow(wide, 2) - Real.pow(target, 2)) / (2 * away * wide),
      );
      const outer = angleOf(
        (Real.pow(away, 2) + Real.pow(target, 2) - Real.pow(wide, 2)) / (2 * away * target),
      );
      met +=
        (Real.pow(target, 2) * outer + Real.pow(wide, 2) * inner - away * wide * Real.sin(inner)) *
        deep;
    }
  }
  return met;
}

export function passedOf(graze: number, target: number, impactor: number): number {
  const [part, dense] = CORE;
  const away = graze * (target + impactor);
  const core = part * impactor;
  const met = (wide: number) => metOf(away, target, wide);
  const whole = (wide: number) => metOf(0, Number.POSITIVE_INFINITY, wide);
  const weight = (of: (wide: number) => number) => of(impactor) + (dense - 1) * of(core);
  return Math.max(0, 1 - weight(met) / weight(whole));
}

export function diskOf(share: number, graze: number, target: number, impactor: number): number {
  const [most, usual, power] = DISK;
  const passed = share * passedOf(graze, target, impactor);
  return most * Real.pow(usual / share, power) * Real.pow(passed, 2);
}

export function vaporOf(mass: number, share: number, icy: boolean): number {
  const heat = VAPOR[icy ? "ice" : "rock"];
  return 1 - Real.exp((-heat * share * (1 - share) * mass) / EARTH_MASS);
}

export function layingOrbit(mass: number, radius: number, icy: boolean): number {
  const grain = GRAIN[icy ? "ice" : "rock"];
  return LAID.reach * ROCHE * radius * Real.cbrt(densityOf(mass, radius) / grain);
}

function intactOf(share: number, graze: number, shy: number, luck: number): [number, number] {
  if (graze > CAUGHT_GRAZE && shy < CAUGHT_SHY) {
    return [share, CAUGHT_REACH];
  }
  const [least, most] = INTACT_SHARES[graze < INTACT_GRAZE[1] ? 0 : 1];
  const part = least * Real.pow(most / least, luck);
  return [Math.min(share, part / (1 + part)), INTACT_REACH];
}

function swungOf(moon: number, planet: number, orbit: number): number {
  return moon * planet * Math.sqrt((GRAVITY * orbit) / (moon + planet));
}

export function strikeOf(strike: Strike): Struck {
  const { target, impactor, offset, rate, radius, turning, icy, luck } = strike;
  const whole = target.mass + impactor.mass;
  const share = impactor.mass / whole;
  const lever = cross(offset, rate);
  const apart = lengthOf(offset);
  const swift = lengthOf(rate);
  const graze = lengthOf(lever) / (apart * swift);
  const shy = mergingPace(share, graze) - swift / Math.sqrt((2 * GRAVITY * whole) / apart);
  const energy = 0.5 * share * (1 - share) * Real.pow(swift, 2);
  const parted: Struck = {
    merged: false,
    energy,
    mass: target.mass,
    disk: 0,
    escaped: { mass: 0, spin: STILL },
    moon: null,
    spin: target.spin,
  };
  if (shy < 0) {
    return parted;
  }
  const swing = scale(lever, share * target.mass);
  const total = add(target.spin, impactor.spin, swing);
  const along = normalize(total);
  const matter = icy ? "ice" : "rock";
  const born = () => {
    if (icy && whole < INTACT_MOST && graze > INTACT_GRAZE[0]) {
      const [part, reach] = intactOf(share, graze, shy, luck);
      return { disk: part, part, orbit: reach * radius, thrown: 0, whole: true };
    }
    const disk = diskOf(share, graze, target.radius, impactor.radius);
    const vapor = vaporOf(whole, share, icy);
    const kept = LAID.share * (1 - vapor + vapor * VAPOR_KEPT[matter]);
    const part = whole < LARGE_MOST[matter] && kept * disk >= MOON_LEAST ? kept * disk : 0;
    const orbit = layingOrbit(whole, radius, icy);
    return { disk, part, orbit, thrown: part > 0 ? THROWN * disk : 0, whole: false };
  };
  const { disk, part, orbit, thrown, whole: intact } = born();
  const flat = flattenedOf(limitOf(turning), turning, softOf(turning));
  const wide = radius * Real.pow(1 - flat, -1 / 3);
  const leftBy = (kept: boolean, shed: number) => {
    const moon = kept ? whole * part : 0;
    const flung = kept ? whole * thrown : 0;
    const gone = whole * shed;
    const mass = whole - moon - flung - gone;
    const fleeing = (at: number) => Math.sqrt(2 * GRAVITY * mass * at);
    const swung = swungOf(moon, mass, orbit);
    const taken = flung * fleeing(orbit) + gone * fleeing(wide);
    const spin = lengthOf(total) - swung - taken;
    const most = fullOf(turning) * unitOf({ mass, radius });
    return { moon, mass, swung, taken, spin, over: spin - most, escaped: flung + gone };
  };
  const kept = part > 0 && dot(total, swing) > 0 && leftBy(true, 0).spin >= 0;
  let low = 0;
  let high = leftBy(kept, 0).over > 0 ? SHED_MOST : 0;
  if (high > 0 && leftBy(kept, high).over > 0) {
    return parted;
  }
  for (let halving = 0; high > 0 && halving < HALVINGS; halving++) {
    const middle = (low + high) / 2;
    if (leftBy(kept, middle).over > 0) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const left = leftBy(kept, high);
  return {
    merged: true,
    energy,
    mass: left.mass,
    disk: whole * disk,
    escaped: { mass: left.escaped, spin: scale(along, left.taken) },
    moon: kept ? { mass: left.moon, orbit, spin: scale(along, left.swung), whole: intact } : null,
    spin: scale(along, left.spin),
  };
}

function normal(random: Random): number {
  return Math.sqrt(-2 * Real.log(1 - random.next())) * Real.cos(2 * Math.PI * random.next());
}

function anyVector(random: Random): Vector {
  return { x: normal(random), y: normal(random), z: normal(random) };
}

export function unitOf({ mass, radius }: Pick<Merging, "mass" | "radius">): number {
  return mass * Math.sqrt(GRAVITY * mass * radius);
}

export function stirredSpin(
  random: Random,
  body: Pick<Merging, "mass" | "radius" | "turning">,
): Vector {
  const drawn = scale(anyVector(random), STIRRED);
  const most = fullOf(body.turning) / lengthOf(drawn);
  return scale(drawn, Math.min(1, most) * unitOf(body));
}

export function anyhow(random: Random, spin: number): Vector {
  return scale(normalize(anyVector(random)), spin);
}

function grazeMost(share: number, pace: number): number {
  let [low, high] = [0, 1];
  if (mergingPace(share, high) >= pace) {
    return high;
  }
  for (let halving = 0; halving < HALVINGS; halving++) {
    const middle = (low + high) / 2;
    if (mergingPace(share, middle) >= pace) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return low;
}

function drawnMeeting(random: Random, calm: boolean): Meeting {
  const [least, most] = SHARES;
  const share = least * Real.pow(most / least, random.next());
  const graze = Math.sqrt(random.next());
  const haste = HASTE * Real.log(1 - random.next());
  return { share, graze, pace: calm ? 1 : Math.sqrt(1 - haste) };
}

function toldMeeting(random: Random, { mass, whole, heat }: Blow, radius: number): Meeting {
  const share = mass / whole;
  const apart = radius * (Real.cbrt(share) + Real.cbrt(1 - share));
  const fast = (heat * apart) / (mass * (1 - share) * GRAVITY * whole);
  const pace = Math.min(Math.sqrt(Math.max(CIRCLING, 1 + fast)), HEAD_ON * mergingPace(share, 0));
  return { share, graze: grazeMost(share, pace) * Math.sqrt(random.next()), pace };
}

export function drawStrike(random: Random, body: Merging, blow?: Blow): Strike {
  const { mass, radius, turning, icy, calm, spin } = body;
  const { share, graze, pace } =
    blow === undefined ? drawnMeeting(random, calm) : toldMeeting(random, blow, radius);
  const [target, impactor] = [1 - share, share].map((part) => ({
    mass: part * mass,
    radius: Real.cbrt(part) * radius,
    spin: STILL,
  }));
  const apart = target.radius + impactor.radius;
  const swift = pace * Math.sqrt((2 * GRAVITY * mass) / apart);
  const luck = random.next();
  const about = normalize(anyVector(random));
  const side = normalize(cross(about, anyVector(random)));
  return {
    target: { ...target, spin },
    impactor,
    offset: scale(side, apart),
    rate: add(
      scale(side, -swift * Math.sqrt(1 - Real.pow(graze, 2))),
      scale(cross(about, side), swift * graze),
    ),
    radius,
    turning,
    icy,
    luck,
  };
}

export function drawStruck(
  random: Random,
  body: Merging,
  fits: (struck: Struck) => boolean = () => true,
  blow?: Blow,
): Struck {
  for (;;) {
    const struck = strikeOf(drawStrike(random, body, blow));
    if (struck.merged && fits(struck)) {
      return struck;
    }
  }
}
