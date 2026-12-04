import assert from "node:assert/strict";
import { test } from "node:test";
import {
  crossingOf,
  type Encounters,
  encountersOf,
  type Grown,
  keptOf,
  massOf,
  type Planet,
} from "../src/encounters.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  JUPITER_MASS,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import { createRandom, type Random } from "../src/random.ts";

const AU = ASTRONOMICAL_UNIT;
const AGE = 5e9 * YEAR;
const GAS = 0.95;
const within = (value: number, expected: number, factor: number, name: string) =>
  assert.ok(
    value >= expected / factor && value <= expected * factor,
    `${name}: ${value.toFixed(3)} against ${expected}`,
  );

const giant = (mass: number, orbit: number) => ({
  solids: (1 - GAS) * mass,
  gas: GAS * mass,
  gathered: [(1 - GAS) * mass],
  seeds: 1,
  orbit,
});
const rocky = (mass: number, orbit: number) => ({
  solids: mass,
  gas: 0,
  gathered: [mass],
  seeds: 1,
  orbit,
});
const planetOf = (mass: number, orbit: number): Planet => ({
  id: 0,
  ...rocky(mass, orbit),
  stretch: 0,
  tilt: 0,
});

const runsOf = (count: number, make: (random: Random) => Grown["bodies"]): Encounters[] => {
  const random = createRandom(31);
  return Array.from({ length: count }, (_, run) =>
    encountersOf(
      { bodies: make(random), end: 0 },
      { star: SUN_MASS, age: AGE, luck: run + 1, surfaceAt: () => SUN_RADIUS },
    ),
  );
};
const median = (values: number[]) => [...values].sort((one, two) => one - two)[values.length >> 1];
const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

test("the time to cross follows Zhou and others 2007, scaled by the period at the mean orbit", () => {
  const share = 1e-7;
  const mass = share * SUN_MASS;
  const hill = Math.cbrt((2 * share) / 3);
  const apart = 8 * hill;
  const low = planetOf(mass, AU * (1 - apart / 2));
  const high = planetOf(mass, AU * (1 + apart / 2));
  within(crossingOf(low, high, SUN_MASS) / YEAR, 7e5, 2, "their figure 4: 7e5 years");
  const close = planetOf(mass, AU * (1 - apart / 2 + 3 * hill));
  assert.equal(crossingOf(low, close, SUN_MASS), 0);
});

test("mass, energy and angular momentum balance on every encounter, with what leaves counted", () => {
  const runs = runsOf(200, (random) => {
    const count = 3 + Math.floor(random.next() * 4);
    const bodies: Grown["bodies"] = [];
    let orbit = (1 + 3 * random.next()) * AU;
    for (let index = 0; index < count; index++) {
      const mass = (0.2 + 3 * random.next()) * JUPITER_MASS;
      bodies.push(giant(mass, orbit));
      orbit *= 1 + (3.5 + 2 * random.next()) * Math.cbrt((2 * mass) / (3 * SUN_MASS));
    }
    for (let index = 0; index < 12; index++) {
      bodies.push(rocky((0.1 + 10 * random.next()) * EARTH_MASS, AU * 0.05 * 400 ** random.next()));
    }
    return bodies.sort((one, two) => one.orbit - two.orbit);
  });
  let events = 0;
  for (const { encounters, ejected, fallen, unsettled } of runs) {
    assert.equal(unsettled, 0);
    assert.equal(
      encounters.reduce((sum, { ejected: out }) => sum + out.length, 0),
      ejected.length,
    );
    assert.equal(
      encounters.reduce((sum, { fallen: down }) => sum + down.length, 0),
      fallen.length,
    );
    for (const { before, after, out, star, heat } of encounters) {
      events++;
      const kept = (one: number, two: number) => Math.abs(one - two) <= 1e-9 * Math.abs(one);
      assert.ok(kept(before.mass, after.mass + out.mass + star.mass), "mass");
      assert.ok(kept(before.energy, after.energy + out.energy + star.energy + heat), "energy");
      assert.ok(kept(before.momentum, after.momentum + out.momentum + star.momentum), "momentum");
      assert.equal(out.energy, 0);
      assert.ok(heat >= 0);
    }
  }
  assert.ok(events > 200);
});

test("two giants inside Gladman's limit end as Ford and Rasio 2008 find, within twice", () => {
  const table = [
    { light: 0.2, stretch: 0.202, orbit: 0.933 },
    { light: 0.3, stretch: 0.333, orbit: 0.828 },
    { light: 0.5, stretch: 0.624, orbit: 0.573 },
  ];
  for (const { light, stretch, orbit } of table) {
    const total = 0.006 * SUN_MASS;
    const runs = runsOf(400, (random) => [
      giant((1 - light) * total, AU),
      giant(light * total, AU * (1 + 2.4 * Math.cbrt(0.006) * (0.9 + 0.1 * random.next()))),
    ]);
    const thrown = runs.filter(({ ejected }) => ejected.length === 1);
    assert.ok(thrown.length > 0.9 * runs.length, "one of two is thrown out");
    const left = thrown.map(({ bodies }) => bodies[0]);
    within(mean(left.map((planet) => planet.stretch)), stretch, 2, `stretch at ${light}`);
    within(mean(left.map((planet) => planet.orbit / AU)), orbit, 2, `orbit at ${light}`);
  }
});

test("three giants end as Chatterjee and others 2008 and Petrovich and others 2014 find, within twice", () => {
  const chatterjee = runsOf(500, (random) => {
    const masses = [0, 1, 2].map(() => (0.4 + 0.8 * random.next()) * JUPITER_MASS);
    const orbits = [3 * AU];
    for (const mass of masses.slice(0, 2)) {
      orbits.push(orbits[orbits.length - 1] * (1 + 4.4 * Math.cbrt(mass / (3 * SUN_MASS))));
    }
    return masses.map((mass, index) => giant(mass, orbits[index]));
  });
  const crossed = chatterjee.filter(({ encounters }) => encounters.length > 0);
  assert.equal(crossed.length, chatterjee.length);
  within(
    median(crossed.flatMap(({ bodies }) => bodies.map(({ stretch }) => stretch))),
    0.38,
    2,
    "median stretch of survivors",
  );
  within(
    crossed.filter(({ ejected }) => ejected.some((planet) => massOf(planet) > 0.1 * JUPITER_MASS))
      .length / crossed.length,
    1,
    2,
    "systems that throw a giant out",
  );
  const petrovich = runsOf(500, (random) => {
    const orbits = [0, 1, 2].map(() => 2.5 * AU * 3 ** random.next()).sort((one, two) => one - two);
    return orbits.map((orbit) => giant(JUPITER_MASS, orbit));
  });
  const active = petrovich.filter(({ encounters }) => encounters.length > 0);
  within(
    active.filter(({ encounters }) => encounters.some(({ joined }) => joined.length > 0)).length /
      active.length,
    0.2,
    2,
    "active systems with a merger, their set 3pl-a2",
  );
  within(
    median(active.flatMap(({ bodies }) => bodies.map(({ stretch }) => stretch))),
    0.44,
    2,
    "median stretch of active survivors, their table 3",
  );
});

test("moons stay with a scattered planet as Hong and others 2018 find by their distance", () => {
  const reaches = [0.01, 0.02, 0.04, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35];
  within(mean(reaches.map(keptOf)), 0.17, 1.1, "their table 1: 17 percent kept");
  assert.ok(keptOf(0.005) >= keptOf(0.04) && keptOf(0.04) > keptOf(0.2));
});
