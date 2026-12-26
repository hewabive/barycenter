import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GRAVITY,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { type Embedded, RECYCLING, recycledOf } from "../src/recycling.ts";

const nebulaAt = (orbitAu: number) => {
  const heat = 270 / Math.sqrt(orbitAu);
  const surface = 17000 / orbitAu ** 1.5;
  const sound = Math.sqrt((BOLTZMANN * heat) / (RECYCLING.weight * DALTON));
  const orbit = orbitAu * ASTRONOMICAL_UNIT;
  const turn = Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3);
  return { heat, orbit, sound, turn, density: surface / (Math.sqrt(2 * Math.PI) * (sound / turn)) };
};

const runOf = (orbitAu: number, thermal: number, ice: number): Embedded => {
  const { heat, orbit, sound, turn, density } = nebulaAt(orbitAu);
  return {
    mass: (thermal * sound ** 3) / (GRAVITY * turn),
    orbit,
    star: SUN_MASS,
    heat,
    density,
    ice,
  };
};

const RUNS = {
  recycled: [
    {
      name: "pebble-fiducial",
      orbit: 4,
      thermal: 0.1,
      ice: 0.01,
      sublimation: 0.12,
      atmosphere: 0.077,
    },
    {
      name: "pebble-3.5au",
      orbit: 3.5,
      thermal: 0.1,
      ice: 0.01,
      sublimation: 0.2,
      atmosphere: 0.079,
    },
    {
      name: "pebble-p2g0.01",
      orbit: 4,
      thermal: 0.1,
      ice: 0.005,
      sublimation: 0.15,
      atmosphere: 0.079,
    },
    { name: "pebble-m0.2", orbit: 4, thermal: 0.2, ice: 0.01, sublimation: 0.23, atmosphere: 0.11 },
    {
      name: "pebble-m0.2-4.5au",
      orbit: 4.5,
      thermal: 0.2,
      ice: 0.01,
      sublimation: 0.18,
      atmosphere: 0.11,
    },
  ],
  between: [
    { name: "pebble-4.5au", orbit: 4.5, thermal: 0.1, ice: 0.01 },
    { name: "pebble-m0.05", orbit: 4, thermal: 0.05, ice: 0.01 },
    { name: "pebble-p2g0.05", orbit: 4, thermal: 0.1, ice: 0.025 },
  ],
  vapour: [
    { name: "pebble-5au", orbit: 5, thermal: 0.1, ice: 0.01 },
    { name: "pebble-6au", orbit: 6, thermal: 0.1, ice: 0.01 },
    { name: "pebble-p2g0.1", orbit: 4, thermal: 0.1, ice: 0.05 },
  ],
};

test("the fronts of Wang and others' recycling runs fall within a sixth of their Table 3, and the share kept orders their three regimes", () => {
  for (const run of RUNS.recycled) {
    const got = recycledOf(runOf(run.orbit, run.thermal, run.ice));
    const [sublimation, atmosphere] = [got.sublimation / got.height, got.atmosphere / got.height];
    assert.ok(
      Math.abs(sublimation / run.sublimation - 1) < 1 / 6,
      `${run.name}: front ${sublimation}`,
    );
    assert.ok(
      Math.abs(atmosphere / run.atmosphere - 1) < 0.05,
      `${run.name}: atmosphere ${atmosphere}`,
    );
  }
  const keptOf = (runs: { orbit: number; thermal: number; ice: number }[]) =>
    runs.map((run) => recycledOf(runOf(run.orbit, run.thermal, run.ice)).kept);
  const [recycled, between, vapour] = [RUNS.recycled, RUNS.between, RUNS.vapour].map(keptOf);
  assert.ok(Math.max(...recycled) < Math.min(...between), `${recycled} against ${between}`);
  assert.ok(Math.max(...between) < Math.min(...vapour), `${between} against ${vapour}`);
  assert.ok(Math.max(...recycled) < 0.2, `${recycled}`);
});

test("the proto-Earth of Johansen and others at 1 AU in Wang and others' footnote 3 recycles its pebbles' ice", () => {
  const earth = recycledOf({
    mass: 0.6 * EARTH_MASS,
    orbit: ASTRONOMICAL_UNIT,
    star: SUN_MASS,
    heat: 130,
    density: 1e-8,
    ice: 0.0013,
  });
  assert.ok(
    earth.sublimation > 2 * earth.atmosphere,
    `${earth.sublimation / earth.bondi} against ${earth.atmosphere / earth.bondi}`,
  );
  assert.ok(earth.kept < 0.05, `${earth.kept}`);
});

test("Uranus, Neptune and Titan keep their pebbles' ice where they orbit in the nebula of Wang and others; Ganymede keeps over a third", () => {
  for (const [name, mass, orbit, least] of [
    ["Uranus", 14.5, 19.2, 0.9],
    ["Neptune", 17.1, 30.1, 0.9],
    ["Titan", 0.0225, 9.6, 0.9],
    ["Ganymede", 0.0248, 5.2, 1 / 3],
  ] as const) {
    const { heat, density } = nebulaAt(orbit);
    for (const ice of [0.0035, 0.01]) {
      const got = recycledOf({
        mass: mass * EARTH_MASS,
        orbit: orbit * ASTRONOMICAL_UNIT,
        star: SUN_MASS,
        heat,
        density,
        ice,
      });
      assert.ok(got.kept > least, `${name} with ice ${ice}: ${got.kept}`);
      assert.ok(got.atmosphere <= got.bondi, `${name}: atmosphere beyond the Bondi radius`);
    }
  }
});

test("a core fed on icy pebbles as the Earth of Johansen and others' figure 7 keeps their ice up to about a fiftieth of an Earth and ends within three times the water they find: cores.md", () => {
  const million = 1e6 * YEAR;
  const pace = (Math.cbrt(0.6) - Math.cbrt(0.02)) / (3 * million);
  for (const [icy, heat, found] of [
    [0.35, 140, 0.003],
    [0.1, 130, 0.001],
  ]) {
    let [mass, water, turned] = [1e-3 * EARTH_MASS, icy * 1e-3 * EARTH_MASS, 0];
    while (mass < 0.6 * EARTH_MASS) {
      const radius = Math.cbrt((3 * mass) / (4 * Math.PI * 4000));
      const growth = 3 * pace * EARTH_MASS * (mass / EARTH_MASS) ** (2 / 3);
      const { kept } = recycledOf({
        mass,
        orbit: ASTRONOMICAL_UNIT,
        star: SUN_MASS,
        heat,
        density: 1e-8,
        ice: 0.0036 * icy,
        heated: {
          radius,
          power: (GRAVITY * mass * growth) / radius,
          opacity: 0.1 * Math.sqrt(heat / 100),
        },
      });
      turned = turned === 0 && kept < 0.5 ? mass / EARTH_MASS : turned;
      const eaten = mass * 1e-3;
      mass += eaten * (1 - icy * (1 - kept));
      water += eaten * icy * kept;
    }
    assert.ok(turned > 0.02 / 2.5 && turned < 0.02 * 2.5, `ice ${icy}: turns at ${turned} Earths`);
    const ratio = water / mass / found;
    assert.ok(ratio > 1 / 3 && ratio < 3, `ice ${icy}: ends at ${ratio} of theirs`);
  }
});

test("a core that shines nothing takes its pebbles whole: cores.md", () => {
  const still = { ...runOf(4, 0.1, 0.01), heated: { radius: 1e6, power: 0, opacity: 0.1 } };
  assert.equal(recycledOf(still).kept, 1);
  assert.ok(recycledOf({ ...still, heated: { ...still.heated, power: 1e22 } }).kept < 0.5);
});
