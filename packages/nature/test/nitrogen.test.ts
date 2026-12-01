import assert from "node:assert/strict";
import { test } from "node:test";
import { frozenNitrogen, NITROGEN_PER_CARBON, nitrogenGiven } from "../src/nitrogen.ts";
import { EARTH_MASS, EARTH_RADIUS, gravityOf } from "../src/physics.ts";

const between = (value: number, low: number, high: number) => value >= low && value <= high;
const PAN = 4.0e18;
const FACE = 4 * Math.PI * EARTH_RADIUS ** 2;
const PULL = gravityOf(EARTH_MASS, EARTH_RADIUS);
const MANTLE = 0.675 * EARTH_MASS;

test("nitrogen comes with carbon as in the silicate Earth, a kilogram for each 42", () => {
  assert.ok(between(1 / NITROGEN_PER_CARBON, 41.5, 42.5), `${1 / NITROGEN_PER_CARBON}`);
});

test("a magma ocean as oxidized as the Earth's leaves a tenth of its nitrogen in its rock", () => {
  const oxidized = frozenNitrogen(2 * PAN, MANTLE, FACE, PULL, 3.5);
  assert.ok(between(oxidized.rock / PAN, 0.08, 0.15), `rock ${oxidized.rock / PAN}`);
  assert.ok(Math.abs(oxidized.air + oxidized.rock - 2 * PAN) < 1e-9 * PAN);
  const reduced = frozenNitrogen(2 * PAN, MANTLE, FACE, PULL, -2);
  assert.ok(reduced.rock > 0.4 * 2 * PAN, `reduced rock ${reduced.rock / PAN}`);
  assert.deepEqual(frozenNitrogen(-1, MANTLE, FACE, PULL, 3.5), { air: 0, rock: 0 });
  assert.equal(nitrogenGiven(oxidized, 0), oxidized.air);
  assert.ok(Math.abs(nitrogenGiven(reduced, 1) - 2 * PAN) < 1e-9 * PAN);
});
