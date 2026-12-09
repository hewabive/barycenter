import assert from "node:assert/strict";
import { test } from "node:test";
import { zoneOf } from "../forming/laid.ts";
import { hostOf, SUN } from "../forming/seen.ts";
import { GIANT_ORBITS, innerEdgeOf, suppressionOf } from "../src/architecture.ts";
import { pivotOf } from "../src/cold.ts";
import type { Zone } from "../src/drafts.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  type Sketch,
  STAR_LEAST,
  SUN_GLOW,
  SUN_MASS,
  sketchSystem,
  starborn,
  surveySystem,
  zonesOf,
} from "../src/index.ts";
import { diceOf, type LaidFrom, layoutOf, type Placed } from "../src/layout.ts";
import { heldBy, lightAt, lightWithin, rockyMassOf } from "../src/temperate.ts";
import { coinedOf } from "./systems.ts";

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

test("the same seed in the two layouts keeps its stars and zones and lays its planets anew", () => {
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
    const [made, drawn] = (["process", "empirical"] as const).map((layout) =>
      sketchSystem(seed, { star: null, layout }),
    );
    for (const system of [made, drawn]) {
      assert.ok(
        zonesOf(system).every(({ by }) => by === "layer"),
        `seed ${seed}`,
      );
    }
    assert.deepEqual(
      starsOf(drawn).map(({ mass, age }) => [mass, age]),
      starsOf(made).map(({ mass, age }) => [mass, age]),
      `seed ${seed}`,
    );
    assert.notDeepEqual(drawn.bodies, made.bodies, `seed ${seed}`);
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
      if ([inner.kind, outer.kind].some((kind) => kind === "temperate" || kind === "cold")) {
        assert.ok(
          inner.orbit * (1 + inner.stretch) < outer.orbit * (1 - outer.stretch),
          `seed ${seed}, ${inner.kind} and ${outer.kind} cross`,
        );
      }
    }
  }
  assert.ok(drawn > 0);
});

test("the empirical layout keeps of the ladder only its brown dwarf and lays each fit in its own span", () => {
  const zones = [
    ...[1, 2, 3, 4, 5, 6, 7, 8].map((seed) => ({ seed, zone: zoneOf(seed, SUN) })),
    ...[0.08, 0.3, 2.5, 3].map((suns) => ({ seed: 1, zone: zoneOf(1, hostOf(suns, 1)) })),
  ];
  const windowMasses = [0.5, 2.5].map((radius) => rockyMassOf(radius * EARTH_RADIUS));
  let cold = 0;
  for (const { seed, zone } of zones) {
    const { mass: star, glow, heat } = zone.centre;
    const edge = innerEdgeOf(star);
    const inWindow = ({ mass, orbit }: Placed) =>
      heldBy(heat) &&
      mass >= windowMasses[0] &&
      mass <= windowMasses[1] &&
      lightWithin(lightAt(glow, orbit));
    const made = placedIn(zone, seed, "process");
    assert.ok(made.every(({ kind }) => kind !== "cold" && kind !== "temperate"));
    for (const body of placedIn(zone, seed, "empirical")) {
      const where = `seed ${seed}, ${star / SUN_MASS} Suns, ${body.kind}`;
      if (body.kind === "ladder") {
        assert.ok(body.dwarf, where);
      } else if (body.kind === "inner") {
        assert.ok(body.orbit <= edge * (1 + 1e-12) && body.mass < LADDER_MOST, where);
      } else if (body.kind === "giant") {
        assert.ok(body.mass >= LADDER_MOST, where);
      } else if (body.kind === "temperate") {
        assert.ok(inWindow(body), where);
      } else {
        assert.equal(body.kind, "cold");
        cold++;
        assert.ok(body.orbit > edge && body.orbit <= 5 * pivotOf(star), where);
        assert.ok(body.mass < LADDER_MOST && !inWindow(body), where);
        assert.ok(body.born === body.orbit, where);
      }
    }
  }
  assert.ok(cold > 0);
});

test("the empirical layout lays the giants of stars of every mass in AU, the process layer where the star gives the Sun's light, and builds their systems", () => {
  const span = (reach: number) => [
    GIANT_ORBITS.from * reach * (1 - 1e-12),
    GIANT_ORBITS.reach * reach,
  ];
  let giants = 0;
  let planets = 0;
  for (const suns of [0.1, 0.3, 0.6, 1.6, 2.5]) {
    for (const seed of [4, 5, 6]) {
      const zone = zoneOf(seed, hostOf(suns, 1));
      const where = `seed ${seed}, ${suns} Suns`;
      const [least, most] = span(ASTRONOMICAL_UNIT);
      for (const { kind, orbit } of placedIn(zone, seed, "empirical")) {
        if (kind === "giant") {
          giants++;
          assert.ok(orbit >= least && orbit < most, where);
        }
      }
      if (suns > 2) {
        const [low, high] = span(Math.sqrt(zone.centre.glow / SUN_GLOW) * ASTRONOMICAL_UNIT);
        for (const { kind, orbit } of placedIn(zone, seed, "process")) {
          assert.ok(kind !== "giant" || (orbit >= low && orbit < high), where);
        }
      }
      const system = sketchSystem(seed, { star: suns * SUN_MASS, layout: "empirical" });
      assert.ok(system.bodies.length > 0, where);
      planets += system.bodies.filter(({ physics }) => !starborn(physics)).length;
    }
  }
  assert.ok(giants >= 5 && planets > 0, `${giants} giants`);
});

test("the S_bin coin of a zone reads its nearest stellar companion at every level, never a brown dwarf, in the seeds of issue #239 (Moe and Kratter 2021)", () => {
  const coined = (seed: number) => {
    const zones = zonesOf(sketchSystem(seed, { star: null, layout: "empirical" }));
    const all = coinedOf(zones);
    for (const { zone, level, stellar } of all) {
      assert.equal(zone.companion, stellar, `seed ${seed}, ${zone.star} at level ${level}`);
    }
    return { first: zones[0].star, all };
  };
  const lone = coined(267);
  const round = lone.all.filter(({ zone }) => zone.star === lone.first);
  assert.ok(round.every(({ zone }) => suppressionOf(zone.companion ?? undefined) === 1));
  assert.ok(round.some(({ nearest }) => nearest !== null && nearest.mass < STAR_LEAST));
  for (const seed of [657, 703]) {
    const groups = coined(seed).all.filter(({ under }) => under);
    assert.ok(groups.length > 0, `seed ${seed}`);
    for (const { zone } of groups) {
      assert.equal(zone.companion, zone.centre.orbit, `seed ${seed}, ${zone.star}`);
      assert.ok(suppressionOf(zone.companion ?? undefined) < 1, `seed ${seed}, ${zone.star}`);
    }
  }
});
