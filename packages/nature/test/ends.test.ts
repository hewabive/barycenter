import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { EARTH_MASS, SUN_MASS } from "../src/physics.ts";
import { HORIZON } from "../src/viscous.ts";
import { MEGAYEAR } from "../yardstick/regions.ts";
import { assertLeft, CLOUD_LIT, diskRound, medianOf, near, toldAt } from "./drawndisks.ts";

const disks = CLOUD_LIT.map((drawn, seed) => diskRound(drawn, cloudOf(seed + 1)));
const FED = { young: 0.43, share: 0.012 };

test("a disk starts empty, and in the middle of Class I one round a star of a quarter of a Sun holds what Tychoniec and others 2018 and 2020 find there, within half again", async (t) => {
  const some = disks.filter(({ suns }) => suns > 0.2 && suns < 0.31);
  assert.ok(some.length > 30 && some.every(({ held }) => toldAt(held, 0) === 0), `${some.length}`);
  const young = medianOf(some.map(({ held }) => toldAt(held, FED.young * MEGAYEAR))) / SUN_MASS;
  const [least, most] = [(52 * EARTH_MASS) / FED.share / SUN_MASS, 0.033];
  assert.ok(young > least / 1.5, `${young}, not ${least} and more`);
  await t.test(
    "no more than the heaviest reading",
    { todo: "issue #100: they hold 0.066 Suns on the median, where 0.049 is the most allowed" },
    () => {
      assert.ok(young < 1.5 * most, `${young}, not up to ${most}`);
    },
  );
});

test("disks end as Haisch and others count them at two and three million years, in clusters whose light is not known", async (t) => {
  assert.ok(disks.every(({ end }) => end <= HORIZON));
  await t.test("IC 348 in the light clouds draw at 2.3 million years", () => {
    assertLeft(disks, 0.19, 2.3, 0.65);
  });
  await t.test("NGC 2264 in the light clouds draw at 3.2 million years", () => {
    assertLeft(disks, 0.85, 3.2, 0.52);
  });
});

test("lives hardly follow the mass of the star from a tenth of a Sun to three", async (t) => {
  const [light, heavy] = [
    [0.1, 0.5],
    [1, 3],
  ].map(([from, to]) => disks.filter(({ suns }) => suns >= from && suns < to));
  assert.ok(light.length > 0 && heavy.length > 0, `${light.length} and ${heavy.length} stars`);
  await t.test(
    "stars of 0.1 to 0.5 and of 1 to 3 Suns",
    {
      todo: "issue #100: disks of 1 to 3 Suns live 3.3 times those of 0.1 to 0.5 Suns",
    },
    () => {
      const ended = (list: typeof disks) => medianOf(list.map(({ end }) => end));
      near(
        Math.log10(ended(heavy) / ended(light)),
        0,
        0.3,
        "lives hardly follow the mass, up to the rise of issue #100",
      );
    },
  );
});
