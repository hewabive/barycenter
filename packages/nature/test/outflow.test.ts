import assert from "node:assert/strict";
import { type TestContext, test } from "node:test";
import { hardOf, ionizingOf, windOf } from "../src/glare.ts";
import { wrapped } from "../src/interior.ts";
import {
  type Drained,
  drainedOf,
  flowOf,
  type Mixed,
  outflowOf,
  thinnedAt,
  UNMIXED,
} from "../src/outflow.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  classOf,
  condensesAt,
  DALTON,
  EARTH_LIGHT,
  EARTH_MASS,
  EARTH_RADIUS,
  fledBetween,
  GIGAYEAR,
  gravityOf,
  lifeOf,
  liftable,
  MELTING,
  SUN_MASS,
  sentBetween,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import * as Real from "../src/real.ts";
import { recordOf, standing } from "../src/record.ts";
import type { Physics, Surface } from "../src/types.ts";
import { waterVapor } from "../src/vapor.ts";
import { type Escape, spareOf, WIDTH_POWER, walkOf } from "../src/water.ts";
import type { Example } from "./examples.ts";
import {
  BARE_AGAIN,
  COLD_EDGES,
  FROZEN_FROM_STEAM,
  LOST_SEAS,
  laidAs,
  planetOf,
  RAINED_BY_PAIR,
  RAINED_LATE,
  steamedLabel,
} from "./worlds.ts";

const MEGAYEAR = 1e6 * YEAR;
const OCEAN = 1.4e21;
const ALOFT = 400;
const AIR_NUMBER = 101325 / (BOLTZMANN * ALOFT);

const of = (earths: number, radii: number) => [earths * EARTH_MASS, radii * EARTH_RADIUS] as const;
const EARTH = of(1, 1);
const MARS = of(0.107, 0.53);
const HAL = of(0.355, 0.735);
const SUPER = of(2.4, 1.28);
const HEAVY = of(5, 1.5);

const under = (
  [mass, radius]: readonly [number, number],
  light: number,
  water: number,
  mixed: Mixed = UNMIXED,
) => outflowOf(mass, radius, light * MEGAYEAR, MEGAYEAR, water, mixed);

const near = (found: number, wanted: number, share: number, label: string) =>
  assert.ok(Math.abs(found - wanted) <= share * Math.abs(wanted), `${label}: ${found} ${wanted}`);

test("pure steam loses its water and keeps its oxygen as Luger and Barnes find", () => {
  for (const [earths, radii] of [
    [1, 1],
    [0.107, 0.53],
    [5, 1.5],
  ]) {
    const body = of(earths, radii);
    const critical = (0.18 * earths ** 2 * radii ** -3 * 0.3) / 0.1;
    for (const light of [0.1, 0.5, 1, 3, 10, 100]) {
      const label = `${earths} Earths under ${light} W/m²`;
      const over = light / critical;
      const dragged = over < 1 ? 0 : (over - 1) / (over + 8);
      const { water, left } = under(body, light, OCEAN);
      const lifted = liftable(...body, light * MEGAYEAR);
      assert.ok(Math.abs((left * 9) / 8 - (1 - dragged)) < 0.01, `${label}: ${left}`);
      near(water / lifted, 9 / (1 + 8 * dragged), 0.03, label);
    }
  }
  near((under(EARTH, 10, OCEAN).left * 9) / 8, 0.34, 0.03, "an Earth under 10 W/m²");
});

test("steam drags nitrogen and carbon dioxide once its hydrogen flows fast enough", () => {
  const trace = { oxygen: 0, nitrogen: 1e-3 * OCEAN, carbon: 1e-3 * OCEAN };
  const starts: [body: typeof EARTH, oxygen: number, nitrogen: number, carbon: number][] = [
    [MARS, 0.04, 0.16, 0.26],
    [HAL, 0.17, 0.65, 1.07],
    [EARTH, 0.53, 2.04, 3.36],
    [SUPER, 1.46, 5.6, 9.25],
    [HEAVY, 3.95, 15.1, 24.9],
  ];
  for (const [body, oxygen, nitrogen, carbon] of starts) {
    const at = (light: number) => under(body, light, OCEAN, trace);
    const label = `${body[0] / EARTH_MASS} Earths`;
    const full = 8 / 9 - 1e-9;
    assert.ok(at(0.85 * oxygen).left > full && at(1.15 * oxygen).left < full, `${label} oxygen`);
    assert.equal(at(0.96 * nitrogen).carried.nitrogen, 0, `${label} nitrogen`);
    assert.ok(at(1.04 * nitrogen).carried.nitrogen > 0, `${label} nitrogen`);
    assert.equal(at(0.96 * carbon).carried.carbon, 0, `${label} carbon dioxide`);
    assert.ok(at(1.04 * carbon).carried.carbon > 0, `${label} carbon dioxide`);
  }
  const shares: [body: typeof EARTH, shares: [number, number, number]][] = [
    [MARS, [0.56, 0.94, 0.99]],
    [HAL, [0, 0.79, 0.98]],
    [EARTH, [0, 0.46, 0.93]],
    [SUPER, [0, 0.04, 0.81]],
    [HEAVY, [0, 0, 0.57]],
  ];
  for (const [body, wanted] of shares) {
    [1, 10, 100].forEach((light, at) => {
      const { water, carried } = under(body, light, OCEAN, trace);
      const share = carried.carbon / trace.carbon / (water / OCEAN);
      assert.ok(Math.abs(share - wanted[at]) < 0.01, `${light} W/m²: ${share} ${wanted[at]}`);
    });
  }
});

test("a minor gas is dragged as Odert and others give it, and the flow lifts what its energy can", () => {
  const through = (gain: number, power: number) => 100 * gain * ALOFT ** power;
  const spread = (gain: number) => 1e-4 * gain * AIR_NUMBER;
  const oxygenIn = through(4.8e17, 0.75);
  const minors: [gas: 1 | 2, weight: number, hydrogen: number, oxygen: number][] = [
    [
      1,
      28,
      spread(1.111 * (4 / 3) ** 1.801 * Math.exp(36.49 / 400)),
      spread(1.32e-5 * 400 ** 1.774),
    ],
    [2, 44, through(8.4e17, 0.6), through(7.86e16, 0.776)],
  ];
  const pull = gravityOf(...EARTH);
  for (const [gas, weight, hydrogen, oxygen] of minors) {
    for (const lifted of [5e-9, 2e-8, 1e-7]) {
      const parts = [0.5, 0, 0];
      parts[gas] = 1e-9;
      const { flux, shares } = flowOf(lifted, pull, parts);
      const need = (grams: number) => (pull * (grams - 1) * DALTON) / (BOLTZMANN * ALOFT * flux);
      const major = 1 - (need(16) * oxygenIn) / 1.5;
      near(shares[0], major, 1e-6, "oxygen, their equation 4");
      const ratio = hydrogen / oxygenIn;
      const cross = hydrogen / oxygen;
      const minor =
        (1 - need(weight) * hydrogen + ratio * 0.5 * (1 - major) + cross * 0.5 * major) /
        (1 + cross * 0.5);
      near(shares[gas], minor, 1e-6, `${weight}, their equation 5`);
    }
  }
  for (const parts of [
    [0.5, 0.01, 0.02],
    [0.5, 0.2, 0.2],
    [3, 0, 0.4],
    [0.5, 0, 0],
  ]) {
    for (const lifted of [1e-11, 1e-9, 1e-8, 1e-6]) {
      const { flux, shares } = flowOf(lifted, pull, parts);
      const mass = [16, 28, 44].reduce((sum, gas, at) => sum + gas * parts[at] * shares[at], 1);
      near(flux * DALTON * mass, lifted, 1e-9, `${parts}`);
      assert.ok(
        shares.every((share) => share >= 0 && share < 1),
        `${shares}`,
      );
    }
  }
});

test("carbon dioxide leaves no faster than the steam over it and holds the hydrogen where it is most of the air", () => {
  const trace = { oxygen: 0, nitrogen: 0, carbon: 0.01 * OCEAN };
  for (const light of [1, 10, 100, 1000]) {
    const { water, carried } = under(HAL, light, OCEAN, trace);
    const share = carried.carbon / trace.carbon;
    assert.ok(share <= water / OCEAN, `${share} of it and ${water / OCEAN} of the water`);
  }
  const thick = { oxygen: 0, nitrogen: 0, carbon: 100 * OCEAN };
  const { water, lifted, carried, left } = under(EARTH, 100, OCEAN, thick);
  const steam = OCEAN / 18;
  const hydrogen = (2 * steam) / (3 * steam + thick.carbon / 44);
  const flowing = hydrogen ** 4 / (hydrogen ** 4 + (2 / 3 - hydrogen) ** 4);
  const pure = under(EARTH, 100, OCEAN, { ...thick, carbon: 1e-3 * OCEAN });
  assert.ok(carried.carbon <= flowing * thick.carbon, `${carried.carbon}`);
  assert.ok(carried.carbon < 1e-3 * (pure.carried.carbon / 1e-3) * 100, `${carried.carbon}`);
  near(left, 8 / 9, 1e-3, "what diffuses leaves its oxygen");
  const parts = thick.carbon / 44 / (2 * steam);
  const limit =
    (gravityOf(...EARTH) * 43 * DALTON * 100 * 8.4e17 * ALOFT ** 0.6) /
    (BOLTZMANN * ALOFT * (1 + parts));
  const flux = water / 9 / DALTON / (4 * Math.PI * EARTH_RADIUS ** 2 * MEGAYEAR);
  near(flux, limit, 0.05, "the hydrogen diffuses, their equation 4 with nothing dragged");
  assert.ok(lifted < 0.01 * liftable(...EARTH, 100 * MEGAYEAR), `${lifted}`);
});

test("the flow hands its hydrogen to diffusion as steam runs out, and drags less the less steam there is", () => {
  const air = { oxygen: 30 * OCEAN, nitrogen: 2 * OCEAN, carbon: 50 * OCEAN };
  const most = liftable(...EARTH, 100 * MEGAYEAR);
  let before = Number.POSITIVE_INFINITY;
  for (let power = 2; power <= 9; power++) {
    const steam = 10 ** -power * (air.oxygen + air.nitrogen + air.carbon);
    const { carried, lifted } = under(EARTH, 100, steam, air);
    const dragged = carried.oxygen + carried.nitrogen + carried.carbon;
    assert.ok(dragged > 0 && dragged < 1e-3 * before, `${power}: ${dragged} after ${before}`);
    assert.ok(lifted <= 10 ** (1 - power) * most, `${power}: ${lifted}`);
    before = dragged;
  }
  const none = under(EARTH, 100, 0, air);
  assert.deepEqual([none.water, none.lifted, none.carried], [0, 0, UNMIXED]);
  const pure = under(EARTH, 100, OCEAN);
  const thin = under(EARTH, 100, OCEAN, { oxygen: 0, nitrogen: 1e-9 * OCEAN, carbon: 0 });
  near(thin.water, pure.water, 1e-9, "steam with a trace of air flows as pure steam");
});

test("the outflow of a span split in two loses what it loses in one", () => {
  const [mass, radius] = EARTH;
  for (const [light, steam, oxygen] of [
    [10, 2, 2],
    [30, 0.3, 0.5],
    [30, 2, 2],
    [1000, 0.3, 2],
  ]) {
    const air = { oxygen: oxygen * OCEAN, nitrogen: 0.02 * OCEAN, carbon: 0.5 * OCEAN };
    const span = 20 * MEGAYEAR;
    const water = steam * OCEAN;
    const whole = drainedOf(mass, radius, light * span, span, water, air, true);
    const first = drainedOf(mass, radius, (light * span) / 2, span / 2, water, air, true);
    const between = {
      oxygen: air.oxygen + first.left - first.carried.oxygen,
      nitrogen: air.nitrogen - first.carried.nitrogen,
      carbon: air.carbon - first.carried.carbon,
    };
    const rest = water - first.water;
    const second = drainedOf(mass, radius, (light * span) / 2, span / 2, rest, between, true);
    const label = `${light} W/m²`;
    assert.ok(whole.water < 0.98 * water && whole.carried.oxygen > 0, label);
    near(first.water + second.water, whole.water, 0.02, `${label} water`);
    const kept = (drained: Drained) => drained.left - drained.carried.oxygen;
    near(kept(first) + kept(second), kept(whole), 0.02, `${label} oxygen`);
  }
});

test("steam over a magma ocean, whose melt takes the oxygen it leaves, flows off at one pace however its span is cut", () => {
  const [mass, radius] = EARTH;
  const [span, water] = [20 * MEGAYEAR, 2 * OCEAN];
  const over = (parts: number, molten: boolean) => {
    let left = water;
    for (let part = 0; part < parts; part++) {
      const [light, time] = [(10 * span) / parts, span / parts];
      left -= drainedOf(mass, radius, light, time, left, UNMIXED, true, molten).water;
    }
    return water - left;
  };
  assert.ok(over(1, true) < 0.98 * water, `${over(1, true) / water}`);
  near(over(8, true), over(1, true), 1e-3, "over magma in eight parts");
  assert.ok(over(1, false) < over(1, true), "oxygen in the air slows the steam");
  const { thinned, water: lost } = drainedOf(mass, radius, 10 * span, span, water, UNMIXED, true);
  near(thinnedAt(thinned, 1), water - lost, 1e-12, "the steam left at the end");
  assert.equal(thinnedAt(thinned, 0), water);
  assert.ok(thinnedAt(thinned, 0.5) > water - lost && thinnedAt(thinned, 0.5) < water);
});

test("the hard light of a step is spent once, on the hydrogen first and on the heavy air after", () => {
  const born = 0.3 * SUN_MASS;
  const orbit = 0.1 * ASTRONOMICAL_UNIT;
  const shine = (time: number) => {
    const { glow, mass } = lifeOf(born, time);
    return {
      glow,
      mass,
      heat: 3400,
      hue: 3400,
      hard: hardOf(born, time, glow),
      ionizing: ionizingOf(born, time, glow),
      wind: windOf(born, time, glow),
      ultraviolet: () => ({ hard: 0, far: 0, c: 0, b: 0, a: 0, flares: [] }),
    };
  };
  const record = recordOf(shine, [], standing(orbit, yearOf(orbit, born)));
  const hard = (time: number) => shine(time).hard;
  let steamy = 0;
  let dried = 0;
  for (const [earths, radii, ice, carbon] of [
    [0.36, 0.735, 0.02, 0.01],
    [1, 1, 1e-3, 0.3],
    [1, 1, 1e-4, 2],
    [0.1, 0.52, 0.01, 0.1],
  ]) {
    const [mass, radius] = of(earths, radii);
    const body = {
      whole: mass,
      mass,
      radius,
      iceAt: () => ice,
      widthAt: (grown: number) => radius * Real.pow(grown, WIDTH_POWER),
      room: 0,
      age: 5 * GIGAYEAR,
    };
    const course = {
      done: 1e7 * YEAR,
      airborne: false,
      dawn: 0,
      steam: 2e6 * YEAR,
      clear: 5e6 * YEAR,
    };
    const walk = walkOf(body, course, record, 1, undefined, undefined, () => ({
      oxygen: 0,
      nitrogen: 0.01 * carbon * ice * mass,
      carbon: carbon * ice * mass,
    }));
    walk.to(body.age);
    let before = { water: 0, left: 0 };
    for (const { escape: step, time, grown, water, freed } of walk.nodes) {
      const label = `${earths} Earths at ${time / MEGAYEAR}`;
      const left = freed;
      if (grown === 1 && step.from > course.done) {
        const gone = before.water - water;
        const { oxygen, nitrogen, carbon: carried } = step.carried;
        const lifted = gone - (left - before.left) + oxygen + nitrogen + carried;
        assert.ok(lifted <= step.spent * (1 + 1e-6) + 1e-9 * mass, `${label}: ${lifted}`);
        steamy += step.share > 0 ? 1 : 0;
        dried += step.share > 0 && step.share < 1 ? 1 : 0;
      }
      assert.ok(step.spent <= step.most * (1 + 1e-12), `${label}: ${step.spent} ${step.most}`);
      for (const cooled of [0, 1]) {
        const around = { mass: step.mass, radius: step.radius, cooled };
        const driven = fledBetween(hard, step.from, step.to, step.distance, around);
        assert.ok(driven <= step.most * (1 + 1e-12), `${label}: ${driven}`);
        const heavy = spareOf(step, driven);
        assert.ok(step.spent + heavy <= step.most * (1 + 1e-12), `${label}: ${heavy}`);
        assert.ok(step.share < 1 || heavy === 0, label);
      }
      before = { water, left };
    }
  }
  assert.ok(steamy > 20 && dried > 0, `${steamy} ${dried}`);
  const idle: Escape = {
    from: 0,
    to: 1,
    mass: 1,
    radius: 1,
    distance: 1,
    most: 10,
    spent: 0,
    share: 0,
    carried: UNMIXED,
  };
  assert.equal(spareOf(idle, 4), 4);
  assert.equal(spareOf({ ...idle, spent: 7 }, 4), 3);
  assert.equal(spareOf({ ...idle, spent: 5, share: 0.5 }, 4), 2);
});

test("a planet its gas wraps and later rock lays bare is a body at every age, and what light took of its water never falls: water-loss.md", async (t) => {
  for (const { isWrappedLate, ...world } of BARE_AGAIN) {
    await t.test(world.label, () => {
      let taken = 0;
      for (const [millions, isWrapped] of [
        [0.9, false],
        [1.1, true],
        [1.5, true],
        [2, true],
        [3.5, false],
        [4, false],
        [5, isWrappedLate],
        [6, isWrappedLate],
        [8.1, isWrappedLate],
        [20, isWrappedLate],
      ] as const) {
        const { physics } = planetOf(laidAs(world, millions * 1e6 * YEAR));
        const { mass, radius, heat, lost } = physics;
        const told = `at ${millions} million years: ${mass} kg, ${radius} m, ${heat} K, ${lost} kg lost`;
        assert.ok(
          [mass, radius, heat].every((value) => value > 0 && value < Infinity),
          told,
        );
        assert.equal(wrapped(physics), isWrapped, told);
        assert.ok(lost >= taken, `${told}, ${taken} before`);
        taken = lost;
      }
    });
  }
});

const SEA_LOST =
  "the sea its steam rains out turns to ice as its air thins, within 75 million years and from 10 bar or more to under 0.3, on six given worlds once whole and at three stages of worlds that still grow: issue #331, steam.md";

const SEA_ALOFT =
  "a sea that light boils again counts all its water as steam over a ground held under the critical point, where hot steam lies over a cold sea: issue #51, deep-water.md";

const SEA_AT_EDGE =
  "a sea with a tenth to half of ice over it freezes over within a step under 1.6 bar of carbon dioxide or more, where a sea under less light stays open, at two given worlds round a pair of stars once whole and at five stages of their growth, and the places at which it does move with the length of the steps: issue #314, bands.md";

interface Watered {
  suns: number;
  orbit: number;
  earths: number;
  water: number;
}

const FROZEN_STEAM = [
  { suns: 0.125, orbit: 0.08, earths: 0.3 },
  { suns: 0.125, orbit: 0.0972, earths: 0.108 },
  { suns: 0.125, orbit: 0.0972, earths: 0.3 },
  { suns: 0.125, orbit: 0.11, earths: 0.108 },
  { suns: 0.2, orbit: 0.15, earths: 0.3 },
  { suns: 0.2, orbit: 0.19, earths: 0.3 },
].flatMap((world) => [0.02, 0.1].map((kept) => ({ ...world, kept })));

const STEAM_GONE_ROUND_DWARFS = [
  { suns: 0.222, orbit: 0.032, earths: 0.256, water: 0.0355 },
  { suns: 0.222, orbit: 0.04, earths: 0.256, water: 0.0355 },
  { suns: 0.463, orbit: 0.0788, earths: 0.57, water: 7.2e-4 },
  { suns: 0.463, orbit: 0.0788, earths: 0.57, water: 0.005 },
  { suns: 0.463, orbit: 0.103, earths: 1.38, water: 0.0564 },
  { suns: 0.463, orbit: 0.12, earths: 1.38, water: 0.0564 },
  { suns: 0.244, orbit: 0.0143, earths: 1.98, water: 5.2e-4 },
  { suns: 0.244, orbit: 0.021, earths: 0.43, water: 0.0031 },
  { suns: 0.244, orbit: 0.0245, earths: 0.45, water: 0.0036 },
  { suns: 0.244, orbit: 0.0245, earths: 1, water: 0.0036 },
].map((world) => ({ ...world, tied: true }));

const STEAM_TO_THE_BRIGHTEST = [
  { suns: 2.5, orbit: 2.28, earths: 1, water: 0.073 },
  { suns: 2.5, orbit: 2.6, earths: 1, water: 0.073 },
  { suns: 2.5, orbit: 2.14, earths: 0.31, water: 0.03 },
];

const STEAM_RAINED_BY_FADING = [
  { suns: 2.5, orbit: 2.14, earths: 0.31, water: 0.0106 },
  { suns: 2.5, orbit: 1.9, earths: 1, water: 0.02 },
];

const KEPT_SEAS = [
  { suns: 0.3, orbit: 0.12, earths: 1 },
  { suns: 0.3, orbit: 0.12, earths: 2 },
  { suns: 0.5, orbit: 0.25, earths: 1 },
].flatMap((world) => [0.005, 0.02].map((kept) => ({ ...world, kept })));

const BOILED_SEAS = [
  { suns: 2.5, orbit: 6.8, earths: 1, kept: 0.02 },
  { suns: 2.5, orbit: 7, earths: 1, kept: 0.02 },
  { suns: 2.5, orbit: 7, earths: 1, kept: 0.04 },
  { suns: 2.5, orbit: 7, earths: 0.8, kept: 0.04 },
  { suns: 2.5, orbit: 7, earths: 1.2, kept: 0.03 },
];

const SEA_ROUNDING = 1e-4;
const CRITICAL = 647;

function seaFrom({ mass, lost, radius }: Physics, label: string, past: Surface[]): Surface[] {
  const first = past.findIndex(({ sea }) => sea);
  assert.ok(first >= 0, `${label} holds no sea`);
  const { light = Number.POSITIVE_INFINITY, hue = 0, since } = past[first];
  const limit = condensesAt(mass + lost, radius, hue);
  assert.ok(
    light < limit,
    `${label} rains out at ${since / GIGAYEAR} under ${light} W/m², where steam condenses under ${limit}`,
  );
  return past.slice(first);
}

function rainsOut(physics: Physics, label: string): Surface[] {
  const past = physics.vent?.past ?? [];
  assert.ok(past.length > 0 && !past[0].sea && past.some(({ heat }) => heat > 1800), label);
  return seaFrom(physics, label, past);
}

const steamed = ({ sea, heat }: Surface) => !sea && heat >= CRITICAL;

function turnsByLight({ mass, lost, radius }: Physics, later: Surface[], label: string): void {
  later.forEach((step, at) => {
    const { sea, light = Number.NaN, hue = 0, since } = step;
    const limit = condensesAt(mass + lost, radius, hue);
    const told = `${label} at ${since / GIGAYEAR} under ${light} W/m², where steam condenses under ${limit}`;
    assert.ok(!steamed(step) || light >= limit, `steam again: ${told}`);
    assert.ok(!(sea && at > 0 && steamed(later[at - 1])) || light < limit, `rains: ${told}`);
  });
}

function neverSteams(physics: Physics, label: string): void {
  const again = rainsOut(physics, label).find(steamed);
  assert.equal(again, undefined, `${label} is steam again at ${again?.since}`);
}

const steamedAs = ({ suns, orbit, earths, water }: Watered): string =>
  `${earths} Earths, ${water} of it water, at ${orbit} AU from ${suns} Suns`;

function brightestOf({ mass, lost, radius, vent }: Physics, label: string): Surface {
  const past = vent?.past ?? [];
  const lights = past.map(({ light = 0 }) => light);
  const brightest = lights.indexOf(Math.max(...lights));
  assert.ok(
    past
      .slice(0, brightest + 1)
      .every(({ light = 0, hue = 0 }) => light >= condensesAt(mass + lost, radius, hue)),
    `${label} could rain its steam out before its star is brightest`,
  );
  return past[brightest];
}

function frozeOver(later: Surface[]): boolean {
  const lost = later.find(({ sea }) => !sea);
  return lost !== undefined && lost.heat < MELTING;
}

function aloftOver(later: Surface[]): boolean {
  const lost = later.find(({ sea }) => !sea);
  return (
    lost !== undefined &&
    lost.heat >= MELTING &&
    lost.heat < CRITICAL &&
    lost.air >= waterVapor(lost.heat)
  );
}

const seaTodo = (later: Surface[], frozen: string): string | false =>
  frozeOver(later) ? frozen : aloftOver(later) ? SEA_ALOFT : false;

function staysRained(physics: Physics, later: Surface[], label: string): boolean {
  turnsByLight(physics, later, label);
  const again = later.findIndex(steamed);
  for (const { sea, air, heat, since } of again < 0 ? later : later.slice(0, again)) {
    const boils = waterVapor(heat) * (1 - SEA_ROUNDING);
    assert.ok(
      sea && (heat < MELTING || air >= boils),
      `${label} at ${since / GIGAYEAR}: ${air} Pa over ${heat} K`,
    );
  }
  return again < 0;
}

function loopsOnce(physics: Physics, label: string, rained: "sea" | "ice" | null): boolean {
  if (rained === null) {
    const past = physics.vent?.past ?? [];
    assert.ok(
      past.some(({ heat }) => heat > 1800),
      label,
    );
    const whole = physics.whole?.frozen ?? 0;
    const after = past.find(({ sea, since }) => sea && since >= whole);
    assert.equal(after, undefined, `${label} holds a sea at ${after?.since}, whole at ${whole}`);
    return true;
  }
  const later = rainsOut(physics, label);
  if (rained === "ice") {
    turnsByLight(physics, later, label);
    assert.ok(!later[later.length - 1].sea, label);
    return true;
  }
  if (!staysRained(physics, later, label)) {
    return false;
  }
  const named = classOf(physics);
  assert.ok(["ocean world", "eyeball world", "living world"].includes(named), `${label}: ${named}`);
  return true;
}

function leastLitAt(hue: number): number {
  const above = COLD_EDGES.findIndex(([heat]) => heat >= hue);
  assert.ok(above > 0, `${hue} K is outside the published edges`);
  const [[cool, low], [warm, high]] = COLD_EDGES.slice(above - 1, above + 1).map(
    ([heat, light, share]) => [heat, light * (1 + share)],
  );
  return (low + ((hue - cool) / (warm - cool)) * (high - low)) * EARTH_LIGHT;
}

function whileLit(later: Surface[]): Surface[] {
  const dim = later.findIndex(({ light = 0, hue = 0 }) => light < leastLitAt(hue));
  return dim < 0 ? later : later.slice(0, dim);
}

async function seaOfLegs(
  t: TestContext,
  { body, label }: Pick<Example, "body" | "label">,
  frozen = SEA_LOST,
): Promise<void> {
  const { physics } = body;
  let growing = 0;
  for (const { done, mass, radius, past } of physics.before ?? []) {
    if (!past.some(({ sea }) => sea)) {
      continue;
    }
    const told = `${label}, as it grows on from ${(done / MEGAYEAR).toFixed(1)} million years`;
    const then = { ...physics, mass, radius, lost: 0 };
    const later = seaFrom(then, told, past);
    turnsByLight(then, later, told);
    const lit = whileLit(later);
    if (lit.length > 1) {
      growing++;
      await t.test(told, { todo: seaTodo(lit, frozen) }, () => {
        staysRained(then, lit, told);
      });
    }
  }
  assert.ok(growing > 0, `${label} holds no sea its star keeps lit while it grows`);
  await t.test(label, { todo: seaTodo(rainsOut(physics, label), frozen) }, () => {
    assert.ok(loopsOnce(physics, label, "sea"), `${label} is steam again`);
  });
}

test("steam rains out under the light at which it condenses and comes back only over it, or is never a sea once whole, as its star brightens: sea.md, steam.md, growth.md", async (t) => {
  for (const world of STEAM_GONE_ROUND_DWARFS) {
    const label = steamedAs(world);
    await t.test(label, () => {
      const physics = probeOf({ ...world, age: 12 * GIGAYEAR });
      const last = physics.vent?.past.at(-1);
      assert.ok(last !== undefined && !last.sea && last.ice === 0, `${label} ends with water`);
      loopsOnce(physics, label, null);
    });
  }
  let named = 0;
  for (const world of KEPT_SEAS) {
    const label = `${steamedLabel(world)}, in eighths of a step`;
    await t.test(label, () => {
      const physics = probeOf({ ...world, age: 12 * GIGAYEAR, detail: 8 });
      named += loopsOnce(physics, label, "sea") ? 1 : 0;
    });
  }
  assert.ok(named > KEPT_SEAS.length / 2, `${named} seas last to 12 billion years`);
});

test("steam that rains out as ice never comes back round a red dwarf, and round any star only over the light at which it condenses", async (t) => {
  for (const world of FROZEN_STEAM) {
    const label = steamedLabel(world);
    await t.test(label, () => {
      const physics = probeOf({ ...world, age: 12 * GIGAYEAR });
      loopsOnce(physics, label, "ice");
      neverSteams(physics, label);
    });
  }
  for (const world of FROZEN_FROM_STEAM) {
    await t.test(world.label, () => {
      const { physics } = planetOf(laidAs(world));
      assert.ok((physics.vent?.past.at(-1)?.ice ?? 0) > 0, `${world.label} ends without ice`);
      loopsOnce(physics, world.label, "ice");
    });
  }
  for (const world of STEAM_RAINED_BY_FADING) {
    const label = steamedAs(world);
    await t.test(label, () => {
      const physics = probeOf({ ...world, age: 12 * GIGAYEAR });
      const { since } = brightestOf(physics, label);
      const [first] = rainsOut(physics, label);
      assert.ok(first.since > since, `${label} rains out before its star is brightest`);
      loopsOnce(physics, label, "ice");
    });
  }
});

test("steam that never rains out is never a sea as its star brightens", async (t) => {
  for (const world of STEAM_TO_THE_BRIGHTEST) {
    const label = steamedAs(world);
    await t.test(label, () => {
      const physics = probeOf({ ...world, age: 12 * GIGAYEAR });
      brightestOf(physics, label);
      loopsOnce(physics, label, null);
    });
  }
});

test("a sea that early steam rained out stays to 12 billion years, or until its star gives more light than lets steam condense", async (t) => {
  for (const world of KEPT_SEAS) {
    const label = steamedLabel(world);
    await t.test(label, () => {
      const physics = probeOf({ ...world, age: 12 * GIGAYEAR });
      assert.ok(loopsOnce(physics, label, "sea"), label);
      neverSteams(physics, label);
    });
  }
  for (const world of LOST_SEAS) {
    const label = steamedLabel(world);
    await t.test(label, { todo: SEA_LOST }, () => {
      loopsOnce(probeOf({ ...world, age: 12 * GIGAYEAR }), label, "sea");
    });
  }
  for (const world of BOILED_SEAS) {
    const label = steamedLabel(world);
    await t.test(label, () => {
      const physics = probeOf({ ...world, age: 12 * GIGAYEAR });
      assert.ok(rainsOut(physics, label).some(steamed), `${label} is never steam again`);
      loopsOnce(physics, label, "sea");
    });
  }
  for (const world of RAINED_LATE) {
    await seaOfLegs(t, { body: planetOf(laidAs(world)), label: world.label });
  }
  for (const world of RAINED_BY_PAIR) {
    await seaOfLegs(t, { body: planetOf(laidAs(world)), label: world.label }, SEA_AT_EDGE);
  }
});

const GROWING_SEAS = [
  { world: { suns: 2.5, orbit: 6, earths: 1, kept: 0.02 }, millions: [2.9, 3.4, 4, 5, 7] },
  { world: { suns: 2.5, orbit: 6.5, earths: 1, kept: 0.05 }, millions: [2.9, 3.1, 3.2] },
  { world: { suns: 2, orbit: 4.5, earths: 1, kept: 0.04 }, millions: [5.4, 5.7, 5.8] },
  { world: { suns: 1.7, orbit: 3, earths: 1, kept: 0.04 }, millions: [8.4, 8.8, 9.15] },
];

test("a world that still grows holds steam only over the light at which steam condenses at its mass then, and a sea only under it", async (t) => {
  for (const { world, millions } of GROWING_SEAS) {
    await t.test(steamedLabel(world), () => {
      const states = millions.map((million) => {
        const { mass, radius, light, vent } = probeOf({ ...world, age: million * MEGAYEAR });
        const step = vent?.past.at(-1);
        const told = `at ${million} million years, ${mass / EARTH_MASS} Earths under ${light} W/m²`;
        assert.ok(step !== undefined && mass < 0.2 * world.earths * EARTH_MASS, told);
        const limit = condensesAt(mass, radius, step.hue ?? 0);
        assert.ok(step.sea ? light < limit : !steamed(step) || light >= limit, `${told}: ${limit}`);
        return step.sea ? "sea" : steamed(step) ? "steam" : "ice";
      });
      assert.ok(states.includes("sea") && states.includes("steam"), `${states}`);
    });
  }
});

test("a step takes in all the light that falls on it, though the light falls off at its end or bends within it", () => {
  const [from, fall, to] = [6, 7.5, 9].map((at) => at * MEGAYEAR);
  const settling = (time: number) => (time < fall ? 1 : 1e-4);
  const until = sentBetween(settling, from, fall) / (fall - from);
  assert.ok(Math.abs(until - 1) < 1e-3, `${until} of the light until it falls`);
  const after = sentBetween(settling, fall, to) / (1e-4 * (to - fall));
  assert.ok(Math.abs(after - 1) < 1e-3, `${after} of the light once it fell`);
  const waning = (time: number) => (time < fall ? 1 : (time / fall) ** -1.2);
  const whole = fall - from + (fall / 0.2) * (1 - (to / fall) ** -0.2);
  const bent = sentBetween(waning, from, to) / whole;
  assert.ok(Math.abs(bent - 1) < 1e-3, `${bent} of a light that begins to wane within the step`);
});
