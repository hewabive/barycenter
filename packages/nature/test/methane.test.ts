import assert from "node:assert/strict";
import { test } from "node:test";
import { burningOf, methaneHeld } from "../src/methane.ts";
import {
  EARTH_AIR,
  EARTH_GRAVITY,
  EARTH_MASS,
  EARTH_MELT,
  EARTH_RADIUS,
  EARTH_SEA,
  gravityOf,
  YEAR,
} from "../src/physics.ts";
import { escapeOf, hydrogenOf, methaneOf, reductantsOf } from "../src/redox.ts";
import { SEAFLOOR, serpentinizedOf } from "../src/seabed.ts";
import { EARTH_OPENED } from "./ridges.ts";

const GREEN = serpentinizedOf(EARTH_MELT, EARTH_OPENED, SEAFLOOR, EARTH_GRAVITY);
const between = (value: number, low: number, high: number) => value >= low && value <= high;
const FACE = 4 * Math.PI * EARTH_RADIUS ** 2;
const PULL = gravityOf(EARTH_MASS, EARTH_RADIUS);
const AIR = [EARTH_AIR];
const AIR_WEIGHTS = [28.96];
const { escaping: ESCAPE } = escapeOf(FACE, PULL, AIR, AIR_WEIGHTS);
const TERA = 1e12 / YEAR;
const AIR_MOLES = (EARTH_AIR * FACE) / PULL / 0.02896;
const shareAt = (tera: number) => methaneHeld(tera * TERA, FACE, ESCAPE).share;
const OXYGEN_NOW = 0.2095;

test("an Earth without oxygen holds the methane of Kasting and Brown within a factor of two", () => {
  const seven = shareAt(7);
  assert.ok(between(seven, 2e-4, 8e-4), `7 Tmol a year: ${seven}`);
  const fifty = shareAt(50);
  assert.ok(between(fifty, 5e-3, 2e-2), `50 Tmol a year: ${fifty}`);
});

test("the life of the Archean holds 10^-4 to 3.5·10^-2 of methane", () => {
  for (const tera of [10, 20, 40, 75]) {
    const share = shareAt(tera);
    assert.ok(between(share, 1e-4, 3.5e-2), `${tera} Tmol a year: ${share}`);
  }
});

test("the methane of serpentine holds parts in a million between the two models", () => {
  const parts = shareAt(0.18) * 1e6;
  assert.ok(between(parts, 1.05, 12.2), `${parts} ppmv`);
});

test("the rock of a lifeless Earth gives the methane of hydrothermal fields and holds 1 to 10 ppmv within a factor of two", () => {
  const rock = methaneOf(reductantsOf(0, EARTH_MELT, EARTH_MELT, GREEN, EARTH_SEA, 0.2)) / TERA;
  assert.ok(between(rock, 0.015, 0.4), `${rock} Tmol a year`);
  const parts = shareAt(rock) * 1e6;
  assert.ok(between(parts, 0.5, 20), `${parts} ppmv`);
  const lidded = methaneOf(reductantsOf(0, EARTH_MELT, EARTH_MELT, 0, EARTH_SEA, 0.2)) / TERA;
  assert.ok(between(lidded, 0.29, 0.31), `${lidded} Tmol a year under a still lid`);
});

test("methane at 10^-3 lasts 2000 to 20 000 years", () => {
  const flux = ESCAPE * 1e-3 + burningOf(1e-3, FACE);
  const years = (AIR_MOLES * 1e-3) / flux / YEAR;
  assert.ok(between(years, 2000, 20000), `${years} years`);
  assert.ok(Math.abs(shareAt(flux / TERA) / 1e-3 - 1) < 1e-9);
});

test("no flux holds more methane than the escape of its hydrogen alone", () => {
  for (const tera of [1e-3, 0.18, 1, 7, 30, 100, 1000]) {
    const held = methaneHeld(tera * TERA, FACE, ESCAPE);
    assert.ok(held.share <= (tera * TERA) / ESCAPE, `${tera}`);
    assert.ok(held.burnt <= burningOf(1, FACE), `${tera}`);
    assert.ok(Math.abs((held.escaping + held.burnt) / (tera * TERA) - 1) < 1e-9, `${tera}`);
  }
  assert.deepEqual(methaneHeld(0, FACE, ESCAPE).share, 0);
});

test("each methane lost by escape sends four hydrogen to space, as hydrogen at twice its share, and water gives back two", () => {
  for (const tera of [0.18, 7, 50]) {
    const held = methaneHeld(tera * TERA, FACE, ESCAPE);
    assert.equal(held.fled, 4 * held.escaping);
    assert.equal(held.freed, 4 * held.burnt + 2 * held.escaping);
    assert.equal(held.taking, 0);
    const hydrogen = hydrogenOf(held.fled / 2, FACE, PULL, AIR, AIR_WEIGHTS);
    const moles = EARTH_AIR / AIR_WEIGHTS[0];
    assert.ok(Math.abs(hydrogen / 2 / moles / (2 * held.share) - 1) < 1e-12, `${tera}`);
  }
});

test("the methane of life now under the oxygen of now holds 0.9 to 3.6 ppmv for 5 to 18 years", () => {
  const flux = 36 * TERA;
  const held = methaneHeld(flux, FACE, ESCAPE, OXYGEN_NOW);
  const parts = held.share * 1e6;
  const years = (AIR_MOLES * held.share) / flux / YEAR;
  assert.ok(between(parts, 0.9, 3.6), `${parts} ppmv`);
  assert.ok(between(years, 5, 18), `${years} years`);
});

test("the methane held moves without a jump from air without oxygen to 10^-3 of it", () => {
  for (const tera of [0.18, 7, 30]) {
    let before = shareAt(tera);
    for (let step = 0; step <= 1200; step++) {
      const oxygen = 10 ** (-15 + step / 100);
      const share = methaneHeld(tera * TERA, FACE, ESCAPE, oxygen).share;
      assert.ok(Math.abs(Math.log(share / before)) < 0.06, `${tera} Tmol a year at ${oxygen}`);
      before = share;
    }
  }
});

test("each methane burnt by oxygen takes two of it and each that escapes one, and the sinks take all that is given", () => {
  for (const oxygen of [1e-12, 1e-9, 1e-6, 1e-3, OXYGEN_NOW]) {
    for (const tera of [0.18, 7, 36, 1000]) {
      const held = methaneHeld(tera * TERA, FACE, ESCAPE, oxygen);
      assert.equal(held.taking, 2 * held.fired + held.escaping);
      assert.equal(held.freed, 4 * held.burnt);
      const sum = held.escaping + held.burnt + held.fired;
      assert.ok(Math.abs(sum / (tera * TERA) - 1) < 1e-9, `${tera} at ${oxygen}`);
    }
  }
});
