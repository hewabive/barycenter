import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Gathering,
  gatheredAt,
  packedOf,
  recorderOf,
  solidsIn,
  unpackedOf,
  WITHIN,
} from "../src/gathering.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, YEAR } from "../src/physics.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;

const grownAt = (time: number): Gathering => {
  const age = time / MEGAYEAR;
  const boulders = 0.01 * EARTH_MASS * Math.exp(Math.min(age, 0.6) * 12);
  const pebbles = age > 0.3 ? 2 * EARTH_MASS * (age - 0.3) ** 1.5 : 0;
  return {
    time,
    orbit: 5 * AU * Math.exp(-age),
    stretch: 0.02 * Math.sin(3 * age),
    pebbles: [0, 0.7 * pebbles, 0.3 * pebbles],
    boulders: age < 0.4 ? [0, boulders, 0] : [0, 0.6 * boulders, 0.4 * boulders],
    stirred: 1e30 * age,
    fresh: 0.9 * boulders,
    gas: 1e-3 * boulders * age,
  };
};
const NOTED = Array.from({ length: 2001 }, (_, step) => grownAt((step / 2000) * MEGAYEAR));
const recorded = () => {
  const recorder = recorderOf(NOTED[0]);
  for (const entry of NOTED.slice(1)) {
    recorder.note(entry);
  }
  return recorder.told();
};

test("the record of a body tells its solids, their make, its gas and its place within a percent at every step it was told of", () => {
  const told = recorded();
  for (const entry of NOTED) {
    const read = gatheredAt(told, entry.time);
    const solids = solidsIn(entry);
    const label = `${entry.time / MEGAYEAR} million years`;
    const slack = WITHIN * (1 + 1e-9);
    assert.ok(Math.abs(solidsIn(read) - solids) <= slack * solids, label);
    assert.ok(Math.abs(read.orbit / entry.orbit - 1) <= slack, label);
    assert.ok(Math.abs(read.gas - entry.gas) <= slack * (solids + entry.gas), label);
    for (const way of ["pebbles", "boulders"] as const) {
      for (const [band, mass] of entry[way].entries()) {
        assert.ok(Math.abs(read[way][band] - mass) <= slack * solids, `${label} ${way} ${band}`);
      }
    }
  }
});

test("the record keeps some dozens of the steps it is told of, the first and the last as they were", () => {
  const told = recorded();
  assert.ok(told.length > 20 && told.length < 80, `${told.length}`);
  assert.equal(told[0], NOTED[0]);
  assert.equal(told[told.length - 1], NOTED[NOTED.length - 1]);
  for (const [index, entry] of told.slice(1).entries()) {
    assert.ok(entry.time > told[index].time);
  }
});

test("a leap of the body stands in its record as two entries at one time, and what it gathered runs on", () => {
  const recorder = recorderOf(NOTED[0]);
  for (const entry of NOTED.slice(1, 1000)) {
    recorder.note(entry);
  }
  const before = NOTED[999];
  const after = { ...before, orbit: 1.2 * before.orbit };
  recorder.leap(after);
  recorder.note({ ...NOTED[1000], orbit: after.orbit });
  const told = recorder.told();
  const at = told.findIndex(({ orbit }) => orbit === after.orbit);
  assert.equal(told[at - 1], before);
  assert.equal(told[at].time, told[at - 1].time);
  assert.equal(solidsIn(gatheredAt(told, before.time)), solidsIn(after));
  assert.ok(gatheredAt(told, before.time - YEAR).orbit < 1.01 * before.orbit);
});

test("a record packed away comes back to the last bit, with bands that fill, stand and empty, and its bands of nothing take no room", () => {
  const told = recorded();
  const [filled] = told.slice(-1);
  const emptied = { ...filled, pebbles: [0, filled.pebbles[1], -0], fresh: 0 };
  const growth = [...told, emptied, { ...emptied, time: filled.time + YEAR }];
  assert.deepStrictEqual(unpackedOf(packedOf(growth)), growth);
  assert.deepStrictEqual(unpackedOf(packedOf([])), []);
  const wider = growth.map((entry) => ({
    ...entry,
    pebbles: [...entry.pebbles, 0, 0, 0],
    boulders: [0, 0, 0, ...entry.boulders],
  }));
  assert.deepStrictEqual(unpackedOf(packedOf(wider)), wider);
  assert.equal(packedOf(wider).values.length, packedOf(growth).values.length);
});
