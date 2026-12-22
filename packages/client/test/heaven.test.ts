import assert from "node:assert/strict";
import { test } from "node:test";
import { createRandom } from "@barycenter/nature";
import { luxOfMagnitude, magnitudesOf, polesOf, starsOfSky, starsWithin } from "../src/heaven.ts";

test("the sky holds the stars counted at its poles", () => {
  const counted = [2.3, 5.46, 13.1];
  counted.forEach((stars, at) => {
    const made = starsWithin(10 + at, 1, 0);
    assert.ok(Math.abs(made / stars - 1) < 0.2, `${10 + at}: ${made}`);
  });
  assert.ok(starsWithin(6, 0.5, 1) > starsWithin(6, 1, 0));
  assert.equal(starsWithin(6, 0, 1), starsWithin(6, Math.sin(Math.PI / 9), 1));
});

test("the stars drawn follow the count from the brightest to the faintest", () => {
  const magnitudes = magnitudesOf();
  assert.equal(magnitudes.length, Math.round(starsOfSky(8)));
  assert.ok(magnitudes.every((one, at) => at === 0 || one >= magnitudes[at - 1]));
  assert.ok(magnitudes[0] > -2 && magnitudes[0] < 0, String(magnitudes[0]));
  for (const mark of [4, 5, 6, 7]) {
    const within = magnitudes.filter((one) => one < mark).length;
    assert.ok(Math.abs(within / starsOfSky(mark) - 1) < 0.01, `${mark}: ${within}`);
  }
  assert.ok(Math.abs(luxOfMagnitude(-26.76) / 127_000 - 1) < 0.05);
});

test("the center of the Galaxy lies in its plane, and one seed gives one sky", () => {
  for (const seed of [1, 2, 3]) {
    const [north, center] = polesOf(createRandom(seed));
    assert.ok(Math.abs(north.dot(center)) < 1e-12);
    assert.ok(Math.abs(north.length() - 1) < 1e-12 && Math.abs(center.length() - 1) < 1e-12);
    assert.deepEqual(polesOf(createRandom(seed)), [north, center]);
  }
});
