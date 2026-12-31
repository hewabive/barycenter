import assert from "node:assert/strict";
import { test } from "node:test";
import { type Cut, dearLines, packedFiles, unevenLines } from "../bin/even.ts";
import { spentIn } from "../bin/spent.ts";

const CUTS: Cut[] = [
  { name: "one", files: ["long", "short", "tied"] },
  { name: "two", files: ["small"] },
  { name: "three", files: ["middle"] },
];
const SPENT = new Map([
  ["long", 500],
  ["short", 100],
  ["tied", 400],
  ["small", 200],
  ["middle", 300],
]);

test("groups within 1.3 times their mean are left as they are", () => {
  assert.deepEqual(
    unevenLines(
      CUTS,
      new Set(),
      new Map([
        ["small", 100],
        ["middle", 130],
        ["long", 120],
      ]),
    ),
    [],
  );
});

test("the longest group gives files to the others until none it gives shortens it by a twentieth", () => {
  assert.deepEqual(unevenLines(CUTS, new Set(), SPENT), [
    "uneven: one takes 1000 s, 2.0 times the mean of the groups, 500 s",
    "  move tied, 400 s, from one to two",
    "  move short, 100 s, from one to three",
    "  then the longest is two, 600 s",
  ]);
});

test("a file that stays with those that read its systems is never moved", () => {
  assert.deepEqual(unevenLines(CUTS, new Set(["long", "tied"]), SPENT), [
    "uneven: one takes 1000 s, 2.0 times the mean of the groups, 500 s",
    "  move short, 100 s, from one to two",
    "  then the longest is one, 900 s",
  ]);
  assert.deepEqual(unevenLines(CUTS, new Set(SPENT.keys()), SPENT), [
    "uneven: one takes 1000 s, 2.0 times the mean of the groups, 500 s",
    "  no file free to move evens it",
  ]);
});

test("a group of one file has nothing to give, and the next longest is told of in its place", () => {
  const cuts = [...CUTS, { name: "four", files: ["alone"] }];
  assert.deepEqual(unevenLines(cuts, new Set(SPENT.keys()), new Map([...SPENT, ["alone", 1100]])), [
    "uneven: one takes 1000 s, 1.5 times the mean of the groups, 650 s",
    "  no file free to move evens it",
  ]);
});

test("a group of cheap files counts for no mean and is given no file, and a dear file in it is told of", () => {
  const cheap = { name: "cheap", files: ["quick", "dear"], cheap: true };
  const spent = new Map([...SPENT, ["quick", 1], ["dear", 40]]);
  assert.deepEqual(
    unevenLines([...CUTS, cheap], new Set(), spent),
    unevenLines(CUTS, new Set(), SPENT),
  );
  assert.deepEqual(dearLines([...CUTS, cheap], spent), [
    "dear: dear takes 40 s in cheap, the group of cheap files: move it to another",
  ]);
});

test("the cheapest files and those not measured fill the processes evenly, and the rest are left out", () => {
  const files = [...SPENT.keys(), "new"];
  assert.deepEqual(packedFiles(files, SPENT, 2, 300), {
    groups: [
      ["middle", "new"],
      ["short", "small"],
    ],
    left: ["long", "tied"],
  });
  assert.deepEqual(packedFiles(files, SPENT, 3, 250), {
    groups: [["small"], ["short"], ["new"]],
    left: ["long", "tied", "middle"],
  });
});

test("the seconds of each test file, those of its loading among them, are read from the log of its group", () => {
  const log = [
    "✔ a planet cools (12.5ms)",
    "loaded in 398.5 s: test/ends.test.ts",
    "spent 511.3 s: test/iceball.test.ts",
    "spent 0.5 s: test/ends.test.ts",
    "spent 0.0 s: test/stub.test.ts",
    "passed in 512 s: iceball stub",
  ].join("\n");
  assert.deepEqual(
    spentIn(log),
    new Map([
      ["ends", 399],
      ["iceball", 511.3],
      ["stub", 0],
    ]),
  );
});
