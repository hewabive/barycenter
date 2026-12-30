import { test } from "node:test";
import { FIRST, heldPairs, heldWrecks, wrecksThrough } from "./rings.ts";

test("a ring is the wreck of a moon: it comes late, thins and is gone, and a moon of a pair at its rim is born with its planet or gathered: the first of the seeds", async () => {
  const parts = await wrecksThrough(FIRST);
  heldWrecks(parts);
  heldPairs(parts);
});
