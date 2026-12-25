import assert from "node:assert/strict";
import { test } from "node:test";
import { Vector2, Vector4 } from "three";
import { areaOf, sideFor } from "../src/smoke.ts";

test("gas that fills the picture is drawn in cells wide enough to keep to its number", () => {
  const cells = 150_000;
  for (const area of [1000, cells, 400_000, 1_280_000]) {
    assert.ok(area / sideFor(area, cells) ** 2 <= cells, `${area}`);
  }
  assert.equal(sideFor(cells, cells), 1);
  assert.equal(sideFor(1e9, cells), sideFor(1e8, cells));
});

test("a picture at rest is drawn in cells no wider than one that moves", () => {
  for (const area of [1000, 200_000, 1_280_000, 5_000_000]) {
    assert.ok(sideFor(area, 600_000) <= sideFor(area, 150_000), `${area}`);
    assert.equal(sideFor(area, Infinity), 1);
  }
});

test("only what lies in the picture is counted", () => {
  const size = new Vector2(1000, 500);
  assert.equal(areaOf(new Vector4(0, 0, 1, 1), size), 500_000);
  assert.equal(areaOf(new Vector4(-1, -1, 2, 2), size), 500_000);
  assert.equal(areaOf(new Vector4(0.5, 0.5, 1.5, 1.5), size), 125_000);
  assert.equal(areaOf(new Vector4(1.2, 0, 1.6, 1), size), 0);
});
