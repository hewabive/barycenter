import assert from "node:assert/strict";
import { test } from "node:test";
import { ASTRONOMICAL_UNIT, SUN_MASS, SUN_RADIUS, YEAR } from "../src/physics.ts";
import {
  blackLymanOf,
  farHoleOf,
  ionizingWindOf,
  lymanOf,
  outsideWindOf,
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

test("the wind of a cluster is that Coleman and Haworth 2022 scale with its far ultraviolet light and the edge of a disk", () => {
  near(outsideWindOf(1e4, 100 * AU) / RATE, 1e-7, 1e-20, "10^4 G0 at 100 AU");
  near(outsideWindOf(100, 20 * AU) / outsideWindOf(1e4, 100 * AU), 2e-3, 1e-15, "the scaling");
  near(farHoleOf(SUN_MASS) / AU, 20.2, 0.1, "0.14 of the radius where gas at 1000 K escapes");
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
