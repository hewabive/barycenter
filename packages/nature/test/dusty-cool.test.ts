import { test } from "node:test";
import { DUSTY, DUSTY_SUNS, seenIn } from "../yardstick/regions.ts";
import { assertCounted } from "./drawndisks.ts";

const COOL_TODO: Record<string, string> = {
  "Upper Scorpius":
    "issue #100: 56 in 100 are seen at 24 µm at 6.3 million years, where 14 are counted",
};

test("stars and pairs of 0.4 Suns and up are seen at 24 µm as often as Ribas and others count them, each region in its own light", async (t) => {
  for (const { region, cool } of DUSTY) {
    if (cool === undefined) {
      continue;
    }
    const { name, light, age } = region;
    const stars = seenIn(light, age, DUSTY_SUNS.cool);
    await t.test(name, { todo: COOL_TODO[name] }, () => {
      const seen = stars.map((star) => star.cool);
      assertCounted(seen, cool.share, cool.error);
    });
  }
});
