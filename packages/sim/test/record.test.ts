import assert from "node:assert/strict";
import { test } from "node:test";
import { sketchSystem } from "../src/index.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  GIGAYEAR,
  lifeOf,
  lightAt,
  SUN_GLOW,
  SUN_MASS,
  starborn,
  starDawn,
  starSpan,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import {
  changedAt,
  distanceAt,
  legAt,
  lentAt,
  type Path,
  recordOf,
  skyAt,
  starlightAt,
  widening,
} from "../src/record.ts";

const shining = (mass: number) => (time: number) => {
  const life = lifeOf(mass, time);
  return {
    glow: life.glow,
    mass: life.mass,
    heat: 5772,
    hue: 5772,
    hard: 0,
    ultraviolet: darkness,
  };
};
const darkness = () => ({ hard: 0, far: 0, c: 0, b: 0, a: 0, flares: [] });

const path = (more: Partial<Path> = {}): Path => ({
  distance: () => ASTRONOMICAL_UNIT,
  stretch: () => 0.2,
  year: () => YEAR,
  month: null,
  lean: () => 0.4,
  facing: () => false,
  beacons: [],
  ...more,
});

test("a record gives the light of every lamp at a time", () => {
  const shine = shining(SUN_MASS);
  const far = (time: number) => ASTRONOMICAL_UNIT * (time < GIGAYEAR ? 100 : 50);
  const beacons = [
    { glow: () => SUN_GLOW, far },
    { glow: () => 1e-9 * SUN_GLOW, far: () => 1e-3 * ASTRONOMICAL_UNIT },
  ];
  const record = recordOf(shine, [], path({ beacons }));
  const dim = lightAt(1e-9 * SUN_GLOW, 1e-3 * ASTRONOMICAL_UNIT);
  const bright = lightAt(SUN_GLOW, 100 * ASTRONOMICAL_UNIT);
  assert.equal(lentAt(record, 0.5 * GIGAYEAR), bright + dim);
  assert.ok(Math.abs(lentAt(record, 2 * GIGAYEAR) / (4 * bright + dim) - 1) < 1e-12);
  for (const time of [1e7 * YEAR, GIGAYEAR, 4.6 * GIGAYEAR]) {
    const own = lightAt(shine(time).glow, ASTRONOMICAL_UNIT);
    assert.equal(starlightAt(record, time), own + lentAt(record, time));
  }
});

test("a body stands wider as what it circles sheds mass", () => {
  const shine = (time: number) => ({ ...shining(SUN_MASS)(0), mass: time < GIGAYEAR ? 2 : 1 });
  const distance = widening(3, shine, 0);
  assert.equal(distance(0), 3);
  assert.equal(distance(2 * GIGAYEAR), 6);
});

test("an event opens a leg of a record and what it leaves alone goes on", () => {
  const laid = recordOf(shining(SUN_MASS), [], path({ distance: (time) => time }));
  const held = changedAt(laid, GIGAYEAR, "held", { facing: () => true, stretch: () => 0.02 });
  const before = GIGAYEAR * (1 - 1e-12);
  assert.equal(legAt(held, before).what, "laid");
  assert.equal(legAt(held, GIGAYEAR).what, "held");
  assert.equal(distanceAt(held, 2 * GIGAYEAR), 2 * GIGAYEAR);
  const free = skyAt(held, before, DAY, YEAR);
  assert.deepEqual(free, { lean: 0.4, stretch: 0.2, year: YEAR, day: DAY, facing: false });
  const facing = skyAt(held, GIGAYEAR, DAY, YEAR);
  assert.deepEqual(facing, { lean: 0, stretch: 0.02, year: YEAR, day: YEAR, facing: true });
  const again = changedAt(held, 0, "held", { facing: () => true });
  assert.equal(again.legs.length, 1);
  assert.equal(skyAt(again, before, DAY, YEAR).facing, true);
});

test("a body with no spin of its own turns with its month, or else with its orbit", () => {
  const moon = recordOf(shining(SUN_MASS), [], path({ month: () => 9 * DAY }));
  assert.equal(skyAt(moon, 0, null, 5 * DAY).day, 9 * DAY);
  assert.equal(skyAt(moon, 0, DAY, 5 * DAY).day, DAY);
  assert.equal(skyAt(recordOf(shining(SUN_MASS), [], path()), 0, null, 5 * DAY).day, 5 * DAY);
});

test("a record gives the light each step of the past of a made planet kept", () => {
  let steps = 0;
  for (let seed = 1; seed <= 24; seed++) {
    const { bodies } = sketchSystem(seed, { settled: false, star: null });
    const [star] = bodies;
    const { mass, age } = star.physics;
    const single = bodies.filter(({ physics }) => starborn(physics)).length === 1;
    if (!single || mass < 0.1 * SUN_MASS || age > starSpan(mass) || age < starDawn(mass)) {
      continue;
    }
    const shine = shining(mass);
    for (const { parent, physics, drawn } of bodies) {
      if (parent !== 0 || drawn !== null) {
        continue;
      }
      const { orbit, stretch } = physics;
      const distance = widening(orbit * (1 - stretch ** 2) ** 0.25, shine, age);
      const year = yearOf(orbit, mass);
      const record = recordOf(shine, [], path({ distance, year: () => year }));
      for (const { since, light = Number.NaN } of physics.vent?.past ?? []) {
        const then = starlightAt(record, since);
        assert.ok(Math.abs(then / light - 1) < 5e-4, `seed ${seed}: ${then} ${light}`);
        steps += 1;
      }
    }
  }
  assert.ok(steps > 200, `${steps}`);
});
