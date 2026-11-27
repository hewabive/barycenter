import assert from "node:assert/strict";
import { test } from "node:test";
import { radiusOf } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  GIGAYEAR,
  glowOf,
  innerHeat,
  JUPITER_MASS,
  lifeOf,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  starDawn,
  starHeat,
  YEAR,
  youngRadius,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { formed, glowingOf, kindled } from "../src/system.ts";
import type { Physics } from "../src/types.ts";
import type { Course } from "../src/water.ts";

const MILLION = 1e6 * YEAR;
const AGE = 4.57 * GIGAYEAR;
const SATURN_MASS = 5.683e26;

const sun = kindled(SUN_MASS, AGE, createRandom(7));

const courseOf = (done: number): Course => ({
  shine: (time) => {
    const life = lifeOf(SUN_MASS, Math.min(time, AGE));
    return {
      glow: life.glow,
      mass: SUN_MASS,
      heat: starHeat(life.glow, life.radius),
      hue: SUN_HEAT,
    };
  },
  marks: [],
  done: done * MILLION,
  airborne: true,
  dawn: starDawn(SUN_MASS),
});

const siteOf = (around: Physics, distance: number, orbit: number, done: number) => ({
  star: sun,
  distance,
  around,
  orbit,
  lent: 0,
  lending: () => 0,
  stretch: 0,
  tied: false,
  past: null,
  course: courseOf(done),
});

const giantOf = (mass: number, distance: number, vigor: number): Physics => {
  for (let seed = 1; ; seed++) {
    const giant = formed(mass, siteOf(sun, distance, distance, 2), createRandom(seed));
    if (giant.gas > 0.7) {
      return { ...giant, vigor };
    }
  }
};

const saturn = giantOf(SATURN_MASS, 9.58 * ASTRONOMICAL_UNIT, 0.56);

test("a young Saturn glows as the published tracks of its mass and keeps its present light", () => {
  const light = (age: number) =>
    Math.log10(glowOf(saturn.radius, innerHeat(SATURN_MASS, age, 0.56)) / SUN_GLOW);
  for (const [million, published] of [
    [1.08, -5.83],
    [3, -6.28],
    [10, -6.83],
    [100, -7.87],
    [1, -5.87],
    [3, -6.31],
    [30, -7.27],
    [100, -7.82],
  ]) {
    const found = light(million * MILLION);
    assert.ok(Math.abs(found - published) < 0.12, `${million} million years ${found}`);
  }
  const now = innerHeat(SATURN_MASS, 4.5 * GIGAYEAR, 0.56);
  assert.ok(Math.abs(now - 77.3) < 0.5, `Saturn now ${now}`);
});

test("a young brown dwarf is as wide and bright as one contracting at the coolest heat of a star", () => {
  const gas = { iron: 0, rock: 0, ice: 0, gas: 1 };
  for (const [jupiters, million, published] of [
    [10.5, 1, -2.735],
    [31.4, 1, -2.174],
    [52.4, 1, -1.637],
    [73.3, 1, -1.478],
    [31.4, 10, -2.435],
    [52.4, 10, -2.233],
    [31.4, 1000, -5.071],
    [31.4, 5000, -6.008],
  ]) {
    const mass = jupiters * JUPITER_MASS;
    const age = million * MILLION;
    const inner = innerHeat(mass, age, 0.5);
    const width = Math.max(radiusOf(mass, gas, inner), youngRadius(mass, age));
    const found = Math.log10(glowOf(width, inner) / SUN_GLOW);
    assert.ok(Math.abs(found - published) < 0.3, `${jupiters} Jupiters at ${million} ${found}`);
  }
  assert.ok(youngRadius(31.4 * JUPITER_MASS, 4.5 * GIGAYEAR) < 0.3 * 7.1492e7);
  const dwarf = giantOf(31.4 * JUPITER_MASS, 5.2 * ASTRONOMICAL_UNIT, 0.5);
  const glowing = glowingOf(dwarf, MILLION);
  const young = Math.log10(glowing(MILLION) / SUN_GLOW);
  assert.ok(Math.abs(young + 2.174) < 0.3, `a parent of 31 Jupiters at a million years ${young}`);
  assert.ok(Math.abs(glowing(AGE) / glowOf(dwarf.radius, dwarf.heat) - 1) < 0.05);
});
