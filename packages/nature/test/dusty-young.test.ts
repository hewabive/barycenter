import { test } from "node:test";
import { DUSTY, DUSTY_SUNS, seenIn } from "../yardstick/regions.ts";
import { assertCounted } from "./drawndisks.ts";

test("stars and pairs of regions under 2.5 million years keep disks as often as Ribas and others count them, each region in its own light", async (t) => {
  for (const { region, warm } of DUSTY.filter(({ region }) => region.age < 2.5)) {
    const { name, light, age } = region;
    const stars = seenIn(light, age, DUSTY_SUNS.warm);
    await t.test(name, () => {
      const kept = stars.map((star) => star.kept);
      assertCounted(kept, warm.share, warm.error);
    });
  }
});
