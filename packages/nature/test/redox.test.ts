import assert from "node:assert/strict";
import { test } from "node:test";
import { ERUPTED } from "../src/heat.ts";
import { methaneHeld } from "../src/methane.ts";
import { laidFerric } from "../src/oxygen.ts";
import {
  EARTH_AIR,
  EARTH_GRAVITY,
  EARTH_MASS,
  EARTH_MELT,
  EARTH_RADIUS,
  EARTH_SEA,
  gravityOf,
  YEAR,
} from "../src/physics.ts";
import { EARTH_REDOX } from "../src/probe.ts";
import {
  breathOf,
  CRUST_FERRIC,
  CRUST_IRON,
  degassedSulfurOf,
  EMPTY_LEDGER,
  escapeOf,
  FERRIC_OXYGEN,
  hydrogenOf,
  laidSulfurOf,
  metamorphicOf,
  methaneOf,
  PYRITE_HYDROGEN,
  reducingOf,
  reductantsOf,
  SETTLE_HALVINGS,
  SULFATE_HYDROGEN,
  sulfurOf,
  sulfurRatioOf,
} from "../src/redox.ts";
import { SEAFLOOR, serpentinizedOf } from "../src/seabed.ts";
import { EARTH_OPENED } from "./ridges.ts";

const between = (value: number, low: number, high: number) => value >= low && value <= high;
const FACE = 4 * Math.PI * EARTH_RADIUS ** 2;
const PULL = gravityOf(EARTH_MASS, EARTH_RADIUS);
const OCEAN_OXYGEN = (1.4e21 * 8) / 9;
const TERA = 1e12 / YEAR;
const IRON_WEIGHT = 0.055845;
const FRESH = laidFerric(EARTH_REDOX);
const LAVA_FERROUS = ((1 - FRESH) * CRUST_IRON) / IRON_WEIGHT;
const crustOxygen = (crust: number, ferric: number) =>
  (crust * CRUST_IRON * ferric) / IRON_WEIGHT / 4;
const SPAN = 1e6 * YEAR;
const GREEN = serpentinizedOf(EARTH_MELT, EARTH_OPENED, SEAFLOOR, EARTH_GRAVITY);
const DRY = {
  freed: 0,
  volcanic: 0,
  redox: EARTH_REDOX,
  sea: 0,
  floor: 0,
  air: EARTH_AIR,
  mantle: 0.675 * EARTH_MASS,
  oxygen: 0,
  melt: null,
  ocean: null,
  cover: { moles: 0, weight: 0, press: PULL / FACE },
};
const AIRED = { ...EMPTY_LEDGER, oxygen: OCEAN_OXYGEN / 0.032 };
const MADE = EARTH_MELT * SPAN;
const LAVA = breathOf(AIRED, {
  ...DRY,
  time: SPAN,
  flows: { ...EMPTY_LEDGER.flows, melted: MADE, crust: MADE },
});

test("the ridges of an Earth turn rock to serpentine for 1.2·10^12 mol of hydrogen a year", () => {
  const plated = reductantsOf(0, EARTH_MELT, EARTH_MELT, GREEN, EARTH_SEA, CRUST_FERRIC);
  assert.ok(between(plated.serpentine / TERA, 1.15, 1.25), `${plated.serpentine / TERA}`);
  assert.equal(reductantsOf(0, EARTH_MELT, EARTH_MELT, 0, EARTH_SEA, CRUST_FERRIC).serpentine, 0);
});

test("the serpentine of an Earth now lies within the published sums, 0.2 to 2.6·10^12 mol of hydrogen a year", () => {
  const now =
    reductantsOf(0, EARTH_MELT, EARTH_MELT, GREEN, EARTH_SEA, CRUST_FERRIC).serpentine / TERA;
  assert.ok(between(now, 0.2, 2.6), `${now} Tmol H2`);
});

test("a crust as oxidized as the Earth's gives off the abiotic 0.6 Tmol of O2 equivalents a year", () => {
  const now = reductantsOf(0, EARTH_MELT, EARTH_MELT, GREEN, EARTH_SEA, 0.2).metamorphic / TERA;
  assert.ok(between(now, 1.15, 1.25), `${now} Tmol H2`);
  const fresh =
    reductantsOf(0, EARTH_MELT, EARTH_MELT, GREEN, EARTH_SEA, CRUST_FERRIC).metamorphic / TERA;
  assert.ok(between(fresh / now, 3, 5), `${fresh / now}`);
  const spent = reductantsOf(0, EARTH_MELT, EARTH_MELT, GREEN, EARTH_SEA, 0.6).metamorphic / TERA;
  assert.ok(spent < 0.1 * now, `${spent}`);
});

test("crust gives off the gas of metamorphism as it is carried down, not as it melts, and none while the ground is molten", () => {
  const step = {
    ...DRY,
    time: SPAN,
    flows: { ...EMPTY_LEDGER.flows, melted: MADE, crust: MADE, metamorphosed: MADE },
  };
  const heated = breathOf(EMPTY_LEDGER, step).given.metamorphic;
  assert.ok(heated > 0, `${heated}`);
  const unheated = { ...step, flows: { ...step.flows, metamorphosed: 0 } };
  assert.equal(breathOf(EMPTY_LEDGER, unheated).given.metamorphic, 0);
  const melt = { heat: 1800, mass: 0.675 * EARTH_MASS, ferric: 0 };
  assert.equal(breathOf(EMPTY_LEDGER, { ...step, melt }).given.metamorphic, 0);
});

test("lava gives off most of its sulfur in thin air and little of it under a deep sea", () => {
  const melt = 8e-4 / 0.032065;
  assert.ok(between(degassedSulfurOf(EARTH_AIR) / melt, 0.85, 0.95));
  assert.ok(between(degassedSulfurOf(400 * EARTH_AIR) / melt, 0.13, 0.17));
  assert.equal(degassedSulfurOf(3000 * EARTH_AIR), 0);
  const ridges = (ERUPTED * EARTH_MELT * degassedSulfurOf(4e7)) / (1e11 / YEAR);
  assert.ok(between(ridges, 0.2, 1.8), `ridges give ${ridges}·10^11 mol of sulfur`);
  assert.ok(sulfurOf(100 * EARTH_AIR) > 2 * degassedSulfurOf(100 * EARTH_AIR) * 0.9);
});

test("lava in air gives off sulfur dioxide and lava under a sea hydrogen sulfide, as Gaillard and others find", () => {
  assert.ok(between(sulfurRatioOf(1e5), 2, 9), `in air ${sulfurRatioOf(1e5)}`);
  for (const bar of [20, 100, 400]) {
    const ratio = sulfurRatioOf(bar * 1e5);
    assert.ok(between(ratio, 0.3, 0.6), `under ${bar} bar ${ratio}`);
  }
});

test("the volcanoes of an Earth give off 0.1 to 0.3·10^12 mol of sulfur a year, where Holland gives 0.3 to 1 (issue #48)", () => {
  const floor = (gravityOf(EARTH_MASS, EARTH_RADIUS) * 1.4e21) / (EARTH_SEA * FACE);
  const sulfur =
    (ERUPTED *
      EARTH_MELT *
      (EARTH_SEA * degassedSulfurOf(floor) + (1 - EARTH_SEA) * degassedSulfurOf(EARTH_AIR))) /
    TERA;
  assert.ok(between(sulfur, 0.1, 0.3), `${sulfur}·10^12`);
});

test("hydrogen given off at 10^12 mol a year holds 1.5·10^-4 of the air of an Earth", () => {
  const air = [0, 0, 0, EARTH_AIR, 0, 0];
  const weights = [16, 17, 28, 28, 32, 44];
  const held = hydrogenOf(TERA, FACE, PULL, air, weights);
  const ratio = held / 2 / (EARTH_AIR / 28);
  assert.ok(between(ratio, 1.4e-4, 1.7e-4), `${ratio}`);
  const dioxide = hydrogenOf(TERA, FACE, PULL, [0, 0, 0, 0, 0, EARTH_AIR], weights);
  assert.ok(dioxide / 2 / (EARTH_AIR / 44) < ratio, "heavier air lets it escape faster");
  assert.equal(hydrogenOf(0, FACE, PULL, air, weights), 0);
});

test("oxygen left by lost water stays in the air only past the gas that reduces", () => {
  const span = 1e8 * YEAR;
  const flows = {
    ...EMPTY_LEDGER.flows,
    melted: EARTH_MELT * span,
    crust: 1e22,
    serpentinized: GREEN * span,
  };
  const step = {
    time: span,
    flows,
    freed: 0,
    volcanic: TERA,
    redox: EARTH_REDOX,
    sea: EARTH_SEA,
    floor: 4e7,
    air: EARTH_AIR,
    mantle: 0.675 * EARTH_MASS,
    oxygen: 0,
    melt: null,
    ocean: null,
    cover: { moles: 0, weight: 0, press: PULL / FACE },
  };
  const dry = breathOf(EMPTY_LEDGER, step);
  assert.equal(dry.ledger.oxygen, 0);
  assert.ok(dry.spare > TERA, `${dry.spare / TERA}`);
  const wet = breathOf(EMPTY_LEDGER, { ...step, freed: OCEAN_OXYGEN });
  assert.equal(wet.spare, 0);
  const kept = (wet.ledger.oxygen * 0.032) / OCEAN_OXYGEN;
  assert.ok(between(kept, 0.9, 1), `${kept}`);
  const melt = { heat: 2000, mass: 0.675 * EARTH_MASS, ferric: 0.05 };
  const molten = breathOf(EMPTY_LEDGER, { ...step, freed: OCEAN_OXYGEN, melt });
  assert.ok(molten.ledger.oxygen < 1e-3 * wet.ledger.oxygen, `${molten.ledger.oxygen}`);
  assert.ok(between(dry.ledger.ferric, FRESH, 0.3), `${dry.ledger.ferric}`);
});

test("the hydrogen rock gives as methane is not counted again as hydrogen, and oxygen burns both", () => {
  const span = 1e8 * YEAR;
  const step = {
    time: span,
    flows: {
      ...EMPTY_LEDGER.flows,
      melted: EARTH_MELT * span,
      crust: 1e22,
      metamorphosed: EARTH_MELT * span,
      serpentinized: GREEN * span,
    },
    freed: 0,
    volcanic: TERA,
    redox: EARTH_REDOX,
    sea: EARTH_SEA,
    floor: 4e7,
    air: EARTH_AIR,
    mantle: 0.675 * EARTH_MASS,
    oxygen: 0,
    melt: null,
    ocean: null,
    cover: { moles: 0, weight: 0, press: PULL / FACE },
  };
  const dry = breathOf(EMPTY_LEDGER, step);
  assert.ok(dry.methane > 0.1 * TERA, `${dry.methane / TERA}`);
  assert.ok(Math.abs(dry.methane / methaneOf(dry.given) - 1) < 1e-12);
  const hydrogen =
    dry.spare +
    4 * dry.methane +
    PYRITE_HYDROGEN * dry.pyrite -
    SULFATE_HYDROGEN * (dry.sulfur - dry.pyrite);
  assert.ok(Math.abs(hydrogen / reducingOf(dry.given) - 1) < 1e-9, `${hydrogen / TERA}`);
  const wet = breathOf(EMPTY_LEDGER, { ...step, freed: OCEAN_OXYGEN });
  assert.equal(wet.methane, 0);
  assert.equal(wet.spare, 0);
});

test("methane burnt takes two oxygen for each after the gas that reduces, never more than is left", () => {
  const span = 1e8 * YEAR;
  const step = {
    time: span,
    flows: {
      ...EMPTY_LEDGER.flows,
      melted: EARTH_MELT * span,
      crust: 1e22,
      serpentinized: GREEN * span,
    },
    freed: OCEAN_OXYGEN,
    volcanic: TERA,
    redox: EARTH_REDOX,
    sea: EARTH_SEA,
    floor: 4e7,
    air: EARTH_AIR,
    mantle: 0.675 * EARTH_MASS,
    oxygen: 0,
    melt: null,
    ocean: null,
    cover: { moles: 0, weight: 0, press: PULL / FACE },
  };
  const moles = (EARTH_AIR * FACE) / PULL / 0.02896;
  const { escaping } = escapeOf(FACE, PULL, [EARTH_AIR], [28.96]);
  const burningOf = (tera: number) => (oxygen: number) =>
    methaneHeld(tera * TERA, FACE, escaping, oxygen / (moles + oxygen)).taking;
  const wet = breathOf(EMPTY_LEDGER, step);
  const burning = breathOf(EMPTY_LEDGER, { ...step, burning: burningOf(7) });
  const taken = wet.ledger.oxygen - burning.ledger.oxygen;
  assert.ok(Math.abs(taken / (burning.burning * span) - 1) < 1e-9, `${taken}`);
  assert.ok(between(burning.burning / (14 * TERA), 0.99, 1), `${burning.burning / TERA}`);
  const choked = breathOf(EMPTY_LEDGER, { ...step, burning: burningOf(1000) });
  const share = choked.ledger.oxygen / (moles + choked.ledger.oxygen);
  assert.ok(share >= 0 && share < 1e-5 * 0.2095, `${share}`);
  assert.ok(choked.burning * span <= wet.ledger.oxygen);
  assert.ok(
    Math.abs(choked.burning * span + choked.ledger.oxygen - wet.ledger.oxygen) <
      1e-9 * wet.ledger.oxygen,
  );
});

test("weathering of the organic store takes one oxygen for each carbon at the oxygen of its step, and none without oxygen", () => {
  const span = 1e8 * YEAR;
  const step = {
    time: span,
    flows: {
      ...EMPTY_LEDGER.flows,
      melted: EARTH_MELT * span,
      crust: 1e22,
      serpentinized: GREEN * span,
    },
    freed: OCEAN_OXYGEN,
    volcanic: TERA,
    redox: EARTH_REDOX,
    sea: EARTH_SEA,
    floor: 4e7,
    air: EARTH_AIR,
    mantle: 0.675 * EARTH_MASS,
    oxygen: 0,
    melt: null,
    ocean: null,
    cover: { moles: 0, weight: 0, press: PULL / FACE },
  };
  const oxygenOf = (breath: ReturnType<typeof breathOf>) =>
    breath.ledger.oxygen + breath.ledger.dissolved;
  const taken = oxygenOf(breathOf(EMPTY_LEDGER, step));
  const weathering = (oxygen: number) => (2 * TERA * oxygen) / (oxygen + 1e18);
  const weathered = breathOf(EMPTY_LEDGER, { ...step, weathering });
  const paid = taken - oxygenOf(weathered);
  assert.ok(weathered.weathered > 0, `${weathered.weathered}`);
  const near = (value: number, wanted: number) =>
    Math.abs(value - wanted) <= 1e-9 * Math.abs(wanted);
  assert.ok(near(paid, weathered.weathered * span), `${paid}`);
  const dry = { ...step, freed: 0 };
  const none = breathOf(EMPTY_LEDGER, { ...dry, weathering });
  assert.equal(none.weathered, 0);
  assert.equal(none.spare, breathOf(EMPTY_LEDGER, dry).spare);
});

test("the sulfur of volcanoes ends as pyrite while the gas that reduces is left and as sulfate where oxygen is, as Holland finds", () => {
  const span = 1e8 * YEAR;
  const step = {
    time: span,
    flows: {
      ...EMPTY_LEDGER.flows,
      melted: EARTH_MELT * span,
      crust: 1e22,
      serpentinized: GREEN * span,
    },
    freed: 0,
    volcanic: TERA,
    redox: EARTH_REDOX,
    sea: EARTH_SEA,
    floor: 4e7,
    air: EARTH_AIR,
    mantle: 0.675 * EARTH_MASS,
    oxygen: 0,
    melt: null,
    ocean: null,
    cover: { moles: 0, weight: 0, press: PULL / FACE },
  };
  const near = (value: number, wanted: number) =>
    Math.abs(value - wanted) <= 1e-9 * Math.abs(wanted);
  const laid = laidSulfurOf(EARTH_MELT, EARTH_SEA, 4e7, EARTH_AIR);
  const freeing = (freed: number) => freed / 0.032;
  const taken = (freed: number, breath: ReturnType<typeof breathOf>) =>
    (freeing(freed) - breath.ledger.oxygen - breath.ledger.dissolved) / span - breath.taking;
  const hydrogenOf = (freed: number, breath: ReturnType<typeof breathOf>) =>
    2 * taken(freed, breath) +
    (PYRITE_HYDROGEN + SULFATE_HYDROGEN) * breath.pyrite +
    breath.spare +
    4 * breath.methane;
  const dry = breathOf(EMPTY_LEDGER, step);
  assert.ok(near(dry.sulfur, laid), `${dry.sulfur / TERA}`);
  assert.ok(near(dry.pyrite, laid), `${dry.pyrite / laid}`);
  assert.ok(near(hydrogenOf(0, dry), reducingOf(dry.given) + SULFATE_HYDROGEN * laid));
  const owed = 0.5 * reducingOf(dry.given) * span * 0.032;
  for (const freed of [OCEAN_OXYGEN, owed + 0.4 * laid * span * 0.032]) {
    const breath = breathOf(EMPTY_LEDGER, { ...step, freed });
    assert.ok(breath.pyrite >= 0 && breath.pyrite < laid, `${breath.pyrite / laid}`);
    assert.ok(
      near(hydrogenOf(freed, breath), reducingOf(breath.given) + SULFATE_HYDROGEN * laid),
      `${hydrogenOf(freed, breath) / TERA}`,
    );
  }
  assert.equal(breathOf(EMPTY_LEDGER, { ...step, freed: OCEAN_OXYGEN }).pyrite, 0);
  const dried = breathOf(EMPTY_LEDGER, { ...step, sea: 0 });
  assert.equal(dried.sulfur, 0);
  assert.ok(near(dried.spare + 4 * dried.methane, reducingOf(dried.given)));
});

test("lava on land takes oxygen as the top centimeter of the 0.3 to 0.5 of melt that erupts on an Earth, as Warren and Kite find", () => {
  const share = LAVA.taking / (0.25 * LAVA_FERROUS * EARTH_MELT);
  assert.ok(between(share, 0.01 * 0.3, 0.01 * 0.5), `${share}`);
  const width = (MADE * CRUST_IRON * (1 - FRESH)) / IRON_WEIGHT / 2 ** SETTLE_HALVINGS / 4;
  const raised = crustOxygen(MADE, LAVA.ledger.ferric) - crustOxygen(MADE, FRESH);
  assert.ok(raised >= LAVA.taking * SPAN - width, `${raised}`);
});

test("lava takes oxygen by the ferrous iron of the melt its source gives, however oxidized the crust it lands on", () => {
  const standing = { ...EMPTY_LEDGER.flows, melted: MADE, crust: MADE };
  const step = {
    ...DRY,
    time: 2 * SPAN,
    flows: { ...standing, melted: 2 * MADE, crust: 2 * MADE },
  };
  const takenOver = (ferric: number, redox: number) =>
    breathOf({ ...AIRED, time: SPAN, ferric, flows: standing }, { ...step, redox }).taking;
  const fresh = takenOver(FRESH, EARTH_REDOX);
  assert.ok(fresh > 0, `${fresh}`);
  assert.equal(takenOver(0.6, EARTH_REDOX), fresh);
  const oxidized = EARTH_REDOX + 2;
  const ratio = (1 - laidFerric(oxidized)) / (1 - laidFerric(EARTH_REDOX));
  const taken = takenOver(0.6, oxidized) / fresh;
  assert.ok(Math.abs(taken / ratio - 1) < 1e-12, `${taken} for ${ratio}`);
});

test("the gas of crust heated in a step is what makes its iron ferric in the books, to the settle's width, with oxygen left for lava, short of it and none", () => {
  const before = breathOf(EMPTY_LEDGER, {
    ...DRY,
    time: SPAN,
    flows: { ...EMPTY_LEDGER.flows, melted: MADE, crust: MADE, metamorphosed: MADE },
  }).ledger;
  const flows = { ...before.flows, melted: 2 * MADE, crust: 2 * MADE, metamorphosed: 2 * MADE };
  const step = { ...DRY, time: 2 * SPAN, flows };
  const booksOf = (freed: number) => {
    const breath = breathOf(before, { ...step, freed });
    const mixed = (before.ferric + FRESH) / 2;
    const iron = (2 * MADE * CRUST_IRON) / IRON_WEIGHT;
    const { ferric } = breath.ledger;
    const width = (1 - mixed) / 2 ** SETTLE_HALVINGS;
    const spread =
      2 *
      SPAN *
      (metamorphicOf(MADE / SPAN, ferric - width) - metamorphicOf(MADE / SPAN, ferric + width));
    const gained = 2 * breath.given.metamorphic * SPAN + 4 * breath.taking * SPAN;
    const off = Math.abs((ferric - mixed) * iron - gained);
    assert.ok(off <= iron * width + spread, `${freed}: ${off} over ${iron * width + spread}`);
    return breath;
  };
  const none = booksOf(0);
  assert.equal(none.taking, 0);
  const ample = booksOf(OCEAN_OXYGEN);
  const most = ample.taking * SPAN;
  assert.ok(most > 0, `${most}`);
  const owed = 0.5 * reducingOf(ample.given) * SPAN;
  const short = booksOf((owed + 0.5 * most) * 2 * 0.016);
  assert.ok(short.taking > 0 && short.taking * SPAN < most, `${(short.taking * SPAN) / most}`);
  assert.ok(short.given.metamorphic > ample.given.metamorphic);
  assert.ok(none.given.metamorphic > short.given.metamorphic);
});

test("iron a sea lays as oxide under oxygenic life, at the oxygen its step starts with, makes as much iron of the crust ferric, life pays a quarter oxygen for each and oxygen stays in the books; without oxygenic life none is laid", () => {
  const making = 10 * TERA;
  const oxide = 3 * TERA;
  const iron = (MADE * CRUST_IRON) / IRON_WEIGHT;
  const starting = LAVA.ledger.oxygen + LAVA.ledger.dissolved;
  const asked: number[] = [];
  const step = {
    ...DRY,
    time: 2 * SPAN,
    flows: LAVA.ledger.flows,
    oxide: (oxygen: number) => {
      asked.push(oxygen);
      return oxide;
    },
  };
  const lived = breathOf(LAVA.ledger, {
    ...step,
    oxygenic: (
      _oxygen: number,
      reducing: number,
      _organic: number,
      _sulfur: number,
      laid: number,
    ) => ({
      rate: making - FERRIC_OXYGEN * laid,
      omega: 0,
      flux: 0,
      again: 0,
      buried: 0,
      fed: making + reducing + FERRIC_OXYGEN * laid,
      burning: 0,
      pyrite: 0,
      oxide: laid,
    }),
  });
  assert.deepEqual(asked, [starting]);
  assert.equal(lived.lived?.oxide, oxide);
  const width = (1 - LAVA.ledger.ferric) / 2 ** SETTLE_HALVINGS;
  const gained = (lived.ledger.ferric - LAVA.ledger.ferric) * iron;
  assert.ok(Math.abs(gained - oxide * SPAN) <= iron * width, `${gained / (oxide * SPAN)}`);
  const held = ({ oxygen, dissolved, magma, rock, ferric }: typeof LAVA.ledger) =>
    oxygen + dissolved + magma + rock + crustOxygen(MADE, ferric);
  const moved = held(lived.ledger) - held(LAVA.ledger);
  const allowed = (iron * width) / 4 + 1e-12 * held(LAVA.ledger);
  assert.ok(Math.abs(moved - making * SPAN) <= allowed, `${moved / (making * SPAN)}`);
  const lifeless = breathOf(LAVA.ledger, step);
  assert.equal(lifeless.lived, null);
  assert.ok(Math.abs(lifeless.ledger.ferric - LAVA.ledger.ferric) <= width);
});

test("crust that sinks takes the oxygen it took down to its mantle, and none is lost", () => {
  const all = ({ oxygen, dissolved, magma, rock }: typeof LAVA.ledger) =>
    oxygen + dissolved + magma + rock;
  const before = all(LAVA.ledger) + crustOxygen(MADE, LAVA.ledger.ferric);
  for (const renewed of [0.1, 1, 50]) {
    const kept = MADE * Math.exp(-renewed);
    const buried = breathOf(LAVA.ledger, {
      ...DRY,
      time: 2 * SPAN,
      flows: { ...LAVA.ledger.flows, renewed, crust: kept },
    }).ledger;
    const down = crustOxygen(MADE - kept, buried.ferric);
    const returned = buried.rock - LAVA.ledger.rock;
    assert.ok(Math.abs(returned - down) <= 1e-12 * down, `${renewed}: ${returned / down}`);
    assert.equal(buried.oxygen, LAVA.ledger.oxygen);
    const after = all(buried) + crustOxygen(kept, buried.ferric);
    assert.ok(Math.abs(after - before) <= 1e-12 * before, `${renewed}: ${after / before}`);
  }
});

test("the crust an Earth sinks takes down the oxygen of 0.5 to 1 of the ferric iron Lécuyer and Ricard find subducted", () => {
  const step = {
    ...DRY,
    sea: EARTH_SEA,
    floor: 4e7,
    volcanic: TERA,
  };
  const made = breathOf(EMPTY_LEDGER, {
    ...step,
    time: SPAN,
    flows: {
      ...EMPTY_LEDGER.flows,
      melted: MADE,
      crust: MADE,
      metamorphosed: MADE,
      serpentinized: GREEN * SPAN,
    },
  }).ledger;
  const buried = breathOf(made, {
    ...step,
    time: 2 * SPAN,
    flows: {
      ...made.flows,
      renewed: 1,
      melted: 2 * MADE,
      metamorphosed: 2 * MADE,
      serpentinized: 2 * GREEN * SPAN,
    },
  });
  const gone = buried.sinking * SPAN;
  const sunk = crustOxygen(gone, buried.ledger.ferric) - crustOxygen(gone, FRESH);
  const subducted = (12e3 / IRON_WEIGHT / 4) * YEAR;
  const share = ((sunk / SPAN) * YEAR) / subducted;
  assert.ok(between(share, 0.5, 1), `${share}`);
});

test("the gas that reduces leaves its oxygen in its source, as much as the air pays for it: the melt's and serpentine's in the mantle, and over molten ground the melt's in the melt that gives it, to 10^-12", () => {
  const near = (value: number, wanted: number) =>
    Math.abs(value - wanted) <= 1e-12 * Math.abs(wanted);
  const step = {
    ...DRY,
    sea: 1,
    floor: 2e8,
    volcanic: TERA,
    time: SPAN,
    flows: { ...EMPTY_LEDGER.flows, melted: MADE, crust: MADE, serpentinized: GREEN * SPAN },
  };
  const solid = breathOf(AIRED, step);
  const gas = 0.5 * (solid.given.volcanic + solid.given.serpentine) * SPAN;
  assert.ok(solid.given.volcanic > 0 && solid.given.serpentine > 0);
  assert.equal(reducingOf(solid.given), solid.given.volcanic + solid.given.serpentine);
  assert.equal(solid.sulfur, 0);
  const paid = AIRED.oxygen - solid.ledger.oxygen - solid.ledger.dissolved;
  assert.ok(near(paid, gas), `${paid / gas}`);
  assert.equal(solid.ledger.magma, 0);
  const laid = crustOxygen(MADE, FRESH);
  assert.ok(near(solid.ledger.rock + laid, gas), `${(solid.ledger.rock + laid) / gas}`);
  const pool = 0.1 * DRY.mantle;
  const molten = breathOf(EMPTY_LEDGER, {
    ...step,
    flows: { ...step.flows, serpentinized: 0 },
    melt: { heat: 2000, mass: pool, ferric: laidFerric(EARTH_REDOX) },
  });
  const vented = 0.5 * molten.given.volcanic * SPAN;
  assert.ok(vented > 0 && molten.given.serpentine === 0);
  const { magma, rock } = molten.ledger;
  assert.ok(near(magma + rock + laid, vented), `${(magma + rock + laid) / vented}`);
  assert.ok(near(magma, (pool / (pool + MADE)) * vented), `${magma / vented}`);
});

test("a mantle that gave its crust more oxygen than it has taken owes it still as it melts and as it freezes again: the melt holds the debt, the air pays it and none is lost", () => {
  const flows = { ...EMPTY_LEDGER.flows, melted: MADE, crust: MADE };
  const solid = breathOf(EMPTY_LEDGER, { ...DRY, time: SPAN, flows }).ledger;
  const debt = crustOxygen(MADE, FRESH);
  assert.ok(Math.abs(solid.rock + debt) <= 1e-12 * debt, `${solid.rock}`);
  const heldOf = ({ oxygen, dissolved, magma, rock, flows, ferric }: typeof solid) =>
    oxygen + dissolved + magma + rock + crustOxygen(flows.crust, ferric);
  for (const share of [0.1, 0.5, 1]) {
    for (const paid of [0, 0.5, 2]) {
      const freed = paid * debt * 0.032;
      const melt = { heat: 2000, mass: share * DRY.mantle, ferric: FRESH };
      const molten = breathOf(solid, { ...DRY, time: 2 * SPAN, flows, freed, melt });
      const frozen = breathOf(molten.ledger, { ...DRY, time: 3 * SPAN, flows, freed });
      const at = `${share} molten, ${paid} paid`;
      for (const { ledger, taking } of [molten, frozen]) {
        const off = heldOf(ledger) - heldOf(solid) - paid * debt;
        assert.ok(Math.abs(off) <= 1e-9 * debt, `${at}: ${off / debt}`);
        assert.ok(taking >= 0 && ledger.oxygen >= 0, `${at}: ${taking}, ${ledger.oxygen}`);
      }
      const owed = Math.max(0, share - paid) * debt;
      assert.ok(Math.abs(Math.min(0, molten.ledger.magma) + owed) <= 1e-9 * debt, at);
      assert.equal(frozen.ledger.magma, 0);
    }
  }
});

test("crust that leaves the crust takes its oxygen to the mantle, the crust made in its step among it, and oxygen, iron and crust stay in the books", () => {
  const ferricOf = (crust: number, ferric: number) => (crust * CRUST_IRON * ferric) / IRON_WEIGHT;
  const near = (value: number, wanted: number) =>
    Math.abs(value - wanted) <= 1e-9 * Math.max(Math.abs(wanted), 1);
  const steps = [
    { melted: 1, crust: 1 },
    { melted: 3, crust: 2 },
    { melted: 4, crust: 0.5 },
    { melted: 9, crust: 1 },
  ];
  let ledger = EMPTY_LEDGER;
  for (const [at, { melted, crust }] of steps.entries()) {
    const flows = {
      ...EMPTY_LEDGER.flows,
      melted: melted * MADE,
      crust: crust * MADE,
      metamorphosed: melted * MADE,
    };
    const breath = breathOf(ledger, { ...DRY, time: (at + 1) * SPAN, flows });
    const held = ledger.flows.crust;
    const made = flows.melted - ledger.flows.melted;
    const sunk = breath.sinking * SPAN;
    const { ferric } = breath.ledger;
    assert.ok(sunk >= 0 && sunk <= held + made, `${at}: ${sunk / MADE}`);
    assert.ok(near(held + made - sunk, flows.crust), `${at}: ${(held + made - sunk) / MADE}`);
    const down = breath.ledger.rock - ledger.rock;
    assert.ok(near(down, crustOxygen(sunk, ferric) - crustOxygen(made, FRESH)), `${at}: ${down}`);
    const gained = (breath.given.metamorphic * SPAN) / 2;
    assert.ok(gained > 0, `${at}`);
    assert.ok(
      near(crustOxygen(flows.crust, ferric) + down, crustOxygen(held, ledger.ferric) + gained),
      `${at}: oxygen`,
    );
    assert.ok(
      near(
        ferricOf(flows.crust + sunk, ferric),
        ferricOf(held, ledger.ferric) + ferricOf(made, FRESH) + 4 * gained,
      ),
      `${at}: ferric iron`,
    );
    ledger = breath.ledger;
  }
});

test("new crust is laid at the ferric share of the melt its mantle gives, and the mantle pays the oxygen of that ferric", () => {
  const flows = { ...EMPTY_LEDGER.flows, melted: MADE, crust: MADE };
  let before = 0;
  for (const redox of [-2, 0.59, EARTH_REDOX, 5]) {
    const laid = breathOf(EMPTY_LEDGER, { ...DRY, redox, time: SPAN, flows });
    const share = laidFerric(redox);
    assert.equal(laid.fresh, share);
    assert.ok(share > before, `${redox}: ${share}`);
    const width = (1 - share) / 2 ** SETTLE_HALVINGS;
    assert.ok(Math.abs(laid.ledger.ferric - share) <= width, `${redox}: ${laid.ledger.ferric}`);
    const owed = crustOxygen(MADE, share);
    assert.ok(Math.abs(laid.ledger.rock + owed) <= 1e-12 * owed, `${redox}: ${laid.ledger.rock}`);
    before = share;
  }
});
