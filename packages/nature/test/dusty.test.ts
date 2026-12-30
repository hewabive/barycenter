import { test } from "node:test";
import { DUSTY, DUSTY_SUNS, seenIn } from "../yardstick/regions.ts";
import { assertCounted } from "./drawndisks.ts";

const DUSTY_TODO: Record<string, string> = {
  "Upper Scorpius": "issue #100: 19 in 100 keep a disk at 6.3 million years, where 9 are counted",
};

test("stars and pairs of regions of 2.5 million years and up keep disks as often as Ribas and others count them, each region in its own light", async (t) => {
  for (const { region, warm } of DUSTY.filter(({ region }) => region.age >= 2.5)) {
    const { name, light, age } = region;
    const stars = seenIn(light, age, DUSTY_SUNS.warm);
    await t.test(name, { todo: DUSTY_TODO[name] }, () => {
      const kept = stars.map((star) => star.kept);
      assertCounted(kept, warm.share, warm.error);
    });
  }
});
