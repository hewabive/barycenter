import assert from "node:assert/strict";
import { test } from "node:test";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import {
  faceOf,
  midHeatOf,
  raisedOf,
  SHONE,
  type Shone,
  VEIL,
  type Warmth,
  warmthOf,
} from "../src/midplane.ts";
import { corotationOf, heightOf } from "../src/nebula.ts";
import { freshOf, type Opaque, opaqueOf, plainSharesOf } from "../src/opacity.ts";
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

const freshAt = (suns: number, orbit: number, metals = 0) =>
  opaqueOf(freshOf(plainSharesOf(metals), turnAt(suns, orbit)));
const evenOf =
  (opacity: number): Opaque =>
  () => ({ opacity, climb: 0 });
const liuOf =
  (metals: number): Opaque =>
  (heat) => ({ opacity: 1e-3 * heat * 10 ** metals, climb: 1 });

const heatAt = (suns: number, shone: Shone, orbit: number, surface: number, metals = 0) =>
  midHeatOf(
    warmthOf(suns * SUN_MASS, DRIVE.stirring, orbit),
    shone,
    surface,
    freshAt(suns, orbit, metals),
  );

const fedAt = (
  suns: number,
  shone: Shone,
  orbit: number,
  rate: number,
  opaque: Opaque,
  stirring: number,
) => {
  const warmth = warmthOf(suns * SUN_MASS, stirring, orbit);
  let heat = 100;
  let surface = 0;
  for (let round = 0; round < 200; round++) {
    surface = (rate * turnAt(suns, orbit)) / (3 * Math.PI * stirring * soundOf(heat));
    heat = Math.sqrt(heat * midHeatOf(warmth, shone, surface, opaque, heat));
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
  const warmth = warmthOf(suns * SUN_MASS, DRIVE.warming, orbit);
  const veil = {
    depth: VEIL.opacity * share * gas(au),
    rise: Math.log(gas(au * 1.01) / gas(au / 1.01)) / (2 * Math.log(1.01)),
  };
  let heat = 100;
  let [slim, face] = [0, { height: 0, flare: 0 }];
  for (let round = 0; round < 60; round++) {
    slim = heightOf(heat, orbit, suns * SUN_MASS);
    face = faceOf(veil, (VEIL.ring * radius * SUN_RADIUS) / orbit, slim);
    const raised = (face.height * face.flare) / SHONE.flare;
    heat = midHeatOf(warmth, shone, 0, evenOf(1), heat, 0, raised);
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
        const { opacity } = freshAt(suns, orbit, 0.2)(heat, surface);
        const freed = (9 / 4) * surface * DRIVE.stirring * soundOf(heat) * turn;
        const landing = 4 * Math.PI * orbit ** 2 * RADIATION;
        const thin = surface > 0 ? freed / (2 * 2 * 2.4 * opacity * surface) : 0;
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
  for (const { orbit, surface, rate, freed, rubbed, lit } of LAMINAR) {
    const label = `${orbit} AU, ${surface} kg/m², ${rate} Suns a year`;
    const turn = turnAt(1, orbit * AU);
    const moved = (rate * RATE * turn) / (3 * Math.PI * surface);
    let heat = 100;
    for (let round = 0; round < 80; round++) {
      const warmth = warmthOf(SUN_MASS, moved / soundOf(heat), orbit * AU);
      heat = Math.sqrt(heat * midHeatOf(warmth, DARK, surface, evenOf(0.005), heat));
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
      const warmth = warmthOf(suns * SUN_MASS, DRIVE.stirring, 10 * inner);
      const opaque = freshAt(suns, 10 * inner);
      const heats = [10, 100, 1000, 3000].map((guess) =>
        midHeatOf(warmth, shone, surface, opaque, guess),
      );
      near(Math.max(...heats) / Math.min(...heats), 1, 1e-6, `${suns} Suns, ${surface}`);
    }
  }
});

test("where its grains evaporate its heat is the same from any first guess too", () => {
  for (const orbit of [AU / 10, AU, 5 * AU]) {
    const warmth = warmthOf(SUN_MASS, DRIVE.stirring, orbit);
    for (let surface = 300; surface < 1e5; surface *= 1.1) {
      const heats = [100, 160, 800, 850, 900, 1300, 2000].map((guess) =>
        midHeatOf(warmth, SUNLIGHT, surface, freshAt(1, orbit), guess),
      );
      near(Math.max(...heats) / Math.min(...heats), 1, 1e-4, `${orbit / AU} AU, ${surface}`);
    }
  }
});

const balancedOf = (warmth: Warmth, shone: Shone, surface: number, opaque: Opaque) => {
  let [low, high] = [SHONE.cloud, 1e4];
  for (let round = 0; round < 60; round++) {
    const middle = (low + high) / 2;
    [low, high] =
      raisedOf(warmth, shone, surface, middle, opaque) < 1 ? [middle, high] : [low, middle];
  }
  return low;
};

test("where rock turns to vapor before a bright wall its heat is that found by halving alone", () => {
  for (const [orbit, stirring, metals] of [
    [AU / 20, 3e-2, 1],
    [AU / 10, 1e-3, 0],
    [3 * AU, 1e-4, 2],
  ]) {
    const warmth = warmthOf(0.3 * SUN_MASS, stirring, orbit);
    const opaque = freshAt(0.3, orbit, metals);
    const shone = { glow: SUN_GLOW, grazing: 1100 ** 4 / warmth.flat };
    for (let surface = 300; surface < 1e5; surface *= 1.02) {
      const right = balancedOf(warmth, shone, surface, opaque);
      for (const guess of [100, 1500]) {
        const label = `${orbit / AU} AU, ${surface} from ${guess}`;
        const { made, misses } = missesOf(() => midHeatOf(warmth, shone, surface, opaque, guess));
        assert.equal(misses.size, 0, label);
        near(made / right, 1, 1e-5, label);
      }
    }
  }
});

test("where the cold ices go at once no heat balances, and it stops short of that heat with them still there", () => {
  const warmth = warmthOf(0.3 * SUN_MASS, 1e-2, 30 * AU);
  const lying = freshAt(0.3, 30 * AU);
  let steps = 0;
  for (let surface = 1000; surface < 1e4; surface *= 1.01) {
    const right = balancedOf(warmth, SUNLIGHT, surface, lying);
    const [under, over] = [lying(right, surface).opacity, lying(right * 1.0001, surface).opacity];
    if (under < 1.05 * over) {
      continue;
    }
    steps++;
    for (const guess of [30, 100, right]) {
      let rounds = 0;
      const counted: Opaque = (heat, gas) => {
        rounds++;
        return lying(heat, gas);
      };
      const { made, misses } = missesOf(() => midHeatOf(warmth, SUNLIGHT, surface, counted, guess));
      const label = `${surface} from ${guess}: ${made} in ${rounds}`;
      assert.equal(misses.size, 0, label);
      assert.ok(made <= right && made > right * (1 - 2e-6), label);
      assert.ok(rounds <= 30, label);
    }
  }
  assert.ok(steps > 5, `${steps} on the step`);
});

test("away from its star a disk with no gas and no light is as cold as its cloud", () => {
  for (const orbit of [3 * AU, 30 * AU, 1e4 * AU]) {
    near(heatAt(1, DARK, orbit, 0), SHONE.cloud, 0.6, `${orbit / AU} AU`);
  }
});

test("through their opacity its own gas alone warms it as Liu and others 2019 have it, within a twentieth", () => {
  const { heat } = fedAt(1, DARK, AU, 1e-8 * RATE, liuOf(0), 1e-2);
  near(heat / 280, 1, 0.05, "at 1 AU, their equation 9");
  const turned = fedAt(0.5, DARK, 2 * AU, 4e-8 * RATE, liuOf(0.3), 3e-3).heat;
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
  const warmth = warmthOf(SUN_MASS, DRIVE.stirring, AU);
  const opaque = freshAt(1, AU);
  for (const raised of [0.5, 1, 3]) {
    const heat = midHeatOf(warmth, SUNLIGHT, 1000, opaque, 100, 0, raised);
    near(raisedOf(warmth, SUNLIGHT, 1000, heat, opaque) / raised, 1, 1e-3, `${raised}`);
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

test("near its edge its gas is no hotter than where nine tenths of its lasting rock are vapour, whatever dust it has", () => {
  const edge = 1.1 * corotationOf(SUN_MASS);
  const fed = 1e-8 * RATE * 1.1 ** TORQUE.rise * (1 - 1.1 ** -TORQUE.order);
  const [plain, rich] = [0, 0.5].map(
    (metals) => fedAt(1, SUNLIGHT, edge, fed, freshAt(1, edge, metals), DRIVE.stirring).heat,
  );
  near(rich / plain, 1, 0.03, "at the dust of NGPPS");
  near(plain / 1250, 1, 0.2, "Ogihara and others at the inner edge");
  assert.ok(plain < 1400 * 9 ** (1 / 40), `a tenth of its lasting rock is left: ${plain}`);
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
      const { heat } = fedAt(1, shone, au * AU, rate * RATE, freshAt(1, au * AU), 0.0054);
      const ratio = heightOf(heat, au * AU, SUN_MASS) / heights[at];
      assert.ok(ratio > 1 / HALF_AGAIN && ratio < HALF_AGAIN, `${rate} at ${au} AU: ${ratio}`);
    }
  }
});

test("a lone star grazes a flat disk by its light and its radius", () => {
  const { glow, radius } = lifeIn(SUN_MASS, 0, 3e6 * YEAR);
  near(loneWindingOf(SUN_MASS).grazing(3e6 * YEAR) / (glow * radius), 1, 1e-12, "a young Sun");
});
