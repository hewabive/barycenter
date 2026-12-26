import {
  type CoreRates,
  drinkingReachOf,
  type EnvelopeTerms,
  entryOf,
  envelopeAfterOf,
  envelopeRateOf,
  stallOf,
} from "./cores.ts";
import * as Real from "./real.ts";
import { type Cells, type Level, TRACE } from "./viscous.ts";

export interface Standing {
  time: number;
  orbit: number;
  solids: number;
  gas: number;
  rates: Pick<
    CoreRates,
    "core" | "cooling" | "contracting" | "solids" | "height" | "viscosity" | "gas" | "held"
  >;
}

export interface Taker {
  gas: number;
  path: Standing[];
  pace: number;
}

export interface Drawn {
  times: number[];
  gas: number[];
}

interface Zone {
  first: number;
  parts: number[];
}

const CALM = 0.1;
const FREE = 0.9;

function zoneInto(zone: Zone, orbit: number, half: number, { edges }: Cells): number {
  const { parts } = zone;
  const last = edges.length - 2;
  const [near, far] = [Math.max(edges[0], orbit - half), Math.min(edges[last + 1], orbit + half)];
  parts.length = 0;
  while (zone.first > 0 && edges[zone.first] > near) {
    zone.first--;
  }
  while (zone.first < last && edges[zone.first + 1] <= near) {
    zone.first++;
  }
  let whole = 0;
  for (let cell = zone.first; cell <= last && edges[cell] < far; cell++) {
    const [low, high] = [Math.max(near, edges[cell]), Math.min(far, edges[cell + 1])];
    const part = high > low ? Math.PI * (high - low) * (high + low) : 0;
    parts.push(part);
    whole += part;
  }
  return whole;
}

export function gasIn({ times, gas }: Drawn): (time: number) => number {
  if (times.length < 2) {
    return () => gas[0];
  }
  let after = 1;
  return (time) => {
    while (after < times.length - 1 && times[after] < time) {
      after++;
    }
    const span = times[after] - times[after - 1];
    const part = span > 0 ? Math.max(0, Math.min(1, (time - times[after - 1]) / span)) : 1;
    return gas[after - 1] + part * (gas[after] - gas[after - 1]);
  };
}

const gasOver = (path: Standing[]) =>
  gasIn({ times: path.map(({ time }) => time), gas: path.map(({ gas }) => gas) });

function standingAt(path: Standing[], pace: number) {
  let after = 1;
  return (time: number) => {
    while (after < path.length - 1 && path[after].time <= time) {
      after++;
    }
    const from = path[after - 1];
    const to = path[after] ?? from;
    const span = to.time - from.time;
    const part = span > 0 ? Math.max(0, Math.min(1, (time - from.time) / span)) : 0;
    const moved = pace === 0 ? 1 : Real.exp(pace * (time - path[0].time));
    return {
      rates: from.rates,
      solids: from.solids + part * (to.solids - from.solids),
      orbit: (from.orbit + part * (to.orbit - from.orbit)) * moved,
    };
  };
}

function afterOf(
  terms: EnvelopeTerms,
  gas: number,
  most: number,
  step: number,
  solids: number,
): number {
  const slowest = Math.max(gas, Math.min(most, stallOf(terms, solids)));
  const isHeld = envelopeRateOf(terms, slowest, solids) >= terms.held;
  return isHeld ? most : envelopeAfterOf(terms, gas, step, solids);
}

export function drawnTo(level: Level, until: number, takers: Taker[], star: number): Drawn[] {
  const { taken, cells } = level;
  const { areas } = cells;
  const start = level.time;
  const held = takers.map(({ gas }) => gas);
  const drawn = takers.map(({ gas }): Drawn => ({ times: [start], gas: [gas] }));
  const [before, wanted, got, asked, total] = [
    taken,
    ...Array.from({ length: 4 }, () => new Float64Array(taken.length)),
  ].map((row) => Float64Array.from(row));
  const hungry: {
    index: number;
    zone: Zone;
    standing: ReturnType<typeof standingAt>;
    gasAt: ReturnType<typeof gasOver>;
    last: number;
  }[] = [];
  const calm: { index: number; zone: Zone }[] = [];
  for (const [index, { path, pace, gas }] of takers.entries()) {
    const zone: Zone = { first: 0, parts: [] };
    const standing = standingAt(path, pace);
    if (path.some(({ rates }) => rates.gas >= CALM * rates.held)) {
      hungry.push({
        index,
        zone,
        standing,
        gasAt: gasOver(path),
        last: path[path.length - 1].time,
      });
      continue;
    }
    const { orbit, solids } = standing((start + until) / 2);
    const whole = zoneInto(zone, orbit, orbit * drinkingReachOf(solids + gas, star), cells);
    const grown = Math.max(0, path[path.length - 1].gas - gas);
    if (whole > 0 && grown > 0) {
      for (const [place, part] of zone.parts.entries()) {
        zone.parts[place] = (grown * part) / whole;
        wanted[zone.first + place] += zone.parts[place];
      }
      calm.push({ index, zone });
    }
  }
  let booked = start;
  const book = () => {
    if (level.time === booked) {
      return;
    }
    booked = level.time;
    for (let cell = 0; cell < taken.length; cell++) {
      const gone = total[cell] > 0 ? (taken[cell] - before[cell]) / total[cell] : 0;
      before[cell] = taken[cell];
      got[cell] += asked[cell] * gone;
      total[cell] = gone;
    }
    for (const { index, zone } of hungry) {
      for (const [place, share] of zone.parts.entries()) {
        held[index] += share * total[zone.first + place];
      }
      drawn[index].times.push(Math.min(booked, level.end));
      drawn[index].gas.push(held[index]);
    }
  };
  level.advance(until, (surface, step) => {
    book();
    const left = until - level.time;
    for (let cell = 0; cell < areas.length; cell++) {
      const lying = surface[cell] * areas[cell];
      asked[cell] =
        surface[cell] > TRACE ? Math.max(0, wanted[cell] - got[cell]) / (left * lying) : 0;
      total[cell] = asked[cell];
    }
    for (const { index, zone, standing, gasAt, last } of hungry) {
      const { rates, solids, orbit } = standing(level.time);
      const span = Math.max(0, Math.min(step, last - level.time));
      const gas = held[index];
      const mass = solids + gas;
      const whole = zoneInto(zone, orbit, orbit * drinkingReachOf(mass, star), cells);
      const { first, parts } = zone;
      const lying = parts.reduce((sum, part, place) => sum + part * surface[first + place], 0);
      if (!(lying > 0 && span > 0)) {
        parts.length = 0;
        continue;
      }
      const { height, viscosity } = rates;
      const entering = (entryOf(mass, star, orbit, height, viscosity) * lying) / whole;
      const most = gas + entering * span;
      const reckoned = gasAt(level.time + step);
      const grown =
        rates.gas < FREE * rates.held
          ? reckoned
          : afterOf({ ...rates, held: entering }, gas, most, span, solids);
      const rate = Math.max(0, Math.min(most, grown) - gas) / (step * lying);
      for (const [place, part] of parts.entries()) {
        parts[place] = (part * rate) / areas[first + place];
        total[first + place] += parts[place];
      }
    }
    return total;
  });
  book();
  for (const { index, zone } of calm) {
    for (const [place, part] of zone.parts.entries()) {
      const cell = zone.first + place;
      held[index] += (part * got[cell]) / wanted[cell];
    }
    drawn[index].times.push(Math.min(booked, level.end));
    drawn[index].gas.push(held[index]);
  }
  return drawn;
}
