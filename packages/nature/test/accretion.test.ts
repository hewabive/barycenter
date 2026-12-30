import assert from "node:assert/strict";
import { test } from "node:test";
import { SUN_MASS, YEAR } from "../src/physics.ts";
import { FALLING, LUPUS, lightOf, MEGAYEAR, TAURUS } from "../yardstick/regions.ts";
import {
  assertLit,
  DIMLY_LIT,
  diskRound,
  litCloudOf,
  medianOf,
  quantileOf,
  toldAt,
} from "./drawndisks.ts";

const dimDisks = DIMLY_LIT.map((drawn, seed) =>
  diskRound(drawn, litCloudOf(seed + 1, LUPUS.light)),
);

test("at the age of Taurus disks in the light of Lupus hold more than Andrews and others find there from dust, up to eight times", async (t) => {
  const held = dimDisks
    .map(({ suns, held }) => toldAt(held, TAURUS.age * MEGAYEAR) / (suns * SUN_MASS))
    .filter((share) => share > 0);
  const median = medianOf(held);
  assert.ok(median > 2 * 0.003, `${median}`);
  await t.test(
    "up to eight times",
    { todo: "issue #100: they hold 0.031 of their star on the median, 10 times as much" },
    () => {
      assert.ok(median < 8 * 0.003, `${median}`);
    },
  );
});

const feedingAt = (time: number, least: number, most: number) =>
  dimDisks.filter(
    ({ suns, end, fed }) => suns >= least && suns < most && end > time && toldAt(fed, time) > 0,
  );
const ratesAt = (time: number, least: number, most: number) =>
  feedingAt(time, least, most).map(({ fed }) => Math.log10(toldAt(fed, time) / (SUN_MASS / YEAR)));

test("what falls onto stars of 0.4 to 0.8 Suns at a million years is near what Hartmann and others measure in Taurus and Chamaeleon I, within their factor of three", () => {
  const rates = ratesAt(MEGAYEAR, 0.4, 0.8);
  const median = medianOf(rates);
  assert.ok(Math.abs(median + 8) < Math.log10(3), `${10 ** median}`);
  const wide = quantileOf(rates, 0.84) - quantileOf(rates, 0.16);
  assert.ok(wide > 0.4 && wide < 1.2, `${wide}`);
});

const HARTMANN_LEAST = -9.4;
const HARTMANN_FALLS = [
  { power: 1.4, error: 0.29 },
  { power: 2.68, error: 0.62 },
];

test("what falls onto them falls with age from half a million years to five as Hartmann and others measure, within the span of their two fits, over the least rate they list", () => {
  const ages = [0.5, 1, 2, 3, 5];
  const logs = ages.map((age) => Math.log10(age));
  const theirs = dimDisks.filter(({ suns }) => suns >= 0.4 && suns < 0.8);
  const rates = ages.map((age) => {
    const counted = theirs
      .map(({ fed }) => Math.log10(toldAt(fed, age * MEGAYEAR) / (SUN_MASS / YEAR)))
      .filter((rate) => rate >= HARTMANN_LEAST);
    assert.ok(counted.length > 0, `none is counted at ${age} million years`);
    return medianOf(counted);
  });
  const [meanAge, meanRate] = [logs, rates].map(
    (values) => values.reduce((sum, value) => sum + value, 0) / values.length,
  );
  const fall =
    -logs.reduce((sum, age, index) => sum + (age - meanAge) * (rates[index] - meanRate), 0) /
    logs.reduce((sum, age) => sum + (age - meanAge) ** 2, 0);
  const [slowest, fastest] = [
    Math.min(...HARTMANN_FALLS.map(({ power, error }) => power - error)),
    Math.max(...HARTMANN_FALLS.map(({ power, error }) => power + error)),
  ];
  assert.ok(fall > slowest && fall < fastest, `${fall}`);
});

test("what falls onto stars at two million years shines as in Lupus and Chamaeleon I over the table of Manara and others 2023, within the error of such light or of their middle", async (t) => {
  for (const { suns, light } of FALLING) {
    await t.test(`from ${suns.join(" to ")} Suns`, () => {
      const lights = feedingAt(LUPUS.age * MEGAYEAR, ...suns).map((disk) =>
        lightOf(
          disk.suns,
          LUPUS.age * MEGAYEAR,
          toldAt(disk.fed, LUPUS.age * MEGAYEAR) / (SUN_MASS / YEAR),
        ),
      );
      assertLit(medianOf(lights), light);
    });
  }
});

test("what falls onto stars of 0.15 Suns and up rises with their mass as Testi and others 2022 fit it in Lupus and Chamaeleon I, within their error", async (t) => {
  const masses = feedingAt(LUPUS.age * MEGAYEAR, 0.15, 3.01).map(({ suns }) => Math.log10(suns));
  assert.ok(masses.length > 0, "stars that feed");
  const rates = ratesAt(LUPUS.age * MEGAYEAR, 0.15, 3.01);
  const [meanMass, meanRate] = [masses, rates].map(
    (values) => values.reduce((sum, value) => sum + value, 0) / values.length,
  );
  const rise =
    masses.reduce((sum, mass, at) => sum + (mass - meanMass) * (rates[at] - meanRate), 0) /
    masses.reduce((sum, mass) => sum + (mass - meanMass) ** 2, 0);
  await t.test("at two million years", () => {
    assert.ok(rise > 1.2 - 0.4 && rise < 1.3 + 0.4, `${rise}`);
  });
});
