import assert from "node:assert/strict";
import { test } from "node:test";
import type { GivenPlanet, GivenSystem } from "../src/given.ts";
import type { Mark } from "../src/history.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GIGAYEAR,
  litReach,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { type Chronicle, legAt } from "../src/record.ts";
import { describedOf, recordFor, tracedSystem } from "../src/system.ts";

const MEGAYEAR = 1e6 * YEAR;
const AFTER = 1 + 1e-9;

const seat = (orbit: number, stretch: number) => ({
  orbit: orbit * ASTRONOMICAL_UNIT,
  stretch,
  tilt: 0,
});

const orbitIn = (record: Chronicle, time: number) => {
  const { distance, stretch } = legAt(record, time);
  return distance(time) / litReach(1, stretch(time));
};

const girthOf = ({ orbit, stretch }: { orbit: number; stretch: number }) =>
  orbit * (1 - stretch * stretch);

const girthIn = (record: Chronicle, time: number) =>
  girthOf({ orbit: orbitIn(record, time), stretch: legAt(record, time).stretch(time) });

const movedOn = (first: number, marks: (Pick<Mark, "time" | "from" | "to"> & Partial<Mark>)[]) => ({
  origin: 0,
  since: 3 * MEGAYEAR,
  orbit: first * ASTRONOMICAL_UNIT,
  solids: EARTH_MASS,
  gas: 0,
  growth: [],
  joinings: [],
  marks: marks.map((mark) => ({ solids: EARTH_MASS, gas: 0, ...mark })),
});

const readOf = (star: number, planet: GivenPlanet, age: number) => {
  const layout: GivenSystem = { star: { mass: star }, zones: [{ planets: [planet] }] };
  const system = tracedSystem(1, { star: null, age, layout });
  const { name } = system.bodies[1];
  const record = recordFor(system, name);
  assert.ok(record !== null);
  return { system, record, physics: system.bodies[1].physics };
};

const nearly = (one: number, other: number, share: number, label = "") =>
  assert.ok(Math.abs(one / other - 1) <= share, `${label}: ${one} against ${other}`);

test("a planet stands on the orbit each encounter leaves it on from its time on, whatever age it is read at", () => {
  const planet = {
    ...{ mass: EARTH_MASS, made: { gas: 0, water: 5e-4 }, moons: [] },
    ...{ done: 30 * MEGAYEAR, orbit: 1.05 * ASTRONOMICAL_UNIT, stretch: 0.05 },
    levels: [
      { time: 3 * MEGAYEAR, mass: 0.6, gas: 1 },
      { time: 30 * MEGAYEAR, mass: 1, gas: 1 },
    ],
    history: movedOn(0.7, [
      { time: 30 * MEGAYEAR, from: seat(0.7, 0), to: seat(0.9, 0.1) },
      { time: 800 * MEGAYEAR, from: seat(0.9, 0.1), to: seat(1.05, 0.05) },
    ]),
  };
  const late = readOf(SUN_MASS, planet, 2 * GIGAYEAR);
  for (const [age, orbit, stretch] of [
    [20, 0.7, 0],
    [100, 0.9, 0.1],
    [1200, 1.05, 0.05],
  ]) {
    const { physics, record } = readOf(SUN_MASS, planet, age * MEGAYEAR);
    nearly(physics.orbit, orbit * ASTRONOMICAL_UNIT, 1e-5, `orbit at ${age} Myr`);
    nearly(1 + physics.stretch, 1 + stretch, 1e-5, `stretch at ${age} Myr`);
    for (const time of [10, 29.99, 30.01, 799.9, 800.1].filter((one) => one < age)) {
      const [own, told] = [record, late.record].map((one) => orbitIn(one, time * MEGAYEAR));
      assert.equal(own, told, `read at ${age} Myr, at ${time} Myr`);
    }
  }
  const { before = [], vent } = late.physics;
  const sinces = [...before.flatMap(({ past }) => past), ...(vent?.past ?? [])].map(
    ({ since }) => since,
  );
  assert.ok(sinces.some((since) => since > 800 * MEGAYEAR && since < 801 * MEGAYEAR));
});

test("a planet its star holds stays held through an encounter, turning by the orbit it is left on, and a merger lets it go until the tide has braked it again", () => {
  const star = 0.2 * SUN_MASS;
  const at = GIGAYEAR;
  const history = movedOn(0.1, [{ time: at, from: seat(0.1, 0), to: seat(0.12, 0) }]);
  const planet = {
    ...{ mass: EARTH_MASS, made: { gas: 0, water: 0 }, moons: [], history },
    ...{ orbit: 0.12 * ASTRONOMICAL_UNIT, stretch: 0 },
  };
  const legsOf = (own: GivenPlanet) =>
    readOf(star, own, 3 * GIGAYEAR).record.legs.filter(({ what }) => what !== "laid");
  const passed = legsOf({ ...planet, done: 3 * MEGAYEAR });
  assert.deepEqual(
    passed.map(({ what }) => what),
    ["held"],
  );
  const [{ year, lock, from }] = passed;
  assert.ok(from < at && lock?.(at) === 1 && lock(at * AFTER) === 1);
  nearly(year(at * AFTER) / year(at), 1.2 ** 1.5, 1e-3, "years");
  const struck = legsOf({
    ...planet,
    done: at,
    levels: [
      { time: 3 * MEGAYEAR, mass: 0.5, gas: 1 },
      { time: at, mass: 1, gas: 1 },
    ],
  });
  assert.deepEqual(
    struck.map(({ what }) => what),
    ["held", "freed", "held"],
  );
  assert.ok(struck[0].from < at && struck[1].from === at && struck[2].from > at);
  assert.equal(struck[1].lock, null);
});

test("a moon out of the hold its planet keeps on the orbit an encounter leaves it on goes free at that encounter", () => {
  const at = 500 * MEGAYEAR;
  const hill = Math.cbrt(EARTH_MASS / (3 * SUN_MASS)) * ASTRONOMICAL_UNIT;
  const planet = {
    ...{ mass: EARTH_MASS, made: { gas: 0, water: 0 }, done: 3 * MEGAYEAR },
    ...{ orbit: ASTRONOMICAL_UNIT, stretch: 0.6 },
    moons: [{ mass: 1e-4 * EARTH_MASS, orbit: 0.3 * hill }],
    history: movedOn(1, [{ time: at, from: seat(1, 0), to: seat(1, 0.6) }]),
  };
  const [early, late] = [0.4 * GIGAYEAR, GIGAYEAR].map(
    (age) => readOf(SUN_MASS, planet, age).system.bodies,
  );
  assert.equal(early[2].parent, 1);
  assert.equal(early[2].freed, null);
  assert.equal(late[2].parent, 0);
  assert.equal(late[2].freed?.from, late[1].name);
  nearly(late[2].freed?.since ?? 0, GIGAYEAR - at, 1e-3, "free since");
});

test("the trail of a made planet starts where the gas left it and has after its last encounter the girth the module gave it", () => {
  let [moved, read] = [0, 0];
  for (let seed = 1; seed <= 20; seed++) {
    const system = tracedSystem(seed, { star: null });
    const planets = (describedOf(system)?.zones ?? []).flatMap((zone) => zone.planets);
    for (const { physics, name } of system.bodies) {
      const apart = ({ orbit }: { orbit: number }) => Math.abs(Math.log(orbit / physics.orbit));
      const [planet] = planets
        .filter(({ mass }) => Math.abs(mass / (physics.mass + physics.lost) - 1) < 1e-4)
        .sort((one, other) => apart(one) - apart(other));
      const record = recordFor(system, name);
      const history = planet?.history;
      if (history === undefined || planet === undefined || record === null) {
        continue;
      }
      if (record.legs.some(({ what }) => what === "swings")) {
        continue;
      }
      const label = `seed ${seed}, ${name}`;
      const last = history.marks.at(-1);
      nearly(orbitIn(record, history.since), history.orbit, 1e-3, label);
      if (last !== undefined && last.time < physics.age) {
        nearly(girthIn(record, last.time * AFTER), girthOf(last.to), 5e-3, label);
        moved += 1;
      }
      read += 1;
    }
  }
  assert.ok(read > 30 && moved > 20, `${read} read, ${moved} moved`);
});
