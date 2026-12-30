import assert from "node:assert/strict";
import { test } from "node:test";
import { treeOf } from "../src/courses.ts";
import type { GivenMoon } from "../src/drafts.ts";
import { frameOf } from "../src/frames.ts";
import { hardOf, ionizingOf, shiningGlare, windOf } from "../src/glare.ts";
import { warmthOf } from "../src/heat.ts";
import { radiusOf, turningOf } from "../src/interior.ts";
import { kindled } from "../src/kindling.ts";
import { coolingOf, givingOf, leastWidth, lotOf } from "../src/lots.ts";
import { glowingOf, moonsOf, oustedBy } from "../src/moons.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  densityOf,
  EARTH_MASS,
  escapeOf,
  GIGAYEAR,
  givenOff,
  glowFrom,
  glowOf,
  HOUR,
  hillOf,
  innerHeat,
  JUPITER_MASS,
  lifeOf,
  lightAt,
  RADIATION,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  seenGlow,
  starDawn,
  starHeat,
  YEAR,
  yearOf,
  youngRadius,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { type Beacon, recordOf, standing, starlightAt } from "../src/record.ts";
import { heatsOf } from "../src/resonance.ts";
import { formed, shaped } from "../src/shaped.ts";
import { MISSES } from "../src/solve.ts";
import { orbitThen, ridersOf, tracedSystem } from "../src/system.ts";
import { chainOf, type Link, pullOf, type Turner, tideOf, tornAt } from "../src/tides.ts";
import type { Physics, Sketch } from "../src/types.ts";
import { STEAM_GAS, waterVapor } from "../src/vapor.ts";
import { bornAt, type Course, MOON_FROM } from "../src/water.ts";
import type { Example } from "./examples.ts";
import { sketched } from "./systems.ts";
import { laidAs, MOONED_YEARS, type Mooned, moonedBy, planetOf, type World } from "./worlds.ts";

const MILLION = 1e6 * YEAR;
const AGE = 4.57 * GIGAYEAR;
const SATURN_MASS = 5.683e26;

const sun = kindled(SUN_MASS, AGE, createRandom(7));

const shine = (time: number) => {
  const life = lifeOf(SUN_MASS, Math.min(time, AGE));
  return {
    glow: life.glow,
    mass: SUN_MASS,
    heat: starHeat(life.glow, life.radius),
    hue: SUN_HEAT,
    hard: hardOf(SUN_MASS, time, life.glow),
    ionizing: ionizingOf(SUN_MASS, time, life.glow),
    wind: windOf(SUN_MASS, time, life.glow),
    ultraviolet: () => shiningGlare(SUN_MASS, time, life.glow),
  };
};

const recordFor = (distance: number, beacons: Beacon[] = []) =>
  recordOf(shine, [], { ...standing(distance, yearOf(distance, SUN_MASS)), beacons });

const courseOf = (done: number): Course => ({
  done: done * MILLION,
  airborne: true,
  cubed: true,
  dawn: starDawn(SUN_MASS),
});

const siteOf = (around: Physics, distance: number, orbit: number, done: number) => ({
  star: sun,
  distance,
  around,
  orbit,
  lent: 0,
  stretch: 0,
  tied: false,
  detail: 1,
  past: null,
  record: recordFor(distance),
  course: courseOf(done),
});

const giantOf = (mass: number, distance: number, vigor: number, hot = false): Physics => {
  for (let seed = 1; ; seed++) {
    const site = { ...siteOf(sun, distance, distance, 2), hot };
    const giant = formed(mass, site, createRandom(seed));
    if (giant.gas > 0.7) {
      return { ...giant, vigor };
    }
  }
};

const jupiter = giantOf(JUPITER_MASS, 5.2 * ASTRONOMICAL_UNIT, 0.6);
const saturn = giantOf(SATURN_MASS, 9.58 * ASTRONOMICAL_UNIT, 0.56);

const besideOf = (giant: Physics, orbit: number, done: number, born = 0) => {
  const glowing = glowingOf(giant, { done: done * MILLION });
  const distance = giant === jupiter ? 5.2 * ASTRONOMICAL_UNIT : 9.58 * ASTRONOMICAL_UNIT;
  const site = siteOf(giant, distance, orbit, done);
  return {
    ...site,
    lent: lightAt(glowOf(giant.radius, giant.heat), orbit),
    record: recordFor(distance, [
      { glow: (time) => glowing(Math.max(time, born)), far: () => orbit, slant: null },
    ]),
    course: born > 0 ? bornAt(site.course, born) : site.course,
  };
};

const moonOf = (
  giant: Physics,
  mass: number,
  orbit: number,
  done: number,
  seed: number,
  born = 0,
) => {
  const moon = formed(mass, besideOf(giant, orbit, done, born), createRandom(seed));
  const water = moon.ice * moon.mass;
  return { share: moon.ice, kept: water / (water + moon.lost) };
};

const DONE = [1, 2, 3, 4.5, 6];
const IO = [8.93e22, 4.217e8] as const;
const EUROPA = [4.8e22, 6.709e8] as const;
const GANYMEDE = [1.482e23, 1.0704e9] as const;
const CALLISTO = [1.076e23, 1.8827e9] as const;

test("a young Saturn glows as the published tracks of its mass and keeps its present light", async (t) => {
  const light = (age: number) =>
    Math.log10(glowOf(saturn.radius, innerHeat(SATURN_MASS, age, 0.56)) / SUN_GLOW);
  for (const [million, published] of [
    [1.08, -5.83],
    [3, -6.28],
    [10, -6.83],
    [100, -7.87],
    [1, -5.87],
    [3, -6.31],
    [30, -7.27],
  ]) {
    const found = light(million * MILLION);
    assert.ok(Math.abs(found - published) < 0.12, `${million} million years ${found}`);
  }
  await t.test(
    "at 100 million years, as Pollack and Consolmagno (1983) have it",
    {
      todo: "it is 0.121 of a power of ten fainter: with a still layer at the metals of the Sun it is 1.5 percent narrower than with one set on the heat of Saturn at one bar: issue #538, gas-cooling.md",
    },
    () => {
      const found = light(100 * MILLION);
      assert.ok(Math.abs(found + 7.82) < 0.12, `${found}`);
    },
  );
  const now = innerHeat(SATURN_MASS, 4.5 * GIGAYEAR, 0.56);
  assert.ok(Math.abs(now - 77.3) < 0.5, `Saturn now ${now}`);
});

type Make = Pick<Physics, "iron" | "rock" | "ice" | "gas" | "hot">;

const laidAt = (mass: number, make: Make, lit: number, done: number, time: number): Physics => {
  const body = { mass, vigor: 0.5, ...make };
  const inner = coolingOf(body, done, lit)(time, lit);
  const radius = Math.max(radiusOf(mass, make, inner, lit), leastWidth(body, time));
  const heat = (inner ** 4 + lit ** 4) ** 0.25;
  return { ...jupiter, ...body, radius, heat, glow: glowOf(radius, inner), age: time };
};

test("a ball of gas that begins hot, shrinking from its birth, is as bright as the published tracks that begin so", async (t) => {
  const gas = { iron: 0, rock: 0, ice: 0, gas: 1, hot: true };
  for (const [jupiters, million, published] of [
    [10.5, 1, -2.735],
    [31.4, 1, -2.174],
    [52.4, 1, -1.637],
    [73.3, 1, -1.478],
    [31.4, 10, -2.435],
    [52.4, 10, -2.233],
    [31.4, 1000, -5.071],
    [31.4, 5000, -6.008],
    [12.6, 100, -4.33],
    [15.7, 100, -4.28],
  ]) {
    await t.test(`${jupiters} Jupiters at ${million} million years`, () => {
      const dwarf = laidAt(jupiters * JUPITER_MASS, gas, 0, MILLION, million * MILLION);
      const glowing = glowingOf(dwarf, { done: MILLION });
      const found = Math.log10(glowing(million * MILLION) / SUN_GLOW);
      assert.ok(Math.abs(found - published) < 0.3, `${found}`);
    });
  }
  assert.ok(youngRadius(31.4 * JUPITER_MASS, 4.5 * GIGAYEAR) < 0.3 * 7.1492e7);
  const dwarf = giantOf(31.4 * JUPITER_MASS, 5.2 * ASTRONOMICAL_UNIT, 0.5, true);
  const glowing = glowingOf(dwarf, { done: MILLION });
  const young = Math.log10(glowing(MILLION) / SUN_GLOW);
  assert.ok(Math.abs(young + 2.174) < 0.3, `a parent of 31 Jupiters at a million years ${young}`);
  assert.ok(Math.abs(glowing(AGE) / glowOf(dwarf.radius, dwarf.heat) - 1) < 0.05);
});

test("a giant cools from when it is whole with the light published for a planet just formed", () => {
  const light = (giant: Physics, done: number, after: number) =>
    glowingOf(giant, { done: done * MILLION })((done + after) * MILLION) / SUN_GLOW;
  for (const done of DONE) {
    for (const [after, published] of [
      [0, 1.2e-5],
      [1, 6.2e-6],
      [10, 1.19e-6],
      [100, 1.2e-7],
    ]) {
      const found = light(jupiter, done, after);
      assert.ok(Math.abs(Math.log10(found / published)) < 0.1, `Jupiter +${after} ${found}`);
    }
    for (const [after, published] of [
      [0, 2.7e-6],
      [1, 1.04e-6],
      [100, 1.4e-8],
    ]) {
      const found = light(saturn, done, after);
      assert.ok(Math.abs(Math.log10(found / published)) < 0.1, `Saturn +${after} ${found}`);
    }
    assert.equal(light(jupiter, done, -0.5), light(jupiter, done, 0));
  }
});

const GROWING = { iron: 0.01, rock: 0.02, ice: 0.02, gas: 0.95 };
const GROWING_LIT = 100;

const growingWidth = (mass: number, done: number, time: number) =>
  laidAt(mass, GROWING, GROWING_LIT, done, time).radius;

test("a giant is as wide just before it is whole as on that day", () => {
  for (const million of DONE) {
    for (const jupiters of [0.3, 1, 3, 7, 9]) {
      const [before, whole] = [1 - 1e-9, 1].map((part) =>
        growingWidth(jupiters * JUPITER_MASS, million * MILLION, part * million * MILLION),
      );
      const label = `${jupiters} Jupiters whole at ${million} million years`;
      assert.ok(Math.abs(before / whole - 1) < 1e-6, `${label}: ${before} to ${whole}`);
    }
  }
});

test("a planet in gas shows the light its moons get from it, whatever the age it is read at", () => {
  const done = 3 * MILLION;
  for (const jupiters of [0.06, 0.15, 0.3, 1, 5, 12, 16, 30]) {
    const mass = jupiters * JUPITER_MASS;
    const old = laidAt(mass, GROWING, GROWING_LIT, done, AGE);
    for (const after of [0, 1, 10, 100, 1000]) {
      const time = done + after * MILLION;
      const young = laidAt(mass, GROWING, GROWING_LIT, done, time);
      for (const read of [young, old]) {
        const lent = glowingOf(read, { done })(time) - glowOf(read.radius, GROWING_LIT);
        const label = `${jupiters} Jupiters, ${after} million years after, read at ${read.age / MILLION}`;
        assert.ok(Math.abs(lent / young.glow - 1) < 0.01, `${label}: ${lent / young.glow}`);
      }
    }
  }
});

test("a light planet in gas gives its moons the light it shows once its star has dimmed or died", () => {
  const done = 3 * MILLION;
  for (const [earths, gas] of [
    [3.4, 0.03],
    [5.2, 0.05],
    [15, 0.15],
  ]) {
    const solid = 1 - gas;
    const make = { iron: 0.2 * solid, rock: 0.4 * solid, ice: 0.4 * solid, gas };
    const body = { mass: earths * EARTH_MASS, vigor: 0.5, ...make };
    const giving = givingOf(body, done, 170);
    for (const million of [300, 3000, 10_400]) {
      for (const [part, near] of [
        [0, 0.002],
        [0.001, 0.13],
        [0.1, 0.13],
        [0.3, 0.13],
        [1, 0.002],
      ]) {
        const lit = 170 * part ** 0.25;
        const age = million * MILLION;
        const inner = coolingOf(body, done, 170)(age, lit);
        const shown = glowOf(radiusOf(body.mass, make, inner, lit), inner);
        const share = giving(age, lit) / shown;
        const label = `${earths} Earths, ${million} million years, ${part} of its light: ${share}`;
        assert.ok(Math.abs(share - 1) < near, label);
      }
    }
  }
});

test("a dwarf that goes round a star lights its moons at any age as one told at that age shines", () => {
  const done = 3 * MILLION;
  const make = { ...GROWING, hot: true };
  for (const jupiters of [16, 34, 66]) {
    const mass = jupiters * JUPITER_MASS;
    const old = laidAt(mass, make, GROWING_LIT, done, AGE);
    const past = glowingOf(old, { done });
    for (let step = 0; step <= 160; step++) {
      const time = done + MILLION * 10 ** (step / 40);
      const lent = past(time) - glowOf(old.radius, GROWING_LIT);
      const share = lent / laidAt(mass, make, GROWING_LIT, done, time).glow;
      const label = `${jupiters} Jupiters at ${time / MILLION}: ${share}`;
      assert.ok(Math.abs(share - 1) < 1e-3, label);
    }
  }
});

test("a giant that took in a planet lights its moons at any age as one told at that age shines", () => {
  const [done, remade] = [3 * MILLION, 4000 * MILLION];
  const [part, whole] = [14.5 * EARTH_MASS, 14.7 * EARTH_MASS];
  const [early, late] = [0.7, 0.69].map((gas) => {
    const [iron, rock, ice] = [0.2, 0.42, 0.38].map((share) => share * (1 - gas));
    return { iron, rock, ice, gas };
  });
  const levels = [
    { time: done, mass: part / whole, gas: (part * early.gas) / (whole * late.gas) },
    { time: remade, mass: 1, gas: 1 },
  ];
  const last = laidAt(whole, late, GROWING_LIT, remade, AGE);
  const past = glowingOf(last, { done, levels });
  for (const million of [3, 30, 300, 3000, 3999, 4000, 4001, 4030, 4300, AGE / MILLION]) {
    const time = million * MILLION;
    const then =
      time < remade
        ? laidAt(part, early, GROWING_LIT, done, time)
        : laidAt(whole, late, GROWING_LIT, remade, time);
    const share = (past(time) - glowOf(last.radius, GROWING_LIT)) / then.glow;
    assert.ok(Math.abs(share - 1) < 1e-2, `at ${million} million years: ${share}`);
  }
});

test("the moons of a giant get its light under the star of their record, whatever light it was laid in", () => {
  const done = 3 * MILLION;
  const record = recordFor(0.1 * ASTRONOMICAL_UNIT);
  const light = starlightAt(record, AGE);
  for (const part of [0.5, 0.8, 1, 1.2, 2]) {
    const lit = 1000 * part ** 0.25;
    const giant = { ...laidAt(JUPITER_MASS, GROWING, lit, done, AGE), light: part * light };
    const wanted = glowOf(giant.radius, 1000) + giant.glow;
    const share = glowingOf(giant, { done }, record)(AGE) / wanted;
    assert.ok(Math.abs(share - 1) < 1e-3, `laid in ${part} of its light: ${share}`);
  }
});

test("a growing giant never tears the moon that stands four of its radii away once it is whole", () => {
  for (const million of DONE) {
    for (const jupiters of [1, 3, 5, 7.6, 9]) {
      const [mass, done] = [jupiters * JUPITER_MASS, million * MILLION];
      const orbit = 4 * growingWidth(mass, done, done);
      for (let time = done * Math.cbrt(MOON_FROM); time < 8 * MILLION; time += MILLION / 4) {
        const grown = mass * Math.min(1, (time / done) ** 3);
        const width = growingWidth(grown, done, time);
        const torn = tornAt(width, densityOf(grown, width), 2000);
        const label = `${jupiters} Jupiters whole at ${million}, read at ${time / MILLION}`;
        assert.ok(orbit > 1.45 * Math.max(torn, width), `${label}: ${orbit / width} radii away`);
      }
    }
  }
});

test("Io is dry whenever Jupiter is whole, and Ganymede and Callisto keep most of their water", async (t) => {
  for (const done of DONE) {
    assert.equal(moonOf(jupiter, ...IO, done, 1).share, 0, `Io whole at ${done}`);
    const ganymede = moonOf(jupiter, ...GANYMEDE, done, 14);
    const callisto = moonOf(jupiter, ...CALLISTO, done, 25);
    assert.ok(ganymede.kept > 0.9, `Ganymede whole at ${done}`);
    assert.ok(callisto.kept > 0.99, `Callisto whole at ${done}`);
    assert.ok(ganymede.share >= 0.45 && ganymede.share <= 0.48, `Ganymede ${ganymede.share}`);
    assert.ok(callisto.share >= 0.49 && callisto.share <= 0.55, `Callisto ${callisto.share}`);
  }
  await t.test(
    "Europa keeps 0.055 to 0.085 of its mass as water, as measured: evidence/water.md E3",
    {
      todo: "it holds 0.04 with a Jupiter whole at a million years and none from 4.5 million on, as the young planet is too warm for it: issue #88, water.md",
    },
    () => {
      for (const done of DONE) {
        const { share } = moonOf(jupiter, ...EUROPA, done, 1);
        assert.ok(share > 0.055 && share < 0.085, `Europa whole at ${done} holds ${share}`);
      }
    },
  );
});

test("moons born with Saturn keep their ice from Rhea out, and lose it from Tethys in", async (t) => {
  for (const done of DONE) {
    for (const [mass, orbit] of [
      [2.31e21, 5.27e8],
      [1.345e23, 1.2219e9],
    ]) {
      assert.ok(moonOf(saturn, mass, orbit, done, 1).kept > 0.98, `${mass} whole at ${done}`);
    }
    for (const [mass, orbit] of [
      [3.75e19, 1.855e8],
      [1.08e20, 2.38e8],
      [6.17e20, 2.947e8],
    ]) {
      const { share } = moonOf(saturn, mass, orbit, done, 1);
      assert.ok(share < 1e-3, `${mass} whole at ${done} holds ${share}`);
    }
  }
  const titan = moonOf(saturn, 1.345e23, 1.2219e9, 3, 30).share;
  assert.ok(titan >= 0.45 && titan <= 0.51, `Titan ${titan}`);
  await t.test(
    "Dione keeps 0.48 to 0.58 of its mass as ice, as measured: evidence/water.md E3",
    {
      todo: "it holds none whenever Saturn is whole, as the young planet is too warm for it: issue #88, water.md",
    },
    () => {
      for (const done of DONE) {
        const { share } = moonOf(saturn, 1.095e21, 3.774e8, done, 1);
        assert.ok(share >= 0.48 && share <= 0.58, `Dione whole at ${done} holds ${share}`);
      }
    },
  );
});

test("a moon of ice alone whose light blows it all away is left with no mass, no width and no share of anything, and no climate is sought for it", () => {
  const [mass, orbit] = IO;
  const distance = 5.2 * ASTRONOMICAL_UNIT;
  const glow = 1e4 * 4 * Math.PI * orbit ** 2;
  const record = recordFor(distance, [{ glow: () => glow, far: () => orbit, slant: null }]);
  const lit = { ...siteOf(jupiter, distance, orbit, 3), lent: lightAt(glow, orbit), record };
  const lot = { ...lotOf(1e-3 * mass, lit, createRandom(1), true), damp: 1 };
  const made = shaped(lot, lit);
  const { iron, rock, ice, gas, radius, air } = made;
  assert.deepEqual([made.mass, radius, iron, rock, ice, gas, air], [0, 0, 0, 0, 0, 0, 0]);
  assert.equal(made.lost, lot.mass);
  assert.deepEqual(made[MISSES], new Set());
});

test("a planet is asked what it lost before gas wrapped it as its star was that day, and as it is now when that day has not come: water-loss.md", () => {
  const distance = 0.3 * ASTRONOMICAL_UNIT;
  const askedAt = (age: number) => {
    const site = { ...siteOf(sun, distance, distance, 100), star: { ...sun, age } };
    const lot = { ...lotOf(4 * EARTH_MASS, site, createRandom(1), false), gas: 0.002, damp: 0.3 };
    const asked: number[] = [];
    frameOf(lot, site, 1, 0, (then) => {
      asked.push(then.star.age);
      return 0;
    });
    return asked;
  };
  const [grown] = askedAt(GIGAYEAR);
  assert.ok(grown > 30 * MILLION && grown < 100 * MILLION, `${grown / MILLION} million years`);
  assert.deepEqual(askedAt(5 * GIGAYEAR), [grown]);
  assert.deepEqual(askedAt(15 * MILLION), [15 * MILLION]);
});

test("a moon that lost its ice holds the gases that the mass it has left can hold: water.md", () => {
  let parted = 0;
  for (const earths of [0.015, 0.02, 0.025, 0.03]) {
    const site = besideOf(jupiter, IO[1], 1);
    const lot = { ...lotOf(earths * EARTH_MASS, site, createRandom(1), false), luck: 0 };
    const frame = frameOf(lot, site, 1, 0, () => 0);
    const { born, past, water, widthHeld, framing, holding, holdingAt } = frame;
    const lost = past?.lost ?? 0;
    const { bare, worst } = framing;
    const left = { mass: born - lost, radius: widthHeld(1, water - lost), bare, worst };
    const label = `${earths} Earths that lost ${lost / born}`;
    assert.deepEqual(holding, holdingAt(left), label);
    const whole = holdingAt({ mass: born, radius: framing.radius, bare, worst });
    parted += whole.some((held, index) => held !== holding[index]) ? 1 : 0;
  }
  assert.ok(parted > 0, `${parted} moons hold less than they held whole`);
});

const SATURN_MOONS = [
  [3.75e19, 1.855e8],
  [1.08e20, 2.38e8],
  [6.17e20, 2.947e8],
  [1.095e21, 3.774e8],
  [2.31e21, 5.27e8],
] as const;

const saturnChain = (done: number, seed: number): Link[] => {
  const outer = 1.4e8;
  const host = {
    mass: saturn.mass,
    radius: saturn.radius,
    day: 10.7 * HOUR,
    ice: saturn.ice,
    tide: tideOf(saturn, 0.5),
    turning: turningOf(saturn),
  };
  const dense = densityOf(saturn.mass, saturn.radius);
  const rim = {
    edge: 1.05 * outer,
    torn: () => tornAt(saturn.radius, dense, 1000),
    far: 0.36 * hillOf(9.58 * ASTRONOMICAL_UNIT, saturn.mass, SUN_MASS),
    turn: yearOf(outer, saturn.mass),
    wear: 2.92e8 * YEAR,
  };
  const first = { at: done * MILLION, mass: 2.5e22, wreck: "gas" as const };
  return chainOf(host, first, rim, outer, Number.POSITIVE_INFINITY, createRandom(seed));
};

test("the ring a young Saturn is left gathers icy moons near the masses and places of its own", () => {
  const within = (ratio: number, most: number) => Math.abs(Math.log(ratio)) < Math.log(most);
  let near = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const links = saturnChain(3, seed);
    const total = links.reduce((sum, link) => sum + link.mass, 0);
    assert.ok(within(total / 4.17e21, 1.5), `seed ${seed}: ${total}`);
    const found = SATURN_MOONS.every(([mass, orbit]) =>
      links.some((link) => within(link.orbit / orbit, 1.3) && within(link.mass / mass, 5)),
    );
    near += found ? 1 : 0;
  }
  assert.ok(near >= 32, `${near} chains of 40 match the moons of Saturn`);
  for (const done of DONE) {
    for (let seed = 1; seed <= 3; seed++) {
      for (const link of saturnChain(done, seed)) {
        const label = `whole at ${done}, ${link.mass} kg at ${link.orbit}`;
        const moon = moonOf(saturn, link.mass, link.orbit, done, seed, link.born);
        assert.ok(moon.share > 0.2 && moon.kept > 0.99, label);
        const after = link.born - done * MILLION;
        assert.ok(link.orbit > SATURN_MOONS[1][1] || after > 5 * MILLION, label);
      }
    }
  }
});

const strayOf = (earths: number, seed: number) => {
  const distance = 5 * ASTRONOMICAL_UNIT;
  const planet = formed(
    earths * EARTH_MASS,
    siteOf(sun, distance, distance, 2),
    createRandom(seed),
  );
  const dice = {
    random: createRandom(1000 + seed),
    turns: createRandom(2000 + seed),
    rare: createRandom(3000 + seed),
  };
  const record = recordFor(distance);
  return moonsOf(
    planet,
    sun,
    sun,
    distance,
    0,
    record,
    0,
    false,
    AGE,
    dice,
    courseOf(2),
    1,
    undefined,
  )
    .filter(({ stray }) => stray)
    .map(({ physics }) => ({ planet, physics, label: `${earths} Earths, seed ${seed}` }));
};

test("a small moon of ice is laid outside the radius at which its planet of rock and ice tears it: moon-tides.md", () => {
  const strays = [1, 0.3].flatMap((earths) =>
    Array.from({ length: 40 }, (_, at) => strayOf(earths, at + 1)).flat(),
  );
  assert.ok(strays.length >= 5, `${strays.length} small moons`);
  for (const { planet, physics, label } of strays) {
    const near = physics.orbit * (1 - physics.stretch);
    const dense = densityOf(planet.mass, planet.radius);
    const torn = tornAt(planet.radius, dense, densityOf(physics.mass, physics.radius));
    assert.ok(
      near > torn,
      `${label}: ${near / planet.radius} radii, torn within ${torn / planet.radius}`,
    );
  }
});

const RINGED: Physics = {
  ...saturn,
  disks: [
    {
      inner: 1.2 * saturn.radius,
      outer: 1.5 * saturn.radius,
      mass: 1e19,
      depth: 1,
      ice: 0.9,
      gas: 0,
      grain: 1,
      height: 10,
      flare: 0,
      fade: 0,
      since: 0,
      lasts: Number.POSITIVE_INFINITY,
      wreck: null,
    },
  ],
};

const rimmed = (seed: number) => {
  const distance = 9.58 * ASTRONOMICAL_UNIT;
  const [random, turns, rare] = [1e5, 2e5, 3e5].map((by) => createRandom(by + seed));
  const moons = moonsOf(
    RINGED,
    sun,
    sun,
    distance,
    0,
    recordFor(distance),
    0,
    false,
    AGE,
    { random, turns, rare },
    courseOf(2),
    1,
    undefined,
  );
  const [lead] = moons.filter(({ apart, shared }) => apart && shared === null);
  const pair = moons.filter((moon) => moon === lead || moon.shared?.lead === lead);
  const smalls = moons.filter(({ stray }) => stray);
  return { seed, lead, pair, smalls, ousted: oustedBy(lead, (one) => smalls.includes(one)) };
};

test("two moons chase each other at the rim of a ring only where no small moon is within five Hill radii: orbits.md", () => {
  const rows = Array.from({ length: 600 }, (_, at) => at + 300)
    .filter((seed) => createRandom(3e5 + seed).next() < 1 / 30)
    .map(rimmed);
  assert.ok(rows.some(({ ousted }) => ousted));
  const beside = rows.filter(({ ousted, smalls }) => !ousted && smalls.length > 0);
  assert.ok(beside.length > 1, `${beside.length} pairs beside a small moon`);
  for (const { seed, lead, pair, smalls } of beside) {
    const both = pair.reduce((sum, { physics }) => sum + physics.mass, 0);
    for (const { physics } of smalls) {
      const { mass, orbit, stretch } = physics;
      const near = orbit * (orbit > lead.physics.orbit ? 1 - stretch : 1 + stretch);
      const hill = hillOf((orbit + lead.physics.orbit) / 2, both + mass, RINGED.mass);
      const gap = Math.abs(near - lead.physics.orbit) / hill;
      assert.ok(gap > 4.99, `seed ${seed}: a small moon ${gap} Hill radii from the pair`);
    }
  }
});

const yieldsOf = (mass: number, distance: number, hours: number, draws = 40) => {
  const drawn = Array.from({ length: draws }, (_, at) => ({
    ...formed(mass, siteOf(sun, distance, distance, 2), createRandom(at + 1)),
    day: hours * HOUR,
  }));
  const mean = (draw: number) =>
    Math.exp(drawn.reduce((sum, giant) => sum + Math.log(tideOf(giant, draw)), 0) / drawn.length);
  return { least: mean(0), middle: mean(0.5), most: mean(1) };
};

const JUPITER_YIELDS = yieldsOf(JUPITER_MASS, 5.2 * ASTRONOMICAL_UNIT, 9.925);
const SATURN_YIELDS = yieldsOf(SATURN_MASS, 9.58 * ASTRONOMICAL_UNIT, 10.656);

test("no moon that is never a body pulls on the others: moon-tides.md", () => {
  const bodiesOnTheirWay = (system: Sketch, label: string) => {
    const riders = ridersOf(system);
    for (const { name, born } of riders) {
      const first = orbitThen(system, name, born * (1 + 1e-9));
      assert.ok(first !== null, `${label}, ${name} is on its way but never a body`);
    }
    return riders.length;
  };
  const moons = [4e8, 7e8, 1.2e9].map((orbit) => ({ mass: 5e22, orbit, stretch: 0 }));
  const giant = { orbit: 5.2 * ASTRONOMICAL_UNIT, mass: JUPITER_MASS, moons };
  const layout = { star: { mass: SUN_MASS }, zones: [{ planets: [giant] }] };
  const given = sketched(1, { star: null, age: 4.5 * GIGAYEAR, layout });
  assert.equal(bodiesOnTheirWay(given, "three given moons"), 3);
  for (const seed of [...Array.from({ length: 20 }, (_, at) => at + 1), 22]) {
    bodiesOnTheirWay(sketched(seed, { star: null }), `seed ${seed}`);
  }
});

test("a moon the growth of its planet drew in to where it is torn is not made: struck-spins.md", () => {
  const moonsAt = (reach: number) => {
    const moon = { share: 1e-4, reach, whole: false, icy: false };
    const planet = {
      orbit: 3 * ASTRONOMICAL_UNIT,
      mass: 0.2 * EARTH_MASS,
      done: 1e7 * YEAR,
      made: { gas: 0 },
      told: { moon },
    };
    const layout = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
    const system = sketched(1, { star: null, age: 2e7 * YEAR, layout });
    const { mass } = system.bodies[1].physics;
    return (
      ridersOf(system).length +
      system.bodies.filter((body) => body.parent === 1 && body.physics.mass > 5e-5 * mass).length
    );
  };
  assert.deepEqual([1.3, 6].map(moonsAt), [0, 2]);
});

test("a giant yields to the tides of its moons as inertial waves over its core, as the giants of the Sun do", () => {
  const { middle: jupiterYield } = JUPITER_YIELDS;
  assert.ok(jupiterYield > 1.102e-5 - 2 * 0.203e-5, `Jupiter ${jupiterYield}`);
  assert.ok(jupiterYield < 1.102e-5 + 2 * 0.203e-5, `Jupiter ${jupiterYield}`);
  const { middle: saturnYield } = SATURN_YIELDS;
  assert.ok(Math.abs(saturnYield - 1.59e-4) < 0.74e-4, `Saturn ${saturnYield}`);
  assert.ok(saturnYield > 5 * jupiterYield, `Saturn over Jupiter ${saturnYield / jupiterYield}`);
  const uranus = yieldsOf(8.681e25, 19.2 * ASTRONOMICAL_UNIT, 17.24);
  assert.ok(uranus.most > 0.3 / (678 + 231), `Uranus at most ${uranus.most}`);
  const neptune = yieldsOf(1.024e26, 30.07 * ASTRONOMICAL_UNIT, 16.11);
  assert.ok(neptune.least < 0.41 / 9000, `Neptune at least ${neptune.least}`);
  const close = 0.04 * ASTRONOMICAL_UNIT;
  const hot = formed(JUPITER_MASS, siteOf(sun, close, close, 2), createRandom(1));
  assert.ok(hot.radius > 1.1 * jupiter.radius, `hot Jupiter ${hot.radius}`);
  const held = { ...hot, day: yearOf(close, SUN_MASS) };
  for (const [draw, least, most] of [
    [0.5, 6, 8],
    [0, 5, 9],
    [1, 5, 9],
  ]) {
    const modified = Math.log10(1.5 / tideOf(held, draw));
    assert.ok(modified > least && modified < most, `held hot Jupiter Q' 10^${modified}`);
  }
});

test("with the yield of its make, Saturn moves Mimas to Dione as fast as measured and heats Enceladus", () => {
  const { middle, most } = SATURN_YIELDS;
  const host: Turner = {
    mass: SATURN_MASS,
    radius: 5.82e7,
    day: 10.7 * HOUR,
    ice: 0,
    tide: middle,
    turning: 0.22,
  };
  for (const [name, mass, orbit] of [
    ["Mimas", 3.75e19, 1.855e8],
    ["Enceladus", 1.08e20, 2.38e8],
    ["Tethys", 6.17e20, 2.947e8],
    ["Dione", 1.095e21, 3.774e8],
  ] as const) {
    const pace = (6.5 * orbit ** 6.5) / pullOf(host, mass) / GIGAYEAR;
    assert.ok(pace > 5 && pace < 20, `${name} moves out on ${pace} billion years`);
    const rise = (orbit ** 6.5 - 1.4e8 ** 6.5) / pullOf(host, mass) / GIGAYEAR;
    assert.ok(rise < 4.57, `${name} comes from the edge of the rings in ${rise}`);
  }
  const pair = [
    { mass: 1.08e20, orbit: 2.38e8, sign: 1 },
    { mass: 1.095e21, orbit: 3.774e8, sign: 1 },
  ];
  const [heat] = heatsOf(pair, [[0, 1]], { ...host, tide: middle });
  assert.ok(heat > 3e9 && heat < 15.8e9, `Enceladus and Dione ${heat}`);
  const [high] = heatsOf(pair, [[0, 1]], { ...host, tide: most });
  assert.ok(high > 15.8e9 + 3.1e9);
});

test("a Uranus as yielding as measured moves Miranda and Ariel as fast as published", () => {
  const uranus = { mass: 8.681e25, radius: 2.5559e7, ice: 0, tide: 0.3 / 1000 };
  for (const [mass, orbit, published] of [
    [6.4e19, 1.299e8, 5],
    [1.251e21, 1.909e8, 11],
  ]) {
    const speed = (pullOf(uranus, mass) / (6.5 * orbit ** 5.5)) * 100 * YEAR;
    assert.ok(Math.abs(speed / published - 1) < 0.25, `${mass} kg moves ${speed} cm a year`);
  }
});

const keptOf = (value: number) => 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(value))) - 4);

const litOf = ({ body, system, label }: Pick<Example, "body" | "system" | "label">) => {
  const host = system.bodies.find(({ id }) => id === body.parent);
  assert.ok(host !== undefined, label);
  const { physics } = body;
  const share = (host.physics.radius / physics.orbit) ** 2;
  const gets = physics.light - host.physics.light;
  const slack = keptOf(physics.light) + keptOf(host.physics.light);
  return { host: host.physics, star: system.bodies[host.parent ?? 0].physics, share, gets, slack };
};

const lampedAt = (lamp: Mooned, under = "without air"): World =>
  moonedBy(
    `a moon of ${lamp.earths} Earths ${under} at ${lamp.units} AU from ${lamp.suns} Suns, ${lamp.years ?? MOONED_YEARS} billion years old`,
    lamp,
  );

const loneMoonOf = (world: World) => {
  const { label } = world;
  const system = laidAs(world);
  const [body, ...others] = system.bodies.filter(({ parent }) => parent === planetOf(system).id);
  assert.ok(body !== undefined && others.length === 0, label);
  return { label, body, system };
};

const STEAM_LAMPS: Mooned[] = [
  { suns: 1.33, units: 0.58, earths: 0.16, water: 0.012, years: 0.166, moon: [6.2e-3, 3.4e-4] },
  { suns: 1.33, units: 0.74, earths: 0.109, water: 0.0085, years: 0.166, moon: [2.9e-6, 2.3e-4] },
  { suns: 1.33, units: 1.47, earths: 0.215, water: 0.023, years: 0.166, moon: [1.35e-4, 5e-4] },
  { suns: 1.76, units: 0.66, earths: 1.85, water: 0.017, years: 0.91, moon: [4.6e-8, 2.7e-4] },
  { suns: 1.76, units: 1.73, earths: 3.16, water: 0.036, years: 0.91, moon: [6e-3, 1.7e-3] },
  { suns: 1, units: 0.5, earths: 1, water: 0.03, years: 0.5, moon: [1e-3, 5e-4, 0.3] },
  { suns: 1, units: 0.6, earths: 3, water: 0.3, icy: true, years: 2, moon: [2e-3, 8e-4, 0.3] },
  { suns: 0.7, units: 0.4, earths: 2, water: 0.05, years: 1, moon: [2e-3, 6e-4, 0.1] },
];

const BIG_STEAM_LAMPS: Mooned[] = [
  { suns: 2.5, units: 4.88, earths: 0.69, water: 0.03, years: 0.243, moon: [1.15e-2, 1.34e-3] },
  {
    suns: 2.5,
    units: 3.5,
    earths: 0.69,
    water: 0.03,
    years: 0.243,
    moon: [1.15e-2, 1.34e-3, 0.01],
  },
  { suns: 2.5, units: 3, earths: 2, water: 0.03, years: 0.3, moon: [2e-2, 2e-3, 0.3] },
];

const HEAVY_STEAM_LAMPS: Mooned[] = [3, 3.75, 4.5].map((units) => ({
  suns: 2.5,
  units,
  earths: 5,
  water: 0.03,
  years: 0.3,
  moon: [0.3, 3e-3, 0.005],
}));

const HIDDEN = 100;

const steamLampOf = (lamp: Mooned) => {
  const example = loneMoonOf(lampedAt(lamp, "under steam"));
  const { heat, limb, radiant } = litOf(example).host;
  assert.ok(limb?.boiled === true && radiant !== undefined, `${example.label}: no steam over it`);
  const hidden = givenOff(heat) / givenOff(radiant);
  assert.ok(hidden > HIDDEN, `${example.label}: its ground gives ${hidden} of what its top sends`);
  return example;
};

test("a moon of a planet under steam gets no more than what leaves the top of its planet's air", () => {
  for (const example of [...STEAM_LAMPS, ...BIG_STEAM_LAMPS].map(steamLampOf)) {
    const { label } = example;
    const { host, share, gets, slack } = litOf(example);
    assert.ok(host.radiant !== undefined, `${label}: its planet sends out nothing`);
    const sent = givenOff(host.radiant) * share;
    assert.ok(gets <= sent + slack, `${label} gets ${gets} W/m² where its planet sends ${sent}`);
  }
});

test("a planet under steam is a lamp to its moons by what leaves the top of its air: light.md", () => {
  for (const example of [...STEAM_LAMPS, ...BIG_STEAM_LAMPS].map(steamLampOf)) {
    const { body, system, label } = example;
    const { radiant, radius } = litOf(example).host;
    assert.ok(radiant !== undefined, `${label}: its planet sends out nothing`);
    const candle = treeOf(system).candles[body.parent ?? -1];
    const sent = seenGlow(radiant) * radius ** 2;
    assert.ok(
      Math.abs(candle - sent) <= 1e-12 * sent,
      `${label}: its planet is a lamp of ${candle} where its top sends ${sent}`,
    );
  }
});

const bareOf = ({ light }: Physics) => (light / (4 * RADIATION)) ** 0.25;

const boundOf = (physics: Physics) =>
  (escapeOf(physics.mass + physics.lost, physics.radius) ** 2 * 18.015 * DALTON) /
  (2 * BOLTZMANN * bareOf(physics));

const HOLDS = 40;

const madeWithMass = (physics: Physics, label: string) => {
  const { mass, lost, radius, ice, age, vent } = physics;
  const made = mass + lost;
  const bare = bareOf(physics);
  const bound = boundOf(physics);
  const sent = waterVapor(bare) / Math.sqrt(2 * Math.PI * STEAM_GAS * bare);
  const given = (4 * Math.PI * radius ** 2 * sent * age) / made;
  if (bound < 10 && given > 1) {
    const outside = (ice * mass - (vent?.held ?? 0)) / made;
    assert.equal(outside, 0, `${label} keeps ${outside} of water outside its rock at ${bare} K`);
  }
  if (bound > HOLDS || given < 1e-3) {
    assert.ok(Math.abs(mass / made - 1) < 1e-3, `${label} ${mass} of ${made}`);
  }
};

test("a moon of a planet under steam is made with its mass, less the water it cannot hold: water.md", async (t) => {
  for (const { body, label } of STEAM_LAMPS.map(steamLampOf)) {
    await t.test(label, () => madeWithMass(body.physics, label));
  }
});

test("a moon of a planet under steam round a star of 2 to 5 Suns is made with its mass, less the water it cannot hold: water.md", async (t) => {
  for (const { body, label } of BIG_STEAM_LAMPS.map(steamLampOf)) {
    await t.test(label, () => madeWithMass(body.physics, label));
  }
});

test("a moon of a planet under steam heavy enough to hold its steam is made with its mass, less the water of its first growth: water.md", async (t) => {
  for (const { body, label } of HEAVY_STEAM_LAMPS.map(steamLampOf)) {
    await t.test(label, () => {
      const { physics } = body;
      const bound = boundOf(physics);
      assert.ok(bound > HOLDS && physics.ice > 0, `${label}: held by ${bound}, ${physics.ice}`);
      madeWithMass(physics, label);
    });
  }
});

const LAMP_OWN = 1e-4;

const LAMPS_STILL: Mooned[] = [
  { suns: 1, units: 0.4, earths: 0.02, moon: [2e-6, 6e-5] },
  { suns: 1, units: 0.7, earths: 0.05, moon: [5e-6, 6e-5] },
];

const LAMPS_WARM: Mooned[] = [
  { suns: 0.19, units: 0.23, earths: 0.16, water: 0.017, moon: [1.4e-4, 4.9e-4] },
  { suns: 0.19, units: 0.23, earths: 0.1, water: 0.017, moon: [1.4e-4, 4.9e-4] },
  { suns: 0.19, units: 0.3, earths: 0.1, water: 0.017, moon: [2.7e-5, 2.3e-4] },
  { suns: 0.19, units: 0.39, earths: 0.095, water: 0.017, moon: [2.7e-5, 2.3e-4] },
];

const LAMPS_WITHIN: Mooned[] = [
  { suns: 0.19, units: 15, earths: 0.017, water: 0.13, stretch: 0.37, moon: [1.2e-4, 4.5e-4] },
  { suns: 0.19, units: 25, earths: 0.017, water: 0.13, moon: [1.2e-4, 4.5e-4] },
  { suns: 0.19, units: 15, earths: 0.03, water: 0.13, moon: [1.2e-4, 4.5e-4] },
  { suns: 0.19, units: 15, earths: 0.05, water: 0.3, moon: [1.2e-4, 4.5e-4] },
  { suns: 1, units: 200, earths: 1, moon: [1e-4, 3e-4] },
  { suns: 1, units: 200, earths: 1, years: 1, moon: [1e-4, 3e-4] },
];

const lampOf = (lamp: Mooned) => {
  const example = loneMoonOf(lampedAt(lamp));
  const { label } = example;
  const { host, star, ...rest } = litOf(example);
  assert.equal(host.air, 0, label);
  const flow = warmthOf(host, star)?.flow ?? 0;
  return { label, host, ...rest, own: flow / givenOff(host.heat) };
};

const isLit = ({ label, host, share, gets, slack }: ReturnType<typeof lampOf>) => {
  const ground = givenOff(host.heat) * share;
  assert.ok(Math.abs(gets - ground) <= slack + 1e-4 * ground, `${label} ${gets} for ${ground}`);
};

test("a moon of a planet without air is lit by its planet's ground", async (t) => {
  const still = LAMPS_STILL.map(lampOf);
  const warm = LAMPS_WARM.map(lampOf);
  const far = lampOf({ suns: 1, units: 60, earths: 1, moon: [1e-4, 3e-4] });
  for (const { label, host } of [...still, ...warm, far]) {
    assert.equal(host.radiant, undefined, label);
    assert.equal(glowFrom(host), glowOf(host.radius, host.heat), label);
  }
  for (const moon of still) {
    assert.ok(moon.own < LAMP_OWN, `${moon.label}: its planet gives off ${moon.own} of its own`);
    await t.test(moon.label, () => isLit(moon));
  }
  for (const moon of warm) {
    assert.ok(moon.own >= LAMP_OWN, `${moon.label}: its planet gives off no heat of its own`);
    await t.test(moon.label, () => isLit(moon));
  }
  await t.test(
    far.label,
    {
      todo: "the moon of an Earth without air 60 AU out, at 34 K, gets 0.75 of what its ground gives, as its light lacks half the heat out of its rock: issue #391, moons.md",
    },
    () => isLit(far),
  );
});

const LAMP_WITHIN =
  "moons of planets without air whose interior holds their heat get 0.61 to 0.73 of what their ground gives, and 1.10 of it when young: issue #391, moons.md";

test("a moon of a planet without air whose interior holds its heat is lit by its planet's ground", async (t) => {
  for (const moon of LAMPS_WITHIN.map(lampOf)) {
    const { label, host } = moon;
    assert.ok(
      givenOff(host.heat) > 2 * (host.light / 4),
      `${label}: its light holds ${host.heat} K`,
    );
    await t.test(label, { todo: LAMP_WITHIN }, () => isLit(moon));
  }
});

const STRUCK_LAST = 2.68e6 * YEAR;
const GROWN_WHOLE = 10.9e6 * YEAR;
const BARE_ROCK = { damp: 0, beyond: false };
const BROKEN_OFF: GivenMoon = { mass: 1.73e17, orbit: 1.2871e7, stretch: 0, told: BARE_ROCK };

const besideDebris = (caught: GivenMoon[], age: number) =>
  tracedSystem(1, {
    star: null,
    age,
    layout: {
      star: { mass: 0.7 * SUN_MASS },
      zones: [
        {
          planets: [
            {
              orbit: 4.35 * ASTRONOMICAL_UNIT,
              mass: 0.737 * EARTH_MASS,
              stretch: 0,
              made: { gas: 0, water: 0.1 },
              told: { free: 3.3 * HOUR },
              done: STRUCK_LAST,
              levels: [
                { time: STRUCK_LAST, mass: 0.9, gas: 1 },
                { time: GROWN_WHOLE, mass: 1, gas: 1 },
              ],
              moons: [BROKEN_OFF, ...caught],
            },
          ],
        },
      ],
    },
  });

test("a caught moon is not made within five Hill radii of where tides have brought a moon born before it: moons.md", async (t) => {
  const moonsIn = (system: Sketch) =>
    system.bodies.filter(({ parent }) => parent !== null && parent > 0);
  const roomIn = (one: number, two: number, masses: number) =>
    Math.abs(two - one) / hillOf((one + two) / 2, masses, 0.737 * EARTH_MASS);
  const shownIn = ({ bodies }: Sketch) =>
    bodies.map(({ physics: { mass, orbit }, ...body }) => ({ ...body, mass, orbit }));
  const alone = besideDebris([], GIGAYEAR);
  const [debris] = moonsIn(alone);
  const there = orbitThen(alone, debris.name, GROWN_WHOLE) ?? 0;
  assert.ok(there > 1.3 * BROKEN_OFF.orbit, `${there}`);
  const made: boolean[] = [];
  for (const orbit of [1.7e7, 1.744e7, 1.78e7, 1.82e7, 1.9e7, 2.1e7]) {
    const caught = { mass: 2.46e18, orbit, stretch: 0, tip: 0.9, told: BARE_ROCK };
    const masses = caught.mass + BROKEN_OFF.mass;
    assert.ok(roomIn(BROKEN_OFF.orbit, orbit, masses) > 5);
    const room = roomIn(there, orbit, masses);
    await t.test(`${room.toFixed(1)} Hill radii from it, at ${orbit / 1e3} km`, () => {
      for (const age of [0.02, 0.4, 2]) {
        const system = besideDebris([caught], age * GIGAYEAR);
        const moons = moonsIn(system);
        assert.equal(moons.length, room > 5 ? 2 : 1, `at ${age}`);
        const [near, far] = moons.map(({ physics }) => physics.orbit).sort((a, b) => a - b);
        assert.ok(far === undefined || roomIn(near, far, masses) > 4.99, `at ${age}`);
        if (moons.length === 1) {
          assert.deepEqual(shownIn(system), shownIn(besideDebris([], age * GIGAYEAR)));
        }
      }
    });
    made.push(room > 5);
  }
  assert.deepEqual(new Set(made), new Set([true, false]));
});
