import assert from "node:assert/strict";
import { test } from "node:test";
import { Color, Vector3 } from "three";
import {
  brightOf,
  hoodOf,
  lentBy,
  overcast,
  pastEdge,
  slitsOf,
  spreadOver,
  unhidden,
} from "../src/bared.ts";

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

test("a hood keeps out a star ten degrees past the edge of the frame, and none in it", () => {
  const lens = { x: 0.6, y: 0.36 };
  const aside = (degrees: number) => {
    const turn = (degrees * Math.PI) / 180;
    return new Vector3(Math.sin(turn), 0, -Math.cos(turn));
  };
  const edge = (Math.atan(lens.x) * 180) / Math.PI;
  assert.equal(hoodOf(aside(0), 0, lens), 1);
  assert.equal(hoodOf(aside(edge - 0.1), 0, lens), 1);
  assert.ok(Math.abs(hoodOf(aside(edge + 5), 0, lens) - 0.5) < 1e-6);
  assert.equal(hoodOf(aside(edge + 10.1), 0, lens), 0);
  assert.equal(hoodOf(aside(edge + 10.1), (10.2 * Math.PI) / 180, lens), 1);
  assert.equal(hoodOf(aside(180), 0, lens), 0);
});

test("no ray of the frame comes nearer to a star than its way past the edge", () => {
  const lens = { x: 0.6, y: 0.36 };
  const rays = Array.from({ length: 41 * 41 }, (_, at) =>
    new Vector3(
      lens.x * (((at % 41) - 20) / 20),
      lens.y * ((Math.floor(at / 41) - 20) / 20),
      -1,
    ).normalize(),
  );
  for (let step = 0; step < 400; step++) {
    const high = 1 - (2 * step + 1) / 400;
    const level = Math.sqrt(1 - high * high);
    const toward = new Vector3(level * Math.cos(2.4 * step), high, level * Math.sin(2.4 * step));
    const nearest = Math.min(...rays.map((ray) => ray.angleTo(toward)));
    assert.ok(pastEdge(toward, lens) <= nearest + 1e-9, `${toward.toArray()}`);
  }
  const edge = Math.atan(lens.x);
  assert.equal(pastEdge(new Vector3(0, 0, -1), lens), 0);
  assert.ok(
    Math.abs(pastEdge(new Vector3(Math.sin(edge + 0.2), 0, -Math.cos(edge + 0.2)), lens) - 0.2) <
      1e-9,
  );
  assert.ok(pastEdge(new Vector3(0, 0, 1), lens) > 2.5);
});

test("a star behind dust is seen strip by strip, and the strips add up to its disc", () => {
  const toward = new Vector3(0, 0, -1);
  const up = new Vector3(0, 1, 0);
  const wide = 0.05;
  assert.equal(
    slitsOf(toward, wide, up, () => 1),
    null,
  );
  const upper = slitsOf(toward, wide, up, (ray) => (ray.y > 0 ? 1 : 0));
  assert.ok(upper !== null && Math.abs(upper.share - 0.5) < 1e-9);
  assert.deepEqual(upper.seen.slice(0, 2), [0, 0]);
  const cap = slitsOf(toward, wide, up, (ray) => (ray.y > 0.5 * wide ? 1 : 0));
  assert.ok(cap !== null && Math.abs(cap.share - 0.1955) < 0.003, `${cap?.share}`);
});

test("the glare of a star is reckoned over a share of the frame, and farther off outside it", () => {
  const lens = { x: 0.6, y: 0.4 };
  const aside = (angle: number) => new Vector3(Math.sin(angle), 0, -Math.cos(angle));
  const share = (Math.PI * spreadOver(aside(0), lens, 0.02)) / (4 * lens.x * lens.y);
  assert.ok(Math.abs(share - 0.02) < 1e-12);
  assert.ok(spreadOver(aside(Math.atan(lens.x) + 0.1), lens, 0.02) > 0.1 ** 2);
});
