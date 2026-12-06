import assert from "node:assert/strict";
import { test } from "node:test";
import { spread } from "./spread.ts";

test("a moon keeps no moon of its own for long, and one that still has it holds it", async () => {
  const seeds = Array.from({ length: 100 }, (_, at) => at + 1);
  const parts = await spread<number[]>(
    new URL("./rings.ts", import.meta.url),
    "nestedOf",
    seeds,
    3,
  );
  const found = [0, 1, 2].map((at) => parts.reduce((sum, part) => sum + part[at], 0));
  assert.ok(found[2] < 3 && found[2] <= found[1], `found ${found}`);
});
