import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import { bornOf, corotationOf, type GasDisk, gasDiskOf, SELF_LIFE } from "../src/nebula.ts";
import { ASTRONOMICAL_UNIT, BOLTZMANN, DALTON, GRAVITY, SUN_MASS, YEAR } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { type ViscousDisk, viscousDiskOf, viscousOf } from "../src/viscous.ts";

const MEGAYEAR = 1e6 * YEAR;
const AU = ASTRONOMICAL_UNIT;
const RATE = SUN_MASS / YEAR;
const HALF_AGAIN = 1.5;
const SWEPT_FIT = 1.64;
const FED_FIT = 1.7;
const HELD_FIT = 1.6;
const SPREAD_KEPT = 0.85;

const shining = (suns: number) => {
  const mass = suns * SUN_MASS;
  const life = (time: number) => lifeIn(mass, 0, Math.max(time, 1e4 * YEAR));
  return {
    mass,
    glow: (time: number) => life(time).glow,
    radius: (time: number) => life(time).radius,
    ...loneWindingOf(mass),
  };
};
const sun = shining(1);

const MISSED: [number, number, string][] = [
  [
    5,
    1,
    "issue #100: from 5 AU the disk lives 3.97 million years against 2.64, a hair over half again",
  ],
  [
    80,
    100,
    "issue #100: from 80 AU in 100 Habing the disk lives 2.7 million years against 4.3, as its last gas is that far out, which the light takes, and theirs is that near the star",
  ],
];

test("single disks as Picogna and Ercolano 2026 run them live as long as theirs in the light of each cluster they try, within half again", async (t) => {
  const glowing = { ...sun, xray: () => 2.29e30 * 1e-7, ionizing: () => 0, far: () => 0 };
  const lights = [0, 1, 10, 100];
  for (const [reach, ...theirs] of [
    [5, 2.65, 2.64, 2.64, 2.68],
    [20, 4.11, 4.11, 4.12, 4.18],
    [80, 4.22, 4.22, 4.26, 4.31],
  ]) {
    for (const [at, light] of lights.entries()) {
      const todo = MISSED.find(([orbit, lit]) => orbit === reach && lit === light)?.[2];
      await t.test(`from ${reach} AU in ${light} Habing`, { todo }, () => {
        const disk = viscousOf(glowing, {
          gas: 0.01 * SUN_MASS,
          radius: reach * AU,
          light,
          inner: corotationOf(SUN_MASS),
          metals: 0,
          profile: "similar",
          viscosity: 1e-3,
          thinnest: 0.1,
        });
        assert.ok(disk.ended);
        const ratio = disk.end / (theirs[at] * MEGAYEAR);
        assert.ok(ratio > 1 / HALF_AGAIN && ratio < HALF_AGAIN, `${disk.end / MEGAYEAR}`);
      });
    }
  }
});

test("the solver of one dimension lives the example disk of NGPPS I as long as their run, under their own winds", () => {
  const reach = 1000 * AU;
  const hole = (0.14 * GRAVITY * SUN_MASS * 1.35 * DALTON) / (BOLTZMANN * 1000);
  const ionized = (0.14 * GRAVITY * SUN_MASS * 0.68 * DALTON) / (BOLTZMANN * 1e4);
  const [outer, inner] = [6.42e-7 * RATE, 3.7e-10 * RATE];
  const disk = viscousOf(sun, {
    gas: 0.039 * SUN_MASS,
    radius: 66.5 * AU,
    light: 0,
    inner: 0.091 * AU,
    metals: 0,
    profile: "cut",
    viscosity: 2e-3,
    sink: (orbit) =>
      (orbit >= hole ? outer / (Math.PI * (reach * reach - hole * hole)) : 0) +
      (orbit >= ionized
        ? (inner / (4 * Math.PI * ionized * ionized)) * (orbit / ionized) ** -2.5
        : 0),
  });
  assert.ok(disk.ended);
  const ratio = disk.end / (5.3 * MEGAYEAR);
  assert.ok(ratio > 1 / HALF_AGAIN && ratio < HALF_AGAIN, `${disk.end / MEGAYEAR}`);
});

test("the gas a disk is born with is kept, falls onto its star, is blown away or spreads out", () => {
  const disk = viscousOf(sun, {
    gas: bornOf(SUN_MASS, 0.5),
    radius: 10 * AU,
    light: 3000,
    inner: corotationOf(SUN_MASS),
    metals: 0,
    profile: "similar",
  });
  const sum = disk.left + disk.fallen + disk.blown + disk.escaped;
  assert.ok(Math.abs(sum / disk.mass - 1) < 1e-9, `${sum / disk.mass}`);
  assert.ok(disk.fallen > 0.1 * disk.mass && disk.blown > 0.1 * disk.mass);
  assert.equal(disk.massAt(disk.end), 0);
  assert.ok(disk.massAt(MEGAYEAR) < disk.mass && disk.massAt(MEGAYEAR) > 0);
  assert.ok(disk.feedAt(1.5 * MEGAYEAR) < disk.feedAt(MEGAYEAR));
});

test("a disk's life hardly follows the radius it is born with under a bright cluster, as its wind meets the edge it spreads to", () => {
  const lives = [10, 37, 100].map(
    (radius) =>
      viscousOf(sun, {
        gas: bornOf(SUN_MASS, 0.5),
        radius: radius * AU,
        light: 3000,
        inner: corotationOf(SUN_MASS),
        metals: 0,
        profile: "similar",
      }).end,
  );
  assert.ok(
    Math.max(...lives) / Math.min(...lives) < HALF_AGAIN,
    `${lives.map((life) => life / MEGAYEAR)}`,
  );
});

const paired = (() => {
  const random = createRandom(11);
  const born = () => {
    const luck = 3.954 * random.next();
    return luck < 3.008
      ? (2.1335 - 0.3 * luck) ** (-1 / 0.3)
      : (2.4623 - 2.6 * (luck - 3.008)) ** (-1 / 1.3);
  };
  let made: { closed: GasDisk; level: ViscousDisk }[] | undefined;
  return () => {
    made ??= Array.from({ length: 1500 }, (_, seed) => {
      const star = shining(Math.max(0.1, Math.min(3, born())));
      const cloud = cloudOf(seed + 1);
      const luck = random.next();
      return {
        closed: gasDiskOf(star, cloud, luck, 0.5),
        level: viscousDiskOf(star, cloud, luck, 0.5),
      };
    });
    return made;
  };
})();
const middleOf = (values: number[]) =>
  [...values].sort((left, right) => left - right)[Math.floor(values.length / 2)];
const pairedLogs = (
  read: (disk: { feedAt(time: number): number; massAt(time: number): number }) => number,
) =>
  paired().flatMap(({ closed, level }) => {
    const [ours, theirs] = [read(closed), read(level)];
    return ours > 0 && theirs > 0 ? [Math.log10(ours / theirs)] : [];
  });

test("the closed form ends a disk within 1.64 times the level of one dimension, on the root mean square of the logarithm", () => {
  let sum = 0;
  for (const { closed, level } of paired()) {
    sum += Math.log10(closed.end / Math.min(SELF_LIFE, level.end)) ** 2;
  }
  const spread = Math.sqrt(sum / paired().length);
  assert.ok(spread < Math.log10(SWEPT_FIT), `${10 ** spread} times`);
});

test("the closed form ends a disk its own star blows nothing from as the level of one dimension does, when its gas is gone", () => {
  const random = createRandom(29);
  const dark = { xray: () => 0, ionizing: () => 0, far: () => 0 };
  let sum = 0;
  const count = 100;
  for (let seed = 1; seed <= count; seed++) {
    const star = { ...shining(0.1 + 0.2 * random.next()), ...dark };
    const luck = random.next();
    const [closed, level] = [gasDiskOf, viscousDiskOf].map(
      (made) => made(star, cloudOf(seed), luck, 0.5).end,
    );
    sum += Math.log10(closed / Math.min(SELF_LIFE, level)) ** 2;
  }
  const spread = Math.sqrt(sum / count);
  assert.ok(spread < Math.log10(SWEPT_FIT), `${10 ** spread} times`);
});

test("a light star's disk that its cloud hid ends in closed form as in one dimension, within a quarter on the median, as the cluster takes only the gas the star has left", () => {
  const random = createRandom(31);
  for (const [suns, light] of [
    [0.1, 100],
    [0.24, 475],
  ]) {
    const star = shining(suns);
    const logs = Array.from({ length: 40 }, (_, seed) => {
      const drawn = cloudOf(seed + 1);
      const cloud = { ...drawn, crowd: { ...drawn.crowd, light } };
      const luck = random.next();
      const [closed, level] = [gasDiskOf, viscousDiskOf].map(
        (made) => made(star, cloud, luck, 0.5).end,
      );
      return Math.log(closed / level);
    });
    const ratio = Math.exp(middleOf(logs));
    assert.ok(ratio > 0.8 && ratio < 1.25, `${suns} Suns in ${light} Habing: ${ratio}`);
  }
});

test("what the closed form feeds its star at a million years is within 1.7 times the level of one dimension on the median, as its winds starve it", () => {
  const ratios = pairedLogs((disk) => disk.feedAt(MEGAYEAR));
  assert.ok(ratios.length > 400, `${ratios.length}`);
  const ratio = 10 ** middleOf(ratios);
  assert.ok(ratio < FED_FIT && ratio > 1 / FED_FIT, `${ratio} times`);
});

test("what the closed form holds at two million years is within 1.6 times the level of one dimension on the median, as its winds take it", () => {
  const ratios = pairedLogs((disk) => disk.massAt(2 * MEGAYEAR));
  assert.ok(ratios.length > 200, `${ratios.length}`);
  const ratio = 10 ** middleOf(ratios);
  assert.ok(ratio < HELD_FIT && ratio > 1 / HELD_FIT, `${ratio} times`);
});

test("what the closed form feeds stars at a million years spreads at least 0.85 as wide as the level of one dimension, from the 16th to the 84th percentile", () => {
  const widthOf = (feeds: number[]) => {
    const sorted = feeds
      .filter((feed) => feed > 0)
      .map(Math.log10)
      .sort((left, right) => left - right);
    return sorted[Math.floor(0.84 * sorted.length)] - sorted[Math.floor(0.16 * sorted.length)];
  };
  const ours = widthOf(paired().map(({ closed }) => closed.feedAt(MEGAYEAR)));
  const theirs = widthOf(paired().map(({ level }) => level.feedAt(MEGAYEAR)));
  assert.ok(ours > SPREAD_KEPT * theirs, `${ours / theirs} of its width`);
});
