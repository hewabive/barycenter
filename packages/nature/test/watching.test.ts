import assert from "node:assert/strict";
import { test } from "node:test";
import { type Look, lookLines, watchedTo } from "../bin/watching.ts";

const job = (name: string, status: string, conclusion = "") => ({ name, status, conclusion });
const LOOKS: Look[] = [
  { status: "queued", jobs: [] },
  {
    status: "in_progress",
    jobs: [job("plan", "completed", "success"), job("gate", "in_progress"), job("rest", "queued")],
  },
  {
    status: "in_progress",
    jobs: [job("plan", "completed", "success"), job("gate", "in_progress"), job("rest", "queued")],
  },
  {
    status: "completed",
    jobs: [
      job("plan", "completed", "success"),
      job("gate", "completed", "failure"),
      job("rest", "completed", "skipped"),
    ],
  },
];

test("a look at a run tells the jobs that ended since the last and the counts where they moved", () => {
  assert.deepEqual(lookLines(null, LOOKS[1]), [
    "  plan: success",
    "in_progress: completed 1, in_progress 1, queued 1",
  ]);
  assert.deepEqual(lookLines(LOOKS[1], LOOKS[2]), []);
  assert.deepEqual(lookLines(LOOKS[2], LOOKS[3]), [
    "  gate: failure",
    "  rest: skipped",
    "completed: completed 3",
  ]);
});

test("a stage that is skipped before its jobs have names is no line, and a job with a name is one", () => {
  const jobs = ["matrix.name", "matrix.name", "gate"].map((name) =>
    job(name, "completed", "skipped"),
  );
  assert.deepEqual(lookLines(null, { status: "in_progress", jobs }), [
    "  gate: skipped",
    "in_progress: completed 3",
  ]);
});

test("a run is looked at until it has ended, and one that has ended already is looked at once", async () => {
  let at = 0;
  const told: string[][] = [];
  const looked = () => Promise.resolve(LOOKS[at++]);
  await watchedTo(looked, (lines) => told.push(lines), 0);
  assert.equal(at, LOOKS.length);
  assert.equal(told.flat().at(-1), "completed: completed 3");
  at = LOOKS.length - 1;
  await watchedTo(looked, () => {}, 60_000);
  assert.equal(at, LOOKS.length);
});

test("a look that fails for good ends the watch", async () => {
  await assert.rejects(
    watchedTo(
      () => Promise.reject(new Error("HTTP 401")),
      () => {},
      0,
    ),
    /HTTP 401/,
  );
});
