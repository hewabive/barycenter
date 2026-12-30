import { test } from "node:test";
import { FEEDING, MEGAYEAR, seenIn } from "../yardstick/regions.ts";
import { assertCounted } from "./drawndisks.ts";

const FEEDING_TODO: Record<string, string> = {
  "Taurus from 0.08 to 0.15 Suns":
    "issue #100: 80 in 100 feed, where 32 are counted by the width of the line and 45 by its strength",
  "Upper Scorpius from 0.25 to 2 Suns":
    "issue #100: 16 in 100 feed at 6.3 million years, where 7 are counted",
  "sigma Orionis from 0.25 to 2 Suns":
    "issue #100: 66 in 100 feed at 2.5 million years, where 30 are counted",
};

for (const {
  region: { name, light, age },
  counted,
} of FEEDING) {
  test(`stars and pairs in the light of ${name} feed as often as they are counted there`, async (t) => {
    for (const { suns, over, share, error } of counted) {
      const stars = seenIn(light, age, suns);
      const bin = `from ${suns.join(" to ")} Suns`;
      await t.test(bin, { todo: FEEDING_TODO[`${name} ${bin}`] }, () => {
        const fed = stars.map((star) => star.fed > over(star.suns, age * MEGAYEAR));
        assertCounted(fed, share, error);
      });
    }
  });
}
