import assert from "node:assert/strict";
import { test } from "node:test";
import { type Zoned, zonedClimate } from "../src/bands.ts";
import { WEIGHTS } from "../src/grid.ts";
import { warmthOf, wrapped } from "../src/index.ts";
import {
  classOf,
  climateOf,
  columnOf,
  DAMP_LEAST,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  givenOff,
  gravityOf,
  heldHeat,
  RADIATION,
  SKY_HEAT,
  SUN_HEAT,
  starborn,
  stocked,
  swingOf,
  YEAR,
} from "../src/physics.ts";
import { EARTH_BED } from "../src/skeleton.ts";
import type { Beneath } from "../src/steam.ts";
import type { Gas } from "../src/types.ts";
import { sketched } from "./systems.ts";
import { COLD_LUMPS, laidAs } from "./worlds.ts";

const BAR = 1e5;
const ROCK = 0.12;

interface Asked {
  light?: number;
  flow?: number;
  stock?: Partial<Record<Gas, number>>;
  boil?: number;
  beneath?: Beneath;
  fall?: number;
  facing?: boolean;
  lean?: number;
  stretch?: number;
  frozen?: boolean;
}

const pull = gravityOf(EARTH_MASS, EARTH_RADIUS);

const given = (asked: Asked) => ({
  glow: 4 * Math.PI * ((asked.light ?? 0) + (asked.fall ?? 0)),
  distance: 1,
  pull,
  hue: SUN_HEAT,
  stock: stocked(asked.stock ?? {}),
  pool: columnOf(EARTH_MASS, EARTH_RADIUS) * DAMP_LEAST,
  frozen: asked.frozen ?? false,
  ...(asked.boil === undefined ? {} : { boil: asked.boil }),
  ...(asked.beneath === undefined ? {} : { beneath: asked.beneath }),
});

const meanOf = (asked: Asked) => climateOf({ ...given(asked), flow: asked.flow ?? 0 });

const bandsOf = (asked: Asked): Zoned =>
  zonedClimate(
    given(asked),
    {
      sky: {
        lean: asked.lean ?? 0.4,
        stretch: asked.stretch ?? 0,
        year: YEAR,
        day: asked.facing ? YEAR : DAY,
        facing: asked.facing ?? false,
      },
      host: asked.light ?? 0,
      lent: 0,
      fall: asked.fall ?? 0,
      mass: EARTH_MASS,
      radius: EARTH_RADIUS,
      water: 0,
      salt: 0,
      bed: EARTH_BED,
      flow: asked.flow ?? 0,
    },
    null,
  );

const close = (found: number, wanted: number, share: number, label: string) =>
  assert.ok(Math.abs(found / wanted - 1) <= share, `${label}: ${found} for ${wanted}`);

const evenly = (values: number[]) =>
  values.reduce((sum, value, band) => sum + value * WEIGHTS[band], 0);

test("a black ground in the dark is as warm as the sky and its own heat hold it", () => {
  assert.equal(SKY_HEAT, 2.72548);
  close(meanOf({}).heat, SKY_HEAT, 1e-12, "the sky alone");
  for (const flow of [1e-9, 1e-6, 0.0286, 2.5, 1e4]) {
    close(
      meanOf({ flow }).heat,
      (flow / RADIATION + SKY_HEAT ** 4) ** 0.25,
      1e-12,
      `${flow} W/m² and no light`,
    );
  }
  for (const [light, flow] of [
    [1e-3, 0.02],
    [1361, 0.0874],
    [50, 30],
  ]) {
    const { heat, dark } = meanOf({ light, flow });
    close(givenOff(heat), (light * (1 - ROCK)) / 4 + flow, 1e-9, `${light} W/m² and ${flow}`);
    close(dark, heldHeat(flow), 1e-12, "with its light out");
  }
});

test("the bands of a body without air send out on the mean the light they take, with its heat once", () => {
  for (const flow of [0, 0.0286, 5]) {
    for (const light of [1e-6, 0.05, 1361]) {
      for (const lean of [0, 0.4, 1.5]) {
        for (const stretch of [0, 0.5, 0.93]) {
          const { climate, profile, bands } = bandsOf({ light, flow, lean, stretch });
          const label = `${light} W/m², ${flow}, lean ${lean}, stretch ${stretch}`;
          close(evenly(profile.heat.map(givenOff)), (light * (1 - ROCK)) / 4 + flow, 1e-6, label);
          const least = heldHeat(flow) * (1 - 1e-12);
          assert.ok(bands.low >= least && bands.cold >= least, `${label}: ${bands.low}`);
          assert.ok(bands.cold <= climate.heat && climate.heat <= bands.warm * (1 + 1e-12), label);
        }
      }
    }
  }
  const night = bandsOf({ light: 1000, flow: 2, facing: true });
  close(night.bands.cold, heldHeat(2), 1e-9, "the night of a locked body");
  close(evenly(night.profile.heat.map(givenOff)), (1000 * (1 - ROCK)) / 4 + 2, 1e-9, "locked");
});

test("gases hold the heat of a body as they hold its light, and not that of the sky", () => {
  const stock = { nitrogen: 2 * BAR, hydrogen: 30 * BAR };
  for (const [light, flow] of [
    [200, 1],
    [50, 10],
  ]) {
    const warm = meanOf({ light, flow, stock });
    const bright = warm.bright ?? Number.NaN;
    const lit = meanOf({ light: light + (4 * flow) / (1 - bright), stock });
    close(warm.heat, lit.heat, 1e-4, `${flow} W/m² under ${light}`);
    const part = givenOff(warm.dark) / givenOff(warm.heat);
    close(part, flow / ((light * (1 - bright)) / 4 + flow), 1e-6, "the part that is its own");
  }
  const far = meanOf({ light: 1e-4, flow: 0.03, stock: { hydrogen: 100 * BAR } });
  assert.ok(far.heat > 5 * heldHeat(0.03), `${far.heat}`);
  for (const bars of [0.3, 3]) {
    const facing = { light: 1000, stock: { nitrogen: bars * BAR }, facing: true };
    const warm = bandsOf({ ...facing, flow: 10 });
    const fed = bandsOf({ ...facing, fall: 40 / (1 - (warm.climate.bright ?? Number.NaN)) });
    const still = bandsOf(facing);
    const [heated, lit, before] = [warm, fed, still].map(({ profile }) => evenly(profile.heat));
    assert.ok(Math.abs(heated - lit) < 0.7, `${bars} bar: ${heated} for ${lit}`);
    assert.ok(heated > before + 4, `${bars} bar: ${heated} from ${before}`);
  }
});

test("steam passes the heat of a body once", () => {
  const passing = (own: number): Beneath => ({ rock: 1e4, own, still: 0, stir: 0, lid: 0 });
  const steam = { light: 1844, boil: 0, stock: { water: 10 * BAR } };
  const beneath = passing(10);
  close(
    meanOf({ ...steam, beneath, flow: 10 }).heat,
    meanOf({ ...steam, beneath }).heat,
    1e-9,
    "under 10 bar of steam",
  );
  for (const flow of [10, 100]) {
    for (const water of [0, 1e-2, 1]) {
      const { heat } = meanOf({
        light: 1844,
        flow,
        boil: 0,
        beneath: passing(flow),
        stock: { water, nitrogen: 2 },
      });
      const still = meanOf({ light: 1844, boil: 0, stock: { water, nitrogen: 2 } }).heat;
      close(heat ** 4 - still ** 4, flow / RADIATION, 0.02, `${flow} W/m² under ${water} Pa`);
    }
  }
  const dry = { light: 1844, boil: 0, stock: { nitrogen: 2 * BAR, "carbon dioxide": BAR } };
  const held = meanOf({ ...dry, flow: 5, beneath: passing(5) });
  const bright = held.bright ?? Number.NaN;
  const lit = meanOf({ ...dry, light: 1844 + 20 / (1 - bright) });
  close(held.heat, lit.heat, 1e-3, "under dry air");
});

test("only what light gives a body swings along its path", () => {
  const { bodies } = sketched(1, { star: null });
  const physics = { ...bodies[1].physics, light: 100, heat: 200, air: 0, gases: [], glow: 0 };
  const swing = (dark: number) => {
    const [coldest, hottest] = swingOf(physics, 100, 0.3, 1e9, dark);
    return hottest - coldest;
  };
  assert.ok(swing(0) > swing(150) && swing(150) > swing(199), `${swing(0)} ${swing(150)}`);
  assert.ok(Math.abs(swing(200)) < 1e-9);
});

test("no solid body is colder than the sky, and one far from a white dwarf shows one temperature", () => {
  const known: [orbit: number, heat: number][] = [
    [60, 14.145],
    [100, 12.259],
    [160, 8.9736],
    [250, 8.4695],
  ];
  const { bodies } = laidAs(COLD_LUMPS);
  assert.equal(classOf(bodies[0].physics), "white dwarf");
  let told = 0;
  for (const { name, parent, physics } of bodies) {
    if (parent === null || starborn(physics) || wrapped(physics)) {
      continue;
    }
    const { bands, heat } = physics;
    const flow = warmthOf(physics, bodies[parent].physics)?.flow ?? 0;
    assert.ok(heat >= heldHeat(flow) * (1 - 2e-3), `${name} ${heat} ${heldHeat(flow)}`);
    assert.ok(bands !== undefined && bands.low >= SKY_HEAT, name);
    assert.ok(bands.cold <= heat * 1.0001 && heat <= bands.warm * 1.0001, `${name} ${heat}`);
    const [, wanted] = known[told];
    const alone = (flow / RADIATION + SKY_HEAT ** 4) ** 0.25;
    close(heat, wanted, 1e-3, name);
    close(heat, alone, 1e-3, `${name} by its own heat and the sky`);
    close(bands.cold, heat, 1e-3, `${name} in bands`);
    told += 1;
  }
  assert.equal(told, known.length);
});
