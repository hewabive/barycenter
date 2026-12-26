import assert from "node:assert/strict";
import { test } from "node:test";
import type { Cradles } from "./rings.ts";
import { spread } from "./spread.ts";

test("a giant has a disk of its own while it takes gas, and a moon in it keeps its lane clear", async () => {
  const seeds = Array.from({ length: 48 }, (_, at) => at + 45);
  const parts = await spread<Cradles>(
    new URL("./rings.ts", import.meta.url),
    "cradlesOf",
    seeds,
    2,
  );
  const sum = (key: keyof Cradles) => parts.reduce((total, part) => total + part[key], 0);
  const cradles = sum("cradles");
  const tipped = sum("tipped");
  assert.ok(cradles > 20, `${cradles} disks`);
  assert.ok(tipped > 0.5 * cradles, `${tipped} of them lean once their system has settled`);
});
