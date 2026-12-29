import assert from "node:assert/strict";
import { test } from "node:test";
import { audits } from "../src/books.ts";
import { CLOSED_FLOOR, type Hoard } from "../src/carbon.ts";
import type { GivenSystem } from "../src/given.ts";
import { airlessHeat, calmOf, PLATES_HOTTEST, platesOf, warmthOf } from "../src/heat.ts";
import { sketchSystem } from "../src/index.ts";
import { radiusOf, wrapped } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  BRIGHT_ROCK,
  EARTH_MASS,
  GIGAYEAR,
  gravityOf,
  heldHeat,
  ICY_SHARE,
  SUN_MASS,
  starborn,
  steamedGround,
  steamTipping,
  YEAR,
} from "../src/physics.ts";
import { pooledOver } from "../src/pool.ts";
import { type Dimmed, type Probe, probeOf } from "../src/probe.ts";
import { droveBetween } from "../src/shaped.ts";
import { bracketedRoot } from "../src/solve.ts";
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
import { eventFloor } from "../src/water.ts";
import { iceAlbedo } from "../src/whiteness.ts";
import { todosOn } from "./examples.ts";
import {
  AT_STEPS,
  CUT_AFTER,
  DIMMING,
  dimmingShare,
  HELD_BY_TIDES,
  HELD_LIGHTS,
  HELD_LIGHTS_DRAWN,
  HELD_MAKE,
  HELD_WORLD,
  inThree,
  LEAN_LIGHT,
  LEAN_SEA,
  labelOf,
  ONE_PAST,
  PARTS,
  type Parting,
  POOR_SEA,
  partedAt,
  type ReadAtSteps,
  type ReadTwice,
  SEAS,
  type SeaWorld,
  SHALLOW_SEAS,
  stepAt,
  toldOf,
  WALKED,
  WALKED_BETWEEN,
  type WalkedWorld,
} from "./pasts.ts";
import { madeAnew, partsOf, sketched } from "./systems.ts";
import {
  DRY_MOONS,
  FROZEN_LATE,
  GATHERED,
  GATHERED_BESIDE,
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
const SHORT_STEP = 1e-4;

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

const CLOSING_ORBITS = Array.from({ length: 8 }, (_, at) => (140 + at) / 1000);
const CLOSED_AFTER = 1.05;
const CHANGED_AT = 0.5;
const CHANGED_BY = [3, 0.3];

const closingAt = (orbit: number, age: number, dimmed?: Dimmed): Physics =>
  probeOf({
    suns: 0.246,
    orbit,
    earths: 0.113,
    water: 0.107,
    tied: true,
    age,
    ...(dimmed === undefined ? {} : { dimmed }),
  });

const freezingOf = (orbit: number) => {
  const later = closingAt(orbit, GIGAYEAR);
  const past = later.vent?.past ?? [];
  const freezes = past.find(({ open }, at) => open === 0 && (past[at - 1]?.open ?? 0) > 0);
  assert.ok(freezes !== undefined, `at ${orbit} astronomical units it never freezes over`);
  const [from, to] = stepAt(freezes.since).map((each) => each * GIGAYEAR);
  const closed = freezes.since;
  return {
    later,
    closed,
    to,
    within: [closed - CUT_AFTER * (closed - from), closed + CUT_AFTER * (to - closed)],
  };
};

test("a given sea keeps one past read in the step in which it freezes over, before and after it freezes, and later", () => {
  for (const orbit of CLOSING_ORBITS) {
    const { later, to, within } = freezingOf(orbit);
    for (const age of [...within, CLOSED_AFTER * to]) {
      const early = closingAt(orbit, age);
      const label = `at ${orbit}, read at ${age / GIGAYEAR}`;
      assert.equal(early.vent?.past.at(-1)?.since, age, label);
      assert.deepEqual(partedAt(early, later), [], label);
    }
  }
});

test("a given sea read in the step in which it freezes over is the same whatever its star does after its age in that step, and holds nothing after its age", () => {
  for (const orbit of CLOSING_ORBITS.filter((_, at) => at % 2 === 0)) {
    const { closed, to, within } = freezingOf(orbit);
    for (const age of within) {
      const last = Math.max(age, closed);
      const changed = last + CHANGED_AT * (to - last);
      const read = (share: number) =>
        closingAt(orbit, age, { from: changed, to: 10 * GIGAYEAR, share });
      const kept = read(1);
      const label = `at ${orbit}, read at ${age / GIGAYEAR}`;
      const sinces = (kept.vent?.past ?? []).map(({ since }) => since);
      assert.equal(sinces.at(-1), age, label);
      assert.ok(
        sinces.slice(0, -1).every((since) => since < age),
        label,
      );
      for (const share of CHANGED_BY) {
        assert.deepEqual(
          read(share),
          kept,
          `${label}, lit ${share} times from ${changed / GIGAYEAR}`,
        );
      }
    }
  }
});

test("a given world read at the very moment any step of its past ends has that past up to there", async (t) => {
  const worlds = await inThree<ReadAtSteps>("readAtStepsOf", [...AT_STEPS.keys()]);
  for (const { label, steps, reads } of worlds) {
    await t.test(label, () => {
      assert.ok(steps > 40, `${steps} steps`);
      assert.equal(reads.length, steps - 2);
      for (const { read, own, told, apart } of reads) {
        assert.deepEqual(own, told, read);
        for (const [step, by] of apart.entries()) {
          const ends = `${read}, the step that ends at ${own[step] / GIGAYEAR}`;
          assert.ok(by <= ONE_PAST, `${ends} is ${by} apart`);
        }
      }
    });
  }
});

const JUST_AFTER = 1 + 1e-3;
const nextTo = (time: number) => time + (time * Number.EPSILON) / 2;

test("a given world whose steam falls to a sea between two moments with none between them, their middle rounded to the earlier, has the sea from the later one on", () => {
  const world = { ...HELD_BY_TIDES, orbit: 0.145 };
  const plain = probeOf(world).vent?.past ?? [];
  const opened = plain.findIndex(({ sea }, at) => sea && at > 0 && !plain[at - 1].sea);
  assert.ok(opened > 0, `${plain.map(({ sea }) => sea)}`);
  const after = plain[opened].since * JUST_AFTER;
  assert.ok(after < plain[opened + 1].since, `${after / GIGAYEAR}`);
  const from = (after + nextTo(after)) / 2;
  const to = nextTo(from);
  assert.ok(to > from && (from + to) / 2 === from, `${from} ${to}`);
  const past = probeOf({ ...world, dimmed: { from, to, share: 1 } }).vent?.past ?? [];
  const at = past.findIndex(({ since }) => since === to);
  assert.ok(at > 0, `${past.map(({ since }) => since / GIGAYEAR)}`);
  assert.deepEqual([past[at - 1].sea, past[at].sea], [false, true]);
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

const FACES = 20_000;
const MEANT = 1e-3;

test("the ground of a body without air is in the mean as hot as the light on each part of it holds that part", () => {
  const [light, hue] = [1361, 5772];
  const meanOver = (part: (line: number) => number) =>
    Array.from({ length: FACES }, (_, step) => (2 * (step + 0.5)) / FACES - 1).reduce(
      (sum, line) => sum + part(line) ** 0.25 / FACES,
      0,
    );
  const cases = [
    { facing: false, lent: 0, part: (line: number) => (4 / Math.PI) * Math.sqrt(1 - line ** 2) },
    ...[0, 0.001, 0.1, 0.5, 0.9, 0.99999, 1].map((lent) => ({
      facing: true,
      lent,
      part: (line: number) => 4 * (1 - lent) * Math.max(0, line) + lent,
    })),
  ];
  for (const { facing, lent, part } of cases) {
    for (const frozen of [false, true]) {
      const even = heldHeat((light * (1 - (frozen ? iceAlbedo(hue)[0] : BRIGHT_ROCK))) / 4);
      const share = airlessHeat({ light, hue, lent, facing, frozen, risen: 1 }).airless / even;
      const label = `${facing ? "one face" : "turning"}, ${lent} lent: ${share} beside ${meanOver(part)}`;
      assert.ok(Math.abs(share / meanOver(part) - 1) < MEANT, label);
    }
  }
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

const BALANCED_TO = 1e-3;
const POOR_MOST = 0.1;

const atRestWithLimestone = (heat: number) =>
  pooledOver(1, 1, heat, 1, { weight: 0, lean: 0 }).kept;

const fewPoor = (label: string, poor: number, whole: number) =>
  assert.ok(poor <= POOR_MOST * whole, `${label}: ${poor} of ${whole} poor`);

function oneSeaRead(label: string, robbed: string[], { mass, radius, past, seas }: SeaWorld) {
  const met = { frozen: 0, liquid: 0, closing: 0, airless: 0, rich: 0, poor: 0 };
  const face = 4 * Math.PI * radius ** 2;
  let scarce = 0;
  let began = { met: false, own: false };
  for (const [at, step] of past.entries()) {
    const stood = began;
    began = { met: false, own: false };
    if (!(step.flooded > 0)) {
      continue;
    }
    const liquid = step.through !== true;
    const told = `${label} at ${step.since / GIGAYEAR} billion years`;
    const floor = (gravityOf(mass, radius) * step.water) / (step.flooded * face);
    const dioxide = step.air * (step.gases?.[GASES.indexOf("carbon dioxide")] ?? 0);
    const altering = liquid && floor < CLOSED_FLOOR && (step.melt ?? 0) > 0;
    const altered = (step.altered ?? 0) > 0;
    const closing = step.freezes === true;
    met[closing ? "closing" : liquid ? "liquid" : "frozen"] += 1;
    assert.equal(platesOf(step), liquid && !closing && step.heat < PLATES_HOTTEST, told);
    if (closing) {
      assert.ok(liquid && past[at - 1]?.laid !== true && past[at + 1]?.through === true, told);
    }
    assert.ok(altering || !altered, `${told}: ${step.altered}`);
    if (altering && at < past.length - 1) {
      const { own, reached } = seas.get(step.since) ?? { own: Number.NaN, reached: Number.NaN };
      const comes = !altered && !(past[at - 1]?.flooded > 0);
      const came = ((step.coming ?? 0) * (step.since - (past[at - 1]?.since ?? 0))) / step.water;
      const least = atRestWithLimestone(step.heat);
      const agrees = (carbon: number, over: boolean) =>
        comes ||
        (altered && over) ||
        altered === carbon > least ||
        Math.abs(carbon - least) < BALANCED_TO * came;
      const carbon = (step.open > 0 ? reached : own) / step.water;
      assert.ok(
        agrees(carbon, stood.met),
        `${told}: ${carbon} of ${least} mol/kg, ${step.altered}`,
      );
      if (!agrees(own / step.water, stood.own)) {
        robbed.push(`${told}: ${own / step.water} of ${least} mol/kg, ${step.altered}`);
      }
      began = { met: carbon > least, own: own / step.water > least };
      met[altered ? "rich" : "poor"] += 1;
      scarce += altered ? 0 : past[at + 1].since - step.since;
    }
    met.airless += altered && step.open === 0 && dioxide === 0 ? 1 : 0;
    const bound = (past[at + 1]?.held ?? step.held) - step.held;
    assert.ok((liquid && !closing) || bound <= 0, `${told}: ${bound} kg bound`);
  }
  assert.ok(met.rich > 0, label);
  return { ...met, scarce, span: past[past.length - 1].since };
}

function drawnRead(label: string, world: SeaWorld) {
  const robbed: string[] = [];
  const met = oneSeaRead(label, robbed, world);
  assert.ok(met.liquid > 0 && met.airless > 10 && met.poor > 0, JSON.stringify(met));
  return { ...met, robbed };
}

const ROBBED_BY_ALL =
  "a sea with a little less of its own than limestone leaves it is told to give rock the carbon of the air and the ground too: issue #676";

test("plates, the crust that binds water and the carbon read one state of the sea at every step of the past, liquid at the rock or frozen to its floor, but that no plates begin in the one step of a melt that freezes through, and only where air, ground and sea are poor in carbon, or the sea comes in that step, does the rock take none, but for the step in which they become so", async (t) => {
  const taken: string[] = [];
  const worlds = await inThree<SeaWorld>("seaWorldOf", [...SEAS.keys()]);
  const [shallows, helds, drawns] = [SHALLOW_SEAS, HELD_LIGHTS, HELD_LIGHTS_DRAWN].map(
    ({ length }) => worlds.splice(0, length),
  );
  const [lean] = worlds;
  const shallowAsked = (at: number) => {
    const { water, light, carbon } = SHALLOW_SEAS[at];
    const label = `${water} of water with ${carbon} of the usual carbon under ${light} of the Earth's light`;
    const { frozen, liquid, closing, scarce, span } = oneSeaRead(label, taken, shallows[at]);
    const met = `${frozen} ${liquid} ${closing}`;
    assert.ok(frozen > 0 && liquid > 0 && (closing > 0 || carbon > 1), met);
    fewPoor(label, scarce, span);
  };
  const [swinging, steady] = [true, false].map((poor) =>
    [...SHALLOW_SEAS.keys()].filter((at) => SHALLOW_SEAS[at].swings === poor),
  );
  for (const at of steady) {
    const { water, light } = SHALLOW_SEAS[at];
    await t.test(`${water} of water under ${light} of the Earth's light`, () => shallowAsked(at));
  }
  await t.test("seas under ice poor in carbon", { todo: POOR_SEA }, () => {
    const failed = swinging.flatMap((at) => {
      try {
        shallowAsked(at);
        return [];
      } catch (error) {
        return [String(error)];
      }
    });
    assert.deepEqual(failed, []);
  });
  const own =
    "of these the rock takes no carbon from any with less of its own than limestone leaves it";
  await t.test(own, () => {
    assert.deepEqual(taken, []);
  });
  for (const [at, light] of HELD_LIGHTS.entries()) {
    const label = `a held world under ${light} of the Earth's light`;
    await t.test(label, () => {
      const robbed: string[] = [];
      const met = oneSeaRead(label, robbed, helds[at]);
      assert.ok(met.liquid > 0 && met.airless > 10, JSON.stringify(met));
      fewPoor(label, met.scarce, met.span);
      assert.deepEqual(robbed, []);
    });
  }
  for (const [at, light] of HELD_LIGHTS_DRAWN.entries()) {
    const label = `a held world under ${light} of the Earth's light with carbon left after its steam, whose sea lies open until its land has drawn the carbon`;
    await t.test(label, () => {
      const met = drawnRead(label, drawns[at]);
      fewPoor(label, met.scarce, met.span);
    });
    const todo = light === 0.41 ? ROBBED_BY_ALL : undefined;
    const spared = "its rock takes no carbon while it has less of its own than limestone leaves it";
    await t.test(`${label}: ${spared}`, { todo }, () => {
      assert.deepEqual(drawnRead(label, drawns[at]).robbed, []);
    });
  }
  const leanly = `a held world under ${LEAN_LIGHT} of the Earth's light with half the carbon left after its steam`;
  await t.test(leanly, () => {
    assert.deepEqual(drawnRead(leanly, lean).robbed, []);
  });
  await t.test(
    `${leanly}: its rock takes carbon but for a tenth of its past`,
    { todo: LEAN_SEA },
    () => {
      const { scarce, span } = drawnRead(leanly, lean);
      fewPoor(leanly, scarce, span);
    },
  );
});

const givenAt = (time: number, all: number, plates = true) => ({
  time,
  degassed: all,
  held: all,
  power: all,
  mantle: all,
  piped: all,
  plates,
  beneath: {
    rock: all,
    own: all,
    still: all,
    stir: all,
    lid: all,
    crown: { heat: all, leads: all },
  },
  flows: {
    swept: all,
    renewed: all,
    buried: all,
    sunk: all,
    melted: all,
    drawn: all,
    vented: all,
    crust: all,
    metamorphosed: all,
    serpentinized: all,
  },
});

test("what a rock gives and the heat from below at a falling pace are read within a step a third as far off as by even shares, evenly in the first step, and never run past the ends of a step whose pace jumps", () => {
  const falling = (time: number) => givenAt(time, 1 - Math.exp(-time));
  for (const width of [0.1, 0.2, 0.4]) {
    const [older, from, to] = [falling(1 - width), falling(1), falling(1 + width)];
    for (const share of [0.25, 0.5, 0.75]) {
      const time = 1 + share * width;
      const right = falling(time).held;
      const even = from.held + share * (to.held - from.held);
      const { degassed, held, flows, power, mantle, piped, beneath } = droveBetween(
        older,
        from,
        to,
        time,
      );
      assert.ok(
        Math.abs(held - right) < Math.abs(even - right) / 3,
        `${width} ${share}: ${held} and ${even} where it gives ${right}`,
      );
      assert.deepEqual(
        [degassed, flows.melted, power, mantle, piped, beneath?.stir, beneath?.crown?.leads],
        Array(7).fill(held),
      );
      assert.ok(Math.abs(droveBetween(null, from, to, time).held - even) < 1e-12);
    }
  }
  for (const before of [-100, 0, 100]) {
    const ends = [givenAt(0, -before), givenAt(1, 0), givenAt(2, 1)] as const;
    const read = [1, 1.2, 1.4, 1.6, 1.8, 2].map((time) => droveBetween(...ends, time).held);
    assert.deepEqual([read[0], read[5]], [0, 1]);
    assert.ok(
      read.every((held, at) => at === 0 || held > read[at - 1]),
      `${before}: ${read}`,
    );
  }
});

test("the heat from below is not blended with that of the step before where the plates stopped or began between them, while the mantle and what the rock gives still are", () => {
  for (const plates of [true, false]) {
    const [older, from] = [givenAt(0, 5, plates), givenAt(1, 4, plates)];
    const [to, last] = [givenAt(2, 2, !plates), givenAt(3, 1, !plates)];
    const { held, flows, mantle, power, piped, beneath } = droveBetween(older, from, to, 1.25);
    assert.deepEqual([flows.melted, mantle, beneath?.rock], Array(3).fill(held));
    assert.ok(held > 3 && held < 4, `${held} held`);
    assert.deepEqual([power, piped, beneath?.stir, beneath?.crown?.leads], Array(4).fill(2));
    const after = droveBetween(from, to, last, 2.5);
    assert.deepEqual([after.power, after.piped, after.beneath?.stir], Array(3).fill(1.5));
  }
});

test("a step is halved four times to an event in it, whatever its length and wherever the event falls", () => {
  for (let length = 0; length <= 48; length++) {
    const start = 1e13 * 10 ** (length / 16);
    const end = start * 10 ** (1 / 8);
    const floor = eventFloor(end - start, 1);
    for (let place = 1; place < 49; place++) {
      const event = start + (place / 49) * (end - start);
      const { rounds } = bracketedRoot((time) => event - time, start, end, floor, null);
      assert.equal(rounds, 4, `${start} to ${end}, event at ${event}`);
    }
  }
});

test("a step in which a given young sea freezes over is cut at a sixteenth of it and not again within the cut", () => {
  for (const light of [0.545, 0.55, 0.555]) {
    const { vent } = probeOf({ suns: 1, light, earths: 0.7, water: 0.02, age: 2 * GIGAYEAR });
    const past = vent?.past ?? [];
    const at = past.findIndex(({ sea }, step) => !sea && past[step - 1]?.sea);
    assert.ok(at > 1 && at + 1 < past.length, `${light}: ${at} of ${past.length}`);
    const times = past.slice(at - 2, at + 2).map(({ since }) => since);
    const least = eventFloor(times[3] - times[0], 1);
    const told = `${light}: ${times.map((one) => one / GIGAYEAR)}`;
    for (const [step, time] of times.slice(1).entries()) {
      assert.ok(time - times[step] > 0.999 * least, told);
    }
  }
});

const TURNED_BACK = 3;

const SHORT_WALKS = 3;
const CUT_LIGHTS = Array.from({ length: 11 }, (_, at) => 0.66 + at / 100);
const CUT_DRY: Probe[] = CUT_LIGHTS.map((light) => ({
  suns: 0.4,
  light,
  earths: 0.7,
  water: 0.003,
  age: GIGAYEAR,
  detail: 4,
}));
const CUT_SMALL: Probe[] = [0.68, 0.69, 0.7, 0.71, 0.72].map((light) => ({
  ...CUT_DRY[0],
  light,
  earths: 0.3,
  age: 0.2 * GIGAYEAR,
}));
const CUT_WALKS: Probe[] = [
  ...[0.14, 0.145, 0.148].map((orbit) => ({
    suns: 0.246,
    orbit,
    earths: 0.113,
    water: 0.107,
    tied: true,
    age: 0.1 * GIGAYEAR,
  })),
  { suns: 1, light: 0.431, earths: 0.107, water: 0.3, vigor: 0.7, age: 4.567 * GIGAYEAR },
  ...CUT_DRY,
  ...CUT_SMALL,
];

const COVERED_WALKS = CUT_WALKS.filter(({ orbit }) => orbit === 0.145 || orbit === 0.148);

const meltsIn = (world: Probe) => {
  const kept: { time: number; melted: number }[] = [];
  const audit = ({ time, flows }: Hoard) => {
    kept.push({ time, melted: flows.melted });
  };
  audits.push(audit);
  let body: Physics;
  try {
    body = probeOf({ ...world, living: () => null });
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  const past = body.vent?.past ?? [];
  const { from, to } = body.vent?.molten ?? { from: 0, to: 0 };
  const opened = past.find(({ since, sea }) => since > to && sea)?.since ?? body.age;
  const nearest = (time: number) =>
    past.toSorted((one, other) => Math.abs(one.since - time) - Math.abs(other.since - time))[0];
  return kept
    .slice(1)
    .map(({ time, melted }, at) => ({
      time,
      width: time - kept[at].time,
      melt: melted - kept[at].melted,
      told: nearest(time)?.melt ?? 0,
      molten: kept[at].time >= from * (1 - SHORT_STEP) && time <= to * (1 + SHORT_STEP),
      wet: time > opened,
    }))
    .filter(({ width }) => width > 0);
};

test("rock melts in every step of a walk its past tells of melt in, however short a cut leaves it, that lies between two in which it melts", () => {
  let short = 0;
  for (const world of CUT_WALKS) {
    if (short >= SHORT_WALKS) {
      break;
    }
    const steps = meltsIn(world);
    short += steps.some(({ time, width }) => width < SHORT_STEP * time) ? 1 : 0;
    const idle = steps.filter(
      ({ melt, told }, at) =>
        told > 0 && !(melt > 0) && steps[at - 1]?.melt > 0 && steps[at + 1]?.melt > 0,
    );
    assert.deepEqual(idle, [], JSON.stringify(world));
  }
  assert.ok(
    short >= SHORT_WALKS,
    `${short} walks here have a step shorter than ${SHORT_STEP} of its time`,
  );
});

const PACED_FROM = 0.03 * GIGAYEAR;
const PACE_APART = 0.05;
const PACED_STEPS = 20;

test("a step of a walk whose sea has opened melts rock at the pace of the steps beside it, however short a cut leaves it", () => {
  for (const world of CUT_DRY) {
    const paces = meltsIn(world)
      .filter(({ time, wet }) => wet && time > PACED_FROM)
      .map(({ time, width, melt }) => ({ time, width, pace: melt / width }));
    assert.ok(paces.length > PACED_STEPS, `light ${world.light}: ${paces.length} steps`);
    for (const [at, { time, width, pace }] of paces.slice(1, -1).entries()) {
      const beside = [paces[at].pace, paces[at + 2].pace];
      assert.ok(
        pace >= (1 - PACE_APART) * Math.min(...beside) &&
          pace <= (1 + PACE_APART) * Math.max(...beside),
        `light ${world.light}, ${width / GIGAYEAR} billion years to ${time / GIGAYEAR}: ${pace} kg/s beside ${beside}`,
      );
    }
  }
});

test("rock whose ground deep steam holds molten makes no melt of its own beside that ocean, and melts again once it has frozen", () => {
  for (const world of COVERED_WALKS) {
    const steps = meltsIn(world);
    const first = steps.findIndex(({ molten }) => molten);
    const last = steps.findLastIndex(({ molten }) => molten);
    const [before, ocean, after] = [
      steps.slice(0, first),
      steps.slice(first, last + 1),
      steps.slice(last + 1),
    ].map((part) => part.map(({ melt }) => melt > 0));
    const said = `${JSON.stringify(world)}: ${before} | ${ocean} | ${after}`;
    assert.ok(ocean.length > 4 && !ocean.includes(true), said);
    assert.ok(before.includes(true) && after[0] === true && after.at(-1) === true, said);
  }
});

test("a given held world at the edge of freezing over does not turn between frozen over and open at every step of its past", async (t) => {
  for (const light of HELD_LIGHTS) {
    for (const detail of [2, 4]) {
      await t.test(`under ${light} of the Earth's light at detail ${detail}`, () => {
        const past = probeOf({ ...HELD_WORLD, ...HELD_MAKE, light, detail }).vent?.past ?? [];
        assert.ok(
          past.at(-1)?.facing === true &&
            past.some((state) => state.sea) &&
            past.some((state) => !state.sea && state.ice === 1),
          "it is held, and both opens and freezes over in its past",
        );
        const lone = past
          .filter(
            (state, at) =>
              at > 0 &&
              at + 1 < past.length &&
              state.sea !== past[at - 1].sea &&
              state.sea !== past[at + 1].sea,
          )
          .map((state) => state.since / GIGAYEAR);
        assert.ok(
          lone.length <= TURNED_BACK,
          `it turns and turns back in one step at ${lone.join(", ")}`,
        );
      });
    }
  }
});

const OXYGEN_WITHIN = 1.2;
const OXYGEN_INDEX = GASES.indexOf("oxygen");

const oxygenAloft = ({ air, gases }: { air: number; gases?: number[] }) =>
  (gases?.[OXYGEN_INDEX] ?? 0) * air;

test("a read a year after a node of a sea under oxygen has the oxygen aloft of its node", () => {
  const wrong: string[] = [];
  for (const detail of [1, 2]) {
    for (const earths of [0.1, 0.08]) {
      const dimmed = { from: DIMMING.from, to: DIMMING.to, share: dimmingShare };
      const readAt = (age: number) =>
        probeOf({ suns: 0.6, orbit: 0.28, earths, water: 0.2, carbon: 1, detail, age, dimmed });
      const past = (readAt(2.99 * GIGAYEAR).vent?.past ?? []).filter(
        ({ since }) => since > 0.05 * GIGAYEAR,
      );
      let reads = 0;
      for (const [at, step] of past.entries()) {
        const before = past[at - 1];
        const next = past[at + 1];
        if (!before?.sea || !step.sea || !next?.sea || !(oxygenAloft(before) > 1)) {
          continue;
        }
        reads += 1;
        const read = Math.max(1, oxygenAloft(readAt(step.since + YEAR)));
        const node = Math.max(1, oxygenAloft(step));
        if (Math.max(read, node) > OXYGEN_WITHIN * Math.min(read, node)) {
          wrong.push(
            `${earths} Earths at detail ${detail}, a year after ${step.since / GIGAYEAR}: ${read} Pa of oxygen where its node has ${node}`,
          );
        }
      }
      assert.ok(reads > 0, `${earths} Earths at detail ${detail}: no sea under oxygen`);
    }
  }
  assert.deepEqual(wrong, []);
});

const farther = (one: Parting, other: Parting): Parting => ({
  ...(other.by > one.by ? other : one),
  reads: one.reads + other.reads,
});

const walkedWhole = (parts: WalkedWorld[]): WalkedWorld =>
  parts.reduce((one, other) => ({
    asked: one.asked,
    world: one.world,
    halfway: Math.max(one.halfway, other.halfway),
    soon: farther(one.soon, other.soon),
    molten: farther(one.molten, other.molten),
    rained: farther(one.rained, other.rained),
    cooled: farther(one.cooled, other.cooled),
    other: farther(one.other, other.other),
    wrong: [...one.wrong, ...other.wrong],
  }));

let walkedWorlds: Promise<WalkedWorld[]> | null = null;
const walkedBetween = () => {
  const parts = Array.from({ length: PARTS * WALKED_BETWEEN.length }, (_, part) => part);
  walkedWorlds ??= inThree<WalkedWorld>("walkedOf", parts).then((all) =>
    WALKED_BETWEEN.map((_, at) => walkedWhole(all.slice(PARTS * at, PARTS * (at + 1)))),
  );
  return walkedWorlds;
};

const walkedWorldsOf = async () => (await walkedBetween()).slice(0, WALKED.length);

const partedOver = ({ world, halfway }: WalkedWorld, { by, where }: Parting) =>
  by > halfway
    ? [`${world}: ${by} K off its walk ${where}, where halfway reads part by ${halfway}`]
    : [];

test("a world read at the end of each of its steps, and a year, a thousand and a hundred thousand years on, melts its rock as its walk does there, to a hundredth of the most its walk melts, and within a year of it parts from its walk by no more than a read halfway between two nodes does, but across a turn of its sea, while its ground is still molten or in a rain of its steam", async () => {
  const wrong = (await walkedWorldsOf()).flatMap((walked) => [
    ...walked.wrong,
    ...partedOver(walked, walked.soon),
  ]);
  assert.deepEqual(wrong, []);
});

test("a read of a world whose ground is still molten agrees with its walk as closely", async () => {
  const walks = await walkedWorldsOf();
  for (const { world, molten } of walks) {
    assert.ok(molten.reads > 0, `${world}: no read while its ground is molten`);
  }
  const wrong = walks.flatMap((walked) => partedOver(walked, walked.molten));
  assert.deepEqual(wrong, []);
});

test("a read soon after the step in which steam rains out agrees with the state that step ends in", {
  todo: "the floor of a new sea weathers a hundred times as much from its first year on, and its carbon dioxide falls at once: issue #783",
}, async () => {
  const wrong = (await walkedWorldsOf()).flatMap((walked) => partedOver(walked, walked.rained));
  assert.deepEqual(wrong, []);
});

const outsideOf = ({ world, halfway }: WalkedWorld, { by, where }: Parting) =>
  by > halfway
    ? [`${world}: ${by} K outside its two nodes ${where}, where halfway reads part by ${halfway}`]
    : [];

test("a read a year, a thousand and a hundred thousand years after a node whose ground has cooled under the 1273 K at which its crust melts lies between the states of its two nodes, within what a read halfway between two nodes parts by", async (t) => {
  for (const walked of await walkedBetween()) {
    const { world, cooled } = walked;
    assert.ok(cooled.reads > 0, `${world}: its ground never cools under 1273 K`);
    await t.test(world, () => {
      assert.deepEqual(outsideOf(walked, cooled), []);
    });
  }
});

test("a read as long after any other node lies between the states of its two nodes as closely", async (t) => {
  const SEA_BY_ITS_STEP =
    "a sea near its boil is told by the threshold its step began with, which a read a year on no longer has: issue #678";
  const todoOf = todosOn(WALKED_BETWEEN.map(labelOf), {
    "1 Earth at detail 1": SEA_BY_ITS_STEP,
    "1 Earth at detail 2": SEA_BY_ITS_STEP,
  });
  for (const walked of await walkedBetween()) {
    const { world, other } = walked;
    assert.ok(other.reads > 0, `${world}: no read after a node`);
    await t.test(world, { todo: todoOf(world) }, () => {
      assert.deepEqual(outsideOf(walked, other), []);
    });
  }
});

test("a light given world held to its star whose sea cools under its deck of cloud never leaps back to a hot sea", () => {
  for (const detail of [1, 4]) {
    const { vent } = probeOf({
      suns: 0.32,
      age: 0.45 * GIGAYEAR,
      orbit: 0.1126,
      earths: 0.22,
      kept: 0.033,
      carbon: 2,
      redox: 0.5,
      vent: 3,
      tied: true,
      stretch: 0,
      detail,
    });
    const past = vent?.past ?? [];
    const hot = past.findIndex(({ sea, heat }) => sea && heat > 320);
    const cooled = past.findIndex(({ sea, heat }, at) => at > hot && sea && heat < 290);
    assert.ok(hot >= 0 && cooled > hot, `detail ${detail}: its hot sea does not cool`);
    const leaps = past.filter(({ sea, heat }, at) => at > cooled && sea && heat > 300);
    assert.equal(leaps.length, 0, `detail ${detail}: ${leaps.map(({ heat }) => heat.toFixed(0))}`);
  }
});
