import assert from "node:assert/strict";
import { test } from "node:test";
import { keepsRight, keepsWay } from "../src/keeps.ts";

test("the notes of a cut stay on their side while the body stands in the middle of a narrow screen", () => {
  for (const right of [true, false]) {
    for (const drift of [-20, -0.001, 0, 0.001, 20]) {
      assert.equal(keepsRight(right, 77 + drift, 77 - drift, 115), right);
    }
  }
});

test("the notes of a cut change sides when the other has clearly more room and theirs too little", () => {
  assert.equal(keepsRight(true, 20, 130, 115), false);
  assert.equal(keepsRight(false, 130, 20, 115), true);
});

test("the notes of a cut stay while their side has room enough, however much the other has", () => {
  assert.equal(keepsRight(true, 240, 900, 230), true);
  assert.equal(keepsRight(false, 900, 240, 230), false);
});

test("the notes of a cut turn over only once the lead is past the slack", () => {
  let way = true;
  const seen = [5, -5, -9, -11, -9, 5, 9, 11].map((lead) => {
    way = keepsWay(way, lead, 10);
    return way;
  });
  assert.deepEqual(seen, [true, true, true, false, false, false, false, true]);
});
