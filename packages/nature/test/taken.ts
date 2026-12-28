import assert from "node:assert/strict";
import { spread } from "./spread.ts";
import { PUBLISHED, rootMeanSquare } from "./struck.ts";
import { GIVEN, type Taken } from "./world.ts";

type Counted = Exclude<keyof Taken, "spins">;

const STARTS = [1, GIVEN.from, GIVEN.merged, GIVEN.low, GIVEN.to + 1];
const between = (from: number, to: number) =>
  Array.from({ length: to - from }, (_, at) => from + at);
const halves = STARTS.slice(1).map((end, at) => {
  const from = STARTS[at];
  const middle = (from + end) / 2;
  return { first: between(from, middle), rest: between(middle, end) };
});
export const FIRST = halves.flatMap(({ first }) => first);
export const REST = halves.flatMap(({ rest }) => rest);

const read = new Map<number[], Promise<Taken[]>>();

export function takenThrough(seeds: number[]): Promise<Taken[]> {
  const taken =
    read.get(seeds) ?? spread<Taken>(new URL("./world.ts", import.meta.url), "takenOf", seeds, 3);
  read.set(seeds, taken);
  return taken;
}

export function heldTurns(parts: Taken[]): void {
  const sum = (key: Counted) => parts.reduce((total, part) => total + part[key], 0);
  const held = sum("held");
  const nearer = sum("nearer");
  assert.ok(held > 0 && held < 30, `${held} planets turn with a moon`);
  assert.ok(nearer > 20, `${nearer} moons were nearer when their system was young`);
  const kept = sum("kept");
  assert.ok(kept > 80, `${kept} planets with moons gained no angular momentum`);
}

export function heldNear(parts: Taken[]): void {
  const sum = (key: Counted) => parts.reduce((total, part) => total + part[key], 0);
  const near = sum("near");
  const free = sum("free");
  const tied = sum("tied");
  assert.ok(near > 25, `${near} of ${free} moons circle faster than the turn`);
  assert.ok(tied > 0, `${tied} moons of planets held by their star, ${free} of others`);
}

export function heldStruck(parts: Taken[]): void {
  const spins = parts.flatMap((part) => part.spins);
  const mean = rootMeanSquare(spins);
  const [least, most] = PUBLISHED;
  assert.ok(spins.length > 30 && mean > least && mean < most, `${mean} of ${spins.length}`);
  const heaviest = Math.max(...parts.map((part) => part.heaviest));
  assert.ok(heaviest > 0.01 && heaviest < 0.06, `${heaviest}`);
  const sum = (key: Counted) => parts.reduce((total, part) => total + part[key], 0);
  const [earths, lunar] = [sum("earths"), sum("lunar")];
  assert.ok(earths > 80 && lunar > 0.02 * earths && lunar < 0.25 * earths, `${lunar} of ${earths}`);
  const [midway, theirs] = [sum("midway"), sum("midwayLunar")];
  const scatter = Math.sqrt((midway * 3) / 16);
  const allowed = theirs > midway / 45 && theirs < midway / 4 + scatter;
  assert.ok(allowed, `${theirs} of ${midway} at 0.5 to 4 AU`);
}
