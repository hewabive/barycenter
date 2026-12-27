import assert from "node:assert/strict";
import { test } from "node:test";
import { Vector3 } from "three";
import {
  type Aim,
  aimOf,
  asideOf,
  between,
  hopOf,
  litSide,
  passOver,
  turnTo,
  wayOf,
} from "../src/hops.ts";

const SLOPE = Math.tan((20 * Math.PI) / 180);
const DEGREE = Math.PI / 180;
const shares = Array.from({ length: 201 }, (_, index) => index / 200);
const angle = (one: Aim, other: Aim) =>
  wayOf(one, new Vector3()).angleTo(wayOf(other, new Vector3()));

test("a flight starts and ends where it is told, and shows both bodies on its way", () => {
  for (const [from, to, gap] of [
    [4.5, 4.5, 60],
    [46, 3, 25],
    [1, 490, 23000],
    [1e-4, 4.5, 1],
  ]) {
    const hop = hopOf(from, to, gap, SLOPE);
    assert.ok(Math.abs(hop.distance(0) / from - 1) < 1e-9);
    assert.ok(Math.abs(hop.distance(1) / to - 1) < 1e-9);
    assert.ok(Math.abs(hop.gone(0)) < 1e-9 && Math.abs(hop.gone(1) - 1) < 1e-9);
    const highest = Math.max(...shares.map(hop.distance));
    const both = Math.max(from, to, gap / (1.6 * SLOPE));
    assert.ok(Math.abs(highest / both - 1) < 0.01, `${highest} for ${both}`);
    for (const [index, share] of shares.slice(1).entries()) {
      const slid = (hop.gone(share) - hop.gone(shares[index])) * gap;
      assert.ok(slid >= 0 && slid < 0.12 * hop.distance(share), `${slid} at ${share}`);
    }
  }
});

test("a zoom on the body in view goes one way", () => {
  for (const [from, to] of [
    [4.5, 400],
    [400, 4.5],
  ]) {
    const { distance } = hopOf(from, to, 0, SLOPE);
    const way = Math.sign(to - from);
    for (const [index, share] of shares.slice(1).entries()) {
      assert.ok(way * (distance(share) - distance(shares[index])) >= -1e-9);
    }
  }
});

test("the camera keeps its side of a body that is lit, and turns from the night by the least", () => {
  const light = aimOf(new Vector3(1, 0, 0));
  const kept = { turn: light.turn + 0.8, lift: 0.3 };
  assert.ok(angle(litSide(kept, light, 0), kept) < 1e-9);
  for (const off of [-3, -1.6, 1.2, 2.5]) {
    const from = { turn: light.turn + off, lift: 0.3 };
    const side = litSide(from, light, 0);
    assert.ok(Math.abs(angle(side, light) - 60 * DEGREE) < 1e-6, `${angle(side, light)}`);
    assert.equal(Math.sign(turnTo(light.turn, side.turn)), Math.sign(off));
    assert.equal(side.lift, from.lift);
  }
  assert.ok(angle(litSide({ turn: 0, lift: 1.5 }, light, 0), light) <= 60 * DEGREE + 1e-6);
});

test("a turn takes the short way round with the horizon level", () => {
  const half = between({ turn: 3, lift: 0.2 }, { turn: -3, lift: 0.4 }, 0.5);
  assert.ok(Math.abs(Math.abs(half.turn) - Math.PI) < 1e-9);
  assert.ok(Math.abs(half.lift - 0.3) < 1e-9);
});

test("the camera comes to a planet close to its star with the star out of the way", () => {
  for (const apart of [1.4, 1.8, 3, 9, 40]) {
    for (const distance of [0.5, 4.5, 8.9, 30]) {
      const clear = 1.7;
      const aside = asideOf(apart, distance, Math.min(clear, apart));
      const sun = new Vector3(apart, 0, 0);
      const light = aimOf(new Vector3(1, 0, 0));
      const eye = wayOf(litSide(light, light, aside), new Vector3()).multiplyScalar(distance);
      const along = Math.max(0, Math.min(1, sun.dot(eye) / eye.lengthSq()));
      const gap = eye.multiplyScalar(along).distanceTo(sun);
      assert.ok(gap > 0.99 * Math.min(clear, apart), `${gap} at ${apart}, ${distance}`);
    }
  }
});

test("a flight passes over a star in its way without a jump", () => {
  const ball = new Vector3(0, 0, 0);
  let last: Vector3 | null = null;
  for (const share of shares) {
    const at = passOver(new Vector3(-4 + 8 * share, 0.5, 0.2), ball, 2);
    assert.ok(at.length() >= 2 - 1e-9);
    assert.ok(last === null || at.distanceTo(last) < 0.5);
    last = at;
  }
});
