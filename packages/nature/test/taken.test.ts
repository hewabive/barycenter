import assert from "node:assert/strict";
import { test } from "node:test";
import { spread } from "./spread.ts";
import type { Mooned, Taken } from "./world.ts";

let taken: Promise<Taken[]> | null = null;

const takenBy = (): Promise<Taken[]> => {
  const seeds = Array.from({ length: 200 }, (_, at) => at + 1);
  taken ??= spread<Taken>(new URL("./world.ts", import.meta.url), "takenOf", seeds, 3);
  return taken;
};

type Counted = Exclude<keyof Taken, "days">;

test("tides have taken the moons they could reach and left a planet turning with a heavy one, and none turning faster than its star holds it gains spin", async () => {
  const parts = await takenBy();
  const sum = (key: Counted) => parts.reduce((total, part) => total + part[key], 0);
  const held = sum("held");
  const nearer = sum("nearer");
  assert.ok(held > 0 && held < 60, `${held} planets turn with a moon`);
  assert.ok(nearer > 20, `${nearer} moons were nearer when their system was young`);
  const kept = sum("kept");
  assert.ok(kept > 80, `${kept} planets with moons gained no angular momentum`);
});

test("some moons circle faster than their planet turns, and planets held by their star keep some", async () => {
  const parts = await takenBy();
  const sum = (key: Counted) => parts.reduce((total, part) => total + part[key], 0);
  const near = sum("near");
  const free = sum("free");
  const tied = sum("tied");
  assert.ok(near > 50, `${near} of ${free} moons circle faster than the turn`);
  assert.ok(tied > 0, `${tied} moons of planets held by their star, ${free} of others`);
});

test("impacts leave rocky planets turning in hours, some with a large moon and none with a like one", async () => {
  const task = new URL("./world.ts", import.meta.url);
  const seeds = Array.from({ length: 100 }, (_, at) => at + 201);
  const more = await spread<Taken>(task, "takenOf", seeds, 3);
  const parts = [...(await takenBy()), ...more];
  const days = parts.flatMap((part) => part.days).sort((left, right) => left - right);
  const middle = days[Math.floor(days.length / 2)];
  const under = days.filter((day) => day < 8).length / days.length;
  assert.ok(days.length > 60 && middle > 2.5 && middle < 4, `${middle} of ${days.length}`);
  assert.ok(under > 0.75, `${under} turn in under 8 hours`);
  const heaviest = Math.max(...parts.map((part) => part.heaviest));
  assert.ok(heaviest > 0.01 && heaviest < 0.06, `${heaviest}`);
  const farther = Array.from({ length: 400 }, (_, at) => at + 301);
  const mooned = [...parts, ...(await spread<Mooned>(task, "moonedOf", farther, 3))];
  const all = (key: keyof Mooned) => mooned.reduce((total, part) => total + part[key], 0);
  const [earths, lunar] = [all("earths"), all("lunar")];
  assert.ok(earths > 80 && lunar > 0.02 * earths && lunar < 0.25 * earths, `${lunar} of ${earths}`);
  const [midway, theirs] = [all("midway"), all("midwayLunar")];
  assert.ok(theirs > midway / 45 && theirs < midway / 4, `${theirs} of ${midway} at 0.5 to 4 AU`);
});
