import assert from "node:assert/strict";
import { test } from "node:test";
import { SUN_MASS } from "../src/physics.ts";
import { type Oval, stretchesOf } from "../src/secular.ts";
import { followed } from "./followed.ts";

const pairOf = (ratio: number, inner: [number, number], outer: [number, number]): [Oval, Oval] => [
  { mass: inner[0] * SUN_MASS, orbit: ratio, stretch: inner[1] },
  { mass: outer[0] * SUN_MASS, orbit: 1, stretch: outer[1] },
];

test("a light body beside a stretched heavy one reaches its own stretch and twice the forced one", () => {
  const [ratio, own, heavy] = [0.05, 0.02, 0.3];
  const [inner] = stretchesOf(...pairOf(ratio, [1e-12, own], [1e-3, heavy]));
  const forced = (1.25 * ratio * heavy) / (1 - heavy ** 2);
  assert.ok(Math.abs(inner / (own + 2 * forced) - 1) < 0.01, `${inner}`);
});

test("two neighbours never hold more than the deficit they share", () => {
  for (const [ratio, one, two] of [
    [0.3, 1e-4, 1e-4],
    [0.6, 3e-5, 1e-3],
    [0.8, 1e-3, 3e-5],
  ]) {
    const [inner, outer] = pairOf(ratio, [one, 0.1], [two, 0.2]);
    const weight = (one / two) * Math.sqrt(ratio);
    const deficitOf = (stretch: number) => 1 - Math.sqrt(1 - stretch ** 2);
    const whole = weight * deficitOf(0.1) + deficitOf(0.2);
    const [low, high] = stretchesOf(inner, outer);
    assert.ok(low >= 0.1 - 1e-12 && weight * deficitOf(low) <= whole * (1 + 1e-12), `${low}`);
    assert.ok(high >= 0.2 - 1e-12 && deficitOf(high) <= whole * (1 + 1e-12), `${high}`);
  }
});

test("orbits followed from opposed nearest points reach the stretch derived", () => {
  const pairs: [ratio: number, inner: [number, number], outer: [number, number], light: 0 | 1][] = [
    [0.3, [1e-7, 0.05], [1e-3, 0.1], 0],
    [0.38, [1e-6, 0.1], [5e-4, 0.25], 0],
    [0.7, [1e-7, 0.02], [3e-5, 0.05], 0],
    [0.55, [5e-4, 0.1], [2e-5, 0.03], 1],
  ];
  for (const [ratio, one, two, light] of pairs) {
    const [inner, outer] = pairOf(ratio, one, two);
    const derived = stretchesOf(inner, outer)[light];
    const { mishap, tracks } = followed(SUN_MASS, inner, outer, 12_000, [0, 0, Math.PI, 2]);
    assert.equal(mishap, null);
    const part = tracks[light].stretch / derived;
    assert.ok(part > 0.97 && part < 1.06, `${ratio}: ${tracks[light].stretch} of ${derived}`);
  }
});
