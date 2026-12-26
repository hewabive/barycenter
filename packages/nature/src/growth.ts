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
  cubed?: boolean;
  levels?: Level[];
}

export interface Part {
  solids: number;
  gas: number;
}

const COOLED = { time: 0.4, core: 1.7, most: 0.5 };
const COOLED_TURNS = 6;

export function levelsOf({ done, levels }: Growth): Level[] {
  return levels ?? [{ time: done, mass: 1, gas: 1 }];
}

type Gathered = Part & { time: number; blow?: Omit<Blow, "heat"> };

function struckBy({ blow }: Gathered): { struck?: number } {
  if (blow === undefined) {
    return {};
  }
  return { struck: strikeOf(blow) / blow.whole };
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

export function gatheredBy(growth: Growth): number {
  return levelsOf(growth)[0].time;
}

export function joinedAt(growth: Growth, time: number): number {
  const reached = levelsOf(growth).findLast((level) => level.time <= time);
  return reached?.time ?? gatheredBy(growth);
}

export function shareAt(growth: Growth, time: number): number {
  if (time >= growth.done) {
    return 1;
  }
  const levels = levelsOf(growth);
  const reached = levels.findLast((level) => level.time <= time);
  if (reached !== undefined) {
    return reached.mass;
  }
  const part = Math.max(0, time / levels[0].time);
  return levels[0].mass * (growth.cubed ? Real.pow(part, 3) : part);
}

export function timeOf(growth: Growth, share: number): number {
  const levels = levelsOf(growth);
  const [first] = levels;
  if (share <= first.mass) {
    const part = share / first.mass;
    return first.time * (growth.cubed ? Real.cbrt(part) : part);
  }
  return (levels.find(({ mass }) => mass >= share) ?? levels[levels.length - 1]).time;
}

export function paceAt(growth: Growth, time: number): number {
  const [first] = levelsOf(growth);
  if (time >= first.time) {
    return 0;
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
