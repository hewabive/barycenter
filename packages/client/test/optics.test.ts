import assert from "node:assert/strict";
import { test } from "node:test";
import { Vector3 } from "three";
import { unhidden } from "../src/optics.ts";

const eye = new Vector3(0, 0, 0);
const star = new Vector3(0, 0, -100);
const upright = () => new Vector3(0, 1, 0);
const shown = (x: number, ball: number, flat = 1, z = -10) =>
  unhidden(eye, star, 1, [{ place: new Vector3(x, 0, z), ball, look: { flat } }], upright);

test("a star is seen by the share of its disc nothing covers", () => {
  assert.equal(unhidden(eye, star, 1, [], upright).share, 1);
  assert.equal(shown(0, 0.5).share, 0);
  assert.equal(shown(3, 0.5).share, 1);
  assert.equal(shown(0, 500, 1, -1000).share, 1);
  assert.ok(Math.abs(shown(0, 0.05).share - 0.75) < 0.02);
  const half = shown(2, 2);
  assert.ok(Math.abs(half.share - 0.5) < 0.03, String(half.share));
  assert.ok(half.toward.x < -0.003 && half.toward.x > -0.006);
});

test("a flattened body hides less above its poles", () => {
  const over = (flat: number) =>
    unhidden(eye, star, 1, [{ place: new Vector3(0, 1, -10), ball: 1, look: { flat } }], upright)
      .share;
  assert.ok(over(1) > 0.4 && over(0.8) > over(1) + 0.2);
});
