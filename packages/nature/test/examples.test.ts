import assert from "node:assert/strict";
import { test } from "node:test";
import { SLOW_SECONDS, slowIn, slowLine } from "../bin/bounds.ts";
import { headNow, headWithout, staleOf, written } from "../bin/examples.ts";
import { laidWithin, type Told } from "../bin/laying.ts";
import { flaggedIn, givenUpLine } from "../bin/picked.ts";
import { ENDLESS } from "./endless.ts";
import { type Kept, keptNow, PICKED } from "./examples.ts";

test("the examples are those the picks find in the code as it stands", () => {
  assert.deepEqual(staleOf(keptNow()), [], "run pnpm examples --write");
});

test("a file of examples made without a seed is stale, whatever else it holds", () => {
  const head = headNow();
  const picks = Object.fromEntries(PICKED.map((picked) => [picked, []]));
  const made = (lost: number[]) => JSON.parse(written(headWithout(head, lost), picks)) as Kept;
  const whole = made([]);
  assert.equal(whole.head, head);
  assert.deepEqual(staleOf(whole, head), []);
  for (const lost of [[1], [120, 72, 120]]) {
    const file = made(lost);
    assert.deepEqual(file.picks, whole.picks);
    assert.notEqual(file.head, head);
    assert.equal(staleOf(file, head).length, 1);
  }
  assert.equal(made([120, 72, 120]).head, `${head} without 72, 120`);
});

test("a key that never ends is given up alone, and its thread's other work is laid", async () => {
  const keys = ["one", ENDLESS, "two"];
  const tasks = [1, 2, 3, 4].map((seed) => ({ seed, keys }));
  const told: Told<string>[] = [];
  await laidWithin<string>(
    0.5,
    new URL("./endless.ts", import.meta.url),
    2,
    () => tasks.shift() ?? null,
    (one) => told.push(one),
  );
  assert.deepEqual(
    told.filter(({ lost }) => lost !== null).map(({ seed, lost }) => [seed, lost]),
    [[2, ENDLESS]],
  );
  assert.deepEqual(
    told.flatMap(({ parts }) => parts.map(({ found }) => found)).sort(),
    [1, 2, 3, 4]
      .flatMap((seed) => keys.map((key) => `${key} ${seed}`))
      .filter((found) => found !== `${ENDLESS} 2`)
      .sort(),
  );
});

test("a seed given up and a slow system reach the summary of a run", () => {
  const lost = givenUpLine(72, "wild at 12 Gyr", 750, ["mooned"]);
  assert.deepEqual(flaggedIn(`one\n${lost}\ntwo`), [lost]);
  assert.equal(slowLine("seed 1 of a lane", SLOW_SECONDS), null);
  const slow = slowLine("seed 1 of a lane", SLOW_SECONDS + 0.5);
  const before = `seed 3 of a lane: 300 s, over ${SLOW_SECONDS}`;
  const stopped = "seed 2 of a lane: not done within 750 s, so its process is stopped";
  assert.deepEqual(slowIn(`one\n\n${slow}\ntwo\n\n${stopped}\n\n${before}\n`), [
    `seed 1 of a lane: ${SLOW_SECONDS + 1} s`,
    "seed 2 of a lane: not done within 750 s",
    "seed 3 of a lane: 300 s",
  ]);
});
