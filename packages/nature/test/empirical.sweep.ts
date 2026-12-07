import assert from "node:assert/strict";
import { test } from "node:test";
import { sketchSystem, starborn } from "../src/index.ts";

const SEEDS = 500;

test("every system of seeds 1 to 500 is made in the empirical layout", () => {
  let planets = 0;
  for (let seed = 1; seed <= SEEDS; seed++) {
    const system = sketchSystem(seed, { star: null, layout: "empirical" });
    assert.ok(system.bodies.length > 0, `seed ${seed}`);
    planets += system.bodies.filter(({ physics }) => !starborn(physics)).length;
  }
  assert.ok(planets > SEEDS, `${planets}`);
});
