import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import {
  type Bed,
  freshOf,
  grainedOf,
  KINDS,
  keptOf,
  opaqueOf,
  plainSharesOf,
  sharesOf,
} from "../src/opacity.ts";
import { ASTRONOMICAL_UNIT, GRAVITY, SUN_MASS } from "../src/physics.ts";
import { solidsOf } from "../src/solids.ts";

const turnAt = (orbit: number) =>
  Math.sqrt((GRAVITY * SUN_MASS) / (orbit * ASTRONOMICAL_UNIT) ** 3);
const SURFACE = 1e4;
const LEAST = 3e-4;

const ZHU = [
  { heat: 100, dust: 0.01, fine: 3, millimetre: 1.27, decimetre: 0.129 },
  { heat: 316, dust: 0.008, fine: 9.19, millimetre: 1.26, decimetre: 0.127 },
  { heat: 631, dust: 0.004034, fine: 4.63, millimetre: 0.518, decimetre: 0.0519 },
  { heat: 1000, dust: 0.003291, fine: 3.49, millimetre: 0.397, decimetre: 0.0399 },
];

test("a gram of dust is as opaque as in the tables of Zhu and others 2021, by its largest grain and its heat, within a twentieth", () => {
  for (const { heat, dust, fine, millimetre, decimetre } of ZHU) {
    for (const [size, theirs] of [
      [1e-5, fine],
      [1e-3, millimetre],
      [1e-1, decimetre],
    ]) {
      const ours = 10 * dust * grainedOf(heat, Math.log(size), { opacity: 0, climb: 0 }).opacity;
      assert.ok(Math.abs(ours / theirs - 1) < 0.05, `${heat} K, ${size} m: ${ours} for ${theirs}`);
    }
  }
});

test("the opacity climbs with its heat as it says", () => {
  for (const size of [1e-6, 3e-5, 1e-3, 0.1]) {
    const lying = { ...freshOf(plainSharesOf(0), turnAt(3)), large: Math.log(size) };
    const opaque = opaqueOf(lying);
    for (const heat of [15, 60, 110, 163, 172, 300, 550, 900, 980, 1050, 1300, 1390, 1420, 2000]) {
      const { climb } = opaque(heat, SURFACE);
      const [below, above] = [0.9999, 1.0001].map((by) => opaque(by * heat, SURFACE).opacity);
      const seen = Math.log(above / below) / Math.log(1.0001 / 0.9999);
      assert.ok(
        Math.abs(climb - seen) < 0.01 + 0.01 * Math.abs(seen),
        `${heat} K: ${climb}, ${seen}`,
      );
    }
  }
});

test("what has turned to vapour hides nothing: ice first, then half of the rock, then all of it but the molecules", () => {
  const shares = plainSharesOf(0);
  const large = Math.log(0.01);
  const opaque = opaqueOf({ ...freshOf(shares, turnAt(3)), large });
  const dustAt = (heat: number) =>
    opaque(heat, SURFACE).opacity / grainedOf(heat, large, { opacity: 0, climb: 0 }).opacity;
  const [enduring, yielding, water, cold] = shares;
  for (const [heat, lying] of [
    [30, enduring + yielding + water + cold],
    [100, enduring + yielding + water],
    [250, enduring + yielding],
    [1180, enduring],
  ]) {
    assert.ok(Math.abs(dustAt(heat) / lying - 1) < 0.01, `${heat} K: ${dustAt(heat)} for ${lying}`);
  }
  assert.equal(opaque(1700, SURFACE).opacity, LEAST);
});

test("the ice of a denser disk stays to a higher heat", () => {
  const opaque = opaqueOf(freshOf(plainSharesOf(0), turnAt(3)));
  assert.ok(opaque(165, 1e5).opacity > 1.2 * opaque(165, 1e2).opacity);
});

test("a bed follows the dust in a share of its age, in however many stretches", () => {
  const bedOf = (time: number, share: number, large: number): Bed => ({
    time,
    rows: Float32Array.of(share, large),
  });
  const memory = 0.1;
  const until = 1.1;
  for (const stretches of [1, 7, 40]) {
    let bed = keptOf(undefined, bedOf(1, 0.01, -3), memory);
    for (let stretch = 1; stretch <= stretches; stretch++) {
      bed = keptOf(bed, bedOf(until ** (stretch / stretches), 0.02, -5), memory);
    }
    const left = until ** (-1 / memory);
    assert.equal(bed.time, until);
    const [share, large] = bed.rows;
    assert.ok(Math.abs(share / (0.02 - 0.01 * left) - 1) < 1e-6);
    assert.ok(Math.abs(large / (-5 + 2 * left) - 1) < 1e-6);
  }
});

test("the four kinds of a cloud's dust are what it keeps solid at four heats", () => {
  for (const seed of [1, 2, 3]) {
    const cloud = cloudOf(seed);
    const shares = sharesOf(cloud);
    assert.equal(shares.length, KINDS.length);
    const sum = shares.reduce((all, share) => all + share, 0);
    const lost = solidsOf(cloud, 200).dust - solidsOf(cloud, 700).dust;
    assert.ok(Math.abs((sum + lost) / solidsOf(cloud, 25).dust - 1) < 1e-9, `${sum}`);
  }
});
