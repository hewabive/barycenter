import assert from "node:assert/strict";
import { test } from "node:test";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import {
  faceOf,
  gasOpacityOf,
  midHeatOf,
  opacityOf,
  raisedOf,
  SHONE,
  type Shone,
  VEIL,
  warmthOf,
} from "../src/midplane.ts";
import { corotationOf, heightOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_GLOW,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import { missesOf } from "../src/solve.ts";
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

interface Dusty {
  suns: number;
  light: number;
  radius: number;
  gas: (au: number) => number;
}

const facedAt = ({ suns, light, radius, gas }: Dusty, au: number, share = VEIL.share) => {
  const [orbit, glow] = [au * AU, light * SUN_GLOW];
  const shone = { glow, grazing: glow * radius * SUN_RADIUS };
  const warmth = warmthOf(suns * SUN_MASS, 0, DRIVE.warming, orbit);
  const veil = {
    depth: VEIL.opacity * share * gas(au),
    rise: Math.log(gas(au * 1.01) / gas(au / 1.01)) / (2 * Math.log(1.01)),
  };
  let heat = 100;
  let [slim, face] = [0, { height: 0, flare: 0 }];
  for (let round = 0; round < 60; round++) {
    slim = heightOf(heat, orbit, suns * SUN_MASS);
    face = faceOf(veil, (VEIL.ring * radius * SUN_RADIUS) / orbit, slim);
    heat = midHeatOf(warmth, shone, 0, heat, 0, (face.height * face.flare) / SHONE.flare);
  }
  return { ...face, heat, stands: face.height * slim };
};
const spreadTo = (earths: number, reach: number) => (au: number) =>
  ((100 * earths * EARTH_MASS) / (2 * Math.PI * (reach * AU) ** 2)) *
  (reach / au) *
  Math.exp(-au / reach);
const HYDRA = {
  suns: 0.81,
  light: 0.34,
  radius: 1.1,
  gas: (au: number) => 130 * (au / 20.5) ** -0.9,
};
const FLOCK = { suns: 1, light: 1.92, radius: 2.6, gas: (au: number) => 6750 / au };
const HERBIG = {
  suns: 2.04,
  light: 17,
  radius: 1.6,
  gas: spreadTo((0.09 * SUN_MASS) / EARTH_MASS / 100, 194),
};

const LAMINAR = [
  { orbit: 1, surface: 17_000, rate: 1.37e-7, freed: 91, rubbed: 330, lit: 105 },
  { orbit: 1, surface: 17_000, rate: 3.23e-8, freed: 12, rubbed: 229, lit: 105 },
  { orbit: 1, surface: 170_000, rate: 8.2e-7, freed: 135, rubbed: 911, lit: 106 },
  { orbit: 1, surface: 170_000, rate: 1.3e-7, freed: 32, rubbed: 573, lit: 105 },
  { orbit: 1, surface: 1700, rate: 2.12e-8, freed: 56, rubbed: 124, lit: 105 },
  { orbit: 1, surface: 1700, rate: 6.48e-9, freed: 20, rubbed: 92, lit: 105 },
  { orbit: 2, surface: 6010, rate: 9.6e-8, freed: 51, rubbed: 140, lit: 78 },
  { orbit: 2, surface: 6010, rate: 9.64e-8, freed: 33, rubbed: 140, lit: 77 },
  { orbit: 0.5, surface: 48_080, rate: 2.07e-7, freed: 162, rubbed: 793, lit: 146 },
  { orbit: 0.5, surface: 48_080, rate: 3.93e-8, freed: 27, rubbed: 524, lit: 146 },
];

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

test("what a calm disk frees by its fall leaves its middle as cold as light makes it, as Mori and others 2019 find in their table 2, and friction at the same rates would heat it as theirs does", () => {
  const grains = Math.log10(0.005 / opacityOf(1, 0));
  for (const { orbit, surface, rate, freed, rubbed, lit } of LAMINAR) {
    const label = `${orbit} AU, ${surface} kg/m², ${rate} Suns a year`;
    const turn = turnAt(1, orbit * AU);
    const moved = (rate * RATE * turn) / (3 * Math.PI * surface);
    let heat = 100;
    for (let round = 0; round < 80; round++) {
      const warmth = warmthOf(
        SUN_MASS,
        grains - Math.log10(heat),
        moved / soundOf(heat),
        orbit * AU,
      );
      heat = Math.sqrt(heat * midHeatOf(warmth, DARK, surface, heat));
    }
    assert.ok(heat > rubbed && heat < 1.2 * rubbed, `${label}: ${heat} by friction, ${rubbed}`);
    const whole = (freed ** 4 + lit ** 4) ** (1 / 4);
    const gas = (au: number) => surface * (au / orbit) ** -1.5;
    const laid = facedAt({ suns: 1, light: 1, radius: 1, gas }, orbit).heat;
    const told = `${label}: ${laid}, theirs ${whole}`;
    assert.ok(laid > whole / HALF_AGAIN && laid < whole * HALF_AGAIN, told);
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

test("its lit face stands where the starlight that grazes it is spent in the small dust above, as Dullemond and others 2001 ask in their equation A9", () => {
  for (const depth of [1, 30, 1e3, 1e5]) {
    for (const rise of [-2, -1, 0]) {
      for (const slim of [0.02, 0.05, 0.1]) {
        const { height, flare } = faceOf({ depth, rise }, 1e-3, slim);
        const step = 1e-3;
        let above = 0;
        for (let at = height + step / 2; at < height + 12; at += step) {
          above += (depth * step * Math.exp(-(at ** 2) / 2)) / Math.sqrt(2 * Math.PI);
        }
        const label = `${depth}, ${rise}, ${slim}`;
        near(above / (1e-3 + flare * height * slim), 1, 0.05, `spent above ${height}: ${label}`);
      }
    }
  }
});

test("its lit face stands at one height whatever height it had before", () => {
  for (const depth of [1e-3, 0.01, 1, 1e3, 1e6]) {
    for (const rise of [-12, -5, -1, 1]) {
      for (const slim of [0.01, 0.1, 0.4]) {
        const veil = { depth, rise };
        const plain = faceOf(veil, 1e-5, slim);
        for (const before of [1e-300, 6.6e-11, 1e-9, 1e-3, 0.3, 6, 11.9]) {
          const { made, misses } = missesOf(() => faceOf(veil, 1e-5, slim, before));
          const label = `${depth}, ${rise}, ${slim} from ${before}`;
          assert.equal(misses.size, 0, label);
          assert.ok(Math.abs(made.height - plain.height) < 1e-8, `${made.height}: ${label}`);
        }
      }
    }
  }
});

test("the rise of its lit face told in place is that of the face itself, within 0.04 where its gas thins as its distance", () => {
  for (const disk of [HYDRA, FLOCK]) {
    for (const au of [0.5, 1, 3, 10, 30]) {
      const [near, here, far] = [au / 1.1, au, au * 1.1].map((at) => facedAt(disk, at));
      const rise = Math.log(far.stands / near.stands) / (2 * Math.log(1.1));
      assert.ok(Math.abs(rise - here.flare) < 0.04, `${au} AU: ${here.flare} told, ${rise} seen`);
    }
  }
});

test("by its own gas and small dust the middle of three disks is as warm as it is measured or worked out in full, within half again", () => {
  for (const [name, disk, au, least, most] of [
    ["TW Hya, by Zhang and others 2017", HYDRA, 5, 48, 58],
    ["TW Hya, by Zhang and others 2017", HYDRA, 20.5, 25, 30],
    ["HD 163296, by Flaherty and others 2015 and 2017", HERBIG, 100, 19, 24],
    ["the disk of Flock and others 2019", FLOCK, 1, 201, 201],
    ["the disk of Flock and others 2019", FLOCK, 10, 63.6, 63.6],
  ] as const) {
    const { heat } = facedAt(disk, au);
    const told = `${name}, at ${au} AU: ${heat} K for ${least} to ${most}`;
    assert.ok(heat > least / HALF_AGAIN && heat < most * HALF_AGAIN, told);
  }
});

test("the lit face of four disks stands as high as Avenhaus and others 2018 see it inside 125 AU, within half again", () => {
  for (const [name, suns, light, radius, earths, au, seen] of [
    ["RXJ 1615", 0.8, 0.99, 1.7, 72, 44, 0.148],
    ["PDS 66", 1.4, 1.36, 1.5, 43, 85, 0.139],
    ["IM Lup", 0.7, 1.56, 2.6, 121, 92, 0.18],
    ["MY Lup", 1.3, 1.35, 1.4, 27, 121, 0.21],
  ] as const) {
    const { stands } = facedAt({ suns, light, radius, gas: spreadTo(earths, 100) }, au);
    const told = `${name}, at ${au} AU: ${stands} for ${seen}`;
    assert.ok(stands > seen / HALF_AGAIN && stands < seen * HALF_AGAIN, told);
  }
});

test("a disk that has lost its small dust takes less light", () => {
  const heats = [1e-2, 1e-3, 1e-4, 1e-5].map((share) => facedAt(FLOCK, 3, share).heat);
  assert.deepEqual(
    heats,
    heats.toSorted((one, two) => two - one),
  );
});

test("the light it takes is read back from its heat", () => {
  const warmth = warmthOf(SUN_MASS, 0, DRIVE.stirring, AU);
  for (const raised of [0.5, 1, 3]) {
    const heat = midHeatOf(warmth, SUNLIGHT, 1000, 100, 0, raised);
    near(raisedOf(warmth, SUNLIGHT, 1000, heat) / raised, 1, 1e-3, `${raised}`);
  }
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
