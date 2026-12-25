import assert from "node:assert/strict";
import { test } from "node:test";
import { takenBy } from "./taken.ts";
import type { Taken } from "./world.ts";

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
