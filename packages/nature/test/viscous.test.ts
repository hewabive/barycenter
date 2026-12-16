import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import { bornOf, corotationOf, gasDiskOf, SELF_LIFE } from "../src/nebula.ts";
import { ASTRONOMICAL_UNIT, BOLTZMANN, DALTON, GRAVITY, SUN_MASS, YEAR } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { viscousDiskOf, viscousOf } from "../src/viscous.ts";
import { farHoleOf } from "../src/winds.ts";

const MEGAYEAR = 1e6 * YEAR;
const AU = ASTRONOMICAL_UNIT;
const RATE = SUN_MASS / YEAR;
const HALF_AGAIN = 1.5;
const SWEPT_FIT = 1.64;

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

test("single disks as Picogna and Ercolano 2026 run them live as long as theirs, within half again", () => {
  const glowing = { ...sun, xray: () => 2.29e30 * 1e-7, ionizing: () => 0, far: () => 0 };
  for (const [reach, theirs] of [
    [5, 2.65],
    [20, 4.11],
    [80, 4.22],
  ]) {
    const disk = viscousOf(glowing, {
      gas: 0.01 * SUN_MASS,
      radius: reach * AU,
      light: 1,
      inner: corotationOf(SUN_MASS),
      metals: 0,
      profile: "similar",
      viscosity: 1e-3,
    });
    assert.ok(disk.ended);
    const ratio = disk.end / (theirs * MEGAYEAR);
    assert.ok(ratio > 1 / HALF_AGAIN && ratio < HALF_AGAIN, `${reach} AU: ${disk.end / MEGAYEAR}`);
  }
});

test("the solver of one dimension lives the example disk of NGPPS I as long as their run, under their own winds", () => {
  const reach = 1000 * AU;
  const hole = farHoleOf(SUN_MASS);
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

test("the closed form ends a disk within 1.64 times the level of one dimension, on the root mean square of the logarithm", () => {
  const random = createRandom(11);
  const born = () => {
    const luck = 3.954 * random.next();
    return luck < 3.008
      ? (2.1335 - 0.3 * luck) ** (-1 / 0.3)
      : (2.4623 - 2.6 * (luck - 3.008)) ** (-1 / 1.3);
  };
  let sum = 0;
  const count = 1000;
  for (let seed = 0; seed < count; seed++) {
    const star = shining(Math.max(0.1, Math.min(3, born())));
    const cloud = cloudOf(seed + 1);
    const luck = random.next();
    const closed = gasDiskOf(star, cloud, luck, 0.5).end;
    const level = Math.min(SELF_LIFE, viscousDiskOf(star, cloud, luck, 0.5).end);
    sum += Math.log10(closed / level) ** 2;
  }
  const spread = Math.sqrt(sum / count);
  assert.ok(spread < Math.log10(SWEPT_FIT), `${10 ** spread} times`);
});
