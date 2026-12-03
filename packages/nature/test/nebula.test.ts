import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import {
  deviateOf,
  type GasDisk,
  gasDiskOf,
  MEASURED_AT,
  measuredOf,
  SELF_LIFE,
  spreadingOf,
} from "../src/nebula.ts";
import { ASTRONOMICAL_UNIT, SUN_GLOW, SUN_MASS, YEAR } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";

const MEGAYEAR = 1e6 * YEAR;
const AU = ASTRONOMICAL_UNIT;
const sunny = { mass: SUN_MASS, glow: () => SUN_GLOW };

const medianOf = (values: number[]) =>
  [...values].sort((left, right) => left - right)[Math.floor(values.length / 2)];
const quantileOf = (values: number[], share: number) =>
  [...values].sort((left, right) => left - right)[Math.floor(share * values.length)];
const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);

const random = createRandom(11);
const born = () => {
  const luck = 3.954 * random.next();
  return luck < 3.008
    ? (2.1335 - 0.3 * luck) ** (-1 / 0.3)
    : (2.4623 - 2.6 * (luck - 3.008)) ** (-1 / 1.3);
};
const disks: { suns: number; disk: GasDisk }[] = Array.from({ length: 6000 }, (_, seed) => {
  const suns = born();
  const star = { mass: suns * SUN_MASS, glow: () => SUN_GLOW };
  return { suns, disk: gasDiskOf(star, cloudOf(seed + 1), random.next()) };
});

test("the deviate of a share is that of a bell", () => {
  near(deviateOf(0.5), 0, 1e-12, "middle");
  near(deviateOf(0.841344746), 1, 1e-6, "one deviation");
  near(deviateOf(0.001349898), -3, 1e-6, "three below");
  near(deviateOf(0.99), 2.326348, 1e-6, "far above");
  near(deviateOf(0.3) + deviateOf(0.7), 0, 1e-12, "even");
});

test("disks at two million years have the masses Andrews and others measure", () => {
  const ratios = disks.map(({ suns, disk }) => {
    const stretched = 1 + MEASURED_AT / disk.spreading;
    return Math.log10(disk.mass / Math.sqrt(stretched) / (suns * SUN_MASS));
  });
  near(10 ** medianOf(ratios), 0.003, 0.0005, "median share of the star");
  assert.ok(10 ** quantileOf(ratios, 0.75) > 0.0075, "upper quartile near 1 percent");
  assert.ok(ratios.filter((ratio) => ratio >= -1).length < 0.05 * ratios.length);
  const sun = Array.from({ length: 2001 }, (_, index) =>
    Math.log10(measuredOf(SUN_MASS, (index + 0.5) / 2001) / SUN_MASS),
  );
  near(medianOf(sun), -2.5, 1e-6, "a Sun");
  near(quantileOf(sun, 0.8413) - medianOf(sun), 0.7 * 0.993, 0.02, "spread");
  assert.ok(Math.max(...sun) <= -2.5 + 2.1 + 1e-9 && Math.min(...sun) >= -2.5 - 2.1 - 1e-9);
  near(
    Math.log10(measuredOf(4 * SUN_MASS, 0.5) / measuredOf(SUN_MASS, 0.5)),
    1.1 * Math.log10(4),
    1e-9,
    "slope",
  );
});

test("the gas a disk loses falls onto its star, and its surface holds its mass", () => {
  const disk = gasDiskOf(sunny, cloudOf(5), 0.5);
  const step = disk.end / 20000;
  let fallen = 0;
  for (let time = step / 2; time < disk.end * 0.9; time += step) {
    fallen += disk.feedAt(time) * step;
  }
  const at = disk.end * 0.9 - ((disk.end * 0.9) % step);
  near((fallen + disk.massAt(at)) / disk.mass, 1, 1e-4, "kept and fallen");
  for (const time of [0, 0.3 * MEGAYEAR, 2 * MEGAYEAR]) {
    let held = 0;
    const steps = 20000;
    const far = 400 * disk.radius;
    for (let index = 0; index < steps; index++) {
      const inner = (far * index) / steps;
      const outer = (far * (index + 1)) / steps;
      const middle = (inner + outer) / 2;
      held += disk.surfaceAt(middle, time) * Math.PI * (outer ** 2 - inner ** 2);
    }
    near(held / disk.massAt(time), 1, 1e-3, `surface at ${time / MEGAYEAR} million years`);
  }
  const [young, old] = [0.2, 0.8].map((share) => disk.feedAt(share * disk.end));
  const stretched = (share: number) => 1 + (share * disk.end) / disk.spreading;
  near(old / young, (stretched(0.8) / stretched(0.2)) ** -1.5, 1e-12, "the fall of the rate");
  assert.equal(disk.massAt(disk.end), 0);
  assert.equal(disk.feedAt(disk.end), 0);
  assert.equal(disk.surfaceAt(AU, disk.end), 0);
});

test("a disk spreads in the viscous time of Winter and others", () => {
  near(spreadingOf(SUN_MASS, 40 * AU) / MEGAYEAR, 1, 1e-12, "a Sun at 40 AU");
  near(spreadingOf(4 * SUN_MASS, 160 * AU) / MEGAYEAR, 4, 1e-12, "wider and heavier");
  const disk = gasDiskOf(sunny, cloudOf(9), 0.5);
  near(disk.radius, cloudOf(9).reach, 0, "radius of the cloud");
});

test("disks end in about the times of Winter and others, and as Haisch and others count", () => {
  const ends = disks.map(({ suns, disk }) => ({ suns, end: disk.end / MEGAYEAR }));
  near(medianOf(ends.map(({ end }) => end)), 2.9, 0.6, "all stars");
  near(medianOf(ends.filter(({ suns }) => suns > 1).map(({ end }) => end)), 5.6, 1, "over a Sun");
  assert.ok(ends.every(({ end }) => end <= SELF_LIFE / MEGAYEAR));
  const light = ends.filter(({ suns }) => suns < 1);
  const kept = (age: number) => light.filter(({ end }) => end > age).length / light.length;
  for (const [age, share] of [
    [0.3, 0.85],
    [1.5, 0.8],
    [2.3, 0.65],
    [3.2, 0.52],
  ]) {
    const found = kept(age);
    assert.ok(found > share / 2 && found < Math.min(1, 2 * share), `${age}: ${found}`);
  }
});

test("a disk is warmed and stands as Ida and Lin give it", () => {
  const disk = gasDiskOf(sunny, cloudOf(3), 0.5);
  near(disk.heatAt(AU, 0), 280, 1e-9, "at 1 AU");
  near(disk.heatAt(2.7 * AU, 0), 170, 1, "at the frost line");
  near(disk.heightAt(AU, 0), 0.05, 1e-12, "height at 1 AU");
  near(disk.heightAt(16 * AU, 0), 0.1, 1e-12, "height at 16 AU");
  const bright = gasDiskOf({ mass: 2 * SUN_MASS, glow: () => 16 * SUN_GLOW }, cloudOf(3), 0.5);
  near(bright.heatAt(AU, 0), 560, 1e-9, "a star sixteen times as bright");
  near(bright.heightAt(AU, 0), 0.05, 1e-12, "brighter as it is heavier");
});
