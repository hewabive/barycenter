import assert from "node:assert/strict";
import { test } from "node:test";
import {
  approachOf,
  aroundOf,
  beyondOf,
  boilOf,
  catchOf,
  EARTH_RATE,
  fluxOf,
  massBelow,
  oldCount,
  SUN_BELT,
  SUN_KUIPER,
  SUN_RUBBLE,
  scorchOf,
  shieldOf,
  speedOf,
  spikeOf,
  struckOf,
  type Target,
  thrownShare,
} from "../src/impacts.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  escapeOf,
  GIGAYEAR,
  JUPITER_MASS,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import type { Physics } from "../src/types.ts";
import { LOSING_BY_BLOWS, laidAs, type World } from "./worlds.ts";

const between = (value: number, low: number, high: number) => value >= low && value <= high;
const ROUND = 1e-12;
const LOSING_READS = [
  [1, 4],
  [6.5, 10],
];
const SUN = fluxOf(
  { rubble: SUN_RUBBLE, inner: SUN_BELT, outer: SUN_KUIPER, giant: JUPITER_MASS },
  null,
);
const NOW = 4.567 * GIGAYEAR;
const ago = (billions: number) => NOW - billions * GIGAYEAR;
const OCEAN = 1.4e21;
const EARTH: Target = {
  mass: EARTH_MASS,
  radius: EARTH_RADIUS,
  icy: false,
  approach: approachOf(SUN_MASS, ASTRONOMICAL_UNIT),
  crowd: 1,
  from: ago(4.5),
};
const MOON: Target = {
  mass: 7.342e22,
  radius: 1.7374e6,
  icy: false,
  ...aroundOf(approachOf(SUN_MASS, ASTRONOMICAL_UNIT), EARTH_MASS, 3.844e8),
  from: 0,
};
const MARS: Target = {
  mass: 6.417e23,
  radius: 3.3895e6,
  icy: false,
  approach: approachOf(SUN_MASS, 1.524 * ASTRONOMICAL_UNIT),
  crowd: 1,
  from: 0,
};
const SEA = Array.from({ length: 64 }, (_, at) => ({
  since: ago(4.5) + (at + 1) * 0.075 * GIGAYEAR,
  water: OCEAN,
}));
const onEarth = (wide: number, from: number, to = 0) =>
  EARTH_RATE *
  (beyondOf(wide) * (oldCount(SUN, ago(to)) - oldCount(SUN, ago(from))) +
    beyondOf(wide, true) * SUN.steady * (from - to) * GIGAYEAR);
const sizeOf = (energy: number, target: Target) =>
  Math.cbrt((12 * energy) / (Math.PI * 2700 * speedOf(target) ** 2));
const lasts = (key: "boiled" | "scorched" | "sterile", runs: number, flux = SUN) =>
  Array.from({ length: runs }, (_, run) => {
    const time = struckOf(flux, EARTH, SEA, NOW, createRandom(7919 * run + 13)).impacts[key];
    return time === null ? 0 : (NOW - time) / GIGAYEAR;
  }).sort((one, other) => other - one);

test("the Moon keeps the craters of the lunar chronology of Neukum and others", () => {
  const neukum = (billions: number) =>
    5.44e-14 * (Math.exp(6.93 * billions) - 1) + 8.38e-4 * billions;
  for (const billions of [1, 3.5, 3.9, 4.2]) {
    const { craters } = struckOf(
      SUN,
      { ...MOON, from: ago(billions) },
      [],
      NOW,
      createRandom(1),
    ).impacts;
    assert.ok(between(craters / neukum(billions), 0.97, 1.03), `${billions} Ga: ${craters}`);
  }
  assert.ok(between(speedOf(MOON) / 19.2e3, 0.9, 1.1), `${speedOf(MOON)} m/s on the Moon`);
  const ratio = catchOf(EARTH) / catchOf(MOON);
  assert.ok(between(ratio, 15, 25), `the Earth is struck ${ratio} times as often as the Moon`);
});

test("the Earth after the Moon gathers the mass and the largest impactors of Marchi and others", () => {
  const mass =
    EARTH_RATE *
    (massBelow(1e9) * (oldCount(SUN, NOW) - oldCount(SUN, ago(4.5))) +
      massBelow(1e9, true) * SUN.steady * 4.5 * GIGAYEAR);
  assert.ok(between(mass, 0.7e22, 3e22), `${mass} kg since 4.5 Ga`);
  const largest = onEarth(1000e3, 4.5);
  assert.ok(between(largest, 1, 4), `${largest} impactors above 1000 km`);
  const today = onEarth(1e3, 1e-3);
  assert.ok(between(1 / today, 0.5, 0.7), `one impactor above 1 km every ${1 / today} Myr`);
  const tens = onEarth(10e3, 1);
  assert.ok(between(tens, 2, 4), `${tens} impactors above 10 km in the last billion years`);
});

test("the oceans of an Earth boil off last about 4.1 billion years ago and its shallows later", () => {
  const ocean = sizeOf(boilOf(OCEAN), EARTH) / 1e3;
  assert.ok(between(ocean, 350, 440), `${ocean} km boils the ocean`);
  const shallows = sizeOf(scorchOf(EARTH_RADIUS, OCEAN), EARTH) / 1e3;
  assert.ok(between(shallows, 100, 200), `${shallows} km boils the top 200 m`);
  const boiled = lasts("boiled", 400);
  const median = boiled[200];
  assert.ok(between(median, 3.8, 4.3), `last ocean boiled ${median} Ga on the median`);
  assert.ok(boiled[360] > 3.6, `one in ten boiled last after ${boiled[360]} Ga`);
  const scorched = lasts("scorched", 400)[200];
  assert.ok(between(scorched, 3.5, 3.9), `top 200 m boiled last ${scorched} Ga on the median`);
  const spiked = fluxOf(
    { rubble: SUN_RUBBLE, inner: SUN_BELT, outer: SUN_KUIPER, giant: JUPITER_MASS },
    spikeOf(SUN.tail, ago(3.95)),
  );
  const late = lasts("boiled", 400, spiked)[200];
  assert.ok(between(late, 3.7, 3.95), `a spike at 3.95 Ga boils it last at ${late} Ga`);
});

test("no bombardment after 4 billion years ago sterilises the crust of an Earth", () => {
  const sterile = lasts("sterile", 400);
  const late = sterile.filter((billions) => billions > 0 && billions < 4).length;
  assert.ok(late < 20, `${late} of 400 Earths sterilised after 4 Ga`);
});

test("Mars throws more rock at the Earth than the Martian meteorites that fall there", () => {
  const rate = EARTH_RATE * catchOf(MARS) * SUN.steady * YEAR;
  let wide = 1e3;
  while (rate * beyondOf(wide * 1.01, true) * 20e6 > 1) {
    wide *= 1.01;
  }
  const share = thrownShare(speedOf(MARS), escapeOf(MARS.mass, MARS.radius));
  const reaching = 0.026 * share * rate * massBelow(wide, true);
  assert.ok(between(reaching, 30, 3e4), `${reaching} kg of Mars a year reach the Earth`);
});

test("escaping ejecta follow Hyodo and Genda and giants shield as Horner and Jones find", () => {
  assert.ok(between(thrownShare(20e3, 11.2e3), 0.071, 0.073));
  assert.ok(between(thrownShare(10e3, 5e3), 0.091, 0.093));
  assert.ok(between(thrownShare(18e3, 2.38e3), 1.68, 1.74));
  assert.equal(shieldOf(JUPITER_MASS), 1);
  assert.ok(between(shieldOf(0.15 * JUPITER_MASS), 1.91, 1.93));
  assert.ok(shieldOf(0.01 * JUPITER_MASS) < 0.3 && shieldOf(0) === 0);
});

test("the inner planets of TRAPPIST-1 are struck faster than the outer ones", () => {
  const star = 0.09 * SUN_MASS;
  const outer = speedOf({
    ...EARTH,
    mass: 0.33 * EARTH_MASS,
    radius: 0.76 * EARTH_RADIUS,
    approach: approachOf(star, 0.0619 * ASTRONOMICAL_UNIT),
  });
  const inner = speedOf({
    ...EARTH,
    mass: 1.37 * EARTH_MASS,
    radius: 1.12 * EARTH_RADIUS,
    approach: approachOf(star, 0.0115 * ASTRONOMICAL_UNIT),
  });
  assert.ok(between(outer / 1e3, 15, 30), `${outer} m/s on planet h`);
  assert.ok(inner > 2 * outer, `${inner} m/s on planet b`);
});

test("impacts drawn for a body are the same at whatever age it is read", () => {
  const younger = struckOf(SUN, EARTH, SEA, ago(2), createRandom(5));
  const older = struckOf(SUN, EARTH, SEA, NOW, createRandom(5));
  for (const key of ["boiled", "scorched", "sterile"] as const) {
    const then = younger.impacts[key];
    assert.ok(then === null || then === older.impacts[key] || (older.impacts[key] ?? 0) > then);
  }
  SEA.forEach(({ since }, at) => {
    if (since < ago(2)) {
      assert.equal(older.thrown[at], younger.thrown[at]);
      assert.equal(older.struck[at], younger.struck[at]);
    }
  });
});

test("the mass thrown off in each step is its own, exact to 1e-12 of itself", () => {
  const one = struckOf(SUN, EARTH, SEA, NOW, createRandom(5));
  const wider = { ...EARTH, radius: EARTH_RADIUS * (1 + 2 ** -52) };
  const other = struckOf(SUN, wider, SEA, NOW, createRandom(5));
  SEA.forEach(({ since }, at) => {
    const thrown = one.thrown[at];
    assert.ok(since > NOW || thrown > 0, `${at}`);
    assert.ok(Math.abs(other.thrown[at] - thrown) <= ROUND * thrown, `${at}: ${other.thrown[at]}`);
  });
  const sum = one.thrown.reduce((total, step) => total + step, 0);
  assert.ok(Math.abs(one.impacts.thrown - sum) <= ROUND * sum, `${one.impacts.thrown} ${sum}`);
});

function innerOf(world: World, age: number): Physics {
  const inner = laidAs(world, age * GIGAYEAR).bodies.find(({ parent }) => parent === 0);
  assert.ok(inner !== undefined, `${world.label} at ${age}`);
  return inner.physics;
}

function throwsAlike(world: World, ages: number[]): number {
  const [first, later] = ages.map((age) => innerOf(world, age));
  const name = world.label;
  assert.ok(later.lost >= first.lost, `${name} lost ${first.lost} then ${later.lost}`);
  const past = (first.vent?.past ?? []).filter(({ since }) => since < first.age);
  const struck = past.filter(({ thrown }) => thrown !== undefined && thrown > 0);
  const begun = first.impacts?.since ?? Number.POSITIVE_INFINITY;
  const isStruck = past.some(({ since }) => since > begun);
  assert.equal(struck.length > 0, isStruck, `${name} is struck in ${struck.length} steps`);
  for (const step of past) {
    const again = later.vent?.past.find(({ since }) => since === step.since)?.thrown;
    const thrown = step.thrown ?? 0;
    const label = `${name} at ${step.since / GIGAYEAR}: ${again} ${thrown}`;
    assert.ok(again !== undefined && Math.abs(again - thrown) <= ROUND * thrown, label);
  }
  return struck.length;
}

test("a body that keeps losing its water throws off the same in each step at whatever age it is read, and nothing before its ground froze", async (t) => {
  for (const world of LOSING_BY_BLOWS) {
    const { label } = world;
    const { ice, lost } = innerOf(world, 12);
    assert.ok(ice > 0 && lost > 0, `${label} keeps ${ice} of water and lost ${lost} kg`);
    const steps: number[] = [];
    for (const ages of LOSING_READS) {
      await t.test(`${label} at ${ages.join(" and ")}`, () => {
        steps.push(throwsAlike(world, ages));
      });
    }
    assert.ok(Math.max(...steps) > 20, `${label} is struck in ${steps} steps`);
  }
});
