import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { BODIES, type Costs, kindsOf, planOf } from "../bin/jobs.ts";
import { DIGESTS, gateStanding, NOT_WHOLE, recorded } from "../bin/records.ts";

const COSTS: Costs = { runs: [], seconds: {} };
const KEY = "0123456789abcdef";
const ROWS = ["measured: 84 rows, 99 bounds, 0 moves, 0 out of bounds"];
const STEPS = "steps: 174 rows at details 1 and 2, 10 apart, 0 gaps beyond those held";
const TIME = "time: 91.0 s for 100 systems";
const WHOLE = [...ROWS, `${DIGESTS}: 3 rows, 0 bounds, 0 moves, 0 out of bounds`, STEPS, TIME];

function standingWith(log: string[]): string {
  const folder = mkdtempSync(join(tmpdir(), "standing-"));
  try {
    recorded("gate", KEY, "pnpm gate", 60, log.join("\n"), "abcdef012345", {}, folder);
    return gateStanding(KEY, folder).line;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

test("a record of the whole gate stands, and one of the gate without its digests leaves it to run", () => {
  assert.match(standingWith(WHOLE), /^reused: pnpm gate passed on its key 01234567 /);
  for (const short of [
    [...ROWS, STEPS, NOT_WHOLE],
    [...ROWS, STEPS, TIME],
    [...ROWS, STEPS, TIME, NOT_WHOLE],
  ]) {
    assert.equal(standingWith(short), "runs: its record 01234567 has a log that does not hold");
  }
});

test("a run in GitHub Actions makes the gate without its digests only when it is named, as a job of its own", () => {
  assert.equal(kindsOf("").includes(BODIES), false);
  assert.deepEqual(kindsOf(BODIES), [BODIES]);
  const named = (kinds: Parameters<typeof planOf>[0]) =>
    planOf(kinds, new Set(), COSTS).map(({ name }) => name);
  assert.deepEqual(named([BODIES]), [BODIES]);
  assert.deepEqual(named(["gate"]), ["gate"]);
});
