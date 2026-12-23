import assert from "node:assert/strict";
import { test } from "node:test";
import { describedOf, type GivenSystem, LAID_FROM, sketchSystem } from "../src/index.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GIGAYEAR, STAR_LEAST, SUN_MASS } from "../src/physics.ts";
import { trim } from "../src/trims.ts";
import { sketched } from "./systems.ts";

const AGE = 4.5 * GIGAYEAR;

const close = (one: number, other: number) => Math.abs(one / other - 1) < 1e-3;

const writtenDown = (system: Parameters<typeof describedOf>[0]): GivenSystem =>
  JSON.parse(JSON.stringify(describedOf(system)));

const LEANS = 0.1;

const planetsOf = ({ zones }: GivenSystem) => zones.map(({ planets }) => planets.length);

const MADE: [seed: number, what: string, is: (given: GivenSystem) => boolean][] = [
  [2, "a lone star", ({ star: { mass, kin } }) => mass >= STAR_LEAST && kin?.length === 0],
  [
    23,
    "a brown dwarf with planets",
    (given) => given.star.mass < STAR_LEAST && planetsOf(given)[0] > 0,
  ],
  [
    178,
    "a companion on a leaning orbit, with planets round each star and round both",
    (given) => {
      const [{ slant = 0 }, ...others] = given.star.kin ?? [{}];
      const planets = planetsOf(given);
      return (
        slant > LEANS &&
        others.length === 0 &&
        planets.length === 3 &&
        planets.every((held) => held > 0)
      );
    },
  ],
];

test("a made system written down as data and given back is the same to the last digit", async (t) => {
  for (const [seed, what, is] of MADE) {
    await t.test(`${seed}, ${what}`, () => {
      const made = sketched(seed, { star: null });
      const { age } = made.bodies[0].physics;
      const layout = writtenDown(made);
      assert.ok(is(layout), `seed ${seed} is no longer ${what}`);
      const given = sketchSystem(seed, { star: null, age, layout });
      assert.deepEqual(given.bodies, made.bodies);
    });
  }
});

test("a system of each layout is the same once it is written down and given back", () => {
  for (const layout of LAID_FROM) {
    const made = sketchSystem(5, { star: null, layout });
    const { age } = made.bodies[0].physics;
    const given = sketchSystem(5, { star: null, age, layout: writtenDown(made) });
    assert.deepEqual(given.bodies, made.bodies, layout);
  }
});

const SMALL: GivenSystem = {
  star: {
    mass: 0.9 * SUN_MASS,
    kin: [{ mass: 0.5 * SUN_MASS, orbit: 300 * ASTRONOMICAL_UNIT, stretch: 0.3 }],
  },
  zones: [
    {
      planets: [
        { orbit: 5 * ASTRONOMICAL_UNIT, mass: 300 * EARTH_MASS, stretch: 0.05, made: { gas: 0.9 } },
        {
          orbit: ASTRONOMICAL_UNIT,
          mass: EARTH_MASS,
          made: { gas: 0 },
          moons: [{ mass: 0.012 * EARTH_MASS, orbit: 0.0025 * ASTRONOMICAL_UNIT, stretch: 0.05 }],
        },
      ],
    },
    { planets: [{ orbit: 0.4 * ASTRONOMICAL_UNIT, mass: 2 * EARTH_MASS, moons: [] }] },
  ],
};

test("a given system holds the stars, planets and moons it was told, and no other planet", () => {
  const { bodies } = sketchSystem(1, { star: null, age: AGE, layout: SMALL });
  const heldBy = (id: number) => bodies.filter(({ parent }) => parent === id);
  const [star] = bodies;
  const inner = heldBy(star.id).sort((one, other) => one.physics.orbit - other.physics.orbit);
  const [near, giant, companion] = inner;
  assert.equal(inner.length, 3);
  assert.equal(star.physics.mass, trim(0.9 * SUN_MASS));
  assert.equal(companion.physics.mass, trim(0.5 * SUN_MASS));
  assert.equal(companion.physics.stretch, 0.3);
  assert.ok(close(near.physics.mass, EARTH_MASS), `${near.physics.mass}`);
  assert.equal(near.physics.orbit, trim(ASTRONOMICAL_UNIT));
  assert.equal(giant.physics.stretch, 0.05);
  const [beside] = heldBy(companion.id);
  assert.ok(close(beside.physics.mass, 2 * EARTH_MASS), `${beside.physics.mass}`);
  assert.equal(heldBy(companion.id).length, 1);
  assert.equal(heldBy(beside.id).length, 0);
  const [moon] = heldBy(near.id);
  assert.equal(heldBy(near.id).length, 1);
  assert.equal(moon.physics.mass, trim(0.012 * EARTH_MASS));
});

test("what a given system does not tell is drawn by the seed", () => {
  const laid = (seed: number) => sketchSystem(seed, { star: null, age: AGE, layout: SMALL }).bodies;
  const [one, other] = [laid(1), laid(2)];
  assert.notDeepEqual(other[1].physics.vigor, one[1].physics.vigor);
  assert.ok(close(other[1].physics.mass, one[1].physics.mass), `${other[1].physics.mass}`);
});
