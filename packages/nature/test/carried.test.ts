import assert from "node:assert/strict";
import { test } from "node:test";
import {
  carriedText,
  carryingOf,
  currentIn,
  digestOf,
  type Part,
  refusedBy,
  SHARES,
  sharesIn,
  wholeText,
} from "../bin/carried.ts";
import { type Costs, carriedBy, type Kind, planOf, uncarried } from "../bin/jobs.ts";
import { LANES } from "../bin/sweeps.ts";

const HEAD = "Made by `pnpm forming` from the code it reaches, aa: 4000 disks.";
const PAGE = [HEAD, "", "## Score", "", "| `miss` | 0.4 |", ""].join("\n");
const KEY = "0123456789abcdef";
const DIGESTS = Array.from({ length: SHARES }, (_, at) => [
  `${at.toString(16)}0000000`,
  "ffffffff",
]);
const WHOLE = wholeText(PAGE, "abcdef012345", { key: KEY, digests: DIGESTS });
const COSTS: Costs = {
  runs: [],
  seconds: { setup: [20], "forming-stars": [11520], forming: [2400], census: [720] },
};
const PART: Part = {
  shown: "sheet",
  reached: "code",
  share: 2,
  at: 0,
  of: 2,
  count: 600,
  differs: null,
};

function isOfCensus(name: string): boolean {
  return name.startsWith("census-share-");
}

function carriedTo(text: string, times: number): string {
  return Array.from({ length: times }).reduce<string>(
    (now, _, at) => carriedText(now, `the 9 declarations of 2 files it reaches, b${at}`),
    text,
  );
}

test("a carried sheet says it is not whole, on what commit it last was and which shares were tried, and moves no other line", () => {
  assert.match(WHOLE.split("\n")[2], /^Whole: every disk .* over commit abcdef012345\.$/);
  const carried = carriedTo(WHOLE, 3).split("\n");
  assert.match(
    carried[2],
    /^Carried, not whole: .* commit abcdef012345 and carried 3 times since, by shares 0, 1, 2 of 16, /,
  );
  assert.deepEqual(
    carried.filter((_, at) => at !== 2),
    WHOLE.split("\n").filter((_, at) => at !== 2),
  );
});

test("a sheet is current for the code of its first line or for the last it was carried to", () => {
  const reached = "the 9 declarations of 2 files it reaches, b1";
  assert.equal(currentIn(WHOLE, HEAD, reached), true);
  assert.equal(currentIn(WHOLE, "another head", reached), false);
  assert.equal(currentIn(carriedTo(WHOLE, 2), "another head", reached), true);
  assert.equal(currentIn(carriedTo(WHOLE, 3), "another head", reached), false);
});

test("the share tried is the count of carries, none after ten, after other code outside src or without digests", () => {
  assert.deepEqual(sharesIn(WHOLE), { key: KEY, digests: DIGESTS });
  const tried = Array.from({ length: 11 }, (_, at) => carryingOf(carriedTo(WHOLE, at), KEY).share);
  assert.deepEqual(tried, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, null]);
  assert.equal(carryingOf(WHOLE, "fedcba9876543210").share, null);
  assert.equal(carryingOf(PAGE, KEY).share, null);
});

test("a sheet is carried only when each part of the share reported, by one code, and none differs", () => {
  const other = { ...PART, at: 1 };
  assert.equal(refusedBy([PART, other], 2, "code"), null);
  assert.match(refusedBy([PART], 2, "code") ?? "", /^1 of the 2 parts/);
  assert.match(refusedBy([PART, PART], 2, "code") ?? "", /^1 of the 2 parts/);
  assert.match(refusedBy([], 2, "code") ?? "", /^0 of the parts/);
  assert.match(refusedBy([PART, other], 3, "code") ?? "", /another share/);
  assert.match(refusedBy([PART, other], 2, "newer") ?? "", /other code/);
  assert.match(
    refusedBy([{ ...PART, differs: "round 0.2 Suns" }], 2, "code") ?? "",
    /other disks round 0\.2 Suns$/,
  );
});

test("a digest holds each number to its last digit, its sign and what is no number", () => {
  assert.equal(digestOf([1, 0.1]), digestOf([1.0, 0.1]));
  assert.notEqual(digestOf([0.1]), digestOf([0.1 + 2 ** -56]));
  assert.notEqual(digestOf([0]), digestOf([-0]));
  assert.notEqual(digestOf([Number.NaN]), digestOf([null]));
});

test("the shares of a sheet that a share may carry wait for its parts, and fall away when it is carried", () => {
  const jobs = planOf(["forming"], new Set(), COSTS, new Set(["forming-stars", "forming"]));
  const namesAt = (stage: string) =>
    jobs.filter((job) => job.stage === stage).map(({ name }) => name);
  assert.deepEqual(namesAt("carry"), [
    ...[0, 1, 2, 3].map((at) => `forming-stars-carry-${at}-of-4`),
    "forming-carry-0-of-1",
  ]);
  assert.deepEqual(namesAt("carried"), ["forming-stars-carried+forming-carried"]);
  assert.equal(
    [...namesAt("first"), ...namesAt("then")].some((name) => /^forming(-stars)?-share/.test(name)),
    false,
  );
  const whole = namesAt("whole");
  assert.equal(whole.filter((name) => name.startsWith("forming-stars-share-")).length, 20);
  assert.ok(whole.every((name) => name.includes("-share-")));
  const carried = carriedBy(["docs/generated/forming-stars.md"]);
  assert.deepEqual(
    uncarried(whole, carried),
    whole.filter((name) => name.startsWith("forming-share-")),
  );
  assert.deepEqual(uncarried(namesAt("compose"), carried), ["forming"]);
});

test("without a sheet to carry the plan is as it was, and no plan passes the jobs of the account", () => {
  const plain = planOf(["forming", "census"], new Set(), COSTS);
  assert.equal(
    plain.some(({ stage }) => ["carry", "carried", "whole"].includes(stage)),
    false,
  );
  for (const kinds of [
    ["forming", "census"] as const,
    ["forming", "census", "examples"] as const,
  ]) {
    const jobs = planOf([...kinds], new Set(), COSTS, new Set(["forming-stars", "forming"]));
    const count = (...stages: string[]) =>
      jobs.filter(({ stage }) => stages.includes(stage)).length;
    assert.ok(count("find", "first") <= 20);
    assert.ok(count("first", "carry", "then") <= 20);
    const waiting = jobs.filter(({ stage }) => stage === "whole").map(({ name }) => name);
    assert.ok(waiting.length > 0 && waiting.every((name) => /^forming(-stars)?-share-/.test(name)));
    assert.ok(
      jobs.every(({ name, stage }) => stage === "whole" || !/^forming(-stars)?-share-/.test(name)),
    );
  }
});

test("the census shares and the lanes of the sweeps start beside the search of the examples in a slot kept for them, and the shares are composed apart from the rest", () => {
  const plannedOf = (...kinds: Kind[]) => {
    const jobs = planOf(["sweeps", "census", "census-2", ...kinds], new Set(), COSTS);
    return (stage: string) => jobs.filter((job) => job.stage === stage).map(({ name }) => name);
  };
  const beside = plannedOf("examples");
  assert.deepEqual(
    beside("count").sort(),
    [0, 1, 2].map((at) => `census-share-${at}-of-3`),
  );
  assert.equal(beside("find").length + beside("first").length, 19);
  assert.equal([...beside("then"), ...beside("last")].some(isOfCensus), false);
  const isLane = (name: string) => name.startsWith("sweeps-");
  assert.deepEqual([...beside("then"), ...beside("last"), ...beside("count")].filter(isLane), []);
  assert.equal([...beside("first"), ...beside("lanes")].filter(isLane).length, LANES.length);
  assert.deepEqual([beside("counted"), beside("compose")], [["census"], ["census-2"]]);
  const alone = plannedOf();
  assert.deepEqual([...alone("lanes"), ...alone("count"), ...alone("counted")], []);
  assert.equal([...alone("then"), ...alone("last")].filter(isOfCensus).length, 3);
  assert.deepEqual(alone("compose"), ["census", "census-2"]);
});
