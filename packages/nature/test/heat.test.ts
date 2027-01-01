import assert from "node:assert/strict";
import { test } from "node:test";
import { turnedMean } from "../src/bands.ts";
import { EARTH_OCEAN } from "../src/carbon.ts";
import { trim } from "../src/digits.ts";
import { fieldOf } from "../src/field.ts";
import {
  aheadOf,
  crustHeldOf,
  dampingOf,
  decayGiven,
  decayOf,
  ERUPTED,
  givenOf,
  IRON_HEAT,
  keptInMelt,
  litThrough,
  MELT_LATENT,
  overturnOf,
  platesOf,
  ROCK_HEAT,
  riseOf,
  SULFUR_EARTH,
  siliconOf,
  strewnOver,
  sulfurOf,
  thawOf,
  walkedDamping,
  warmthOf,
} from "../src/heat.ts";
import { hotOf, widthsOf } from "../src/hotgrowth.ts";
import { interiorOf, radiusOf, rockHeatAt, solidusAt, wrapped } from "../src/interior.ts";
import { warmedFrom } from "../src/parted.ts";
import { wholeOf } from "../src/parting.ts";
import {
  ASTRONOMICAL_UNIT,
  balanceHeat,
  DAY,
  EARTH_MASS,
  GIGAYEAR,
  GRAVITY,
  JUPITER_MASS,
  openOf,
  SUN_GLOW,
  SUN_MASS,
  starborn,
  YEAR,
} from "../src/physics.ts";
import { coverOf } from "../src/pour.ts";
import { probeOf } from "../src/probe.ts";
import { heatsOf } from "../src/resonance.ts";
import { CRUST_DENSE } from "../src/seabed.ts";
import { EARTH_DEGASSED } from "../src/shaped.ts";
import { EARTH_BED } from "../src/skeleton.ts";
import {
  MARS_LEAN_RADIANTS,
  MARS_RADIANTS,
  MERCURY_RADIANTS,
  MOON_RADIANTS,
} from "../src/solar.ts";
import { MISSES, missesOf } from "../src/solve.ts";
import { createSystem } from "../src/stub.ts";
import { roundingOf, yieldOf } from "../src/tides.ts";
import { GASES, type Physics, type Surface } from "../src/types.ts";
import { nodesTo } from "../src/water.ts";
import { closingOf } from "../src/watercaps.ts";
import { sketched } from "./systems.ts";
import { BRAKED, planOf } from "./worlds.ts";

const AGE = 4.567 * GIGAYEAR;
const between = (value: number, least: number, most: number) => value >= least && value <= most;
const face = (physics: Physics) => 4 * Math.PI * physics.radius ** 2;

function made(mass: number, iron: number, ice: number, heat: number, age = AGE): Physics {
  const shares = { iron, rock: 1 - iron - ice, ice, gas: 0 };
  return {
    lost: 0,
    mass,
    radius: radiusOf(mass, shares),
    ...shares,
    heat,
    coldest: heat,
    hottest: heat,
    glow: 0,
    light: 0,
    air: 0,
    gases: [],
    life: 0,
    vigor: 0.5,
    age,
    orbit: 1.5e11,
    stretch: 0,
    year: 3e7,
    day: 1e5,
    disks: [],
  };
}

const formedAt = (distance: number) =>
  sulfurOf(balanceHeat(SUN_GLOW, distance * ASTRONOMICAL_UNIT, 0));
const mars = (age = AGE, heat = 215): Physics => ({
  ...made(0.1074 * EARTH_MASS, 0.24, 0, heat, age),
  ...decayGiven(MARS_RADIANTS),
  sulfur: formedAt(1.524),
});
const MARS_KNOWN = 0.08;
const luna = (age = AGE): Physics => ({
  ...made(0.0123 * EARTH_MASS, 0.015, 0, 250, age),
  ...decayGiven(MOON_RADIANTS),
});
const hermes = (age = AGE): Physics => ({
  ...made(0.0553 * EARTH_MASS, 0.74, 0, 440, age),
  ...decayGiven(MERCURY_RADIANTS),
});

const HERMES_TAKES = {
  sulfur: formedAt(0.387),
  silicon: siliconOf(balanceHeat(SUN_GLOW, 0.387 * ASTRONOMICAL_UNIT, 0)),
};
const held = (physics: Physics, orbit: number, stretch: number, days: number): Physics => ({
  ...physics,
  orbit,
  stretch,
  laid: stretch,
  year: days * DAY,
  day: days * DAY,
  lock: 1,
});

function earth(age = AGE): Physics {
  const system = createSystem(1);
  const home = system.bodies[system.home].physics;
  const shares = { iron: 0.325, rock: 0.675 - home.ice, ice: home.ice, gas: 0 };
  return { ...home, ...shares, mass: EARTH_MASS, radius: radiusOf(EARTH_MASS, shares), age };
}

const sun = { ...made(SUN_MASS, 0, 0, 5772), iron: 0, rock: 0, radius: 6.957e8 };
const jupiter = {
  ...made(JUPITER_MASS, 0.01, 0.02, 124),
  rock: 0.02,
  gas: 0.95,
  radius: 6.99e7,
  day: 0.4135 * DAY,
};
const saturn = { ...jupiter, mass: 5.683e26, radius: 5.82e7 };
const litAt = ({ away, lean }: { away: number; lean: number }, albedo: number) =>
  turnedMean({ lean, stretch: 0, year: YEAR, day: DAY, facing: false }, 0) *
  balanceHeat(SUN_GLOW, away * ASTRONOMICAL_UNIT, albedo);
const DEGREE = Math.PI / 180;
const JUPITER_AWAY = { away: 5.2029, lean: 3.13 * DEGREE };
const SATURN_AWAY = { away: 9.5367, lean: 26.73 * DEGREE };
const BOND = { europa: 0.62, ganymede: 0.35, callisto: 0.11, enceladus: 0.81, black: 0 };
const TITAN_GROUND = 93.65;
const io = held(made(8.93e22, 0.15, 0, 110), 4.217e8, 0.0041, 1.769);
const europa = held(
  made(4.8e22, 0.12, 0.075, litAt(JUPITER_AWAY, BOND.europa)),
  6.711e8,
  0.0094,
  3.551,
);
const ganymede = held(
  made(1.4815e23, 0.06, 0.45, litAt(JUPITER_AWAY, BOND.ganymede)),
  1.0704e9,
  0.0013,
  7.155,
);
const callisto = held(
  made(1.0757e23, 0, 0.5, litAt(JUPITER_AWAY, BOND.callisto)),
  1.8827e9,
  0.0074,
  16.69,
);
const titan = held(made(1.3452e23, 0, 0.48, TITAN_GROUND), 1.22187e9, 0.0288, 15.945);
const enceladus = held(
  made(1.08e20, 0, 0.44, litAt(SATURN_AWAY, BOND.enceladus)),
  2.3802e8,
  0.0047,
  1.3702,
);
const blackened = litAt(SATURN_AWAY, BOND.black);

function gathered(moon: Physics, cold: number, span: number, end: number): Physics {
  const { iron, rock, ice, mass } = moon;
  const entry = (time: number, solids: number) => ({
    time: time * 1e6 * YEAR,
    orbit: moon.orbit,
    stretch: 0,
    pebbles: [solids],
    boulders: [0],
    stirred: 0,
    fresh: 0,
    gas: 0,
  });
  const line = { growth: [entry(end - span, 1e-3 * mass), entry(end, mass)], joinings: [] };
  const done = end * 1e6 * YEAR;
  const widthAt = widthsOf({ iron, rock, ice });
  const makes = [{ iron, rock, ice }];
  const body = hotOf({ line, gas: 0, makes, coldAt: () => cold }, done, widthAt);
  const warmed = warmedFrom(body, widthAt(wholeOf(body)));
  return { ...moon, molten: { from: done, to: done, warmed, fresh: true } };
}

test("rock gives off the heat of the decay measured in it, and five times more when new", () => {
  assert.ok(between(decayOf(AGE), 4.0e-12, 5.6e-12), `now ${decayOf(AGE)}`);
  assert.ok(between(decayOf(0) / decayOf(AGE), 4, 6), `at birth ${decayOf(0)}`);
  assert.ok(decayOf(2 * AGE) < decayOf(AGE));
});

test("the uranium, thorium and potassium of Mars give the heat its two models find, and potassium leads it for three billion years", () => {
  for (const [radiants, found] of [
    [MARS_RADIANTS, 4.8e-12],
    [MARS_LEAN_RADIANTS, 4.1e-12],
  ] as const) {
    const { decay, thorium, potassium } = decayGiven(radiants);
    const each = decay * decayOf(AGE, thorium, potassium);
    assert.ok(between(each, found - 5e-14, found + 5e-14), `${each}`);
    const body = { ...mars(), decay, thorium, potassium };
    const told = (warmthOf(body, null)?.decay ?? 0) / (body.mass * body.rock);
    assert.ok(Math.abs(told / each - 1) < 1e-9, `${told}`);
  }
  const { thorium, potassium } = decayGiven(MARS_RADIANTS);
  const leads = (age: number) => {
    const uranium = decayOf(age, 0, 0);
    const warmed = decayOf(age, thorium, 0);
    const led = decayOf(age, thorium, potassium) - warmed;
    return led > uranium && led > warmed - uranium;
  };
  assert.ok([0, 1, 2, 3].every((age) => leads(age * GIGAYEAR)) && !leads(AGE));
});

test("the Earth comes out with its heat, its rock, its core and its inner core", () => {
  const warmth = warmthOf(earth(), null);
  assert.ok(warmth?.core && warmth.mantle !== null);
  const { core } = warmth;
  const seam = 4 * Math.PI * 3.48e6 ** 2;
  assert.ok(warmth.plates);
  assert.ok(between(warmth.flow * face(earth()), 33e12, 47e12), `flow ${warmth.flow}`);
  assert.ok(between(warmth.mantle, 1573, 1673), `rock ${warmth.mantle}`);
  assert.ok(between(core.heat, 3910, 4290), `core ${core.heat}`);
  assert.ok(between(core.flux * seam, 5e12, 15e12), `from the core ${core.flux}`);
  assert.ok(between(core.frozen, 0.3, 0.4), `frozen ${core.frozen}`);
  assert.ok(core.stirring > 0);
  assert.equal(warmth.melt, 0);
});

test("plates renew the ground of the Earth in the time its crust is sunk by, and that of a cold Mars in over ten times what 3 km of ice take to close", () => {
  const beneath = warmthOf(earth(), null)?.beneath;
  assert.ok(beneath);
  const renewed = overturnOf(beneath, 288, 1e5) / (1e6 * YEAR);
  assert.ok(between(renewed, 130, 190), `the Earth in ${renewed} million years`);
  for (const age of [1, 2.5, 4.5]) {
    const cold = warmthOf(mars(age * GIGAYEAR, 184), null);
    assert.ok(cold?.beneath);
    const [plates, ice] = [overturnOf(cold.beneath, 184, 0), closingOf(3000, 184, cold.flow)];
    assert.ok(plates > 10 * ice, `${plates} and ${ice} s at ${age}`);
  }
});

test("the core of the Earth is stirred through its life and freezes late", () => {
  for (const age of [0.3, 1, 2, 3, 4]) {
    const core = warmthOf(earth(age * GIGAYEAR), null)?.core;
    assert.ok(core && core.stirring > 0, `stirred at ${age}`);
  }
  assert.equal(warmthOf(earth(3 * GIGAYEAR), null)?.core?.frozen, 0);
});

test("a dry world of that size keeps one lid, hotter rock and a still core", () => {
  const venus = warmthOf(made(0.815 * EARTH_MASS, 0.325, 0, 737), null);
  const wet = warmthOf(earth(), null);
  assert.ok(venus?.core && venus.mantle !== null && wet?.mantle);
  assert.equal(venus.plates, false);
  assert.ok(venus.mantle > wet.mantle + 200, `rock ${venus.mantle}`);
  assert.equal(venus.core.frozen, 0);
  assert.ok(venus.core.stirring < 0);
  assert.ok(venus.core.flux < venus.core.steep);
});

test("Mars and the Moon erupt while young and not now, the core of Mars is still later, and both give off the heat measured", () => {
  const red = (age: number) => warmthOf(mars(age), null);
  const moon = (age: number) => warmthOf(luna(age), null);
  for (const [name, body, erupting] of [
    ["Mars", red, 0.25],
    ["the Moon", moon, 0.567],
  ] as const) {
    const old = body(AGE);
    const active = body(erupting * GIGAYEAR);
    assert.ok(old?.core && active);
    assert.ok(active.melt > 0 && old.melt === 0, `${name} erupts young`);
  }
  assert.ok((red(3 * GIGAYEAR)?.core?.stirring ?? 0) < 0, "Mars later");
  const given = moon(AGE)?.flow ?? 0;
  assert.ok(between(given, 0.01, 0.021), `the Moon ${given}`);
  const [least, most] = [1 - MARS_KNOWN, 1 + MARS_KNOWN].map((share) => {
    const body = mars();
    return warmthOf({ ...body, decay: (body.decay ?? 1) * share }, null)?.flow ?? 0;
  });
  assert.ok(least < 0.026 && most > 0.014, `Mars ${least} to ${most}`);
});

const stirred = (body: Physics) => warmthOf(body, null)?.core?.stirring ?? 0;
const STILL_SOON = "it is still from 0.24 billion years, cause not traced: #746";
for (const [name, body, todo] of [
  ["Mars at 0.25 billion years", mars(0.25 * GIGAYEAR), STILL_SOON],
  ["the Moon at 0.25 billion years", luna(0.25 * GIGAYEAR), null],
  ["the Moon 2.5 billion years ago", luna(AGE - 2.5 * GIGAYEAR), null],
  ["the Moon 1.5 billion years ago", luna(AGE - 1.5 * GIGAYEAR), null],
  ["the Moon a billion years ago", luna(AGE - GIGAYEAR), null],
] as const) {
  test(`the core of ${name} is stirred`, todo === null ? {} : { todo }, () => {
    assert.ok(stirred(body) > 0, `${stirred(body)}`);
  });
}

for (const [since, least, ours] of [
  [4.25, 20e-6, "9 nT for 20 to 110 µT"],
  [3.56, 20e-6, "6 nT for 20 to 110 µT"],
  [2.5, 3e-6, "none for 5 ± 2 µT between 2.5 and 1"],
  [1.5, 3e-6, "none for 5 ± 2 µT between 2.5 and 1"],
  [1, 3e-6, "none for 5 ± 2 µT between 2.5 and 1"],
] as const) {
  test(`the Moon has the field its rocks recorded ${since} billion years ago`, {
    todo: `${ours}: #748, evidence/heat.md`,
  }, () => {
    const moon = { ...luna(AGE - since * GIGAYEAR), day: 27.32 * DAY };
    const surface = fieldOf(moon, null)?.surface ?? 0;
    assert.ok(surface >= least, `${surface} T`);
  });
}

test("the core of the Moon still has molten iron, and freezes from its top now, which stirs it no more", () => {
  const core = warmthOf(luna(), null)?.core;
  assert.ok(core && between(core.frozen, 0.3, 0.99), `${core?.frozen}`);
  assert.ok(core.stirring < 0, `${core.stirring}`);
});

test("iron with sulfur freezes in small bodies where Buono and Walker (2011), Laneuville and others (2014) and Pommier and others (2018) have it, and the alloy of the Earth where its inner core ends", () => {
  for (const [sulfur, pressure, edge, known, close] of [
    [0.08, 1e5, 1e5, 1680, 60],
    [0.2, 1e5, 1e5, 1629, 60],
    [0.08, 3e9, 3e9, 1755, 60],
    [0.2, 3e9, 3e9, 1589, 60],
    [0.12, 6e9, 6e9, 1788, 60],
    [0.2, 6e9, 6e9, 1567, 60],
    [0.08, 10e9, 10e9, 1919, 60],
    [0.16, 10e9, 10e9, 1675, 60],
    [0.02, 5.1e9, 4.6e9, 1900, 60],
    [0.08, 5.1e9, 4.6e9, 1760, 60],
    [0.05, 20e9, 20e9, 1973, 50],
    [SULFUR_EARTH, 330e9, 135.8e9, 5580, 50],
  ]) {
    const thaw = thawOf({ sulfur, silicon: 0 }, pressure, edge);
    assert.ok(Math.abs(thaw - known) < close, `${sulfur} at ${pressure}: ${thaw}`);
  }
});

test("a core takes the sulfur of where its body formed, and Mars keeps its core molten", () => {
  assert.ok(between(formedAt(1), 0.02, 0.034), `the Earth ${formedAt(1)}`);
  assert.ok(between(formedAt(1.524), 0.13, 0.17), `Mars ${formedAt(1.524)}`);
  assert.ok(formedAt(0.387) < 0.015, `Mercury ${formedAt(0.387)}`);
  assert.equal(formedAt(5.2), formedAt(30));
  for (const age of [1, 3, 4.567]) {
    const core = warmthOf(mars(age * GIGAYEAR), null)?.core;
    assert.ok(core && core.frozen === 0 && core.stirring < 0, `Mars at ${age}`);
  }
  const home = warmthOf(earth(), null)?.core;
  const alloyed = warmthOf({ ...earth(), sulfur: SULFUR_EARTH }, null)?.core;
  assert.deepEqual(alloyed, home);
});

test("the core of Mercury freezes from its centre and that stirs it", () => {
  const core = warmthOf(hermes(), null)?.core;
  assert.ok(core);
  assert.ok(between(core.frozen, 0.3, 0.8), `frozen ${core.frozen}`);
  assert.ok(core.flux < core.steep);
  assert.ok(core.stirring > 0);
});

test("a heavy core starts molten through and a small or mixed body has none to stir", () => {
  const heavy = warmthOf(made(5 * EARTH_MASS, 0.325, 0, 288, 0.2 * GIGAYEAR), null)?.core;
  assert.ok(heavy && heavy.frozen < 1 && heavy.stirring > 0, `heavy ${heavy?.frozen}`);
  const lump = warmthOf(made(2.6e20, 0.18, 0, 170), null);
  assert.ok(lump && lump.core === null && lump.mantle === null && lump.sea === null);
  assert.ok(
    between(lump.flow * face(made(2.6e20, 0.18, 0, 170)), 0.5 * lump.decay, 2 * lump.decay),
  );
  assert.equal(warmthOf(jupiter, sun), null);
  assert.equal(warmthOf(sun, null), null);
});

test("Io is heated by its tide as measured and molten rock carries the heat up", () => {
  const warmth = warmthOf(io, jupiter);
  assert.ok(warmth?.core);
  assert.ok(warmth.mantle !== null);
  assert.ok(between(warmth.tide, 0.7 * 9.33e13, 1.3 * 9.33e13), `tide ${warmth.tide}`);
  const stiffening = (2.23 * 8.314 * warmth.mantle ** 2) / 3e5;
  const carried = (warmth.magma * (1265 * stiffening + 6e5)) / warmth.tide;
  assert.ok(between(carried, 0.9, 1.1), `melt takes ${carried} of the tide out of the rock`);
  const made = warmth.tide + warmth.decay;
  const given = warmth.flow * face(io);
  assert.ok(between(given / made, 0.99, 1.01), `${given} W given off of ${made} made`);
  assert.ok(between(warmth.flow, 1.5, 3), `flow ${warmth.flow}`);
  const resurfaced = (ERUPTED * warmth.magma * YEAR) / (2900 * face(io));
  assert.ok(between(resurfaced, 0.001, 0.02), `resurfaced ${resurfaced} m a year`);
  assert.ok(warmth.lid > 12e3, `mountains stand on ${warmth.lid} m of lid`);
  assert.ok(warmth.core.stirring < 0);
  assert.equal(warmthOf({ ...io, stretch: 0 }, jupiter)?.tide, 0);
  const { lock: _, ...loose } = io;
  assert.equal(warmthOf({ ...loose, day: 0.5 * io.year }, jupiter)?.tide, 0);
});

test("a planet its star kneaded hard while young has its own heat of now and not of then", () => {
  const dwarf = { ...sun, mass: 1.75e29 };
  const pull = { orbit: 1.14e9, around: dwarf.mass, heat: 0 };
  const rounding = (GRAVITY * dwarf.mass * 0.19 ** 2) / (2 * pull.orbit * (1 - 0.19 ** 2)) / 1e13;
  const braked: Physics = {
    ...made(3.4 * EARTH_MASS, 0.3, 0, 487, 9.6 * GIGAYEAR),
    orbit: pull.orbit,
    lock: 1,
    laid: 0.19,
    pulls: [
      { ...pull, since: 1e9, rounding },
      { ...pull, since: 1e13, rounding: 0 },
    ],
  };
  const warmth = warmthOf(braked, dwarf);
  assert.ok(warmth && Math.max(...warmth.past.map(({ flow }) => flow)) > 1e5, "then");
  assert.ok(between(warmth.flow * face(braked), warmth.decay, 5 * warmth.decay), `${warmth.flow}`);
});

test("a braked planet is given the heat its orbit gives up, however short the spell and long the step", () => {
  const dwarf = { ...sun, mass: 0.3 * SUN_MASS };
  const orbit = 0.0137 * ASTRONOMICAL_UNIT;
  const pull = { orbit, around: dwarf.mass, heat: 0 };
  const spell = 3e3 * YEAR;
  const starts = [8.1e6, 8.2e6, 9e6, 3e7, 1e8, 1.1e8, 2e9].map((time) => time * YEAR);
  for (const given of [1e5, 1e6, 4e7]) {
    for (const detail of [1, 4]) {
      const braked: Physics = {
        ...made(EARTH_MASS, 0.3, 0, 400),
        orbit,
        lock: 1,
        detail,
        pulls: starts.flatMap((since) => [
          { ...pull, since, rounding: given / spell },
          { ...pull, since: since + spell, rounding: 0 },
        ]),
      };
      const paid = (warmthOf(braked, dwarf)?.kneaded ?? 0) / braked.mass;
      const wanted = starts.length * given;
      assert.ok(Math.abs(paid / wanted - 1) < 1e-9, `${given} at detail ${detail}: ${paid}`);
    }
  }
  const degassedAt = (detail: number) =>
    warmthOf(
      {
        ...made(0.06 * EARTH_MASS, 0.3, 0, 400),
        orbit,
        lock: 1,
        detail,
        pulls: [
          { ...pull, since: starts[0], rounding: 5e6 / spell },
          { ...pull, since: starts[0] + spell, rounding: 0 },
        ],
      },
      dwarf,
    )?.degassed ?? 0;
  const [coarse, fine] = [degassedAt(1), degassedAt(4)];
  assert.ok(fine > 0.8 && Math.abs(coarse - fine) < 2e-3, `${coarse} ${fine} degassed`);
});

const ICE_LOST = 1e-9;

function brakedHeatOf({ pulls = [], age, mass, ice, vent }: Physics): number {
  const past = vent?.past ?? [];
  const weighed = (time: number) => {
    const here = past.findLast(({ since }) => since <= time) ?? past[0];
    return here === undefined ? mass : mass * (1 - ice) + here.water + here.held;
  };
  const cuts = [...new Set([...pulls, ...past].map(({ since }) => since))]
    .filter((time) => time >= pulls[0].since && time < age)
    .sort((left, right) => left - right);
  return cuts.reduce((sum, from, at) => {
    const power = pulls.findLast(({ since }) => since <= from)?.rounding ?? 0;
    return sum + power * weighed(from) * ((cuts[at + 1] ?? age) - from);
  }, 0);
}

test("braked planets that lost their ice are given in all what their orbits gave up, on the mass they had at each step, at detail 1 and 4, though not when (issue #561)", () => {
  let [heated, iced, untold] = [0, 0, 0];
  for (const detail of [1, 4]) {
    for (const world of BRAKED) {
      const { bodies } = sketched(1, { ...planOf(world), detail });
      for (const { name, parent, physics } of bodies) {
        const { pulls = [], mass, ice, lost, vent } = physics;
        if (parent === null || pulls[0]?.rounding === undefined || ice > ICE_LOST) {
          continue;
        }
        const given = brakedHeatOf(physics);
        const paid = warmthOf(physics, bodies[parent].physics)?.kneaded ?? 0;
        const told = (vent?.past.length ?? 0) > 0;
        const most = given * (1 + (told ? 0 : lost / mass));
        const label = `${world.label}, ${name}: ${paid} of ${given}`;
        assert.ok(paid >= given * (1 - 1e-9) && paid <= most * (1 + 1e-9), label);
        heated += given > 1e5 * mass ? 1 : 0;
        iced += given > 1e5 * mass && lost > 0.05 * mass ? 1 : 0;
        untold += given > 1e5 * mass && !told ? 1 : 0;
      }
    }
  }
  assert.ok(heated >= 8 && iced >= 4, `${heated} heated, ${iced} of them lost their ice`);
  assert.ok(untold > 0 && untold <= 0.4 * heated, `${untold} of ${heated} keep no past`);
});

test("seas lie under the ice of the large cold moons about as deep as published", () => {
  const roofs: [name: string, moon: Physics, host: Physics, least: number, most: number][] = [
    ["Europa", europa, jupiter, 19e3, 39e3],
    ["Ganymede", ganymede, jupiter, 70e3, 134e3],
    ["Titan", titan, saturn, 50e3, 141e3],
  ];
  assert.ok(warmthOf(callisto, jupiter)?.sea, "Callisto");
  for (const [name, moon, host, least, most] of roofs) {
    const sea = warmthOf(moon, host)?.sea;
    assert.ok(sea, name);
    assert.ok(between(sea.roof, least, most), `${name} roof ${sea.roof}`);
    assert.ok(sea.depth > 0 && between(sea.heat, 251, 273.16), `${name} sea ${sea.heat}`);
  }
  assert.equal(warmthOf({ ...earth(), heat: 288 }, null)?.sea, null);
});

test("the sea of a Callisto that gathered from small pieces in the cold lies under ice as thick as published: heat-checks.md", () => {
  for (const [span, end] of [
    [0.6, 6],
    [1, 5.5],
    [2, 6],
  ]) {
    const roof = warmthOf(gathered(callisto, 100, span, end), jupiter)?.sea?.roof;
    assert.ok(roof !== undefined && between(roof, 90e3, 132e3), `${span} ${end}: ${roof}`);
  }
});

test("a Ganymede that gathered cool, with the sulfur of the cold, has sunk a molten core by now: core-field.md", () => {
  const cool = gathered({ ...ganymede, sulfur: formedAt(5.2) }, 160, 0.6, 6);
  assert.equal(cool.molten?.warmed?.loose, 1);
  assert.equal(warmthOf({ ...cool, age: 0.1 * GIGAYEAR }, jupiter)?.core, null);
  const core = warmthOf(cool, jupiter)?.core;
  assert.ok(core && core.frozen < 1 && between(core.heat, 1200, 1600), JSON.stringify(core));
});

test("on the ground of their measured albedos Dione and Rhea had a sea, now frozen through", () => {
  const dione = { mass: 1.0955e21, ice: 0.5, wide: 562e3, orbit: 3.7742e8, days: 2.7369 };
  const rhea = { mass: 2.3066e21, ice: 0.67, wide: 764.5e3, orbit: 5.27e8, days: 4.518 };
  for (const [name, moon, stretch, albedos] of [
    ["Dione", dione, 0.0022, [0.31, 0.44, 0.57]],
    ["Rhea", rhea, 0.001, [0.46, 0.58, 0.7]],
  ] as const) {
    for (const albedo of albedos) {
      const { mass, ice, wide, orbit, days } = moon;
      const [young, now] = [1, 4.567].map((age) => {
        const body = made(mass, 0, ice, litAt(SATURN_AWAY, albedo), age * GIGAYEAR);
        assert.ok(between(body.radius / wide, 0.995, 1.005), `${name} ${body.radius} m wide`);
        return warmthOf(held(body, orbit, stretch, days), saturn)?.sea?.depth ?? 0;
      });
      const stone = interiorOf(made(mass, 0, ice, 80))?.layers.find(
        ({ matter }) => matter === "rock",
      );
      const water = wide - (stone?.radius ?? 0);
      assert.ok(
        young > water / 4,
        `${name} at ${albedo}: ${young} of ${water} m at a billion years`,
      );
      assert.equal(now, 0, `${name} at ${albedo}: ${now} m of sea now`);
    }
  }
});

test("a small body with a core, long frozen through, has one heat whatever the step", () => {
  for (const [earths, iron, ground, age] of [
    [2.9e-4, 0.33, 19, 6.5],
    [2.9e-4, 0.66, 40, 12],
    [0.002, 0.5, 60, 12],
    [0.01, 0.8, 60, 12],
  ]) {
    const body = made(earths * EARTH_MASS, iron, 0, ground, age * GIGAYEAR);
    const [long, short] = [1, 8].map((detail) => warmthOf({ ...body, detail }, null));
    const told = `${earths} Earths, ${iron} iron: ${long?.flow}, ${short?.flow}`;
    assert.ok(long?.core && short?.core, told);
    assert.ok(between(long.flow / short.flow, 0.997, 1.003), told);
    assert.ok(between(long.core.heat / short.core.heat, 0.997, 1.003), told);
    assert.ok(long.core.heat > ground && long.flow * face(body) > long.decay, told);
  }
});

test("rock under a lid that stirs far less than it could walks to its age and has one heat whatever the step", () => {
  const icy = made(3.1e19, 0.032, 0.918, 75, 13 * GIGAYEAR);
  const pull = { orbit: 5.6e7, around: 4.9e25, heat: 0, most: 0.2, airless: 140, stretch: 0.01 };
  const bursting = {
    ...made(3.2e21, 0.36, 0, 140, 13 * GIGAYEAR),
    lock: 1,
    laid: 0.01,
    stretch: 0.009,
    orbit: pull.orbit,
    pulls: [
      { ...pull, since: 0.37 * GIGAYEAR, rounding: 0 },
      { ...pull, since: 0.3746 * GIGAYEAR, rounding: 2e-7 },
      { ...pull, since: 0.3749 * GIGAYEAR, rounding: 0 },
      { ...pull, since: GIGAYEAR, rounding: 0 },
    ],
  };
  for (const [name, body, around] of [
    ["icy", icy, null],
    ["bursting", bursting, { ...sun, mass: pull.around }],
  ] as const) {
    const [long, short] = [1, 4].map((detail) => {
      const { made: warmth, misses } = missesOf(() => warmthOf({ ...body, detail }, around));
      assert.ok(!misses.has("steps"), `${name} at detail ${detail}`);
      return warmth;
    });
    const told = `${name}: ${long?.flow}, ${short?.flow}`;
    assert.ok(long?.core && short?.core, told);
    assert.ok(between(long.flow / short.flow, 0.99, 1.01), told);
    assert.ok(between(long.core.heat / short.core.heat, 0.99, 1.01), told);
  }
});

test("rock, lid and core hold what comes in less what leaves in each step, through bursts of tide that melt them, under a lid, plates or neither", () => {
  const pull = { orbit: 5.6e7, around: 4.9e25, heat: 0, most: 0.2, stretch: 0.01 };
  const host = { ...sun, mass: pull.around };
  const burst = (body: Physics, rounding: number, lasting: number): Physics => ({
    ...body,
    lock: 1,
    laid: 0.01,
    stretch: 0.009,
    orbit: pull.orbit,
    pulls: [
      [0.37, 0],
      [0.3746, rounding],
      [0.3746 + lasting, 0],
      [1, 0],
    ].map(([since, power]) => ({
      ...pull,
      airless: body.heat,
      since: since * GIGAYEAR,
      rounding: power,
    })),
  });
  const kneaded: [name: string, body: Physics][] = [
    ["a small moon", made(6e20, 0.36, 0, 140)],
    ["a moon", made(3.2e21, 0.36, 0, 140)],
    ["a large moon", made(5e22, 0.36, 0, 140)],
    ["a moon on molten ground", made(5e22, 0.3, 0, 1900)],
    ["a planet on molten ground", made(3e24, 0.3, 0, 1900)],
    ["a planet with plates", earth()],
  ];
  for (const [name, body] of kneaded) {
    for (const power of [2e-8, 2e-7, 2e-6]) {
      for (const lasting of [3e-5, 3e-4, 3e-3]) {
        const { made: warmth, misses } = missesOf(() =>
          warmthOf(burst(body, power, lasting), host),
        );
        assert.ok(warmth !== null && warmth.lid > 0, `${name} has a lid`);
        assert.ok(!misses.has("heat-balance"), `${name}, ${power} W/kg for ${lasting}`);
      }
    }
  }
  const cool = gathered({ ...ganymede, sulfur: formedAt(5.2) }, 160, 0.6, 6);
  assert.ok(!missesOf(() => warmthOf(cool, jupiter)).misses.has("heat-balance"), "iron sinks");
  for (const body of [mars(), luna(), hermes(), earth(), made(0.815 * EARTH_MASS, 0.325, 0, 737)]) {
    assert.ok(!missesOf(() => warmthOf(body, null)).misses.has("heat-balance"), `${body.mass} kg`);
  }
  for (const seed of [14, 32]) {
    const { misses } = missesOf(() => sketched(seed, { star: null }));
    assert.ok(!misses.has("heat-balance"), `seed ${seed}`);
  }
});

test("rock and core gain no heat but the work of the weight as water that comes and goes presses them anew: layers.md", () => {
  for (const [earths, water, light] of [
    [0.3, 0.01, 2],
    [0.8, 0.001, 1.91],
    [2, 0.003, 3],
  ]) {
    const given = { suns: 1, age: GIGAYEAR, light, earths, water, tied: false, seed: 1, detail: 1 };
    assert.equal(probeOf(given)[MISSES]?.has("heat-balance"), false, `${earths} Earths`);
  }
});

test("the rock of Dione, Rhea, Titania and Oberon gives off now more than its decay makes and no more than a ball of it conducts out", () => {
  for (const [mass, ice, ground] of [
    [1.0955e21, 0.5, 77.1],
    [2.3066e21, 0.67, 71.8],
    [3.527e21, 0.373, 70],
    [3.014e21, 0.388, 70],
  ]) {
    const body = made(mass, 0, ice, ground);
    const warmth = warmthOf(body, null);
    const rock = interiorOf(body)?.layers.find(({ matter }) => matter === "rock");
    assert.ok(warmth && rock);
    const stone = mass * (1 - ice);
    const dense = stone / ((4 / 3) * Math.PI * rock.radius ** 3);
    const [parts, steps] = [100, 4000];
    const gone = Array.from({ length: parts }, () => 1650 - 270);
    const paces = gone.map(
      (_, at) => ((4.2 / (dense * 1265)) * ((at + 1) * Math.PI) ** 2) / rock.radius ** 2,
    );
    for (let step = 0; step < steps; step++) {
      const span = AGE / steps;
      const given = decayOf((step + 0.5) * span) / 1265;
      paces.forEach((pace, at) => {
        gone[at] = given / pace + (gone[at] - given / pace) * Math.exp(-pace * span);
      });
    }
    const conducted = paces.reduce(
      (all, pace, at) => all + (6 / (Math.PI * (at + 1)) ** 2) * 1265 * pace * gone[at],
      0,
    );
    const share = (warmth.flow * face(body)) / stone / conducted;
    const least = decayOf(AGE) / conducted;
    assert.ok(between(share, least, 1.03), `${mass} kg gives off ${share}, its decay ${least}`);
  }
});

test("ice over the seas of the known moons is as thick in short steps as in long", () => {
  for (const [name, moon, host] of [
    ["Europa", europa, jupiter],
    ["Ganymede", ganymede, jupiter],
    ["Callisto", callisto, jupiter],
    ["Titan", titan, saturn],
    ["Enceladus", enceladus, saturn],
  ] as const) {
    const [fine, ...coarser] = [8, 4, 2, 1].map((detail) => {
      const warmth = warmthOf({ ...moon, detail }, host);
      assert.ok(warmth?.sea, `${name} at detail ${detail}`);
      return { detail, roof: warmth.sea.roof, flow: warmth.flow };
    });
    for (const { detail, roof, flow } of coarser) {
      const told = `${name} at detail ${detail}: ${roof} m and ${flow} W/m², ${fine.roof} and ${fine.flow} at 8`;
      assert.ok(
        between(roof / fine.roof, 0.99, 1.01) && between(flow / fine.flow, 0.98, 1.02),
        told,
      );
    }
  }
});

test("the ice of a body alone is that of a moon hardly kneaded, and leads away the heat of its rock", () => {
  const hardly = { ...callisto, stretch: 1e-6, laid: 1e-6 };
  const [moon, alone] = [warmthOf(hardly, jupiter), warmthOf(hardly, null)];
  assert.ok(moon?.sea && alone?.sea);
  assert.ok(between(alone.sea.roof / moon.sea.roof, 0.99, 1.01), `${alone.sea.roof}`);
  const thaw = alone.sea.heat;
  const led = (651 * Math.log(thaw / callisto.heat)) / alone.sea.roof;
  assert.ok(between(led / alone.flow, 0.85, 1.25), `${led} of ${alone.flow} W/m²`);
});

test("ice over a sea is the same whichever moon and whichever of its ages is read first", () => {
  const reads = [0.02, 0.6, 4.567].flatMap((age) =>
    [
      [europa, jupiter],
      [callisto, jupiter],
      [enceladus, saturn],
    ].map(
      ([moon, host]) =>
        () =>
          warmthOf({ ...moon, age: age * GIGAYEAR }, host),
    ),
  );
  const onward = reads.map((read) => read());
  const backward = reads.toReversed().map((read) => read());
  assert.deepEqual(backward.reverse(), onward);
});

test("a stretched moon that fell before its day was held, so with no pull in its past, is walked without a tide", () => {
  const warmth = warmthOf({ ...europa, pulls: [] }, jupiter);
  assert.ok(warmth !== null && warmth.flow > 0, `${warmth?.flow}`);
  assert.equal(warmth.tide, 0);
});

test("a kneaded moon with the last of its ice is heated alike however little it is, down to a layer of no thickness", () => {
  let empty = 0;
  for (let step = 0; step < 12; step++) {
    const mass = 1e22 * 1.1 ** step;
    const [film, ...thinner] = [1e-9, 1e-12, 1e-15, 3e-17].map((ice) => {
      const moon = held(made(mass, 0.32, ice, 110), io.orbit, io.stretch, 1.769);
      const layers = interiorOf(moon)?.layers ?? [];
      const at = layers.findIndex(({ matter }) => matter === "ice");
      empty += at > 0 && layers[at].radius === layers[at - 1].radius ? 1 : 0;
      return { ice, warmth: warmthOf(moon, jupiter) };
    });
    for (const { ice, warmth } of thinner) {
      for (const what of ["tide", "flow"] as const) {
        const share = (warmth?.[what] ?? 0) / (film.warmth?.[what] ?? 0);
        assert.ok(
          between(share, 0.999, 1.001),
          `${what} of ${mass} kg with ${ice} of ice: ${share}`,
        );
      }
    }
  }
  assert.ok(empty > 2, `${empty} layers of no thickness`);
});

const CLIMB = [
  [0, 81],
  [9, 81],
  [9.2, 111],
  [9.25, 143],
  [9.3, 218],
  [9.338, 243],
  [20, 243],
];
const DEATH = [
  [0, 100],
  [8.5, 100],
  [8.52, 20],
  [20, 16],
];
const groundIn = (life: number[][]) => (time: number) => {
  const at = life.findIndex(([when]) => when * GIGAYEAR > time);
  const [[from, low], [to, high]] = [life[at - 1], life[at]];
  return low * (high / low) ** ((time / GIGAYEAR - from) / (to - from));
};
const climbedTo = groundIn(CLIMB);
const facing = (time: number) => ({ airless: climbedTo(time) });

const WALK_APART = 0.02;

test("a star that climbs to a giant melts the ice of a body without air as fast in short steps as in long, and not at once", () => {
  for (const [earths, iron, ice] of [
    [0.03, 0.15, 0.3],
    [0.0876, 0.15, 0.33],
    [0.3, 0.2, 0.2],
    [0.3, 0.2, 0.02],
  ]) {
    for (const when of [9, 9.2, 9.25, 9.3, 9.338]) {
      const age = when * GIGAYEAR;
      const body = made(earths * EARTH_MASS, iron, ice, climbedTo(age), age);
      const evenly = Array.from({ length: 2000 }, (_, at) => (at / 2000) * age);
      const [now, long, short] = [
        body,
        { ...body, grounds: litThrough(age, facing) },
        { ...body, detail: 8, grounds: evenly.map((since) => ({ since, ...facing(since) })) },
      ].map((each) => warmthOf(each, null)?.sea?.roof ?? null);
      const told = `${earths} Earths with ${ice} of ice at ${when}: ${now}, ${long}, ${short}`;
      assert.equal(long === null, short === null, told);
      const apart = long === null || short === null ? 0 : Math.abs(long / short - 1);
      assert.ok(apart < WALK_APART, told);
      if (when === 9.3) {
        assert.ok(now !== null && long !== null && long / now > 1 + 10 * WALK_APART, told);
      }
    }
  }
});

test("the ground on the line between two rows told of a body is never far from the ground it has, and the rows are few", () => {
  const age = 9.338 * GIGAYEAR;
  const rows = litThrough(age, facing);
  for (let at = 0; at < 5000; at++) {
    const time = (at / 5000) * age;
    const next = rows.findIndex(({ since }) => since > time);
    const [here, there] = [rows[Math.max(0, next - 1)], rows[next]];
    const share = Math.max(0, time - here.since) / (there.since - here.since || 1);
    const ground = (here.airless ?? 0) + ((there.airless ?? 0) - (here.airless ?? 0)) * share;
    assert.ok(
      between(ground / climbedTo(time), 0.99, 1.01),
      `${ground} told for ${climbedTo(time)} at ${time / GIGAYEAR}`,
    );
  }
  assert.ok(rows.length < 25, `${rows.length} rows`);
  assert.equal(litThrough(age, () => ({ airless: 81 })).length, 1);
});

test("the rows told of a body up to one age are those told of it later, and none but the first past its age", () => {
  const whole = litThrough(12 * GIGAYEAR, facing);
  for (const when of [1, 9.1, 9.2, 9.27, 9.3, 9.338, 10]) {
    const rows = litThrough(when * GIGAYEAR, facing);
    const past = rows.filter(({ since }) => since >= when * GIGAYEAR);
    assert.deepEqual(whole.slice(0, rows.length), rows);
    assert.ok(past.length <= 1, `${past.length} rows past ${when}`);
  }
});

test("a body without air is told the ground of each time its star gave it, and one with air is not", () => {
  const world = { suns: 1.06, orbit: 11, earths: 0.0876, water: 0.3, beyond: true };
  const [early, late] = [4, 8.8].map((age) => probeOf({ ...world, age: age * GIGAYEAR }));
  assert.ok(late.heat > 1.3 * early.heat, `${early.heat} to ${late.heat}`);
  for (const [read, then, physics] of [
    [4, early, early],
    [4, early, late],
    [8.8, late, late],
  ] as const) {
    const row = physics.grounds?.findLast(({ since }) => since <= read * GIGAYEAR);
    assert.ok(
      between((row?.airless ?? 0) / then.heat, 1 / 1.05, 1.05),
      `${row?.airless} told of ${read}, where it had ${then.heat}`,
    );
  }
  assert.equal(probeOf({ suns: 1, earths: 1, age: AGE }).grounds, undefined);
  const pulls = [{ since: 0, orbit: 1.0704e9, around: JUPITER_MASS, heat: 0 }];
  const moon = probeOf({ ...world, age: 8.8 * GIGAYEAR, pulls });
  const at = moon.pulls?.findIndex(({ since }) => since > 8.8 * GIGAYEAR) ?? 0;
  for (const row of moon.pulls?.slice(at - 1, at + 1) ?? []) {
    assert.ok(
      between((row.airless ?? 0) / late.heat, 1 / 1.05, 1.05),
      `${row.airless} told of a moon at ${row.since / GIGAYEAR}, where it had ${late.heat}`,
    );
  }
  assert.equal(moon.grounds, undefined);
});

test("a body without air, read just before its star falls into another, has the ground of that time and none of a star that is gone", () => {
  const age = 8.8 * GIGAYEAR;
  const world = { suns: 1.06, orbit: 11, lent: 5, earths: 0.0876, water: 0, beyond: true, age };
  const pulls = [{ since: 0, orbit: 1.0704e9, around: JUPITER_MASS, heat: 0 }];
  for (const held of [{ pulls }, {}]) {
    const [lit, last] = [{}, { ended: 1.0001 * age }].map((star) =>
      probeOf({ ...world, ...held, ...star }),
    );
    const rows = last.pulls ?? last.grounds ?? [];
    assert.ok(rows.every(({ airless = 0 }) => airless > 0));
    const { airless = 0 } = rows.at(-1) ?? {};
    assert.ok(between(airless / last.heat, 1 / 1.05, 1.05), `${airless} for ${last.heat}`);
    const [flow, dimmer] = [lit, last].map((body) => warmthOf(body, jupiter)?.flow ?? Number.NaN);
    assert.ok(between(dimmer / flow, 0.99, 1.01), `${dimmer} where the star shines on ${flow}`);
  }
});

test("the ice of a held moon stands on the ground its star gave it then, and on none its star has yet to give it", () => {
  for (const [life, times] of [
    [CLIMB, [8.4, 9.2, 9.3, 9.338]],
    [DEATH, [8.4, 9.2]],
  ] as const) {
    const groundAt = groundIn(life);
    const facedAt = (since: number) => ({ since, airless: groundAt(since) });
    for (const [name, moon] of Object.entries({ europa, ganymede, callisto })) {
      let roofs = 0;
      const { orbit, stretch } = moon;
      const pull = { since: 0, orbit, around: jupiter.mass, heat: 0, stretch };
      for (const when of times) {
        const age = when * GIGAYEAR;
        const turns = litThrough(age, facedAt).map(({ since }) => since);
        const evenly = Array.from({ length: 2000 }, (_, at) => (at / 2000) * age);
        const [long, short] = [
          { detail: 1, pulls: strewnOver([pull], age, trim, turns) },
          { detail: 4, pulls: evenly.map((since) => ({ ...pull, since })) },
        ].map(({ detail, pulls }) => {
          const told = pulls.map((row) => ({ ...row, ...facedAt(row.since) }));
          const then = { ...moon, age, heat: groundAt(age), detail, pulls: told };
          return warmthOf(then, jupiter)?.sea?.roof ?? null;
        });
        const told = `${name} at ${when}: ${long}, in short steps ${short}`;
        assert.equal(long === null, short === null, told);
        assert.ok(long === null || short === null || between(long / short, 0.97, 1.03), told);
        roofs += long === null ? 0 : 1;
      }
      assert.ok(roofs > 0, `${name} never holds a sea under its ice`);
    }
  }
});

test("rows laid into a table of pulls keep the pull they lie in, with the damping of the moons it is in step with", () => {
  const rows = [0, 1, 2].map((share) => ({
    since: share * GIGAYEAR,
    orbit: 1e9 * (1 + share),
    around: jupiter.mass,
    heat: 1e12 * (2 - share),
    rest: 1e18 * (1 + share),
    most: 0.01 * (1 + share),
  }));
  const strewn = strewnOver(rows, 2 * GIGAYEAR, trim, [1.5 * GIGAYEAR, 1.5 * GIGAYEAR]);
  const laid = strewn.filter(({ since }) => since === 1.5 * GIGAYEAR);
  assert.deepEqual(laid, [
    {
      since: 1.5 * GIGAYEAR,
      orbit: 2.5e9,
      around: trim(jupiter.mass),
      heat: 5e11,
      rest: 2.5e18,
      most: 0.025,
    },
  ]);
});

test("the damping the path of a caught moon is laid with is that of the moon walked along it, whatever detail is asked", () => {
  const last = 4 * GIGAYEAR;
  const { orbit } = europa;
  const pulls = [0, 0.25, 0.5, 1].map((share) => ({
    since: share * last,
    orbit,
    around: jupiter.mass,
    heat: share === 0.5 ? 0 : 5e12,
    airless: europa.heat,
  }));
  const [along, finely] = [1, 8].map((detail) => walkedDamping({ ...europa, detail }, pulls));
  assert.ok(along && finely);
  const past = warmthOf({ ...europa, age: last, pulls }, jupiter)?.past ?? [];
  const read = past.filter(({ stretch }) => stretch > 0);
  assert.ok(read.length > 20, `${read.length} steps`);
  for (const { time, tide, stretch } of read) {
    const damping = tide / stretch ** 2;
    const read = (back: number): number => along(orbit, jupiter.mass, 0, time * (1 - back));
    const closest = (sign: number) => {
      let [near, far] = [0, 0.06];
      let best = 0;
      for (let turn = 0; turn < 4; turn++) {
        const step = (far - near) / 200;
        const tried = Array.from({ length: 201 }, (_, at) => sign * read(near + at * step));
        best = Math.max(...tried);
        const at = near + tried.indexOf(best) * step;
        [near, far] = [Math.max(0, at - step), at + step];
      }
      return sign * best;
    };
    const [least, most] = [closest(-1), closest(1)];
    assert.ok(
      damping > 0.999 * least && damping < 1.001 * most,
      `${damping} at ${time / GIGAYEAR}, told ${least} to ${most} over the step before`,
    );
    assert.equal(finely(orbit, jupiter.mass, 0, time), read(0));
  }
});

test("the heat a heavy body keeps of its growth melts its ice", () => {
  for (const earths of [0.3, 2]) {
    const molten = warmthOf(made(earths * EARTH_MASS, 0.2, 0.4, 100, 1e5 * YEAR), null);
    assert.ok(molten?.sea && molten.sea.roof < 20e3, `${earths} Earths: roof ${molten?.sea?.roof}`);
  }
});

test("the heat a moon keeps of its growth from small pieces does not melt the ice of Callisto", () => {
  const young = { ...gathered(callisto, 100, 1, 5.5), age: 5.6e6 * YEAR };
  assert.equal(warmthOf(young, jupiter)?.sea, null);
});

test("Enceladus, whose growth could warm it by 14 K, is ice through at its birth", () => {
  const young = { ...gathered(enceladus, 130, 1, 5.5), age: 5.6e6 * YEAR };
  assert.equal(warmthOf(young, saturn)?.sea, null);
});

test("a porous core and warm ice keep the sea of Enceladus and thin the ice of Europa", () => {
  const warmth = warmthOf(enceladus, saturn);
  assert.ok(warmth?.sea, "Enceladus");
  const { sea } = warmth;
  assert.ok(between(sea.roof, 20e3, 30e3), `Enceladus roof ${sea.roof}`);
  assert.ok(sea.hydrogen > 0, "the sea of Enceladus reaches its rock");
  const given = warmth.flow * face(enceladus);
  assert.ok(between(given, 25e9, 40e9), `Enceladus gives off ${given}`);
  assert.ok(between(sea.core, 10e9, 30e9), `Enceladus core ${sea.core}`);
  assert.ok(sea.shell < 2e9, `Enceladus ice ${sea.shell}`);
  for (const albedo of [BOND.enceladus - 0.04, BOND.enceladus + 0.04]) {
    const roof = warmthOf({ ...enceladus, heat: litAt(SATURN_AWAY, albedo) }, saturn)?.sea?.roof;
    assert.ok(between(roof ?? 0, 20e3, 30e3), `Enceladus at ${albedo}: roof ${roof}`);
  }
  const icy = warmthOf(europa, jupiter);
  assert.ok(icy?.sea, "Europa");
  assert.ok(icy.sea.shell > icy.decay, `Europa ice ${icy.sea.shell}`);
  assert.ok(between(icy.flow, 0.0137, 0.0284), `Europa gives off ${icy.flow}`);
  const mimas = held(made(3.75e19, 0, 0.6, blackened), 1.8554e8, 0.0196, 0.9424);
  assert.equal(warmthOf(mimas, saturn)?.sea, null);
  const cold = yieldOf({ ...enceladus, tide: null });
  const left = 0.0047 * Math.exp(-AGE / roundingOf(enceladus, saturn.mass, cold));
  const loose = { ...enceladus, laid: 0.0047, stretch: left };
  assert.equal(warmthOf(loose, saturn)?.sea, null, "no neighbor holds the oval of Enceladus");
  const dense = held(made(1.095e21, 0, 0.5, blackened), 3.774e8, 0.0022, 2.7369);
  assert.equal(warmthOf(dense, saturn)?.sea?.core ?? 0, 0);
});

test("moons in step keep an oval that their planet's tide pays for, Io more with Ganymede", () => {
  const host = { mass: jupiter.mass, radius: jupiter.radius, tide: 1.1e-5 };
  const member = (moon: Physics) => ({ mass: moon.mass, orbit: moon.orbit, sign: 1 });
  const [paid] = heatsOf([member(io), member(europa)], [[0, 1]], host);
  assert.ok(between(paid, 1e13, 1e14), `paid ${paid}`);
  const [laplace, beyond] = heatsOf(
    [member(io), member(europa), member(ganymede)],
    [
      [0, 1],
      [1, 2],
    ],
    host,
  );
  const factor = Math.sqrt((laplace + beyond) / paid);
  assert.ok(between(factor, 1.55, 1.75), `the third moon raises the heat by ${factor ** 2}`);
  assert.ok(beyond > 0 && laplace > 2 * beyond, `Io takes ${laplace}, Europa ${beyond}`);
  const damping = dampingOf(io);
  const oval = Math.sqrt(laplace / damping(io.orbit, jupiter.mass, laplace, AGE));
  assert.ok(between(oval, 0.0041 / 2, 0.0041 * 1.5), `oval of Io ${oval}`);
  const [apart] = heatsOf([member(io), { ...member(europa), mass: 100 * io.mass }], [[0, 1]], host);
  assert.ok(apart < 0, "a much heavier outer moon draws away and holds no heat");
  const [closing] = heatsOf([member(io), member(europa)], [[0, 1]], { ...host, tide: 2.2e-5 });
  assert.ok(Math.abs(closing / paid - 2) < 1e-9);
});

function moltenWholeAt(physics: Physics, rock: number, lid: number): [number, number] {
  const layers = interiorOf(physics)?.layers ?? [];
  const over = layers[layers.findIndex(({ matter }) => matter === "rock") + 1];
  const pull = (GRAVITY * physics.mass) / physics.radius ** 2;
  const pressure = (over?.pressure ?? physics.air) + CRUST_DENSE * pull * lid;
  const deep = pressure / 1e9;
  const melted = deep > 10 ? solidusAt(pressure) : 2053.15 + 45 * deep - 2 * deep ** 2;
  return [rockHeatAt(rock, pressure), melted + MELT_LATENT / ROCK_HEAT];
}

test("every solid body of a made system has a heat that can be reckoned", () => {
  for (let seed = 1; seed <= 40; seed++) {
    const { bodies } = sketched(seed, { star: null });
    for (const body of bodies) {
      const host = body.parent === null ? null : bodies[body.parent].physics;
      const warmth = warmthOf(body.physics, host);
      if (warmth === null) {
        assert.ok(starborn(body.physics) || wrapped(body.physics), body.name);
        continue;
      }
      const label = `${seed} ${body.name}`;
      assert.ok(Number.isFinite(warmth.flow) && warmth.flow >= 0, `${label} flow ${warmth.flow}`);
      assert.ok(warmth.decay >= 0 && warmth.tide >= 0 && warmth.melt >= 0, label);
      if (warmth.mantle !== null) {
        assert.ok(
          warmth.mantle >= Math.min(30, body.physics.heat),
          `${label} rock ${warmth.mantle}, where that of Kerath, seed 26, is at 28 K over ground of 13`,
        );
        const [held, whole] = moltenWholeAt(body.physics, warmth.mantle, warmth.lid);
        const most = Math.max(whole, 1.01 * body.physics.heat);
        assert.ok(
          held < most,
          `${label} rock at ${held} K is molten whole from ${whole} under ground of ${body.physics.heat}`,
        );
      }
      assert.ok(warmth.crust >= 0 && warmth.crust <= warmth.lid * (1 + 1e-9), `${label} crust`);
      assert.ok(between(warmth.enriched, 0, 1), `${label} enriched ${warmth.enriched}`);
      if (warmth.core !== null) {
        const { heat, flux, steep, frozen, stirring } = warmth.core;
        assert.ok([heat, flux, steep, stirring].every(Number.isFinite), label);
        assert.ok(between(frozen, 0, 1) && steep > 0, `${label} frozen ${frozen}`);
      }
      if (warmth.sea !== null) {
        assert.ok(warmth.sea.roof > 0 && warmth.sea.depth > 0, label);
      }
    }
  }
});

test("rock gives off its gas as it melts, and less now under a still lid", () => {
  const wet = (physics: Physics): Physics => ({
    ...physics,
    air: 1e5,
    gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0],
    ice: 2.3e-4,
    rock: 1 - physics.iron - 2.3e-4,
  });
  const earth = warmthOf(wet(made(EARTH_MASS, 0.325, 0, 288)), null)?.degassed ?? 0;
  const young = warmthOf(wet(made(EARTH_MASS, 0.325, 0, 288, 0.1 * GIGAYEAR)), null)?.degassed ?? 1;
  assert.ok(young < 0.1 * earth, `a young Earth gives off ${young}`);
  assert.ok(between(earth / EARTH_DEGASSED, 0.95, 1.05), `an Earth gives off ${earth}`);
  const lidded = warmthOf(made(EARTH_MASS, 0.325, 0, 288), null);
  const plated = warmthOf(wet(made(EARTH_MASS, 0.325, 0, 288)), null);
  assert.ok(lidded && plated && lidded.magma < plated.magma, `under one lid ${lidded?.magma}`);
  const red = warmthOf(mars(AGE, 210), null)?.degassed ?? 0;
  assert.ok(red > 0.1 * earth && red < 0.5 * earth, `Mars gives off ${red}`);
});

test("five and ten Earths under a still lid no longer melt, as O'Rourke and Korenaga find", {
  todo: "214 and 580 km³ a year, as crust founders at 29 and 20 km for their 70 and 62: issue #692, evidence/heat.md",
}, () => {
  for (const earths of [5, 10]) {
    const magma = warmthOf(made(earths * EARTH_MASS, 0.325, 0, 300), null)?.magma ?? 0;
    assert.equal(magma, 0, `${earths} Earths: ${(magma * YEAR) / CRUST_DENSE / 1e9} km³ a year`);
  }
});

const passed = (earths: number, heat: number) =>
  warmthOf(made(earths * EARTH_MASS, 0.325, 0, heat), null)?.inner?.dried ?? 0;

test("Venus and a planet of one Earth under a still lid melt within a factor of two of the mantle O'Rourke and Korenaga find", () => {
  for (const [earths, heat, theirs] of [
    [0.815, 730, 1.25],
    [1, 300, 1.22],
  ]) {
    const share = passed(earths, heat);
    assert.ok(between(share / theirs, 0.5, 2), `${earths} Earths: ${share} mantles for ${theirs}`);
  }
});

test("five and ten Earths under a still lid melt within a factor of two of the mantle O'Rourke and Korenaga find", () => {
  for (const [earths, theirs] of [
    [5, 0.84],
    [10, 0.68],
  ]) {
    const share = passed(earths, 300);
    assert.ok(between(share / theirs, 0.5, 2), `${earths} Earths: ${share} mantles for ${theirs}`);
  }
});

test("five Earths under a still lid melt less of their mantle than one, and ten less than five, as O'Rourke and Korenaga find", () => {
  const [one, five, ten] = [1, 5, 10].map((earths) => passed(earths, 300));
  assert.ok(five < one && ten < five, `${one}, ${five} and ${ten} mantles`);
});

test("an Earth under a still lid melts more at first than one with plates, as Kite and others find", {
  todo: "0.002 of its mantle for 0.025 after half a billion years, as its rock starts at 1620 K, where theirs starts at 3273 K: issue #544, evidence/gases.md",
}, () => {
  const [lidded, plated] = [0, 2.3e-4].map((ice) => {
    const body = made(EARTH_MASS, 0.325, ice, 288, 0.5 * GIGAYEAR);
    const wet = { ...body, air: 1e5, gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0] };
    return warmthOf(ice > 0 ? wet : body, null);
  });
  assert.ok(lidded && plated && !lidded.plates && plated.plates);
  assert.ok(lidded.degassed > plated.degassed, `${lidded.degassed} for ${plated.degassed}`);
});

test("deep water ends the melt of a mantle within a few billion years, and the same water sooner under a still lid than under plates", () => {
  const under = (oceans: number, heat: number) => {
    const world = made(EARTH_MASS, 0.325, (oceans * EARTH_OCEAN) / EARTH_MASS, heat);
    const warmth = warmthOf({ ...world, air: 1e5, gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0] }, null);
    assert.ok(warmth !== null, `${oceans} oceans`);
    const last = warmth.past.findLast((era) => era.magma > 0)?.time ?? 0;
    return { ...warmth, last: last / GIGAYEAR };
  };
  const [shallow, deep, deeper] = [1, 50, 100].map((oceans) => under(oceans, 288));
  const [thinly, lidded] = [1, 50].map((oceans) => under(oceans, 215));
  assert.ok(shallow.plates && deep.plates && deeper.plates && !lidded.plates && !thinly.plates);
  assert.ok(between(deep.magma / shallow.magma, 0.05, 0.5), `${deep.magma} of ${shallow.magma}`);
  assert.ok(deeper.magma === 0 && between(deeper.last, 1, 4), `melts until ${deeper.last} Ga`);
  assert.ok(lidded.magma === 0 && deep.magma > 0, `a lid until ${lidded.last} Ga`);
  assert.ok(lidded.last < thinly.last, `${lidded.last} of ${thinly.last} Ga`);
  assert.ok(lidded.degassed < 0.5 * thinly.degassed, `${lidded.degassed} of ${thinly.degassed}`);
  const drowned = under(100, 215);
  assert.ok(!drowned.plates && drowned.last < 0.2, `under 2.8 GPa until ${drowned.last} Ga`);
});

test("a heavy old world of deep sea keeps its air as the last of the crust its plates take down is gone", () => {
  const world = probeOf({
    suns: 0.7,
    age: 12 * GIGAYEAR,
    light: 1,
    earths: 8,
    water: 0.4,
    vigor: 0.7,
  });
  const late = (world.vent?.past ?? []).filter((era) => era.since > 5 * GIGAYEAR);
  const airs = late.map((era) => era.air);
  assert.ok(late.length > 10 && late.every((era) => era.sea), `${late.length}`);
  assert.ok(Math.max(...airs) < 2 * Math.min(...airs), `${Math.max(...airs)} Pa at most`);
  const given = world.air * (1 - (world.gases[GASES.indexOf("oxygen")] ?? 0));
  assert.ok(given < 1e7 && world.heat < 450, `${given} Pa, ${world.heat} K`);
});

test("rock that aluminium 26 warms under plates is held at 2000 K, and its heat is walked to the end", () => {
  const sea = { air: 1e5, gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0], ice: 2.3e-3 };
  for (const mass of [1e21, 1e22, 1e23]) {
    const molten = { from: 0, to: 0, fresh: true as const };
    const small = { ...made(mass, 0.3, 2.3e-3, 288, 3e-3 * GIGAYEAR), ...sea, molten };
    const { made: warmth, misses } = missesOf(() => warmthOf(small, null));
    assert.ok(warmth?.plates && (warmth.mantle ?? 0) <= 2000, `${mass} kg: ${warmth?.mantle} K`);
    assert.equal(misses.size, 0);
  }
});

test("rock whose star begins to round its orbit within a step is held at 2000 K in that step", () => {
  const dwarf = { ...sun, mass: 0.45 * SUN_MASS };
  const pull = { around: dwarf.mass, heat: 0 };
  const begun = 8.12e-4 * GIGAYEAR;
  const pulls = [
    { ...pull, since: begun, orbit: 1.496e9, stretch: 0.05, rounding: 0.036, airless: 2117 },
    {
      ...pull,
      since: 1.00005 * begun,
      orbit: 1.4928e9,
      stretch: 0.0197,
      rounding: 1.3e-6,
      airless: 1212,
    },
    { ...pull, since: 1.23 * begun, orbit: 1.4923e9, stretch: 0, rounding: 0, airless: 1171 },
  ];
  for (const [age, least] of [
    [1.0002 * begun, 1999],
    [1e-3 * GIGAYEAR, 1999],
    [3 * GIGAYEAR, 1600],
  ]) {
    const planet = { ...made(2.4e24, 0.33, 0, 1026, age), lock: 1, orbit: 1.4923e9, pulls };
    const { made: warmth, misses } = missesOf(() => warmthOf(planet, dwarf));
    assert.ok(between(warmth?.mantle ?? 0, least, 2000), `${age} s: ${warmth?.mantle} K`);
    assert.equal(misses.size, 0);
  }
});

test("rock that decay alone warms passes 2000 K, and melt and mantle passed hang little on the length of steps", () => {
  const [coarse, fine] = [1, 8].map((detail) =>
    warmthOf({ ...made(10 * EARTH_MASS, 0.325, 0, 300), detail }, null),
  );
  assert.ok(coarse?.inner && fine?.inner && (coarse.mantle ?? 0) > 2100, `${coarse?.mantle} K`);
  assert.ok(Math.abs(coarse.inner.dried / fine.inner.dried - 1) < 0.01);
  assert.ok(Math.abs(coarse.magma / fine.magma - 1) < 0.01, `${coarse.magma}, ${fine.magma}`);
  assert.ok(
    between(warmthOf(io, jupiter)?.mantle ?? 0, 1999, 2000),
    "a tide leaves rock at 2000 K",
  );
});

test("crust that melts again under a still lid brings up heat, and is no new mantle melted and gives no gas", () => {
  const venus = warmthOf(made(0.815 * EARTH_MASS, 0.325, 0, 737), null);
  assert.ok(venus && !venus.plates && venus.melt > 0, `${venus?.melt} W`);
  assert.deepEqual([venus.magma, venus.rate, venus.metamorphosing, venus.piped], [0, 0, 0, 0]);
});

test("rock a blow leaves far hotter than melts it melts no more than whole, and its heat and crust stay numbers: gases.md", () => {
  const ground = 590;
  const past = [1, 1.5].map((since) => ({
    since: since * GIGAYEAR,
    heat: ground,
    sea: false,
    air: 0,
    water: 0,
    held: 0,
    ...even(ground, 0),
  }));
  const vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0.1, past };
  const struck = GIGAYEAR;
  for (const heat of [2500, 4000, 6935, 12000]) {
    const warmed = { rock: heat, iron: heat, loose: 0, ice: 0 };
    const molten = { from: struck, to: struck, warmed };
    for (const earths of [6e-4, 6e-3]) {
      const body = { ...made(earths * EARTH_MASS, 0.3, 0, ground, 2 * GIGAYEAR), vent, molten };
      const told = warmthOf(body, null);
      const label = `${earths} Earths at ${heat} K: ${told?.mantle} K, crust ${told?.crust} m`;
      assert.ok(Number.isFinite(told?.mantle) && (told?.mantle ?? 0) < heat, label);
      assert.ok(Number.isFinite(told?.crust) && (told?.crust ?? -1) >= 0, label);
      assert.ok(Number.isFinite(told?.flow), label);
    }
  }
});

test("a moon that tides melt many times over makes no more crust than a fifth of its rock", () => {
  const tide = { orbit: 5.6e7, around: 4.9e25, heat: 0, most: 0.2, stretch: 0.01 };
  for (const mass of [6e20, 3.2e21, 5e22]) {
    const moon = made(mass, 0.36, 0, 140);
    const pulls = [0, 2e-6, 0].map((rounding, at) => ({
      ...tide,
      airless: moon.heat,
      since: [0.37, 0.3746, 0.3776][at] * GIGAYEAR,
      rounding,
    }));
    const kneaded = { ...moon, lock: 1, laid: 0.01, stretch: 0.009, orbit: tide.orbit, pulls };
    const warmth = warmthOf(kneaded, { ...sun, mass: tide.around });
    assert.ok(warmth !== null && (warmth.inner?.dried ?? 0) > 10, `${mass} kg melts over`);
    const crust = moon.radius ** 3 - (moon.radius - warmth.crust) ** 3;
    const core = interiorOf(moon)?.layers.find(({ matter }) => matter === "iron");
    assert.ok(core, `${mass} kg has a core`);
    const share = crust / (moon.radius ** 3 - core.radius ** 3);
    assert.ok(between(share, 0.15, 0.2001), `${mass} kg: ${share} of its rock`);
  }
});

test("melt and gas under a still lid hang little on the length of steps", () => {
  const venus = made(0.815 * EARTH_MASS, 0.325, 0, 737);
  for (const [age, measures] of [
    [2, ["degassed", "magma"]],
    [4.567, ["degassed"]],
  ] as const) {
    const [coarse, fine] = [1, 4].map((detail) =>
      warmthOf({ ...venus, age: age * GIGAYEAR, detail }, null),
    );
    assert.ok(coarse && fine && !coarse.plates && coarse.degassed > 0);
    for (const measure of measures) {
      const [was, is] = [coarse[measure], fine[measure]];
      assert.ok(Math.abs(was / is - 1) < 0.05, `${age}, ${measure}: ${was}, ${is}`);
    }
  }
});

test("crust is heated as plates carry it down or a still lid buries it below where carbonate breaks down, and not above", () => {
  const wet: Physics = {
    ...made(EARTH_MASS, 0.325, 0, 288),
    air: 1e5,
    gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0],
    ice: 2.3e-4,
    rock: 1 - 0.325 - 2.3e-4,
  };
  const earth = warmthOf(wet, null);
  const venus = warmthOf(made(0.815 * EARTH_MASS, 0.325, 0, 737, 2 * GIGAYEAR), null);
  assert.ok(earth?.plates && venus && !venus.plates && venus.magma > 0);
  assert.equal(venus.metamorphosing, venus.magma);
  const heated = ({ flows }: NonNullable<typeof earth>) => flows.metamorphosed / flows.melted;
  assert.ok(between(heated(earth), 0.95, 1), `${heated(earth)}`);
  const cool = venus.flows.melted - venus.flows.metamorphosed;
  const breaking = (835.5 - 737) / ((1273 - 737) / 66 - 3.125);
  const over = cool / CRUST_DENSE / face(made(0.815 * EARTH_MASS, 0.325, 0, 737)) / 1e3;
  assert.ok(between(over, 0, breaking), `${over} km not heated, ${breaking} over the depth`);
  for (const body of [mars(), luna()]) {
    const warmth = warmthOf(body, null);
    assert.ok(warmth && warmth.flows.melted > 0, `${warmth?.flows.melted}`);
    assert.equal(warmth.flows.metamorphosed, 0);
  }
  const mercury = warmthOf(hermes(), null);
  assert.ok(mercury && heated(mercury) < heated(venus), `Mercury ${mercury?.flows.metamorphosed}`);
});

const COOLED = { nineTenths: 2.33, whole: 3.64 };

test("the cold of rock under a young lid reaches no deeper than a half space has cooled", () => {
  const spread = 4.2 / (3300 * 1265);
  for (const [name, body] of [
    ["Mars", mars],
    ["the Moon", luna],
    ["Mercury", hermes],
  ] as const) {
    for (const age of [1e-4, 1e-3, 1e-2]) {
      const deep = warmthOf(body(age * GIGAYEAR), null)?.lid ?? 0;
      const reached = deep / Math.sqrt(spread * age * GIGAYEAR);
      assert.ok(
        between(reached, COOLED.nineTenths, COOLED.whole),
        `${name} at ${age}: ${reached} lengths`,
      );
    }
  }
});

test("melt and the gas it carries wane as a mantle cools and its lid thickens", () => {
  const wet = (physics: Physics): Physics => ({
    ...physics,
    air: 1e5,
    gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0],
    ice: 2.3e-4,
    rock: 1 - physics.iron - 2.3e-4,
  });
  const earth = warmthOf(wet(made(EARTH_MASS, 0.325, 0, 288)), null);
  assert.ok(earth && earth.rate > 0);
  assert.ok(
    between(earth.magma * YEAR, 6e13, 1.2e14),
    `the Earth melts ${earth.magma * YEAR} kg a year`,
  );
  const at = (warmth: NonNullable<typeof earth>, age: number) =>
    warmth.past.find((era) => era.time >= age * GIGAYEAR) ?? warmth.past[warmth.past.length - 1];
  assert.ok(at(earth, 1).magma > 3 * earth.magma, "the young Earth melts more");
  const red = warmthOf(mars(), null);
  const mercury = warmthOf(hermes(), null);
  assert.ok(red && mercury);
  for (const [warmth, age] of [
    [red, 1],
    [mercury, 0.25],
  ] as const) {
    assert.ok(at(warmth, age).magma > 0 && at(warmth, age).rate > 0, "melts young");
    assert.ok(warmth.magma === 0 && warmth.rate === 0, `melts ${warmth.magma * YEAR} kg a year`);
  }
  for (const warmth of [earth, red, mercury]) {
    const late = warmth.past.filter((era) => era.time >= 2.5 * GIGAYEAR);
    assert.ok(late.every((era, index) => index === 0 || era.magma <= late[index - 1].magma));
  }
});

test("Mercury still melts at a billion years", {
  todo: "to 0.75, as its rock is of one heat and make-up all over: issue #691, evidence/heat.md",
}, () => {
  const melt = warmthOf(hermes(GIGAYEAR), null)?.magma ?? 0;
  assert.ok(melt > 0, `${melt} kg a second`);
});

test("Mars, Mercury and the Moon melt as late as their lavas are dated", {
  todo: "Mercury to 3.8, the Moon to 3.7 and Mars to 3.2 billion years ago, as the rock of each is of one heat and make-up all over: issue #691, evidence/heat.md",
}, () => {
  for (const [name, body, ago] of [
    ["Mercury", hermes, 3.5],
    ["the Moon", luna, 3],
    ["Mars", mars, 0.3],
  ] as const) {
    const melt = warmthOf(body(AGE - ago * GIGAYEAR), null)?.magma ?? 0;
    assert.ok(melt > 0, `${name} ${ago} billion years ago`);
  }
});

test("melt leaves a crust that takes the heat sources of the rock, and plates carry it back", () => {
  const wet: Physics = {
    ...made(EARTH_MASS, 0.325, 0, 288),
    air: 1e5,
    gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0],
    ice: 2.3e-4,
    rock: 1 - 0.325 - 2.3e-4,
  };
  const earth = warmthOf(wet, null);
  const red = warmthOf(mars(), null);
  const mercury = warmthOf(hermes(), null);
  const moon = warmthOf(luna(3.5 * GIGAYEAR), null);
  assert.ok(earth && red && mercury && moon);
  assert.ok(between(moon.crust, 0.2e3, 43e3), `the Moon ${moon.crust}`);
  assert.ok(between(mercury.crust, 17e3, 53e3), `Mercury crust ${mercury.crust}`);
  assert.ok(earth.crust < 12e3 && earth.enriched < 0.05, `the Earth ${earth.crust}`);
  assert.ok(moon.magma * YEAR < 1e9, `the Moon melts ${moon.magma * YEAR} kg a year`);
  const face = 4 * Math.PI * mars().radius ** 2;
  assert.ok(red.flow * face > red.enriched * red.decay, "the crust gives off its own heat");
});

test("the decay of Mars makes as much of what it gives off as where a lid holds heat", () => {
  for (const [radiants, richer] of [
    [MARS_LEAN_RADIANTS, 1],
    [MARS_RADIANTS, 0.66 / 0.624],
  ] as const) {
    const physics = { ...mars(), ...decayGiven(radiants) };
    const warmth = warmthOf(physics, null);
    assert.ok(warmth !== null);
    const share = warmth.decay / (warmth.flow * face(physics));
    assert.ok(between(share, 0.516 * richer, 0.618 * richer), `${share}`);
  }
});

test("Mercury with the sulfur and silicon of its own place has a crust as thick as measured", {
  todo: "73 km, as its place gives it half the silicon its core is thought to hold: #747, evidence/heat.md",
}, () => {
  const crust = warmthOf({ ...hermes(), ...HERMES_TAKES }, null)?.crust;
  assert.ok(crust !== undefined && between(crust, 17e3, 53e3), `${crust}`);
});

test("Mercury with the silicon its core is thought to hold has a crust as thick as measured", () => {
  for (const silicon of [0.135, 0.148]) {
    const crust = warmthOf({ ...hermes(), ...HERMES_TAKES, silicon }, null)?.crust;
    assert.ok(crust !== undefined && between(crust, 17e3, 53e3), `${silicon}: ${crust}`);
  }
});

test("a core takes silicon where its body formed near the star, and freezes lower for it only where the Earth's own is not counted", () => {
  assert.ok(between(HERMES_TAKES.silicon, 0.06, 0.07), `${HERMES_TAKES.silicon}`);
  assert.ok(between(siliconOf(balanceHeat(SUN_GLOW, 1.52 * ASTRONOMICAL_UNIT, 0)), 0, 0.012));
  const plain = { sulfur: 0, silicon: 0 };
  const mixed = { sulfur: 0, silicon: 0.0284 };
  const lowered = thawOf(plain, 15e9, 0) - thawOf(mixed, 15e9, 0);
  assert.ok(between(lowered, 40, 60), `${lowered} K`);
  assert.equal(thawOf(mixed, 330e9, 135.8e9), thawOf(plain, 330e9, 135.8e9));
});

test("the crust of Mars is as thick as measured", () => {
  const crust = warmthOf(mars(), null)?.crust;
  assert.ok(crust !== undefined && between(crust, 30e3, 72e3), `${crust}`);
});

test("Venus melts as much rock a year as the works on its volcanoes reckon", {
  todo: "no new melt since 3.9 billion years and 115 km³ of crust melted again, as one still lid lies over it all its life: issue #693, evidence/heat.md",
}, () => {
  const venus = warmthOf(made(0.815 * EARTH_MASS, 0.325, 0, 737), null);
  const melt = ((venus?.magma ?? 0) * YEAR) / CRUST_DENSE / 1e9;
  assert.ok(between(melt, 0.15, 4), `${melt} km³ a year`);
});

test("the crust of Mars holds the share of its heat sources measured", () => {
  const share = warmthOf(mars(), null)?.enriched;
  assert.ok(share !== undefined && between(share, 0.3, 0.7), `${share}`);
});

const even = (heat: number, open: number) => ({
  open,
  wet: open,
  flooded: open,
  ice: 0,
  cold: heat,
  warm: heat,
  low: heat,
  high: heat,
  edges: [],
  snow: [],
  bare: [],
  salt: open > 0 ? 0.035 : 0,
  stores: [],
  facing: false,
});

test("a crust that plates renew, with what melt makes and how fast plates renew it held, tends to their ratio whatever its steps", () => {
  const making = 8.9e13 / YEAR;
  const renewal = 1 / (160e6 * YEAR);
  const steady = making / renewal;
  for (const start of [0, 0.3 * steady, steady, 3 * steady]) {
    for (const span of [0.01, 0.3, 1, 2.5].map((part) => part / renewal)) {
      const whole = crustHeldOf(start, making, renewal, span);
      let halves = start;
      for (const part of [0.1, 0.25, 0.4, 0.25]) {
        halves = crustHeldOf(halves, making, renewal, part * span);
      }
      assert.ok(Math.abs(halves - whole) <= 1e-12 * steady, `${start / steady}, ${span * renewal}`);
      assert.ok(Math.abs(whole - steady) <= Math.abs(start - steady), `${start / steady}`);
    }
    const settled = crustHeldOf(start, making, renewal, 40 / renewal);
    assert.ok(Math.abs(settled / steady - 1) < 1e-12, `${settled / steady}`);
  }
  assert.equal(crustHeldOf(1e20, making, 0, 1e15), 1e20 + making * 1e15);
});

interface CrustBook {
  time: number;
  crust: number;
  melted: number;
  renewed: number;
}

const plated = new Map<number, CrustBook[]>();
const platedOf = (detail: number) => {
  const known = plated.get(detail);
  if (known !== undefined) {
    return known;
  }
  const wet: Physics = {
    ...made(EARTH_MASS, 0.325, 0, 288),
    air: 1e5,
    gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0],
    ice: 2.3e-4,
    rock: 1 - 0.325 - 2.3e-4,
    detail,
  };
  const sea: Surface = {
    since: 0,
    heat: 288,
    sea: true,
    air: 1e5,
    water: 1.4e21,
    held: 0,
    ...even(288, 0.7),
  };
  const books: CrustBook[] = [];
  const warmth = warmthOf(wet, null, (time, _degassed, _held, flows) => {
    books.push({ time, crust: flows.crust, melted: flows.melted, renewed: flows.metamorphosed });
    return sea;
  });
  assert.ok(warmth?.plates && warmth.turned === null);
  assert.equal(books[books.length - 1].time, AGE);
  assert.equal(books[books.length - 1].crust, warmth.flows.crust);
  plated.set(detail, books);
  return books;
};

test("the crust an Earth holds under plates at each time its walks at detail 1 and 8 share differs by no more than it moves over the coarse step, or over the whole step before one the end of the walk cuts short", () => {
  const coarse = platedOf(1);
  const finer = platedOf(8);
  let shared = 0;
  for (let at = 1; at < coarse.length; at++) {
    const [before, { time, crust }] = [coarse[at - 1], coarse[at]];
    const twin = finer.find((book) => Math.abs(book.time / time - 1) < 1e-12);
    if (twin === undefined) {
      continue;
    }
    shared += 1;
    const cut = at > 1 && time === AGE && time - before.time < before.time - coarse[at - 2].time;
    const moved = Math.abs(cut ? before.crust - coarse[at - 2].crust : crust - before.crust);
    const off = Math.abs(twin.crust - crust);
    assert.ok(off <= moved, `${time / GIGAYEAR} Gyr: ${off / crust} over ${moved / crust}`);
  }
  assert.ok(shared > 40, `${shared}`);
});

test("the crust an Earth holds under plates and what it makes are what it holds at the end of each step and what plates renew", () => {
  for (const detail of [1, 8]) {
    const books = platedOf(detail);
    for (let at = 1; at < books.length; at++) {
      const [was, is] = [books[at - 1], books[at]];
      const passed = was.crust + is.melted - was.melted;
      const off = Math.abs(passed - is.crust - (is.renewed - was.renewed));
      assert.ok(off <= 1e-12 * passed, `${detail}, ${is.time / GIGAYEAR} Gyr: ${off / passed}`);
    }
  }
});

test("the interior takes the ground and the sea of each time it has passed", () => {
  const wet: Physics = {
    ...made(EARTH_MASS, 0.325, 0, 288),
    air: 1e5,
    gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0],
    ice: 2.3e-4,
    rock: 1 - 0.325 - 2.3e-4,
  };
  const seaFrom = (since: number): Physics => ({
    ...wet,
    vent: {
      carbon: 0,
      held: 0,
      redox: 0,
      redoxNow: 0,
      ferric: 0.1,
      past: [
        {
          since: 1e5 * YEAR,
          heat: 250,
          sea: false,
          air: 1e5,
          water: 1.4e21,
          held: 0,
          ...even(250, 0),
        },
        { since, heat: 288, sea: true, air: 1e5, water: 1.4e21, held: 0, ...even(288, 0.7) },
      ],
    },
  });
  const always = warmthOf(wet, null);
  const late = warmthOf(seaFrom(2 * GIGAYEAR), null);
  const never = warmthOf(seaFrom(AGE), null);
  assert.ok(always && late && never);
  const parted = Math.abs(Math.log(late.degassed / always.degassed));
  assert.ok(parted > 0.05, `${late.degassed} and ${always.degassed}`);
  const young = (warmth: typeof late) =>
    warmth.past.find((era) => era.time >= GIGAYEAR)?.degassed ?? 0;
  assert.ok(between(young(late) / young(never), 0.99, 1.01), `${young(late)} of ${young(never)}`);
  const apart = Math.abs(Math.log(young(late) / young(always)));
  assert.ok(apart > Math.log(1.2), `${young(late)} and ${young(always)}`);
  assert.ok(late.plates && late.turned === 2 * GIGAYEAR);
  assert.ok(!never.plates && never.turned === null);
  assert.equal(always.turned, null);
  for (const era of late.past) {
    assert.equal(era.plates, era.time > 2 * GIGAYEAR, `${era.time / GIGAYEAR}`);
  }
  assert.ok(late.past.every((era, index) => era.degassed >= (late.past[index - 1]?.degassed ?? 0)));
  assert.equal(late.past[late.past.length - 1].time, AGE);
});

test("a still lid whose ground lies molten for two million years stays, and the rock below it cools as under cold ground, within a hundredth", () => {
  const [struck, spell] = [1.5, 2e-3];
  const rockAt = (age: number, molten: number) => {
    const past: Surface[] = [
      { since: 1e-4, heat: 215 },
      { since: struck, heat: molten },
      { since: struck + spell, heat: 215 },
    ]
      .filter(({ since }) => since < age)
      .map(({ since, heat }) => ({
        since: since * GIGAYEAR,
        heat,
        sea: false,
        air: 0,
        water: 0,
        held: 0,
        ...even(heat, 0),
      }));
    const vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0.1, past };
    return warmthOf({ ...mars(age * GIGAYEAR), vent }, null)?.mantle ?? 0;
  };
  const before = rockAt(struck, 215);
  for (const after of [1e-3, 0.1]) {
    const [cold, hot] = [215, 1800].map((heat) => rockAt(struck + spell + after, heat));
    const apart = (hot - cold) / (before - cold);
    assert.ok(cold < before && Math.abs(apart) < 0.01, `${after}: ${apart} of ${before - cold} K`);
  }
});

test("rock whose ground cools through the foot of a lid gives off at least half of what it gave a moment before, however little under that foot the ground comes", () => {
  const [warmed, cooled, hot] = [0.5, 1, 1760];
  const readAt = (age: number, cool: number) => {
    const past: Surface[] = [
      { since: 1e-4, heat: 250 },
      { since: warmed, heat: hot },
      { since: cooled, heat: cool },
    ]
      .filter(({ since }) => since < age)
      .map(({ since, heat }) => ({
        since: since * GIGAYEAR,
        heat,
        sea: false,
        air: 0,
        water: 0,
        held: 0,
        ...even(heat, 0),
      }));
    const vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0.1, past };
    const warmth = warmthOf({ ...mars(age * GIGAYEAR), vent }, null);
    assert.ok(warmth && warmth.mantle !== null);
    return { rock: warmth.mantle, flow: warmth.flow };
  };
  const { rock, flow } = readAt(cooled, hot);
  const foot = rock - (2.23 * 8.314 * rock ** 2) / 3e5;
  assert.ok(foot < hot && hot < rock, `${foot}, ${hot} and ${rock} K`);
  for (const under of [2, 16, 60]) {
    for (const years of [1, 1e3, 1e6]) {
      const after = readAt(cooled + years / 1e9, foot - under).flow;
      assert.ok(after > flow / 2, `${under} K under, ${years} years on: ${after} of ${flow} W/m²`);
    }
  }
});

test("cold rock whose ground turns hotter than itself never cools for it, and warms through its lid within twice the pace of plain conduction: rock-lid.md", () => {
  const [parted, turned, cold] = [0.2, 4.6, 160];
  const rockAt = (age: number, hot: number) => {
    const past: Surface[] = [
      { since: parted, heat: cold },
      { since: turned, heat: hot },
    ].map(({ since, heat }) => ({
      since: since * GIGAYEAR,
      heat,
      sea: false,
      air: 0,
      water: 0,
      held: 0,
      ...even(heat, 0),
    }));
    const vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0.1, past };
    const done = parted * GIGAYEAR;
    const warmed = { rock: 189, iron: 189, loose: 1, ice: 0 };
    const molten = { from: done, to: done, fresh: true as const, warmed };
    const moon = { ...made(1.5e21, 0.33, 0, hot, age * GIGAYEAR), vent, molten };
    return warmthOf(moon, null)?.mantle ?? Number.NaN;
  };
  const conducted = [
    [0.05, 0.003],
    [0.2, 0.127],
    [0.5, 0.422],
    [1, 0.719],
    [2, 0.934],
  ];
  for (const hot of [300, 608, 900]) {
    for (const [span, share] of conducted) {
      const [calm, warm] = [cold, hot].map((heat) => rockAt(turned + span, heat));
      const taken = (warm - calm) / (hot - cold);
      const label = `${hot} K for ${span} Gyr: ${calm} to ${warm} K`;
      assert.ok(warm >= calm - 0.01 && warm < hot + 100, label);
      assert.ok(taken > share / 2 - 0.01 && taken < 2 * share + 0.01, `${label}, ${taken}`);
    }
  }
});

test("cold rock under plates and a sea hotter than itself gives off no heat and warms by its own decay alone, and past the heat of its sea it stays the hotter: rock-lid.md", () => {
  const [mass, ice, begun, laid] = [4.7e22, 0.044, 290, 0.007];
  const madeBy = (age: number, iron: number) => {
    const store = ROCK_HEAT + (IRON_HEAT * iron) / (1 - iron - ice);
    const parts = 1000;
    const step = ((age - laid) * GIGAYEAR) / parts;
    const each = Array.from({ length: parts }, (_, at) =>
      decayOf(laid * GIGAYEAR + (at + 0.5) * step),
    );
    return each.reduce((sum, power) => sum + power * step, 0) / store;
  };
  const readAt = (age: number, hot: number, iron: number) => {
    const sea = { since: 0, heat: hot, sea: true, air: 1e5, water: ice * mass, held: 0 };
    const vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0.1 };
    const past: Surface[] = [{ ...sea, ...even(hot, 1) }];
    const done = laid * GIGAYEAR;
    const warmed = { rock: begun, iron: begun, loose: 1, ice: 0 };
    const molten = { from: done, to: done, warmed };
    const moon = { ...made(mass, iron, ice, hot, age * GIGAYEAR), vent: { ...vent, past }, molten };
    const warmth = warmthOf(moon, null);
    assert.ok(warmth?.plates && warmth.mantle !== null, `${hot} K at ${age} Gyr: plates`);
    const face = 4 * Math.PI * moon.radius ** 2;
    const decay = mass * (1 - iron - ice) * decayOf(moon.age);
    return { rock: warmth.mantle, given: (warmth.flow * face) / decay };
  };
  const colder: [hot: number, ages: number[]][] = [
    [340, [0.05, 0.1]],
    [365, [0.1, 0.15]],
    [420, [0.15, 0.25, 0.3]],
    [500, [0.3, 0.5]],
  ];
  for (const [hot, ages] of colder) {
    for (const age of ages) {
      const [{ rock, given }, own] = [readAt(age, hot, 0.32), madeBy(age, 0.32)];
      const label = `${hot} K at ${age} Gyr: ${rock} K of ${begun + own}, ${given} given off`;
      assert.ok(begun + own < hot, `${label}: rock colder than its sea`);
      assert.ok(Math.abs((rock - begun) / own - 1) < 0.02, label);
      assert.ok(given < 0.01, label);
    }
    for (const iron of [0, 0.32]) {
      for (const age of [0.6, 1, 2, 4.5]) {
        const [{ rock }, own] = [readAt(age, hot, iron), begun + madeBy(age, iron)];
        const label = `${hot} K at ${age} Gyr, ${iron} of iron: ${rock} K of ${own}`;
        assert.ok(rock > hot && rock < own + 1, label);
      }
    }
  }
});

const stateOf = (since: number, liquid: boolean, water = 1.4e21): Surface => ({
  since,
  heat: liquid ? 288 : 250,
  sea: liquid,
  air: 1e5,
  water,
  held: 0,
  ...even(liquid ? 288 : 250, liquid ? 0.7 : 0),
});

const EARTH_WARMTH = 288;

const heatBooks = (turns: [number, number][], heft = EARTH_MASS) => {
  const at = (age: number, turning = true, detail = 1) => {
    const body: Physics = {
      ...made(heft, 0.325, 2.3e-4, EARTH_WARMTH, age * GIGAYEAR),
      detail,
      air: 1e5,
      gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0],
    };
    const past: Surface[] = turns
      .filter(([since], step) => since < age && (turning || step === 0))
      .map(([since, open]) => ({
        since: since * GIGAYEAR,
        heat: EARTH_WARMTH,
        sea: open > 0,
        air: 1e5,
        water: 1.4e21,
        held: 0,
        ...even(EARTH_WARMTH, open),
      }));
    const vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0.1, past };
    const warmth = warmthOf({ ...body, vent }, null);
    const layers = interiorOf(body)?.layers ?? [];
    const heart = layers.find(({ matter }) => matter === "iron");
    assert.ok(warmth?.core && heart && warmth.mantle !== null);
    const given = warmth.flow * face(body);
    const gained = warmth.decay + warmth.core.flux * 4 * Math.PI * heart.radius ** 2;
    const { under = warmth.mantle, own } = warmth.beneath ?? { own: 0 };
    const led = warmth.flow - own;
    return {
      rock: warmth.mantle,
      under,
      led,
      flow: warmth.flow,
      given,
      gained,
      net: given - gained,
    };
  };
  const leftOver = (from: number, until: number, turning: boolean) => {
    const count = 30;
    const span = (until - from) / count;
    const nets = Array.from(
      { length: count + 1 },
      (_, step) => at(from + step * span, turning).net,
    );
    const [first, last] = [nets[0], nets[count]];
    return (nets.reduce((sum, net) => sum + net, 0) - (first + last) / 2) * span;
  };
  const fell = (from: number, until: number, turning: boolean) =>
    at(from, turning).rock - at(until, turning).rock;
  return { at, leftOver, fell };
};

test("an Earth whose plates stop for a billion years and start again keeps what it did not give off, but for the cold its plates lose as they thin", () => {
  const [stops, starts] = [2, 3];
  const { leftOver, fell } = heatBooks([
    [1e-4, 0.7],
    [stops, 0],
    [starts, 0.7],
  ]);
  const kelvin = leftOver(1.5, stops, false) / fell(1.5, stops, false);
  const under = leftOver(stops + 1e-6, stops + 0.05, true) + leftOver(stops + 0.05, starts, true);
  const lost = fell(stops, starts + 1e-6, true);
  assert.ok(Math.abs(under / kelvin) > 10, `${under / kelvin} K kept`);
  assert.ok(Math.abs(lost - under / kelvin) < 5, `${lost} K lost of ${under / kelvin}`);
});

const ROCK_FROZE = 1620;
const ROCK_LEADS = 4.2;
const ROCK_HOLDS = 1265;

test("an Earth gives off, over the first hundred million years after its rock froze, what that rock and the cold plate over it lost", () => {
  const { at, leftOver, fell } = heatBooks([[1e-4, 0.7]]);
  const kelvin = leftOver(1.5, 2, true) / fell(1.5, 2, true);
  const count = 40;
  for (const until of [0.05, 0.1]) {
    const parts = Array.from({ length: count }, (_, step) => {
      const share = (step + 0.5) / count;
      return at(until * share ** 2).net * ((2 * until * share) / count);
    });
    const net = parts.reduce((sum, part) => sum + part, 0);
    const { rock, flow } = at(until);
    const body = made(EARTH_MASS, 0.325, 2.3e-4, EARTH_WARMTH, until * GIGAYEAR);
    const layers = interiorOf(body)?.layers ?? [];
    const [stone, iron] = ["rock", "iron"].map((matter) =>
      layers.filter((layer) => layer.matter === matter),
    );
    const mass = stone.reduce((sum, layer) => sum + layer.mass, 0);
    const [outer, inner] = [stone, iron].map((some) =>
      Math.max(...some.map(({ radius }) => radius)),
    );
    const dense = mass / ((4 / 3) * Math.PI * (outer ** 3 - inner ** 3));
    const thick = (ROCK_LEADS * (rock - EARTH_WARMTH)) / flow;
    const foot = rock - (2.23 * 8.314 * rock ** 2) / 3e5;
    const cold = dense * ROCK_HOLDS * thick * (rock - (foot + EARTH_WARMTH) / 2) * face(body);
    const lost = ROCK_FROZE - rock + cold / (kelvin * GIGAYEAR);
    const told = `${until}: ${net / kelvin} K given off, ${lost} lost, ${cold / (kelvin * GIGAYEAR)} of them by the plate`;
    assert.ok(cold / (kelvin * GIGAYEAR) > 10, told);
    assert.ok(Math.abs(net / kelvin - lost) < 5, told);
  }
});

test("a small body whose plates thicken for billions of years gives off what its rock and its plates lost", () => {
  const heft = 0.04 * EARTH_MASS;
  const { at, leftOver } = heatBooks([[1e-4, 0.7]], heft);
  const body = made(heft, 0.325, 2.3e-4, EARTH_WARMTH);
  const layers = interiorOf(body)?.layers ?? [];
  const stone = layers.filter(({ matter }) => matter === "rock");
  const iron = layers.filter(({ matter }) => matter === "iron");
  const mass = stone.reduce((sum, layer) => sum + layer.mass, 0);
  const [outer, inner] = [stone, iron].map((some) => Math.max(...some.map(({ radius }) => radius)));
  const [deep, shallow] = [
    Math.max(...stone.map(({ pressure }) => pressure)),
    Math.min(...stone.map(({ pressure }) => pressure)),
  ];
  const dense = mass / ((4 / 3) * Math.PI * (outer ** 3 - inner ** 3));
  const heldAt = (age: number) => {
    const { rock, under, led } = at(age);
    const thick = (ROCK_LEADS * (under - EARTH_WARMTH)) / led;
    const foot = under - (2.23 * 8.314 * under ** 2) / 3e5;
    const cold = dense * ROCK_HOLDS * thick * (under - (foot + EARTH_WARMTH) / 2) * face(body);
    const warmer = (rockHeatAt(1, shallow) + rockHeatAt(1, deep)) / 2;
    return { whole: mass * ROCK_HOLDS * rock * warmer - cold, cold };
  };
  const [first, last] = [1.5, 4.5].map(heldAt);
  const given = leftOver(1.5, 4.5, true) * GIGAYEAR;
  const lost = first.whole - last.whole;
  const told = `${given} J given off, ${lost} lost, ${last.cold - first.cold} of them by the plates`;
  assert.ok(last.cold - first.cold > 0.1 * lost, told);
  assert.ok(Math.abs(given - lost) < 0.04 * lost, told);
});

test("the heat of an Earth whose rock has just frozen falls no faster than that of a half space, and does not leap where its plate is as thick as plates that turn, at detail 1 and 4", () => {
  const { at } = heatBooks([[1e-4, 0.7]]);
  for (const detail of [1, 4]) {
    const ages = Array.from({ length: 61 }, (_, step) => 1e-3 * 100 ** (step / 60));
    const flows = ages.map((age) => at(age, true, detail).flow);
    const cooling =
      (ROCK_LEADS * (ROCK_FROZE - EARTH_WARMTH)) / Math.sqrt(Math.PI * 1e-6 * GIGAYEAR);
    const { mass, radius } = made(EARTH_MASS, 0.325, 2.3e-4, EARTH_WARMTH);
    const pressed = (3300 * GRAVITY * mass) / radius ** 2;
    const warmer = (ROCK_FROZE * (rockHeatAt(1, 2.5e9) - 1) * pressed) / 2.5e9;
    for (const [step, age] of ages.slice(1).entries()) {
      const pace = flows[step + 1] / flows[step];
      const least = Math.sqrt(ages[step] / age);
      const told = `detail ${detail}, ${age} billion years: ${flows[step]} to ${flows[step + 1]} W/m²`;
      assert.ok(pace > 0.98 * least && pace < 1.02, told);
      const share = flows[step + 1] / (cooling / Math.sqrt(age) + ROCK_LEADS * warmer);
      assert.ok(age > 0.05 || between(share, 0.9, 1.15), `${told}, ${share} of a half space`);
    }
  }
});

test("heat told late that its plates turned goes back to the turn and ends as heat that knew of it, wherever in its steps the turns fall", () => {
  const wet: Physics = {
    ...made(EARTH_MASS, 0.325, 2.3e-4, 288),
    air: 1e5,
    gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0],
  };
  const marched = (turns: number[], told: number[]) => {
    const states = [0, ...turns].map((since, at) => stateOf(since, at % 2 === 0));
    const asked: number[] = [];
    let known = 0;
    let behind: number | null = null;
    const reckon = (time: number) => {
      asked.push(time);
      while (known < turns.length && told[known] === 0) {
        known += 1;
      }
      behind = known < turns.length && time >= told[known] ? turns[known] : null;
      known += behind === null ? 0 : 1;
      return states[turns.slice(0, known).filter((turn) => turn <= time).length];
    };
    const stops = (time: number) =>
      turns.slice(0, known).find((turn) => turn > time) ?? Number.POSITIVE_INFINITY;
    const warmth = warmthOf(wet, null, reckon, stops, () => behind);
    assert.ok(warmth !== null);
    return { warmth, asked };
  };
  const plain = marched([], []);
  for (const from of [0.05 * GIGAYEAR, 2 * GIGAYEAR]) {
    const first = plain.asked.findIndex((time) => time > from);
    const [start, end, later] = [first, first + 1, first + 6].map((at) => plain.asked[at]);
    const within = (part: number) => start + part * (end - start);
    const cases: [name: string, turns: number[], told: number[]][] = [
      ["within a step", [within(0.4)], [end]],
      ["twice within a step", [within(0.3), within(0.7)], [end, end]],
      ["at the very start of a step", [start], [end]],
      ["at the very end of a step", [end], [end]],
      ["at both ends of a step", [start, end], [end, end]],
      ["some steps before it is told", [within(0.4)], [later]],
    ];
    for (const [name, turns, told] of cases) {
      const label = `${name} at ${from / GIGAYEAR} billion years`;
      const knew = marched(
        turns,
        turns.map(() => 0),
      );
      assert.notEqual(knew.warmth.mantle, plain.warmth.mantle, label);
      assert.deepEqual(marched(turns, told).warmth, knew.warmth, label);
    }
  }
});

test("heat walked with the climate of a body that dried out and heat read along that past are one", () => {
  const dry = made(0.063 * EARTH_MASS, 0.32, 0, 170);
  const past = [stateOf(1e5 * YEAR, false, 0.0115 * dry.mass), stateOf(0.02 * GIGAYEAR, false, 0)];
  const reckon = (time: number) => past.findLast(({ since }) => since <= time) ?? past[0];
  const walked = warmthOf(dry, null, reckon, aheadOf(past.map(({ since }) => since)));
  const vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0.1, past };
  const read = warmthOf({ ...dry, vent }, null);
  assert.ok(walked?.mantle && read?.mantle);
  assert.ok(walked.degassed > 0.01, `${walked.degassed} of its gas`);
  const apart = `${walked.degassed} and ${read.degassed} of its gas`;
  assert.ok(Math.abs(read.degassed / walked.degassed - 1) < 1e-6, apart);
  assert.ok(Math.abs(read.mantle - walked.mantle) < 1e-3, `${walked.mantle} and ${read.mantle} K`);
});

test("the heat each step of the past of a given cold world was reckoned with is the heat reckoned along the past it keeps", () => {
  for (const detail of [1, 2]) {
    const physics = probeOf({
      suns: 1,
      earths: 0.2,
      light: 0.48,
      age: AGE,
      vigor: 0.7,
      water: (0.6 * EARTH_OCEAN) / (0.2 * EARTH_MASS),
      detail,
    });
    const { vent } = physics;
    assert.ok(vent);
    const old = vent.past
      .map((step, at) => ({ step, at }))
      .filter(({ step }) => step.since > GIGAYEAR);
    const plated = new Set(old.map(({ step }) => platesOf(step)));
    assert.equal(plated.size, 2, `detail ${detail}`);
    for (const { step, at } of old) {
      const lived = { ...vent, past: vent.past.slice(0, at + 1) };
      const flow = warmthOf({ ...physics, age: step.since, vent: lived }, null)?.flow ?? 0;
      const told = `detail ${detail} at ${step.since / GIGAYEAR} billion years: ${step.flow} and ${flow} W/m²`;
      assert.ok(Math.abs((step.flow ?? 0) / flow - 1) < 0.1, told);
    }
  }
});

function cooledEarth(kept = (rock: number) => rock) {
  const ocean = 1.4e21;
  const total = 1.81 * ocean;
  const ice = total / EARTH_MASS;
  const shares = { iron: 0.325, rock: 0.675 - ice, ice, gas: 0 };
  const wet: Physics = {
    ...made(EARTH_MASS, 0.325, ice, 288),
    air: 1e5,
    gases: [0, 0, 0, 0, 0.01, 0.79, 0.2, 0],
    radius: radiusOf(EARTH_MASS, shares),
  };
  const nodes = nodesTo(AGE, 1);
  const surfaces: Surface[] = [];
  const reckon = (time: number, _degassed: number, held: number, _flows: unknown, rise: number) => {
    const since = nodes.findLast((node) => node <= time * (1 + 1e-4)) ?? nodes[0];
    const last = surfaces[surfaces.length - 1];
    if (last?.since === since) {
      return last;
    }
    const rock = last === undefined ? 0.36 * ocean : held;
    const sea = coverOf(total - rock, EARTH_MASS, wet.radius, EARTH_BED, rise);
    surfaces.push({
      since,
      heat: 288,
      sea: true,
      air: 1e5,
      water: total - rock,
      held: kept(rock),
      ...even(288, sea),
    });
    return surfaces[surfaces.length - 1];
  };
  const warmth = warmthOf(wet, null, reckon, aheadOf(nodes));
  assert.ok(warmth?.plates);
  const now = total - warmth.held;
  const at = (ago: number) => {
    const time = AGE - ago * GIGAYEAR;
    const after = surfaces.findIndex(({ since }) => since > time);
    const [early, late] = [surfaces[after - 1], surfaces[after]];
    const part = (time - early.since) / (late.since - early.since);
    return {
      sea: early.water + (late.water - early.water) * part,
      land: 1 - early.flooded - (late.flooded - early.flooded) * part,
    };
  };
  return { ocean, wet, warmth, now, at };
}

test("a cooling mantle takes back water and lets the continents out of the sea", () => {
  const { ocean, wet, warmth, now, at } = cooledEarth();
  assert.ok(at(2.5).sea > at(0.5).sea && at(0.5).sea > now, `${at(2.5).sea / now} oceans 2.5 Ga`);
  assert.ok(between(warmth.held / ocean, 0.56, 1.3), `${warmth.held / ocean} in the rock`);
  assert.ok(at(3.5).land <= 0.16, `land ${at(3.5).land} 3.5 Ga`);
  assert.ok(at(3.0).land <= 0.22, `land ${at(3.0).land} 3.0 Ga`);
  assert.ok(between(at(2.5).land, 0.035, 0.3), `land ${at(2.5).land} 2.5 Ga`);
  assert.ok(between(at(2.0).land, 0.076, 0.323), `land ${at(2.0).land} 2.0 Ga`);
  assert.ok(between(1 - coverOf(now, EARTH_MASS, wet.radius, EARTH_BED), 0.25, 0.33), "land now");
  assert.ok(between(riseOf(1623 + 285, true), 1450, 1850), `${riseOf(1908, true)} m`);
  assert.equal(riseOf(1908, false), 0);
});

test("an Earth had 1.35 to 1.75 times the sea of now 2.5 billion years ago, as Korenaga and others find", {
  todo: "1.22 times, as its mantle was too cool to let its water go: issue #77, sea.md",
}, () => {
  const { now, at } = cooledEarth();
  assert.ok(between(at(2.5).sea / now, 1.35, 1.75), `${at(2.5).sea / now} oceans 2.5 Ga`);
});

test("an Earth has less than 0.07 of its ground dry 3.5 billion years ago", {
  todo: "0.082, as its mantle takes down less water while hot than one of 0.0017 a kelvin did: issue #77, sea.md",
}, () => {
  const { at } = cooledEarth();
  assert.ok(at(3.5).land < 0.07, `land ${at(3.5).land} 3.5 Ga`);
});

test("a rock under a surface that keeps five digits of its water holds as much as under one that keeps it whole", () => {
  const [whole, rounded] = [cooledEarth(), cooledEarth(trim)].map(({ warmth }) => warmth.held);
  assert.ok(Math.abs(rounded / whole - 1) < 1e-9, `${rounded} and ${whole} kg`);
});

test("an Earth keeps no more land than Flament and others find with the relief and ocean of today, 0.059 3.0 billion years ago and 0.085 at 2.0", {
  todo: "its sea rises 440 to 720 m from 2.0 to 3.0 billion years ago, where theirs rises 1450 to 1850 m in the Archean, as its mantle is too cool there: issue #77, sea.md",
}, () => {
  const { at } = cooledEarth();
  assert.ok(at(3.0).land <= 0.059, `land ${at(3.0).land} 3.0 Ga`);
  assert.ok(at(2.0).land <= 0.085, `land ${at(2.0).land} 2.0 Ga`);
});

test("a body that kept the gas of its rock keeps the surface of its past and ends at today's", () => {
  let kept = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { bodies } = sketched(seed, { star: null });
    for (const body of bodies) {
      const past = body.physics.vent?.past ?? [];
      if (past.length === 0) {
        continue;
      }
      kept += 1;
      const label = `${seed} ${body.name}`;
      const host = body.parent === null ? null : bodies[body.parent].physics;
      const last = past[past.length - 1];
      assert.ok(past.every((surface, index) => surface.since > (past[index - 1]?.since ?? 0)));
      assert.equal(last.since, body.physics.age, label);
      assert.equal(last.sea, openOf(body.physics) > 0, label);
      const warmth = warmthOf(body.physics, host);
      assert.ok(warmth !== null && warmth.past.length > 0, label);
      const lived = past.filter(({ since }) => since < body.physics.age);
      assert.equal(warmth.plates, platesOf(lived.at(-1) ?? last) && warmth.mantle !== null, label);
      assert.ok(warmth.turned === null || warmth.turned < body.physics.age, label);
    }
  }
  assert.ok(kept > 20, `kept ${kept}`);
});

test("the gas of a mantle is more reduced where it leaves at less pressure, as Gaillard and others find", () => {
  const odds = (pressure: number) => {
    const given = givenOf({ carbon: 0, redox: 3.5 }, 1, pressure);
    return given.reducing / (given.water / 0.018015);
  };
  const shallow = odds(1e5) / odds(1e7);
  assert.ok(between(shallow, 1.6, 2.1), `hydrogen at 1 bar over 100 bar ${shallow}`);
  assert.equal(odds(4e7), odds(Number.POSITIVE_INFINITY));
  assert.equal(odds(2e8), odds(4e7));
  assert.equal(odds(1e3), odds(1e5));
});

test("the gas of a mantle splits by its redox as the buffers give, and thick air keeps its water", () => {
  const carbonOnly = (redox: number) => givenOf({ carbon: 1, redox }, 0);
  const waterOnly = (redox: number) => givenOf({ carbon: 0, redox }, 1);
  const hydrogen = (redox: number) => {
    const given = waterOnly(redox);
    return given.reducing / (given.water / 0.018015);
  };
  const monoxide = (redox: number) => {
    const given = carbonOnly(redox);
    return given.reducing / (given.carbon / 0.04401);
  };
  assert.ok(between(hydrogen(3.5), 0.015, 0.03), `hydrogen at the Earth's ${hydrogen(3.5)}`);
  assert.ok(between(hydrogen(0), 0.7, 1.5), `hydrogen at the buffer ${hydrogen(0)}`);
  assert.ok(between(monoxide(1), 0.7, 1.5), `monoxide a decade above ${monoxide(1)}`);
  assert.ok(monoxide(-2) > 10 && monoxide(4) < 0.05);
  assert.equal(keptInMelt(2e6), 1);
  assert.equal(keptInMelt(1e3), 0);
  assert.ok(between(keptInMelt(1e5), 0.4, 0.6));
});

test("every body formed inside the frost line has a mantle whose gas can be reckoned", () => {
  const made = { gas: 0, water: 5e-4 };
  const rocky = { mass: EARTH_MASS, orbit: ASTRONOMICAL_UNIT, made, moons: [] };
  const layout = { star: { mass: SUN_MASS }, zones: [{ planets: [rocky] }] };
  const given = sketched(1, { star: null, age: AGE, layout }).bodies.at(-1)?.physics;
  const living = given === undefined ? null : warmthOf(given, null);
  assert.ok(living && living.rate > 0 && (living.given?.carbon ?? 0) > 0, "a given Earth");
  let reckoned = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { bodies } = sketched(seed, { star: null });
    for (const body of bodies) {
      const { vent } = body.physics;
      if (vent === undefined) {
        continue;
      }
      const label = `${seed} ${body.name}`;
      assert.ok(between(vent.redox, -2, 4), `${label} ${vent.redox}`);
      assert.ok(vent.carbon >= 0 && vent.held >= 0, label);
      const host = body.parent === null ? null : bodies[body.parent].physics;
      const warmth = warmthOf(body.physics, host);
      if (warmth === null || warmth.given === null) {
        continue;
      }
      reckoned += 1;
      const { carbon, water, reducing } = warmth.given;
      assert.ok(
        [carbon, water, reducing].every((value) => value >= 0),
        label,
      );
      assert.ok(
        warmth.past.every((era) => era.given !== null),
        label,
      );
    }
  }
  assert.ok(reckoned > 60, `${reckoned} mantles`);
});
