import assert from "node:assert/strict";
import { test } from "node:test";
import { solidOf, solidusAt } from "../src/interior.ts";
import {
  type Cover,
  ferricOf,
  laidFerric,
  mantleOf,
  moltenIn,
  oxygenAloft,
  oxygenIn,
  pressedOf,
} from "../src/oxygen.ts";
import { columnOf, EARTH_AIR, EARTH_MASS, EARTH_RADIUS, meltingAt } from "../src/physics.ts";
import { type Breathing, breathOf, EMPTY_LEDGER, type Ledger } from "../src/redox.ts";

const between = (value: number, low: number, high: number) => value >= low && value <= high;
const OCEAN_OXYGEN = (1.4e21 * 8) / 9;
const PAIR = 0.032;
const MANTLE = 0.675 * EARTH_MASS;
const PRESS = columnOf(EARTH_MASS, EARTH_RADIUS) / EARTH_MASS;
const BARE: Cover = { moles: 0, weight: 0, press: PRESS };

test("molten rock of the Earth holds the ferric iron found in peridotite at 2173 K", () => {
  for (const over of [1, 2, 3, 4, 5]) {
    const found = 10 ** (0.252 * over - 1.4);
    const share = ferricOf(10 ** (over - 5.97), 2173);
    assert.ok(Math.abs(share - found / (1 + found)) < 0.06, `${over}: ${share}`);
  }
  assert.ok(between(ferricOf(0.21, 1473), 0.78, 0.86), `${ferricOf(0.21, 1473)}`);
  for (const heat of [1500, 2000, 3000]) {
    assert.ok(ferricOf(1, heat) > ferricOf(1, heat + 100));
    assert.ok(ferricOf(100, heat) > ferricOf(1, heat));
  }
  assert.ok(ferricOf(1e6, 1500) < 1);
  assert.equal(ferricOf(0, 2000), 0);
  assert.ok(between(laidFerric(3.5), 0.08, 0.16), `${laidFerric(3.5)}`);
});

test("rock starts to melt deep down where it is found to", () => {
  assert.ok(Math.abs(solidusAt(135e9) - 4150) < 150, `${solidusAt(135e9)}`);
  assert.ok(Math.abs(solidusAt(24e9) - 2460) < 40, `${solidusAt(24e9)}`);
  for (const pressure of [10e9, 20e9]) {
    const step = solidusAt(pressure * 1.001) / solidusAt(pressure * 0.999);
    assert.ok(Math.abs(step - 1) < 0.02, `${pressure}: ${step}`);
  }
  for (let pressure = 0; pressure < 60e9; pressure += 2e9) {
    assert.ok(solidusAt(pressure + 2e9) > solidusAt(pressure), `${pressure}`);
  }
  assert.ok(Math.abs(meltingAt(1e9) - 1400 - 127.8) < 1, `${meltingAt(1e9)}`);
});

test("a mantle is molten from its ground down to where its adiabat meets its solidus", () => {
  const mantle = mantleOf(solidOf(EARTH_MASS, { iron: 0.325, rock: 0.675, ice: 0 }).layers);
  assert.ok(mantle !== null);
  const share = (heat: number) => moltenIn(mantle, heat) / MANTLE;
  assert.equal(share(1300), 0);
  assert.ok(between(share(1600), 0.02, 0.05), `${share(1600)}`);
  assert.ok(between(share(2000), 0.07, 0.11), `${share(2000)}`);
  assert.ok(between(share(2300), 0.4, 0.8), `${share(2300)}`);
  assert.ok(Math.abs(share(2700) - 1) < 1e-5, `${share(2700)}`);
  const light = 0.107 * EARTH_MASS;
  const mars = mantleOf(solidOf(light, { iron: 0.24, rock: 0.76, ice: 0 }).layers);
  assert.ok(mars !== null);
  assert.ok(moltenIn(mars, 2000) / (0.76 * light) > 4 * share(2000));
});

test("all the iron of the mantle of an Earth ferric holds the oxygen of twenty-nine oceans", () => {
  const whole = oxygenIn({ heat: 1400, mass: MANTLE, ferric: 0 }, 1e12) * PAIR;
  assert.ok(between(whole / OCEAN_OXYGEN, 28, 30), `${whole / OCEAN_OXYGEN}`);
});

test("air and melt share oxygen at the pressure both feel", () => {
  const melt = { heat: 2000, mass: MANTLE, ferric: 0.05 };
  let before = 0;
  for (const oceans of [0.1, 1, 5, 20, 50]) {
    const given = (oceans * OCEAN_OXYGEN) / PAIR;
    const aloft = oxygenAloft(given, BARE, melt);
    const bars = pressedOf(aloft, BARE);
    assert.ok(Math.abs(aloft + oxygenIn(melt, bars) - given) < 1e-6 * given, `${oceans}`);
    assert.ok(bars > before, `${oceans}: ${bars}`);
    before = bars;
  }
  const steam: Cover = { moles: 1.4e21 / 0.018, weight: 1.4e21, press: PRESS };
  const given = OCEAN_OXYGEN / PAIR;
  assert.ok(oxygenAloft(given, steam, melt) < given);
  assert.ok(pressedOf(given, steam) < (given * PAIR * PRESS) / 1e5);
  assert.equal(oxygenAloft(given, BARE, null), given);
});

const step = (given: Partial<Breathing>): Breathing => ({
  time: 1,
  flows: EMPTY_LEDGER.flows,
  freed: 0,
  volcanic: 0,
  plates: false,
  sea: 0,
  floor: 0,
  air: EARTH_AIR,
  mantle: MANTLE,
  oxygen: 0,
  melt: null,
  cover: BARE,
  ...given,
});

const all = ({ oxygen, magma, rock }: Ledger) => oxygen + magma + rock;

test("rock that freezes keeps its oxygen and rock that melts again gives it back", () => {
  const given = (3 * OCEAN_OXYGEN) / PAIR;
  const melt = { heat: 1800, mass: MANTLE, ferric: 0 };
  const molten = breathOf(EMPTY_LEDGER, step({ freed: 3 * OCEAN_OXYGEN, melt })).ledger;
  assert.ok(Math.abs(all(molten) - given) < 1e-9 * given);
  assert.ok(molten.magma > 0.99 * given && molten.rock === 0, `${molten.magma / given}`);
  const freed = 3 * OCEAN_OXYGEN;
  const half = breathOf(
    molten,
    step({ time: 2, freed, melt: { ...melt, mass: MANTLE / 2 } }),
  ).ledger;
  assert.ok(Math.abs(half.rock - 0.5 * molten.magma) < 1e-6 * given, `${half.rock / given}`);
  assert.ok(Math.abs(all(half) - given) < 1e-9 * given);
  const frozen = breathOf(half, step({ time: 3, freed })).ledger;
  assert.equal(frozen.magma, 0);
  assert.ok(Math.abs(frozen.oxygen - half.oxygen) < 1e-9 * given);
  assert.ok(Math.abs(all(frozen) - given) < 1e-9 * given);
  const hot = breathOf(frozen, step({ time: 4, freed, melt: { ...melt, heat: 3500 } })).ledger;
  assert.ok(hot.rock < 1e-6 * given, `${hot.rock / given}`);
  assert.ok(hot.oxygen > 10 * frozen.oxygen, `${hot.oxygen / given}`);
  assert.ok(Math.abs(all(hot) - given) < 1e-9 * given);
});

test("melt gives oxygen back as the pressure over it falls", () => {
  const freed = 10 * OCEAN_OXYGEN;
  const melt = { heat: 2200, mass: MANTLE, ferric: 0 };
  const full = breathOf(EMPTY_LEDGER, step({ freed, melt })).ledger;
  const bared = breathOf({ ...full, oxygen: 0 }, step({ time: 2, freed, melt })).ledger;
  assert.ok(bared.oxygen > 0 && bared.oxygen < full.oxygen);
  assert.ok(bared.magma < full.magma);
  assert.ok(Math.abs(all(bared) - full.magma) < 1e-9 * full.magma);
});

test("melt made through a step takes its oxygen down with it", () => {
  const freed = 5 * OCEAN_OXYGEN;
  const melt = { heat: 1700, mass: 0, ferric: 0 };
  const flows = { ...EMPTY_LEDGER.flows, melted: 0.1 * MANTLE };
  const fed = breathOf(EMPTY_LEDGER, step({ freed, melt, flows })).ledger;
  assert.equal(fed.magma, 0);
  assert.ok(fed.rock > 0 && fed.pool === 0);
  const still = breathOf(EMPTY_LEDGER, step({ freed, melt })).ledger;
  assert.ok(still.oxygen > fed.oxygen && still.rock === 0);
  const solid = breathOf(EMPTY_LEDGER, step({ freed, flows })).ledger;
  assert.ok(solid.oxygen > fed.oxygen && solid.rock === 0);
});
