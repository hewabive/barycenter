import assert from "node:assert/strict";
import { test } from "node:test";
import { EARTH_GRAVITY, EARTH_MELT, EARTH_SEA, YEAR } from "../src/physics.ts";
import { SEAFLOOR, serpentinizedOf, soakedTo } from "../src/seabed.ts";
import { EARTH_OPENED } from "./ridges.ts";

const TERA = 1e12 / YEAR;
const GIGA = 1e9;
const between = (value: number, low: number, high: number) => value >= low && value <= high;
const hydrogenAt = (melt: number, floor: number, pull = EARTH_GRAVITY) =>
  serpentinizedOf(melt, EARTH_OPENED, floor, pull) / TERA;

test("the ridges of an Earth, their floor under more crust than water soaks, make what crust alone gave", () => {
  const now = hydrogenAt(EARTH_MELT, SEAFLOOR) * EARTH_SEA;
  assert.ok(Math.abs(now / 1.2 - 1) < 1e-12, `${now} Tmol a year`);
});

test("an Earth whose plates bare their mantle gives the 0.35 to 1.4 Tmol Worman and others give each cubic kilometer, of 3 km soaked", () => {
  const soaked = 3 * 61000 * 2 * 23e-6;
  const bared = hydrogenAt(0, SEAFLOOR);
  assert.ok(between(bared, 0.35 * soaked, 1.4 * soaked), `${bared} Tmol a year`);
});

test("serpentine does not jump as melt comes to nothing, and thins as crust covers the mantle", () => {
  const bared = hydrogenAt(0, 1.5 * GIGA);
  assert.ok(Math.abs(hydrogenAt(1e-9 * EARTH_MELT, 1.5 * GIGA) / bared - 1) < 1e-6);
  const thinly = hydrogenAt(0.1 * EARTH_MELT, 1.5 * GIGA);
  const half = hydrogenAt(0.25 * EARTH_MELT, 1.5 * GIGA);
  assert.ok(half < thinly && thinly < bared, `${half}, ${thinly} and ${bared}`);
});

test("no serpentine lasts under 5.3 GPa of water, with melt or without, though water soaks its rock", () => {
  for (const melt of [0, EARTH_MELT]) {
    assert.ok(hydrogenAt(melt, 5 * GIGA) > 0);
    for (const floor of [5.3, 7.7, 26]) {
      assert.equal(hydrogenAt(melt, floor * GIGA), 0, `${floor} GPa`);
    }
    const [over, under] = [5.12, 5.2].map((floor) => hydrogenAt(melt, floor * GIGA));
    assert.ok(under < over, `${over} and ${under}`);
  }
  assert.equal(soakedTo(SEAFLOOR), 3e3);
  assert.equal(soakedTo(6 * GIGA), 6e3);
});
