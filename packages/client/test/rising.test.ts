import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  type GatheringRecord,
  SUN_MASS,
  YEAR,
} from "@barycenter/nature";
import { choiceOf } from "../src/choice.ts";
import { dotsAt, shareAt, storyOf, talliedAt, timeAt, unformedTold } from "../src/rising.ts";

const at = (time: number, orbit: number, solids: number, gas = 0, stretch = 0) => ({
  time: time * 1e6 * YEAR,
  orbit: orbit * ASTRONOMICAL_UNIT,
  stretch,
  solids: solids * EARTH_MASS,
  gas: gas * EARTH_MASS,
  water: 0,
});
const ZONE: GatheringRecord = {
  stars: [2e30],
  inner: 0.05 * ASTRONOMICAL_UNIT,
  rim: Number.POSITIVE_INFINITY,
  end: 3e6 * YEAR,
  prime: 4e9 * YEAR,
  age: 4e9 * YEAR,
  belts: [],
  bodies: [
    {
      id: 0,
      born: ASTRONOMICAL_UNIT,
      points: [at(0.1, 1, 1e-9), at(0.2, 1, 0.01), at(3, 1, 4), at(4000, 1, 4)],
      fate: { kind: "listed", seed: 7, name: "Ara" },
    },
    {
      id: 1,
      born: 2 * ASTRONOMICAL_UNIT,
      points: [at(0.1, 2, 1e-9), at(0.2, 2, 0.01), at(1, 1.1, 1)],
      fate: { kind: "joined", time: 1e6 * YEAR, into: 0 },
    },
    {
      id: 2,
      born: 9 * ASTRONOMICAL_UNIT,
      points: [at(0.1, 9, 1e-9), at(3, 5, 10, 90), at(100, 5, 10, 90, 0.4)],
      fate: { kind: "thrown", time: 1e8 * YEAR },
    },
    {
      id: 3,
      born: 0.1 * ASTRONOMICAL_UNIT,
      points: [at(0.1, 0.1, 1e-9), at(3, 0.1, 1)],
      fate: { kind: "listed", seed: 8, name: "Ber" },
    },
  ],
};
const NAMES = new Map([[7, "Ara"]]);

const STORY = storyOf(ZONE, NAMES);

test("the line of time runs by the logarithm on both sides of the end of the gas, and back", () => {
  assert.equal(timeAt(STORY, STORY.gasless), ZONE.end);
  assert.equal(timeAt(STORY, 1), ZONE.age);
  for (const share of [0, 0.2, 0.59, 0.61, 0.9, 1]) {
    assert.ok(Math.abs(shareAt(STORY, timeAt(STORY, share)) - share) < 1e-9, `${share}`);
  }
});

test("a body that joins another goes to it and is gone, and one thrown out leaves its place", () => {
  const joining = shareAt(STORY, 1e6 * YEAR);
  const first = dotsAt(STORY, joining + 0.001).find(({ id }) => id === 1);
  assert.equal(first?.going, "joined");
  const near = dotsAt(STORY, joining + 0.034).find(({ id }) => id === 1);
  const heir = dotsAt(STORY, joining + 0.034).find(({ id }) => id === 0);
  assert.ok(near !== undefined && heir !== undefined);
  assert.ok(Math.abs(near.orbit / heir.orbit - 1) < 0.01 && near.left < 0.05);
  assert.equal(dotsAt(STORY, joining + 0.04).length, 3);
  assert.equal(
    dotsAt(STORY, shareAt(STORY, 1e8 * YEAR) + 0.01).find(({ id }) => id === 2)?.going,
    "thrown",
  );
});

test("at the end only what stands is left, by its name", () => {
  assert.deepEqual(
    dotsAt(STORY, 1).map(({ name, make, left }) => [name, make, left]),
    [["Ara", "solid", 1]],
  );
  assert.deepEqual(talliedAt(STORY, 1), {
    bodies: 1,
    joined: 1,
    thrown: 1,
    fell: 0,
    lost: 1,
    forming: 0,
  });
  assert.equal(talliedAt(STORY, 0.99).bodies, 2);
  assert.equal(talliedAt(storyOf(ZONE), 1).lost, 0);
});

test("what still has a blow or a throw before it at the age of the system stands at the end as forming", () => {
  const young = storyOf({ ...ZONE, age: 5e7 * YEAR }, NAMES);
  assert.deepEqual(
    dotsAt(young, 1).map(({ id, name, going, left }) => [id, name, going, left]),
    [
      [0, "Ara", null, 1],
      [2, null, null, 1],
      [3, null, null, 1],
    ],
  );
  const { bodies, joined, thrown, lost, forming } = talliedAt(young, 1);
  assert.deepEqual([bodies, joined, thrown, lost, forming], [3, 1, 0, 0, 2]);
});

test("the line of a system younger than the end of its gas ends at its age", () => {
  const young = storyOf({ ...ZONE, age: 5e5 * YEAR }, new Map());
  assert.equal(young.gasless, 1);
  assert.equal(timeAt(young, 1), 5e5 * YEAR);
  assert.ok(timeAt(young, 0.99) < 5e5 * YEAR);
  assert.ok(Math.abs(shareAt(young, timeAt(young, 0.7)) - 0.7) < 1e-9);
  assert.deepEqual([talliedAt(young, 1).bodies, talliedAt(young, 1).forming], [4, 4]);
  assert.ok(timeAt(storyOf({ ...ZONE, age: 1e5 * YEAR }), 0) < 1e5 * YEAR);
});

test("the line begins when the first body is heavy enough to be drawn", () => {
  const began = timeAt(STORY, 0) / (1e6 * YEAR);
  assert.ok(began > 0.1 && began <= 0.2, `${began}`);
});

test("the bounds hold every body with room about it", () => {
  const { orbits, masses } = STORY;
  assert.ok(orbits[0] < ZONE.inner && orbits[1] > 9 * ASTRONOMICAL_UNIT);
  assert.ok(masses[0] < 0.01 * EARTH_MASS && masses[1] > 100 * EARTH_MASS);
});

test("a system without a history of forming tells why", () => {
  const told = (search: string, ...suns: number[]) =>
    unformedTold(
      choiceOf(search),
      suns.map((mass) => mass * SUN_MASS),
    );
  assert.match(told("?system=sun"), /Solar System/);
  assert.match(told("?seed=1&layout=empirical", 1), /empirical layout/);
  assert.match(told("?seed=1", 0.02, 0.03), /this low, 0\.05 suns/);
  assert.match(told("?seed=1", 8), /this high, 8 suns/);
  assert.match(told("?seed=1"), /formed no planets/);
});
