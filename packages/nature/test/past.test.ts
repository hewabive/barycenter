import assert from "node:assert/strict";
import { test } from "node:test";
import { turnedMean } from "../src/bands.ts";
import type { GivenSystem } from "../src/given.ts";
import { airlessHeat, calmOf, warmthOf } from "../src/heat.ts";
import { sketchSystem } from "../src/index.ts";
import { radiusOf, turningOf, wrapped } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  BRIGHT_ROCK,
  DAY,
  EARTH_MASS,
  GIGAYEAR,
  gravityOf,
  heldHeat,
  ICY_SHARE,
  JUPITER_MASS,
  READ_MOST,
  SUN_MASS,
  starborn,
  steamedGround,
  steamTipping,
  YEAR,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { orbitThen } from "../src/system.ts";
import { pullsOf } from "../src/tides.ts";
import { SWITCHING, TRIM_DIGITS, trim } from "../src/trims.ts";
import {
  GASES,
  type Impacts,
  type Passage,
  type Physics,
  type Pull,
  type Surface,
} from "../src/types.ts";
import { iceAlbedo } from "../src/whiteness.ts";
import { inThree, partedAt, type ReadTwice, toldOf } from "./pasts.ts";
import { madeAnew, partsOf, sketched } from "./systems.ts";
import {
  COLLIDED,
  DRY_MOONS,
  FROZEN_LATE,
  GATHERED,
  GATHERED_BESIDE,
  grownAs,
  ICE_GIANT_MOONS,
  LEANING_GIANT,
  LIT_NIGHT,
  LOSING_WATER,
  laidAs,
  planetOf,
  REGATHERED,
  RETURNING,
  ROUND_TWINS,
  ROUNDED_BY_DWARF,
  ROUNDED_MOONS,
  SHEDDING_BESIDE,
  SHEDDING_EARLY,
  SLOWED,
  SLOWED_BY_MOON,
  SMALL_MOONS,
  STEAM_HELD,
  THROWN_WITH_MOONS,
  type Torn,
  tornMoons,
  WARM_MOONS,
  type World,
} from "./worlds.ts";

type Reads = [of: number | World, ages: number[], what: string];

type Happened = (reads: Sketched[]) => boolean;

const passed =
  (kind: Passage["kind"]): Happened =>
  (reads) => {
    const [first, last] = [reads[0], reads[reads.length - 1]].map(({ bodies }) =>
      bodies.some(({ passages }) => passages.some((one) => one.kind === kind)),
    );
    return !first && last;
  };

const shedAgain: Happened = (reads) => {
  const [first, last] = [reads[0], reads[reads.length - 1]].map(
    ({ bodies }) =>
      bodies.filter(({ passages }) => passages.some(({ kind }) => kind === "shed")).length,
  );
  return first === 1 && last === 2;
};

const roundsMoon: Happened = (reads) => {
  const [first, last] = [reads[0], reads[reads.length - 1]].map(
    ({ bodies }) => bodies.find(({ parent }) => parent === 1)?.physics,
  );
  const { laid = 0, stretch = Number.NaN } = last ?? {};
  return stretch < 0.5 * laid && stretch < (first?.stretch ?? 0);
};

const READS: [world: World, ages: number[], what: string, happened: Happened][] = [
  [SHEDDING_BESIDE, [3, 7], "a companion that sheds its envelope between", passed("shed")],
  [SHEDDING_EARLY, [1.2, 4.97], "a companion that sheds its envelope between", shedAgain],
  [ROUNDED_BY_DWARF[0], [3, 9, 12.5], "a moon whose path tides round", roundsMoon],
  [ROUNDED_BY_DWARF[1], [1, 5], "a moon whose path tides round", roundsMoon],
  [ROUND_TWINS, [5, 10], "a pair that passes gas between", passed("gave")],
  [
    FROZEN_LATE,
    [2, 8],
    "a planet in 3:2 that leaves it between",
    ([first, last]) => first.bodies[1].physics.lock === 1.5 && last.bodies[1].physics.lock === 1,
  ],
  [
    GATHERED_BESIDE,
    [0.2, 1, 5],
    "a moon a ring gathered",
    ([first]) => first.bodies.some(({ gathered }) => gathered !== null),
  ],
  [
    WARM_MOONS,
    [0.3, 1, 2, 4, 6, 8],
    "moons whose paths round between",
    ([first, last]) => {
      const moons = first.bodies.flatMap(({ parent }, at) => (parent === 1 ? [at] : []));
      const stretched = ({ bodies }: Sketched) => moons.map((at) => bodies[at].physics.stretch);
      const [young, old] = [first, last].map(stretched);
      return moons.length === 5 && young.some((stretch, at) => old[at] < 0.7 * stretch);
    },
  ],
  [
    SLOWED,
    [1, 3, 8],
    "a planet its star slows",
    ([first, , last]) => last.bodies[2].physics.day > 1.5 * first.bodies[2].physics.day,
  ],
  [
    SLOWED_BY_MOON,
    [0.3, 2, 6],
    "a planet slowed to the month of its moon",
    ([first, , last]) => {
      const heldIn = ({ bodies: [, planet, moon] }: Sketched) =>
        planet.physics.day === moon.physics.year;
      return !heldIn(first) && heldIn(last);
    },
  ],
];

const WATT = 1;
const ROUND = 1e-12;
const DIGIT = 1e-5;

const close = (one: number, other: number) =>
  Math.abs(one - other) <= 1e-4 * Math.max(Math.abs(one), Math.abs(other));
const near = (one: number, other: number) =>
  Math.abs(one - other) <= 1e-2 * Math.max(Math.abs(one), Math.abs(other));

const DRIFTING: string[] = [];

type Sketched = ReturnType<typeof sketched>;

const pastOf = (physics: Physics): Surface[] =>
  partsOf(physics).flatMap(({ vent }) => vent?.past ?? []);

const pastHeld = (
  named: string,
  body: Sketched["bodies"][number],
  later: Pick<Sketched, "bodies">[],
  until = body.physics.age,
) => {
  let held = 0;
  const past = pastOf(body.physics).filter(({ since }) => since < until);
  for (const read of later) {
    const other = read.bodies.find(({ name }) => name === body.name);
    const again = other === undefined ? [] : pastOf(other.physics);
    if (again.length === 0) {
      continue;
    }
    for (const [at, surface] of past.entries()) {
      const label = `${named} at ${surface.since / GIGAYEAR}`;
      const beside = past.slice(0, at).filter(({ since }) => since === surface.since).length;
      const same = again.filter(({ since }) => since === surface.since)[beside];
      assert.ok(same !== undefined, `${label} is missing`);
      assert.equal(same.sea, surface.sea, label);
      assert.equal(same.facing, surface.facing, label);
      assert.equal(same.cycling, surface.cycling, `${label} cycling`);
      const keys = [
        "heat",
        "air",
        "water",
        "held",
        "open",
        "wet",
        "flooded",
        "ice",
        "cold",
        "warm",
        "low",
        "high",
        "salt",
      ] as const;
      for (const key of keys) {
        assert.ok(close(same[key], surface[key]), `${label} ${key} ${same[key]}`);
      }
      const read = [
        "light",
        "hue",
        "weathered",
        "altered",
        "reducing",
        "freeing",
        "flow",
        "melt",
      ] as const;
      for (const key of read) {
        const one = surface[key];
        const other = same[key];
        assert.ok(one !== undefined && other !== undefined, `${label} ${key}`);
        assert.ok(one === other || close(one, other), `${label} ${key} ${other} ${one}`);
      }
      const gases = surface.gases ?? [];
      assert.equal(same.gases?.length, gases.length, `${label} gases`);
      gases.forEach((share, at) => {
        const other = same.gases?.[at] ?? Number.NaN;
        assert.ok(share === other || close(share, other), `${label} gas ${at} ${other} ${share}`);
      });
      const lit = surface.ultraviolet;
      const seen = same.ultraviolet;
      assert.ok(lit !== undefined && seen !== undefined, `${label} ultraviolet`);
      for (const band of ["hard", "far", "c", "b", "a"] as const) {
        assert.ok(near(seen[band], lit[band]), `${label} ${band}`);
      }
      lit.flares.forEach((rate, at) => {
        assert.ok(near(seen.flares[at], rate), `${label} flares ${rate}`);
      });
      for (const key of ["thrown", "struck"] as const) {
        const one = surface[key];
        const other = same[key];
        assert.ok(one !== undefined && other !== undefined, `${label} ${key}`);
        assert.ok(one === other || close(one, other), `${label} ${key} ${other} ${one}`);
      }
      for (const spans of ["edges", "snow"] as const) {
        assert.equal(same[spans].length, surface[spans].length, `${label} ${spans}`);
        same[spans].forEach((edge, at) => {
          assert.ok(close(edge, surface[spans][at]), `${label} ${spans} ${edge}`);
        });
      }
      assert.equal(same.stores.length, surface.stores.length, `${label} stores`);
      surface.stores.forEach((store, at) => {
        const other = same.stores[at];
        assert.ok(other.gas === store.gas && other.phase === store.phase, `${label} stores`);
        assert.ok(close(other.column, store.column), `${label} ${store.gas} ${store.column}`);
        assert.ok(close(other.cover, store.cover), `${label} ${store.gas} ${store.cover}`);
      });
      held += 1;
    }
  }
  return held;
};

const firstSpeed = ({ speed, before }: Impacts) => before?.speed ?? speed;

const readsAlike = (
  [of, ages, what]: Reads,
  star: number | null = null,
  happened: Happened = () => true,
): number => {
  const named = typeof of === "number" ? `${of}` : of.label;
  const reads = ages.map((age) =>
    typeof of === "number"
      ? sketched(of, { star, age: age * GIGAYEAR })
      : laidAs(of, age * GIGAYEAR),
  );
  assert.ok(happened(reads), `${named}: ${what} is not seen`);
  const [first, ...later] = reads;
  let struckBodies = 0;
  let kept = 0;
  for (const body of first.bodies) {
    const struck = body.physics.impacts;
    for (const read of later) {
      const later = read.bodies.find((other) => other.name === body.name)?.physics;
      const again = later?.impacts;
      if (struck === undefined || again === undefined || madeAnew(body.physics, later)) {
        continue;
      }
      const label = `${named}, ${what}: ${body.name}`;
      assert.ok(
        again.since === struck.since ||
          (struck.since === Number.POSITIVE_INFINITY && again.since > body.physics.age),
        `${label} since ${again.since} ${struck.since}`,
      );
      assert.ok(close(firstSpeed(again), firstSpeed(struck)), `${label} speed`);
      for (const key of ["boiled", "scorched", "sterile"] as const) {
        const then = again[key];
        const now = struck[key];
        assert.ok(
          (then !== null && then > body.physics.age) || then === now,
          `${label} ${key} ${then} ${now}`,
        );
      }
      assert.ok(again.craters >= struck.craters && again.thrown >= struck.thrown, label);
      struckBodies += 1;
    }
    if (!DRIFTING.includes(`${named} ${body.name}`)) {
      kept += pastHeld(`${named}, ${what}: ${body.name}`, body, later);
    }
  }
  assert.ok(kept > 40, `${named} kept ${kept}`);
  return struckBodies;
};

test("the past a body keeps, with its bands of climate, is the same at whatever age its system is read", async (t) => {
  let struckBodies = 0;
  for (const [world, ages, what, happened] of READS) {
    await t.test(`${world.label}, ${what}`, () => {
      struckBodies += readsAlike([world, ages, what], null, happened);
    });
  }
  assert.ok(struckBodies > 40, `${struckBodies} bodies keep the impacts of their past`);
});

const ONE_PAST_SEEDS = Array.from({ length: 40 }, (_, at) => at + 1);
const LATE_PARTED = 3;
const GROWING_TODO =
  "a planet read while it grows is walked whole as the body it is at its age, so at 8 million years, with 0.4 of its mass, the heat out of its rock is 0.323 W/m2 at 0.18 million years where a later read tells 0.280: issue #706, water.md W1";

let readTwice: Promise<ReadTwice[]> | null = null;
const readTwiceBy = () => {
  readTwice ??= inThree<ReadTwice>("readTwiceOf", ONE_PAST_SEEDS);
  return readTwice;
};

test("a body read at three ages, none before its first stage ends, keeps one past up to the step that holds the younger age, and nearly every body in that step too", async (t) => {
  let held = 0;
  const late = new Set<string>();
  for (const { asked: seed, twice } of await readTwiceBy()) {
    await t.test(`seed ${seed}`, () => {
      for (const { label, name, before, parted } of twice) {
        assert.deepEqual(before, [], label);
        if (parted) {
          late.add(`seed ${seed}, ${name}`);
        }
        held += 1;
      }
    });
  }
  assert.ok(held > 0, "no past is read twice");
  assert.ok(late.size <= LATE_PARTED, `part in the last step: ${[...late].join("; ")}`);
});

test("a planet that waits for its last blow has the past it is later told to have had, sea, strikes and life, and begins life anew after each blow", () => {
  const MEGAYEAR = 1e6 * YEAR;
  const levels = [
    { time: 3 * MEGAYEAR, mass: 0.3, gas: 1 },
    { time: 40 * MEGAYEAR, mass: 0.7, gas: 1 },
    { time: 3 * GIGAYEAR, mass: 1, gas: 1 },
  ];
  const planet = {
    orbit: 1.05 * ASTRONOMICAL_UNIT,
    mass: EARTH_MASS,
    made: { gas: 0, water: 5e-4 },
    done: 3 * GIGAYEAR,
    levels,
    moons: [],
  };
  const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
  const readAt = (age: number) => sketchSystem(1, { star: null, age, layout }).bodies[1].physics;
  const last = readAt(4.5 * GIGAYEAR);
  assert.deepEqual(
    last.before?.map(({ done }) => done),
    [levels[0].time, levels[1].time],
  );
  assert.equal(last.remade, levels[2].time);
  const reads = [20 * MEGAYEAR, 39.9 * MEGAYEAR, GIGAYEAR, 2.9 * GIGAYEAR, 3.5 * GIGAYEAR];
  const lives = reads.map((age) => {
    const early = readAt(age);
    const label = `read at ${age / MEGAYEAR} Myr`;
    assert.ok(toldOf(early).length > 30, label);
    assert.deepEqual(partedAt(early, last), [], label);
    const waited = early.before?.length ?? 0;
    assert.deepEqual(early.before ?? [], last.before?.slice(0, waited), label);
    return early.biota?.origins;
  });
  assert.deepEqual([...lives, last.biota?.origins], [1, 1, 2, 2, 3, 3]);
  const [, held] = last.before ?? [];
  const drowned = held.past.at(-1);
  assert.ok(drowned !== undefined && drowned.open > 0 && last.vent !== undefined);
  assert.ok((last.bands?.open ?? 0) > 0 && last.vent.past[0].heat > 1300);
});

test("a planet whose last blow comes long after its gas holds none of the heat of that blow before it: gathering.md", () => {
  const [end, late] = [4e6 * YEAR, 1e8 * YEAR];
  const cases = [
    { earths: 0.5, units: 0.6, from: 2e5, hotter: 2 },
    { earths: 0.01, units: 3, from: 5e5, hotter: 1 },
  ];
  for (const { earths, units, from, hotter } of cases) {
    const grown = grownAs([
      [from, 0.002, 0, units],
      [2e6, 0.6 * earths, 0, units],
      [4e6, earths, 0, units],
    ]);
    const { history, mass } = grown;
    assert.ok(history != null);
    const readAt = (speed: number, age: number) => {
      const struck = (speed * speed) / 8;
      const { orbit, solids, gas } = history;
      const seat = { orbit, stretch: 0, tilt: 0 };
      const blow = { mass, whole: 2 * mass, speed, heat: 0 };
      const mark = { time: late, solids: 2 * solids, gas, from: seat, to: seat, blow };
      const planet = {
        ...grown,
        mass: 2 * mass,
        told: { ...grown.told, struck },
        levels: [
          { time: end, mass: 0.5, gas: 1 },
          { time: late, mass: 1, gas: 1, struck },
        ],
        done: late,
        moons: [],
        history: { ...history, marks: [{ ...mark, joined: history }] },
      };
      const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
      return sketchSystem(1, { star: null, age, layout }).bodies[1].physics;
    };
    const [hard, soft] = [9000, 0];
    for (const age of [end * (1 + 1e-9), 1e7 * YEAR, late * (1 - 1e-9)]) {
      const label = `${earths} Earths at ${age / YEAR} years`;
      assert.deepEqual(readAt(hard, age), readAt(soft, age), label);
    }
    const [struck, spared] = [hard, soft].map((speed) => readAt(speed, late * (1 + 1e-9)));
    assert.ok(struck.heat > hotter * spared.heat, `${struck.heat} and ${spared.heat}`);
  }
});

test("a planet whose first stage ends before the first step of the grid keeps one past at whatever later age it is read, and tells the end of that stage once", () => {
  const MEGAYEAR = 1e6 * YEAR;
  const levels = [
    { time: 0.06 * MEGAYEAR, mass: 0.5, gas: 1 },
    { time: 0.12 * MEGAYEAR, mass: 1, gas: 1 },
  ];
  const planet = {
    orbit: 1.05 * ASTRONOMICAL_UNIT,
    mass: EARTH_MASS,
    made: { gas: 0, water: 5e-4 },
    done: levels[1].time,
    levels,
    moons: [],
  };
  const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
  const readAt = (age: number) => sketchSystem(1, { star: null, age, layout }).bodies[1].physics;
  const [early, later] = [10 * MEGAYEAR, 4.5 * GIGAYEAR].map(readAt);
  const ending = early.before?.[0]?.past.filter(({ since }) => since === levels[1].time) ?? [];
  assert.equal(ending.length, 1);
  assert.deepEqual(partedAt(early, later), []);
});

test("a planet read while it still grows toward its first level keeps the steps a later read tells", {
  todo: GROWING_TODO,
}, () => {
  const MEGAYEAR = 1e6 * YEAR;
  const levels = [
    { time: 12 * MEGAYEAR, mass: 0.6, gas: 1 },
    { time: 30 * MEGAYEAR, mass: 1, gas: 1 },
  ];
  const planet = {
    orbit: 1.05 * ASTRONOMICAL_UNIT,
    mass: EARTH_MASS,
    made: { gas: 0, water: 5e-4 },
    done: levels[1].time,
    levels,
    moons: [],
  };
  const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
  const readAt = (age: number) => sketchSystem(1, { star: null, age, layout }).bodies[1].physics;
  const [growing, grown, later] = [8 * MEGAYEAR, 20 * MEGAYEAR, 4.5 * GIGAYEAR].map(readAt);
  assert.ok(growing.mass < grown.mass && (later.before?.length ?? 0) === 1);
  assert.deepEqual(partedAt(grown, later), []);
  assert.deepEqual(partedAt(growing, later), []);
});

test("a planet that gas wraps in its last stage keeps the strikes it took as bare rock, and is told none since", () => {
  const MEGAYEAR = 1e6 * YEAR;
  const levels = [
    { time: 3 * MEGAYEAR, mass: 0.3, gas: 0 },
    { time: 40 * MEGAYEAR, mass: 0.5, gas: 0 },
    { time: 200 * MEGAYEAR, mass: 1, gas: 1 },
  ];
  const planet = {
    orbit: 1.05 * ASTRONOMICAL_UNIT,
    mass: 2.6 * EARTH_MASS,
    made: { gas: 0.01, water: 5e-4 },
    done: levels[2].time,
    levels,
    moons: [],
  };
  const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
  const readAt = (age: number) => sketchSystem(1, { star: null, age, layout }).bodies[1].physics;
  const [rock, later] = [100 * MEGAYEAR, 4.5 * GIGAYEAR].map(readAt);
  assert.ok(!wrapped(rock) && wrapped(later) && later.before?.length === 2);
  assert.deepEqual(partedAt(rock, later), []);
  assert.ok(toldOf(rock).filter(({ struck }) => (struck ?? 0) > 0).length > 10);
  assert.equal(later.impacts, undefined);
});

test("a made body's past ends at its age, begins a step at its last blow and tells each later blow in the step that holds it", async () => {
  let [ends, blows] = [0, 0];
  for (const { asked: seed, own } of await readTwiceBy()) {
    for (const { name, age, since: struck, past } of own) {
      if (past.length < 2) {
        continue;
      }
      const label = `seed ${seed}, ${name}`;
      const sinces = past.map(({ since }) => since);
      assert.equal(sinces.at(-1), age, label);
      if (struck >= sinces[0] && struck < age) {
        const begun = sinces.find((since) => since >= struck) ?? Number.POSITIVE_INFINITY;
        const joined = begun <= (1 + SWITCHING) * struck;
        assert.ok(joined, `${label}: last blow at ${struck / GIGAYEAR}, step ${begun / GIGAYEAR}`);
        ends += 1;
      }
      for (const [at, { struckAt }] of past.entries()) {
        if (at > 0 && struckAt !== undefined) {
          const held = struckAt > sinces[at - 1] && struckAt <= sinces[at];
          assert.ok(held, `${label}: ${struckAt} in ${sinces[at - 1]} to ${sinces[at]}`);
          blows += 1;
        }
      }
    }
  }
  assert.ok(ends > 10 && blows > 100, `${ends} last blows and ${blows} later ones`);
});

test("the past of a body that loses water between two reads is the same at either", async (t) => {
  const waterOf = ({ ice, mass }: Physics) => ice * mass;
  for (const world of LOSING_WATER) {
    const { label } = world;
    await t.test(label, () => {
      const body = planetOf(laidAs(world));
      const later = laidAs(world, 8 * GIGAYEAR);
      const [had, has] = [body, planetOf(later)].map(({ physics }) => waterOf(physics));
      assert.ok(has < (1 - 1e-3) * had, `${label} had ${had} kg of water and has ${has}`);
      assert.ok(pastHeld(label, body, [later]) > 0);
    });
  }
});

const TOLD_WITHIN = 0.5 * 10 ** (1 - TRIM_DIGITS);

test("a moon a ring gathers is one body from its gathering on, once lost is lost for good, and is followed by one of a later turn", async (t) => {
  for (const [world, ages] of REGATHERED) {
    await t.test(world.label, () => {
      const gathered = new Map<string, { born: number; since: number }>();
      const lost = new Set<string>();
      const turns: number[] = [];
      for (const age of ages.map((each) => each * GIGAYEAR)) {
        const now = laidAs(world, age).bodies.filter((body) => body.gathered !== null);
        for (const { name, gathered: told } of now) {
          const since = told?.since ?? 0;
          const born = age - since;
          const first = gathered.get(name) ?? { born, since };
          assert.ok(!lost.has(name), `${name} is back at ${age / GIGAYEAR}`);
          assert.ok(
            Math.abs(first.born - born) <= TOLD_WITHIN * (first.since + since),
            `${name} gathered at ${born}, before at ${first.born}`,
          );
          if (!gathered.has(name)) {
            turns.push(told?.turn ?? 0);
          }
          gathered.set(name, first);
        }
        for (const name of gathered.keys()) {
          if (!now.some((body) => body.name === name)) {
            lost.add(name);
          }
        }
      }
      assert.ok(gathered.size > 1 && lost.size > 0, `${gathered.size} moons, ${lost.size} lost`);
      assert.ok(turns[0] >= 1, `${turns}`);
      assert.ok(
        turns.slice(1).every((turn, at) => turn > turns[at]),
        `turns ${turns}`,
      );
    });
  }
});

test("a moon a ring gathered has no past from before it was gathered", () => {
  for (const age of [GATHERED.age, 0.7 * GIGAYEAR]) {
    const { bodies } = laidAs(GATHERED, age);
    const body = bodies.find(({ gathered }) => gathered !== null);
    const past = body?.physics.vent?.past ?? [];
    const label = `${GATHERED.label} at ${age / GIGAYEAR}`;
    assert.ok(body !== undefined && body.gathered !== null && past.length > 1, label);
    const born = body.physics.age - body.gathered.since;
    const [before] = bodies[body.parent ?? 0].physics.vent?.past ?? [];
    assert.ok(before.since < 0.9 * born, `${label}: its planet has no longer past`);
    assert.ok(past[0].since > (1 - 1e-4) * born, `${label}: before it was gathered`);
  }
});

test("a moon torn from its planet keeps the impacts of its years there, whatever age it is read at", async (t) => {
  for (const { world, moon, label } of tornMoons()) {
    await t.test(label, () => {
      const { age } = moon.physics;
      const since = moon.freed?.since ?? 0;
      const freed = age - since;
      const read = (then: number) => {
        const { bodies } = laidAs(world, then);
        const body = bodies.find(({ name }) => name === moon.name);
        const impacts = body?.physics.impacts;
        assert.ok(body !== undefined && impacts !== undefined, `at ${then / GIGAYEAR}`);
        return { body, impacts };
      };
      const held = read(freed * (1 - 1e-4));
      assert.equal(held.body.freed, null);
      assert.equal(held.impacts.before, undefined);
      const later = [freed * (1 + 1e-4), freed + since / 2, age].map(read);
      for (const { body, impacts } of later) {
        assert.ok(body.freed !== null);
        const { before } = impacts;
        assert.ok(before !== undefined && close(before.until, freed), `${before?.until} ${freed}`);
        assert.equal(before.speed, held.impacts.speed);
        assert.ok(impacts.speed < before.speed, `${impacts.speed} ${before.speed}`);
      }
      const [{ impacts: first }] = later;
      assert.ok(near(first.craters, held.impacts.craters), `${first.craters}`);
      assert.ok(near(first.thrown, held.impacts.thrown), `${first.thrown}`);
      for (const [one, other] of later.slice(1).map((next, at) => [later[at], next])) {
        assert.ok(other.impacts.craters >= one.impacts.craters);
        assert.ok(other.impacts.thrown >= one.impacts.thrown);
      }
    });
  }
});

const tornReads = ({ world, moon }: Torn) => {
  const { age } = moon.physics;
  const since = moon.freed?.since ?? 0;
  const freed = age - since;
  const read = (then: number) => {
    const { bodies } = laidAs(world, then);
    const body = bodies.find(({ name }) => name === moon.name);
    assert.ok(body !== undefined, `at ${then / GIGAYEAR}`);
    return body;
  };
  const later = [freed * (1 + 1e-4), freed + since / 2, age].map((then) => ({
    bodies: [read(then)],
  }));
  return { held: read(freed * (1 - 1e-4)), later };
};

test("a moon torn from its planet keeps each step it had there", async (t) => {
  for (const torn of tornMoons()) {
    await t.test(torn.label, () => {
      const { held, later } = tornReads(torn);
      assert.ok(pastHeld(torn.label, held, later) > 20);
    });
  }
});

test("a moon torn from its planet keeps the layers its growth sorted: satellites.md", () => {
  let sorted = 0;
  for (const world of THROWN_WITH_MOONS) {
    const [held, loose] = [1 - 1e-4, 1 + 1e-4].map((part) => laidAs(world, part * COLLIDED));
    for (const { name, freed, physics } of loose.bodies) {
      const before = held.bodies.find((body) => body.name === name)?.physics;
      if (freed === null || before === undefined) {
        continue;
      }
      const label = `${world.label}: ${name}`;
      for (const part of ["core", "metal", "rock", "ice"] as const) {
        const [kept, had] = [physics, before].map(({ parting }) => parting?.[part] ?? null);
        const gap = kept === null || had === null ? Number(kept !== had) : Math.abs(kept - had);
        assert.ok(gap < 1e-3, `${label}: its ${part} goes from ${had} to ${kept}`);
      }
      const [now, then] = [physics, before].map(turningOf);
      assert.ok(Math.abs(now / then - 1) < 1e-3, `${label}: its inertia from ${then} to ${now}`);
      sorted += before.parting === undefined ? 0 : 1;
    }
  }
  assert.ok(sorted > 3, `${sorted} moons of sorted layers were torn away`);
});

test("a moon laid on a stretched orbit has one past of its years by its planet, read before it is torn away or after", async (t) => {
  const moons = tornMoons(0.1);
  assert.ok(moons.length > 0, "no moon is torn away");
  for (const torn of moons) {
    const { held, later } = tornReads(torn);
    const todo =
      held.physics.pulls === undefined
        ? undefined
        : "read after, its past leaves out the tides it had by its planet, so 20 to 26 of its steps part, issue #757";
    await t.test(torn.label, { todo }, () => {
      assert.ok(toldOf(held.physics).length > 20);
      const parted = later.map(({ bodies: [body] }) => partedAt(held.physics, body.physics));
      assert.deepEqual(parted, [[], [], []]);
    });
  }
});

const MOONED: World[] = [
  ROUNDED_MOONS,
  WARM_MOONS,
  SMALL_MOONS,
  DRY_MOONS,
  ICE_GIANT_MOONS,
  LEANING_GIANT,
  GATHERED_BESIDE,
  RETURNING,
];

test("every moon stands where it stood at a time, whatever age its system is read at", () => {
  const seen = { moons: 0, moved: 0, gathered: 0 };
  for (const world of MOONED) {
    for (const time of [world.age, 0.5 * GIGAYEAR]) {
      const now = laidAs(world, time);
      const later = [2 * time, 10 * GIGAYEAR]
        .filter((age) => age > time)
        .map((age) => laidAs(world, age));
      for (const body of now.bodies) {
        const host = body.parent === null ? null : now.bodies[body.parent];
        if (host === null || starborn(host.physics)) {
          continue;
        }
        for (const system of [now, ...later]) {
          const then = orbitThen(system, body.name, time);
          const label = `${world.label}: ${body.name} at ${time / GIGAYEAR}`;
          assert.ok(then !== null && close(then, body.physics.orbit), `${label}: ${then}`);
        }
        const last = later.at(-1)?.bodies.find(({ name }) => name === body.name);
        seen.moons += 1;
        seen.moved += last !== undefined && !close(last.physics.orbit, body.physics.orbit) ? 1 : 0;
        seen.gathered += body.gathered === null ? 0 : 1;
      }
    }
  }
  assert.ok(seen.moons > 60, `${seen.moons} moons`);
  assert.ok(seen.moved > 0 && seen.gathered > 1, `${seen.moved} moved, ${seen.gathered} gathered`);
});

const HEATED: World[] = [
  ROUNDED_MOONS,
  WARM_MOONS,
  SMALL_MOONS,
  DRY_MOONS,
  ...STEAM_HELD,
  FROZEN_LATE,
];

const TIDE_TODO: Record<string, string> = {
  "with ice, no past and other air at a read":
    "a held body that keeps no past and has other air than steam at one read is followed on the ground of that read, so a given icy moon of 0.02 Earths, under 544 Pa at 0.5 billion years and with no air at 10, is given 1107 TW at 2.4 million years read at the one and 933 read at the other: issue #184, rock.md",
};

const ROCK_TODO: Record<string, string> = {
  "with ice, no past and other air at a read":
    "followed on the ground of the read, the rock of a given icy moon of 0.02 Earths gives off 8.7 W/m2 at 2.4 million years read at 0.5 billion years and 3.5 read at 10: issue #184, rock.md",
  "with none and other air at a read":
    "a held body that keeps no past and has other air than steam at one read is followed under the air and the ground of that read, so the rock of a given dry moon of 0.1 Earths, under 1230 Pa, gives off 1.65 W/m2 at 2.4 million years read at 2 billion years and 1.49 read at 10: issue #184, rock.md",
};

const steaming = (pull: Pull | undefined) =>
  pull?.steamed !== undefined && (pull.water ?? 0) > (pull.held ?? 0);

const tabled = ({ air, age, pulls = [], vent }: Physics) =>
  !vent?.past.length && (air === 0 || steaming(pulls.findLast(({ since }) => since <= age)));

test("the heat and the stretch of every held moon at a time are the same whatever age its system is read at", async (t) => {
  type Read = ReturnType<typeof sketched>;
  type Era = NonNullable<ReturnType<typeof warmthOf>>["past"][number];
  const held: {
    label: string;
    body: Read["bodies"][number];
    eras: Era[];
    again: Read["bodies"][number];
    system: Read;
  }[] = [];
  let moons = 0;
  for (const world of HEATED) {
    for (const time of [world.age, 0.5 * GIGAYEAR]) {
      const read = (age: number) => laidAs(world, age);
      const now = read(time);
      const later = [2 * time, 10 * GIGAYEAR].filter((age) => age > time).map(read);
      for (const body of now.bodies) {
        const { pulls } = body.physics;
        if (pulls === undefined || body.parent === null) {
          continue;
        }
        const label = `${world.label}: ${body.name} read at ${time / GIGAYEAR}`;
        const eras = (warmthOf(body.physics, now.bodies[body.parent].physics)?.past ?? []).filter(
          (era) => era.time < time * (1 - 1e-9),
        );
        for (const system of later) {
          const again = system.bodies.find((other) => other.name === body.name);
          if (
            again === undefined ||
            again.parent === null ||
            madeAnew(body.physics, again.physics)
          ) {
            continue;
          }
          held.push({ label, body, eras, again, system });
        }
        moons += 1;
      }
    }
  }
  const steps = held.reduce((sum, { eras }) => sum + eras.length, 0);
  assert.ok(moons > 30, `${moons} moons`);
  assert.ok(steps > 1000, `${steps} steps`);
  await t.test("their pulls", () => {
    for (const { label, body, again } of held) {
      const { pulls = [] } = body.physics;
      const kept = again.physics.pulls ?? [];
      assert.deepEqual(
        kept.slice(0, pulls.length).map(({ water, held, ...pull }) => pull),
        pulls.map(({ water, held, ...pull }) => pull),
        `${label}: its tidal past`,
      );
    }
  });
  const gapOf = (one: number, other: number, least: number) => {
    const most = Math.max(Math.abs(one), Math.abs(other));
    return most < least ? 0 : Math.abs(one - other) / most;
  };
  const gaps = held.map(({ label, body, eras, again, system }) => {
    const then = warmthOf(again.physics, system.bodies[again.parent ?? 0].physics)?.past ?? [];
    const [now, later] = [body.physics, again.physics];
    const bound = later.mass === now.mass && later.ice === now.ice ? 1e-4 : 2e-4;
    const peak = Math.max(...eras.map(({ tide }) => tide));
    const apart = eras.map((era) => {
      const same = then.find((other) => other.time === era.time);
      if (same === undefined) {
        return { gap: Number.POSITIVE_INFINITY, told: `${label}: ${era.time / GIGAYEAR} missing` };
      }
      const tide = Math.max(same.tide, era.tide);
      const spent = tide < WATT;
      const folds = spent ? 0 : Math.max(0, Math.log(peak / tide));
      return {
        gap:
          Math.max(
            gapOf(same.tide, era.tide, WATT),
            gapOf(same.stretch, era.stretch, spent ? ROUND : 0),
          ) /
          (bound + DIGIT * folds),
        told: `${label}: at ${era.time / GIGAYEAR} heat ${same.tide} ${era.tide}, stretch ${same.stretch} ${era.stretch}`,
      };
    });
    const kind = now.vent?.past.length
      ? "with a past"
      : [now, later].every(tabled)
        ? "with none and no air but steam"
        : now.ice > 0
          ? "with ice, no past and other air at a read"
          : "with none and other air at a read";
    const flows = eras.map((era) => {
      const same = then.find((other) => other.time === era.time);
      return {
        gap: same === undefined ? Number.POSITIVE_INFINITY : gapOf(same.flow, era.flow, 0),
        told: `${label}: at ${era.time / GIGAYEAR} its rock gives ${same?.flow} ${era.flow}`,
      };
    });
    return { kind, apart, flows };
  });
  const drained = held.filter(({ body, again }) => again.physics.ice < 0.9 * body.physics.ice);
  assert.ok(drained.length > 0, "a moon that loses water between its reads");
  const widest = (list: { gap: number; told: string }[]) =>
    list.reduce((most, one) => (one.gap > most.gap ? one : most), { gap: 0, told: "" });
  for (const [kind, least] of [
    ["with a past", 5],
    ["with none and no air but steam", 30],
    ["with ice, no past and other air at a read", 5],
    ["with none and other air at a read", 5],
  ] as const) {
    const reads = gaps.filter((one) => one.kind === kind && one.apart.length > 0);
    assert.ok(reads.length > least, `${reads.length} reads of held moons ${kind}`);
    await t.test(`held moons ${kind}`, { todo: TIDE_TODO[kind] }, () => {
      const { gap, told } = widest(reads.flatMap(({ apart }) => apart));
      assert.ok(gap <= 1, `${gap} of the bound, ${told}`);
    });
    if (kind !== "with a past") {
      const todo = ROCK_TODO[kind];
      await t.test(`the heat out of the rock of held moons ${kind}`, { todo }, () => {
        const { gap, told } = widest(reads.flatMap(({ flows }) => flows));
        assert.ok(gap <= 1e-3, `${gap}, ${told}`);
      });
    }
  }
});

test("the tide of a held moon that keeps a past of its own is the same at a time whatever age its system is read at", async (t) => {
  const [now, later] = [0.5 * GIGAYEAR, 10 * GIGAYEAR].map((age) => laidAs(WARM_MOONS, age));
  const moons = now.bodies.filter(
    ({ parent, physics }) =>
      parent !== null && !starborn(now.bodies[parent].physics) && physics.pulls,
  );
  assert.equal(moons.length, 5, WARM_MOONS.label);
  let kneaded = 0;
  for (const moon of moons) {
    const again = later.bodies.find(({ name }) => name === moon.name);
    assert.ok(moon.parent !== null && again?.parent != null, moon.name);
    assert.ok((moon.physics.vent?.past.length ?? 0) > 1, `${moon.name} keeps no past of its own`);
    const past = warmthOf(moon.physics, now.bodies[moon.parent].physics)?.past ?? [];
    const then = warmthOf(again.physics, later.bodies[again.parent].physics)?.past ?? [];
    const eras = past.filter((era) => era.time < 0.5 * GIGAYEAR * (1 - 1e-9));
    assert.ok(eras.length > 0, moon.name);
    kneaded += eras.some(({ tide }) => tide > WATT) ? 1 : 0;
    const earths = Number((moon.physics.mass / EARTH_MASS).toPrecision(2));
    await t.test(`the moon of ${earths} Earths`, () => {
      for (const era of eras) {
        const same = then.find((other) => other.time === era.time);
        assert.ok(same !== undefined, `${era.time / GIGAYEAR} missing`);
        const spent = Math.max(same.tide, era.tide) < WATT;
        const stretched =
          (spent && Math.max(same.stretch, era.stretch) < ROUND) ||
          close(same.stretch, era.stretch);
        assert.ok(
          (spent || close(same.tide, era.tide)) && stretched,
          `${era.time / GIGAYEAR}: ${same.tide} ${era.tide}, ${same.stretch} ${era.stretch}`,
        );
      }
    });
  }
  assert.ok(kneaded > 3, `${kneaded} of them kneaded`);
});

const surfaceOf = (physics: Physics): Surface => ({
  open: 0,
  wet: 0,
  flooded: 0,
  ice: 0,
  cold: physics.heat,
  warm: physics.heat,
  low: physics.heat,
  high: physics.heat,
  edges: [],
  snow: [],
  bare: [],
  salt: 0,
  facing: false,
  stores: [],
  ...(physics.bands ?? {}),
  since: 0,
  heat: physics.heat,
  sea: false,
  air: physics.air,
  water: physics.ice * physics.mass,
  held: 0,
  gases: physics.gases,
});

const LIGHT_GROWN = 0.05;
const LIGHT_KEPT = 0.01;
const KIND_SEEDS = 60;

const lightThen = (seed: number, name: string, age: number): number =>
  sketched(seed, { star: null, age }).bodies.find((body) => body.name === name)?.physics.light ??
  Number.NaN;

const nowAndBefore = (physics: Physics, host: Physics | null) => {
  const warmth = warmthOf(physics, host);
  if (warmth === null) {
    return null;
  }
  const now = surfaceOf(physics);
  const power = warmth.flow * 4 * Math.PI * physics.radius ** 2;
  return calmOf(physics, now)(physics.age * (1 - 1e-9), undefined, power);
};

const FACED_ICE =
  "the table of its past is of bare rock, its ground of now of ice whose vapor warms the night, 128 K beside 173: issue #710, rock.md";

test("the ground of a given body of ice without air, one face to its red dwarf, that keeps no past runs into the one it has now", {
  todo: FACED_ICE,
}, () => {
  const planet = {
    orbit: 0.12 * ASTRONOMICAL_UNIT,
    mass: 0.091 * EARTH_MASS,
    made: { gas: 0, water: 0.3 },
    done: 1e7 * YEAR,
    moons: [],
  };
  const layout: GivenSystem = { star: { mass: 0.2218 * SUN_MASS }, zones: [{ planets: [planet] }] };
  const [star, body] = sketchSystem(1, { star: null, age: 5 * GIGAYEAR, layout }).bodies;
  const then = nowAndBefore(body.physics, star.physics);
  assert.ok(then !== null && then.air === 0 && body.physics.air === 0 && body.physics.lock === 1);
  assert.ok(Math.abs(then.heat / body.physics.heat - 1) < LIGHT_KEPT, `${then.heat} K`);
});

test("the ground of a body that keeps no past, but for ice with one face to its star, runs into the one it has now, or parts from it by what its light has changed since the last moment it is told at", () => {
  const seen = {
    "under air": 0,
    icy: 0,
    bare: 0,
    "bare with one face to its star": 0,
  };
  const few = () => Object.values(seen).includes(0);
  for (let seed = 1; seed <= KIND_SEEDS && few(); seed++) {
    const { bodies } = sketched(seed, { star: null });
    for (const { name, parent, physics } of bodies) {
      const last = physics.pulls?.findLast(({ since }) => since <= physics.age);
      if (last?.airless === undefined || physics.vent?.past.length || steaming(last)) {
        continue;
      }
      const then = nowAndBefore(physics, parent === null ? null : bodies[parent].physics);
      const icy = physics.air === 0 && physics.ice > ICY_SHARE;
      if (then === null || (icy && last.night !== undefined)) {
        continue;
      }
      const share = then.heat / physics.heat;
      const facing = last.night === undefined ? "" : " with one face to its star";
      const kind = physics.air > 0 ? "under air" : icy ? "icy" : (`bare${facing}` as const);
      const label = `${name} of seed ${seed}, ${kind}: ${then.heat} beside ${physics.heat} K`;
      assert.equal(then.air, physics.air, label);
      if (Math.abs(share - 1) > LIGHT_GROWN) {
        const told = physics.pulls?.findLast(({ since }) => since < physics.age)?.since ?? 0;
        const lit = (lightThen(seed, name, told) / physics.light) ** 0.25;
        assert.ok(Math.abs(share / lit - 1) <= LIGHT_KEPT, `${label}, by its light ${lit}`);
      }
      seen[kind] += 1;
    }
  }
  assert.ok(!few(), JSON.stringify(seen));
});

const DEGREE = Math.PI / 180;
const LEANS = [0, 30, 52, 90];
const FACES = 2_000;
const YEAR_PARTS = 720;
const MEANT = 1e-3;

test("the ground of a given body without air that keeps no past runs into the one its bands have now at every lean of its axis: rock.md", () => {
  for (const [kind, water] of [
    ["ice", 0.4],
    ["rock", 0],
  ] as const) {
    for (const lean of LEANS) {
      const planet = {
        orbit: 20 * ASTRONOMICAL_UNIT,
        mass: 0.001 * EARTH_MASS,
        made: { gas: 0, water },
        done: 1e7 * YEAR,
        tilt: lean * DEGREE,
        moons: [],
      };
      const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
      const [star, body] = sketchSystem(1, { star: null, age: 5 * GIGAYEAR, layout }).bodies;
      const then = nowAndBefore(body.physics, star.physics);
      const label = `${kind} at ${lean} degrees: ${then?.heat} beside ${body.physics.heat} K`;
      assert.ok(Math.abs(body.tilt - lean * DEGREE) < 1e-4, `${label}, leans ${body.tilt}`);
      assert.ok(then !== null && then.air === 0 && body.physics.air === 0, label);
      assert.ok(Math.abs(then.heat / body.physics.heat - 1) < MEANT, label);
    }
  }
});

const yearAt = (line: number, lean: number): number => {
  const breadth = Math.sqrt(1 - line ** 2);
  return Array.from({ length: YEAR_PARTS }, (_, part) => {
    const rise = Math.sin(lean) * Math.sin((2 * Math.PI * (part + 0.5)) / YEAR_PARTS);
    const across = breadth * Math.sqrt(1 - rise ** 2);
    const dusk = Math.acos(Math.max(-1, Math.min(1, -(line * rise) / across)));
    return (4 * (dusk * line * rise + across * Math.sin(dusk))) / Math.PI;
  }).reduce((sum, light) => sum + light / YEAR_PARTS, 0);
};

test("the ground of a body without air is in the mean as hot as the light on each part of it holds that part", () => {
  const [light, hue] = [1361, 5772];
  const meanOver = (part: (line: number) => number) =>
    Array.from({ length: FACES }, (_, step) => (2 * (step + 0.5)) / FACES - 1).reduce(
      (sum, line) => sum + part(line) ** 0.25 / FACES,
      0,
    );
  const upright = (line: number) => (4 / Math.PI) * Math.sqrt(1 - line ** 2);
  const skyOf = (lean: number) => ({
    lean,
    stretch: 0,
    year: YEAR,
    day: DAY,
    facing: false,
    lanterns: [{ share: 1, lean: 0 }],
  });
  const cases = [
    ...LEANS.flatMap((degrees) =>
      [0, 0.5].map((lent) => ({
        said: `turning at ${degrees} degrees`,
        lent,
        turned: turnedMean(skyOf(degrees * DEGREE), lent),
        part: (line: number) => (1 - lent) * yearAt(line, degrees * DEGREE) + lent * upright(line),
      })),
    ),
    ...[0, 0.001, 0.1, 0.5, 0.9, 0.99999, 1].map((lent) => ({
      said: "one face",
      lent,
      turned: null,
      part: (line: number) => 4 * (1 - lent) * Math.max(0, line) + lent,
    })),
  ];
  for (const { said, lent, turned, part } of cases) {
    const mean = meanOver(part);
    for (const frozen of [false, true]) {
      const even = heldHeat((light * (1 - (frozen ? iceAlbedo(hue)[0] : BRIGHT_ROCK))) / 4);
      const share = airlessHeat({ light, hue, lent, turned, frozen, risen: 1 }).airless / even;
      const label = `${said}, ${lent} lent: ${share} beside ${mean}`;
      assert.ok(Math.abs(share / mean - 1) < MEANT, label);
    }
  }
});

test("a moon that locks past the oldest age read has no pulls to walk its heat by, and one that locks before has them to that age and no further: moon-resonances.md", () => {
  const pullAt = (time: number) => ({ orbit: 1e9 + time / YEAR, around: JUPITER_MASS, heat: 1 });
  const marks = [0.95, 2].map((share) => share * READ_MOST);
  const pullsFrom = (from: number) =>
    pullsOf(from, READ_MOST, marks, pullAt, (value) => value).map(({ since }) => since);
  assert.deepEqual(pullsFrom(1.001 * READ_MOST), []);
  const early = pullsFrom(0.9 * READ_MOST);
  assert.equal(early[0], 0.9 * READ_MOST);
  assert.ok(early.includes(marks[0]));
  assert.equal(early.at(-1), READ_MOST);
});

const LIT_FROM = 0.7;
const LIT_APART = 0.02;

test("a body whose night a second star lights has at each row of its table near the ground it has when read then", () => {
  const late = LIT_NIGHT.age / GIGAYEAR;
  const readAt = (age: number) => {
    const found = laidAs(LIT_NIGHT, age * GIGAYEAR).bodies.find(
      ({ physics }) => !starborn(physics),
    )?.physics;
    assert.ok(found, `${LIT_NIGHT.label} at ${age}`);
    return found;
  };
  const body = readAt(late);
  assert.ok(body.air === 0 && body.ice <= ICY_SHARE && !body.vent?.past.length);
  const calm = calmOf(body, surfaceOf(body));
  const ages = (body.pulls ?? [])
    .map(({ since }) => since / GIGAYEAR)
    .filter((age) => age > LIT_FROM && age < late * (1 - DIGIT));
  assert.ok(ages.length > 3, `${ages}`);
  for (const age of ages) {
    const { heat, bands } = readAt(age);
    assert.ok(bands?.facing && bands.cold > heat / 2, `at ${age}: ${bands?.cold}`);
    const then = calm(age * GIGAYEAR).heat;
    assert.ok(Math.abs(then / heat - 1) < LIT_APART, `${age}: ${then} beside ${heat} K`);
  }
});

const DYING = { suns: 2.1, orbit: 15 };
const DYING_READS = [0.82, 10];
const DIMMED = 0.01;
const FLOWS_APART = 1e-3;
const MOON = { orbit: 1.5e8, planet: 1.9, earths: 2.5e-4, born: 1e13 };
const MOON_WATERS = [0.01, 0.1, 0.3, 0.5];
const KNEADED = { heat: 2e11, falls: 0.3 * GIGAYEAR };
const toldAt = (time: number) => KNEADED.heat * Math.exp(-time / KNEADED.falls);

const icyMoonAt = (water: number, age: number): Physics => {
  const around = MOON.planet * EARTH_MASS;
  const kneadedAt = (time: number) => ({ orbit: MOON.orbit, around, heat: toldAt(time) });
  const pulls = pullsOf(MOON.born, age, [], kneadedAt, trim);
  const { earths } = MOON;
  return { ...probeOf({ ...DYING, age, earths, water, tied: true, stretch: 0, pulls }), lock: 1 };
};

test("the past of given icy moons without air is the same read before their star dies and long after", () => {
  for (const water of MOON_WATERS) {
    const reads = DYING_READS.map((age) => {
      const moon = icyMoonAt(water, age * GIGAYEAR);
      const planet = probeOf({ ...DYING, age: moon.age, earths: MOON.planet, water: 0 });
      return { moon, past: warmthOf(moon, planet)?.past ?? [] };
    });
    const [early, late] = reads;
    assert.ok(
      reads.every(({ moon }) => moon.air === 0 && !moon.vent?.past.length),
      `with ${water} of water it holds air`,
    );
    assert.ok(late.moon.light < DIMMED * early.moon.light, `${late.moon.light} W/m² are left`);
    assert.ok(late.moon.ice < 0.5 * early.moon.ice, `${late.moon.ice} of ice outlives its star`);
    let [compared, kneaded] = [0, 0];
    for (const era of early.past) {
      const same = late.past.find(({ time }) => time === era.time);
      if (same === undefined || era.time >= early.moon.age * (1 - DIGIT)) {
        continue;
      }
      compared += 1;
      kneaded = Math.max(kneaded, era.tide / toldAt(era.time));
      const label = `${water} of water at ${era.time / GIGAYEAR}`;
      for (const [key, least] of [
        ["flow", 0],
        ["tide", WATT],
      ] as const) {
        const [left, right] = [era[key], same[key]];
        const most = Math.max(left, right);
        assert.ok(
          most <= least || Math.abs(left - right) <= FLOWS_APART * most,
          `${label}: ${key} ${left}, ${right}`,
        );
      }
    }
    assert.ok(compared > 20, `${compared} moments are read twice`);
    assert.ok(kneaded > 0.5, `its tide gives ${kneaded} of the heat told at most`);
  }
});

const SWUNG = 3;
const SWUNG_WATERS = [0.01, 0.05, 0.1, 0.2, 0.3, 0.5];

const swingsOf = (list: number[]): number => {
  let [swings, rising, last] = [0, true, list[0]];
  for (const each of list) {
    const turned = rising ? each < last / SWUNG : each > last * SWUNG;
    if (turned) {
      swings += 1;
      rising = !rising;
    }
    last = turned || rising === each > last ? each : last;
  }
  return swings;
};

test("the damping of a given kneaded moon rises threefold once and falls threefold once at most, in short steps as in long", () => {
  for (const water of SWUNG_WATERS) {
    const own = icyMoonAt(water, DYING_READS[0] * GIGAYEAR);
    const planet = probeOf({ ...DYING, age: own.age, earths: MOON.planet, water: 0 });
    for (const detail of [1, 4, 16]) {
      const past = warmthOf({ ...own, detail }, planet)?.past ?? [];
      const dampings = past.map(({ tide, stretch }) => (stretch > 0 ? tide / stretch ** 2 : 0));
      assert.ok(dampings.length > 25 * detail, `${dampings.length} steps`);
      assert.ok(
        swingsOf(dampings) <= 1,
        `with ${water} of water at detail ${detail}: ${swingsOf(dampings)} swings of its damping`,
      );
    }
  }
});

interface Steamed {
  what: string;
  made: Pick<Physics, "mass" | "radius" | "iron" | "rock" | "ice" | "heat" | "air" | "light"> &
    Partial<Physics>;
  hue: number;
  pulls: [since: number, airless: number, water: number, light: number][];
  past?: [since: number, heat: number, air: number, water: number][];
  todo?: string;
}

const STEAM_APART = 5;
const MARCHED_BY = 64;

const STILL_COOLS: Steamed = {
  what: "a young world of half water whose rock still cools",
  made: {
    mass: 2.7802e24,
    radius: 4241700,
    iron: 0.14822,
    rock: 0.37048,
    ice: 0.4813,
    heat: 2701.4,
    air: 6.1035e10,
    light: 12429,
    age: 0.018 * GIGAYEAR,
    sulfur: 5.2714e-4,
    thorium: 1.4118,
  },
  hue: 3455,
  pulls: [
    [7.2101e-4, 691.36, 0, 115150],
    [7.499e-4, 686.93, 0, 112220],
    [0.001, 655.32, 0, 92947],
    [0.0013335, 625.25, 0, 77029],
    [0.0017783, 596.67, 0, 63881],
    [0.0023714, 569.49, 0, 53013],
    [0.0031623, 543.68, 0, 44035],
    [0.004217, 518.99, 6.2007e22, 36566],
    [0.0056233, 495.5, 6.2007e22, 30382],
    [0.007499, 473.31, 2.5476e23, 25294],
    [0.01, 452.43, 4.0173e23, 21117],
    [0.013335, 433.64, 5.9788e23, 17822],
    [0.017783, 416.64, 5.9788e23, 15188],
    [0.023714, 400.87, 1.2089e24, 13015],
    [0.031623, 386.37, 1.3381e24, 11232],
  ],
  past: [
    [1.3335e-4, 1085.1, 0, 0],
    [2.4438e-4, 972.41, 0, 0],
    [4.217e-4, 883.48, 0, 0],
    [7.2101e-4, 475.57, 0, 0],
    [0.0013335, 432.19, 0, 0],
    [0.0031623, 378.43, 0, 0],
    [0.004217, 1647.8, 1.5301e9, 6.2007e22],
    [0.007499, 1588.6, 7.0923e9, 2.5476e23],
    [0.01, 1534, 1.2153e10, 4.0173e23],
    [0.013335, 1531.7, 2.001e10, 5.9788e23],
  ],
};

const UNDER_STEAM: Steamed[] = [
  STILL_COOLS,
  {
    ...STILL_COOLS,
    what: "that world 8 million years later",
    made: { ...STILL_COOLS.made, age: 0.025906 * GIGAYEAR },
  },
  {
    what: "a world of a third water its star holds only from 2.8 billion years",
    made: {
      mass: 3.2167e24,
      radius: 4752100,
      iron: 0.17289,
      rock: 0.47762,
      ice: 0.34949,
      heat: 2704.2,
      air: 3.7662e10,
      light: 20224,
      age: 3.2845 * GIGAYEAR,
      sulfur: 3.4687e-5,
      thorium: 1.1842,
    },
    hue: 6500,
    pulls: [
      [2.801, 437.57, 1.1267e24, 18477],
      [3.1623, 445.05, 1.1267e24, 19772],
      [4.217, 470.34, 1.1242e24, 24664],
    ],
  },
];

test("the rock of a steam world that keeps no past is as hot as where its climate is marched", async (t) => {
  const steamy = GASES.map((gas) => (gas === "water" ? 1 : 0));
  for (const { what, made, hue, pulls, past } of UNDER_STEAM) {
    if (past === undefined) {
      continue;
    }
    await t.test(what, () => {
      const physics: Physics = {
        lost: 0,
        gas: 0,
        coldest: made.heat,
        hottest: made.heat,
        glow: 0,
        gases: steamy,
        life: 0,
        vigor: 0.5,
        age: GIGAYEAR,
        orbit: 1.2e10,
        stretch: 0,
        year: 1e6,
        day: 1e6,
        disks: [],
        ...made,
      };
      const read = warmthOf(
        {
          ...physics,
          pulls: pulls.map(([since, airless, water, light]) => ({
            since: since * GIGAYEAR,
            orbit: physics.orbit,
            around: 1e30,
            heat: 0,
            airless,
            water,
            held: 0,
            steamed: { light, hue },
          })),
        },
        null,
      );
      const now = surfaceOf(physics);
      const marched = warmthOf(
        {
          ...physics,
          vent: {
            carbon: 0,
            held: 0,
            redox: 0,
            redoxNow: 0,
            ferric: 0,
            past: past.map(([since, heat, air, water]) => ({
              ...now,
              since: since * GIGAYEAR,
              heat,
              air,
              water,
              gases: air > 0 ? steamy : [],
            })),
          },
        },
        null,
      );
      assert.ok(read?.mantle != null && marched?.mantle != null);
      assert.ok(
        Math.abs(read.mantle - marched.mantle) < STEAM_APART,
        `${read.mantle} K beside ${marched.mantle} K marched`,
      );
    });
  }
});

test("the rock of a steam world that keeps no past follows the ground each of its times gives, and not the ground of now", async (t) => {
  const steamy = GASES.map((gas) => (gas === "water" ? 1 : 0));
  const told: number[] = [];
  for (const { what, made, hue, pulls, todo } of UNDER_STEAM) {
    await t.test(what, { todo }, () => {
      const physics: Physics = {
        lost: 0,
        gas: 0,
        coldest: made.heat,
        hottest: made.heat,
        glow: 0,
        gases: steamy,
        life: 0,
        vigor: 0.5,
        age: GIGAYEAR,
        orbit: 1.2e10,
        stretch: 0,
        year: 1e6,
        day: 1e6,
        disks: [],
        ...made,
      };
      const given: Pull[] = pulls.map(([since, airless, water, light]) => ({
        since: since * GIGAYEAR,
        orbit: physics.orbit,
        around: 1e30,
        heat: 0,
        airless,
        water,
        held: 0,
        steamed: { light, hue },
      }));
      const pulled = { ...physics, pulls: given };
      const past: Surface[] = [];
      const marchedTo = (age: number) =>
        warmthOf(
          {
            ...physics,
            age,
            vent: { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0, past },
          },
          null,
        );
      const bare = made.mass * (1 - made.ice);
      const shares = {
        iron: made.iron / (1 - made.ice),
        rock: made.rock / (1 - made.ice),
        ice: 0,
        gas: 0,
      };
      const radius = radiusOf(bare, shares);
      const present = surfaceOf(physics);
      const steps = Array.from({ length: 6 * MARCHED_BY }, (_, at) => 10 ** (at / MARCHED_BY - 4));
      const times = [...steps, ...pulls.map(([since]) => since)]
        .filter((since) => since * GIGAYEAR < physics.age)
        .sort((one, other) => one - other);
      for (const [at, time] of times.entries()) {
        const [, airless, water, light] = pulls.findLast(([since]) => since <= time) ?? pulls[0];
        const since = time * GIGAYEAR;
        const middle = ((time + (times[at + 1] ?? time)) / 2) * GIGAYEAR;
        const beneath = past.length === 0 ? undefined : (marchedTo(middle)?.beneath ?? undefined);
        const steam = (gravityOf(bare + water, radius) * water) / (4 * Math.PI * radius ** 2);
        const heat =
          water > 0
            ? steamedGround(light, steamTipping(bare + water, radius, hue), steam, beneath)
            : airless;
        const gases = water > 0 ? steamy : [];
        past.push({ ...present, since, heat, air: steam, water, held: 0, sea: false, gases });
      }
      const read = warmthOf(pulled, null);
      const marched = marchedTo(physics.age);
      const always = warmthOf(physics, null);
      assert.ok(read?.mantle != null && marched?.mantle != null && always?.mantle != null);
      assert.ok(
        Math.abs(read.mantle - marched.mantle) < STEAM_APART,
        `${read.mantle} K beside ${marched.mantle} K marched, ${always.mantle} K under its present ground`,
      );
      const missed = Math.abs(always.mantle - marched.mantle);
      assert.ok(
        Math.abs(read.mantle - marched.mantle) <= missed / 10,
        `${missed} K by the present`,
      );
      told.push(missed);
    });
  }
  assert.ok(
    told.some((missed) => missed > 1),
    `${told} K between the past and the present`,
  );
});
