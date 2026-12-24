import assert from "node:assert/strict";
import { test } from "node:test";
import { type Fall, SUN_GLOW, SUN_RADIUS } from "@barycenter/nature";
import { Vector3 } from "three";
import { bridgeDepth } from "../src/bridges.ts";
import { fallPath, fieldAxis, girthsOf, linesOf, type Stream, streamLight } from "../src/falls.ts";

test("a stream leaves the edge of the disk and lands on the star along a line of its dipole", () => {
  for (const [hole, lean, toward] of [
    [1.5, 0.2, 0.4],
    [2, 0.05, 3],
    [4, 0.6, 5.5],
    [1.2, 1.2, 1],
  ]) {
    const path = fallPath(hole, lean, toward);
    const [first, last] = [path[0], path[path.length - 1]];
    const axis = new Vector3(
      Math.sin(lean) * Math.cos(toward),
      Math.cos(lean),
      Math.sin(lean) * Math.sin(toward),
    );
    assert.ok(Math.abs(first.y) < 1e-9 && Math.abs(first.length() - hole) < 1e-9, "from the disk");
    assert.ok(Math.abs(first.angleTo(new Vector3(Math.cos(toward), 0, Math.sin(toward)))) < 1e-6);
    assert.ok(Math.abs(last.length() - 1) < 1e-9, `lands at ${last.length()}`);
    assert.ok(last.dot(axis) > 0 && last.y > 0, "on the side of the pole that leans to it");
    const shell = first.length() / Math.sin(first.angleTo(axis)) ** 2;
    path.forEach((point, at) => {
      const far = point.length();
      assert.ok(at === 0 || far < path[at - 1].length(), "ever nearer the star");
      assert.ok(Math.abs(far / Math.sin(point.angleTo(axis)) ** 2 / shell - 1) < 1e-9);
    });
  }
});

const fall: Fall = { rate: 1e19, edge: 0, light: SUN_GLOW, speed: 3e5, spots: 0.02, heat: 8000 };
const streamFrom = (hole: number): Stream => ({
  axis: fieldAxis(0.2, 1),
  path: fallPath(hole, 0.2, 1),
});

test("a stream is as wide as the field lets a spot of its size be", () => {
  const girths = girthsOf(fall, streamFrom(4));
  const foot = girths[girths.length - 1];
  assert.ok(Math.abs(2 * (1 - Math.sqrt(1 - foot ** 2)) - 2 * fall.spots) < 1e-9, "at its foot");
  girths.forEach((girth, at) => {
    assert.ok(at === 0 || girth < girths[at - 1], "ever narrower toward the star");
  });
});

test("a fall of one Sun of light gives hydrogen the light measured for it", () => {
  const [red, blue] = linesOf(SUN_GLOW).map(([, light]) => light / SUN_GLOW);
  assert.ok(Math.abs(Math.log10(red) + 1.54) < 0.01, `${red} Suns of red`);
  assert.ok(Math.abs(Math.log10(blue) + 2.27) < 0.01, `${blue} Suns of blue`);
  const near = streamLight(fall, streamFrom(2), 2 * SUN_RADIUS);
  const far = streamLight(fall, streamFrom(5), 2 * SUN_RADIUS);
  assert.ok(near[0] > far[0] && far[0] > 0, "a longer stream is dimmer");
});

test("gas across a cavity is as deep as its rate and the dust of its disk make it", () => {
  const disk = { inner: 1.8e11, outer: 1.2e12, gas: 3.6e27, depth: 300 };
  const deep = (rate: number) =>
    bridgeDepth(rate, 1.1e30, disk as Parameters<typeof bridgeDepth>[2]);
  assert.ok(Math.abs(deep(2e17) / deep(1e17) - 2) < 1e-9);
  assert.ok(deep(8.2e13) > 1 && deep(8.2e13) < 3, `${deep(8.2e13)} deep`);
  assert.equal(bridgeDepth(1e17, 1.1e30, { ...disk, gas: 0 } as never), 0);
});
