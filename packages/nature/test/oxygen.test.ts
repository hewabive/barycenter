import assert from "node:assert/strict";
import { test } from "node:test";
import { givenOf } from "../src/heat.ts";
import { meltSpanAt, rockHeatAt, solidOf, solidusAt, solidusFall } from "../src/interior.ts";
import {
  type Cover,
  ferricBars,
  ferricOf,
  henryOf,
  laidFerric,
  mantleOf,
  moltenIn,
  oxygenIn,
  oxygenInSea,
  oxygenShared,
  pressedOf,
  redoxHeld,
  storedIn,
  waterFrozen,
} from "../src/oxygen.ts";
import {
  BAR,
  columnOf,
  dryMolesOf,
  EARTH_AIR,
  EARTH_MASS,
  EARTH_RADIUS,
  type Load,
  loadOf,
  meltingAt,
  partialOf,
  stocked,
  YEAR,
} from "../src/physics.ts";
import { EARTH_REDOX } from "../src/probe.ts";
import { type Breathing, breathOf, CRUST_IRON, EMPTY_LEDGER, type Ledger } from "../src/redox.ts";
import { GASES } from "../src/types.ts";

const between = (value: number, low: number, high: number) => value >= low && value <= high;
const OCEAN_OXYGEN = (1.4e21 * 8) / 9;
const PAIR = 0.032;
const MANTLE = 0.675 * EARTH_MASS;
const PRESS = columnOf(EARTH_MASS, EARTH_RADIUS) / EARTH_MASS;
const BARE: Cover = { moles: 0, weight: 0, press: PRESS };
const WATER = GASES.indexOf("water");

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
  assert.ok(Math.abs(meltingAt(1e9, 0) - 1400 - 127.8) < 1, `${meltingAt(1e9, 0)}`);
});

test("rock is liquid deep down where it is found to be, always over where it starts to melt", () => {
  const liquidAt = (pressure: number) => solidusAt(pressure) + meltSpanAt(pressure);
  assert.ok(Math.abs(liquidAt(135e9) - 4725) < 150, `${liquidAt(135e9)}`);
  for (const pressure of [10e9, 20e9]) {
    const step = liquidAt(pressure * 1.001) / liquidAt(pressure * 0.999);
    assert.ok(Math.abs(step - 1) < 0.025, `${pressure}: ${step}`);
  }
  for (let pressure = 0; pressure < 1e12; pressure += 1e9) {
    assert.ok(meltSpanAt(pressure) > 120, `${pressure}: ${meltSpanAt(pressure)}`);
  }
});

test("rock under steam starts to melt cooler, as its melt holds water", () => {
  assert.equal(solidusFall(0), 0);
  assert.ok(Math.abs(solidusFall(1e9) - 43 * 13 ** 0.75) < 1e-6, `${solidusFall(1e9)}`);
  assert.equal(solidusFall(1e11), solidusFall(1e10));
  for (const steam of [1e6, 2.26e7, 1e8, 1e9, 3e9]) {
    assert.ok(solidusFall(steam) < solidusFall(1.1 * steam));
    assert.ok(meltingAt(steam, steam) < meltingAt(steam, 0));
  }
  for (const steam of [1e9, 3e9, 5e9, 11e9]) {
    const celsius = meltingAt(steam, steam) - 273.15;
    assert.ok(between(celsius, 900, 1160), `${steam}: ${celsius}`);
  }
});

type Heavy = "carbon dioxide" | "nitrogen" | "oxygen";

const loadUnder = (steam: number, gas: Heavy, ratio: number): Load => {
  const weight = ratio * steam * BAR;
  return loadOf(steam * BAR, { air: weight, moles: dryMolesOf(stocked({ [gas]: weight })) });
};

const meltsUnder = (steam: number, gas: Heavy, ratio: number) => {
  const { press, wet } = loadUnder(steam, gas, ratio);
  return meltingAt(press, wet);
};

test("melt under steam and other gases bears the whole air and holds water by its partial pressure, counted by moles as Krissansen-Totton and others count it", () => {
  const alone = loadUnder(100, "carbon dioxide", 0);
  assert.deepEqual(alone, { press: 100 * BAR, wet: 100 * BAR });
  const mixed = loadUnder(100, "carbon dioxide", 1);
  assert.equal(mixed.press, 200 * BAR);
  assert.ok(Math.abs(mixed.wet / BAR - 141.9) < 0.1, `${mixed.wet / BAR}`);
  const mixedMelts = meltingAt(mixed.press, mixed.wet);
  assert.ok(Math.abs(mixedMelts - 1361.3) < 0.1, `${mixedMelts}`);
  const air = 50 * BAR;
  const gases = stocked({ nitrogen: 0.5, "carbon dioxide": 0.3, water: 0.2 });
  const read = loadOf(gases[WATER] * air, {
    air: air * (1 - gases[WATER]),
    moles: air * dryMolesOf(gases),
  });
  assert.ok(Math.abs(read.press / air - 1) < 1e-12, `${read.press}`);
  const partial = partialOf({ gases, air }, WATER);
  assert.ok(Math.abs(read.wet / partial - 1) < 1e-12, `${read.wet} ${partial}`);
});

test("at a fixed partial pressure of water, rock melts hotter under more air", () => {
  for (const wet of [100, 1300, 10000]) {
    const melts = [1, 2, 4, 10, 30].map((times) => meltingAt(times * wet * BAR, wet * BAR));
    for (const [at, heat] of melts.slice(1).entries()) {
      assert.ok(heat > melts[at], `${wet} bar: ${melts}`);
    }
  }
  const found = [1303.5, 1320.5, 1354.0, 1450.4, 1727.0];
  for (const [at, times] of [1, 2, 4, 10, 30].entries()) {
    const heat = meltingAt(times * 1300 * BAR, 1300 * BAR);
    assert.ok(Math.abs(heat - found[at]) < 0.1, `${times}: ${heat}`);
  }
});

test("at a fixed mass of steam, a heavier gas raises water's partial pressure, so under a few kbar of steam rock can melt cooler with it", () => {
  for (const gas of ["carbon dioxide", "nitrogen", "oxygen"] as const) {
    for (const ratio of [0.01, 0.3, 1, 3, 27.5]) {
      assert.ok(loadUnder(1300, gas, ratio).wet > 1300 * BAR, `${gas} ${ratio}`);
    }
  }
  const alone = meltsUnder(100, "carbon dioxide", 0);
  assert.ok(Math.abs(alone - 1366.1) < 0.1, `${alone}`);
  const cooler = meltsUnder(100, "carbon dioxide", 3);
  assert.ok(Math.abs(cooler - 1359.3) < 0.1, `${cooler}`);
  const nitrogen = meltsUnder(100, "nitrogen", 1);
  assert.ok(Math.abs(nitrogen - 1364.1) < 0.1, `${nitrogen}`);
  const deeper = [0, 1, 3, 10, 27.5].map((ratio) => meltsUnder(1300, "carbon dioxide", ratio));
  const deeperFound = [1303.5, 1300.5, 1318.7, 1417.2, 1654.3];
  for (const [at, heat] of deeper.entries()) {
    assert.ok(Math.abs(heat - deeperFound[at]) < 0.1, `${at}: ${heat}`);
  }
  const deepest = meltsUnder(10000, "carbon dioxide", 0);
  for (const ratio of [0.01, 0.1, 0.3, 1, 3, 10, 27.5]) {
    assert.ok(meltsUnder(10000, "carbon dioxide", ratio) > deepest, `${ratio}`);
  }
});

test("rock melts evenly with its heat from its solidus to its liquidus, at the pressure it is under", () => {
  for (const pressure of [0, 5e9, 15e9, 45e9, 135e9]) {
    const rock = { above: [0, 1], depth: [pressure, pressure] };
    const rise = rockHeatAt(1, pressure);
    for (const share of [0, 0.1, 0.5, 0.9, 1]) {
      const heat = (meltingAt(pressure, 0) + share * meltSpanAt(pressure)) / rise;
      const melt = moltenIn(rock, heat, 0, 0, 0);
      assert.ok(Math.abs(melt - share) < 1e-9, `${pressure}: ${melt} for ${share}`);
    }
  }
});

test("the Earth's mantle is liquid down to 45 to 50 GPa under a ground of 2450 K, and to its foot only over 2800 K, as Andrault and others find", () => {
  for (const pressure of [45e9, 50e9]) {
    const ground = (meltingAt(pressure, 0) + meltSpanAt(pressure)) / rockHeatAt(1, pressure);
    assert.ok(Math.abs(ground - 2450) < 150, `${pressure}: ${ground}`);
  }
  const mantle = mantleOf(solidOf(EARTH_MASS, { iron: 0.325, rock: 0.675, ice: 0 }).layers);
  assert.ok(mantle !== null);
  const share = (heat: number) => moltenIn(mantle, heat, 0, 0, 0) / MANTLE;
  assert.equal(share(1300), 0);
  assert.ok(share(1600) > 0 && share(2000) > 4 * share(1600), `${share(1600)} ${share(2000)}`);
  assert.ok(between(share(2300), 0.4, 0.8), `${share(2300)}`);
  assert.ok(share(2800) < 0.99, `${share(2800)}`);
  assert.ok(Math.abs(share(3100) - 1) < 1e-5, `${share(3100)}`);
  const light = 0.107 * EARTH_MASS;
  const mars = mantleOf(solidOf(light, { iron: 0.24, rock: 0.76, ice: 0 }).layers);
  assert.ok(mars !== null);
  assert.ok(moltenIn(mars, 2000, 0, 0, 0) / (0.76 * light) > 4 * share(2000));
});

test("the melt of the Earth's dry mantle grows by no more than a twentieth of the mantle over 10 K of its warmth", () => {
  const mantle = mantleOf(solidOf(EARTH_MASS, { iron: 0.325, rock: 0.675, ice: 0 }).layers);
  assert.ok(mantle !== null);
  for (let heat = 1400; heat < 3100; heat += 10) {
    const grown = (moltenIn(mantle, heat + 10, 0, 0, 0) - moltenIn(mantle, heat, 0, 0, 0)) / MANTLE;
    assert.ok(grown <= 0.05, `${heat}: ${grown}`);
  }
});

test("a mantle melts from a ground as hot as the melting point the walk reads, wet under steam and dry under air", () => {
  for (const earths of [1, 2.29]) {
    const mantle = mantleOf(
      solidOf(earths * EARTH_MASS, { iron: 0.325, rock: 0.675, ice: 0 }).layers,
    );
    assert.ok(mantle !== null);
    for (const [press, steam] of [
      [0, 0],
      [1e7, 0],
      [1e7, 1e5],
      [1e8, 1e8],
      [1e9, 1e9],
      [7e9, 7e9],
    ]) {
      const melts = meltingAt(press, steam);
      const at = `${earths}: ${press} ${steam}`;
      assert.ok(moltenIn(mantle, 1000, melts * (1 + 1e-6), press, steam) > 0, at);
      assert.equal(moltenIn(mantle, 1000, melts * (1 - 1e-6), press, steam), 0, at);
    }
    for (const steam of [1e8, 1e9, 7e9]) {
      const ground = meltingAt(steam, 0) + 100;
      assert.ok(
        moltenIn(mantle, 1000, ground, steam, steam) > moltenIn(mantle, 1000, ground, steam, 0),
      );
    }
  }
});

test("the heat a magma ocean stores holds its mantle molten by the latent heat and heat capacity of Krissansen-Totton and others: the whole while it covers it, less as it is spent, and none when it is gone", () => {
  const [latent, capacity] = [4e5, 1200];
  for (const earths of [0.815, 1, 2.29]) {
    const mantle = mantleOf(
      solidOf(earths * EARTH_MASS, { iron: 0.325, rock: 0.675, ice: 0 }).layers,
    );
    assert.ok(mantle !== null);
    const whole = mantle.above[mantle.above.length - 1];
    for (const steam of [1e7, 4e7, 7e9]) {
      const molten = (heat: number) => moltenIn(mantle, heat, 0, steam, steam);
      const warmth = (heat: number) => {
        let sum = 0;
        const parts = 4000;
        for (let part = 0; part < parts; part++) {
          sum += molten(((part + 0.5) * heat) / parts) * (heat / parts);
        }
        return capacity * sum;
      };
      const at = `${earths}: ${steam}`;
      assert.deepEqual(storedIn(mantle, 0, steam, steam), { heat: 0, melt: 0 }, at);
      let top = 1000;
      while (molten(top) < whole) {
        top += 1;
      }
      const full = latent * whole + warmth(top);
      let before = 0;
      for (let share = 0.01; share < 3; share *= 1.5) {
        const store = share * full;
        const { heat, melt } = storedIn(mantle, store, steam, steam);
        const label = `${at}: ${share}`;
        assert.ok(melt >= before && melt <= whole, label);
        before = melt;
        if (share < 0.99) {
          const held = latent * melt + warmth(heat);
          assert.ok(Math.abs(held / store - 1) < 2e-3, `${label}: ${held / store}`);
          assert.ok(melt < whole, label);
          const [lower, upper] = [molten(heat * (1 - 1e-4)), molten(heat) * (1 + 1e-9)];
          assert.ok(melt >= lower && melt <= upper, label);
        } else if (share > 1.01) {
          assert.equal(melt, whole, label);
        }
      }
    }
  }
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
    const aloft = oxygenShared(given, BARE, melt, null, 0).aloft;
    const bars = pressedOf(aloft, BARE);
    assert.ok(Math.abs(aloft + oxygenIn(melt, bars) - given) < 1e-6 * given, `${oceans}`);
    assert.ok(bars > before, `${oceans}: ${bars}`);
    before = bars;
  }
  const steam: Cover = { moles: 1.4e21 / 0.018, weight: 1.4e21, press: PRESS };
  const given = OCEAN_OXYGEN / PAIR;
  assert.ok(oxygenShared(given, steam, melt, null, 0).aloft < given);
  assert.ok(pressedOf(given, steam) < (given * PAIR * PRESS) / 1e5);
  assert.equal(oxygenShared(given, BARE, null, null, 0).aloft, given);
});

const step = (given: Partial<Breathing>): Breathing => ({
  time: 1,
  flows: EMPTY_LEDGER.flows,
  freed: 0,
  volcanic: 0,
  redox: EARTH_REDOX,
  sea: 0,
  floor: 0,
  air: EARTH_AIR,
  mantle: MANTLE,
  oxygen: 0,
  melt: null,
  ocean: null,
  cover: BARE,
  ...given,
});

const all = ({ oxygen, dissolved, magma, rock }: Ledger) => oxygen + dissolved + magma + rock;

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
  const flows = { ...EMPTY_LEDGER.flows, melted: 0.1 * MANTLE, crust: 0.1 * MANTLE };
  const fed = breathOf(EMPTY_LEDGER, step({ freed, melt, flows })).ledger;
  assert.equal(fed.magma, 0);
  assert.ok(fed.rock > 0 && fed.pool === 0);
  const still = breathOf(EMPTY_LEDGER, step({ freed, melt })).ledger;
  assert.ok(still.oxygen > fed.oxygen && still.rock === 0);
  const solid = breathOf(EMPTY_LEDGER, step({ freed, flows })).ledger;
  const laid = (flows.crust * CRUST_IRON * laidFerric(EARTH_REDOX)) / 0.055845 / 4;
  assert.ok(solid.oxygen > fed.oxygen && Math.abs(solid.rock + laid) <= 1e-12 * laid);
});

test("water holds the oxygen the guideline of the steam tables gives", () => {
  const listed = [
    [300, 1.5024],
    [400, 1.8832],
    [500, 1.163],
    [600, -0.0276],
  ];
  for (const [heat, log] of listed) {
    assert.ok(Math.abs(Math.log(henryOf(heat) / 1e9) - log) < 1e-3, `${heat}`);
  }
  const kilogram = { heat: 298.15, mass: 1 };
  const held = oxygenInSea(kilogram, 1, 1e5);
  assert.ok(Math.abs(held - 1.26e-3) < 3e-5, `${held}`);
  const pressed = oxygenInSea(kilogram, 1, 1.0e7) / oxygenInSea(kilogram, 1, 1e5);
  assert.ok(Math.abs(1 / pressed - 1.135) < 0.01, `${1 / pressed}`);
  assert.ok(
    oxygenInSea({ heat: 250, mass: 1 }, 1, 1e5) === oxygenInSea({ heat: 273.16, mass: 1 }, 1, 1e5),
  );
});

test("warm water freezes under the pressure of the steam tables", () => {
  const listed = [
    [273.31, 632.4],
    [355, 2216],
    [550, 6308.71],
  ];
  for (const [heat, pressure] of listed) {
    assert.ok(Math.abs(waterFrozen(heat) / 1e6 / pressure - 1) < 1e-3, `${heat}`);
  }
});

test("a sea as wide as seventy oceans holds as much oxygen as the air of an Earth", () => {
  const given = (EARTH_AIR / PRESS / PAIR) * 2;
  const sea = (oceans: number) => ({ heat: 288, mass: oceans * 1.4e21 });
  const half = oxygenShared(given, BARE, null, sea(70), 0).aloft / given;
  assert.ok(between(half, 0.45, 0.6), `${half}`);
  const one = 1 - oxygenShared(given, BARE, null, sea(1), 0).aloft / given;
  assert.ok(between(one, 0.01, 0.02), `${one}`);
});

test("a sea that boils away gives its oxygen back", () => {
  const freed = OCEAN_OXYGEN / 4;
  const ocean = { heat: 300, mass: 50 * 1.4e21 };
  const wet = breathOf(EMPTY_LEDGER, step({ freed, ocean })).ledger;
  assert.ok(wet.dissolved > 0.2 * wet.oxygen && wet.magma === 0, `${wet.dissolved / wet.oxygen}`);
  const dry = breathOf(wet, step({ time: 2, freed })).ledger;
  assert.equal(dry.dissolved, 0);
  assert.ok(Math.abs(dry.oxygen - wet.oxygen - wet.dissolved) < 1e-9 * dry.oxygen);
  const molten = { heat: 1800, mass: MANTLE, ferric: 0 };
  const lost = breathOf(wet, step({ time: 2, freed, melt: molten, ocean })).ledger;
  assert.ok(lost.dissolved === 0 && lost.magma > 0.9 * all(lost));
});

test("gas that reduces takes the oxygen of a melt more oxidized than it was laid", () => {
  for (const heat of [1500, 2000, 3000]) {
    for (const ferric of [0.02, 0.1, 0.5]) {
      assert.ok(Math.abs(ferricOf(ferricBars(ferric, heat), heat) - ferric) < 1e-9);
    }
  }
  const melt = { heat: 2000, mass: MANTLE, ferric: 0.1 };
  const given = OCEAN_OXYGEN / PAIR;
  const little = oxygenShared(1e-4 * given, BARE, melt, null, given);
  assert.ok(little.paid < 1e-3 * given, `${little.paid / given}`);
  const much = oxygenShared(10 * given, BARE, melt, null, given);
  assert.ok(between(much.paid / given, 0.95, 1), `${much.paid / given}`);
  const left = much.aloft + oxygenIn(melt, pressedOf(much.aloft, BARE));
  assert.ok(Math.abs(left + much.paid - 10 * given) < 1e-6 * given);
  const flows = { ...EMPTY_LEDGER.flows };
  const span = 1e7 * YEAR;
  const early = step({
    time: span,
    flows,
    volcanic: 1e13 / YEAR,
    freed: 1e-3 * OCEAN_OXYGEN,
    melt,
  });
  const reduced = breathOf(EMPTY_LEDGER, early);
  assert.ok(reduced.spare > 0.5 * (1e13 / YEAR), `${(reduced.spare * YEAR) / 1e13}`);
  const oxidized = breathOf(EMPTY_LEDGER, { ...early, freed: 10 * OCEAN_OXYGEN });
  assert.ok(oxidized.spare < 0.05 * (1e13 / YEAR), `${(oxidized.spare * YEAR) / 1e13}`);
});

test("a mantle that has taken oxygen gives off a more oxidized gas", () => {
  const iron = (MANTLE * 0.0626) / 0.055845;
  for (const redox of [-2, 0, 3.5]) {
    assert.equal(redoxHeld(redox, MANTLE, 0), redox);
    const raised = (oxygen: number) => redoxHeld(redox, MANTLE, oxygen);
    const decade = 0.25 * iron * (laidFerric(redox + 1) - laidFerric(redox));
    assert.ok(Math.abs(raised(decade) - redox - 1) < 1e-9, `${redox}: ${raised(decade)}`);
    let before = redox;
    for (const oceans of [0.01, 0.1, 1, 10]) {
      const held = raised((oceans * OCEAN_OXYGEN) / PAIR);
      assert.ok(held > before, `${redox}, ${oceans}: ${held}`);
      before = held;
    }
    const vent = { carbon: 1e3, redox };
    const laid = givenOf(vent, 1e3);
    const oxidized = givenOf({ ...vent, redox: raised((OCEAN_OXYGEN / PAIR) * 0.5) }, 1e3);
    assert.ok(oxidized.reducing < laid.reducing, `${redox}`);
    assert.ok(oxidized.water > laid.water && oxidized.carbon > laid.carbon, `${redox}`);
  }
});

test("a mantle that has given oxygen gives off a more reduced gas, and one that has given all its ferric iron the most reduced it can", () => {
  const iron = (MANTLE * 0.0626) / 0.055845;
  for (const redox of [-2, 0, 3.5]) {
    const lowered = (oxygen: number) => redoxHeld(redox, MANTLE, oxygen);
    const decade = 0.25 * iron * (laidFerric(redox) - laidFerric(redox - 1));
    assert.ok(Math.abs(lowered(-decade) - redox + 1) < 1e-9, `${redox}: ${lowered(-decade)}`);
    const all = 0.25 * iron * laidFerric(redox);
    const emptied = lowered(-all);
    assert.ok(Number.isFinite(emptied) && emptied < lowered(-decade), `${redox}: ${emptied}`);
    assert.equal(lowered(-2 * all), emptied);
    const vent = { carbon: 1e3, redox };
    assert.ok(
      givenOf({ ...vent, redox: lowered(-decade) }, 1e3).reducing > givenOf(vent, 1e3).reducing,
    );
  }
});
