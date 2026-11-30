import assert from "node:assert/strict";
import { test } from "node:test";
import { POINTS } from "../src/phases.ts";
import {
  ASTRONOMICAL_UNIT,
  climateOf,
  condensingAt,
  EARTH_GRAVITY,
  SUN_GLOW,
  SUN_HEAT,
  stocked,
  vaporOf,
} from "../src/physics.ts";
import { GASES, type Gas } from "../src/types.ts";

const BAR = 1e5;

const MEASURED: [gas: Gas, triple: number | null, critical: [heat: number, bar: number]][] = [
  ["nitrogen", 63.14, [126.19, 33.978]],
  ["oxygen", 54.33, [154.58, 50.43]],
  ["methane", 90.67, [190.6, 46.1]],
  ["ammonia", null, [405.4, 113]],
  ["carbon dioxide", 216.58, [304.18, 73.8]],
];

test("the triple and critical points are those measured", () => {
  for (const [gas, triple, [heat, bar]] of MEASURED) {
    const points = POINTS[gas];
    assert.ok(points !== null);
    assert.ok(triple === null || Math.abs(points.triple[0] - triple) < 0.1, gas);
    assert.ok(Math.abs(points.critical[0] - heat) < 0.2, gas);
    assert.ok(Math.abs(points.critical[1] / (bar * BAR) - 1) < 0.006, gas);
  }
});

test("no gas condenses above its critical temperature, however thick it lies", () => {
  for (const [gas, , [heat]] of MEASURED) {
    assert.equal(vaporOf(gas, heat + 0.3), Number.POSITIVE_INFINITY, gas);
    assert.ok(vaporOf(gas, heat - 1) < 1e8, gas);
    assert.ok(condensingAt(gas, 1e9) < heat + 0.2, gas);
    assert.ok(condensingAt(gas, 1e4) < condensingAt(gas, 1e5), gas);
  }
});

const aired = (distance: number, stock: Partial<Record<Gas, number>>) => {
  const climate = climateOf({
    glow: SUN_GLOW,
    distance: distance * ASTRONOMICAL_UNIT,
    pull: EARTH_GRAVITY,
    hue: SUN_HEAT,
    stock: stocked(
      Object.fromEntries(Object.entries(stock).map(([gas, bars]) => [gas, bars * BAR])),
    ),
    pool: BAR,
    frozen: false,
  });
  return {
    heat: climate.heat,
    bar: (gas: Gas) => ((climate.gases[GASES.indexOf(gas)] ?? 0) * climate.air) / BAR,
  };
};

test("thousands of bar of oxygen stay in the air of a body too warm to condense them", () => {
  for (const bars of [100, 1000, 10000]) {
    const { heat, bar } = aired(1, { oxygen: bars });
    assert.ok(heat > 154.6 && heat < 250, `${heat}`);
    assert.ok(Math.abs(bar("oxygen") / bars - 1) < 1e-9, `${bar("oxygen")}`);
  }
});

test("dense nitrogen stays in the air above 126 K, where the frost of what it carries still holds", () => {
  const { heat, bar } = aired(4, { nitrogen: 150, "carbon dioxide": 50 });
  assert.ok(heat > 126.2 && heat < 216, `${heat}`);
  assert.ok(Math.abs(bar("nitrogen") / 150 - 1) < 1e-9, `${bar("nitrogen")}`);
  assert.ok(bar("carbon dioxide") > 0 && bar("carbon dioxide") < 0.02, `${bar("carbon dioxide")}`);
  const colder = aired(8, { nitrogen: 150, "carbon dioxide": 50 });
  assert.ok(colder.heat < 126, `${colder.heat}`);
  assert.ok(colder.bar("nitrogen") < 34, `${colder.bar("nitrogen")}`);
});
