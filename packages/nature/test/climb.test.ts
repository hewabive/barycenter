import assert from "node:assert/strict";
import { test } from "node:test";
import type { GivenPlanet, Physics } from "../src/index.ts";
import { warmthOf } from "../src/index.ts";
import { EARTH_MASS, SUN_MASS, YEAR } from "../src/physics.ts";
import { grownAs, laidAs } from "./worlds.ts";

const MILLION = 1e6 * YEAR;
const END = 3 * MILLION;

interface Growing {
  earths: number;
  units: number;
  damp: number;
  begun: number;
  whole: number;
  joined?: number;
}

const SMALL: Growing = { earths: 0.1, units: 3, damp: 0.01, begun: 0.2, whole: 1 };
const HOT: Growing = { earths: 1.3, units: 0.08, damp: 0.002, begun: 0.2, whole: 1 };
const LATE: Growing = { earths: 0.2, units: 5, damp: 0.01, begun: 1.5, whole: 2.9 };
const EARTHLY: Growing = { earths: 1, units: 1, damp: 0.002, begun: 0.3, whole: 2 };
const JOINED: Growing = { ...HOT, earths: 4, damp: 0.01, joined: 7 };
const steamy = (earths: number): Growing => ({
  earths,
  units: 0.05,
  damp: 0.25,
  begun: 0.2,
  whole: 1.5,
});

function planetOf({ earths, units, damp, begun, whole, joined }: Growing): GivenPlanet {
  const grown = grownAs([
    [begun * 1e6, 0.05 * earths, 0, units],
    [(begun + whole) * 5e5, 0.5 * earths, 0, units],
    [whole * 1e6, earths, 0, units],
    [END / YEAR, earths, 0, units],
  ]);
  const planet = { ...grown, told: { ...grown.told, damp, struck: 0 }, moons: [] };
  if (joined === undefined) {
    return planet;
  }
  const levels = [
    { time: END, mass: earths / joined, gas: 1 },
    { time: 2 * END, mass: 1, gas: 1 },
  ];
  return { ...planet, mass: joined * EARTH_MASS, levels, done: 2 * END };
}

function readerOf(growing: Growing): (age: number) => Physics {
  const layout = { star: { mass: SUN_MASS }, zones: [{ planets: [planetOf(growing)] }] };
  const world = { label: `${growing.earths} Earths at ${growing.units} units`, age: END, layout };
  return (age) => laidAs(world, age).bodies[1].physics;
}

const isClose = (one: number, other: number, room: number) => Math.abs(one / other - 1) < room;

test("what a planet is told to have been at an hour before its gas ended is what it was read to be then, in heat and air, once it holds a quarter of its mass, struck later or not: climb.md", () => {
  for (const growing of [SMALL, HOT, JOINED]) {
    const read = readerOf(growing);
    const { before = [], vent } = read(100 * MILLION);
    assert.equal(before.length > 0, growing === JOINED);
    const told = [...before.flatMap(({ past }) => past), ...(vent?.past ?? [])];
    const early = told.filter(({ since }) => since < END);
    const [half, quiet] = [0.5, 0.9].map((share) => Math.floor(share * early.length));
    for (const told of [early[half], early[quiet]]) {
      const own = read(told.since);
      const said = `${growing.earths} Earths at ${told.since / MILLION} million years`;
      assert.ok(own.mass > 0.25 * growing.earths * EARTH_MASS, said);
      assert.ok(isClose(told.heat, own.heat, 0.01), `${said}: ${told.heat} K for ${own.heat}`);
      assert.ok(isClose(told.air, own.air, 0.05), `${said}: ${told.air} Pa for ${own.air}`);
    }
  }
});

test("a planet holds the same heat within on both sides of the end of its gas, and an open magma the same ground: climb.md", () => {
  const cooled = [SMALL, LATE];
  for (const growing of [...cooled, HOT, EARTHLY, steamy(5)]) {
    const read = readerOf(growing);
    const [before, after] = [1 - 1e-8, 1 + 1e-8].map((part) => read(part * END));
    const [warm, then] = [before, after].map((physics) => warmthOf(physics, null));
    const said = `${growing.earths} Earths at ${growing.units} units`;
    assert.ok(warm?.mantle && then?.mantle && warm.core && then.core);
    assert.ok(isClose(warm.mantle, then.mantle, 0.01), `${said}: ${warm.mantle} ${then.mantle}`);
    assert.ok(isClose(warm.core.heat, then.core.heat, 0.01), `${said}: ${warm.core.heat}`);
    const { from, to } = after.vent?.molten ?? after.molten ?? { from: 0, to: 0 };
    assert.equal(to > from, !cooled.includes(growing), `${said}: ${from} ${to}`);
    if (to > from) {
      assert.ok(isClose(before.heat, after.heat, 0.01), `${said}: ${before.heat} ${after.heat}`);
    }
  }
});

test("a planet gives off, up to the end of its gas, what its parts as its record laid them give off, to a twentieth: climb.md", () => {
  for (const growing of [SMALL, HOT, LATE]) {
    const read = readerOf(growing);
    for (const share of [0.7, 0.99]) {
      const physics = read(share * END);
      const { heats } = physics;
      const flow = warmthOf(physics, null)?.flow ?? 0;
      assert.ok(heats !== undefined && heats.flow > 1, `${heats?.flow}`);
      assert.ok(isClose(flow, heats.flow, 0.05), `${growing.earths}: ${flow} ${heats.flow}`);
    }
  }
});

test("a planet left alone gives off ever less once its gas is gone, for the metal its gathering left in its rock sinks once: climb.md", () => {
  const read = readerOf({ earths: 0.3, units: 0.15, damp: 0.08, begun: 0.5, whole: 2.8 });
  const flows = [2, 10, 30].map((ends) => warmthOf(read(ends * END), null)?.flow ?? 0);
  assert.ok(flows[0] > 0, `${flows}`);
  assert.ok(flows[1] <= flows[0] && flows[2] <= flows[1], `${flows}`);
});

const HALF_ICE: Record<number, [gigapascals: number, heat: number][]> = {
  5: [
    [30, 4700],
    [100, 6300],
    [224, 7950],
  ],
  10: [
    [100, 7300],
    [501, 11900],
  ],
};

function heatUnder(earths: number, pressure: number): number {
  const rows = HALF_ICE[earths];
  const next = rows.findIndex(([most]) => most >= pressure / 1e9);
  const [[low, cold], [high, hot]] = [rows[next - 1], rows[next]];
  return cold * (hot / cold) ** (Math.log(pressure / 1e9 / low) / Math.log(high / low));
}

test("rock under deep steam is as hot as in the cooling models of Vazan and others (2022), within the factor of 1.5 between them and Mousis and others (2020): climb.md", () => {
  for (const earths of [5, 10]) {
    const read = readerOf(steamy(earths));
    for (const age of [100, 9000]) {
      const { heat, air } = read(age * MILLION);
      const theirs = heatUnder(earths, air);
      const part = heat / theirs;
      assert.ok(part > 1 / 1.5 && part < 1.5, `${earths} Earths, ${age}: ${heat} K for ${theirs}`);
    }
  }
});
