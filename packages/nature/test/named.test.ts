import assert from "node:assert/strict";
import { test } from "node:test";
import { namedIn } from "../bin/named.ts";

const KNOWN = new Set(["solar", "cold world, 0.3 oceans", "cold world", "sketches"]);

test("a name that holds a comma is read whole, the longest known first", () => {
  assert.deepEqual(namedIn("solar, cold world, 0.3 oceans,sketches", KNOWN), [
    "solar",
    "cold world, 0.3 oceans",
    "sketches",
  ]);
  assert.deepEqual(namedIn("cold world,sketches,", KNOWN), ["cold world", "sketches"]);
  assert.deepEqual(namedIn("cold world, 0.4 oceans", KNOWN), ["cold world", "0.4 oceans"]);
  assert.deepEqual(namedIn(" , ", KNOWN), []);
});
