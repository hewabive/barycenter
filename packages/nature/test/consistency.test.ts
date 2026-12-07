import assert from "node:assert/strict";
import { test } from "node:test";
import { flawsOf, GIGAYEAR } from "../src/index.ts";
import { sketched } from "./systems.ts";

test("the parts of every solid body agree with each other at every age", () => {
  for (let seed = 1; seed <= 40; seed++) {
    for (const plan of [
      { star: null },
      { star: null, age: 0.003 * GIGAYEAR },
      { star: null, age: 0.03 * GIGAYEAR },
    ]) {
      const system = sketched(seed, plan);
      const found = flawsOf(system).map(
        ({ body, flaw }) =>
          `seed ${seed} at ${plan.age ?? "its age"}, ${system.bodies[body].name}: ${flaw}`,
      );
      assert.deepEqual(found, []);
    }
  }
});

test("a planet gives the moon an impact strikes from it no more water than it holds, so none keeps more water in its air than in itself", () => {
  for (const seed of [78, 180, 184, 187, 195]) {
    const system = sketched(seed, { star: null });
    const found = flawsOf(system)
      .filter(({ flaw }) => flaw === "more water in the air than in the body")
      .map(({ body }) => `seed ${seed}, ${system.bodies[body].name}`);
    assert.deepEqual(found, []);
  }
});
