import assert from "node:assert/strict";
import { test } from "node:test";
import { lifeIn } from "../src/metals.ts";
import { bornOf, deviateOf, innerWindOf } from "../src/nebula.ts";
import { ASTRONOMICAL_UNIT, DAY, SUN_MASS, YEAR } from "../src/physics.ts";
import { corotationOf, viscousOf } from "../src/viscous.ts";

const MEGAYEAR = 1e6 * YEAR;
const AU = ASTRONOMICAL_UNIT;

const shining = (suns: number) => {
  const mass = suns * SUN_MASS;
  const life = (time: number) => lifeIn(mass, 0, Math.max(time, 1e4 * YEAR));
  return {
    mass,
    glow: (time: number) => life(time).glow,
    radius: (time: number) => life(time).radius,
  };
};
const sun = shining(1);

const cumulativeOf = (deviate: number) => {
  const part = 1 / (1 + 0.3275911 * Math.abs(deviate / Math.SQRT2));
  const tail =
    ((((1.061405429 * part - 1.453152027) * part + 1.421413741) * part - 0.284496736) * part +
      0.254829592) *
    part *
    Math.exp(-(deviate ** 2) / 2);
  return deviate < 0 ? tail / 2 : 1 - tail / 2;
};
const boundedOf = (luck: number, mean: number, spread: number, least: number, most: number) => {
  const [low, high] = [least, most].map((edge) => cumulativeOf((edge - mean) / spread));
  return mean + spread * deviateOf(low + luck * (high - low));
};

test("Suns drawn as NGPPS draws them keep their gas as long as in NGPPS II", () => {
  const read: [number, number][] = [
    [1, 1],
    [1.5, 0.995],
    [2, 0.917],
    [2.5, 0.784],
    [3, 0.624],
    [3.5, 0.486],
    [4, 0.356],
    [4.5, 0.276],
    [5, 0.203],
    [5.5, 0.15],
    [6, 0.11],
    [6.5, 0.081],
    [7, 0.059],
  ];
  const side = 15;
  const ends: number[] = [];
  for (let row = 0; row < side; row++) {
    for (let column = 0; column < side; column++) {
      const share =
        10 ** boundedOf((row + 0.5) / side, -1.49, 0.35, Math.log10(4e-3), Math.log10(0.16));
      const wind = (10 ** (-6 + 0.5 * deviateOf((column + 0.5) / side)) * SUN_MASS) / YEAR;
      const turn =
        10 **
        boundedOf(
          ((row * side + column) * 0.6180339887) % 1,
          0.67617866,
          0.3056733,
          Math.log10(0.77),
          3,
        );
      const disk = viscousOf(sun, {
        gas: share * SUN_MASS,
        radius: 10 * AU * (share / 2e-3) ** (1 / 1.6),
        wind,
        inner: corotationOf(SUN_MASS, turn * DAY),
        metals: 0,
        profile: "cut",
      });
      ends.push(disk.end);
    }
  }
  for (const [age, wanted] of read) {
    const kept = ends.filter((end) => end > age * MEGAYEAR).length / ends.length;
    assert.ok(kept > wanted / 1.5 && kept < wanted * 1.5, `${age}: ${kept}, not ${wanted}`);
  }
});

test("the example disk of NGPPS I lives as long as theirs", () => {
  const disk = viscousOf(sun, {
    gas: 0.039 * SUN_MASS,
    radius: 66.5 * AU,
    wind: (6.42e-7 * SUN_MASS) / YEAR,
    inner: 0.091 * AU,
    metals: 0,
    profile: "cut",
  });
  assert.ok(disk.ended);
  const ratio = disk.end / (5.3 * MEGAYEAR);
  assert.ok(ratio > 1 / 1.5 && ratio < 1.5, `${disk.end / MEGAYEAR}`);
});

test("the gas a disk is born with is kept, falls onto its star, is blown away or spreads out", () => {
  const disk = viscousOf(sun, {
    gas: bornOf(SUN_MASS, 0.5),
    radius: 37 * AU,
    wind: (1e-6 * SUN_MASS) / YEAR,
    inner: corotationOf(SUN_MASS),
    metals: 0,
    profile: "similar",
  });
  const sum = disk.left + disk.fallen + disk.blown + disk.escaped;
  assert.ok(Math.abs(sum / disk.mass - 1) < 1e-9, `${sum / disk.mass}`);
  assert.ok(disk.fallen > 0.1 * disk.mass && disk.blown > 0.1 * disk.mass);
  assert.equal(disk.massAt(disk.end), 0);
  assert.ok(disk.massAt(MEGAYEAR) < disk.mass && disk.massAt(MEGAYEAR) > 0);
  assert.ok(disk.feedAt(2 * MEGAYEAR) < disk.feedAt(MEGAYEAR));
});

test("its own wind grows as the mass of its star to the 0.75, from the light NGPPS gives it", () => {
  const rate = (suns: number) => innerWindOf(suns * SUN_MASS) / (SUN_MASS / YEAR);
  assert.ok(Math.abs(rate(1) / 3.7e-10 - 1) < 1e-12);
  assert.ok(Math.abs(rate(0.1) / rate(1) - 0.1 ** 0.75) < 1e-12);
});

test("a disk's life hardly follows the radius it is born with, as its wind meets the edge it spreads to", () => {
  const lives = [15, 37, 100].map(
    (radius) =>
      viscousOf(sun, {
        gas: bornOf(SUN_MASS, 0.5),
        radius: radius * AU,
        wind: (1e-6 * SUN_MASS) / YEAR,
        inner: corotationOf(SUN_MASS),
        metals: 0,
        profile: "similar",
      }).end,
  );
  assert.ok(
    Math.max(...lives) / Math.min(...lives) < 1.5,
    `${lives.map((life) => life / MEGAYEAR)}`,
  );
});
