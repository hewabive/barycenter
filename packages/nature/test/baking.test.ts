import assert from "node:assert/strict";
import { test } from "node:test";
import { ALUMINIUM } from "../src/aluminium.ts";
import { BAKING, type Baked, baked, organicKept, ROCK, waterKept } from "../src/baking.ts";
import { SUN_MIXTURE } from "../src/cloud.ts";
import { bulkOf } from "../src/cores.ts";
import type { Dust, Made } from "../src/dust.ts";
import { ASTRONOMICAL_UNIT, SUN_MASS, YEAR } from "../src/physics.ts";
import { FREEZING, solidsOf, sootAfter } from "../src/solids.ts";
import { bandOf, HOURS, noHours, swarmOf } from "../src/swarm.ts";

const MYR = 1e6 * YEAR;
const CI_HEAT = (8500e-6 / 26.9815e-3) * 6.02214076e23 * 5.25e-5 * 3.12 * 1.602176634e-13;
const DRY = { silicate: 0.644, iron: 0.356, ice: 0 };
const WET = { silicate: 0.419, iron: 0.231, ice: 0.35 };

const CHONDRITES: [string, number, number, number][] = [
  ["Orgueil", 101, 2.0, 100],
  ["Bells", 77, 0.96, 50],
  ["Murchison", 96, 0.83, 50],
  ["Tagish Lake", 129, 2.0, 80],
  ["EET92042", 0, 0.46, 28.9],
  ["GRO95577", 171, 0.78, 30],
  ["ALH77307", 203, 0.48, 33.7],
  ["Semarkona", 203, 0.36, 15.6],
  ["MET00452", 203, 0.27, 13],
  ["Kaba", 371, 0.68, 50.7],
  ["Vigarano", 415, 0.61, 34.5],
  ["Krymka", 416, 0.15, 13.6],
  ["Mokoia", 423, 0.54, 39.8],
  ["ALHA77003", 425, 0.16, 30],
  ["Leoville", 434, 0.61, 35.1],
  ["MET00489", 435, 0.071, 13],
  ["Kainsaz", 453, 0.43, 30],
  ["WSG95300", 464, 0.25, 13],
  ["Tieschitz", 467, 0.19, 10.3],
  ["Chainpur", 483, 0.1, 16.1],
  ["Bishunpur", 551, 0.25, 13.9],
  ["Allende", 554, 0.18, 38.4],
  ["Isna", 700, 0.051, 28.7],
];

const FIGURE: [number, keyof Baked, number, number][] = [
  [10e3, "monoxide", 0.9, 0.192],
  [10e3, "water", 0.9, 0.438],
  [10e3, "dioxide", 0.9, 0.604],
  [100e3, "monoxide", 0.1, 0.685],
  [100e3, "monoxide", 0.9, 1.277],
  [100e3, "water", 0.1, 0.766],
  [100e3, "water", 0.9, 1.486],
  [100e3, "dioxide", 0.1, 0.789],
  [100e3, "dioxide", 0.9, 1.679],
];

test("the rate law of kerogen gives the soot lines Li and others print for a hundred years", () => {
  const year = 100 * YEAR;
  assert.ok(Math.abs(sootAfter(year) - 508) < 2);
  assert.ok(Math.abs(sootAfter(year, { energy: 2.04e5, rate: 6.7e12 }) - 478) < 2);
  assert.ok(Math.abs(sootAfter(year, { energy: 1.09e5, rate: 8.7e4 }) - 394) < 2);
  const soot = FREEZING.find((heat) => heat > 400 && heat < 500);
  assert.ok(soot !== undefined && soot > 430 && soot < 440);
});

test("the organic carbon kept follows the chondrites by their matrix within their scatter", () => {
  const rows = CHONDRITES.map(([, celsius, carbon, matrix]) => ({
    heat: celsius + 273.15,
    kept: carbon / (matrix / 100) / 2.25,
  }));
  const cold = rows.filter(({ heat }) => heat < 500);
  const plateau = cold.reduce((sum, { kept }) => sum + kept, 0) / cold.length;
  const misses = rows.map(({ heat, kept }) => kept - plateau * organicKept(heat));
  const spread = Math.sqrt(misses.reduce((sum, miss) => sum + miss * miss, 0) / misses.length);
  assert.ok(spread < 0.25);
  assert.ok(misses.every((miss) => Math.abs(miss) < 0.45));
  assert.ok(Math.abs(plateau - 0.89) < 0.01);
  assert.ok(Math.abs(organicKept(790) - 0.5) < 1e-9);
});

test("as a cylinder the law loses each gas a little later than figure 2A of Lichtenberg and Krijt", () => {
  const grid = { ...ROCK, ironHeat: ROCK.heat };
  const silicate = CI_HEAT / ALUMINIUM.heat;
  const afters = Array.from({ length: 49 }, (_, step) => step * 0.05);
  for (const radius of [10e3, 100e3]) {
    const runs = afters.map((after) =>
      baked(
        {
          radius,
          born: ALUMINIUM.begins + after * MYR,
          silicate,
          iron: 1 - silicate,
          ice: 0,
          surface: 150,
        },
        grid,
        { ...BAKING, round: 2 },
      ),
    );
    for (const [size, gas, level, hour] of FIGURE.filter(([size]) => size === radius)) {
      const shares = runs.map((run) => run[gas]);
      const at = shares.findIndex((share) => share >= level);
      assert.ok(at > 0, `${size} ${gas} ${level}`);
      const crossed =
        afters[at - 1] +
        ((level - shares[at - 1]) / (shares[at] - shares[at - 1])) * (afters[at] - afters[at - 1]);
      const late = crossed - hour;
      assert.ok(late > 0 && late < 0.25, `${size} ${gas} ${level}: ${late}`);
    }
  }
});

test("forty shells answer within 0.04 of a hundred and sixty", () => {
  for (const shares of [DRY, WET]) {
    for (const hour of [0.3, 0.7, 1.4]) {
      const body = { ...shares, radius: 5e4, born: hour * MYR, surface: 150 };
      const coarse = baked(body);
      const fine = baked(body, ROCK, { ...BAKING, cells: 160, step: 2.5e3 * YEAR });
      for (const key of ["water", "dioxide", "monoxide", "organic"] as const) {
        assert.ok(Math.abs(coarse[key] - fine[key]) < 0.04, `${hour} ${key}`);
      }
    }
  }
});

test("an early dry body melts and keeps nothing, a late or small one keeps all", () => {
  const early = baked({ ...DRY, radius: 5e4, born: ALUMINIUM.begins + 0.3 * MYR, surface: 150 });
  assert.ok(early.crumbled > 0.9 && early.water < 0.1 && early.organic < 0.1);
  const late = baked({ ...WET, radius: 5e4, born: ALUMINIUM.begins + 3.5 * MYR, surface: 150 });
  assert.ok(late.water === 1 && late.organic > 0.98 && late.centre < 300);
  const small = baked({ ...DRY, radius: 300, born: ALUMINIUM.begins, surface: 150 });
  assert.ok(small.water === 1 && small.centre < 200);
});

test("ice spends the heat: wetter bodies keep more, and boiling away keeps less water", () => {
  const born = 0.5 * MYR;
  const dry = baked({ ...DRY, radius: 5e4, born, surface: 150 });
  const wet = baked({ ...WET, radius: 5e4, born, surface: 150 });
  const boiled = baked({ ...WET, radius: 5e4, born, surface: 150 }, ROCK, {
    ...BAKING,
    boils: true,
  });
  assert.ok(wet.water > dry.water + 0.2);
  assert.ok(boiled.water < wet.water);
});

test("the water kept by birth is the law's, and all of it where aluminium can no longer dry the body", () => {
  const even = { silicate: 0.65 * 0.64, iron: 0.65 * 0.36, ice: 0.35 };
  const born = 4.5 * HOURS.each;
  const law = baked({ ...even, radius: 5e4, born, surface: 150 }).water;
  assert.equal(waterKept(even, born, 150, 5e4), law);
  const doubled = { silicate: 2 * even.silicate, iron: 2 * even.iron, ice: 2 * even.ice };
  assert.equal(waterKept(doubled, born, 150, 5e4), law);
  assert.ok(law < 0.6);
  assert.equal(waterKept(even, (HOURS.count - 0.5) * HOURS.each, 150, 5e4), 1);
  assert.equal(waterKept({ ...even, ice: 0 }, born, 150, 5e4), 1);
});

const madeAt = (time: number) => {
  const wet = solidsOf(SUN_MIXTURE, 100);
  const body = (4 / 3) * Math.PI * 5e4 ** 3 * bulkOf(wet.water);
  const madeIn = (near: number, far: number): Made => {
    const mass = (1e20 * (far * far - near * near)) / ASTRONOMICAL_UNIT ** 2;
    return { mass, water: wet.water * mass, cold: 0, heat: 100, body };
  };
  const dust = {
    far: 20 * ASTRONOMICAL_UNIT,
    time,
    books: { turned: 1 },
    madeIn,
  } as unknown as Dust;
  const swarm = swarmOf(dust, 4 * ASTRONOMICAL_UNIT, SUN_MASS, SUN_MIXTURE);
  swarm.takeIn();
  const made = madeIn(2 * ASTRONOMICAL_UNIT, 20 * ASTRONOMICAL_UNIT).mass;
  return { swarm, made, wet };
};

const swarmAt = (time: number) => {
  const { swarm, made, wet } = madeAt(time);
  const given = FREEZING.map(() => 0);
  const hours = { rows: noHours(), share: 1 };
  const taken = swarm.drain(2 * ASTRONOMICAL_UNIT, 20 * ASTRONOMICAL_UNIT, 50, given, hours);
  return { swarm, given, hours, taken, made, wet };
};

test("a belt holds all the ice of its planetesimals where they were made too late for aluminium to dry them, and less where they were made early", () => {
  const ices = FREEZING.map((heat) => {
    const { water, ice } = solidsOf(SUN_MIXTURE, heat);
    return water + ice;
  });
  const iceAt = (time: number) => {
    const { swarm, made, wet } = madeAt(time);
    const belts = swarm.belts();
    assert.equal(belts.length, 1);
    const [{ mass, gathered }] = belts;
    assert.ok(Math.abs((mass + swarm.vented()) / made - 1) < 1e-9);
    return gathered.reduce((sum, part, band) => sum + part * ices[band], 0) / mass / wet.water;
  };
  assert.ok(Math.abs(iceAt(2.9e6 * YEAR) - 1) < 1e-9, `${iceAt(2.9e6 * YEAR)}`);
  assert.ok(iceAt(0.3e6 * YEAR) < 0.8, `${iceAt(0.3e6 * YEAR)}`);
});

test("planetesimals lose no more water than they bring, though ice colder than what lies there falls on it late", () => {
  const [wet, cold] = [100, 25].map((heat) => solidsOf(SUN_MIXTURE, heat));
  const body = (4 / 3) * Math.PI * 5e5 ** 3 * bulkOf(wet.water);
  const dust = {
    far: 20 * ASTRONOMICAL_UNIT,
    time: 0,
    books: { turned: 0 },
    madeIn: (near: number, far: number): Made => {
      const once = (1e20 * (far * far - near * near)) / ASTRONOMICAL_UNIT ** 2;
      const late = dust.books.turned - 1;
      const water = (wet.water + late * (cold.water / cold.dust)) * once;
      return { mass: (1 + late) * once, water, cold: late * once * 0.5, heat: 50, body };
    },
  };
  const swarm = swarmOf(dust as unknown as Dust, 4 * ASTRONOMICAL_UNIT, SUN_MASS, SUN_MIXTURE);
  let lying = 0;
  for (const [hour, turned] of [
    [0.2, 1],
    [0.3, 1.1],
    [0.31, 1.3],
  ]) {
    [dust.time, dust.books.turned] = [hour * 1e6 * YEAR, turned];
    swarm.takeIn();
    const { mass, bands } = swarm.lying();
    assert.ok(mass > lying && bands.every((held) => held >= 0), `${hour}: ${mass} after ${lying}`);
    lying = mass;
  }
  const laid = dust.madeIn(2 * ASTRONOMICAL_UNIT, 20 * ASTRONOMICAL_UNIT).mass;
  assert.ok(Math.abs((swarm.left() + swarm.vented()) / laid - 1) < 1e-9);
});

test("planetesimals made early give their lost water up and their rock to the dry band", () => {
  const [wetBand, dryBand] = [bandOf(100), bandOf(200)];
  const late = swarmAt(2.9e6 * YEAR);
  const early = swarmAt(0.3e6 * YEAR);
  assert.equal(late.swarm.vented(), 0);
  assert.ok(early.swarm.vented() > 0);
  for (const { swarm, taken, made, hours } of [late, early]) {
    assert.ok(Math.abs(taken + swarm.left() + swarm.vented() - made) < 1e-9 * made);
    const rows = hours.rows.flat().reduce((sum, mass) => sum + mass, 0);
    assert.ok(Math.abs(rows - taken) < 1e-9 * taken);
  }
  const stuff = { silicate: early.wet.rock, iron: early.wet.iron, ice: early.wet.water };
  const kept = waterKept(stuff, 4.5 * HOURS.each, 100, 5e4);
  assert.ok(kept < 0.6);
  assert.ok(Math.abs(early.given[wetBand] / late.given[wetBand] - kept) < 0.02);
  assert.ok(early.given[dryBand] > late.given[dryBand]);
});
