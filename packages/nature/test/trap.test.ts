import assert from "node:assert/strict";
import { test } from "node:test";
import { diffusedWater, outflowOf, upperOf } from "../src/outflow.ts";
import {
  ASTRONOMICAL_UNIT,
  columnOf,
  dryMolesOf,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  gravityOf,
  SUN_GLOW,
  SUN_MASS,
  stocked,
  YEAR,
} from "../src/physics.ts";
import { recordOf, standing, steadyShine } from "../src/record.ts";
import { type Seep, seepedOf, TRAP_HEAT, trapOf, upperAir, upperVapor } from "../src/trap.ts";
import { latentOf, WATER_CRITICAL, waterBoiling, waterVapor } from "../src/vapor.ts";
import { walkOf } from "../src/water.ts";

const bar = 1e5;
const PULL = gravityOf(EARTH_MASS, EARTH_RADIUS);
const FACE = 4 * Math.PI * EARTH_RADIUS ** 2;
const MOLECULE = 0.018015 / 6.02214e23;
const SUN_HARD = 4.6e-3;
const NITROGEN = [0.0280134, 1040];
const OXYGEN = [0.031998, 918];
const CARBON = [0.04401, 830];

const within = (value: number, goal: number, share: number) =>
  value >= goal / (1 + share) && value <= goal * (1 + share);
const upper = (ground: number, trap: number, air: number, [weight, warmth]: number[]) =>
  upperVapor(ground, trap, air * bar, weight, warmth);
const leakOf = (ground: number, gases: Parameters<typeof stocked>[0]) =>
  diffusedWater(PULL, upperAir({ ground, gases: stocked(gases), wet: true }));
const rateOf = (ground: number, gases: Parameters<typeof stocked>[0]) =>
  leakOf(ground, gases) / MOLECULE / 1e4;

test("the vapor of water is that of the steam tables from ice clouds to the critical point", () => {
  const table = [
    [273.16, 611.657],
    [298.15, 3169.9],
    [323.15, 12352],
    [373.15, 101420],
    [423.15, 476160],
    [473.15, 1554900],
    [573.15, 8587900],
  ];
  for (const [heat, pressure] of table) {
    assert.ok(within(waterVapor(heat), pressure, 1e-3), `${heat} K ${waterVapor(heat)}`);
    assert.ok(Math.abs(waterBoiling(pressure) - heat) < 0.05, `${pressure} Pa`);
  }
});

test("the upper air is as moist as Wordsworth and Pierrehumbert find at their cold traps", () => {
  const shut = (ground: number, trap: number) => {
    let low = 1e-4;
    let high = 10;
    while (high > 1.001 * low) {
      const middle = Math.sqrt(low * high);
      if (upper(ground, trap, middle, OXYGEN) > 3e-3) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return low;
  };
  assert.ok(within(shut(288, 210), 0.15, 0.25), `${shut(288, 210)}`);
  assert.ok(shut(288, 140) > 0.025 && shut(288, 140) < 0.075, `${shut(288, 140)}`);
  assert.ok(within(shut(240, 210), 0.022, 1), `${shut(240, 210)}`);
  for (const [trap, share] of [
    [264.1, 0.15],
    [244.7, 0.11],
    [226.9, 0.071],
    [209.5, 0.034],
    [199.7, 0.017],
  ]) {
    assert.ok(within(upper(286.5, trap, 0.0643, CARBON), share, 0.25), `${trap} K`);
  }
  assert.ok(upper(286.5, 145, 0.0643, CARBON) > 1e-3);
  assert.ok(upper(286.1, 152, 0.13, NITROGEN) < 1e-4);
  assert.ok(upper(286.5, 136, 0.72, NITROGEN) < 1e-8);
});

test("the upper air is as moist as Kleinböhl and others find as oxygen builds up", () => {
  assert.ok(within(upper(287, 231, 0.17, NITROGEN), 1e-2, 0.3));
  assert.ok(within(upper(280, 218, 1.7, OXYGEN), 7e-5, 0.5));
});

test("a trap of 200 K under a bar of nitrogen lets up the water Wordsworth and Pierrehumbert find over grounds of 260 to 420 K", () => {
  for (const [ground, share] of [
    [260, 8.45e-6],
    [280, 1.27e-5],
    [300, 2.55e-5],
    [320, 1.05e-4],
    [340, 1.92e-3],
    [360, 7.46e-2],
    [380, 0.293],
    [400, 0.522],
    [420, 0.684],
  ]) {
    const found = upper(ground, 200, 1, NITROGEN);
    assert.ok(within(found, share, 0.35), `${ground} K: ${found} against ${share}`);
  }
});

test("on a dry column the water past the trap is the vapor over the dry air there, however cold the trap", () => {
  const [weight, warmth] = NITROGEN;
  for (const trap of [200, 180, 160, 145, 130]) {
    const dry = 10 * bar * (trap / 220) ** ((warmth * weight) / 8.314);
    const share = waterVapor(trap) / (waterVapor(trap) + dry);
    const found = upper(220, trap, 10, NITROGEN);
    assert.ok(within(found, share, 0.01), `${trap} K: ${found} against ${share}`);
  }
});

test("the cold trap fails where steam over the ground holds about as much heat as the rest of the air", () => {
  const [weight, warmth] = NITROGEN;
  for (const air of [0.01, 0.1, 1]) {
    let low = 230;
    let high = 400;
    while (high - low > 0.01) {
      const middle = (low + high) / 2;
      if (rateOf(middle, { nitrogen: air * bar }) > 3e9) {
        high = middle;
      } else {
        low = middle;
      }
    }
    const steam = (0.018015 * waterVapor(low) * latentOf(low)) / (weight * air * bar);
    const heats = steam / (warmth * low);
    assert.ok(heats > 0.2 && heats < 3.4, `${air} bar: fails at ${low} K, ${heats}`);
    const [dry, moist] = [low - 4, low + 2].map((heat) => rateOf(heat, { nitrogen: air * bar }));
    assert.ok(dry < 2e8 && moist > 1e11, `${air} bar: ${dry} under ${low} K, ${moist} over it`);
  }
  assert.ok(rateOf(315, { nitrogen: bar }) < 1e6);
});

test("over ground up to and past the critical point of water the upper air grows moister with the ground, and at once only where a sea ends", () => {
  for (const wet of [true, false]) {
    for (const air of [1, 100]) {
      let before = 0;
      for (let ground = 600; ground <= 2000; ground += ground < 660 ? 0.5 : 20) {
        const vapor = Math.min(waterVapor(ground), 220 * bar);
        const gases = stocked({ nitrogen: air * bar, water: vapor });
        const { water } = upperAir({ ground, gases, wet });
        const told = `${air} bar, ${ground} K: ${before} to ${water}`;
        assert.ok(water > 0.999 * before && water < 18.02, told);
        const ends = wet && ground >= WATER_CRITICAL[0] && ground < WATER_CRITICAL[0] + 0.5;
        assert.ok(before === 0 || ends || water < 1.2 * before, told);
        before = water;
      }
    }
  }
});

const EARTH_NOW = { nitrogen: 0.755 * bar, oxygen: 0.231 * bar };

test("the Earth now lets up about as much water as Kasting and Catling and others reckon", () => {
  const { water, mixed } = upperAir({ ground: 288, gases: stocked(EARTH_NOW), wet: true });
  const dry = mixed.oxygen / 32 + mixed.nitrogen / 28;
  const parts = (1e6 * (water / 18)) / (water / 18 + dry);
  assert.ok(parts > 2.5 && parts < 4.5, `${parts} parts in a million`);
  const oxygen = (0.5 * rateOf(288, EARTH_NOW) * FACE * 1e4 * YEAR) / 6.02214e23;
  assert.ok(oxygen > 0.5e10 && oxygen < 4e10, `${oxygen} mol of oxygen a year`);
});

test("the cold trap warms with oxygen as the models of the whole air find, and nowhere at once", () => {
  for (const [oxygen, parts, share] of [
    [7.5e-5, 0.024, 0.1],
    [2.1e-4, 0.75, 0.1],
    [8.5e-4, 4.3, 0.1],
    [1e-2, 7.6, 1],
    [0.21, 2.7, 0.6],
    [0.21, 3.8, 0.2],
  ]) {
    const found = 1e6 * upper(288, trapOf(oxygen), 1, [0.02897, 1005]);
    assert.ok(within(found, parts, share), `${oxygen} of oxygen: ${found} against ${parts}`);
  }
  for (const oxygen of [0, 4.5e-9, 6e-8]) {
    assert.equal(trapOf(oxygen), TRAP_HEAT);
  }
  let before = trapOf(1e-9);
  for (let oxygen = 1e-9; oxygen < 1; oxygen *= 1.1) {
    const now = trapOf(oxygen);
    assert.ok(now >= before && now - before < 2, `${before} to ${now} K at ${oxygen}`);
    before = now;
  }
});

test("air without ozone traps water as cold as models of the whole air find, so a sea no sink drains gathers no air rich in oxygen", () => {
  assert.ok(TRAP_HEAT >= 136 && TRAP_HEAT <= 160, `a cold trap of ${TRAP_HEAT} K`);
  for (const ground of [288, 310]) {
    const pressed = (leakOf(ground, { nitrogen: bar }) * (8 / 9) * 4.5 * GIGAYEAR * PULL) / bar;
    assert.ok(pressed < 0.02, `${pressed} bar of oxygen over ${ground} K in 4.5 billion years`);
  }
});

const OCEAN = 1.4e21;

function drained(seep: (held: number) => Seep, span: number) {
  const body = {
    whole: EARTH_MASS,
    mass: EARTH_MASS,
    radius: EARTH_RADIUS,
    iceAt: () => (2 * OCEAN) / EARTH_MASS,
    widthAt: () => EARTH_RADIUS,
    room: 0,
    age: span,
  };
  const now = steadyShine(SUN_GLOW, SUN_MASS, 5772)(4.57 * GIGAYEAR);
  const record = recordOf(() => now, [], standing(ASTRONOMICAL_UNIT, YEAR));
  const course = { done: YEAR, airborne: false, dawn: 0 };
  const tipped = () => ({
    air: bar,
    carbon: 0,
    moles: dryMolesOf(stocked({ nitrogen: bar })),
    pull: PULL,
    well: PULL * EARTH_RADIUS,
    hue: 5772,
    deck: 0,
    slow: 0,
  });
  let held = 0;
  let freed = 0;
  let before = 0;
  const walk = walkOf(body, course, record, 1, tipped, () => [{ share: 1, seep: seep(held) }]);
  for (const time of [...walk.times]) {
    walk.to(time);
    const node = walk.nodes[walk.nodes.length - 1];
    const given = node.freed - freed;
    held = Math.max(0, held + given - seep(held).taken(given) * (time - before));
    freed = node.freed;
    before = time;
  }
  return { lost: walk.lost, held };
}

const seepFor =
  (nitrogen: number, taken: number) =>
  (held: number): Seep => ({
    air: (nitrogen * FACE) / PULL,
    held,
    taken: () => taken,
    above: (oxygen) =>
      upperAir({
        ground: 288,
        gases: stocked({
          nitrogen,
          oxygen: (oxygen * columnOf(EARTH_MASS, EARTH_RADIUS)) / EARTH_MASS,
        }),
        wet: true,
      }),
  });

test("an Earth poor in nitrogen whose rock takes all its oxygen loses a quarter of its ocean and more", () => {
  const { lost, held } = drained(seepFor(0.007 * bar, Number.POSITIVE_INFINITY), 4 * GIGAYEAR);
  const moles = lost / 0.018015;
  assert.ok(moles > 2.1e22 && moles < 1.3e23, `${moles}`);
  assert.equal(held, 0);
  const sealed = drained(seepFor(bar, Number.POSITIVE_INFINITY), 4 * GIGAYEAR);
  assert.ok(sealed.lost < 1e-6 * OCEAN, `${sealed.lost}`);
});

test("one long step leaves the oxygen that many short ones do, over or under what lost water keeps up: moist-leak.md", () => {
  const taken = (5e9 * 1e4 * FACE * 0.031998) / 6.02214e23;
  const seep = seepFor(0.007 * bar, taken);
  const span = 0.1 * GIGAYEAR;
  const left = (begun: number, parts: number) => {
    const part = span / parts;
    let held = begun;
    for (let turn = 0; turn < parts; turn++) {
      const flow = seepedOf(
        seep(held),
        ({ water, mixed }) =>
          outflowOf(EARTH_MASS, EARTH_RADIUS, SUN_HARD * part, part, water, mixed),
        part,
      );
      held = Math.max(0, held + flow.left * flow.water - taken * part);
    }
    return held;
  };
  const rests = left(0, 256);
  for (const over of [0, 0.5, 1.5, 3]) {
    const [long, short] = [1, 256].map((parts) => left(over * rests, parts) / rests);
    assert.ok(within(long, short, 0.1), `${over} times: ${long} for ${short}`);
  }
});

test("the oxygen lost water leaves shuts the cold trap again, at about 0.15 bar with the 210 K Wordsworth and Pierrehumbert take", () => {
  const taken = (5e9 * 1e4 * FACE * 0.031998) / 6.02214e23;
  const thin = seepFor(0.007 * bar, taken);
  const pressed = (oxygen: number) =>
    (oxygen * columnOf(EARTH_MASS, EARTH_RADIUS)) / EARTH_MASS / bar;
  const published = (held: number): Seep => ({
    ...thin(held),
    above: (oxygen) => {
      const share = upper(288, 210, 0.007 + pressed(oxygen), OXYGEN);
      return upperOf(share, 1 - share, 0, 0);
    },
  });
  const [taking, ours] = [published, thin].map((seep) => {
    const { lost, held } = drained(seep, 4 * GIGAYEAR);
    const leaves = (lost * (8 / 9)) / (4 * GIGAYEAR * taken);
    assert.ok(leaves > 0.95 && leaves < 1.2, `${leaves} of what the rock takes`);
    return pressed(held);
  });
  assert.ok(taking > 0.09 && taking < 0.25, `${taking} bar of oxygen under a trap of 210 K`);
  assert.ok(ours > 0.02 && ours < taking, `${ours} bar of oxygen, a guard with no published bound`);
});
