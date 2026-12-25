import assert from "node:assert/strict";
import { test } from "node:test";
import { ICE_CONDUCT, ICE_DENSE, YEAR } from "../src/physics.ts";
import { iceVaporOf } from "../src/vapor.ts";
import {
  closingOf,
  FUSION,
  flyingOf,
  leavingOf,
  meetingOf,
  meltingDepthOf,
  meltingOf,
  type Over,
  risingOf,
  shareAfter,
} from "../src/watercaps.ts";

const MARS_AIR: Over = { dry: 610, weight: 0.04401, carbon: 1, pull: 3.71 };
const airOf = (dry: number): Over => ({ ...MARS_AIR, dry });

const POLE = 163.15;
const EDGE_WARMER = 7.7;
const RINGS = 400;
const POLAR_SHEETS = [
  { warmer: 50, flow: 0.045, thick: 2215, melted: 0.05 },
  { warmer: 20, flow: 0.065, thick: 2961, melted: 0.06 },
  { warmer: 25, flow: 0.065, thick: 2669, melted: 0.07 },
  { warmer: 50, flow: 0.05, thick: 2135, melted: 0.09 },
  { warmer: 40, flow: 0.065, thick: 1936, melted: 0.11 },
];
const HIGHLAND_GROUND = 232;
const HIGHLAND_SPREAD = 0.41;
const HIGHLAND_SHEETS = [
  { flow: 0.045, thick: 726, melted: 0.0007 },
  { flow: 0.055, thick: 724, melted: 0.0067 },
  { flow: 0.065, thick: 722, melted: 0.018 },
  { flow: 0.045, thick: 1091, melted: 0.02 },
  { flow: 0.055, thick: 1079, melted: 0.053 },
  { flow: 0.065, thick: 1058, melted: 0.13 },
  { flow: 0.045, thick: 1398, melted: 0.055 },
  { flow: 0.055, thick: 1355, melted: 0.18 },
  { flow: 0.065, thick: 1278, melted: 0.3 },
  { flow: 0.045, thick: 1642, melted: 0.14 },
  { flow: 0.055, thick: 1545, melted: 0.31 },
  { flow: 0.065, thick: 1426, melted: 0.46 },
];

const apart = (one: number, other: number) => Math.max(one / other, other / one);

test("polar sheets melt over the share of their bed Fastook and others 2012 find, within a factor of 2.5", () => {
  for (const { warmer, flow, thick, melted } of POLAR_SHEETS) {
    let ratio = 0;
    for (let ring = 0; ring < RINGS; ring++) {
      const out = (ring + 0.5) / RINGS;
      const depth = meltingDepthOf(POLE + EDGE_WARMER * out + warmer, flow);
      ratio += ((thick / depth) * 2 * out) / RINGS;
    }
    const { share } = meltingOf(ratio, 1);
    assert.ok(apart(share, melted) < 2.5, `${warmer} K, ${flow} W/m²: ${share} for ${melted}`);
  }
});

test("sheets on rough highlands melt over the share Fastook and Head 2015 find, within a factor of 2, at a wider spread", () => {
  for (const { flow, thick, melted } of HIGHLAND_SHEETS) {
    const { share } = meltingOf(thick, meltingDepthOf(HIGHLAND_GROUND, flow), HIGHLAND_SPREAD);
    assert.ok(apart(share, melted) < 2, `${thick} m, ${flow} W/m²: ${share} for ${melted}`);
  }
});

test("the ice of a cap spends on melting the heat it cannot carry, and no more than all of it", () => {
  for (const ratio of [0.2, 0.7, 1, 1.5, 3, 30]) {
    const { share, spent } = meltingOf(ratio, 1);
    assert.ok(spent >= 0 && spent <= share && share <= 1, `${ratio}: ${spent} of ${share}`);
  }
  const thick = meltingOf(30, 1);
  assert.ok(Math.abs(thick.share - 1) < 1e-9 && Math.abs(thick.spent - (1 - 1.0593 / 30)) < 1e-4);
  assert.deepEqual(meltingOf(0, 1), { share: 0, spent: 0 });
  assert.equal(meltingOf(1000, meltingDepthOf(200, 0)).spent, 0);
});

test("a kilometre of bare ice at 25° on Mars, 205 to 215 K, leaves in the 0.1 to 1.6 million years Kreslavsky and Head 2002 quote", () => {
  for (const heat of [205, 210, 215]) {
    const million = (1000 * ICE_DENSE) / leavingOf(heat, MARS_AIR) / YEAR / 1e6;
    assert.ok(million > 0.1 && million < 1.6, `${heat} K: ${million}`);
  }
});

test("the share of a sea that is left settles where its two rates meet, by any number of steps", () => {
  const gainOf = (share: number) => 0.3 * (1 - share) ** 2 - share;
  const settled = (1.6 - Math.sqrt(1.6 ** 2 - 4 * 0.3 * 0.3)) / 0.6;
  assert.ok(Math.abs(meetingOf(gainOf) - settled) < 1e-6);
  for (const start of [0, 0.1, 1]) {
    for (const steps of [1, 2, 4, 8]) {
      let share = start;
      for (let step = 0; step < steps; step++) {
        share = shareAfter(share, 40 / steps, gainOf);
      }
      assert.ok(Math.abs(share - settled) < 1e-6, `${start} in ${steps}: ${share} for ${settled}`);
    }
  }
});

test("a sea that nothing returns to leaves by its rate, whatever the steps", () => {
  for (const span of [0.1, 0.5, 2]) {
    const left = shareAfter(1, span, (share) => -share);
    assert.ok(Math.abs(left - Math.exp(-span)) < 1e-6, `${span}: ${left}`);
    const halved = shareAfter(
      shareAfter(1, span / 2, () => -0.4),
      span / 2,
      () => -0.4,
    );
    assert.ok(Math.abs(halved - Math.max(0, 1 - 0.4 * span)) < 0.01, `${span}: ${halved}`);
  }
  assert.equal(
    shareAfter(1, 100, () => -0.4),
    0,
  );
  assert.equal(
    shareAfter(0.2, 100, () => 0.4),
    1,
  );
});

test("ice closes down over a sea in the time its conduction takes to carry off the heat of freezing, and never where it carries no more than comes from below", () => {
  const depth = 2700;
  for (const [heat, flow] of [
    [184, 0.021],
    [184, 0.08],
    [220, 0.04],
    [250, 0],
  ]) {
    const carried = ICE_CONDUCT * Math.log(273.15 / heat);
    let time = 0;
    for (let ring = 0; ring < RINGS; ring++) {
      const thick = ((ring + 0.5) / RINGS) * depth;
      time += (ICE_DENSE * FUSION * (depth / RINGS)) / (carried / thick - flow);
    }
    const closing = closingOf(depth, heat, flow);
    assert.ok(Math.abs(closing / time - 1) < 0.01, `${closing} and ${time} s at ${heat} K`);
  }
  assert.equal(closingOf(depth, 250, 0.1), Number.POSITIVE_INFINITY);
  assert.equal(closingOf(depth, 280, 0), Number.POSITIVE_INFINITY);
});

test("ice leaves faster into no air than under a wind, at every heat", () => {
  for (const heat of [120, 170, 220, 270]) {
    assert.ok(leavingOf(heat, airOf(0)) > 1000 * leavingOf(heat, MARS_AIR), `${heat} K`);
  }
});

test("ice leaves the slower the thicker the air over it, with no leap at a pascal, and as into no air once its vapor stands over the air", () => {
  for (const heat of [150, 170, 190, 210, 230, 250]) {
    let before = leavingOf(heat, airOf(0));
    for (let power = -6; power <= 5; power += 0.05) {
      const now = leavingOf(heat, airOf(10 ** power));
      assert.ok(now <= before * (1 + 1e-12), `${heat} K, 10^${power} Pa: ${now} over ${before}`);
      before = now;
    }
    const [under, over] = [leavingOf(heat, airOf(0.99)), leavingOf(heat, airOf(1.01))];
    assert.ok(under < 1.05 * over, `${heat} K: ${under} and ${over} by a pascal`);
    const vapor = iceVaporOf(heat);
    assert.equal(leavingOf(heat, airOf(vapor / 2)), leavingOf(heat, airOf(0)), `${heat} K`);
  }
});

test("a frost rises into air of carbon dioxide on Mars as fast as Ingersoll 1970 finds, within the 5 percent of his rounding", () => {
  const CALORIE = 4.184;
  const SUBLIMING = 676 * CALORIE * 1e3;
  const table: [number, number[]][] = [
    [0, [Number.NaN, 0.76, 0.55, 0.38]],
    [-5, [0.62, 0.41, 0.3, 0.21]],
    [-10, [0.33, 0.22, 0.17, 0.12]],
  ];
  const pressures = [600, 1000, 1500, 2500];
  for (const [celsius, row] of table) {
    const heat = 273.15 + celsius;
    row.forEach((flux, at) => {
      if (Number.isNaN(flux)) {
        return;
      }
      const over = { ...MARS_AIR, dry: pressures[at] };
      const found = (risingOf(iceVaporOf(heat), heat, over) * SUBLIMING * 60) / CALORIE / 1e4;
      assert.ok(
        Math.abs(found / flux - 1) < 0.05,
        `${celsius} °C, ${pressures[at]} Pa: ${found} against ${flux}`,
      );
    });
  }
});

test("the vapor of a cap flies free of an air of a tenth of a micropascal and is held by a thousand times more, on Mars", () => {
  assert.equal(flyingOf(airOf(0)), 1);
  assert.ok(flyingOf(airOf(1e-7)) > 0.8, `${flyingOf(airOf(1e-7))}`);
  assert.ok(flyingOf(airOf(1e-4)) < 1e-6, `${flyingOf(airOf(1e-4))}`);
  assert.equal(flyingOf(airOf(1)), 0);
});
