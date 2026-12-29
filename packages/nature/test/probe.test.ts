import assert from "node:assert/strict";
import { test } from "node:test";
import { CARBON_KEPT, CARBON_PER_WATER } from "../src/carbon.ts";
import { warmthOf } from "../src/heat.ts";
import { NITROGEN_PER_CARBON } from "../src/nitrogen.ts";
import {
  ASTRONOMICAL_UNIT,
  classOf,
  DAY,
  EARTH_LIGHT,
  EARTH_MASS,
  GIGAYEAR,
  givenOff,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { madeOf, type Probe, probeOf } from "../src/probe.ts";
import { type Given, RUNS } from "../src/solar.ts";
import { sketchSystem } from "../src/system.ts";

const AGE = 4.567 * GIGAYEAR;
const MILLION = 1e6 * YEAR;
const JUPITER_MEAN_RADIUS = 6.9911e7;
const WATER = 1e-3;
const EARTH: Probe = { suns: 1, age: AGE, light: 1, earths: 1, vigor: 0.7, water: WATER };
const MARS: Probe = { suns: 1, age: AGE, light: 0.431, earths: 0.107, water: 1e-4 };
const VENUS: Probe = { suns: 1, age: AGE, light: 1.91, earths: 0.815, water: 5e-4, tied: true };
const TITAN: Probe = {
  suns: 1,
  age: AGE,
  light: 0.011,
  earths: 0.0225,
  water: 0.4,
  beyond: true,
  orbit: 9.5,
};
const DEFAULTS: Partial<Probe> = {
  stretch: 0.01,
  lean: 0.4,
  luck: 0.5,
  gas: 0,
  blend: { "carbon dioxide": 1 },
};

test("a probe told only the defaults is the probe told nothing", () => {
  for (const probe of [EARTH, MARS, VENUS]) {
    assert.deepEqual(probeOf({ ...probe, ...DEFAULTS }), probeOf(probe));
  }
  assert.deepEqual(probeOf({ ...MARS, turn: () => DAY }), probeOf(MARS));
});

test("a body born molten starts its past at its birth", () => {
  const born = 60 * MILLION;
  const [first] = probeOf({ ...EARTH, born }).vent?.past ?? [];
  const [early] = probeOf(EARTH).vent?.past ?? [];
  assert.ok(first.since >= born, `${first.since / MILLION}`);
  assert.ok(early.since < born, `${early.since / MILLION}`);
});

test("water kept outside the core is all the body has, none taken into the core", () => {
  const kept = 3e-4;
  const body = probeOf({ ...EARTH, kept });
  const past = body.vent?.past ?? [];
  assert.ok(
    past.some(({ flooded, open }) => flooded > 0 && open <= 0) && (past.at(-1)?.open ?? 0) > 0,
    "its sea freezes over and opens again",
  );
  const water = body.ice * body.mass + body.lost;
  assert.ok(Math.abs(water / (kept * EARTH_MASS) - 1) < 1e-9, `${water / EARTH_MASS}`);
  assert.ok(Math.abs((body.iron * body.mass) / (0.325 * EARTH_MASS) - 1) < 1e-9);
  const { hoard } = RUNS.R0.bodies.Earth as Required<Given>;
  const delivered = probeOf({ ...EARTH, water: kept, hoard });
  assert.ok(delivered.ice * delivered.mass + delivered.lost < 0.99 * water);
});

test("a hoard of carbon given past the cap is not cut to it", () => {
  const cap = CARBON_KEPT * EARTH_MASS;
  const hoarded = (carbon: number) =>
    probeOf({ ...EARTH, hoard: { carbon, nitrogen: carbon * NITROGEN_PER_CARBON } });
  const atCap = hoarded(cap);
  const past = hoarded(3 * cap);
  assert.ok(past.air > 2 * atCap.air, `${past.air} ${atCap.air}`);
  const share = (3 * cap) / (CARBON_PER_WATER * WATER * EARTH_MASS);
  const cut = probeOf({ ...EARTH, carbon: share });
  assert.deepEqual(probeOf({ ...EARTH, carbon: 3 * share }), cut);
  assert.ok(Math.abs(cut.air / atCap.air - 1) < 1e-6, `${cut.air} ${atCap.air}`);
});

test("a body of Jupiter's mass with 0.96 of gas is as wide as Jupiter", () => {
  const body = probeOf({ suns: 1, age: AGE, light: 0.037, earths: 317.8, orbit: 5.203, gas: 0.96 });
  assert.equal(classOf(body), "gas giant");
  assert.ok(Math.abs(body.radius / JUPITER_MEAN_RADIUS - 1) < 0.03, `${body.radius}`);
});

test("a body told its orbit gets the mean light over it, and one told its light keeps that as the mean and orbits by it", () => {
  const steps = Array.from({ length: 720 }, (_, step) => (Math.PI * step) / 360);
  const round = probeOf({ ...EARTH, orbit: 1, stretch: 0 });
  for (const stretch of [0.0934, 0.2056, 0.6]) {
    const mean =
      steps.reduce((sum, anomaly) => sum + 1 / (1 - stretch * Math.cos(anomaly)), 0) / steps.length;
    const oval = probeOf({ ...EARTH, orbit: 1, stretch });
    assert.equal(oval.orbit, round.orbit);
    assert.ok(Math.abs(oval.light / round.light / mean - 1) < 1e-9, `${oval.light} ${mean}`);
    const lit = probeOf({ ...EARTH, stretch });
    const even = probeOf({ ...EARTH, stretch: 0 });
    assert.ok(Math.abs(lit.light / even.light - 1) < 1e-9, `${lit.light} ${even.light}`);
    assert.ok(Math.abs((lit.orbit / even.orbit) ** 2 / mean - 1) < 1e-9, `${lit.orbit}`);
  }
});

test("the oval, the lean and a day through time reach the climate", () => {
  const plain = probeOf(EARTH);
  assert.notEqual(probeOf({ ...EARTH, stretch: 0.2 }).heat, plain.heat);
  assert.notEqual(probeOf({ ...EARTH, lean: 1.2 }).heat, plain.heat);
  const slowing = probeOf({ ...EARTH, turn: (time) => DAY * (1 + (9 * time) / AGE) });
  const slow = probeOf({ ...EARTH, turn: 10 * DAY });
  assert.equal(slowing.day, slow.day);
  assert.notEqual(slowing.heat, slow.heat);
  assert.notEqual(slowing.heat, plain.heat);
});

test("the rotation class of the star reaches the air", () => {
  assert.notEqual(probeOf({ ...EARTH, luck: 0 }).air, probeOf({ ...EARTH, luck: 1 }).air);
});

test("an icy body takes the blend, vent and keeping it is given", () => {
  const given = probeOf({ ...TITAN, blend: { nitrogen: 1, methane: 0.05 }, vent: 10, keeps: 0 });
  assert.equal(probeOf(TITAN).air, 0);
  assert.ok(given.air > 0);
});

test("less decay in the rock leaves less heat flowing out and a cooler mantle", () => {
  const mars = { ...MARS, age: 4.5 * GIGAYEAR };
  const { decay: _, ...whole } = probeOf({ ...mars, decay: 1 });
  assert.deepEqual(whole, probeOf(mars));
  const full = warmthOf(probeOf(mars), null);
  const lean = warmthOf(probeOf({ ...mars, decay: 0.7 }), null);
  assert.ok(full !== null && lean !== null);
  assert.ok(lean.flow < full.flow, `${lean.flow} ${full.flow}`);
  assert.ok((lean.mantle ?? 0) < (full.mantle ?? 0), `${lean.mantle} ${full.mantle}`);
  assert.ok(Math.abs(lean.decay / full.decay - 0.7) < 1e-12);
});

test("an icy world without air held to its star has the night and the mean ground alone that it has in a system, its night warmed by what its rock gives off then", async (t) => {
  const whole = 1e7 * YEAR;
  const make = { water: 0.143, beyond: true, vent: 0.01, keeps: 0, vigor: 0.7 };
  const rock = { decay: 1, thorium: 1, potassium: 1 };
  for (const earths of [0.777, 2]) {
    for (const age of [1, 2, 4].map((gigayears) => gigayears * GIGAYEAR)) {
      await t.test(`${earths} Earths at ${age / GIGAYEAR} billion years`, () => {
        const mass = earths * EARTH_MASS;
        const told = { ...madeOf(mass, { ...make, ...rock }), free: 200 * DAY };
        const orbit = 0.26 * ASTRONOMICAL_UNIT;
        const planet = { orbit, mass, stretch: 0, tilt: 0, told, done: whole, moons: [] };
        const layout = {
          star: { mass: 0.463 * SUN_MASS, luck: 0.5 },
          zones: [{ planets: [planet] }],
        };
        const [star, { physics }] = sketchSystem(1, { star: null, age, layout }).bodies;
        const light = physics.light / EARTH_LIGHT;
        const lone = probeOf({
          ...{ suns: 0.463, luck: 0.5, age, light, stretch: 0, tied: true, earths, whole },
          ...make,
          ...rock,
        });
        const [night, other] = [lone, physics].map(({ bands }) => bands?.cold ?? Number.NaN);
        assert.ok(lone.air === 0 && physics.air === 0 && lone.lock === 1 && physics.lock === 1);
        assert.ok(night < 0.3 * lone.heat, `${night} K at night beside ${lone.heat} K`);
        assert.ok(Math.abs(night - other) < 0.1, `${night} and ${other} K at night`);
        assert.ok(Math.abs(lone.heat - physics.heat) < 0.1, `${lone.heat} and ${physics.heat} K`);
        const flow = warmthOf(lone, star.physics)?.flow ?? Number.NaN;
        assert.ok(
          Math.abs(givenOff(night) / flow - 1) < 0.01,
          `${givenOff(night)} of ${flow} W/m²`,
        );
      });
    }
  }
});
