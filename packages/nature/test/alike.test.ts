import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { GIGAYEAR, type GivenSystem, SUN_MASS, surveySystem } from "../src/index.ts";
import { ASTRONOMICAL_UNIT, DAY, EARTH_MASS } from "../src/physics.ts";
import { madeOf } from "../src/probe.ts";
import { DRAWN, FIRST, heldAlike, heldKind, heldMake } from "./alike.ts";

test("a system is the same at every age, less what its star, its light and its tides took and with the seeds that became bodies since: the first of the seeds", () =>
  heldAlike(FIRST));

test("a given moon its planet's tide draws down keeps its seed, kind and make, and one drawn down to its planet comes back at no later age: moon-tides.md", () => {
  const done = 0.04 * GIGAYEAR;
  const mass = 1e-5 * EARTH_MASS;
  const make = madeOf(mass, { kept: 0, iron: 0.2, vigor: 0.7 });
  const slow = madeOf(EARTH_MASS, { gas: 0, kept: 0, iron: 0.3, vigor: 0.7 });
  const planet = {
    orbit: 1.5 * ASTRONOMICAL_UNIT,
    mass: EARTH_MASS,
    tilt: 0,
    done,
    begun: done,
    told: { ...slow, free: 20 * DAY },
    moons: [1e8, 1.38e8].map((orbit) => ({ mass, orbit, stretch: 0, told: make })),
  };
  const star = { mass: SUN_MASS, vigor: 0.5, luck: 0.5 };
  const layout: GivenSystem = { star, cloud: cloudOf(1), zones: [{ planets: [planet] }] };
  const moonsAt = (age: number) =>
    surveySystem(1, { star: null, age: age * GIGAYEAR, layout }).bodies.slice(2);
  const [young, prime, old] = [0.3, 4.5, 9.9].map(moonsAt);
  assert.equal(young.length, 2);
  const [fallen, falling] = young;
  for (const [age, later] of [
    [4.5, prime],
    [9.9, old],
  ] as const) {
    const names = later.map(({ name }) => name);
    assert.deepEqual(names, [falling.name], `${fallen.name} is drawn down by ${age}`);
  }
  for (const [once, body] of [
    [falling, prime[0]],
    [prime[0], old[0]],
  ]) {
    const [before, after] = [once.physics.orbit, body.physics.orbit];
    const label = `from ${before} to ${after} m`;
    assert.ok(after < DRAWN * before, label);
    heldKind(once, body, label);
    heldMake(once, body, label);
  }
});
