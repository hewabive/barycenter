import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR } from "../src/index.ts";
import { YEAR } from "../src/physics.ts";
import { type Lasting, lastedOf } from "./lasting.ts";
import { spread } from "./spread.ts";
import { COLLIDED, laidAs, planOf, SWUNG_ACROSS, YOUNG_GIANT } from "./worlds.ts";

const WINDOW = [1, 2, 3, 5, 4, ...Array.from({ length: 38 }, (_, at) => at + 6)];
const lastingIn = (name: string, seeds: number[]) =>
  spread<Lasting[]>(new URL("./lasting.ts", import.meta.url), name, seeds, 3);

test("a body read at one age is at every later one a body, swallowed, freed, gathered or lost by a rule, it falls at one time whatever age it is read at, and the list of what a star swallowed names only bodies that were", async () => {
  const parts = [
    ...(await lastingIn("lastingAtSunOf", WINDOW)),
    ...(await lastingIn("lastingOf", WINDOW)),
  ].flat();
  const sumOf = (key: "reads" | "falls" | "losses" | "swung") =>
    parts.reduce((total, part) => total + part[key], 0);
  const failures = parts.flatMap((part) => part.failures);
  assert.deepEqual(failures, []);
  const told = `${sumOf("falls")} falls and ${sumOf("losses")} losses, ${sumOf("swung")} by cycles, in ${sumOf("reads")} reads`;
  assert.ok(sumOf("falls") > 0, told);
});

const ROUND_COLLISION = [-50, 1900, 1e5].map((years) => COLLIDED + years * YEAR);

test("a planet that a late collision leaves to cycles, and they carry across another, is lost by their rule, whether it is read as it swings or not", () => {
  const swung = SWUNG_ACROSS.map((world) => {
    const [before, , after] = ROUND_COLLISION.map((age) =>
      laidAs(world, age).bodies.filter(({ parent }) => parent === 0),
    );
    assert.equal(before.length, after.length + 1, `${world.label}: one is lost`);
    for (const { name, slanted } of [...before, ...after]) {
      assert.notEqual(slanted?.by, "cycles", `${world.label}: ${name} swings`);
    }
    const lasted = lastedOf(world.label, 1, planOf(world), ROUND_COLLISION);
    assert.deepEqual(lasted.failures, []);
    assert.equal(lasted.losses, 1, world.label);
    return lasted.swung;
  });
  assert.deepEqual(swung, [1, 0]);
});

test("a moon that lost its place sixty degrees from another does not come back", async () => {
  const failures = (await lastingIn("lastingOf", [24])).flat().flatMap((part) => part.failures);
  assert.deepEqual(failures, []);
});

test("a moon is a body while its planet is wide, as it was before and is after", () => {
  const readAt = (age: number) => laidAs(YOUNG_GIANT, age * GIGAYEAR).bodies.slice(1);
  const [settled, ...moons] = readAt(1);
  assert.equal(moons.length, 3, YOUNG_GIANT.label);
  for (const age of [0.0025, 0.003, 0.004]) {
    const [planet, ...then] = readAt(age);
    assert.ok(planet.physics.radius > 1.4 * settled.physics.radius, `wide at ${age}`);
    assert.ok(then[0].physics.orbit < 2.1 * planet.physics.radius, `close at ${age}`);
    assert.deepEqual(
      then.map(({ name }) => name),
      moons.map(({ name }) => name),
      `at ${age} billion years`,
    );
  }
});
