import assert from "node:assert/strict";
import { test } from "node:test";
import { SEA_SALT, type Zoned, zonedClimate } from "../src/bands.ts";
import { condensingAt, POINTS, phaseAt, vaporOf } from "../src/phases.ts";
import {
  ASTRONOMICAL_UNIT,
  climateOf,
  columnOf,
  DAMP_LEAST,
  DAY,
  EARTH_GRAVITY,
  EARTH_MASS,
  EARTH_RADIUS,
  SUN_GLOW,
  SUN_HEAT,
  staysAloft,
  stocked,
  YEAR,
} from "../src/physics.ts";
import { rockBedOf } from "../src/pour.ts";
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

const READ: [gas: Gas, heat: number, pascal: number, slack: number][] = [
  ["nitrogen", 77.355, 101325, 0.002],
  ["oxygen", 90.1878, 101325, 0.002],
  ["methane", 111.667, 101325, 0.002],
  ["ammonia", 239.832, 101325, 0.002],
  ["carbon dioxide", 194.686, 101325, 0.025],
  ["nitrogen", 63.14, 12530, 0.01],
  ["methane", 90.67, 11690, 0.01],
  ["ammonia", 195.5, 6060, 0.01],
  ["carbon dioxide", 216.58, 518500, 0.005],
  ["oxygen", 119.913, 1.01712e6, 0.002],
  ["ammonia", 299.565, 1.04714e6, 0.002],
  ["carbon dioxide", 253.15, 19.7e5, 0.005],
  ["carbon dioxide", 273.15, 34.9e5, 0.005],
  ["nitrogen", 105.091, 1.08953e6, 0.002],
  ["methane", 149.095, 998009, 0.002],
];

test("the vapor over liquid and ice is that measured", () => {
  for (const [gas, heat, pascal, slack] of READ) {
    const found = vaporOf(gas, heat);
    assert.ok(Math.abs(found / pascal - 1) < slack, `${gas} at ${heat} K: ${found}`);
    assert.ok(Math.abs(condensingAt(gas, found) - heat) < 1e-5, `${gas} ${heat}`);
  }
  const triton = condensingAt("nitrogen", 1.41);
  assert.ok(Math.abs(triton - 38) < 1, `${triton}`);
  const mars = condensingAt("carbon dioxide", 608);
  assert.ok(Math.abs(mars - 148) < 0.5, `${mars}`);
});

const SUBLIMED: [gas: Gas, heats: [least: number, most: number], terms: number[], slack: number][] =
  [
    ["nitrogen", [36.5, 63], [8.514, -458.4, -19870, 4.8e5, -4.524e6], 0.13],
    ["oxygen", [44, 54.3], [10.18, -803.5, -7080, 75530], 0.06],
    ["methane", [50, 90.6], [10.51, -1110, -4341, 1.035e5, -7.91e5], 0.02],
    ["ammonia", [130, 195.4], [15.96, -3537, -33100, 1.742e6, -2.995e7], 0.02],
    ["carbon dioxide", [115, 194], [14.76, -2571, -77810, 4.325e6, -1.207e8, 1.35e9], 0.025],
  ];

function sublimed(terms: number[], heat: number): number {
  return 1e5 * Math.exp(terms.reduce((sum, term, power) => sum + term / heat ** power, 0));
}

test("the vapor over ice is that Fray and Schmitt gather", () => {
  for (const [gas, [least, most], terms, slack] of SUBLIMED) {
    for (let step = 0; step <= 20; step++) {
      const heat = least + ((most - least) * step) / 20;
      const off = vaporOf(gas, heat) / sublimed(terms, heat) - 1;
      assert.ok(Math.abs(off) < slack, `${gas} at ${heat} K: ${off}`);
    }
  }
});

test("what condenses is ice under the triple point and liquid up to the critical one", () => {
  assert.equal(phaseAt("carbon dioxide", 147, 610), "ice");
  assert.equal(phaseAt("carbon dioxide", 149, 610), "gas");
  assert.equal(phaseAt("carbon dioxide", 264, 73e5), "liquid");
  assert.equal(phaseAt("carbon dioxide", 305, 1e9), "gas");
  assert.equal(phaseAt("nitrogen", 111, 16e5), "liquid");
  assert.equal(phaseAt("nitrogen", 37, 1.41), "ice");
  assert.equal(phaseAt("nitrogen", 127, 1e8), "gas");
  assert.equal(phaseAt("methane", 94, 1.7e4), "gas");
  assert.equal(phaseAt("methane", 94, 1.9e4), "liquid");
  assert.equal(phaseAt("water", 272, 600), "ice");
  assert.equal(phaseAt("water", 300, 4000), "liquid");
  assert.equal(phaseAt("hydrogen", 10, 1e9), "gas");
  for (const [gas] of MEASURED) {
    const melts = POINTS[gas]?.triple[0] ?? 0;
    assert.ok(Math.abs(vaporOf(gas, melts - 1e-6) / vaporOf(gas, melts) - 1) < 1e-5, gas);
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

test("a cold trap in which no gas would freeze out leaves the climate as it is without one", () => {
  const given = (cold: number | undefined) => ({
    glow: SUN_GLOW,
    distance: 1.5 * ASTRONOMICAL_UNIT,
    pull: EARTH_GRAVITY,
    hue: SUN_HEAT,
    stock: stocked({ nitrogen: 0.8 * BAR, oxygen: 0.2 * BAR, "carbon dioxide": 0.05 * BAR }),
    pool: BAR,
    frozen: false,
    ...(cold === undefined ? {} : { cold }),
  });
  const read = (cold: number | undefined) => {
    const { heat, air, gases, radiant, slope } = climateOf(given(cold));
    return { heat, air, gases, radiant, slope };
  };
  const free = read(undefined);
  for (const cold of [170, 180, 200, 300]) {
    assert.ok(staysAloft(given(cold), cold), `${cold}`);
    assert.deepEqual(read(cold), free, `${cold}`);
  }
  for (const cold of [90, 120, 140]) {
    assert.ok(!staysAloft(given(cold), cold), `${cold}`);
    assert.ok(read(cold).air < 0.97 * free.air, `${cold}`);
  }
});

const frozen = (
  light: number,
  carbon: number,
  { facing = false, cold = undefined as number | undefined, nitrogen = 1, mass = 1 } = {},
): Zoned => {
  const radius = EARTH_RADIUS * mass ** 0.27;
  const around = facing ? 16 * DAY : YEAR;
  return zonedClimate(
    {
      glow: 4 * Math.PI * light * ASTRONOMICAL_UNIT ** 2,
      distance: ASTRONOMICAL_UNIT,
      pull: EARTH_GRAVITY * mass ** 0.46,
      hue: facing ? 2765 : SUN_HEAT,
      stock: stocked({
        nitrogen: nitrogen * BAR,
        "carbon dioxide": carbon * BAR,
        water: 260 * BAR,
      }),
      pool: columnOf(mass * EARTH_MASS, radius) * DAMP_LEAST,
      frozen: false,
      boil: 1e9,
      ...(cold === undefined ? {} : { cold }),
    },
    {
      sky: {
        lean: facing ? 0 : 0.41,
        stretch: 0,
        year: around,
        day: facing ? around : DAY,
        facing,
      },
      host: light,
      lent: 0,
      fall: 0,
      mass: mass * EARTH_MASS,
      radius,
      water: 1.4e21 * mass,
      salt: SEA_SALT * 1.4e21,
      bed: rockBedOf(mass * EARTH_MASS, radius, false, 0),
    },
    null,
  );
};

const carbonOf = ({ climate }: Zoned) =>
  (climate.gases[GASES.indexOf("carbon dioxide")] ?? 0) * climate.air;

test("carbon dioxide freezes out at the pole of the coldest band of a thick air and does not even it", () => {
  for (const light of [150, 200, 280, 340]) {
    const world = frozen(light, 1);
    const coldest = Math.min(...world.profile.heat);
    const [, , terms] = SUBLIMED[4];
    const left = carbonOf(world);
    assert.ok(Math.abs(left / sublimed(terms, world.cold) - 1) < 0.05, `${light}: ${left}`);
    assert.ok(world.cold <= coldest && world.cold > coldest - 6, `${world.cold} ${coldest}`);
    assert.ok(left < 0.2 * BAR, `${left}`);
    assert.ok(world.climate.heat - coldest > 3, `${world.climate.heat} ${coldest}`);
    assert.ok(world.bands.low < condensingAt("carbon dioxide", left) - 1, `${world.bands.low}`);
  }
});

test("an air that froze out on a night side stays there under a light that would keep it", () => {
  const warm = frozen(365, 30, { facing: true, nitrogen: 1.7, mass: 4.25 });
  assert.ok(carbonOf(warm) > 29.9 * BAR, `${carbonOf(warm)}`);
  const kept = frozen(365, 30, { facing: true, nitrogen: 1.7, mass: 4.25, cold: warm.cold });
  assert.ok(Math.abs(kept.climate.heat - warm.climate.heat) < 0.1, `${kept.climate.heat}`);
  const fallen = frozen(365, 30, { facing: true, nitrogen: 1.7, mass: 4.25, cold: 150 });
  assert.ok(carbonOf(fallen) < 0.1 * BAR, `${carbonOf(fallen)}`);
  assert.ok(fallen.climate.heat < warm.climate.heat - 50, `${fallen.climate.heat}`);
});
