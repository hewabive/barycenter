import assert from "node:assert/strict";
import { test } from "node:test";
import { SPIN_KNOWN } from "../src/axes.ts";
import type { GivenSystem } from "../src/given.ts";
import { clearOf, holdOf, nestOf, starborn, surveySystem } from "../src/index.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GIGAYEAR, JUPITER_MASS, SUN_MASS } from "../src/physics.ts";
import { HOLD_HALVINGS } from "../src/spans.ts";
import { swung } from "../src/swings.ts";
import { lossesOf } from "../src/system.ts";

test("the stability of nested orbits follows the published fits", () => {
  const near = (value: number, wanted: number) => Math.abs(value / wanted - 1) < 0.02;
  assert.ok(near(holdOf(0.5, 0), 0.274) && near(holdOf(0.5, 0.5), 0.118));
  assert.ok(near(clearOf(0.5, 0), 2.39) && near(clearOf(0.5, 0.5), 3.6));
  assert.ok(clearOf(0.2, 0.3) === clearOf(0.8, 0.3) && holdOf(0.9, 0.7) > 0);
  assert.ok(near(nestOf(0.5, 0), 3.29) && nestOf(0.5, 0.4) > nestOf(0.5, 0));
  assert.ok(holdOf(0.2, 0.2) > holdOf(0.6, 0.2) && clearOf(0.5, 0.4) > clearOf(0.5, 0.1));
});

test("the cycles of Kozai and Lidov trade the lean of an orbit for its stretch", () => {
  const axis = { x: 0, y: 0, z: 1 };
  const from = (degrees: number, relativity = 0) => {
    const lean = (degrees * Math.PI) / 180;
    const start = {
      j: {
        x: 0,
        y: -Math.sin(lean) * Math.sqrt(1 - 1e-6),
        z: Math.cos(lean) * Math.sqrt(1 - 1e-6),
      },
      e: { x: 1e-3, y: 0, z: 0 },
    };
    return swung(start, axis, relativity, 300);
  };
  for (const degrees of [45, 60, 75, 85]) {
    const most = Math.sqrt(1 - (5 / 3) * Math.cos((degrees * Math.PI) / 180) ** 2);
    assert.ok(Math.abs(from(degrees).widest - most) < 1e-3, `${degrees}°`);
  }
  assert.ok(from(35).widest < 0.01, "no cycle below 39.2 degrees");
  const quenched = (relativity: number) => {
    const x = (4 / 3) * relativity;
    return Math.sqrt(1 - (Math.sqrt(0.25 + (2 / 3) * x) - 0.5) ** 2);
  };
  assert.ok(Math.abs(from(89.9, 1).widest - quenched(1)) < 2e-3, "relativity holds it back");
  assert.ok(from(89.9, 3).widest < 0.01, "and stops it");
});

const planetAt = (units: number, stretch: number) => ({
  orbit: units * ASTRONOMICAL_UNIT,
  mass: EARTH_MASS,
  stretch,
});

const WIDENING_PAIR: GivenSystem = {
  star: {
    mass: 2.1 * SUN_MASS,
    kin: [{ mass: 1.89 * SUN_MASS, orbit: 0.114 * ASTRONOMICAL_UNIT }],
  },
  zones: [{ planets: [] }, { planets: [] }, { planets: [planetAt(7, 0.9), planetAt(60, 0)] }],
};

const carriedAcross = (planets: [units: number, earths: number][]): GivenSystem => ({
  star: {
    mass: 1.6 * SUN_MASS,
    kin: [{ mass: 0.4 * SUN_MASS, orbit: 1000 * ASTRONOMICAL_UNIT, stretch: 0.4, slant: 1.2 }],
  },
  zones: [
    {
      planets: planets.map(([units, earths]) => ({
        ...planetAt(units, 0),
        mass: earths * EARTH_MASS,
        made: { gas: 0 },
        moons: [],
      })),
    },
  ],
});

const SHEDDING_STAR: GivenSystem = {
  star: { mass: 2 * SUN_MASS, kin: [{ mass: SUN_MASS, orbit: 200 * ASTRONOMICAL_UNIT }] },
  zones: [{ planets: [planetAt(4, 0), planetAt(20, 0.3)] }],
};

test("a planet goes for good when a pair that widens takes in its nearest point, or a star that sheds loses its farthest: companions.md", () => {
  const given = [
    { label: "a pair", layout: WIDENING_PAIR, held: 0.9, passed: [1.02, 1.1, 2] },
    { label: "a star", layout: SHEDDING_STAR, held: 1.3, passed: [1.5, 3] },
  ];
  for (const { label, layout, held, passed } of given) {
    const stretchesAt = (age: number) =>
      surveySystem(1, { star: null, layout, age: age * GIGAYEAR })
        .bodies.filter(({ parent, physics }, _, bodies) => {
          const host = parent === null ? null : bodies[parent];
          return host !== null && starborn(host.physics) && !starborn(physics);
        })
        .map(({ physics }) => physics.stretch > 0.1);
    assert.deepEqual(stretchesAt(held).sort(), [false, true], `${label} at ${held}: both stand`);
    for (const age of passed) {
      assert.deepEqual(stretchesAt(age), [false], `${label} at ${age}: the round one alone`);
    }
  }
});

test("where a cycle carries a planet across its neighbor the one that has gathered less goes for good, whichever of the two cycles, at every detail and age: planes.md", () => {
  const given = [
    {
      label: "the heavy one outside cycles",
      planets: [
        [3, 0.02],
        [10, 2],
      ],
      stays: 10,
    },
    {
      label: "both cycle, the heavy one outside",
      planets: [
        [10, 0.02],
        [20, 2],
      ],
      stays: 20,
    },
    {
      label: "the light one outside cycles",
      planets: [
        [3, 2],
        [10, 0.02],
      ],
      stays: 3,
    },
  ] as { label: string; planets: [number, number][]; stays: number }[];
  for (const { label, planets, stays } of given) {
    const layout = carriedAcross(planets);
    for (const detail of [1, 4]) {
      for (const age of [0.1, 1]) {
        const left = surveySystem(1, { star: null, layout, age: age * GIGAYEAR, detail })
          .bodies.filter(({ parent, physics }) => parent === 0 && !starborn(physics))
          .map(({ physics }) => Math.round(physics.orbit / ASTRONOMICAL_UNIT));
        assert.deepEqual(left, [stays], `${label}, detail ${detail}, at ${age}`);
      }
    }
  }
});

const FAR_MOONED: GivenSystem = {
  ...carriedAcross([]),
  zones: [
    {
      planets: [
        {
          ...planetAt(7, 0),
          mass: 2 * EARTH_MASS,
          made: { gas: 0 },
          moons: [{ mass: 1e-3 * EARTH_MASS, orbit: 0.021 * ASTRONOMICAL_UNIT }],
        },
      ],
    },
  ],
};

test("a system lists each body its cycles took, with the one whose orbit it came to cross and the hour halving finds, the same at every detail and age to the width of its last half: planes.md", () => {
  const given = [
    {
      label: "a planet carried across its neighbor",
      layout: carriedAcross([
        [3, 0.02],
        [10, 2],
      ]),
      spanned: [0.01, 0.1],
      beside: 1,
    },
    { label: "a moon left outside", layout: FAR_MOONED, spanned: [0.08, 0.12], beside: 0 },
  ];
  for (const { label, layout, spanned, beside } of given) {
    const laidAt = (age: number, detail = 1) =>
      surveySystem(1, { star: null, layout, age: age * GIGAYEAR, detail });
    let [before, after] = spanned;
    const { bodies } = laidAt(before);
    const listed = lossesOf(laidAt(1));
    assert.equal(listed.length, 1, label);
    const [{ name, of, at, beside: other }] = listed;
    const lost = bodies.find((body) => body.name === name);
    assert.equal(bodies.find(({ id }) => id === lost?.parent)?.name, of, label);
    const crossed = bodies.filter((body) => body.name === other);
    assert.equal(crossed.length, beside, label);
    assert.ok(
      crossed.every(({ parent }) => parent === lost?.parent),
      `${label}: ${other}`,
    );
    for (const detail of [1, 4]) {
      for (const age of [0.15, 0.5, 4.5]) {
        const told = lossesOf(laidAt(age, detail));
        const read = `${label}, detail ${detail}, at ${age}: ${told[0]?.at} for ${at}`;
        assert.ok(Math.abs(told[0]?.at / at - 1) < 2 ** -HOLD_HALVINGS, read);
        assert.deepEqual(told, [{ ...listed[0], at: told[0].at }], read);
      }
    }
    while (after - before > 1e-6) {
      const middle = (before + after) / 2;
      const laid = laidAt(middle);
      const stands = laid.bodies.some((body) => body.name === name);
      assert.equal(lossesOf(laid).length, stands ? 0 : 1, `${label} at ${middle}`);
      [before, after] = stands ? [middle, after] : [before, middle];
    }
    const hour = at / GIGAYEAR;
    assert.ok(hour > before && hour <= after, `${label}: ${hour}, not ${before} to ${after}`);
  }
});

const skewedUnder = (apart: number, heavier: number, age: number) => {
  const giant = { ...planetAt(1, 0), mass: JUPITER_MASS, moons: [] };
  const layout: GivenSystem = {
    star: {
      mass: SUN_MASS,
      kin: [{ mass: 0.5 * SUN_MASS, orbit: apart * ASTRONOMICAL_UNIT, slant: 0.5 }],
    },
    zones: [{ planets: [giant, { ...giant, orbit: 4 * giant.orbit, mass: heavier * giant.mass }] }],
  };
  const [star] = surveySystem(1, { star: null, layout, age: age * GIGAYEAR }).bodies;
  const { skewed } = star;
  assert.ok(skewed?.by === "companion" && skewed.period !== null);
  return { lean: skewed.lean, turns: (age * GIGAYEAR) / skewed.period };
};

test("the lean of a star whose planets a companion has turned over a thousand times is drawn, and no weight or age moves it; with fewer turns it goes round with time: planes.md", () => {
  const [often, heavier, older] = [
    skewedUnder(40, 1, 4),
    skewedUnder(40, 1.0001, 4),
    skewedUnder(40, 1, 4.5),
  ];
  assert.ok(often.turns > SPIN_KNOWN && older.turns > often.turns, `${often.turns}`);
  assert.deepEqual([heavier.lean, older.lean], [often.lean, often.lean]);
  const [seldom, near, later] = [
    skewedUnder(400, 1, 4),
    skewedUnder(400, 1.0001, 4),
    skewedUnder(400, 1, 4.05),
  ];
  assert.ok(seldom.turns > 5 && seldom.turns < SPIN_KNOWN, `${seldom.turns}`);
  assert.ok(Math.abs(near.lean - seldom.lean) < 0.01, `${near.lean} ${seldom.lean}`);
  assert.ok(Math.abs(later.lean - seldom.lean) > 0.01, `${later.lean} ${seldom.lean}`);
});
