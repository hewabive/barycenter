import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Sketch,
  SUN_MASS,
  sketchSystem,
  starborn,
  surveySystem,
  zonesOf,
} from "../src/index.ts";

const SEEDS = [1, 2, 3, 4, 5, 6];
const UNMODULED = [31, 33, 37];

const starsOf = ({ bodies }: Sketch) =>
  bodies.filter(({ physics }) => starborn(physics)).map(({ physics }) => physics);

test("an empirical system lays every zone by the layer and none by the module", () => {
  for (const seed of SEEDS) {
    const system = sketchSystem(seed, { star: null, layout: "empirical" });
    const zones = zonesOf(system);
    assert.ok(zones.length > 0, `seed ${seed}`);
    for (const { star, by, ledger, free } of zones) {
      assert.equal(by, "layer", `seed ${seed}, ${star}`);
      assert.equal(ledger, null, `seed ${seed}, ${star}`);
      assert.deepEqual(free.thrown, [], `seed ${seed}, ${star}`);
    }
  }
  const sun = sketchSystem(SEEDS[0], { star: SUN_MASS, layout: "empirical" });
  assert.ok(zonesOf(sun).every(({ by }) => by === "layer"));
  assert.ok(sun.bodies.some(({ physics }) => !starborn(physics)));
});

test("a system is laid by processes unless told", () => {
  for (const seed of SEEDS.slice(0, 2)) {
    const told = sketchSystem(seed, { star: null, layout: "process" });
    assert.deepEqual(sketchSystem(seed, { star: null }).bodies, told.bodies);
    assert.ok(
      zonesOf(told).some(({ by }) => by === "module"),
      `seed ${seed}`,
    );
  }
});

test("the same seed in the two layouts keeps its stars and lays anew only the zones of the module", () => {
  for (const seed of SEEDS.slice(0, 4)) {
    const [made, drawn] = (["process", "empirical"] as const).map((layout) =>
      sketchSystem(seed, { star: null, layout }),
    );
    assert.equal(drawn.bodies[0].name, made.bodies[0].name, `seed ${seed}`);
    assert.deepEqual(
      starsOf(drawn).map(({ mass, age }) => [mass, age]),
      starsOf(made).map(({ mass, age }) => [mass, age]),
      `seed ${seed}`,
    );
    assert.deepEqual(
      zonesOf(drawn).map(({ pair }) => pair),
      zonesOf(made).map(({ pair }) => pair),
      `seed ${seed}`,
    );
    assert.notDeepEqual(drawn.bodies, made.bodies, `seed ${seed}`);
  }
  for (const seed of UNMODULED) {
    const made = sketchSystem(seed, { star: null });
    assert.ok(
      zonesOf(made).every(({ by }) => by === "layer"),
      `seed ${seed}`,
    );
    assert.deepEqual(sketchSystem(seed, { star: null, layout: "empirical" }).bodies, made.bodies);
  }
});

test("a system kept for the next call is of the layout asked", () => {
  const [seed] = SEEDS;
  const made = surveySystem(seed, { star: null });
  const drawn = surveySystem(seed, { star: null, layout: "empirical" });
  assert.notDeepEqual(drawn.bodies, made.bodies);
  sketchSystem(seed, { star: null });
  assert.deepEqual(surveySystem(seed, { star: null, layout: "empirical" }).bodies, drawn.bodies);
  sketchSystem(seed, { star: null, layout: "empirical" });
  assert.deepEqual(surveySystem(seed, { star: null }).bodies, made.bodies);
});
