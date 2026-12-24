import assert from "node:assert/strict";
import { test } from "node:test";
import { hardOf, windOf } from "../src/glare.ts";
import { GIGAYEAR, lifeOf, SUN_MASS } from "../src/physics.ts";
import {
  type Given,
  type Named,
  RUNS,
  type Run,
  type RunName,
  SUN_LUCK,
  type SunClass,
} from "../src/solar.ts";

const EARTH_KG = 5.97217e24;
const GRAVITY_KM = 6.6743e-20;
const AU_KM = 149597870.7;
const PART = 1e-3;
const CLASSES: SunClass[] = ["slow", "middle", "fast"];
const MET = 4.567;
const AGES = [0.001, 0.01, 0.03, 0.1, 0.15, 0.62, 1, MET];
const APART = [0.1, 0.15, 0.62, 1];

const NAMES: Named[] = [
  "Mercury",
  "Venus",
  "Earth",
  "Moon",
  "Mars",
  "Jupiter",
  "Io",
  "Europa",
  "Ganymede",
  "Callisto",
  "Saturn",
  "Titan",
  "Enceladus",
  "Uranus",
  "Neptune",
  "Triton",
  "Pluto",
  "Charon",
];

const MASS_KG: Partial<Record<Named, number>> = {
  Mercury: 0.330103e24,
  Venus: 4.86731e24,
  Earth: 5.97217e24,
  Mars: 0.641691e24,
  Jupiter: 1898.125e24,
  Saturn: 568.317e24,
  Uranus: 86.8099e24,
  Neptune: 102.4092e24,
  Pluto: 0.0130246e24,
};

const GM_KM: Partial<Record<Named, number>> = {
  Moon: 4902.8,
  Io: 5959.91547,
  Europa: 3202.7121,
  Ganymede: 9887.83275,
  Callisto: 7179.2834,
  Enceladus: 7.21037,
  Titan: 8978.1371,
  Triton: 1428.49546,
  Charon: 106.1,
};

const REACH_KM: Partial<Record<Named, number>> = {
  Mercury: 0.38709927 * AU_KM,
  Venus: 0.72333566 * AU_KM,
  Earth: 1.00000261 * AU_KM,
  Mars: 1.52371034 * AU_KM,
  Jupiter: 5.202887 * AU_KM,
  Saturn: 9.53667594 * AU_KM,
  Uranus: 19.18916464 * AU_KM,
  Neptune: 30.06992276 * AU_KM,
  Pluto: 5906.4e6,
  Io: 421800,
  Europa: 671100,
  Ganymede: 1070400,
  Callisto: 1882700,
  Titan: 1221900,
  Enceladus: 238400,
  Triton: 354800,
  Charon: 19600,
};

const CHANGED: Record<Exclude<RunName, "R0" | "tuned">, string[]> = {
  R1: [
    "sun",
    "lockSeed",
    "Earth.kept",
    "Earth.hoard",
    "Venus.kept",
    "Venus.hoard",
    "Mars.kept",
    "Mars.hoard",
  ],
  R2: [
    "lockSeed",
    "Earth.kept",
    "Earth.hoard",
    "Venus.kept",
    "Venus.hoard",
    "Mars.kept",
    "Mars.hoard",
  ],
  R3: ["sun", "seed", "lockSeed", "Earth.born", "Moon.born", "Venus.born"],
  R4: [
    "sun",
    "seed",
    "lockSeed",
    "Earth.born",
    "Moon.born",
    "Venus.born",
    "Venus.kept",
    "Venus.hoard",
  ],
  R5: ["sun", "lockSeed", "Venus.day", "Venus.kept", "Venus.hoard"],
  R6: [
    "seed",
    "lockSeed",
    "Mercury.redox",
    "Venus.redox",
    "Venus.decay",
    "Earth.redox",
    "Moon.redox",
    "Mars.redox",
    "Mars.radiants",
  ],
  R7: [
    "seed",
    "lockSeed",
    "spike",
    "resonant",
    "ring",
    "Io.path",
    "Europa.path",
    "Ganymede.path",
    "Callisto.path",
    "Titan.path",
    "Enceladus.path",
  ],
};

function changesOf(run: Run, from: Run): string[] {
  const { bodies, ...rest } = run;
  const own = (Object.keys(rest) as (keyof typeof rest)[]).filter(
    (key) => JSON.stringify(rest[key]) !== JSON.stringify(from[key]),
  );
  const ofBodies = NAMES.flatMap((name) => {
    const fields = new Set([...Object.keys(bodies[name]), ...Object.keys(from.bodies[name])]);
    return [...fields]
      .filter((field) => {
        const key = field as keyof Given;
        return JSON.stringify(bodies[name][key]) !== JSON.stringify(from.bodies[name][key]);
      })
      .map((field) => `${name}.${field}`);
  });
  return [...own, ...ofBodies].sort();
}

test("every run names every body and no other", () => {
  for (const run of Object.values(RUNS)) {
    assert.deepEqual(Object.keys(run.bodies).sort(), [...NAMES].sort());
  }
});

test("each run differs from R0 only in what its row names", () => {
  for (const [name, changed] of Object.entries(CHANGED)) {
    assert.deepEqual(changesOf(RUNS[name as RunName], RUNS.R0), [...changed].sort(), name);
  }
  assert.deepEqual(changesOf(RUNS.tuned, RUNS.R0), [
    "Earth.delivered",
    "Earth.hoard",
    "Earth.kept",
  ]);
});

test("masses and orbits are within a part in a thousand of the values cited", () => {
  const near = (made: number, cited: number) => Math.abs(made / cited - 1) < PART;
  for (const name of NAMES) {
    const body = RUNS.R0.bodies[name];
    const gm = GM_KM[name];
    const cited = MASS_KG[name] ?? (gm === undefined ? Number.NaN : gm / GRAVITY_KM);
    assert.ok(near(body.earths * EARTH_KG, cited), `${name} mass ${body.earths}`);
    const { path } = body;
    if ("first" in path) {
      continue;
    }
    const km = path.around === "Sun" ? path.reach * AU_KM : path.reach;
    assert.ok(near(km, REACH_KM[name] ?? Number.NaN), `${name} orbit ${path.reach}`);
  }
});

test("the Earth starts turning in 5.2 hours with the Moon 5 of its radii away", () => {
  const { Earth, Moon } = RUNS.R0.bodies;
  assert.deepEqual(Earth.day, { first: 5.2 });
  assert.ok("first" in Moon.path && Moon.path.first === 5 && Moon.path.around === "Earth");
  assert.deepEqual(Object.keys(REACH_KM).sort(), NAMES.filter((name) => name !== "Moon").sort());
});

test("moons go around the planet they belong to", () => {
  const around = Object.fromEntries(NAMES.map((name) => [name, RUNS.R0.bodies[name].path.around]));
  assert.deepEqual(around, {
    Mercury: "Sun",
    Venus: "Sun",
    Earth: "Sun",
    Moon: "Earth",
    Mars: "Sun",
    Jupiter: "Sun",
    Io: "Jupiter",
    Europa: "Jupiter",
    Ganymede: "Jupiter",
    Callisto: "Jupiter",
    Saturn: "Sun",
    Titan: "Saturn",
    Enceladus: "Saturn",
    Uranus: "Sun",
    Neptune: "Sun",
    Triton: "Neptune",
    Pluto: "Sun",
    Charon: "Pluto",
  });
});

test("the slow Sun sends the least hard light and wind while they are young and the fast the most, and the three meet by the age of the Sun, as those of Tu and others (2015) do", () => {
  for (const age of AGES) {
    const time = age * GIGAYEAR;
    const { glow } = lifeOf(SUN_MASS, time);
    const [slow, middle, fast] = CLASSES.map((sun) => ({
      hard: hardOf(SUN_MASS, time, glow, SUN_LUCK[sun]),
      wind: windOf(SUN_MASS, time, glow, SUN_LUCK[sun]),
    }));
    for (const kind of ["hard", "wind"] as const) {
      const told = `${kind} at ${age} billion years: ${slow[kind]}, ${middle[kind]}, ${fast[kind]}`;
      if (age === MET) {
        const sent = [slow[kind], middle[kind], fast[kind]];
        assert.ok(Math.max(...sent) < 1.1 * Math.min(...sent), told);
      } else {
        assert.ok(slow[kind] <= middle[kind] && middle[kind] <= fast[kind], told);
      }
      if (APART.includes(age)) {
        assert.ok(slow[kind] < middle[kind] && middle[kind] < fast[kind], told);
      }
    }
  }
});
