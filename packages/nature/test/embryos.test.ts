import assert from "node:assert/strict";
import { test } from "node:test";
import { embryoWater } from "../src/embryos.ts";

test("the water an embryo keeps is a gap, not a number", () => {
  const place = { aluminium: 5.25e-5, formed: 0, radius: 5e4, temperature: 150, water: 0.35 };
  assert.equal(embryoWater(place), undefined);
});
