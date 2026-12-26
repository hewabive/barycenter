import assert from "node:assert/strict";
import { test } from "node:test";
import { PUBLISHED, rootMeanSquare } from "./struck.ts";
import { takenBy } from "./taken.ts";
import type { Taken } from "./world.ts";

type Counted = Exclude<keyof Taken, "spins">;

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

test("made systems keep of the spins and moons impacts leave rocky planets what published growth allows", async () => {
  const parts = await takenBy();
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
});
