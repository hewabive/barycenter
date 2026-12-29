import assert from "node:assert/strict";
import { test } from "node:test";
import type { Gathering } from "../src/gathering.ts";
import { climbOf } from "../src/growth.ts";
import { heldBy } from "../src/history.ts";
import { sketchSystem, surveySystem } from "../src/index.ts";
import { kindled } from "../src/kindling.ts";
import { lifeIn, stagesIn } from "../src/metals.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  lightAt,
  SUN_GLOW,
  SUN_MASS,
  starborn,
  starDawn,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { createRandom } from "../src/random.ts";
import {
  afterward,
  changedAt,
  distanceAt,
  gainOf,
  leaned,
  legAt,
  lentAt,
  type Path,
  recordOf,
  skyAt,
  spunAs,
  starlightAt,
  widening,
} from "../src/record.ts";
import { formed } from "../src/shaped.ts";
import { fluidLock } from "../src/spin.ts";
import { sweptOf, swung } from "../src/swings.ts";
import {
  describedOf,
  lossesOf,
  orbitThen,
  recordFor,
  ridersOf,
  spinFor,
  stepsOf,
  tracedSystem,
  zonesOf,
} from "../src/system.ts";
import { trim } from "../src/trims.ts";
import { GASES } from "../src/types.ts";
import { frozenAt, walkOf } from "../src/water.ts";
import { planetsOf, sketched, trimmedOf } from "./systems.ts";
import {
  besideStar,
  CYCLED,
  CYCLED_MOONS,
  FROZEN_LATE,
  HELD_STIFF,
  ICE_GIANT_MOONS,
  LEANING_GIANT,
  LIT_BY_SHEDDING,
  laidAs,
  MOON_CARRIED_OFF,
  type Mooned,
  moonedBy,
  planetOf,
  planOf,
  ROUND_TWINS,
  ROUNDED_MOONS,
  releaseOf,
  SHEDDING_BESIDE,
  SLOWED,
  SMALL_MOONS,
  tornMoons,
  WARM_MOONS,
  type World,
} from "./worlds.ts";

const AGE = 4.5 * GIGAYEAR;
const BEFORE_A_CYCLE = 0.02 * GIGAYEAR;
const SWING_READ = 0.02;
const ROUNDEST = 1e-3;
const DIOXIDE = GASES.indexOf("carbon dioxide");

const shining =
  (mass: number, metals = 0) =>
  (time: number) => {
    const life = lifeIn(mass, metals, time);
    return {
      glow: life.glow,
      mass: life.mass,
      heat: 5772,
      hue: 5772,
      hard: 0,
      ionizing: 0,
      wind: 0,
      ultraviolet: darkness,
    };
  };
const darkness = () => ({ hard: 0, far: 0, c: 0, b: 0, a: 0, flares: [] });

const path = (more: Partial<Path> = {}): Path => ({
  distance: () => ASTRONOMICAL_UNIT,
  stretch: () => 0.2,
  year: () => YEAR,
  month: null,
  spin: () => DAY,
  lean: () => 0.4,
  lock: null,
  kept: false,
  beacons: [],
  swing: null,
  ...more,
});

test("a record gives the light of every lamp at a time", () => {
  const shine = shining(SUN_MASS);
  const far = (time: number) => ASTRONOMICAL_UNIT * (time < GIGAYEAR ? 100 : 50);
  const beacons = [
    { glow: () => SUN_GLOW, far, slant: 0 },
    { glow: () => 1e-9 * SUN_GLOW, far: () => 1e-3 * ASTRONOMICAL_UNIT, slant: null },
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

test("each step of the past keeps the light of all the stars at the body, not of its own alone", () => {
  const orbit = 1.5;
  const lent = 700;
  const { vent } = probeOf({
    suns: 1,
    age: 4 * GIGAYEAR,
    orbit,
    lent,
    earths: 0.5,
    water: 1e-3,
    living: () => null,
  });
  const steps = (vent?.past ?? []).filter(({ since }) => since > 0.1 * GIGAYEAR);
  assert.ok(steps.length > 10, `${steps.length} steps`);
  for (const { since, light } of steps) {
    const own = lightAt(lifeIn(SUN_MASS, 0, since).glow, orbit * ASTRONOMICAL_UNIT);
    const told = `${light} W/m² at ${since / GIGAYEAR} billion years, ${own} of its own star`;
    assert.ok(light !== undefined && Math.abs(light / (own + lent) - 1) < 1e-3, told);
  }
});

test("a lean to an orbit that leans itself keeps the second harmonic of its light", () => {
  const second = (lean: number) => 1.5 * Math.cos(lean) ** 2 - 0.5;
  for (const lean of [0, 0.3, 0.95, 1.2, Math.PI / 2]) {
    assert.ok(Math.abs(leaned(lean) - lean) < 1e-7, `${leaned(lean)} of ${lean}`);
    assert.ok(Math.abs(leaned(Math.PI - lean) - lean) < 1e-7);
    assert.equal(leaned(lean, 0), leaned(lean));
    for (const slant of [0.2, 1, Math.PI / 2, 2.5]) {
      const both = second(leaned(lean, slant));
      assert.ok(Math.abs(both - second(lean) * second(slant)) < 1e-12, `${lean} ${slant}`);
    }
  }
});

test("a record gives the sky every lamp by its share and by its lean to the path of the lamp", () => {
  const far = () => 100 * ASTRONOMICAL_UNIT;
  const near = () => 1e-3 * ASTRONOMICAL_UNIT;
  const beacons = [
    { glow: () => SUN_GLOW, far, slant: 0.3 },
    { glow: () => 4e-10 * SUN_GLOW, far: near, slant: null },
  ];
  const free = recordOf(shining(SUN_MASS), [], path({ beacons }));
  const shares = [1e-4, 4e-4].map((light) => light / 5e-4);
  const seenBy = (record: typeof free) => skyAt(record, GIGAYEAR, YEAR).lanterns ?? [];
  const close = (found: { share: number; lean: number }[], leans: number[]) => {
    assert.equal(found.length, leans.length);
    found.forEach(({ share, lean }, at) => {
      assert.ok(Math.abs(share - shares[at]) < 1e-12, `${share}`);
      assert.equal(lean, leans[at]);
    });
  };
  close(seenBy(free), [leaned(0.4, 0.3), 0]);
  const held = changedAt(free, 0, "held", { lock: () => 1 });
  close(seenBy(held), [leaned(Math.PI / 2, 0.3), 0]);
  const turning = changedAt(free, 0, "held", { lock: () => 1.5 });
  close(seenBy(turning), [leaned(0, 0.3), 0]);
  assert.equal(skyAt(recordOf(shining(SUN_MASS), [], path()), 0, YEAR).lanterns, undefined);
});

const lanternsIn = (system: ReturnType<typeof sketchSystem>, name: string) => {
  const body = system.bodies.find((each) => each.name === name);
  const record = recordFor(system, name);
  assert.ok(body !== undefined && record !== null);
  const { lanterns, lean, facing } = skyAt(record, body.physics.age, YEAR);
  const lent = lentAt(record, body.physics.age);
  return { lanterns: lanterns ?? [], lean, facing, lent, light: body.physics.light };
};

const LIT_BY_PLANET: Mooned[] = [
  { suns: 2.5, years: 12, units: 20, earths: 300, gas: 0.9, lean: 0.4, moon: [0.01, 0.003] },
  { suns: 2.5, years: 12, units: 20, earths: 300, gas: 0.9, lean: 1, moon: [0.01, 0.003] },
  { suns: 2.5, years: 12, units: 20, earths: 95, gas: 0.8, lean: 0.4, moon: [0.01, 0.002] },
  { suns: 2.5, years: 12, units: 30, earths: 1000, gas: 0.95, lean: 0.4, moon: [0.1, 0.006] },
];

test("a made moon has its planet over its equator", async (t) => {
  for (const told of LIT_BY_PLANET) {
    const label = `a moon of ${told.moon[0]} Earths at ${told.moon[1]} AU from ${told.earths} Earths leaning by ${told.lean}`;
    await t.test(label, () => {
      const system = laidAs(moonedBy(label, told));
      const name = system.bodies.find(({ parent }) => parent !== null && parent > 0)?.name;
      assert.ok(name !== undefined, `${label} is gone`);
      const moon = lanternsIn(system, name);
      const last = moon.lanterns.at(-1);
      assert.ok(moon.lent > 0.5 * moon.light && moon.lean > 0.2);
      assert.ok(last !== undefined && last.share > 0.99 && last.lean === 0);
    });
  }
});

const legendreOf = (angle: number) => 1.5 * Math.cos(angle) ** 2 - 0.5;

interface Lent {
  suns: [first: number, second: number];
  apart: number;
  oval: number;
  slant: number;
  bySecond: boolean;
  units: number;
  earths: number;
  lean: number;
  tied?: boolean;
}

const LENT: Lent[] = [
  {
    suns: [1.23, 0.48],
    apart: 9.3,
    oval: 0.55,
    slant: 0.5,
    bySecond: true,
    units: 0.48,
    earths: 0.041,
    lean: 0.99,
  },
  {
    suns: [1.23, 0.48],
    apart: 9.3,
    oval: 0.55,
    slant: 0,
    bySecond: true,
    units: 0.48,
    earths: 0.041,
    lean: 0.99,
  },
  {
    suns: [1.23, 0.48],
    apart: 9.3,
    oval: 0.55,
    slant: 0.5,
    bySecond: false,
    units: 0.7,
    earths: 0.5,
    lean: 0.4,
  },
  {
    suns: [1, 0.6],
    apart: 41,
    oval: 0.2,
    slant: 1.2,
    bySecond: false,
    units: 1,
    earths: 1,
    lean: 0.14,
  },
  {
    suns: [1, 0.2],
    apart: 20,
    oval: 0.2,
    slant: 0.3,
    bySecond: true,
    units: 0.05,
    earths: 1,
    lean: 0.14,
    tied: true,
  },
];

const lentBy = ({ suns, apart, oval, slant, bySecond, units, earths, lean, tied }: Lent): World => {
  const [first, second] = suns;
  const planet = {
    orbit: units * ASTRONOMICAL_UNIT,
    mass: earths * EARTH_MASS,
    stretch: 0.02,
    made: { gas: 0, water: 0.033 },
    told: { lean },
    moons: [],
    ...(tied === undefined ? {} : { tied }),
  };
  return {
    label: `${earths} Earths, leaned by ${lean}, at ${units} AU from the ${bySecond ? "second" : "first"} of ${first} and ${second} Suns, ${apart} AU apart and leaned by ${slant}`,
    age: 2 * GIGAYEAR,
    layout: {
      star: {
        mass: first * SUN_MASS,
        kin: [{ mass: second * SUN_MASS, orbit: apart * ASTRONOMICAL_UNIT, stretch: oval, slant }],
      },
      zones: bySecond ? [{ planets: [] }, { planets: [planet] }] : [{ planets: [planet] }],
    },
  };
};

test("a planet has the companion of its star on its orbit, lit as light.md counts it and leaned as bands.md mixes leans", async (t) => {
  let facing = 0;
  for (const told of LENT) {
    const world = lentBy(told);
    await t.test(world.label, () => {
      const { label } = world;
      const system = laidAs(world);
      const [first, second] = system.bodies.filter(({ physics }) => starborn(physics));
      const [{ parent, name }, ...others] = planetsOf(system.bodies);
      assert.equal(others.length, 0, label);
      assert.equal(parent, (told.bySecond ? second : first).id, label);
      const planet = lanternsIn(system, name);
      assert.equal(planet.facing, told.tied ?? false, label);
      assert.equal(planet.lanterns.length, 1);
      const { orbit, stretch } = second.physics;
      const beside = told.bySecond ? first : second;
      const given = lightAt(beside.physics.glow, orbit * (1 - stretch ** 2) ** 0.25);
      assert.ok(close(planet.lent, given, 1e-3), `${label} is lent ${planet.lent} of ${given}`);
      const own = planet.facing ? Math.PI / 2 : planet.lean;
      const [lantern] = planet.lanterns;
      assert.ok(
        Math.abs(legendreOf(lantern.lean)) <= Math.abs(legendreOf(own)) + 1e-9,
        `${label} leans ${own}, its companion at ${lantern.lean}`,
      );
      facing += planet.facing ? 1 : 0;
    });
  }
  assert.ok(facing > 0 && facing < LENT.length, `${facing} hold a face to their star`);
});

test("a body stands wider as what it circles sheds mass", () => {
  const shine = (time: number) => ({ ...shining(SUN_MASS)(0), mass: time < GIGAYEAR ? 2 : 1 });
  const distance = widening(3, shine, 0);
  assert.equal(distance(0), 3);
  assert.equal(distance(2 * GIGAYEAR), 6);
});

test("an event opens a leg of a record and what it leaves alone goes on", () => {
  const laid = recordOf(shining(SUN_MASS), [], path({ distance: (time) => time }));
  const held = changedAt(laid, GIGAYEAR, "held", { lock: () => 1, stretch: () => 0.02 });
  const before = GIGAYEAR * (1 - 1e-12);
  const after = GIGAYEAR * (1 + 1e-12);
  assert.equal(legAt(held, before).what, "laid");
  assert.equal(legAt(held, GIGAYEAR).what, "laid");
  assert.equal(legAt(held, after).what, "held");
  assert.equal(distanceAt(held, 2 * GIGAYEAR), 2 * GIGAYEAR);
  const free = skyAt(held, GIGAYEAR, YEAR);
  assert.deepEqual(free, { lean: 0.4, stretch: 0.2, year: YEAR, day: DAY, facing: false });
  const facing = skyAt(held, after, YEAR);
  assert.deepEqual(facing, { lean: 0, stretch: 0.02, year: YEAR, day: YEAR, facing: true });
  const sped = changedAt(laid, GIGAYEAR, "held", { lock: () => 1.5 });
  const turning = skyAt(sped, after, YEAR);
  assert.deepEqual(turning, {
    lean: 0,
    stretch: 0.2,
    year: YEAR,
    day: YEAR / 1.5,
    facing: false,
  });
  const again = changedAt(held, 0, "held", { lock: () => 1 });
  assert.deepEqual(
    again.legs.map(({ what }) => what),
    ["held", "held"],
  );
  assert.equal(skyAt(again, before, YEAR).facing, true);
});

test("a planet in gas held just past one turn to its year faces its star in its record as in its body: spin-lock.md", () => {
  const laid = recordOf(shining(SUN_MASS), [], path());
  const near = fluidLock(0.0015);
  assert.ok(near > 1 && trim(near) === 1, `a lock of ${near} is one turn in its body`);
  const held = changedAt(laid, GIGAYEAR, "held", { lock: () => near, stretch: () => 0.0015 });
  const sky = skyAt(held, 2 * GIGAYEAR, YEAR);
  assert.equal(sky.facing, true);
  assert.equal(sky.day, YEAR);
  const far = fluidLock(0.05);
  const swinging = changedAt(laid, GIGAYEAR, "held", { lock: () => far, stretch: () => 0.05 });
  const turning = skyAt(swinging, 2 * GIGAYEAR, YEAR);
  assert.equal(turning.facing, false);
  assert.equal(turning.day, YEAR / trim(far));
});

test("a body with no spin of its own turns with its month, or else with its orbit", () => {
  const moon = recordOf(shining(SUN_MASS), [], path({ spin: null, month: () => 9 * DAY }));
  assert.equal(skyAt(moon, 0, 5 * DAY).day, 9 * DAY);
  const spun = spunAs(moon, (time) => (time < GIGAYEAR ? DAY : 2 * DAY), [GIGAYEAR]);
  assert.equal(skyAt(spun, 0, 5 * DAY).day, DAY);
  assert.equal(skyAt(spun, GIGAYEAR, 5 * DAY).day, 2 * DAY);
  assert.deepEqual(spun.marks, [GIGAYEAR]);
  assert.deepEqual(spunAs(spun, null, [GIGAYEAR * (1 + 1e-9)]).marks, [GIGAYEAR]);
  const kept = changedAt(spun, 3 * GIGAYEAR, "kept", { kept: true });
  assert.equal(skyAt(kept, 4 * GIGAYEAR, 5 * DAY).day, 9 * DAY);
  const alone = recordOf(shining(SUN_MASS), [], path({ spin: null }));
  assert.equal(skyAt(alone, 0, 5 * DAY).day, 5 * DAY);
});

test("a record gives the light each step of the past of a made planet kept", () => {
  let [steps, stood] = [0, 0];
  for (let seed = 1; seed <= 20; seed++) {
    const system = laidAs(besideStar(seed));
    const { bodies } = system;
    const [star] = bodies;
    const { mass, age, metals = 0 } = star.physics;
    const single = bodies.filter(({ physics }) => starborn(physics)).length === 1;
    const main = stagesIn(mass, metals)[0];
    if (!single || mass < 0.1 * SUN_MASS || age > main || age < starDawn(mass)) {
      continue;
    }
    const shine = shining(mass, metals);
    for (const { parent, physics, drawn, name } of bodies) {
      if (parent !== 0 || drawn !== null) {
        continue;
      }
      const { orbit, stretch } = physics;
      const distance = widening(orbit * (1 - stretch ** 2) ** 0.25, shine, age);
      const year = yearOf(orbit, mass);
      const still = recordOf(shine, [], path({ distance, year: () => year }));
      const record = recordFor(system, name);
      assert.ok(record !== null);
      for (const { since, light = Number.NaN } of physics.vent?.past ?? []) {
        const there = legAt(record, since).distance(since);
        const isFree = physics.lock === undefined;
        const stands = isFree && close(there, distance(since), 1e-4);
        assert.ok(stands || !isFree || since < age, `seed ${seed}, ${name} stands elsewhere now`);
        const then = starlightAt(stands ? still : record, since);
        stood += stands ? 1 : 0;
        assert.ok(Math.abs(then / light - 1) < 5e-4, `seed ${seed}: ${then} ${light}`);
        steps += 1;
      }
    }
  }
  assert.ok(steps > 200 && stood > 100, `${steps}, ${stood} of planets that stand`);
});

const close = (one: number, other: number, share: number) =>
  Math.abs(one - other) <= share * Math.max(Math.abs(one), Math.abs(other));

const body = {
  whole: EARTH_MASS,
  mass: EARTH_MASS,
  radius: EARTH_RADIUS,
  iceAt: () => 1e-3,
  widthAt: () => EARTH_RADIUS,
  room: 0,
  age: 4 * GIGAYEAR,
};

const entryOf = (time: number, solids: number): Gathering => ({
  time,
  orbit: ASTRONOMICAL_UNIT,
  stretch: 0,
  pebbles: [0],
  boulders: [solids],
  stirred: 0,
  fresh: 0,
  gas: 0,
});

test("the past of a body begins with its record, however late, and follows it up to its first level, though the record goes on: gathering.md", () => {
  const [late, whole, gorged] = [0.9, 5, 3000].map((time) => time * 1e6 * YEAR);
  for (const [since, ...growth] of [
    [whole, entryOf(late, 0.3 * EARTH_MASS), entryOf(whole, EARTH_MASS)],
    [whole, entryOf(late, 0.3 * EARTH_MASS), entryOf(2 * whole - late, 1.7 * EARTH_MASS)],
    [whole, entryOf(whole, EARTH_MASS), entryOf(gorged, 1.7 * EARTH_MASS)],
  ] as const) {
    const level = { time: since, mass: 1, gas: 0 };
    const climb = climbOf(heldBy({ since, growth: [...growth], joinings: [] }), level, 0);
    const laid = recordOf(shining(SUN_MASS), [], path());
    const grown = { done: since, levels: [level], climb, airborne: false, dawn: 0 };
    const walk = walkOf(body, grown, laid, 1);
    walk.to(body.age);
    const [{ time: first }] = growth;
    const [start] = walk.nodes;
    assert.ok(start.time > first && start.time < 1.2 * since, `${start.time / YEAR}`);
    for (const { time, mass } of walk.nodes) {
      const part = Math.min(1, 0.3 + (0.7 * (time - late)) / (whole - late));
      assert.ok(close(mass, part * EARTH_MASS, 1e-9), `${time / YEAR}: ${mass / EARTH_MASS}`);
    }
  }
});

test("an event stands between two steps of the past, is spread over neither, and the step after it ends a thousandth of its time on", () => {
  const at = 1.1 * GIGAYEAR;
  const laid = recordOf(shining(SUN_MASS), [], path());
  const freed = changedAt(laid, at, "freed", { distance: () => 3 * ASTRONOMICAL_UNIT });
  const walk = walkOf(body, { done: YEAR, airborne: false, dawn: 0 }, freed, 1);
  walk.to(body.age);
  const before = walk.nodes.filter(({ time }) => time <= at);
  const after = walk.nodes.filter(({ time }) => time > at);
  assert.ok(before.every(({ distance }) => distance === ASTRONOMICAL_UNIT));
  assert.ok(after.every(({ distance }) => distance === 3 * ASTRONOMICAL_UNIT));
  assert.equal(before.at(-1)?.time, at);
  assert.ok(Math.abs((after[0]?.time ?? 0) / at - 1.001) < 1e-12);
  const still = walkOf(body, { done: YEAR, airborne: false, dawn: 0 }, laid, 1);
  still.to(body.age);
  assert.equal(walk.nodes.length, still.nodes.length + 2);
});

test("the record of a body at its age is the body as it is made", () => {
  let worlds = 0;
  let moons = 0;
  let held = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const system = seed > 60 ? laidAs(besideStar(seed)) : sketched(seed, { star: null });
    const { bodies } = system;
    const worldsHere = new Set(planetsOf(bodies));
    for (const body of bodies) {
      const { physics, parent, shared, gathered, freed, slanted } = body;
      const record = recordFor(system, body.name);
      if (record === null || parent === null || shared !== null || freed !== null) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      const leg = legAt(record, physics.age);
      const { stretch } = leg;
      if (!worldsHere.has(body)) {
        const led = bodies.some((other) => other.shared?.with === body.id);
        if (gathered === null && !led) {
          assert.equal(leg.kept, physics.lock !== undefined, label);
          moons += 1;
        }
        continue;
      }
      const lock = leg.lock?.(physics.age);
      assert.equal(lock === undefined, physics.lock === undefined, label);
      if (lock !== undefined && physics.lock !== undefined) {
        assert.ok(close(lock, physics.lock, 1e-4), `${label}: ${lock} ${physics.lock}`);
        assert.ok(close(physics.year / physics.day, lock, 1e-4), label);
        held += 1;
      }
      if (slanted?.by === "cycles") {
        const now = leg.swing?.oval(physics.age) ?? Number.NaN;
        assert.ok(Math.abs(now - physics.stretch) < 0.05, `${label}: ${now}`);
      } else {
        const mean = starlightAt(record, physics.age);
        assert.ok(close(mean, physics.light, 1e-3), `${label}: ${mean} ${physics.light}`);
        assert.ok(Math.abs(stretch(physics.age) - physics.stretch) < 1e-4, label);
      }
      worlds += 1;
    }
  }
  assert.ok(worlds > 250 && moons > 150 && held > 60, `${worlds} ${moons} ${held}`);
});

test("each step of a climate reads the day of its time", () => {
  const sun = kindled(SUN_MASS, AGE, createRandom(7));
  const shine = shining(SUN_MASS);
  const changes = 1.5 * GIGAYEAR;
  const turned = (early: number, late: number) =>
    formed(
      EARTH_MASS,
      {
        star: { ...sun, glow: shine(AGE).glow },
        distance: 1.05 * ASTRONOMICAL_UNIT,
        around: sun,
        orbit: 1.05 * ASTRONOMICAL_UNIT,
        lent: 0,
        stretch: 0,
        tied: false,
        detail: 1,
        past: null,
        record: recordOf(
          shine,
          [changes],
          path({
            distance: () => 1.05 * ASTRONOMICAL_UNIT,
            stretch: () => 0,
            spin: (time) => (time < changes ? early : late),
          }),
        ),
        course: { done: 3e7 * YEAR, airborne: false, dawn: 3e7 * YEAR, steam: 2e6 * YEAR },
      },
      createRandom(1),
    );
  const spans = ({ vent }: ReturnType<typeof turned>, from: number, to: number) =>
    (vent?.past ?? [])
      .filter(({ since }) => since >= from && since < to)
      .map(({ warm, cold }) => warm - cold);
  const steady = turned(DAY, DAY);
  const slowing = turned(DAY / 4, DAY);
  const early = [1e8 * YEAR, changes] as const;
  assert.deepEqual(slowing.day, steady.day);
  const quick = spans(slowing, ...early);
  const calm = spans(steady, ...early);
  assert.ok(quick.length === calm.length && quick.length > 5);
  quick.forEach((span, at) => {
    assert.ok(span > 1.5 * calm[at], `${span} ${calm[at]}`);
  });
});

const firstShedOf = (system: ReturnType<typeof sketchSystem>, companion = false) => {
  const [at] = system.bodies
    .filter(({ parent }) => !companion || parent !== null)
    .flatMap(({ passages }) => passages)
    .filter(({ kind }) => kind === "shed")
    .map(({ from }) => from)
    .sort((left, right) => left - right);
  return at;
};

test("a companion lights what it lights as it swells, sheds its envelope and draws off as it sheds: system.md", async (t) => {
  for (const world of LIT_BY_SHEDDING) {
    const { label } = world;
    await t.test(label, () => {
      const system = laidAs(world);
      const lit = system.bodies.find(({ parent, physics }) => parent === 0 && !starborn(physics));
      const record = lit === undefined ? null : recordFor(system, lit.name);
      assert.ok(lit !== undefined && record !== null);
      const at = firstShedOf(system, true);
      assert.ok(at > GIGAYEAR, `${label} sheds at ${at / GIGAYEAR}`);
      assert.equal(legAt(record, at).beacons.length, 1, label);
      const giant = system.bodies.find(
        ({ parent, physics, passages }) =>
          parent !== null &&
          starborn(physics) &&
          passages.some(({ kind, from }) => kind === "shed" && from === at),
      );
      assert.ok(giant !== undefined);
      const reach = legAt(record, at).beacons[0].far;
      const [young, bright, spent] = [GIGAYEAR, at * (1 - 1e-3), at * 1.001].map((age) =>
        lentAt(record, age),
      );
      assert.ok(bright > young && spent < bright, `${young} ${bright} ${spent}`);
      const wide = reach(lit.physics.age);
      assert.ok(reach(GIGAYEAR) < wide, `${reach(GIGAYEAR) / wide}`);
      const host = system.bodies[lit.parent ?? 0];
      assert.ok(starborn(host.physics));
      const outer = host.physics.orbit > giant.physics.orbit ? host : giant;
      const now = outer.physics.orbit * (1 - outer.physics.stretch ** 2) ** 0.25;
      assert.ok(close(wide, now, 1e-3), `${wide / now}`);
    });
  }
});

test("the record of a body marks the time a star of its system sheds its envelope", () => {
  const system = laidAs(SHEDDING_BESIDE, 7 * GIGAYEAR);
  const planet = system.bodies.find(({ physics }) => !starborn(physics));
  const record = planet === undefined ? null : recordFor(system, planet.name);
  assert.ok(record !== null);
  assert.ok(record.marks.includes(firstShedOf(system)));
});

const tornRecords = () =>
  tornMoons().map(({ system, moon, label }) => {
    const record = recordFor(system, moon.name);
    const freed = record?.legs.find(({ what }) => what === "freed");
    assert.ok(record !== null && freed !== undefined, label);
    return { moon, record, freed, label };
  });

test("each given moon of a giant that falls into its star is torn free", () => {
  assert.deepEqual(
    tornMoons().map(({ system, moon }) => system.bodies[moon.parent ?? 0].swallowed.length),
    [1, 1, 1, 1],
  );
});

test("a moon torn from its planet keeps its past there and is lit by its star alone after", async (t) => {
  for (const { moon, record, freed, label } of tornRecords()) {
    await t.test(label, () => {
      const since = moon.physics.age - (moon.freed?.since ?? 0);
      assert.ok(close(freed.from, since, 1e-3), `${freed.from} ${since}`);
      const before = legAt(record, freed.from * 0.99);
      assert.equal(before.beacons.length, freed.beacons.length + 1);
      const edge = Math.sqrt(0.4 ** 3 / 3) * freed.year(freed.from);
      assert.ok((before.month?.(freed.from * 0.99) ?? edge) < 1.01 * edge);
    });
  }
});

test("a moon torn from its planet has in its record the starlight of its body", async (t) => {
  for (const { moon, record, label } of tornRecords()) {
    await t.test(label, () => {
      const read = starlightAt(record, moon.physics.age);
      assert.ok(
        close(read, moon.physics.light, 1e-4),
        `${label} reads ${read / moon.physics.light}`,
      );
    });
  }
});

test("a moon torn from its planet is told of its freeing by one mark at each of its two moments, beside the marks of other moments however near", async (t) => {
  for (const { record, freed, label } of tornRecords()) {
    await t.test(label, () => {
      for (const mark of afterward(freed.from)) {
        const told = record.marks.filter((known) => known === mark);
        assert.equal(told.length, 1, `${label}: ${told.length} marks at ${mark} s`);
      }
      const twice = record.marks.filter((mark, at) => record.marks.indexOf(mark) !== at);
      assert.deepEqual(twice, [], label);
    });
  }
});

test("a record changed twice at one moment marks it once, and an event a few years later keeps its own two marks", () => {
  const laid = recordOf(shining(SUN_MASS), [], path());
  const freed = 214e6 * YEAR;
  const held = freed + 13 * YEAR;
  const changed = [
    { from: freed, what: "freed" as const },
    { from: freed, what: "freed" as const },
    { from: held, what: "held" as const },
  ].reduce((record, { from, what }) => changedAt(record, from, what, {}), laid);
  assert.deepEqual(
    [...changed.marks].sort((one, other) => one - other),
    [...afterward(freed), ...afterward(held)].sort((one, other) => one - other),
  );
});

test("a system is reckoned at the age it lists", () => {
  for (const seed of [2, 36, 625]) {
    const own = sketchSystem(seed, { star: null });
    const { age } = own.bodies[0].physics;
    assert.deepEqual(sketchSystem(seed, { star: null, age }).bodies, own.bodies, `seed ${seed}`);
  }
  const asked = GIGAYEAR / 3;
  assert.equal(sketchSystem(2, { star: null, age: asked }).bodies[0].physics.age, asked);
});

test("a system laid with its past is the one laid without, and that one names what to call when its past is asked", () => {
  for (const [seed, plan] of [
    [6, { star: null }],
    [1, planOf(CYCLED_MOONS[0])],
  ] as const) {
    const now = sketchSystem(seed, plan);
    const survey = surveySystem(seed, plan);
    const traced = tracedSystem(seed, plan);
    assert.deepEqual(traced, now);
    for (const told of [stepsOf, zonesOf, ridersOf, lossesOf, describedOf]) {
      assert.deepEqual(told(traced), told(now), told.name);
    }
    let answered = 0;
    for (const { name, physics, parent } of now.bodies) {
      for (const system of [now, survey]) {
        for (const ask of [
          () => orbitThen(system, name, physics.age),
          () => recordFor(system, name),
          () => spinFor(system, name),
        ]) {
          assert.throws(ask, /tracedSystem/, `seed ${seed}, ${name}`);
        }
      }
      const orbit = orbitThen(traced, name, physics.age);
      const record = recordFor(traced, name);
      if (parent !== null && orbit !== null && record !== null) {
        const apart = Math.abs(orbit - physics.orbit);
        assert.ok(apart <= trimmedOf(physics.orbit), `seed ${seed}, ${name}: ${orbit}`);
        answered += 1;
      }
    }
    assert.ok(answered > 0, `seed ${seed}: ${answered} answered`);
  }
});

const READS: [world: World, ages: [number, number]][] = [
  [SHEDDING_BESIDE, [3, 7]],
  [ROUND_TWINS, [5, 10]],
  [ROUNDED_MOONS, [1, 5]],
  [SMALL_MOONS, [1, 5]],
  [WARM_MOONS, [1, 5]],
  [ICE_GIANT_MOONS, [3, 12.5]],
  [LEANING_GIANT, [2, 4.5]],
  [SLOWED, [4, 11]],
  [FROZEN_LATE, [2, 8]],
];

const readAlike = (world: World, ages: [number, number]): number => {
  let read = 0;
  const [young, old] = ages.map((age) => tracedSystem(1, planOf(world, age * GIGAYEAR)));
  for (const body of young.bodies) {
    const one = recordFor(young, body.name);
    const other = recordFor(old, body.name);
    if (one === null || other === null || body.gathered !== null) {
      continue;
    }
    for (let time = 1e6 * YEAR; time < body.physics.age; time *= 2) {
      const label = `${world.label}, ${body.name} at ${time / GIGAYEAR}`;
      assert.equal(starlightAt(one, time), starlightAt(other, time), label);
      assert.deepEqual(skyAt(one, time, YEAR), skyAt(other, time, YEAR), label);
      read += 1;
    }
  }
  return read;
};

test("a record gives the same at a time whatever age its system is read at", () => {
  const read = READS.reduce((sum, [world, ages]) => sum + readAlike(world, ages), 0);
  assert.ok(read > 400, `${read}`);
});

const HELD_BEFORE = 0.999;

test("a planet its neighbor held stiff cycles from its fall on, alike at every age read", () => {
  const { planet, fall, swings } = releaseOf(HELD_STIFF);
  assert.ok(close(swings[0], fall, 1e-3), `${swings[0]} ${fall}`);
  const late = HELD_STIFF.age / GIGAYEAR;
  const young = (HELD_BEFORE * fall) / GIGAYEAR;
  const legs = recordFor(laidAs(HELD_STIFF, young * GIGAYEAR), planet.name)?.legs ?? [];
  assert.ok(legs.length > 0 && !legs.some(({ what }) => what === "swings"));
  const after = (fall / GIGAYEAR + late) / 2;
  assert.ok(readAlike(HELD_STIFF, [young, late]) > 0);
  assert.ok(readAlike(HELD_STIFF, [after, late]) > 0);
});

const STILL_HELD = 0.3;

test("a moon lost from a planet that cycles keeps the cycles of its years, alike at every age read", async (t) => {
  for (const world of MOON_CARRIED_OFF) {
    await t.test(world.label, () => {
      const [young, old] = [laidAs(world, STILL_HELD * GIGAYEAR), laidAs(world)];
      const moon = young.bodies.find(({ parent }) => parent === planetOf(young).id);
      assert.ok(moon !== undefined && planetOf(old).slanted?.by === "cycles");
      assert.ok(!old.bodies.some(({ name }) => name === moon.name), `${moon.name} is still there`);
      const legs = recordFor(old, moon.name)?.legs ?? [];
      assert.ok(
        legs.some(({ what }) => what === "swings"),
        moon.name,
      );
      const late = world.age / GIGAYEAR;
      assert.ok(readAlike(world, [STILL_HELD, late]) > 0);
      assert.ok(readAlike(world, [STILL_HELD, (STILL_HELD + late) / 2]) > 0);
    });
  }
});

test("an orbit that begins all but upright to its puller swings to a stretch near 1 and never to it, and its light is a number over every window", () => {
  const axis = { x: 0, y: 1, z: 0 };
  for (const level of [0, 0.003, 0.02]) {
    for (const oval of [0.001, 0.035, 0.3]) {
      for (const turn of [0.2, 0.9, 1.5]) {
        for (const relativity of [0, 3e-4, 0.01]) {
          const [size, lift] = [Math.sqrt(1 - oval ** 2), Math.sqrt(1 - level ** 2)];
          const start = {
            j: { x: size * lift, y: size * level, z: 0 },
            e: {
              x: -oval * Math.sin(turn) * level,
              y: oval * Math.sin(turn) * lift,
              z: oval * Math.cos(turn),
            },
          };
          const swept = sweptOf(start, axis, relativity, 60);
          const label = `${level} ${oval} ${turn} ${relativity}`;
          assert.ok(swept.most(0, 60) < 1 && swept.ends(0, 60).most < 1, label);
          for (const [from, to] of [
            [0, 0.5],
            [0, 1.7],
            [20, 30],
          ]) {
            const light = swept.mean(from, to);
            assert.ok(light >= 1 && light < Number.POSITIVE_INFINITY, `${label}: ${light}`);
          }
        }
      }
    }
  }
});

test("a swinging orbit is swept over its cycle as it goes, and over as many as a step holds", () => {
  const axis = { x: 0, y: 0, z: 1 };
  const lean = Math.PI / 3;
  const still = Math.sqrt(1 - 1e-6);
  const start = {
    j: { x: 0, y: -Math.sin(lean) * still, z: Math.cos(lean) * still },
    e: { x: 1e-3, y: 0, z: 0 },
  };
  const swept = sweptOf(start, axis, 0, 2000);
  const size = ({ x, y, z }: { x: number; y: number; z: number }) => Math.hypot(x, y, z);
  const { period, widest } = swung(start, axis, 0, 300);
  assert.ok(period !== null);
  for (const time of [1, 5, 12, 20, 60, 150]) {
    const { e } = swung(start, axis, 0, time);
    assert.ok(Math.abs(swept.oval(time) - size(e)) < 0.02, `${time}: ${swept.oval(time)}`);
  }
  let sum = 0;
  const parts = 20000;
  for (let part = 0; part < parts; part++) {
    const oval = swept.oval(20 + (period * (part + 0.5)) / parts);
    sum += 1 / Math.sqrt(1 - oval ** 2) / parts;
  }
  assert.ok(close(swept.mean(20, 20 + period), sum, 1e-3));
  assert.ok(close(swept.mean(50, 50 + 40 * period), sum, 5e-3));
  assert.ok(sum > 1.02 && sum < 1 / Math.sqrt(1 - widest ** 2), `${sum}`);
  const whole = swept.ends(100, 100 + 1.5 * period);
  assert.ok(close(whole.most, widest, 1e-3) && whole.least < 0.02, `${whole.least}`);
  const part = swept.ends(100, 100 + 0.05 * period);
  assert.ok(part.most - part.least < 0.5 * widest, `${part.least} ${part.most}`);
});

const SWUNG = { done: 3e7 * YEAR, airborne: false, dawn: 3e7 * YEAR, steam: 2e6 * YEAR };

const FROZEN_BY = 3.3e7 * YEAR;
const FROZEN_ORBIT = 1.45 * ASTRONOMICAL_UNIT;
const SWUNG_LESS = 0.75;
const SWUNG_FAR = 0.855;

const swinging = (most: number) => {
  const orbit = FROZEN_ORBIT;
  const sun = kindled(SUN_MASS, AGE, createRandom(7));
  const shine = shining(SUN_MASS);
  const mean = 0.5 * most;
  const still = path({
    distance: () => orbit,
    stretch: () => 0,
    year: () => yearOf(orbit, SUN_MASS),
    spin: null,
  });
  const swings = path({
    distance: () => orbit * (1 - mean ** 2) ** 0.25,
    stretch: () => mean,
    year: () => yearOf(orbit, SUN_MASS),
    spin: null,
    swing: { oval: () => 0, ends: () => ({ least: 0, most }) },
  });
  const record =
    most === 0
      ? recordOf(shine, [], still)
      : {
          shine,
          marks: [FROZEN_BY],
          legs: [
            { ...still, from: 0, what: "laid" as const },
            { ...swings, from: FROZEN_BY, what: "swings" as const },
          ],
        };
  const site = {
    star: { ...sun, glow: shine(AGE).glow },
    distance: orbit,
    around: sun,
    orbit,
    lent: 0,
    stretch: 0,
    tied: false,
    detail: 1,
    past: null,
    record,
    course: SWUNG,
  };
  return formed(EARTH_MASS, site, createRandom(1), false, () => null);
};

test("a stretch that swings far enough thaws a frozen world, as Spiegel and others find", () => {
  const [calm, some, far] = [0, SWUNG_LESS, SWUNG_FAR].map(swinging);
  const frozen = (calm.vent?.past ?? []).find(
    ({ wet, since }) => wet === 0 && since > frozenAt(SWUNG),
  )?.since;
  assert.ok(frozen !== undefined, "the calm world freezes after its last magma ocean");
  assert.ok(frozen < FROZEN_BY, "and before the stretch starts to swing");
  const thawed = ({ vent }: typeof calm) =>
    (vent?.past ?? []).filter(({ wet, since }) => wet > 0 && since >= frozen).length;
  assert.ok(calm.bands !== undefined && calm.bands.wet === 0 && calm.bands.ice > 0.99);
  assert.equal(thawed(calm), 0);
  assert.ok(thawed(far) > 5 && thawed(far) > thawed(some), `${thawed(some)} ${thawed(far)}`);
  assert.ok((far.bands?.wet ?? 0) > 0.5 && far.bands?.open === 0, "open at its stretched end only");
  assert.ok(far.heat < 250, `frozen at its round end now ${far.heat}`);
});

test("a stretch that swings far enough warms the warmest band of a frozen world by more than 40 K", () => {
  const [calm, far] = [0, SWUNG_FAR].map(swinging);
  const dioxide = ({ air, gases }: typeof calm) => air * (gases[DIOXIDE] ?? 0);
  assert.ok(Math.abs(far.air - calm.air) < 1e-3 * calm.air, `air ${calm.air} ${far.air}`);
  assert.ok(
    Math.abs(dioxide(far) - dioxide(calm)) < 1e-3 * calm.air,
    `carbon dioxide ${dioxide(calm)} ${dioxide(far)}`,
  );
  assert.ok((far.bands?.warm ?? 0) > (calm.bands?.warm ?? 0) + 40);
});

const SWEPT = 10 ** (1 / 16);
const SWEPT_TIMES = 400;

const meanLight = (stretch: number) => 1 / Math.sqrt(1 - stretch ** 2);

function sweptLight(oval: (time: number) => number, age: number): number {
  const from = age / SWEPT;
  const step = (age * SWEPT - from) / SWEPT_TIMES;
  const times = Array.from({ length: SWEPT_TIMES }, (_, at) => from + (at + 0.5) * step);
  return times.reduce((sum, time) => sum + meanLight(oval(time)), 0) / SWEPT_TIMES;
}

test("the cycles of a planet reach its moons along their past, swinging through the stretch it was laid with: planes.md, as the cycles keep the root of one less the stretch squared times the cosine of the lean, and a moon gets the mean light of its planet's path, which goes with one over that root: light.md", async (t) => {
  for (const world of CYCLED_MOONS) {
    await t.test(world.label, () => {
      const system = laidAs(world);
      const planet = planetOf(system);
      assert.ok(planet.slanted?.by === "cycles");
      const { age, stretch, light } = planet.physics;
      const record = recordFor(system, planet.name);
      const leg = record === null ? null : legAt(record, age);
      assert.ok(record !== null && leg !== null && leg.what === "swings" && leg.swing !== null);
      assert.ok(
        Math.abs(leg.swing.oval(age) - stretch) < SWING_READ,
        `${leg.swing.oval(age)} ${stretch}`,
      );
      const calm = legAt(record, 1e6 * YEAR);
      const laid = calm.stretch(1e6 * YEAR);
      const first = record.legs.find(({ what, swing }) => what === "swings" && swing !== null);
      assert.ok(calm.what === "laid" && first?.swing !== null && first !== undefined);
      const start = first.swing.oval(first.from);
      assert.ok(
        Math.abs(start - Math.max(laid, ROUNDEST)) < 1e-9,
        `laid ${laid}, swings from ${start}`,
      );
      const { least, most } = leg.swing.ends(age);
      assert.ok(close(most, planet.slanted.widest ?? 0, 1e-3), `${most}`);
      assert.ok(
        least < start + SWING_READ && start < most + SWING_READ,
        `${least} ${start} ${most}`,
      );
      const lent = lentAt(record, age);
      const mean = (starlightAt(record, age) - lent) / (light - lent);
      const [low, high] = [least, most].map((end) => gainOf(stretch, end));
      assert.ok(
        mean > low * (1 - 1e-3) && mean < high * (1 + 1e-3),
        `its mean light is ${mean} of that of its orbit now, between ${low} and ${high}`,
      );
      const swept = sweptLight(leg.swing.oval, age) / meanLight(stretch);
      const moons = system.bodies.filter(({ parent }) => parent === planet.id);
      for (const { name, physics } of moons) {
        const own = recordFor(system, name);
        assert.ok(own !== null && legAt(own, age).swing !== null, name);
        const lentToMoon = lentAt(own, age);
        const gained = (starlightAt(own, age) - lentToMoon) / (physics.light - lentToMoon);
        assert.ok(close(gained, swept, 1e-3), `${name}: ${gained} of its light now, not ${swept}`);
      }
      assert.equal(moons.length, 3);
    });
  }
  for (const world of CYCLED) {
    await t.test(`${world.label}, before its first cycle ends`, () => {
      const far = laidAs(world, BEFORE_A_CYCLE);
      const { name, physics, slanted } = planetOf(far);
      const told = recordFor(far, name);
      const swing = told === null ? null : legAt(told, physics.age).swing;
      assert.ok(slanted?.by === "cycles" && slanted.period === null, name);
      assert.ok(swing !== null && swing !== undefined, name);
      assert.ok(Math.abs(swing.oval(physics.age) - physics.stretch) < 0.01, name);
    });
  }
});
