import assert from "node:assert/strict";
import { test } from "node:test";
import { Color, Vector3 } from "three";
import { brightOf, lentBy, overcast, unhidden } from "../src/optics.ts";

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

test("of two bodies before a star the one that hides more is told", () => {
  const small = { place: new Vector3(0.05, 0, -10), ball: 0.02, look: { flat: 1 } };
  const large = { place: new Vector3(-0.02, 0, -10), ball: 0.06, look: { flat: 1 } };
  const aside = { place: new Vector3(3, 0, -10), ball: 0.5, look: { flat: 1 } };
  assert.equal(unhidden(eye, star, 1, [small, large, aside], upright).cover, large);
  assert.equal(unhidden(eye, star, 1, [aside], upright).cover, null);
  assert.equal(unhidden(eye, star, 1, [], upright).cover, null);
});

test("a flattened body hides less above its poles", () => {
  const over = (flat: number) =>
    unhidden(eye, star, 1, [{ place: new Vector3(0, 1, -10), ball: 1, look: { flat } }], upright)
      .share;
  assert.ok(over(1) > 0.4 && over(0.8) > over(1) + 0.2);
});

test("a body stands in a shadow only behind what casts it and within its half shadow", () => {
  const round = (x: number, z: number, ball: number) => ({ place: new Vector3(x, 0, z), ball });
  const earth = round(0, 0, 1);
  const sun = round(0, -23500, 109);
  const moon = (x: number, z: number) => overcast(earth, sun, round(x, z, 0.27));
  assert.ok(moon(0, -60));
  assert.ok(moon(1.5, -60) && !moon(1.7, -60));
  assert.ok(!moon(0, 60));
  assert.ok(!overcast(earth, sun, round(0, -30000, 1)));
});

test("a full planet lights its moon by the square of its width in the sky", () => {
  const round = (x: number, z: number, ball: number) => ({ place: new Vector3(x, 0, z), ball });
  const moon = round(0, 0, 1737);
  const [earth, other] = lentBy(moon, [round(0, 9e6, 1000), round(384400, 0, 6371)], (_, toward) =>
    new Color(1, 1, 1).multiplyScalar(0.4 + 0.1 * toward.z),
  );
  assert.ok(Math.abs(brightOf(earth) / (0.4 * (6371 / 384400) ** 2) - 1) < 1e-6);
  assert.ok(earth.ray.x > 0.999 && Math.abs(earth.span - 6371 / 384400) < 1e-9);
  assert.ok(brightOf(other) < brightOf(earth));
});
