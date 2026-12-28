import { type Blow, strikeOf } from "./history.ts";
import * as Real from "./real.ts";

export interface Level {
  time: number;
  mass: number;
  gas: number;
  struck?: number;
}

export interface Growth {
  done: number;
  born?: number;
  cubed?: boolean;
  levels?: Level[];
  climb?: Level[];
}

export interface Part {
  solids: number;
  gas: number;
}

const COOLED = { time: 0.4, core: 1.7, most: 0.5 };
const COOLED_TURNS = 6;
export const TRICKLE = 1e-4;

export function levelsOf({ done, levels }: Growth): Level[] {
  return levels ?? [{ time: done, mass: 1, gas: 1 }];
}

export type Held = Part & { time: number };

type Gathered = Held & { blow?: Omit<Blow, "heat"> | null };

function struckBy({ blow }: Gathered): { struck?: number } {
  if (blow === undefined) {
    return {};
  }
  return { struck: blow === null ? 0 : strikeOf(blow) / blow.whole };
}

export function levelsBy(held: Gathered[], { solids, gas }: Part): Level[] {
  const last = held[held.length - 1];
  const kept = held.map(({ gas: then }) => (last.gas > 0 ? Math.min(1, then / last.gas) : 1));
  for (let at = kept.length - 2; at >= 0; at--) {
    kept[at] = Math.min(kept[at], kept[at + 1]);
  }
  return held.map((part, at) => ({
    time: part.time,
    mass: ((part.solids / last.solids) * solids + kept[at] * gas) / (solids + gas),
    gas: kept[at],
    ...struckBy(part),
  }));
}

export function climbOf(held: Held[], first: Level, gas: number): Level[] {
  const last = held[held.length - 1];
  const airy = gas * first.gas;
  return held.map((part) => {
    const drawn = last.gas > 0 ? part.gas / last.gas : 1;
    const dry = part.solids / last.solids;
    return {
      time: part.time,
      mass: dry * (first.mass - airy) + drawn * airy,
      gas: drawn * first.gas,
    };
  });
}

export function climbBy(climb: Level[], { mass, gas }: Level): Level[] {
  return climb.map((level) => ({
    time: level.time,
    mass: level.mass / mass,
    gas: gas > 0 ? level.gas / gas : level.gas,
  }));
}

function along(climb: Level[], next: number, sought: number, by: "time" | "mass" | "gas"): Level {
  const [from, to] = [climb[next - 1], climb[next]];
  const part = (sought - from[by]) / (to[by] - from[by]);
  const between = (key: "time" | "mass" | "gas") => from[key] + part * (to[key] - from[key]);
  return { time: between("time"), mass: between("mass"), gas: between("gas") };
}

function standingAt(climb: Level[], time: number): Level {
  const next = climb.findIndex((level) => level.time > time);
  if (next === 0) {
    return { time, mass: 0, gas: 0 };
  }
  return next < 0 ? climb[climb.length - 1] : along(climb, next, time, "time");
}

function firstWith(climb: Level[], share: number): Level {
  const next = climb.findIndex(({ mass }) => mass >= share);
  return next > 0 ? along(climb, next, share, "mass") : climb[next < 0 ? climb.length - 1 : 0];
}

export const isStruck = ({ struck }: Level): boolean => struck !== 0;

export function gatheredBy(growth: Growth): number {
  return levelsOf(growth)[0].time;
}

export function fedUntil(growth: Growth): number {
  const whole = gatheredBy(growth);
  const climb = growth.climb ?? [];
  const sought = (1 - TRICKLE) * (climb.at(-1)?.gas ?? 0);
  const next = climb.findIndex(({ gas }) => gas >= sought);
  return sought > 0 && next > 0 ? Math.min(whole, along(climb, next, sought, "gas").time) : whole;
}

export function joinedAt(growth: Growth, time: number): number {
  const reached = levelsOf(growth).findLast((level) => level.time <= time);
  return reached?.time ?? gatheredBy(growth);
}

export function shareAt(growth: Growth, time: number): number {
  if (time < (growth.born ?? 0)) {
    return 0;
  }
  const levels = levelsOf(growth);
  if (time >= Math.max(growth.done, levels[levels.length - 1].time)) {
    return 1;
  }
  const reached = levels.findLast((level) => level.time <= time);
  if (reached !== undefined) {
    return reached.mass;
  }
  if (growth.climb !== undefined) {
    return standingAt(growth.climb, time).mass;
  }
  const part = Math.max(0, time / levels[0].time);
  return levels[0].mass * (growth.cubed ? Real.pow(part, 3) : part);
}

export function timeOf(growth: Growth, share: number): number {
  const levels = levelsOf(growth);
  const [first] = levels;
  if (share <= first.mass) {
    if (growth.climb !== undefined) {
      return firstWith(growth.climb, share).time;
    }
    const part = share / first.mass;
    return Math.max(growth.born ?? 0, first.time * (growth.cubed ? Real.cbrt(part) : part));
  }
  return (levels.find(({ mass }) => mass >= share) ?? levels[levels.length - 1]).time;
}

export function timePast(growth: Growth, share: number): number {
  const levels = levelsOf(growth);
  return levels[0].mass > share
    ? timeOf(growth, share)
    : (levels.find(({ mass }) => mass > share) ?? levels[levels.length - 1]).time;
}

export function paceAt(growth: Growth, time: number): number {
  const [first] = levelsOf(growth);
  if (time >= first.time || time < (growth.born ?? 0)) {
    return 0;
  }
  const { climb } = growth;
  if (climb !== undefined) {
    const next = climb.findIndex((level) => level.time > time);
    const [from, to] = [climb[next - 1], climb[next]];
    return next > 0 ? Math.max(0, to.mass - from.mass) / (to.time - from.time) : 0;
  }
  const part = Math.max(0, time / first.time);
  return ((growth.cubed ? 3 * Real.pow(part, 2) : 1) * first.mass) / first.time;
}

export function standingShare(growth: Growth, share: number): number {
  const levels = levelsOf(growth);
  return share <= levels[0].mass
    ? share
    : (levels.findLast(({ mass }) => mass <= share) ?? levels[0]).mass;
}

function cooledUnder(most: number, heft: number): number {
  if (heft >= 1 + most) {
    return most;
  }
  const lead = most * Real.pow(heft, COOLED.core);
  let ratio = Math.min(most, lead);
  for (let turn = 0; turn < COOLED_TURNS; turn++) {
    const swell = Real.pow(1 + ratio, COOLED.core);
    ratio -= (ratio * swell - lead) / (swell * (1 + (COOLED.core * ratio) / (1 + ratio)));
  }
  return ratio;
}

export function gasWith(whole: number, growth: Growth, share: number): number {
  if (share >= 1 || whole === 0) {
    return whole;
  }
  const levels = levelsOf(growth);
  const [first] = levels;
  if (share >= first.mass) {
    const held = levels.findLast(({ mass }) => mass <= share) ?? first;
    return (whole * held.gas) / held.mass;
  }
  if (growth.climb !== undefined) {
    return share > 0 ? (whole * firstWith(growth.climb, share).gas) / share : 0;
  }
  const gas = whole * first.gas;
  const solids = first.mass - gas;
  if (!(solids > 0)) {
    return share > 0 ? 1 : 0;
  }
  const part = share / first.mass;
  const time = Real.pow(growth.cubed ? Real.cbrt(part) : part, COOLED.time);
  const ratio = cooledUnder(Math.min(COOLED.most, gas / solids) * time, share / solids);
  return Math.max(share > solids ? 1 - solids / share : 0, ratio / (1 + ratio));
}
