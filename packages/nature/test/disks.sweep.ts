import assert from "node:assert/strict";
import { test } from "node:test";
import type { PairDisks } from "./pairdisks.ts";
import { spread } from "./spread.ts";

const HEAVIER_LONGER = { share: 17 / 24, error: 0.09 };

test("two close pairs in three have lost their disks by the age of Taurus, and where one star of a pair alone holds gas it is the heavier as often as Monin and others find or more: pair-disks.md", async () => {
  const seeds = Array.from({ length: 240 }, (_, seed) => seed);
  const task = new URL("./pairdisks.ts", import.meta.url);
  const counted = await spread<PairDisks>(task, "pairDisksOf", seeds, 3);
  const sumOf = (count: keyof PairDisks) => counted.reduce((sum, one) => sum + one[count], 0);
  const [close, bare] = [sumOf("close"), sumOf("bare")];
  const [alone, heavier] = [sumOf("alone"), sumOf("heavier")];
  assert.equal(counted.length, seeds.length);
  assert.ok(close >= 15, `close pairs ${close}`);
  assert.ok(bare / close > 0.45 && bare / close < 0.9, `bare ${bare} of ${close}`);
  assert.ok(alone >= 15, `pairs with gas round one star ${alone}`);
  const least = HEAVIER_LONGER.share - HEAVIER_LONGER.error;
  assert.ok(heavier / alone > least, `round the heavier ${heavier} of ${alone}`);
});
