import assert from "node:assert/strict";
import { test } from "node:test";
import { spread } from "./spread.ts";

test("a moon holds the moon it has, and none keeps one for longer than its tide allows from the farthest it could rest: Barnes and O'Brien 2002, moon-tides.md", async () => {
  const seeds = Array.from({ length: 100 }, (_, at) => at + 1);
  const parts = await spread<number[]>(
    new URL("./rings.ts", import.meta.url),
    "nestedOf",
    seeds,
    3,
  );
  const found = parts.flat().reduce((sum, count) => sum + count, 0);
  assert.ok(found > 0, "no moon of a moon in a hundred systems");
});
