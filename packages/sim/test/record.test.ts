import assert from "node:assert/strict";
import { test } from "node:test";
import { sketchSystem } from "../src/index.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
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
import { recordFor } from "../src/system.ts";
import type { Body } from "../src/types.ts";
import { walkOf } from "../src/water.ts";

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
  facing: false,
  kept: false,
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
  const held = changedAt(laid, GIGAYEAR, "held", { facing: true, stretch: () => 0.02 });
  const before = GIGAYEAR * (1 - 1e-12);
  assert.equal(legAt(held, before).what, "laid");
  assert.equal(legAt(held, GIGAYEAR).what, "held");
  assert.equal(distanceAt(held, 2 * GIGAYEAR), 2 * GIGAYEAR);
  const free = skyAt(held, before, DAY, YEAR);
  assert.deepEqual(free, { lean: 0.4, stretch: 0.2, year: YEAR, day: DAY, facing: false });
  const facing = skyAt(held, GIGAYEAR, DAY, YEAR);
  assert.deepEqual(facing, { lean: 0, stretch: 0.02, year: YEAR, day: YEAR, facing: true });
  const again = changedAt(held, 0, "held", { facing: true });
  assert.deepEqual(
    again.legs.map(({ what }) => what),
    ["held", "held"],
  );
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

const close = (one: number, other: number, share: number) =>
  Math.abs(one - other) <= share * Math.max(Math.abs(one), Math.abs(other));

test("an event stands between two steps of the past and is spread over neither", () => {
  const at = 1.1 * GIGAYEAR;
  const laid = recordOf(shining(SUN_MASS), [], path());
  const freed = changedAt(laid, at, "freed", { distance: () => 3 * ASTRONOMICAL_UNIT });
  const body = {
    whole: EARTH_MASS,
    mass: EARTH_MASS,
    radius: EARTH_RADIUS,
    ice: 1e-3,
    room: 0,
    age: 4 * GIGAYEAR,
  };
  const walk = walkOf(body, { done: YEAR, airborne: false, dawn: 0 }, freed, () => true);
  walk.to(body.age);
  const before = walk.nodes.filter(({ time }) => time < at);
  const after = walk.nodes.filter(({ time }) => time >= at);
  assert.ok(before.every(({ distance }) => distance === ASTRONOMICAL_UNIT));
  assert.ok(after.every(({ distance }) => distance === 3 * ASTRONOMICAL_UNIT));
  assert.equal(after[0].time, at);
  const [last] = before.slice(-1);
  assert.ok(last.time > 0.998 * at, `${last.time / at}`);
  const still = walkOf(body, { done: YEAR, airborne: false, dawn: 0 }, laid, () => true);
  still.to(body.age);
  assert.equal(walk.nodes.length, still.nodes.length + 2);
});

const planets = (bodies: Body[]) =>
  bodies.filter(
    ({ parent, physics }) =>
      parent !== null && starborn(bodies[parent].physics) && !starborn(physics),
  );

test("the record of a body at its age is the body as it is made", () => {
  let worlds = 0;
  let moons = 0;
  let held = 0;
  for (let seed = 1; seed <= 24; seed++) {
    for (const settled of [true, false]) {
      const system = sketchSystem(seed, { settled, star: null });
      const { bodies } = system;
      const worldsHere = new Set(planets(bodies));
      for (const body of bodies) {
        const { physics, parent, shared, gathered, freed, slanted } = body;
        const record = recordFor(system, body.name);
        if (record === null || parent === null || shared !== null || freed !== null) {
          continue;
        }
        const label = `seed ${seed} ${settled}, ${body.name}`;
        const leg = legAt(record, physics.age);
        const { stretch } = leg;
        if (!worldsHere.has(body)) {
          const led = bodies.some((other) => other.shared?.with === body.id);
          if (gathered === null && !led) {
            assert.equal(leg.kept, physics.day === physics.year, label);
            moons += 1;
          }
          continue;
        }
        assert.equal(leg.facing, physics.day === physics.year, label);
        held += leg.facing ? 1 : 0;
        if (slanted?.by !== "cycles") {
          const mean = starlightAt(record, physics.age);
          assert.ok(close(mean, physics.light, 1e-3), `${label}: ${mean} ${physics.light}`);
          assert.ok(Math.abs(stretch(physics.age) - physics.stretch) < 1e-4, label);
        }
        worlds += 1;
      }
    }
  }
  assert.ok(worlds > 250 && moons > 180 && held > 60, `${worlds} ${moons} ${held}`);
});

test("a planet turns freely until the time that holds it to its star", () => {
  let events = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const system = sketchSystem(seed, { settled: false, star: null });
    for (const body of planets(system.bodies)) {
      const record = recordFor(system, body.name);
      const past = body.physics.vent?.past ?? [];
      const held = record?.legs.find(({ what }) => what === "held")?.from ?? 0;
      if (record === null || past.length === 0 || held < 1e7 * YEAR || held > body.physics.age) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      for (const { since, facing } of past) {
        assert.equal(facing, since > held * (1 - 1e-4), `${label} ${since} ${held}`);
      }
      assert.ok(
        past.some(({ since }) => close(since, held, 1e-4)),
        label,
      );
      const eve = past.findLast(({ facing }) => !facing)?.since ?? 0;
      assert.ok(eve === 0 || eve > 0.998 * held, `${label} ${eve} ${held}`);
      events += 1;
    }
  }
  assert.ok(events > 5, `${events} planets held later than they formed`);
});

test("a companion lights what it lights as it swells, sheds its envelope and draws off", () => {
  const system = sketchSystem(596, { settled: false, star: null });
  const nosham = system.bodies.find(({ name }) => name === "Nosham");
  const record = recordFor(system, "Nosham");
  assert.ok(nosham !== undefined && record !== null);
  const shed = system.bodies
    .flatMap(({ passages }) => passages)
    .filter(({ kind }) => kind === "shed")
    .map(({ from }) => from)
    .sort((left, right) => left - right);
  const [at] = shed;
  const young = lentAt(record, GIGAYEAR);
  const bright = lentAt(record, at * (1 - 1e-3));
  const spent = lentAt(record, at * 1.001);
  assert.ok(bright > 500 * young && spent < 0.05 * bright, `${young} ${bright} ${spent}`);
  assert.ok(record.marks.includes(at));
  const [giant] = system.bodies.filter(
    ({ parent, physics }) => parent !== null && starborn(physics),
  );
  const reach = legAt(record, at).beacons[0].far;
  const wide = reach(nosham.physics.age);
  assert.ok(reach(GIGAYEAR) < 0.95 * wide, `${reach(GIGAYEAR) / wide}`);
  const now = giant.physics.orbit * (1 - giant.physics.stretch ** 2) ** 0.25;
  assert.ok(close(wide, now, 1e-3), `${wide / now}`);
});

test("a moon torn from its planet keeps its past there and is lit by its star alone after", () => {
  const system = sketchSystem(21, { settled: false, star: null });
  const moon = system.bodies.find(({ freed }) => freed !== null);
  assert.ok(moon !== undefined);
  const record = recordFor(system, moon.name);
  const freed = record?.legs.find(({ what }) => what === "freed");
  assert.ok(record !== null && freed !== undefined);
  const since = moon.physics.age - (moon.freed?.since ?? 0);
  assert.ok(close(freed.from, since, 1e-3), `${freed.from} ${since}`);
  const before = legAt(record, freed.from * 0.99);
  assert.equal(before.beacons.length, freed.beacons.length + 1);
  assert.ok((before.month?.(freed.from * 0.99) ?? 0) < 0.1 * freed.year(freed.from));
  assert.ok(close(starlightAt(record, moon.physics.age), moon.physics.light, 1e-3));
});

const READS: [seed: number, ages: [number, number]][] = [
  [72, [2, 4.5]],
  [446, [6.5, 10]],
  [10, [3, 12.5]],
  [233, [3, 12]],
  [587, [4, 11]],
];

test("a record gives the same at a time whatever age its system is read at", () => {
  let read = 0;
  for (const [seed, ages] of READS) {
    const [young, old] = ages.map((age) =>
      sketchSystem(seed, { settled: false, star: null, age: age * GIGAYEAR }),
    );
    for (const body of young.bodies) {
      const one = recordFor(young, body.name);
      const other = recordFor(old, body.name);
      if (one === null || other === null || body.gathered !== null) {
        continue;
      }
      for (let time = 1e6 * YEAR; time < body.physics.age; time *= 2) {
        const label = `${seed}, ${body.name} at ${time / GIGAYEAR}`;
        assert.equal(starlightAt(one, time), starlightAt(other, time), label);
        assert.deepEqual(skyAt(one, time, DAY, YEAR), skyAt(other, time, DAY, YEAR), label);
        read += 1;
      }
    }
  }
  assert.ok(read > 400, `${read}`);
});
