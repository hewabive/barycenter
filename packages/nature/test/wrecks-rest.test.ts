import { test } from "node:test";
import { heldPairs, heldWrecks, REST, wrecksThrough } from "./rings.ts";

test("a ring is the wreck of a moon: it comes late, thins and is gone, and a moon of a pair at its rim is born with its planet or gathered: the rest of the seeds", async () => {
  const parts = await wrecksThrough(REST);
  heldWrecks(parts);
  heldPairs(parts);
});
