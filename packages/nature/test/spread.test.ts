import assert from "node:assert/strict";
import { test } from "node:test";
import { apart, spread } from "./spread.ts";
import type { Tasked } from "./tasks.ts";

const TASKS = new URL("./tasks.ts", import.meta.url);
const SEEDS = Array.from({ length: 12 }, (_, at) => at);

test("a sweep hands each thread its next seed as it comes free, and tells of the seeds in their order whichever thread laid them", async () => {
  const told = await spread<Tasked>(TASKS, "dearFirstOf", SEEDS, 2);
  assert.deepEqual(
    told.map(({ seeds }) => seeds),
    SEEDS.map((seed) => [seed]),
  );
  const [dear, ...rest] = told;
  assert.ok(rest.filter(({ thread }) => thread !== dear.thread).length > SEEDS.length / 2);
});

test("a sweep of fewer seeds than threads tells of each once", async () => {
  const told = await spread<Tasked>(TASKS, "dearFirstOf", [5, 3], 3);
  assert.deepEqual(
    told.map(({ seeds }) => seeds),
    [[5], [3]],
  );
  assert.deepEqual(await spread<Tasked>(TASKS, "dearFirstOf", [], 3), []);
});

test("a sweep ends at the seed that throws", async () => {
  await assert.rejects(spread<Tasked>(TASKS, "thrownAt", SEEDS, 2), /seed 0 is refused/);
});

test("histories run apart keep the seeds of each to its own thread, in one call", async () => {
  const told = await apart<Tasked>(TASKS, "dearFirstOf", [1, 2, 3, 4], 2);
  assert.deepEqual(
    told.map(({ seeds }) => seeds),
    [
      [1, 3],
      [2, 4],
    ],
  );
  assert.notEqual(told[0].thread, told[1].thread);
});
