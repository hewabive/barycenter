import { test } from "node:test";
import { FIRST, heldPairs, heldWrecks, wrecksThrough } from "./rings.ts";

test("a ring is the wreck of a moon: it comes late, thins and is gone, and a moon of a pair at its rim is born with its planet or gathered: the first of the seeds", async (t) => {
  const parts = await wrecksThrough(FIRST);
  heldWrecks(parts);
  await t.test(
    "a moon of a pair at the rim of a ring is born with its planet or gathered",
    {
      todo: "a pair that chases at the rim of a dense ring springs at the first break of its planet and is marked neither as born with it nor as gathered: issue #213, rings.md and orbits.md",
    },
    () => heldPairs(parts),
  );
});
