import assert from "node:assert/strict";
import { test } from "node:test";
import { zoneOf } from "../forming/laid.ts";
import { SUN } from "../forming/seen.ts";
import { DOOMED_LEAST, doomedOf } from "../src/doomed.ts";
import type { Feeding } from "../src/feeding.ts";
import { formingOf } from "../src/forming.ts";
import type { Gathering } from "../src/gathering.ts";
import {
  ASTRONOMICAL_UNIT,
  type Body,
  EARTH_MASS,
  type GatheredBody,
  type GatheringRecord,
  gatheringsOf,
  type Plan,
  SUN_MASS,
  surveySystem,
  surveyWithDoomed,
  YEAR,
} from "../src/index.ts";
import { diceOf, gatheredIn, ranFrom, STAR_CLEARANCE, UNTOLD } from "../src/layout.ts";
import { gatheredThen } from "./gathered.ts";
import { grownAs, PASSING } from "./worlds.ts";

const MILLION = 1e6 * YEAR;
const AROUND = 1e-9;
const NEAR_BOUND = 0.01;
const SEARCHED = 100;
const HOURS = [0.1, 0.3, 1, 2, 5, 30].map((one) => one * MILLION);

interface Reading {
  label: string;
  age: number;
  listed: Body[];
  lost: Body[];
}

interface Story {
  end: number;
  bodies: GatheredBody[];
  readings: Reading[];
}

const GIVEN = 1;
const WATCHED = 2000 * MILLION;
const DOUBLED = { least: 1 / 2, most: 4 / 3 };

function watching(growths: Gathering[][]): Feeding {
  const none = { mass: 0, energy: 0, momentum: 0, bands: [] };
  const books = { left: none, thrown: none, ground: none };
  return {
    next: (time) => (time < WATCHED ? WATCHED : Number.POSITIVE_INFINITY),
    feed: (planets, time) => {
      for (const { id, orbit, stretch } of planets) {
        const growth = growths[id];
        growth.push({ ...growth[growth.length - 1], time, orbit, stretch });
      }
      return [];
    },
    tell: () => {},
    joined: () => {},
    moved: () => {},
    told: () => ({
      ...books,
      meals: [],
      sprung: [],
      growths: new Map(),
      belts: [],
      eaten: 0,
      work: 0,
    }),
  };
}

function givenToLose() {
  const zone = zoneOf(GIVEN, SUN);
  const formed = formingOf(zone.gas, zone.centre.mass, zone.cloud, { luck: 1 });
  const partOf = (share: number) => (share * formed.end) / YEAR;
  const drawnIn = grownAs([
    [partOf(0.05), 0.01, 0, 4],
    [partOf(0.5), 6, 0, 1],
    [partOf(0.8), 15, 0, 0.04],
    [partOf(0.9), 15, 0, 0.016],
  ]);
  const giant = grownAs([
    [partOf(0.05), 0.01, 0, 5],
    [partOf(0.5), 10, 1, 5],
    [partOf(0.9), 20, 280, 5],
  ]);
  const thrownOut = grownAs([
    [partOf(0.05), 0.01, 0, 5.6],
    [partOf(0.9), 1, 0, 5.6],
  ]);
  const histories = [drawnIn, giant, thrownOut].flatMap(({ history }) => history ?? []);
  const bodies = histories.map(({ solids, gas, orbit, growth }) => {
    const { stretch } = growth[growth.length - 1];
    const own = { solids, gas, orbit, stretch, growth, born: growth[0].orbit, joinings: [] };
    return { ...formed.bodies[0], ...own, gathered: growth[growth.length - 1].boulders };
  });
  const feeding = () => watching(histories.map(({ growth }) => growth));
  const run = ranFrom(zone, { ...formed, bodies, small: [], feeding }, 1, SUN.age);
  assert.deepEqual(run.gone.map(({ id, kind }) => `${id} ${kind}`).sort(), ["0 drawn", "2 thrown"]);
  const [{ planet, levels, history }] = run.bodies;
  const { orbit, stretch } = planet;
  const kept = { ...giant, orbit, stretch, done: history.since, levels, history };
  const layout = { star: { mass: SUN_MASS }, cloud: zone.cloud, zones: [{ planets: [kept], run }] };
  const [, { name }] = surveySystem(GIVEN, { star: null, age: SUN.age, layout }).bodies;
  const ages = { prime: SUN.age, age: SUN.age };
  return {
    layout,
    record: gatheredIn(zone, diceOf(GIVEN, 0), run, ages, (seed) => ({ seed, name })),
  };
}

const { layout, record: givenRecord } = givenToLose();

const planOf = (seed: number, age: number): Plan =>
  seed === GIVEN ? { star: null, age, layout } : { star: SUN_MASS, age };

const recordOf = (seed: number): GatheringRecord | undefined =>
  seed === GIVEN
    ? givenRecord
    : gatheringsOf(seed, planOf(seed, MILLION)).flatMap(({ record }) => record ?? [])[0];

function seedWhere(
  from: number,
  what: string,
  isSought: (one: GatheringRecord) => boolean,
): number {
  for (let seed = from; seed < from + SEARCHED; seed++) {
    const record = recordOf(seed);
    if (record !== undefined && isSought(record)) {
      return seed;
    }
  }
  throw new Error(`none of ${SEARCHED} systems from seed ${from} on ${what}`);
}

const solidsBefore = ({ points }: GatheredBody, time: number) =>
  gatheredThen(points, time * (1 - AROUND))?.solids ?? 0;

const standsFrom = ({ points }: GatheredBody, end: number): number =>
  (gatheredThen(points, end)?.solids ?? 0) < DOOMED_LEAST
    ? (points.find(({ time, solids }) => time > end && solids >= DOOMED_LEAST)?.time ?? Number.NaN)
    : points[0].time;

const MADE = [80, 22];
const STRUCK = [14, 22];
const SEEDS = [...MADE, GIVEN];

const readAt = (seed: number, age: number): Reading => {
  const system = surveyWithDoomed(seed, planOf(seed, age));
  const lost = doomedOf(system);
  return {
    label: `seed ${seed} at ${(age / MILLION).toFixed(3)} million years`,
    age,
    listed: system.bodies.filter((body) => !lost.includes(body)),
    lost,
  };
};

const stories = new Map<number, Story>();

function storyOf(seed: number): Story {
  const known = stories.get(seed);
  if (known !== undefined) {
    return known;
  }
  const record = recordOf(seed);
  assert.ok(record !== undefined, `seed ${seed}`);
  const { end, bodies } = record;
  const hours = [...HOURS, end * (1 - AROUND), end].sort((one, two) => one - two);
  const story = { end, bodies, readings: hours.map((age) => readAt(seed, age)) };
  stories.set(seed, story);
  return story;
}

function countsOf(ends: unknown[][]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const end of ends) {
    const key = end.join(" at ");
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

const planetsIn = (bodies: Body[]) =>
  bodies.filter(({ parent, physics }) => parent === 0 && physics.mass < 0.01 * SUN_MASS);

const wholeOf = ({ physics }: Body) => physics.mass + physics.lost;
const solidsOf = ({ physics }: Body) => physics.mass * (1 - physics.gas) + physics.lost;

function unboundedIn(value: unknown, path: string): string[] {
  if (typeof value === "number") {
    return Number.isFinite(value) ? [] : [path];
  }
  return typeof value === "object" && value !== null
    ? Object.entries(value).flatMap(([key, inner]) => unboundedIn(inner, `${path}.${key}`))
    : [];
}

test("a body its system will lose stands in every hour from the first in which it holds a hundredth of an Earth to its end, and in none after", () => {
  const kinds = new Set<string>();
  for (const seed of SEEDS) {
    const { bodies, readings } = storyOf(seed);
    for (const { label, age, lost } of readings) {
      const ends = bodies.flatMap(({ points, fate }) => {
        const held = gatheredThen(points, age)?.solids ?? 0;
        return "time" in fate && fate.time > age ? [{ ...fate, held }] : [];
      });
      const heavierThan = (least: number) =>
        countsOf(ends.filter(({ held }) => held > least).map(({ kind, time }) => [kind, time]));
      const due = heavierThan(DOOMED_LEAST * (1 + NEAR_BOUND));
      const near = heavierThan(DOOMED_LEAST * (1 - NEAR_BOUND));
      const told = countsOf(lost.map(({ doomed }) => [doomed?.kind, doomed?.at]));
      for (const end of new Set([...near.keys(), ...told.keys()])) {
        const stand = told.get(end) ?? 0;
        assert.ok(stand >= (due.get(end) ?? 0), `${label}: ${end} is missing`);
        assert.ok(stand <= (near.get(end) ?? 0), `${label}: ${end} is told too early`);
      }
      for (const { kind } of ends) {
        kinds.add(kind);
      }
    }
  }
  assert.ok(kinds.has("joined") && kinds.has("drawn") && kinds.size > 2, `${[...kinds]}`);
});

test("a body that is thrown out, falls onto its star or is drawn in stands to the hour of its end and not past it", () => {
  const seen = new Set<string>();
  for (const seed of SEEDS) {
    for (const one of storyOf(seed).bodies) {
      const { fate } = one;
      if (!("time" in fate) || fate.kind === "joined" || seen.has(fate.kind)) {
        continue;
      }
      if (solidsBefore(one, fate.time) < DOOMED_LEAST * (1 + NEAR_BOUND)) {
        continue;
      }
      seen.add(fate.kind);
      const [before, after] = [1 - AROUND, 1 + AROUND].map((part) =>
        readAt(seed, fate.time * part).lost.filter(({ doomed }) => doomed?.at === fate.time),
      );
      const label = `seed ${seed}, ${fate.kind} at ${fate.time / MILLION}`;
      assert.ok(before.length > 0, label);
      assert.ok(
        before.every(({ doomed }) => doomed?.kind === fate.kind),
        label,
      );
      assert.equal(after.length, 0, label);
    }
  }
  assert.ok(seen.has("drawn") && seen.size > 1, `${[...seen]}`);
});

test("a body its star draws in by tides lies at the last hour of its record where the record holds it", () => {
  let [read, sunk] = [0, 0];
  for (const seed of SEEDS) {
    const { end, bodies } = storyOf(seed);
    for (const { points, fate } of bodies) {
      const last = points[points.length - 1];
      if (fate.kind !== "drawn" || last.solids < DOOMED_LEAST * (1 + NEAR_BOUND)) {
        continue;
      }
      const label = `seed ${seed}, drawn at ${fate.time / MILLION}`;
      const { lost } = readAt(seed, last.time);
      const body = lost.find(({ doomed }) => doomed?.at === fate.time);
      assert.ok(body !== undefined, label);
      const moved = body.physics.orbit / last.orbit - 1;
      assert.ok(Math.abs(moved) < 2e-3, `${label}: ${moved}`);
      read++;
      const left = gatheredThen(points, end);
      assert.ok(left !== null, label);
      sunk = Math.max(sunk, 1 - last.orbit / left.orbit);
    }
  }
  assert.ok(read > 0 && sunk > 0.3, `${read} read, drawn in by ${sunk} at most`);
});

const lastlyIn = ({ points }: GatheredBody, end: number) =>
  points.findLast(({ time }) => time <= end)?.orbit ?? Number.POSITIVE_INFINITY;

test("a planet that ends near its star stands while it still circles far out, though its last orbit lies within four radii of the young star", () => {
  const age = 0.6 * MILLION;
  const seed = seedWhere(20, "keeps a planet that ends near its star", ({ end, bodies }) =>
    bodies.some(
      (one) => one.fate.kind === "listed" && lastlyIn(one, end) < 0.03 * ASTRONOMICAL_UNIT,
    ),
  );
  const record = recordOf(seed);
  assert.ok(record !== undefined, `seed ${seed}`);
  const { bodies } = surveySystem(seed, planOf(seed, age));
  const star = bodies[0].physics.radius;
  let near = 0;
  for (const one of record.bodies) {
    const { points, fate } = one;
    const then = gatheredThen(points, age);
    if (fate.kind !== "listed" || then === null) {
      continue;
    }
    const body = bodies.find(({ name }) => name === fate.name);
    assert.ok(body !== undefined, fate.name);
    near += lastlyIn(one, record.end) < STAR_CLEARANCE * star ? 1 : 0;
  }
  assert.ok(near > 0, `${near} end within four radii of the star of that hour`);
});

test("a body that will be lost is told whole at each hour, by a name of its own, all but the hour from which impacts mark ground that has not frozen", () => {
  const named = new Map<string, number>();
  for (const seed of SEEDS) {
    const { bodies, readings } = storyOf(seed);
    const takers = new Set([
      ...bodies.flatMap(({ fate }) => (fate.kind === "listed" ? [fate.name] : [])),
      ...readings.flatMap(({ lost }) => lost.map(({ name }) => name)),
    ]);
    for (const { label, age, listed, lost } of readings) {
      const names = new Set([...listed, ...lost].map(({ name }) => name));
      assert.equal(names.size, listed.length + lost.length, label);
      for (const body of lost) {
        const { physics, doomed, name } = body;
        const about = `${label}, ${name}`;
        const unbounded = unboundedIn(body, name).filter(
          (path) => path !== `${name}.physics.impacts.since`,
        );
        assert.deepEqual(unbounded, [], about);
        assert.ok(physics.heat > 0 && physics.radius > 0 && physics.year > 0, about);
        assert.ok(physics.coldest <= physics.heat && physics.heat <= physics.hottest, about);
        assert.equal(physics.age, listed[0].physics.age, about);
        assert.ok(doomed !== undefined && doomed.at > age, about);
        assert.ok(doomed.into === null || doomed.kind === "joined", about);
        assert.ok(doomed.into === null || takers.has(doomed.into), `${about}: ${doomed.into}`);
        const key = `${seed} ${name}`;
        assert.equal(named.get(key) ?? doomed.at, doomed.at, about);
        named.set(key, doomed.at);
      }
    }
  }
  assert.ok(named.size > 10, `${named.size}`);
});

test("the list tells the same of its bodies with those that will be lost and without them", () => {
  let stood = 0;
  for (const seed of SEEDS) {
    for (const { label, age, listed, lost } of storyOf(seed).readings.filter((_, at) => at % 2)) {
      stood += lost.length;
      assert.deepEqual(surveySystem(seed, planOf(seed, age)).bodies, listed, label);
    }
  }
  assert.ok(stood > 10, `${stood}`);
});

test("a planet of the list stands in every hour from its seed on, or from where it holds a hundredth of an Earth if it does so only after the gas, on the orbit its record holds for that hour while its disk has gas", () => {
  const late: { seed: number; name: string; from: number }[] = [];
  let read = 0;
  for (const seed of SEEDS) {
    const { end, bodies, readings } = storyOf(seed);
    for (const one of bodies) {
      const from = standsFrom(one, end);
      if (one.fate.kind === "listed" && from > end) {
        late.push({ seed, name: one.fate.name, from });
      }
    }
    for (const { label, age, listed } of readings) {
      const standing = new Map(planetsIn(listed).map((body) => [body.name, body]));
      for (const one of bodies) {
        const { points, fate } = one;
        if (fate.kind !== "listed") {
          continue;
        }
        const then = gatheredThen(points, age);
        const body = standing.get(fate.name);
        assert.equal(body !== undefined, age >= standsFrom(one, end), `${label}, ${fate.name}`);
        if (body === undefined || then === null || age >= end) {
          continue;
        }
        const { orbit, stretch } = body.physics;
        assert.ok(Math.abs(orbit / then.orbit - 1) < 1e-3, `${label}, ${fate.name}: ${orbit}`);
        assert.ok(Math.abs(stretch - then.stretch) < 1e-3, `${label}, ${fate.name}: ${stretch}`);
        read++;
      }
    }
  }
  assert.ok(read > 30, `${read}`);
  assert.ok(late.length > 0, "none comes after the gas");
  for (const { seed, name, from } of late) {
    const stood = [1 - AROUND, 1 + AROUND].map((part) =>
      readAt(seed, from * part).listed.some((body) => body.name === name),
    );
    assert.deepEqual(stood, [false, true], `seed ${seed}, ${name} at ${from / MILLION}`);
  }
});

test("two planets that pass each other while their disk has gas both stand at each hour, before, beside and after", () => {
  const { label, age, layout } = PASSING;
  const apart = [0.3, 0.52, 0.55, 0.57, 0.9, 1].map((part) => {
    const { bodies } = surveySystem(1, { star: null, age: part * age, layout });
    const orbits = planetsIn(bodies)
      .sort((one, two) => two.physics.mass - one.physics.mass)
      .map(({ physics }) => physics.orbit);
    assert.equal(orbits.length, 2, `${label}, at ${part} of that`);
    return orbits[0] / orbits[1] - 1;
  });
  assert.ok(apart[0] > 0.5 && apart[apart.length - 1] < -0.5, `${apart}`);
  assert.ok(Math.min(...apart.map(Math.abs)) < 0.02, `${apart}`);
});

test("on both sides of the hour its gas ends a system holds the same planets, on the same orbits and as heavy with what each has lost", () => {
  for (const seed of SEEDS) {
    const { end, readings } = storyOf(seed);
    const at = readings.findIndex(({ age }) => age === end);
    const [before, after] = [readings[at - 1], readings[at]].map(({ listed, lost }) => [
      ...planetsIn(listed),
      ...lost,
    ]);
    const later = new Map(after.map((body) => [body.name, body]));
    for (const body of before) {
      const next = later.get(body.name);
      assert.ok(next !== undefined, `seed ${seed}, ${body.name}`);
      const moved = next.physics.orbit / body.physics.orbit - 1;
      const weighs = wholeOf(next) / wholeOf(body) - 1;
      assert.ok(Math.abs(moved) < 1e-3, `seed ${seed}, ${body.name}: ${moved}`);
      assert.ok(Math.abs(weighs) < 1e-3, `seed ${seed}, ${body.name}: ${weighs}`);
    }
  }
});

test("a body that is struck and gathered whole and the one that takes it both stand just before the blow, each as heavy as its last doubling tells it (feeding.md), and after it one with the solids their records hold, and no heavier than by the share it eats after its last merger if that is too little to tell", () => {
  const read = { told: 0, untold: 0 };
  for (const seed of STRUCK) {
    const { bodies, readings } = storyOf(seed);
    const struck = new Map<string, Body>();
    for (const body of readings.flatMap(({ lost }) => lost)) {
      struck.set(body.name, body);
    }
    const blows = [...struck.values()].flatMap(({ name, doomed }) => {
      const light = bodies.find(({ fate }) => fate.kind === "joined" && fate.time === doomed?.at);
      if (doomed === undefined || doomed.into === null || light?.fate.kind !== "joined") {
        return [];
      }
      const taker = bodies[light.fate.into];
      const { at, into } = doomed;
      const holds = [light, taker].map((line) => solidsBefore(line, at));
      const joined = holds[0] + holds[1];
      const mergers = bodies.flatMap(({ fate }) =>
        fate.kind === "joined" && bodies[fate.into] === taker ? [fate.time] : [],
      );
      const level = gatheredThen(taker.points, Math.max(...mergers) * (1 + AROUND))?.solids ?? 0;
      const rest = taker.points[taker.points.length - 1].solids / level - 1;
      const later = rest > UNTOLD ? ("told" as const) : ("untold" as const);
      return [{ name, at, into, holds, joined, later, over: later === "told" ? 0 : rest }];
    });
    blows.sort((one, two) => two.holds[0] - one.holds[0]);
    for (const kind of ["told", "untold"] as const) {
      const blow = blows.find(({ later }) => later === kind);
      if (blow === undefined || blow.holds[0] < 0.1 * EARTH_MASS) {
        continue;
      }
      const { name, at, into, holds, joined, over } = blow;
      const [before, after] = [1 - AROUND, 1 + AROUND].map((part) => {
        const { listed, lost } = readAt(seed, at * part);
        return new Map([...listed, ...lost].map((body) => [body.name, body]));
      });
      const label = `seed ${seed}, ${name} into ${into} at ${(at / MILLION).toFixed(3)}, ${kind}`;
      const [one, two, whole] = [before.get(name), before.get(into), after.get(into)];
      assert.ok(one !== undefined && two !== undefined && whole !== undefined, label);
      assert.ok(!after.has(name), label);
      const held = solidsOf(whole) / joined - 1;
      assert.ok(held > -1e-3 && held < over + 1e-3, `${label}: ${held}, not up to ${over}`);
      for (const [which, body] of [one, two].entries()) {
        const told = solidsOf(body) / holds[which];
        assert.ok(told > DOUBLED.least && told < DOUBLED.most, `${label}: ${body.name} by ${told}`);
      }
      read[kind]++;
    }
  }
  assert.deepEqual(read, { told: STRUCK.length, untold: STRUCK.length });
});
