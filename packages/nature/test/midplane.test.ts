import assert from "node:assert/strict";
import { test } from "node:test";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import {
  gasOpacityOf,
  midHeatOf,
  opacityOf,
  SHONE,
  type Shone,
  warmthOf,
} from "../src/midplane.ts";
import { corotationOf, heightOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_GLOW,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import { DRIVE, TORQUE } from "../src/torque.ts";

const AU = ASTRONOMICAL_UNIT;
const RATE = SUN_MASS / YEAR;
const HALF_AGAIN = 1.5;
const SUNLIGHT: Shone = { glow: SUN_GLOW, grazing: SUN_GLOW * SUN_RADIUS };
const DARK: Shone = { glow: 0, grazing: 0 };

const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);
const soundOf = (heat: number) => (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);
const turnAt = (suns: number, orbit: number) => Math.sqrt((GRAVITY * suns * SUN_MASS) / orbit ** 3);

const heatAt = (suns: number, shone: Shone, orbit: number, surface: number, metals = 0) =>
  midHeatOf(warmthOf(suns * SUN_MASS, metals, DRIVE.stirring, orbit), shone, surface);

const fedAt = (
  suns: number,
  shone: Shone,
  orbit: number,
  rate: number,
  metals: number,
  stirring: number,
) => {
  const warmth = warmthOf(suns * SUN_MASS, metals, stirring, orbit);
  let heat = 100;
  let surface = 0;
  for (let round = 0; round < 200; round++) {
    surface = (rate * turnAt(suns, orbit)) / (3 * Math.PI * stirring * soundOf(heat));
    heat = Math.sqrt(heat * midHeatOf(warmth, shone, surface, heat));
  }
  return { heat, surface };
};

const STARS = [0.1, 1, 3].map((suns) => {
  const { glow, radius } = lifeIn(suns * SUN_MASS, 0, 1e6 * YEAR);
  return { suns, shone: { glow, grazing: glow * radius }, inner: corotationOf(suns * SUN_MASS) };
});

test("the heat of a disk pays out what its gas frees, what its star sends down to it and what its cloud gives, as equations 3 to 5 of Emsenhuber and others 2021a add them", () => {
  for (const { suns, shone, inner } of STARS) {
    for (const holes of [1, 1.5, 3, 10, 100, 1000, 10000]) {
      for (const surface of [0, 1, 100, 1e4, 1e6]) {
        const orbit = holes * inner;
        const heat = heatAt(suns, shone, orbit, surface, 0.2);
        const turn = turnAt(suns, orbit);
        const height = Math.sqrt(soundOf(heat)) / turn;
        const opacity = gasOpacityOf(heat, surface / (Math.sqrt(2 * Math.PI) * height), 0.2);
        const freed = (9 / 4) * surface * DRIVE.stirring * soundOf(heat) * turn;
        const landing = 4 * Math.PI * orbit ** 2 * RADIATION;
        const thin = surface > 0 ? freed / (2 * 2 * 2.4 * opacityOf(heat, 0.2) * surface) : 0;
        const sum =
          (0.5 * (3 / 8) * opacity * surface * freed) / RADIATION +
          thin / RADIATION +
          ((2 / (3 * Math.PI)) * shone.grazing) / (landing * orbit) +
          (0.5 * shone.glow * (height / orbit) * (9 / 7 - 1)) / landing +
          10 ** 4;
        near(sum / heat ** 4, 1, surface > 0 ? 1e-4 : 0.05, `${suns} Suns, ${holes}, ${surface}`);
      }
    }
  }
});

test("its heat is the same from any first guess", () => {
  for (const { suns, shone, inner } of STARS) {
    for (const surface of [1, 1e3, 1e5]) {
      const warmth = warmthOf(suns * SUN_MASS, 0, DRIVE.stirring, 10 * inner);
      const heats = [10, 100, 1000, 3000].map((guess) => midHeatOf(warmth, shone, surface, guess));
      near(Math.max(...heats) / Math.min(...heats), 1, 1e-6, `${suns} Suns, ${surface}`);
    }
  }
});

test("where its grains evaporate its heat is the same from any first guess too", () => {
  const warmth = warmthOf(SUN_MASS, 0, DRIVE.stirring, AU / 10);
  for (let surface = 1500; surface < 6000; surface *= 1.1) {
    const heats = [100, 800, 850, 900, 1300, 2000].map((guess) =>
      midHeatOf(warmth, SUNLIGHT, surface, guess),
    );
    near(Math.max(...heats) / Math.min(...heats), 1, 1e-4, `${surface}`);
  }
});

test("away from its star a disk with no gas and no light is as cold as its cloud", () => {
  for (const orbit of [3 * AU, 30 * AU, 1e4 * AU]) {
    near(heatAt(1, DARK, orbit, 0), SHONE.cloud, 0.6, `${orbit / AU} AU`);
  }
});

test("its own gas alone warms it as Liu and others 2019 have it, within a twentieth", () => {
  const { heat } = fedAt(1, DARK, AU, 1e-8 * RATE, 0, 1e-2);
  near(heat / 280, 1, 0.05, "at 1 AU, their equation 9");
  const turned = fedAt(0.5, DARK, 2 * AU, 4e-8 * RATE, 0.3, 3e-3).heat;
  const theirs = 2 * 0.5 ** (3 / 8) * 0.3 ** -0.25 * 10 ** (0.3 / 4) * 2 ** (-9 / 8);
  near(turned / heat / theirs, 1, 0.01, "by its rate, star, viscosity, metals and place");
});

test("the light of its star alone warms it by the powers of a flared disk between the light on a flat one and the cloud", () => {
  const lit = (orbit: number, shone = SUNLIGHT) => heatAt(1, shone, orbit * AU, 0);
  const fallAt = (orbit: number, shone = SUNLIGHT) =>
    -Math.log(lit(orbit * 1.01, shone) / lit(orbit / 1.01, shone)) / (2 * Math.log(1.01));
  near(lit(1), 98, 0.5, "round a Sun at 1 AU");
  near(lit(3), 57, 0.5, "round a Sun at 3 AU");
  near(fallAt(1, { ...SUNLIGHT, grazing: 0 }), 3 / 7, 0.01, "flared alone");
  assert.ok(fallAt(0.05) > 0.65, "flat near the star");
  assert.ok(fallAt(1000) < 0.05, "its cloud far out");
});

const MEASURED: [string, number, number, number, number, number][] = [
  ["TW Hya, by Zhang and others 2017", 0.34, 0.81, 5, 48, 58],
  ["TW Hya, by Zhang and others 2017", 0.34, 0.81, 20.5, 25, 30],
  ["HD 163296, by Flaherty and others 2015 and 2017 and Isella 2016", 17, 2.04, 100, 19, 24],
  ["the gas of the Flying Saucer, by Guilloteau and others 2025", 0.1, 0.57, 100, 10, 10],
  ["Oph 163131, by Flores and others 2021", 0.96, 1.2, 150, 0, 21],
  ["DM Tau, by Galloway-Sprietsma and others 2025", 0.14, 0.55, 100, 0, 23],
  ["V4046 Sgr, by Galloway-Sprietsma and others 2025", 0.86, 1.74, 100, 0, 28],
  ["IM Lup, by Law and others 2021", 2.33, 0.95, 100, 0, 25],
  ["AS 209, by Law and others 2021", 1.41, 0.83, 100, 0, 25],
];

test("the middle of the disks whose heat is measured or bounded there is as warm as light makes it, within half again", () => {
  for (const [name, light, suns, orbit, least, most] of MEASURED) {
    const glow = light * SUN_GLOW;
    const heat = heatAt(suns, { glow, grazing: glow * SUN_RADIUS }, orbit * AU, 0);
    const told = `${name}, at ${orbit} AU: ${heat} K for ${least} to ${most}`;
    assert.ok(heat > least / HALF_AGAIN && heat < most * HALF_AGAIN, told);
  }
});

test("its gas is warmed through evaporating grains near its edge, as Bell and Lin give them", () => {
  const edge = 1.1 * corotationOf(SUN_MASS);
  const fed = 1e-8 * RATE * 1.1 ** TORQUE.rise * (1 - 1.1 ** -TORQUE.order);
  const { heat, surface } = fedAt(1, SUNLIGHT, edge, fed, 0, DRIVE.stirring);
  const density = (surface * turnAt(1, edge)) / Math.sqrt(2 * Math.PI * soundOf(heat));
  assert.ok(gasOpacityOf(heat, density, 0) < opacityOf(heat, 0), "past the grains");
  const rich = fedAt(1, SUNLIGHT, edge, fed, 0.5, DRIVE.stirring);
  near(rich.heat / heat, 1, 1e-4, "at the dust of NGPPS");
  near(heat / 1250, 1, 0.2, "Ogihara and others at the inner edge");
  assert.ok(heat < 1400, `no hotter than silicates sublimate: ${heat}`);
});

test("its gas is as opaque as its grains until they evaporate, then as Bell and Lin give it", () => {
  const density = 1e-6;
  assert.equal(gasOpacityOf(800, density, 0.3), opacityOf(800, 0.3));
  const evaporated = 0.1 * 2e81 * (density / 1000) * 1400 ** -24;
  near(gasOpacityOf(1400, density, 0.3) / evaporated, 1, 1e-9, "their fourth law");
  assert.ok(gasOpacityOf(1400, density, 0) < 1e-4 * opacityOf(1400, 0), "past the grains");
});

test("its height is near that of the disks of Bitsch and others around a young Sun", () => {
  const { radius } = lifeIn(SUN_MASS, 0, 1e6 * YEAR);
  const read: [number, number, number[]][] = [
    [1e-7, 1.47, [0.048, 0.054, 0.052, 0.056, 0.062]],
    [3.5e-8, 1.31, [0.045, 0.045, 0.045, 0.051, 0.06]],
    [1.75e-8, 1.16, [0.04, 0.041, 0.041, 0.049, 0.059]],
    [8.75e-9, 0.98, [0.029, 0.03, 0.043, 0.048, 0.055]],
    [4.375e-9, 0.8, [0.026, 0.026, 0.036, 0.045, 0.054]],
  ];
  for (const [rate, light, heights] of read) {
    const glow = light * SUN_GLOW;
    const shone = { glow, grazing: glow * radius };
    for (const [at, au] of [1, 5, 10, 20, 40].entries()) {
      const { heat } = fedAt(1, shone, au * AU, rate * RATE, 0, 0.0054);
      const ratio = heightOf(heat, au * AU, SUN_MASS) / heights[at];
      assert.ok(ratio > 1 / HALF_AGAIN && ratio < HALF_AGAIN, `${rate} at ${au} AU: ${ratio}`);
    }
  }
});

test("a lone star grazes a flat disk by its light and its radius", () => {
  const { glow, radius } = lifeIn(SUN_MASS, 0, 3e6 * YEAR);
  near(loneWindingOf(SUN_MASS).grazing(3e6 * YEAR) / (glow * radius), 1, 1e-12, "a young Sun");
});
