import { test } from "node:test";
import { FIRST, heldWrecks, wrecksThrough } from "./rings.ts";

test("a ring is the wreck of a moon: it comes late, thins and is gone, and a moon there after the first look is told where it came from: the first of the seeds", async () => {
  heldWrecks(await wrecksThrough(FIRST));
});
