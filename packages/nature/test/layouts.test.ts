import assert from "node:assert/strict";
import { test } from "node:test";
import { zoneOf } from "../forming/laid.ts";
import { hostOf, SUN } from "../forming/seen.ts";
import type { Zone } from "../src/drafts.ts";
import {
  EARTH_MASS,
  type Sketch,
  SUN_MASS,
  sketchSystem,
  starborn,
  surveySystem,
  zonesOf,
} from "../src/index.ts";
import { diceOf, type LaidFrom, layoutOf, type Placed } from "../src/layout.ts";
import { heldBy, lightAt, lightWithin } from "../src/temperate.ts";

const SEEDS = [1, 2, 3, 4, 5, 6];
const UNMODULED = [31, 33, 37];

const LADDER_MOST = 30 * EARTH_MASS;

function placedIn(zone: Zone, seed: number, from: LaidFrom): Placed[] {
  const laying = layoutOf(zone, diceOf(seed, 0), SUN.age, 1, from);
  const placed: Placed[] = [];
  for (let step = laying.next(); !step.done; step = laying.next(step.value.mass)) {
    placed.push(step.value);
  }
  return placed;
}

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

test("round a star of 3900 to 6300 K the empirical layout draws the window of Bryson and others, with no ladder body under 30 Earths in it", () => {
  let drawn = 0;
  for (let seed = 1; seed <= 8; seed++) {
    const zone = zoneOf(seed, SUN);
    assert.ok(heldBy(zone.centre.heat));
    const lit = ({ orbit }: Placed) => lightWithin(lightAt(zone.centre.glow, orbit));
    assert.ok(placedIn(zone, seed, "process").every(({ kind }) => kind !== "temperate"));
    const laid = placedIn(zone, seed, "empirical").sort((one, two) => one.orbit - two.orbit);
    for (const body of laid) {
      if (body.kind === "ladder" && !body.dwarf && body.mass < LADDER_MOST) {
        assert.ok(!lit(body), `seed ${seed}`);
      }
      if (body.kind === "temperate") {
        drawn++;
        assert.ok(lit(body) && body.born === body.orbit && body.lot.gas === 0, `seed ${seed}`);
      }
    }
    for (const [at, outer] of laid.slice(1).entries()) {
      const inner = laid[at];
      if (inner.kind === "temperate" || outer.kind === "temperate") {
        assert.ok(
          inner.orbit * (1 + inner.stretch) < outer.orbit * (1 - outer.stretch),
          `seed ${seed}, ${inner.kind} and ${outer.kind} cross`,
        );
      }
    }
  }
  assert.ok(drawn > 0);
});

test("round a star outside 3900 to 6300 K the empirical layout lays as the layer of the process one", () => {
  for (const suns of [0.08, 2.5, 3]) {
    const zone = zoneOf(1, hostOf(suns, 1));
    assert.ok(!heldBy(zone.centre.heat), `${zone.centre.heat}`);
    const [made, drawn] = (["process", "empirical"] as const).map((from) =>
      JSON.stringify(placedIn(zone, 1, from)),
    );
    assert.notEqual(made, "[]");
    assert.equal(drawn, made);
  }
});
