import assert from "node:assert/strict";
import { test } from "node:test";
import { bulgedOf, flattenedOf, fullOf, limitOf, paceOf, rateOf, storeOf } from "../src/figure.ts";
import { quickestOf, radiusOf, turningOf } from "../src/interior.ts";
import { EARTH_MASS, EARTH_RADIUS, GIGAYEAR, HOUR } from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";

const within = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) < share;

const loveFor = (turning: number) => 5 / (1 + (2.5 - 3.75 * turning) ** 2) - 1;

const maclaurin = (round: number) => {
  const polar = Math.sqrt(1 - round ** 2);
  const turn =
    ((2 * polar) / round ** 3) * (3 - 2 * round ** 2) * Math.asin(round) -
    (6 * polar ** 2) / round ** 2;
  const wide = polar ** (-2 / 3);
  const rate = Math.sqrt(0.75 * turn);
  return {
    turn,
    rate,
    flat: 1 - polar,
    bulge: (wide * round ** 2) / 5,
    store: 0.4 * wide * rate,
  };
};

test("an even body turns, flattens and bulges as the figures of Maclaurin do, up to where they give way", () => {
  const bar = maclaurin(0.81267);
  assert.ok(within(bar.turn, 0.37423, 1e-4) && within(maclaurin(0.92995).turn, 0.44933, 1e-4));
  assert.ok(within(limitOf(0.4), bar.rate, 1e-3), `${limitOf(0.4)} against ${bar.rate}`);
  assert.ok(within(fullOf(0.4), bar.store, 0.01), `${fullOf(0.4)} against ${bar.store}`);
  for (let round = 0.05; round <= 0.8127; round += 0.02) {
    const { rate, flat, bulge, store } = maclaurin(round);
    const label = `eccentricity ${round}`;
    assert.ok(within(flattenedOf(rate, 0.4, 1.5), flat, 0.011), label);
    assert.ok(within(bulgedOf(rate, 0.4, 1.5), bulge, 0.027), label);
    assert.ok(within(rateOf(store, 0.4), rate, 0.012), label);
  }
});

const FIGURES: [what: string, turning: number, limit: number, points: number[][]][] = [
  [
    "an Earth of three layers",
    0.3367,
    0.603,
    [
      [0.3, 0.0905, 0.0304, 0.1074],
      [0.5, 0.2663, 0.0943, 0.2064],
      [0.6, 0.4177, 0.1587, 0.2893],
    ],
  ],
  [
    "rock under ice",
    0.3144,
    0.634,
    [
      [0.3, 0.0835, 0.0256, 0.0996],
      [0.5, 0.2435, 0.0779, 0.188],
      [0.6, 0.3746, 0.1259, 0.2548],
    ],
  ],
  [
    "a polytrope of index 1",
    0.2617,
    0.703,
    [
      [0.3, 0.0692, 0.016, 0.0818],
      [0.5, 0.1986, 0.0474, 0.1487],
      [0.69, 0.4285, 0.107, 0.2457],
    ],
  ],
];

test("a body of layers and a polytrope turn, flatten and bulge as figures computed for them do", () => {
  for (const [what, turning, limit, points] of FIGURES) {
    assert.ok(within(limitOf(turning), limit, 0.02), `${what}: ${limitOf(turning)}`);
    const love = loveFor(turning);
    for (const [rate, flat, bulge, store] of points) {
      const label = `${what} at ${rate}`;
      assert.ok(within(flattenedOf(rate, turning, love), flat, 0.02), label);
      assert.ok(within(bulgedOf(rate, turning, love), bulge, 0.045), label);
      assert.ok(within(rateOf(store, turning), rate, 0.02), label);
    }
  }
  assert.equal(limitOf(0.25), 0.69);
});

test("the Earth keeps its flattening and its bulge", () => {
  const pace = paceOf({ mass: EARTH_MASS, radius: EARTH_RADIUS, day: 86164 });
  const turning = 0.3307;
  const love = loveFor(turning);
  assert.ok(within(flattenedOf(pace, turning, love), 1 / 298.3, 0.01));
  const measured = 1.0826e-3 * (6378.137 / 6371) ** 2;
  assert.ok(within(bulgedOf(pace, turning, love), measured, 0.015));
  assert.ok(within(storeOf(pace, turning), pace * turning, 0.005));
});

test("a body turns the faster the more it holds, up to a limit that rises as its mass gathers to the middle", () => {
  for (let turning = 0.2; turning <= 0.4; turning += 0.01) {
    const full = fullOf(turning);
    assert.ok(within(rateOf(full, turning), limitOf(turning), 1e-9));
    assert.ok(within(rateOf(2 * full, turning), limitOf(turning), 1e-9));
    assert.ok(limitOf(turning) >= limitOf(turning + 0.01));
    let last = -1;
    for (let share = 0; share <= 1; share += 0.05) {
      const rate = rateOf(share * full, turning);
      assert.ok(rate > last, `${turning} at ${share}`);
      assert.ok(Math.abs(storeOf(rate, turning) - share * full) < 1e-9);
      const love = loveFor(turning);
      const more = Math.min(rate + 0.01, limitOf(turning));
      assert.ok(flattenedOf(more, turning, love) >= flattenedOf(rate, turning, love));
      assert.ok(bulgedOf(more, turning, love) >= bulgedOf(rate, turning, love));
      last = rate;
    }
  }
});

test("Haumea turns as fast as a body of rock and ice may, and an Earth in 2.3 hours at the most", () => {
  const mass = 4e21;
  const radius = Math.cbrt((3 * mass) / (4 * Math.PI * 1800));
  const pace = paceOf({ mass, radius, day: 3.91 * HOUR });
  const limit = limitOf(turningOf({ mass, iron: 0, rock: 0.75, ice: 0.25, gas: 0 }));
  assert.ok(pace < limit && pace > 0.97 * limit, `${pace} against ${limit}`);
  const shares = { iron: 0.3, rock: 0.7, ice: 0, gas: 0 };
  const earth = { mass: EARTH_MASS, radius: radiusOf(EARTH_MASS, shares), ...shares };
  assert.ok(within(quickestOf(earth), 2.34 * HOUR, 0.02), `${quickestOf(earth) / HOUR}`);
});

const HURRIED = [
  { label: "bare rock", earths: 0.5, water: 0, light: 1.5 },
  {
    label: "a snowball that dried by less than a thousandth",
    earths: 0.354,
    water: 0.0102,
    light: 0.1,
  },
  { label: "a world of a tenth of water", earths: 1, water: 0.1, light: 0.3 },
  { label: "a planet wrapped in gas", earths: 8, water: 0, gas: 0.05, light: 0.3 },
];

test("a body told to turn faster than its figure allows, solid or in gas, turns at the most it allows with the mass, the make-up and the radius it is read with, and a slower one as it is told", async (t) => {
  for (const { label, ...told } of HURRIED) {
    await t.test(label, () => {
      const world = { suns: 0.6, age: 0.2 * GIGAYEAR, ...told };
      const most = quickestOf(probeOf(world));
      const hurried = probeOf({ ...world, turn: 0.999 * most });
      const limit = limitOf(turningOf(hurried));
      assert.ok(within(paceOf(hurried), limit, 1e-9), `${paceOf(hurried)} against ${limit}`);
      const calm = 1.01 * most;
      assert.equal(probeOf({ ...world, turn: calm }).day, calm);
    });
  }
});
