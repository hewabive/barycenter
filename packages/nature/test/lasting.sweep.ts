import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, SUN_MASS } from "../src/index.ts";
import { YEAR } from "../src/physics.ts";
import {
  heldThrough,
  LADDER,
  LANES,
  type Lasting,
  lastedInParts,
  lastedOf,
  lastingThrough,
  nothingKnown,
  ownStar,
  SEEDS,
} from "./lasting.ts";
import {
  COLLIDED,
  diskGoneOf,
  FALLING_WITH_GATHERED,
  laidAs,
  planOf,
  SWUNG_ACROSS,
  YOUNG_GIANT,
} from "./worlds.ts";

let read: Promise<Lasting[]> | undefined;
const firstRead = () => {
  read ??= lastingThrough(LANES[0]);
  return read;
};

test("a body read at one age is at every later one a body, swallowed, freed, gathered or lost by a rule, it falls at one time whatever age it is read at, and the list of what a star swallowed names only bodies that were", async () => {
  heldThrough(await firstRead(), LANES[0]);
});

test("the lanes of the long sweeps hold each of their seeds once round a Sun and once round its own star, from the first age of the ladder to the last, each part from the age the one before it ends at", () => {
  for (const star of [SUN_MASS, null]) {
    const asked = LANES.flat().filter((one) => one.star === star);
    const seeds = new Set(asked.map(({ seed }) => seed));
    assert.deepEqual(
      [...seeds].sort((one, other) => one - other),
      SEEDS,
    );
    for (const seed of SEEDS) {
      const held = asked.filter((one) => one.seed === seed);
      const parts = held.flatMap(({ parts }) => parts);
      const ages = parts.flatMap((part, at) => (at === 0 ? part : part.slice(1)));
      assert.deepEqual(
        parts.slice(1).map(([first]) => first),
        parts.slice(0, -1).map((part) => part[part.length - 1]),
        `seed ${seed}`,
      );
      assert.deepEqual(
        ages.filter((age) => LADDER.includes(age)),
        LADDER,
        `seed ${seed}`,
      );
      assert.deepEqual([...new Set(held.flatMap(({ ladder }) => ladder))], ages, `seed ${seed}`);
    }
  }
});

const ROUND_COLLISION = [-50, 1900, 1e5].map((years) => COLLIDED + years * YEAR);

test("a planet that a late collision leaves to cycles, and they carry across another, is lost by their rule, whether it is read as it swings or not", () => {
  const seen = SWUNG_ACROSS.map((world) => {
    const [before, between, after] = ROUND_COLLISION.map((age) =>
      laidAs(world, age).bodies.filter(({ parent }) => parent === 0),
    );
    assert.equal(before.length, after.length + 1, `${world.label}: one is lost`);
    for (const { name, slanted } of [...before, ...after]) {
      assert.notEqual(slanted?.by, "cycles", `${world.label}: ${name} swings`);
    }
    const lasted = lastedOf(world.label, 1, planOf(world), ROUND_COLLISION);
    assert.deepEqual(lasted.failures, []);
    assert.deepEqual([lasted.losses, lasted.swung], [1, 1], world.label);
    const parts = [ROUND_COLLISION.slice(0, 2), ROUND_COLLISION.slice(1)].map((ages) => {
      const known = nothingKnown();
      lastedOf(world.label, 1, planOf(world), ages, known);
      return known;
    });
    const whole = lastedInParts(parts, (known) =>
      lastedOf(world.label, 1, planOf(world), ROUND_COLLISION, known),
    );
    assert.deepEqual(whole, lasted, `${world.label}: read in parts`);
    return between.some(({ slanted }) => slanted?.by === "cycles");
  });
  assert.deepEqual(seen, [true, false]);
});

test("a given planet its star of 1 Sun swallows with its moons falls at one time, whatever age it is read at", () => {
  for (const world of FALLING_WITH_GATHERED) {
    const lasted = lastedOf(world.label, 1, planOf(world));
    assert.deepEqual(lasted.failures, [], world.label);
    assert.ok(lasted.falls > 0, `${world.label}: ${lasted.falls} falls in ${lasted.reads} reads`);
  }
});

test("a moon that lost its place sixty degrees from another does not come back", async () => {
  const lasted = (await firstRead()).find(({ what }) => what === ownStar(24));
  assert.deepEqual(lasted?.failures, []);
});

test("a moon is a body while its planet is wide, as it was before and is after", () => {
  const readAt = (age: number) => laidAs(YOUNG_GIANT, age * GIGAYEAR).bodies.slice(1);
  const [settled, ...moons] = readAt(1);
  assert.equal(moons.length, 3, YOUNG_GIANT.label);
  const gone = diskGoneOf(YOUNG_GIANT) / GIGAYEAR;
  for (const age of [0.6, 0.7, 0.9].map((share) => share * gone)) {
    const [planet, ...then] = readAt(age);
    assert.ok(then.length > 0, `moons at ${age}`);
    assert.ok(planet.physics.radius > 1.4 * settled.physics.radius, `wide at ${age}`);
    assert.ok(then[0].physics.orbit < 2.1 * planet.physics.radius, `close at ${age}`);
    assert.deepEqual(
      then.map(({ name }) => name),
      moons.map(({ name }) => name),
      `at ${age} billion years`,
    );
  }
});
