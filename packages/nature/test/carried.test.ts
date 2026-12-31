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
  SMALL_SHARES,
  sharesIn,
  wholeText,
} from "../bin/carried.ts";
import { type Costs, carriedBy, type Job, planOf, uncarried } from "../bin/jobs.ts";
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

test("a sheet of every fourth disk keeps four digests, each of as many disks as one of sixteen, and is carried by each once", () => {
  const digests = DIGESTS.slice(0, SMALL_SHARES);
  const small = wholeText(PAGE, "abcdef012345", { key: KEY, digests });
  assert.deepEqual(sharesIn(small), { key: KEY, digests });
  const tried = Array.from({ length: 5 }, (_, at) => carryingOf(carriedTo(small, at), KEY).share);
  assert.deepEqual(tried, [0, 1, 2, 3, null]);
  assert.match(carriedTo(small, 2).split("\n")[2], /by shares 0, 1 of 4, /);
  const cut = wholeText(PAGE, "abcdef012345", { key: KEY, digests: DIGESTS.slice(1) });
  assert.equal(sharesIn(cut), null);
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
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((at) => `forming-stars-carry-${at}-of-8`),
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
  assert.deepEqual(uncarried(namesAt("compose"), carried), [
    "forming",
    "forming-laid",
    "forming-stars-laid",
  ]);
});

test("without a sheet to carry the plan is as it was, and no plan passes the jobs of the account", () => {
  const plain = planOf(["forming", "census"], new Set(), COSTS);
  assert.equal(
    plain.some(({ stage }) => ["carry", "carried", "whole"].includes(stage)),
    false,
  );
  const carry = new Set(["forming-stars", "forming"]);
  const jobs = planOf(["forming", "census"], new Set(), COSTS, carry);
  const begun = jobs.filter(({ stage }) => ["first", "carry", "then"].includes(stage));
  assert.ok(begun.length <= 20);
  const waiting = jobs.filter(({ stage }) => stage === "whole").map(({ name }) => name);
  assert.ok(waiting.length > 0 && waiting.every((name) => /^forming(-stars)?-share-/.test(name)));
  assert.ok(
    jobs.every(({ name, stage }) => stage === "whole" || !/^forming(-stars)?-share-/.test(name)),
  );
});

test("the ladder and the layer share the jobs that lay their disks, and one is cut alone where the other stands", () => {
  const costs: Costs = {
    runs: [],
    seconds: {
      setup: [20],
      "forming-ladder": [300],
      "forming-layer": [360],
      "forming-stars-ladder": [1760],
      "forming-stars-layer": [1730],
    },
  };
  const named = (jobs: Job[]) => jobs.map(({ name }) => name).sort();
  const isLaid = ({ stage }: Job) => stage !== "compose";
  const standing = ["forming", "forming-stars"];
  const both = planOf(["forming"], new Set(standing), costs);
  assert.deepEqual(named(both.filter(isLaid)), [
    "forming-laid-share-0-of-1",
    ...[0, 1, 2].map((at) => `forming-stars-laid-share-${at}-of-3`),
  ]);
  const composed = both.filter((job) => !isLaid(job));
  assert.deepEqual(named(composed), ["forming-laid", "forming-stars-laid"]);
  assert.deepEqual(
    composed.flatMap(({ units }) => units.flatMap(({ sheets }) => sheets)).sort(),
    ["ladder", "layer", "stars-ladder", "stars-layer"].map(
      (name) => `docs/generated/forming-${name}.md`,
    ),
  );
  const alone = planOf(
    ["forming"],
    new Set([...standing, "forming-ladder", "forming-stars-ladder"]),
    costs,
  );
  assert.deepEqual(named(alone), [
    "forming-layer",
    "forming-stars-layer",
    ...[0, 1, 2].map((at) => `forming-stars-layer-share-${at}-of-3`),
  ]);
});

test("the sheets of the Sun and of stars share the jobs that grow their disks, dear as the two together, but not while one may be carried", () => {
  const laidIn = (left: string[], carry: string[] = []) =>
    planOf(
      ["forming"],
      new Set([
        "forming-ladder",
        "forming-layer",
        "forming-stars-ladder",
        "forming-stars-layer",
        ...left,
      ]),
      COSTS,
      new Set(carry),
    ).filter(({ stage }) => stage !== "compose" && stage !== "carry" && stage !== "carried");
  const both = laidIn([]);
  assert.ok(both.every(({ name }) => /^forming-both-share-\d+-of-24$/.test(name)));
  assert.equal(both.length, 24);
  assert.ok(laidIn(["forming"]).every(({ name }) => name.startsWith("forming-stars-share-")));
  assert.ok(laidIn([], ["forming"]).every(({ name }) => /^forming(-stars)?-share-/.test(name)));
});

test("a run of every disk names its shares apart from those of every fourth, so that neither takes the other's seconds, and leaves the ladder and the layer as they are", () => {
  const planned = (costs: Costs, carry: string[] = []) =>
    planOf(["forming"], new Set(), costs, new Set(carry), true);
  const jobs = planned(COSTS);
  const shares = jobs.filter(({ name }) => /^forming-both-full-share-\d+-of-82$/.test(name));
  assert.equal(shares.length, 82);
  const known = { ...COSTS, seconds: { ...COSTS.seconds, "forming-both-full": [6000] } };
  const cut = planned(known).filter(({ name }) => name.startsWith("forming-both-full-share-"));
  assert.equal(cut.length, 10);
  const composed = jobs.filter(({ stage }) => stage === "compose");
  assert.deepEqual(
    composed.map(({ name }) => name),
    ["forming-laid", "forming-stars-laid", "forming-both-full"],
  );
  assert.deepEqual(
    composed
      .flatMap(({ units }) => units.flatMap(({ sheets }) => sheets))
      .slice(-2)
      .sort(),
    ["docs/generated/forming-stars.md", "docs/generated/forming.md"],
  );
  const tried = planned(COSTS, ["forming"]);
  const waiting = tried.filter(({ stage }) => stage === "whole").map(({ name }) => name);
  assert.ok(waiting.length > 0);
  assert.ok(waiting.every((name) => name.startsWith("forming-full-share-")));
  assert.deepEqual(uncarried(waiting, carriedBy(["docs/generated/forming.md"])), []);
});

test("the lanes of the sweeps and the shares of the census are planned once each, the lanes first, and a sheet in shares is composed at the end", () => {
  const jobs = planOf(["sweeps", "census", "census-2"], new Set(), COSTS);
  const namesAt = (...stages: string[]) =>
    jobs.filter(({ stage }) => stages.includes(stage)).map(({ name }) => name);
  const isLane = (name: string) => name.startsWith("sweeps-");
  assert.equal(namesAt("first").filter(isLane).length, LANES.length);
  assert.deepEqual(
    namesAt("then", "last").filter(isOfCensus).sort(),
    [0, 1, 2].map((at) => `census-share-${at}-of-3`),
  );
  assert.deepEqual(namesAt("compose"), ["census", "census-2"]);
});
