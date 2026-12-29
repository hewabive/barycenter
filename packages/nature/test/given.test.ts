import assert from "node:assert/strict";
import { test } from "node:test";
import { staysApart } from "../src/architecture.ts";
import { cloudOf } from "../src/cloud.ts";
import type { GivenMoon } from "../src/drafts.ts";
import { gasWith } from "../src/growth.ts";
import { ROCK_MOLTEN, warmthOf } from "../src/heat.ts";
import {
  describedOf,
  type GivenSystem,
  LAID_FROM,
  type Sketch,
  sketchSystem,
  wrapped,
} from "../src/index.ts";
import { solidusAt } from "../src/interior.ts";
import { woundOf } from "../src/life.ts";
import { sharesOf } from "../src/lots.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  GIGAYEAR,
  HOUR,
  STAR_LEAST,
  SUN_MASS,
} from "../src/physics.ts";
import { madeOf } from "../src/probe.ts";
import { MEGAYEAR } from "../src/runs.ts";
import { orbitThen, spinFor, tracedSystem } from "../src/system.ts";
import { trim } from "../src/trims.ts";
import type { Planted } from "../src/types.ts";
import { sketched } from "./systems.ts";
import { COLLIDED, LEANING_PAIR, laidAs } from "./worlds.ts";

const AGE = 4.5 * GIGAYEAR;

const close = (one: number, other: number) => Math.abs(one / other - 1) < 1e-3;

const writtenDown = (system: Parameters<typeof describedOf>[0]): GivenSystem =>
  JSON.parse(JSON.stringify(describedOf(system)));

const planetsOf = ({ zones }: GivenSystem) => zones.map(({ planets }) => planets.length);

const pastsOf = ({ zones }: GivenSystem) =>
  zones.flatMap(({ planets }) => planets.map(({ levels, history }) => ({ levels, history })));

const COMPANION_LEANS = 0.1;

const leaningPair = ({ star: { kin = [] }, zones }: GivenSystem) =>
  kin.length === 1 && (kin[0].slant ?? 0) > COMPANION_LEANS && zones.length === 3;

const MADE: [seed: number, what: string, is: (given: GivenSystem) => boolean][] = [
  [2, "a lone star", ({ star: { mass, kin } }) => mass >= STAR_LEAST && kin?.length === 0],
  [17, "a star with a leaning companion", leaningPair],
  [
    23,
    "a brown dwarf with planets",
    (given) => given.star.mass < STAR_LEAST && planetsOf(given)[0] > 0,
  ],
];

const givenBack = (seed: number, made: Sketch) => {
  const { age } = made.bodies[0].physics;
  const given = sketchSystem(seed, { star: null, age, layout: writtenDown(made) });
  assert.deepEqual(given.bodies, made.bodies);
  assert.deepEqual(pastsOf(writtenDown(given)), pastsOf(writtenDown(made)));
};

test("a made system written down as data and given back is the same to the last digit", async (t) => {
  for (const [seed, what, is] of MADE) {
    await t.test(`${seed}, ${what}`, () => {
      const made = sketched(seed, { star: null });
      assert.ok(is(writtenDown(made)), `seed ${seed} is no longer ${what}`);
      givenBack(seed, made);
    });
  }
  await t.test(LEANING_PAIR.label, () => {
    const pair = laidAs(LEANING_PAIR);
    const written = writtenDown(pair);
    assert.ok(leaningPair(written), "no leaning companion alone with its star");
    assert.ok(Math.min(...planetsOf(written)) > 0, `planets ${planetsOf(written).join(", ")}`);
    const merged = laidAs(LEANING_PAIR, 0.9 * COLLIDED).bodies.filter(({ name, physics }) =>
      pair.bodies.some((now) => now.name === name && now.physics.mass > 1.5 * physics.mass),
    );
    assert.equal(merged.length, 1, "one planet doubles in a merger");
    givenBack(1, pair);
  });
});

test("a system of each layout is the same once it is written down and given back", () => {
  for (const layout of LAID_FROM) {
    const made = sketchSystem(5, { star: null, layout });
    const { age } = made.bodies[0].physics;
    const given = sketchSystem(5, { star: null, age, layout: writtenDown(made) });
    assert.deepEqual(given.bodies, made.bodies, layout);
  }
});

const SMALL: GivenSystem = {
  star: {
    mass: 0.9 * SUN_MASS,
    kin: [{ mass: 0.5 * SUN_MASS, orbit: 300 * ASTRONOMICAL_UNIT, stretch: 0.3 }],
  },
  zones: [
    {
      planets: [
        { orbit: 5 * ASTRONOMICAL_UNIT, mass: 300 * EARTH_MASS, stretch: 0.05, made: { gas: 0.9 } },
        {
          orbit: ASTRONOMICAL_UNIT,
          mass: EARTH_MASS,
          made: { gas: 0 },
          moons: [{ mass: 0.012 * EARTH_MASS, orbit: 0.0025 * ASTRONOMICAL_UNIT, stretch: 0.05 }],
        },
      ],
    },
    { planets: [{ orbit: 0.4 * ASTRONOMICAL_UNIT, mass: 2 * EARTH_MASS, moons: [] }] },
  ],
};

test("a given system holds the stars, planets and moons it was told, and no other planet", () => {
  const { bodies } = sketchSystem(1, { star: null, age: AGE, layout: SMALL });
  const heldBy = (id: number) => bodies.filter(({ parent }) => parent === id);
  const [star] = bodies;
  const inner = heldBy(star.id).sort((one, other) => one.physics.orbit - other.physics.orbit);
  const [near, giant, companion] = inner;
  assert.equal(inner.length, 3);
  assert.equal(star.physics.mass, trim(0.9 * SUN_MASS));
  assert.equal(companion.physics.mass, trim(0.5 * SUN_MASS));
  assert.equal(companion.physics.stretch, 0.3);
  assert.ok(close(near.physics.mass, EARTH_MASS), `${near.physics.mass}`);
  assert.equal(near.physics.orbit, trim(ASTRONOMICAL_UNIT));
  assert.equal(giant.physics.stretch, 0.05);
  const [beside] = heldBy(companion.id);
  assert.ok(close(beside.physics.mass, 2 * EARTH_MASS), `${beside.physics.mass}`);
  assert.equal(heldBy(companion.id).length, 1);
  assert.equal(heldBy(beside.id).length, 0);
  const [moon] = heldBy(near.id);
  assert.equal(heldBy(near.id).length, 1);
  const { mass, lost } = moon.physics;
  assert.ok(close(mass + lost, 0.012 * EARTH_MASS), `${mass}, ${lost} lost`);
});

test("a given companion heavier than its star is refused, and one as heavy is laid", () => {
  const laidBeside = (suns: number) => {
    const kin = [{ mass: suns * SUN_MASS, orbit: 30 * ASTRONOMICAL_UNIT }];
    const layout: GivenSystem = {
      star: { mass: 0.8 * SUN_MASS, kin },
      zones: [{ planets: [] }, { planets: [] }, { planets: [] }],
    };
    return sketchSystem(1, { star: null, age: AGE, layout }).bodies;
  };
  assert.throws(() => laidBeside(1.4), /heavier than its star/);
  assert.equal(laidBeside(0.8).length, 2);
});

test("a planet, its moon and the cloud of their star keep the part of their make they are told, and the rest is drawn", () => {
  const { cloud } = describedOf(sketched(2, { star: null })) ?? {};
  assert.ok(cloud !== undefined);
  const lean = 0.3;
  const earth = madeOf(EARTH_MASS, { kept: 2e-4, iron: 0.3, vigor: 0.7 });
  const companion = madeOf(0.012 * EARTH_MASS, { kept: 1e-3, iron: 0.05, vigor: 0.2 });
  const orbit = 0.0025 * ASTRONOMICAL_UNIT;
  const moons = [{ mass: 0.012 * EARTH_MASS, orbit, told: companion }];
  const planet = { orbit: ASTRONOMICAL_UNIT, mass: EARTH_MASS, tilt: lean, told: earth, moons };
  const layout: GivenSystem = {
    star: { mass: SUN_MASS, vigor: 0.5, luck: 0.5 },
    cloud,
    zones: [{ planets: [planet] }],
  };
  const laid = [1, 2].map((seed) => sketchSystem(seed, { star: null, age: AGE, layout }));
  const drawn = laid.map((system) => {
    const [star, near, moon] = system.bodies;
    const [written] = describedOf(system)?.zones[0].planets ?? [];
    assert.deepEqual(describedOf(system)?.cloud, cloud);
    assert.equal(star.physics.vigor, 0.5);
    assert.equal(near.tilt, lean);
    assert.equal(near.physics.vigor, 0.7);
    assert.equal(moon.physics.vigor, 0.2);
    assert.ok(close(near.physics.iron, 0.3) && close(moon.physics.iron, 0.05));
    return written.lot?.vent;
  });
  assert.notEqual(drawn[0], drawn[1]);
});

test("a planet told that it began whole keeps the water it loses where it grows, and its moon keeps a backward orbit", () => {
  const mass = 0.107 * EARTH_MASS;
  const water = 1e-4;
  const done = 0.01 * GIGAYEAR;
  const told = madeOf(mass, { kept: water, iron: 0.24, redox: 0.5, vigor: 0.7 });
  const moons = [{ mass: 1e-4 * mass, orbit: 40 * 3.4e6, tip: 2.7 }];
  const planet = { orbit: 1.5 * ASTRONOMICAL_UNIT, mass, done, told, moons };
  const laid = (begun: object) => {
    const zones = [{ planets: [{ ...planet, ...begun }] }];
    const layout = { star: { mass: SUN_MASS, vigor: 0.5, luck: 0.5 }, zones };
    return sketchSystem(1, { star: null, age: AGE, layout }).bodies;
  };
  const [, whole, moon] = laid({ begun: done });
  const [, grown] = laid({});
  assert.ok(close(whole.physics.ice, water), `${whole.physics.ice}`);
  assert.ok(grown.physics.ice < 0.95 * water, `${grown.physics.ice}`);
  const { slant: planeOf, node } = whole;
  const [at, turned] = [moon.slant, moon.node];
  const across =
    Math.cos(at) * Math.cos(planeOf) + Math.sin(at) * Math.sin(planeOf) * Math.cos(turned - node);
  assert.ok(across < 0, `${across}`);
});

test("a giant in gas from its first grain is laid with the mass it is given, near a star that draws it in: gathering.md", () => {
  const time = 5 * MEGAYEAR;
  const made = { gas: 1 - 1e-6, water: 0.3 };
  const grown = { done: time, levels: [{ time, mass: 1, gas: 1 }] };
  const planet = { orbit: 0.7 * ASTRONOMICAL_UNIT, mass: 1e4 * EARTH_MASS, made, ...grown };
  const grain = 2 ** -20;
  const held = sharesOf(gasWith(made.gas, { ...grown, cubed: true }, grain), made.water, 0.3);
  assert.ok(wrapped({ mass: planet.mass * grain, ...held }), `bare at first, ${held.gas} of gas`);
  const layout: GivenSystem = { star: { mass: 2 * SUN_MASS }, zones: [{ planets: [planet] }] };
  const { mass, lost } = sketchSystem(0, { star: null, layout, age: 0.3 * GIGAYEAR }).bodies[1]
    .physics;
  assert.ok(Math.abs(mass / planet.mass - 1) < 1e-9 && lost === 0, `${mass} and ${lost}`);
});

test("a planet in gas that waits for its last merger cools as one whole with what it holds, and the merger warms it anew: gathering.md", () => {
  const [first, last] = [3 * MEGAYEAR, 80 * MEGAYEAR];
  const held = { mass: 0.6, gas: 0.8 };
  const whole = { orbit: 3 * ASTRONOMICAL_UNIT, mass: 10 * EARTH_MASS };
  const made = { gas: 0.05, water: 0.1 };
  const levels = [
    { time: first, ...held },
    { time: last, mass: 1, gas: 1 },
  ];
  const waiting = { ...whole, made, done: last, levels };
  const twin = {
    ...whole,
    mass: held.mass * whole.mass,
    made: { ...made, gas: (made.gas * held.gas) / held.mass },
    done: first,
    levels: [{ time: first, mass: 1, gas: 1 }],
  };
  const widthOf = (planet: typeof waiting, age: number) => {
    const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
    return sketchSystem(0, { star: null, layout, age }).bodies[1].physics.radius;
  };
  const [young, old] = [1.01 * first, 0.99 * last];
  for (const age of [young, 20 * MEGAYEAR, old]) {
    const [one, other] = [widthOf(waiting, age), widthOf(twin, age)];
    assert.ok(Math.abs(one / other - 1) < 1e-3, `${age / MEGAYEAR} Myr: ${one} and ${other}`);
  }
  const [at, before, after] = [young, old, 1.01 * last].map((age) => widthOf(waiting, age));
  assert.ok(before < 0.7 * at && after > 1.2 * before, `${at}, ${before} and ${after}`);
});

test("a planet without gas that waits for its last blow is whole as of the one before, sea and all, and the last leaves it molten: gathering.md", () => {
  const [first, last] = [40 * MEGAYEAR, 3 * GIGAYEAR];
  const levels = [
    { time: 3 * MEGAYEAR, mass: 0.3, gas: 1 },
    { time: first, mass: 0.7, gas: 1 },
    { time: last, mass: 1, gas: 1 },
  ];
  const made = { gas: 0, water: 5e-4 };
  const held = { orbit: 1.05 * ASTRONOMICAL_UNIT, made, done: last, levels, moons: [] };
  const layout: GivenSystem = {
    star: { mass: SUN_MASS },
    zones: [{ planets: [{ ...held, mass: EARTH_MASS }] }],
  };
  const readAt = (age: number) => sketchSystem(1, { star: null, age, layout }).bodies[1].physics;
  const stands = (age: number, mass: number) => {
    const physics = readAt(age);
    const label = `${age / MEGAYEAR} Myr: ${physics.mass / EARTH_MASS} Earths at ${physics.heat} K`;
    assert.ok(Math.abs((physics.mass + physics.lost) / (mass * EARTH_MASS) - 1) < 1e-4, label);
    assert.ok(physics.heat < 330 && (physics.bands?.open ?? 0) > 0, label);
  };
  for (const age of [2 * first, GIGAYEAR, 0.999 * last]) {
    stands(age, 0.7);
  }
  assert.ok(readAt(last + 0.1 * MEGAYEAR).heat > 1000);
  stands(4.5 * GIGAYEAR, 1);
});

test("a planet of much water whose light holds its ground molten under its steam tells its reader of that ocean: growth.md", () => {
  const made = { gas: 0, water: 0.13 };
  const planet = { orbit: 0.5 * ASTRONOMICAL_UNIT, mass: EARTH_MASS, made, moons: [] };
  const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
  const { bodies } = sketchSystem(1, { star: null, age: AGE, layout });
  const { physics } = bodies[1];
  const label = `${physics.heat} K under ${physics.air} Pa, ${JSON.stringify(physics.molten)}`;
  assert.ok(physics.vent === undefined && physics.heat > solidusAt(physics.air), label);
  assert.ok(physics.molten !== undefined && physics.molten.to >= physics.age, label);
  assert.equal(warmthOf(physics, bodies[0].physics)?.mantle, ROCK_MOLTEN);
});

test("the moon of a planet that waits for a merger starts with the merger that takes its planet past six tenths of its mass: growth.md", () => {
  const [first, last] = [3 * MEGAYEAR, 12 * MEGAYEAR];
  for (const waiting of [0.59, 0.6]) {
    const layout: GivenSystem = {
      star: { mass: SUN_MASS },
      zones: [
        {
          planets: [
            {
              orbit: ASTRONOMICAL_UNIT,
              mass: EARTH_MASS,
              made: { gas: 0 },
              done: last,
              levels: [
                { time: first, mass: waiting, gas: 1 },
                { time: last, mass: 1, gas: 1 },
              ],
              moons: [{ mass: 0.012 * EARTH_MASS, orbit: 3.8e8, stretch: 0 }],
            },
          ],
        },
      ],
    };
    const massesAt = (age: number) =>
      sketchSystem(1, { star: null, age, layout }).bodies.map(({ physics }) => {
        const { mass, radius, heat } = physics;
        const told = `${waiting} at ${age / MEGAYEAR} Myr: ${mass} kg, ${radius} m, ${heat} K`;
        assert.ok(
          [mass, radius, heat].every((value) => value > 0 && value < Infinity),
          told,
        );
        return mass / EARTH_MASS;
      });
    for (const age of [0.7 * first, 1.1 * first, 0.9 * last]) {
      assert.equal(massesAt(age).length, 2, `${waiting} at ${age / MEGAYEAR} Myr`);
    }
    const [, , moon] = massesAt(1.1 * last);
    assert.ok(Math.abs(moon / 0.012 - 1) < 1e-3, `${waiting}: a moon of ${moon} Earths`);
  }
});

test("a wet planet keeps lost what it lost before gas wrapped it, at whatever age it is read: water-loss.md", () => {
  const made = { gas: 0.003, water: 0.3 };
  const levels = [
    { time: 2 * MEGAYEAR, mass: 0.6, gas: 0 },
    { time: 60 * MEGAYEAR, mass: 1, gas: 1 },
  ];
  const planet = {
    orbit: 0.3 * ASTRONOMICAL_UNIT,
    mass: 4 * EARTH_MASS,
    made,
    done: 60 * MEGAYEAR,
    levels,
  };
  const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
  for (const detail of [1, 2, 4]) {
    const readAt = (age: number) =>
      sketchSystem(1, { star: null, age, detail, layout }).bodies[1].physics;
    let [bare, deep] = [30 * MEGAYEAR, 90 * MEGAYEAR];
    for (let halving = 0; halving < 24; halving++) {
      const middle = (bare + deep) / 2;
      [bare, deep] = readAt(middle).glow > 0 ? [bare, middle] : [middle, deep];
    }
    const [before, after] = [readAt(bare), readAt(deep)];
    const label = `detail ${detail}, ${deep / MEGAYEAR} Myr: ${before.lost} and ${after.lost}`;
    assert.ok(before.glow === 0 && after.glow > 0 && before.lost > 3e-3 * before.mass, label);
    assert.ok(Math.abs(after.lost / before.lost - 1) < 1e-4, label);
    const [part, whole] = [before, after].map(({ mass, lost }) => mass + lost);
    assert.ok(Math.abs(part / (levels[0].mass * whole) - 1) < 1e-4, label);
    for (const age of [0.1 * GIGAYEAR, 0.2 * GIGAYEAR, 5 * GIGAYEAR]) {
      assert.equal(readAt(age).lost, after.lost, label);
    }
  }
});

test("a dry planet lighter than its neighborhood grew alone is never struck, whatever make its seed draws", () => {
  const mass = 0.107 * EARTH_MASS;
  const orbit = 1.52 * ASTRONOMICAL_UNIT;
  const struckOf = (seed: number, more: object) => {
    const zones = [{ planets: [{ orbit, mass, moons: [], ...more }] }];
    const layout = { star: { mass: SUN_MASS, vigor: 0.5, luck: 0.5 }, zones };
    const system = sketchSystem(seed, { star: null, age: 0.02 * GIGAYEAR, layout });
    return describedOf(system)?.zones[0].planets[0].lot?.struck;
  };
  const seeds = Array.from({ length: 12 }, (_, seed) => seed + 1);
  const told = madeOf(mass, { kept: 1e-4, iron: 0.24, vigor: 0.7 });
  const drawn = seeds.map((seed) => struckOf(seed, {}));
  assert.ok(drawn.some((struck) => struck !== undefined));
  assert.ok(seeds.every((seed) => struckOf(seed, { told }) === undefined));
});

test("a star that loses half its mass loses the lighter of two planets it held just apart, and neither of two a little farther apart: layout.md", async (t) => {
  const [before, after] = [4.5 * GIGAYEAR, 12.5 * GIGAYEAR];
  const inner = 10 * ASTRONOMICAL_UNIT;
  const cases: [lighter: string, earths: [inner: number, outer: number]][] = [
    ["outer", [30, 10]],
    ["inner", [10, 30]],
  ];
  for (const [lighter, earths] of cases) {
    await t.test(`the ${lighter} one is the lighter`, () => {
      const pairAt = (ratio: number) => {
        const orbits = [inner, ratio * inner];
        const [near, far] = orbits.map((orbit, at) => ({
          orbit,
          mass: earths[at] * EARTH_MASS,
          stretch: 0,
        }));
        const planets = [
          { ...near, kind: "cold" as const, moons: [] },
          { ...far, kind: "giant" as const, moons: [] },
        ];
        const layout = { star: { mass: SUN_MASS }, cloud: cloudOf(1), zones: [{ planets }] };
        const [young, old] = [before, after].map((age) => {
          const [star, ...held] = sketchSystem(1, { star: null, age, layout }).bodies;
          return { star, kept: held.map(({ physics }) => Math.round(physics.mass / EARTH_MASS)) };
        });
        const left = old.star.physics.mass;
        assert.equal(young.star.physics.mass, trim(SUN_MASS));
        assert.ok(left < 0.6 * SUN_MASS, `${left / SUN_MASS} Suns are left`);
        assert.ok(staysApart(near, far, SUN_MASS), `${ratio} is too close from the first`);
        assert.equal(old.star.swallowed.length, 0);
        return { stays: staysApart(near, far, left), young: young.kept, old: old.kept };
      };
      assert.deepEqual(pairAt(1.14), { stays: false, young: earths, old: [30] });
      assert.deepEqual(pairAt(1.2), { stays: true, young: earths, old: earths });
    });
  }
});

test("a star told when its disk let it go turns faster the sooner that was, whatever the seed", () => {
  const youth = 0.06 * GIGAYEAR;
  const star = { mass: SUN_MASS, vigor: 0.5, luck: 0.5 };
  const cloud = cloudOf(1);
  const dayOf = (seed: number, more: object) => {
    const layout = { star: { ...star, ...more }, cloud, zones: [] };
    return sketchSystem(seed, { star: null, age: youth, layout }).bodies[0].physics.day;
  };
  const [soon, late] = [0.002, 0.008].map((freed) => dayOf(1, { freed: freed * GIGAYEAR }));
  assert.ok(soon < 0.95 * late, `${soon} ${late}`);
  assert.equal(dayOf(2, { freed: 0.002 * GIGAYEAR }), soon);
  assert.equal(dayOf(2, {}), dayOf(1, {}));
  assert.notEqual(dayOf(1, { luck: 0.8 }), dayOf(1, {}));
});

test("a planet told the seed of its lock draws by that seed, and not by its own", () => {
  const mass = 0.0553 * EARTH_MASS;
  const told = madeOf(mass, { kept: 1e-5, iron: 0.7, vigor: 0.7 });
  const planet = { orbit: 0.387 * ASTRONOMICAL_UNIT, mass, stretch: 0.2056, tilt: 0, moons: [] };
  const lockOf = (seed: number, lockSeed: number) => {
    const zones = [{ planets: [{ ...planet, told, lockSeed }] }];
    const layout = { star: { mass: SUN_MASS, vigor: 0.5, luck: 0.5 }, zones };
    return sketchSystem(seed, { star: null, age: AGE, layout }).bodies[1].physics.lock;
  };
  const locks = Array.from({ length: 8 }, (_, lockSeed) => lockOf(1, lockSeed + 1));
  assert.ok(new Set(locks).size > 1, `${locks}`);
  assert.deepEqual([lockOf(2, 1), lockOf(3, 1)], [locks[0], locks[0]]);
});

test("a system told the age it is laid for moves a moon alike with every seed", () => {
  const mass = 318 * EARTH_MASS;
  const make = { gas: 0.94, beyond: true, kept: 0.25, iron: 0.17, vigor: 0.7 };
  const told = { ...madeOf(mass, make), free: 0.4 * DAY };
  const own = madeOf(0.015 * EARTH_MASS, { kept: 0, iron: 0.2, vigor: 0.7 });
  const moons = [{ mass: 0.015 * EARTH_MASS, orbit: 2.2e8, stretch: 0.004, told: own }];
  const planet = { orbit: 5.2 * ASTRONOMICAL_UNIT, mass, tilt: 0.05, done: 0.004 * GIGAYEAR };
  const star = { mass: SUN_MASS, vigor: 0.5, luck: 0.5, freed: 0.005 * GIGAYEAR };
  const reachOf = (seed: number, more: object) => {
    const zones = [{ planets: [{ ...planet, begun: planet.done, told, moons }] }];
    const layout = { star, cloud: cloudOf(1), zones, ...more };
    const { bodies } = sketchSystem(seed, { star: null, age: AGE, layout });
    return bodies.find(({ parent }) => parent === 1)?.physics.orbit;
  };
  assert.equal(reachOf(1, { prime: AGE }), reachOf(5, { prime: AGE }));
  assert.notEqual(reachOf(1, {}), reachOf(5, {}));
});

test("a planet told its yield gives it to its moon, whatever its seed, and twice the yield moves the moon on twice as fast", () => {
  const mass = 17 * EARTH_MASS;
  const orbit = 2.5e8;
  const told = {
    ...madeOf(mass, { gas: 0.1, beyond: true, kept: 0.7, iron: 0.09, vigor: 1 }),
    free: 0.67 * DAY,
  };
  const own = madeOf(0.004 * EARTH_MASS, { kept: 0.35, iron: 0.2, vigor: 0.7 });
  const moons = [{ mass: 0.004 * EARTH_MASS, orbit, stretch: 0, told: own }];
  const planet = { orbit: 30 * ASTRONOMICAL_UNIT, mass, tilt: 0, done: 0.004 * GIGAYEAR };
  const star = { mass: SUN_MASS, vigor: 0.5, luck: 0.5, freed: 0.005 * GIGAYEAR };
  const gainOf = (seed: number, tide: number) => {
    const zones = [{ planets: [{ ...planet, begun: planet.done, told, moons, tide }] }];
    const layout = { star, cloud: cloudOf(1), prime: AGE, zones };
    const { bodies } = sketchSystem(seed, { star: null, age: AGE, layout });
    const moon = bodies.find(({ parent }) => parent === 1);
    return ((moon?.physics.orbit ?? 0) / orbit) ** 6.5 - 1;
  };
  const once = gainOf(1, 1e-5);
  assert.ok(once > 0);
  assert.equal(gainOf(5, 1e-5), once);
  const twice = gainOf(1, 2e-5) / once;
  assert.ok(Math.abs(twice / 2 - 1) < 0.01, `${twice}`);
});

test("a near moon of a giant is laid when it is told to begin, once its planet has shrunk, and not before", () => {
  const mass = 95 * EARTH_MASS;
  const small = 1e-4 * EARTH_MASS;
  const orbit = 1.55e8;
  const done = 0.004 * GIGAYEAR;
  const late = 0.1 * GIGAYEAR;
  const make = { gas: 0.8, beyond: true, kept: 0.2, iron: 0.1, vigor: 0.5 };
  const planet = {
    orbit: 9.5 * ASTRONOMICAL_UNIT,
    mass,
    tilt: 0.1,
    done,
    begun: done,
    told: { ...madeOf(mass, make), free: 0.44 * DAY },
  };
  const laid = (age: number, told: object) => {
    const own = madeOf(small, { kept: 0.4, iron: 0.2, vigor: 0.7 });
    const moons = [{ mass: small, orbit, stretch: 0.005, told: own, ...told }];
    const star = { mass: SUN_MASS, vigor: 0.5, luck: 0.5, freed: done };
    const zones = [{ planets: [{ ...planet, moons }] }];
    const layout = { star, cloud: cloudOf(1), prime: AGE, zones };
    const system = tracedSystem(1, { star: null, age, layout });
    const moon = system.bodies.find(({ parent }) => parent === 1);
    return moon === undefined ? null : { ...moon.physics, at: orbitThen(system, moon.name, late) };
  };
  assert.equal(laid(AGE, {}), null);
  assert.equal(laid(AGE, { begun: done }), null);
  assert.equal(laid(0.99 * late, { begun: late }), null);
  assert.ok(laid(AGE, { begun: 1.25 * done }) !== null);
  const moon = laid(AGE, { begun: late });
  const sooner = laid(AGE, { begun: late / 10 });
  assert.ok(moon !== null && sooner !== null);
  assert.equal(moon.at, orbit);
  assert.equal(moon.impacts?.since, late);
  assert.ok(moon.orbit > orbit && moon.orbit < sooner.orbit, `${moon.orbit} ${sooner.orbit}`);
});

const icesOfNearMoon = (birth: number) => {
  const mass = 95 * EARTH_MASS;
  const small = 1.8e-5 * EARTH_MASS;
  const done = 0.004 * GIGAYEAR;
  const begun = birth * done;
  const make = { gas: 0.8, beyond: true, kept: 0.2, iron: 0.1, vigor: 0.5 };
  const own = madeOf(small, { kept: 0.42, iron: 0.2, vigor: 0.7 });
  const moons = [{ mass: small, orbit: 2.4e8, stretch: 0.005, told: own, begun }];
  const told = { ...madeOf(mass, make), free: 0.44 * DAY };
  const planet = {
    orbit: 9.5 * ASTRONOMICAL_UNIT,
    mass,
    tilt: 0.1,
    done,
    begun: done,
    told,
    moons,
  };
  const star = { mass: SUN_MASS, vigor: 0.5, luck: 0.5, freed: done };
  const layout = { star, cloud: cloudOf(1), prime: AGE, zones: [{ planets: [planet] }] };
  return [1.001, 1.1, 1.5, 3, 30, AGE / begun].map((times) => {
    const { bodies } = sketchSystem(1, { star: null, age: times * begun, layout });
    const moon = bodies.find(({ parent }) => parent === 1);
    assert.ok(moon !== undefined);
    return (moon.physics.ice * moon.physics.mass) / small;
  });
};
const keepsItsIce = (ices: number[]) => {
  assert.ok(ices[ices.length - 1] > 0.4, `${ices}`);
  ices.reduce((sooner, later) => {
    assert.ok(later <= sooner * (1 + 1e-9), `${ices}`);
    return later;
  });
};

test("a near icy moon of a giant read soon after its birth never has less ice than one read later", () => {
  keepsItsIce(icesOfNearMoon(1.15));
});

test("a near icy moon born 0.2 million years sooner never has less ice read soon than later either", () => {
  keepsItsIce(icesOfNearMoon(1.1));
});

test("a planet turns alone until its heaviest moon is born late, and gives it its spin from then on", () => {
  const mass = 0.055 * EARTH_MASS;
  const dry = { kept: 0, iron: 0.3, redox: 0.5, vigor: 0.7 };
  const done = 0.06 * GIGAYEAR;
  const late = 2 * GIGAYEAR;
  const own = { orbit: 1.5e7, mass: 0.0123 * mass, stretch: 0, begun: late };
  const laid = (moons: GivenMoon[]) => {
    const told = { ...madeOf(mass, dry), free: 8 * HOUR };
    const planet = {
      orbit: 0.9 * ASTRONOMICAL_UNIT,
      mass,
      tilt: 0,
      done,
      begun: done,
      told,
      moons,
    };
    const star = { mass: SUN_MASS, vigor: 0.5, luck: 0.5, freed: done };
    const layout = { star, cloud: cloudOf(1), prime: AGE, zones: [{ planets: [planet] }] };
    const system = tracedSystem(1, { star: null, age: AGE, layout });
    return { spin: spinFor(system, system.bodies[1].name), day: system.bodies[1].physics.day };
  };
  const alone = laid([]);
  const { spin, day } = laid([{ ...own, told: madeOf(own.mass, dry) }]);
  const turnOf = (time: number) => (spin === null ? Number.NaN : (2 * Math.PI) / spin.rate(time));
  const turns = [done, late / 2, 0.999 * late].map(turnOf);
  assert.ok(
    turns.every((turn, at) => at === 0 || turn > turns[at - 1]),
    `${turns}`,
  );
  assert.ok(turns[2] < alone.day && turns[2] > 8 * HOUR, `${turns[2]} ${alone.day}`);
  assert.ok(turnOf(1.01 * late) > 1.2 * turns[2] && day > 2 * alone.day, `${day} ${alone.day}`);
});

test("a planet told when life is planted keeps that life once strikes have hurt it, and one told never has none", () => {
  const mass = EARTH_MASS;
  const since = 1.5 * GIGAYEAR;
  const make = { kept: 7e-4, iron: 0.325, redox: 3.5, vigor: 0.7 };
  const laid = (planted: Planted) => {
    const told = { ...madeOf(mass, make), free: DAY, planted };
    const zones = [{ planets: [{ orbit: ASTRONOMICAL_UNIT, mass, tilt: 0.4, told, moons: [] }] }];
    const layout = { star: { mass: SUN_MASS, vigor: 0.5, luck: 0.5 }, cloud: cloudOf(1), zones };
    return sketchSystem(1, { star: null, age: AGE, layout }).bodies[1].physics;
  };
  const never = Number.POSITIVE_INFINITY;
  const { biota, vent, radius } = laid({ since, oxygenic: 2 * since });
  assert.ok(
    vent?.past.some((step) => woundOf(step, radius) !== null),
    "no strike hurts it",
  );
  assert.deepEqual([biota?.since, biota?.oxygenic, biota?.origins], [since, 2 * since, 1]);
  const lifeless = laid({ since: never, oxygenic: never }).biota;
  assert.deepEqual([lifeless?.since, lifeless?.origins], [null, 0]);
});

test("what a given system does not tell is drawn by the seed", () => {
  const laid = (seed: number) => sketchSystem(seed, { star: null, age: AGE, layout: SMALL }).bodies;
  const [one, other] = [laid(1), laid(2)];
  assert.notDeepEqual(other[1].physics.vigor, one[1].physics.vigor);
  assert.ok(close(other[1].physics.mass, one[1].physics.mass), `${other[1].physics.mass}`);
});
