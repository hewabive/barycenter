import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, sketchSystem, surveySystem, TIME_POWER } from "@barycenter/nature";
import { clocked, shearOf } from "../src/clocked.ts";

test("the drawn scale takes the periods of the real one and keeps its own sizes", () => {
  const plan = { star: null, age: 0.003 * GIGAYEAR, layout: "empirical" as const };
  const real = surveySystem(6, plan);
  const game = sketchSystem(6, plan);
  const sizes = game.bodies.map(({ radius, orbit }) => ({ radius, orbit }));
  const { bodies } = game;
  assert.equal(shearOf(bodies), 1.5 * TIME_POWER);
  assert.equal(clocked(game, real).bodies, bodies);
  assert.equal(shearOf(bodies), 1.5);
  assert.deepEqual(
    bodies.map(({ radius, orbit }) => ({ radius, orbit })),
    sizes,
  );
  assert.ok(bodies.some(({ disks }) => disks.length > 0));
  bodies.forEach((body, at) => {
    const { year, day, disks, phase } = real.bodies[at];
    assert.deepEqual([body.year, body.day, body.phase], [year, day, phase]);
    assert.deepEqual(
      body.disks.map((lane) => lane.year),
      disks.map((lane) => lane.year),
    );
  });
});
