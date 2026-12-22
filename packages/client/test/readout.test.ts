import assert from "node:assert/strict";
import { test } from "node:test";
import { EARTH_AIR } from "@barycenter/nature";
import { figure, pressureOf } from "../src/readout.ts";

test("a pressure is told in bar, not in the air of the Earth", () => {
  assert.equal(pressureOf(1e5), "1 bar");
  assert.equal(pressureOf(EARTH_AIR), "1.013 bar");
  assert.equal(pressureOf(9.2e6), "92 bar");
  assert.equal(pressureOf(5.936e8), "5,936 bar");
  assert.equal(pressureOf(636), "0.00636 bar");
  assert.equal(
    pressureOf(EARTH_AIR, (value) => figure(value, 3)),
    "1.01 bar",
  );
});
