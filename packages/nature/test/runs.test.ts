import assert from "node:assert/strict";
import { test } from "node:test";
import { COUNTED } from "../solar/card.ts";
import { audits } from "../src/books.ts";
import { warmthOf } from "../src/heat.ts";
import { EARTH_MASS, HOUR, YEAR } from "../src/physics.ts";
import {
  firstOrbitOf,
  givenRun,
  type LaidRun,
  LIFE_AGO,
  laidRun,
  MEGAYEAR,
  OXYGENIC_AGO,
  SOLAR_NOW,
  solarSketch,
  solarSurvey,
} from "../src/runs.ts";
import { type Moon, type Named, type Planet, RUNS, type Run } from "../src/solar.ts";
import { orbitThen, tracedSystem } from "../src/system.ts";

let laidNow: LaidRun | null = null;

function nowOf(): LaidRun {
  laidNow ??= laidRun(RUNS.R0, SOLAR_NOW, 1);
  return laidNow;
}

function physicsOf({ bodies }: LaidRun, name: Named) {
  const physics = bodies[name];
  assert.ok(physics !== undefined, `${name} is laid`);
  return physics;
}

function lone(run: Run, planet: Planet, moon: Moon | null, living = false, detail = 1) {
  const { zones, ...rest } = givenRun(run, living);
  const mass = run.bodies[planet].earths * EARTH_MASS;
  const given = zones[0].planets.find((each) => each.mass === mass);
  assert.ok(given !== undefined, planet);
  const orbit = moon === null ? null : firstOrbitOf(run, moon);
  const moons = (given.moons ?? []).filter((each) => each.orbit === orbit);
  assert.equal(moons.length, moon === null ? 0 : 1);
  const layout = { ...rest, zones: [{ planets: [{ ...given, moons }] }] };
  return (age: number) => tracedSystem(run.seed, { star: null, age, detail, layout });
}

test("a run laid whole keeps every body it is given, the same each time", () => {
  const now = nowOf();
  assert.deepEqual(new Set(Object.keys(now.bodies)), new Set(Object.keys(RUNS.R0.bodies)));
  assert.deepEqual(laidRun(RUNS.R0, SOLAR_NOW, 1).bodies, now.bodies);
  const [pluto, charon] = [physicsOf(now, "Pluto"), physicsOf(now, "Charon")];
  assert.ok(Math.abs(pluto.day / charon.year - 1) < 1e-3, `${pluto.day} ${charon.year}`);
});

test("each body of a run takes the sulfur of where it circled the Sun as it formed, a moon that of its planet", () => {
  const now = nowOf();
  const sulfurIn = (name: Named) => physicsOf(now, name).sulfur ?? 0;
  const [mercury, earth, mars] = (["Mercury", "Earth", "Mars"] as const).map(sulfurIn);
  assert.ok(mercury < 0.015, `Mercury ${mercury}`);
  assert.ok(earth > 0.02 && earth < 0.034, `the Earth ${earth}`);
  assert.ok(mars > 0.13 && mars < 0.17, `Mars ${mars}`);
  assert.equal(sulfurIn("Moon"), earth);
  assert.ok((physicsOf(now, "Mercury").silicon ?? 0) > 0.06);
  assert.equal(physicsOf(now, "Moon").silicon ?? 0, 0);
  assert.ok(sulfurIn("Ganymede") > mars);
  assert.equal(sulfurIn("Ganymede"), sulfurIn("Titan"));
});

test("the Moon of R0 moves outward and the day of the Earth lengthens from the first it is told", () => {
  const now = nowOf();
  const born = RUNS.R0.bodies.Moon.born * MEGAYEAR;
  const times = Array.from({ length: 40 }, (_, at) => born + (SOLAR_NOW - born) * (at / 39) ** 2);
  const orbits = times.map((time) => now.orbitThen("Moon", time) ?? Number.NaN);
  assert.ok(Math.abs(orbits[0] / firstOrbitOf(RUNS.R0, "Moon") - 1) < 1e-6, `${orbits[0]}`);
  for (let at = 1; at < orbits.length; at++) {
    assert.ok(orbits[at] > orbits[at - 1], `the Moon moves outward, step ${at}`);
  }
  const told = RUNS.R0.bodies.Earth.day;
  const first = typeof told === "object" ? told.first * HOUR : Number.NaN;
  const begun = physicsOf(laidRun(RUNS.R0, born, 1), "Earth").day;
  assert.ok(Math.abs(begun / first - 1) < 1e-6, `it turns first in ${begun / HOUR} hours`);
  const half = physicsOf(laidRun(RUNS.R0, 0.5 * SOLAR_NOW, 1), "Earth").day;
  const last = physicsOf(now, "Earth").day;
  assert.ok(first < half && half < last, `the day lengthens: ${first} ${half} ${last}`);
  assert.equal(physicsOf(now, "Moon").lock, 1);
});

test("Mercury slows until the Sun holds it in the lock its run draws, and the runs draw apart", () => {
  const dayAt = lone(RUNS.R0, "Mercury", null);
  const born = RUNS.R0.bodies.Mercury.born * MEGAYEAR;
  const told = RUNS.R0.bodies.Mercury.day;
  const first = typeof told === "object" ? told.first * HOUR : Number.NaN;
  const made = [born, 0.1 * SOLAR_NOW, 0.4 * SOLAR_NOW, SOLAR_NOW].map(
    (age) => dayAt(age).bodies[1].physics,
  );
  assert.ok(Math.abs(made[0].day / first - 1) < 1e-6, `it turns first in ${made[0].day / HOUR}`);
  for (let at = 1; at < made.length; at++) {
    assert.ok(made[at].day >= made[at - 1].day, `the day lengthens, step ${at}`);
  }
  assert.equal(made[0].lock, undefined);
  const now = made[made.length - 1];
  const lock = now.lock ?? Number.NaN;
  assert.ok(lock >= 1.5 && Number.isInteger(2 * lock), `held at ${lock}`);
  assert.ok(Math.abs((now.day * lock) / now.year - 1) < 1e-4);
  const locks = COUNTED.map(
    (run) => lone(RUNS[run], "Mercury", null)(SOLAR_NOW).bodies[1].physics.lock,
  );
  assert.ok(new Set(locks).size > 1, `${locks}`);
});

test("the moons of Jupiter of R0 are caught at 2:1 twice by its tide, and Io is kneaded more than the Moon", () => {
  const now = nowOf();
  const chain = ["Io", "Europa", "Ganymede"] as const;
  for (const at of [1, 2]) {
    const [inner, outer] = [chain[at - 1], chain[at]];
    const ratio = physicsOf(now, outer).year / physicsOf(now, inner).year;
    assert.ok(ratio > 2 && ratio < 2.05, `${inner} and ${outer} near 2:1`);
    const caught = now
      .caught(inner)
      .some((held) => held.with === outer && held.fast === 2 && held.slow === 1 && !held.slant);
    assert.ok(caught, `${inner} holds ${outer}`);
  }
  const io = warmthOf(physicsOf(now, "Io"), physicsOf(now, "Jupiter"));
  const moon = warmthOf(physicsOf(now, "Moon"), physicsOf(now, "Earth"));
  assert.ok(io !== null && moon !== null, "both are solid");
  assert.ok(io.tide > 0 && io.flow > moon.flow, "Io is kneaded and gives off more than the Moon");
});

test("each moon of a giant told its first orbit in R7 comes alone to its orbit of today, and Io from half of it comes beyond", () => {
  const moons = {
    Io: "Jupiter",
    Europa: "Jupiter",
    Ganymede: "Jupiter",
    Callisto: "Jupiter",
    Titan: "Saturn",
    Enceladus: "Saturn",
  } as const;
  const wide = (moon: Moon) => {
    const system = lone(RUNS.R7, moons[moon as keyof typeof moons], moon)(SOLAR_NOW);
    const body = system.bodies.find(({ parent }) => parent === 1);
    const { path } = RUNS.R7.bodies[moon];
    assert.ok(body !== undefined && "reach" in path, moon);
    const orbit = orbitThen(system, body.name, SOLAR_NOW) ?? Number.NaN;
    return orbit / (1000 * path.reach);
  };
  for (const moon of Object.keys(moons) as Moon[]) {
    const reached = wide(moon);
    if (moon === "Io") {
      const { path } = RUNS.R7.bodies.Io;
      assert.ok("reach" in path && firstOrbitOf(RUNS.R7, "Io") === 500 * path.reach);
      assert.ok(reached > 1, `${reached}`);
    } else {
      assert.ok(Math.abs(reached - 1) < 1e-5, `${moon} ${reached}`);
    }
  }
});

test("the living Earth of R0 lives from 3.8 and makes oxygen from 3.0 billion years ago, beside a lifeless Earth", () => {
  const lifeless = physicsOf(nowOf(), "Earth");
  const living = physicsOf(laidRun(RUNS.R0, SOLAR_NOW, 1, true), "Earth");
  const { biota } = living;
  assert.ok(biota !== undefined);
  const near = (time: number | null, ago: number) =>
    time !== null && Math.abs(time - (SOLAR_NOW - ago * MEGAYEAR)) < 1e-4 * SOLAR_NOW;
  assert.ok(near(biota.since, LIFE_AGO), `${biota.since}`);
  assert.ok(near(biota.oxygenic, OXYGENIC_AGO), `${biota.oxygenic}`);
  assert.deepEqual([biota.origins, biota.ended], [1, null]);
  assert.equal(lifeless.biota?.since ?? null, null);
  assert.notEqual(living.gases.join(), lifeless.gases.join());
});

test("the living Earth of R0 weathers carbonate now within a factor of two of the 12·10^12 mol a year of rock carbon in Kasting's 24 of bicarbonate, at detail 8", {
  todo: "it weathers 4.7·10^12 mol a year now, its carbonate store 0.43 of the 5.0·10^21 mol of COPSE and its land under the Earth's 0.29, its organic store holding 0.013 of its carbon over the mantle: issue #387, evidence/life.md",
}, () => {
  let dissolving = 0;
  const audit: (typeof audits)[number] = (_, breath) => {
    dissolving = breath?.dissolving || dissolving;
  };
  audits.push(audit);
  try {
    lone(RUNS.R0, "Earth", "Moon", true, 8)(SOLAR_NOW);
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  const now = (dissolving * YEAR) / 1e12;
  assert.ok(now > 12 / 2 && now < 12 * 2, `${now} Tmol a year`);
});

test("the Solar System in the generator names its planets and moons with their parents", () => {
  const sketch = solarSketch("R0", {});
  const parentOf = (name: string) => {
    const body = sketch.bodies.find((each) => each.name === name);
    return body?.parent === null || body === undefined ? null : sketch.bodies[body.parent].name;
  };
  const planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];
  for (const planet of [...planets, "Pluto"]) {
    assert.equal(parentOf(planet), "Sun");
  }
  const moons = { Moon: "Earth", Io: "Jupiter", Europa: "Jupiter", Ganymede: "Jupiter" };
  const outer = { Callisto: "Jupiter", Titan: "Saturn", Enceladus: "Saturn", Triton: "Neptune" };
  for (const [moon, planet] of Object.entries({ ...moons, ...outer, Charon: "Pluto" })) {
    assert.equal(parentOf(moon), planet);
  }
  assert.equal(sketch.bodies.length, 19);
  assert.ok(sketch.bodies.every((body, at) => body.id === at));
  const survey = solarSurvey("R0", {});
  const earth = survey.bodies.find((body) => body.name === "Earth");
  assert.ok(earth !== undefined && Math.abs(earth.orbit * survey.unit - 1.496e11) < 1e9);
});
