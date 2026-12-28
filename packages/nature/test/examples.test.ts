import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { SLOW_SECONDS, slowIn, slowLine } from "../bin/bounds.ts";
import {
  composed,
  dealt,
  extentOf,
  headNow,
  headWithout,
  lanesOf,
  type Share,
  shortIn,
  soughtTo,
  staleOf,
  written,
} from "../bin/examples.ts";
import { laidWithin, type Told } from "../bin/laying.ts";
import { flaggedIn, foundNowhere, givenUpLine, shortLine } from "../bin/picked.ts";
import type { Body, Sketch } from "../src/index.ts";
import { ENDLESS } from "./endless.ts";
import { type Kept, keptNow, type Listed, PICKED, takerOf, toldIn } from "./examples.ts";
import { PICKS, type Pick, type Picked } from "./picks.ts";

const madeFor = ({ count, rungs = 1 }: Pick) =>
  Array.from({ length: count * rungs }, (_, at): [string, number, null] => [
    `body ${at}`,
    at % rungs,
    null,
  ]);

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
  assert.equal(
    headWithout(head, [72], ["mooned", "eyed"]),
    `${head} without 72 short of mooned, eyed`,
  );
  assert.equal(staleOf({ ...whole, head: headWithout(head, [], ["mooned"]) }, head).length, 1);
});

test("a pick is asked of the bodies of a seed until the seed has given all it can take", () => {
  const rungs: Record<string, number> = { b: 0, c: 0, d: 1, e: 1, f: 0 };
  const system = { bodies: ["a", "b", "c", "d", "e", "f"].map((name) => ({ name })) } as Sketch;
  const asked: string[] = [];
  const pick: Pick = {
    plan: { star: null },
    most: 10,
    count: 1,
    rungs: 2,
    where: ({ name }: Body) => {
      asked.push(name);
      return name in rungs;
    },
    rungOf: ({ name }: Body) => rungs[name],
  };
  const told = toldIn(pick, system, 7);
  assert.deepEqual(asked, ["a", "b", "c", "d"]);
  const taker = takerOf(pick);
  taker.offer(7, told);
  assert.deepEqual(taker.listed, [
    [7, "b"],
    [7, "d"],
  ]);
  assert.ok(taker.full());
});

test("a pick is sought past its last kept seed, and to its own most when it lacks one", () => {
  const pick = { ...PICKS[PICKED[0]], most: 1000, count: 2, rungs: 1 };
  const at = (...seeds: number[]): Listed => seeds.map((seed) => [seed, "body"]);
  assert.equal(soughtTo(pick, at(3, 5)), 35);
  assert.equal(soughtTo(pick, at(3, 805)), 886);
  assert.equal(soughtTo(pick, at(3, 950)), 1000);
  assert.equal(soughtTo(pick, at(3)), 1000);
  assert.equal(soughtTo(pick), 1000);
});

test("each plan of each seed is laid by one share, and those of a slow seed by as many as it has plans", () => {
  const shares = 5;
  const keys = ["one", "two", "three"];
  const laidBy = (seed: number) =>
    Array.from({ length: shares }, (_, at) => dealt({ seed, keys }, [at, shares], new Set([7])))
      .map(({ keys: own }) => own)
      .filter((own) => own.length > 0);
  for (const seed of [1, 6, 7, 8]) {
    assert.deepEqual(laidBy(seed).flat().sort(), [...keys].sort(), `seed ${seed}`);
    assert.equal(laidBy(seed).length, seed === 7 ? keys.length : 1, `seed ${seed}`);
  }
});

test("a pick found nowhere by the shares is named at once, and nothing is laid for it", {
  timeout: 60_000,
}, async () => {
  const lanes = lanesOf();
  const endsBefore = ({ picks, most }: { picks: Picked[]; most: number }) =>
    picks.find((picked) => PICKS[picked].most < most);
  const lane = lanes.find((one) => endsBefore(one) !== undefined);
  assert.ok(lane !== undefined, "no pick ends before the last seed of its plan");
  const gone = endsBefore(lane) as Picked;
  const later = lanes.find((one) => one !== lane && one.most > 100)?.picks[0] as Picked;
  const { most } = PICKS[gone];
  const head = headNow();
  const full = PICKED.map((picked): [string, Listed] => [
    picked,
    picked === gone ? [] : madeFor(PICKS[picked]).map(([name]) => [1, name]),
  ]);
  const kept: Kept = { head, picks: Object.fromEntries(full) };
  assert.equal(extentOf(lane, kept), most);
  const share: Share = {
    head,
    share: 0,
    shares: 1,
    lanes: lanes.map((one) => {
      const told = one.picks.map((picked) => [
        picked,
        picked === gone || picked === later ? [] : madeFor(PICKS[picked]),
      ]);
      const extent = extentOf(one, kept);
      return {
        key: one.key,
        extent,
        first: { laid: extent, seconds: extent },
        after: { laid: 0, seconds: 0 },
        found: Array.from({ length: extent }, (_, at) => [
          at + 1,
          at === 0 ? Object.fromEntries(told) : {},
        ]),
        lost: [],
      };
    }),
  };
  const folder = mkdtempSync(join(tmpdir(), "examples-"));
  try {
    writeFileSync(join(folder, "one.share"), JSON.stringify(share));
    const scan = await composed(folder, 1, kept);
    const short = shortIn(scan);
    const wanted = madeFor(PICKS[gone]).length;
    assert.deepEqual(foundNowhere(short), [{ picked: gone, taken: 0, wanted, sought: most, most }]);
    assert.deepEqual(short.map(({ picked }) => picked).sort(), [gone, later].sort());
    for (const one of scan.lanes) {
      assert.equal(one.first.laid + one.after.laid, extentOf(one, kept), one.key);
    }
  } finally {
    rmSync(folder, { recursive: true });
  }
});

test("a pick short of its bodies reaches the summary with the seeds it was sought in", () => {
  const short = { picked: "mooned", taken: 1, wanted: 2, sought: 300, most: 1000 };
  assert.deepEqual(foundNowhere([short]), []);
  const line = shortLine(short);
  assert.match(line, /mooned, 1 of 2 in seeds 1 to 300, of 1000/);
  assert.deepEqual(flaggedIn(`one\n${line}\ntwo`), [line]);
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
