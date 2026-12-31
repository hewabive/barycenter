import { test } from "node:test";
import { heldMade, madeIn, takenThrough } from "./taken.ts";

test("in made systems tides take the moons they can reach and no planet turning faster than its star holds it gains spin, and no more large moons are left than published growth allows: the third quarter of the seeds", async () => {
  heldMade(await takenThrough(madeIn(2)));
});
