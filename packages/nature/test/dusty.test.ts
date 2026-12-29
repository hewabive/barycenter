import { test } from "node:test";
import { DUSTY, DUSTY_SUNS, seenIn } from "../yardstick/regions.ts";
import { assertCounted } from "./drawndisks.ts";

const DUSTY_TODO: Record<string, string> = {
  "lambda Orionis":
    "issue #100: 9 in 100 keep a disk at 4 million years in the light of lambda Orionis, where 23 are counted",
  "25 Orionis":
    "issue #100: 2 in 100 keep a disk to the age of 25 Orionis in its light, where 12 in 100 are counted",
  "Upper Scorpius at 24 µm":
    "issue #100: 29 in 100 are seen at 24 µm at 6.3 million years, where 14 are counted",
};

test("stars and pairs of ten regions keep disks as often as Ribas and others count them, each region in its own light", async (t) => {
  for (const { region, warm, cool } of DUSTY) {
    const { name, light, age } = region;
    const stars = seenIn(light, age, DUSTY_SUNS.warm);
    await t.test(name, { todo: DUSTY_TODO[name] }, () => {
      const kept = stars.map((star) => star.kept);
      assertCounted(kept, warm.share, warm.error);
    });
    if (cool !== undefined) {
      const heavier = seenIn(light, age, DUSTY_SUNS.cool);
      const seen = heavier.map((star) => star.cool);
      const missed = { todo: DUSTY_TODO[`${name} at 24 µm`] };
      await t.test(`${name} at 24 µm, stars of 0.4 Suns and up`, missed, () =>
        assertCounted(seen, cool.share, cool.error),
      );
    }
  }
});
