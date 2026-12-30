import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { ASTRONOMICAL_UNIT, SUN_GLOW, SUN_MASS } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { SHELTERED } from "../src/viscous.ts";
import {
  BY_MASS,
  CHAMAELEON,
  diskUnder,
  FEEDING,
  KIN,
  MEGAYEAR,
  manaraOf,
  ORION,
  readIn,
  SMALLEST,
  seatOf,
  seenIn,
  standingIn,
  TAURUS,
} from "../yardstick/regions.ts";
import { ASKS, DRAWS, GROUPS, linesOf } from "../yardstick/sheet.ts";
import { boundOf, type Found, whereAt, whereOver } from "../yardstick/verdict.ts";
import { assertCounted, medianOf } from "./drawndisks.ts";

const AU = ASTRONOMICAL_UNIT;

const foundOf = (share: number, count = 300): Found => ({
  age: 1,
  hits: Math.round(share * count),
  count,
});

test("a counted share is held to half and twice, or to its error where that is wider", () => {
  assert.deepEqual(boundOf({ value: 0.4, low: 0.3, high: 0.5 }), [0.2, 0.8]);
  assert.deepEqual(boundOf({ value: 0.05, low: -0.01, high: 0.11 }), [-0.01, 0.11]);
});

test("a share is out only beyond its bound by more than twice the errors of both", () => {
  const theirs = { share: 0.2, error: 0.02 };
  assert.equal(whereAt(foundOf(0.35), theirs), "within");
  assert.equal(whereAt(foundOf(0.45), theirs), "near");
  assert.equal(whereAt(foundOf(0.8), theirs), "out");
  assert.equal(whereAt(foundOf(0.8, 5), { share: 0.2, error: 0.1 }), "near");
});

test("a count of none is out only where three would be too few", () => {
  assert.equal(whereAt(foundOf(0, 300), { share: 0.1, error: 0.01 }), "out");
  assert.equal(whereAt(foundOf(0, 300), { share: 0.015, error: 0.001 }), "near");
  assert.equal(whereAt(foundOf(0, 300), { share: 0.05, error: 0.05 }), "within");
});

test("over the ages of a work a share is out only when it is out at all of them", () => {
  const theirs = { share: 0.2, error: 0.01 };
  assert.equal(whereOver([foundOf(0.9), foundOf(0.8)], theirs), "out");
  assert.equal(whereOver([foundOf(0.9), foundOf(0.42)], theirs), "near");
  assert.equal(whereOver([foundOf(0.9), foundOf(0)], theirs), "within");
});

test("a share counted by two tests is held to the nearer", () => {
  const theirs = { share: 0.1, error: 0.01 };
  assert.equal(whereAt(foundOf(0.5), theirs), "out");
  assert.equal(whereAt(foundOf(0.5), { ...theirs, second: [0.4, 0.05] }), "within");
});

test("stars of a region whose light is given by its span stand in it, two of three between its ends and half on either side of its middle", () => {
  for (const { region } of FEEDING) {
    const { light } = region;
    if (light === null || typeof light !== "object" || "births" in light) {
      continue;
    }
    const dice = createRandom(1);
    const seats = Array.from({ length: 4000 }, () => seatOf(light, dice).light ?? 0);
    const under = (most: number) => seats.filter((one) => one < most).length / seats.length;
    for (const [end, share] of [
      [light.low, 0.16],
      [light.middle, 0.5],
      [light.high, 0.84],
    ]) {
      assert.ok(Math.abs(under(end) - share) < 0.02, `${region.name}: ${under(end)} under ${end}`);
    }
  }
});

test("stars laid once are read at another age as stars laid at that age", () => {
  const [age, other] = [TAURUS.age, 4];
  const read = standingIn(TAURUS.light, age, [0.1, 3], 12).map(({ at }) => at(other));
  const told = readIn(TAURUS.light, age, [0.1, 3], 12, [age, other]).map(({ at }) => at(other));
  const laid = seenIn(TAURUS.light, other, [0.1, 3], 12);
  assert.deepEqual(
    read,
    laid.map(({ fed, kept, cool }) => ({ fed, kept, cool })),
  );
  assert.deepEqual(told, read);
});

test("a disk hidden longer is the same until the light of its cluster comes, and outlives one bared sooner", () => {
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  const cloud = cloudOf(5);
  const lit = { ...cloud, crowd: { ...cloud.crowd, light: 2e4 } };
  const [soon, late] = [SHELTERED, 2 * MEGAYEAR].map((hidden) => diskUnder(star, lit, 0.5, hidden));
  const time = 0.4 * MEGAYEAR;
  assert.ok(Math.abs(late.feedAt(time) / soon.feedAt(time) - 1) < 1e-3);
  assert.ok(late.end > soon.end);
});

test("each star of the Trapezium is read at its own age, and none before it is born", () => {
  const stars = standingIn(ORION.light, ORION.age, [0.16, 3], 40);
  const births = new Set(stars.map(({ born }) => born));
  assert.deepEqual(
    [...births].sort(),
    ORION.light.births.map(({ at }) => at),
  );
  assert.ok(stars.every(({ born, at }) => at(born + 0.1).kept));
  const left = (age: number) => stars.filter(({ at }) => at(age).kept).length;
  assert.ok(left(ORION.light.bared) >= left(ORION.age));
});

test("the sheet of regions has a row for each count and tells ours at both ends of its ages", () => {
  assert.ok(ASKS.every(({ ages: [young, old] }) => young < old));
  assert.ok(ASKS.every(({ group }) => group in GROUPS));
  assert.equal(new Set(ASKS.map(({ id }) => id)).size, ASKS.length);
  assert.ok(DRAWS.length < ASKS.length);
  const span = [foundOf(0.8), foundOf(0.5), foundOf(0.2)];
  const answer = { at: foundOf(0.5), span, until: null };
  const rows = linesOf(new Map(ASKS.map((_, index) => [index, answer]))).filter((line) =>
    /0\.80 to 0\.20 .* never /.test(line),
  );
  assert.equal(rows.length, ASKS.length);
  assert.throws(() => linesOf(new Map()), /Nothing was counted/);
});

const FEEDING_TODO: Record<string, string> = {
  "Taurus from 0.08 to 0.15 Suns":
    "issue #100: 80 in 100 feed, where 32 are counted by the width of the line and 45 by its strength",
  "Upper Scorpius from 0.25 to 2 Suns":
    "issue #100: 20 in 100 feed at 6.3 million years, where 7 are counted",
  "sigma Orionis from 0.25 to 2 Suns":
    "issue #100: 67 in 100 feed at 2.5 million years, where 30 are counted",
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

test("pairs from 3 to 40 AU keep a disk, round either star or both, as often as Kraus and others count them in Taurus", () => {
  const close = seenIn(
    TAURUS.light,
    TAURUS.age,
    KIN.suns,
    KIN.count,
    ({ apart }) => apart >= KIN.from && apart < KIN.within,
  );
  assert.ok(close.length > 200, `${close.length}`);
  const keptIn = (from: number, to: number) => {
    const some = close.filter(({ apart }) => apart >= from && apart < to);
    return some.filter(({ cool }) => cool).length / some.length;
  };
  const kept = keptIn(KIN.from, KIN.within);
  const { share, error, up } = KIN.close;
  const parted = [keptIn(KIN.from, 5 * AU), keptIn(5 * AU, 15 * AU), keptIn(15 * AU, KIN.within)];
  assert.ok(
    kept > share - error && kept < share + up,
    `${kept} of ${close.length} pairs, ${parted.join(", ")} up to 5, to 15 and to 40 AU`,
  );
});

test("stars and pairs in the light of Chamaeleon I keep disks by their mass as Luhman and others count them there", async (t) => {
  for (const { suns, share, error } of BY_MASS) {
    const stars = seenIn(CHAMAELEON.light, CHAMAELEON.age, suns);
    await t.test(`from ${suns.join(" to ")} Suns`, () => {
      const cool = stars.map((star) => star.cool);
      assertCounted(cool, share, error);
    });
  }
});

const LIGHTEST_TODO =
  "issue #100: those that feed take 10^-9.73 Suns a year on the median, where the most their fits and the error of a rate allow is 10^-9.9";

test("stars and pairs in the light of Chamaeleon I take what Manara and others 2017 fit there, within their error of a rate", async (t) => {
  const bins: [number, number][] = [SMALLEST.suns, [0.25, 0.6], [0.6, 2]];
  for (const suns of bins) {
    const stars = seenIn(CHAMAELEON.light, CHAMAELEON.age, suns).filter(
      ({ fed }) => fed > SMALLEST.over(),
    );
    assert.ok(stars.length > 0, `stars from ${suns.join(" to ")} Suns that feed`);
    const todo = suns === SMALLEST.suns ? LIGHTEST_TODO : undefined;
    await t.test(`from ${suns.join(" to ")} Suns`, { todo }, () => {
      const [low, high] = manaraOf(medianOf(stars.map((star) => star.suns)));
      const median = medianOf(stars.map(({ fed }) => Math.log10(fed)));
      assert.ok(median > low - 0.35 && median < high + 0.35, `${median}, not ${low} to ${high}`);
    });
  }
});
