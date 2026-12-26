import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ASTRONOMICAL_UNIT,
  GRAVITY,
  SUN_GLOW,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import {
  blackLymanOf,
  clusterWindAt,
  fallFarOf,
  farShareOf,
  ionizingWindOf,
  lymanOf,
  ownShareOf,
  ownWindOf,
  xrayGainOf,
  xrayLostOf,
  xrayMeanOf,
  xrayShareOf,
} from "../src/winds.ts";

const AU = ASTRONOMICAL_UNIT;
const RATE = SUN_MASS / YEAR;
const ERG = 1e-7;
const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);
const photonsOf = (heat: number, radius: number) =>
  Math.log10(4 * Math.PI * radius * radius * lymanOf(heat));
const fluxOf = (heat: number) => Math.log10(lymanOf(heat) * 1e-4);

test("the X-ray wind of a disk is that Picogna and Ercolano 2026 give, a tenth of the hydrodynamic rate", () => {
  near(xrayShareOf(SUN_MASS, 10 * AU), 0.0948, 5e-5, "the share inside 10 AU round a Sun");
  near(xrayGainOf(SUN_MASS, xrayMeanOf(SUN_MASS)), 1, 1e-12, "at the mean X-rays of a Sun");
  near(xrayMeanOf(SUN_MASS) / ERG / 2.0417e30, 1, 1e-4, "the mean X-rays of a Sun");
  const wide = xrayLostOf(SUN_MASS, xrayMeanOf(SUN_MASS), 1e4 * AU) / RATE;
  near(wide / 3.93e-9, 1, 0.02, "a wide disk of a Sun");
  assert.ok(
    xrayLostOf(SUN_MASS, 2 * xrayMeanOf(SUN_MASS), 30 * AU) >
      xrayLostOf(SUN_MASS, xrayMeanOf(SUN_MASS), 30 * AU),
  );
  assert.ok(xrayShareOf(SUN_MASS, 1e3 * AU) === xrayShareOf(SUN_MASS, 1e4 * AU));
  assert.equal(xrayGainOf(SUN_MASS, 0), 0);
});

const strippedAt = (
  suns: number,
  light: number,
  orbit: number,
  surface: number,
  grains?: "grown" | "fresh",
) => clusterWindAt(suns * SUN_MASS, light, orbit * AU, grains)((10 * surface) / orbit) / RATE;

test("the wind of a cluster is that Haworth and others 2023 give at the disks of their grid, for grown grains and for grains not grown", () => {
  for (const [suns, orbit, surface, light, grown, fresh] of [
    [0.1, 40, 1e2, 10, -7.106967, -8.639901],
    [0.3, 60, 1e3, 1e2, -7.21406, -8.668132],
    [0.6, 150, 1e2, 1e3, -5.953093, -7.409216],
    [1, 100, 1e3, 1e3, -6.903053, -8.329924],
    [1.5, 250, 1e4, 1e4, -5.834513, -6.825733],
    [3, 500, 1e5, 1e5, -5.23271, -6.089221],
  ]) {
    const what = `${suns} Suns, ${orbit} AU, ${surface} g/cm2, ${light} Habing`;
    const [big, small] = (["grown", "fresh"] as const).map((grains) =>
      Math.log10(strippedAt(suns, light, orbit, surface, grains)),
    );
    near(big, grown, 0.00501, `${what}, grown`);
    near(small, fresh, 0.00501, `${what}, not grown`);
  }
});

test("the wind of a cluster holds its light at the edges of the grid, thins with the gas under it and takes nothing inside 5 AU", () => {
  assert.equal(strippedAt(1, 0.1, 80, 1e2), strippedAt(1, 1, 80, 1e2));
  assert.equal(strippedAt(1, 1e7, 80, 1e2), strippedAt(1, 1e5, 80, 1e2));
  assert.equal(strippedAt(1, 1e3, 80, 1e7), strippedAt(1, 1e3, 80, 1e5));
  near(strippedAt(1, 1e3, 80, 0.01) / strippedAt(1, 1e3, 80, 0.1), 0.1, 1e-12, "a thin surface");
  assert.equal(strippedAt(1, 1e5, 4.9, 1e3), 0);
  assert.equal(strippedAt(1, 0, 100, 1e3), 0);
  assert.equal(strippedAt(1, 1e3, 100, 0), 0);
});

test("a star off the grid of the wind of a cluster is read where the gas lies as deep in its pull", () => {
  const windOf = (suns: number, orbit: number) =>
    clusterWindAt(suns * SUN_MASS, 100, orbit * AU)(1);
  near(windOf(0.05, 30) / windOf(0.1, 60), 0.5, 1e-12, "under a tenth of a Sun");
  near(windOf(6, 200) / windOf(3, 100), 2, 1e-12, "over three Suns");
  const between = windOf(0.2, 60);
  assert.ok(between < windOf(0.1, 60) && between > windOf(0.3, 60), `${between}`);
});

test("the wind of the ionizing light of a hot star is that Hollenbach and others 1994 give", () => {
  near(ionizingWindOf(10 * SUN_MASS, 1e49) / RATE, 1.3e-5, 1e-17, "their equation 3.14");
  near(
    ionizingWindOf(40 * SUN_MASS, 4e49) / ionizingWindOf(10 * SUN_MASS, 1e49),
    4,
    1e-12,
    "the roots",
  );
});

test("the ionizing light of a photosphere is that Sternberg and others 2003 compute, not a black body's", () => {
  near(fluxOf(32060), 23.12, 0.05, "their B0.5 star of table 1, at a log g of 3.9 for 4.0");
  near(fluxOf(51230), 24.84, 0.02, "their O3 star of table 1");
  near(Math.log10(blackLymanOf(26000) * 1e-4), 23.121, 0.01, "their black body at 26 000 K");
  near(Math.log10(blackLymanOf(40000) * 1e-4), 24.306, 0.01, "their black body at 40 000 K");
  near(
    photonsOf(20527, 3.22 * SUN_RADIUS),
    44.1,
    0.15,
    "a star of 7 Suns, as Gorti and Hollenbach 2009 take it",
  );
  assert.ok(fluxOf(20527) < Math.log10(blackLymanOf(20527) * 1e-4) - 1.5);
  assert.ok(photonsOf(5772, SUN_RADIUS) < 35, "the photosphere of a Sun sends next to none");
});

test("the wind of the light of its star is that Komaki and others 2021 fit, and sums to the rates of their figure 3", () => {
  for (const [suns, light, theirs, share] of [
    [0.5, 30.9, 7.6e-10, 1.17],
    [0.7, 31.3, 2.2e-9, 0.95],
    [1, 31.7, 4.2e-9, 1.13],
    [1.7, 32.3, 1.3e-8, 1.25],
    [3, 32.9, 1.6e-8, 1.12],
    [7, 36.5, 2.9e-7, 1.66],
  ]) {
    const rate = ownWindOf(suns * SUN_MASS, 10 ** light * ERG) / RATE;
    near(rate / theirs, share, 0.01, `${suns} Suns`);
  }
  const far = 10 ** 31.7 * ERG;
  const whole = ownWindOf(SUN_MASS, far);
  near(ownWindOf(SUN_MASS, 10 * far) / whole, 10 ** 0.518, 1e-12, "their equation 11");
  const bound = (GRAVITY * SUN_MASS) / 1e8;
  const fluxAt = (place: number) =>
    (whole *
      (ownShareOf(SUN_MASS, 1.01 * place * bound) - ownShareOf(SUN_MASS, 0.99 * place * bound))) /
    (Math.PI * (place * bound) ** 2 * (1.01 ** 2 - 0.99 ** 2));
  near(Math.log10(fluxAt(1) / 10), -12.6, 0.005, "their table 2 at G M over (10 km/s)^2");
  assert.equal(ownShareOf(SUN_MASS, 0.1 * bound), 0);
  near(ownShareOf(SUN_MASS, 15 * bound), 1, 1e-12, "the edge of their run");
});

test("past the edge of the runs of Komaki and others the wind of the light of its star takes as much of each area, as in their disks of 2023", () => {
  const fluxAt = (mass: number, orbit: number) =>
    (ownWindOf(mass, 10 ** 31.7 * ERG) *
      (ownShareOf(mass, 1.001 * orbit) - ownShareOf(mass, 0.999 * orbit))) /
    (4e-3 * Math.PI * orbit * orbit);
  for (const suns of [0.2, 0.5, 0.8, 1, 2]) {
    const mass = suns * SUN_MASS;
    const bound = (GRAVITY * mass) / 1e8;
    const edge = fluxAt(mass, 14.98 * bound);
    for (const place of [15.02, 20, 40, 200]) {
      near(fluxAt(mass, place * bound) / edge, 1, 0.03, `${suns} Suns, ${place} lengths`);
    }
  }
  const level = fluxAt(SUN_MASS, 300 * AU) / 10;
  assert.ok(level > 0.4 * 2.3e-14 && level < 2.3e-14, `${level} for the 2.3e-14 of their figure 9`);
});

test("under the lightest star of Komaki and others the wind of the light of its star goes on as the square of the mass", () => {
  const half = 0.5 * SUN_MASS;
  for (const share of [0.999, 0.6, 0.2, 0.05]) {
    near(ownWindOf(share * half, 1e24) / ownWindOf(half, 1e24), share ** 2, 1e-9, `${share} of it`);
    for (const orbit of [1e11, 1e12, 1e13]) {
      near(ownShareOf(share * half, share * orbit), ownShareOf(half, orbit), 1e-9, "its share");
    }
  }
  assert.equal(ownWindOf(SUN_MASS, 0), 0);
});

test("the far ultraviolet light of a star is that of its photosphere, of its stirring and of what falls onto it", () => {
  near(farShareOf(3000), 10 ** -3.3, 1e-15, "a cool star's stirring");
  near(farShareOf(7342), 0.01, 5e-4, "a star of 7342 K");
  near(farShareOf(20000), 0.63, 0.01, "a star of 20 000 K");
  const fall = fallFarOf(1e-8 * RATE, SUN_MASS / SUN_RADIUS);
  near(fall / SUN_GLOW, 0.01, 1e-4, "10^-8 Suns a year onto a Sun");
});
