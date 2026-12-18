import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ADDED_SHARE,
  flaggedIn,
  type LaneSeen,
  MARGIN_LEAST,
  type PickSeen,
  type Weighed,
  weighedOf,
  weighingLines,
} from "../bin/picked.ts";

const made = (name: string, most: number, read: number, bodies: number, last: number | null) =>
  ({ name, most, read, bodies, last }) satisfies PickSeen;

const lane = (name: string, laid: number, seconds: number, picks: PickSeen[]): LaneSeen => ({
  name,
  star: name,
  first: { laid, seconds },
  after: { laid: 0, seconds: 0 },
  picks,
});

const weighed = (lanes: LaneSeen[], name: string): Weighed => {
  const found = weighedOf(lanes).picks.find((pick) => pick.name === name);
  assert.ok(found !== undefined, name);
  return found;
};

const shared = lane("shared", 120, 240, [
  made("common", 100, 100, 50, 10),
  made("rare", 150, 110, 1, 110),
  made("middle", 300, 110, 4, 40),
]);
const alone = lane("alone", 10, 50, [made("lone", 100, 8, 2, 8)]);

test("rarity is the bodies a pick found per thousand seeds it read", () => {
  assert.equal(weighed([shared], "common").rarity, 500);
  assert.equal(weighed([shared], "rare").rarity, 1000 / 110);
  assert.equal(weighed([alone], "lone").rarity, 250);
  assert.equal(weighed([lane("none", 0, 0, [made("unread", 10, 0, 0, null)])], "unread").rarity, 0);
});

test("the margin is the most a pick reads over the seed of its last body", () => {
  assert.equal(weighed([shared], "common").margin, 10);
  assert.equal(weighed([shared], "rare").margin, 150 / 110);
  assert.equal(weighed([shared], "middle").margin, 7.5);
});

test("only the seeds a pick needs past all the others' cost it, at the lane's seconds a seed", () => {
  assert.equal(weighed([shared], "rare").added, (110 - 40) * 2);
  assert.equal(weighed([shared], "common").added, 0);
  assert.equal(weighed([shared], "middle").added, 0);
  const tied = lane("tied", 50, 100, [made("one", 100, 30, 3, 30), made("two", 100, 30, 1, 30)]);
  assert.deepEqual(
    weighedOf([tied]).picks.map(({ added }) => added),
    [0, 0],
  );
});

test("a pick alone in its lane costs the lane to its last body", () => {
  assert.equal(weighed([alone], "lone").added, 8 * 5);
  assert.equal(weighed([shared, alone], "lone").share, 40 / 290);
  assert.equal(weighedOf([shared, alone]).seconds, 290);
});

test("a seed another plan of its star needs costs a pick the seconds of its plan after another", () => {
  const own: LaneSeen = {
    name: "own",
    star: "wild",
    first: { laid: 20, seconds: 40 },
    after: { laid: 30, seconds: 6 },
    picks: [made("near", 100, 40, 4, 10), made("far", 100, 40, 1, 40)],
  };
  const late = { ...lane("late", 25, 10, [made("late", 50, 25, 2, 25)]), star: "wild" };
  const sun = lane("sun", 100, 200, [made("sun", 200, 100, 1, 100)]);
  assert.equal(weighed([own, late, sun], "far").added, (25 - 10) * 0.2 + (40 - 25) * 2);
  assert.equal(weighed([own, sun], "far").added, (40 - 10) * 2);
  assert.equal(weighed([own, { ...late, star: "sun" }], "far").added, (40 - 10) * 2);
  assert.equal(
    weighed([own, { ...late, picks: [made("late", 50, 50, 0, null)] }], "far").added,
    30 * 0.2,
  );
  assert.equal(weighed([own, late, sun], "late").added, 25 * 0.4);
  assert.equal(weighedOf([own, late, sun]).seconds, 40 + 6 + 10 + 200);
});

test("a plan that laid no seed of a kind is weighed there at its mean seconds a seed", () => {
  const first = lane("first", 10, 20, [made("first", 100, 10, 1, 10)]);
  const late = { ...lane("late", 30, 3, [made("late", 100, 30, 9, 30)]), star: "first" };
  assert.equal(weighed([first, late], "first").added, 10 * 2);
  const after: LaneSeen = {
    ...first,
    first: { laid: 0, seconds: 0 },
    after: { laid: 10, seconds: 5 },
  };
  assert.equal(weighed([after], "first").added, 10 * 0.5);
});

test("a pick that lacks needs its lane to its most and is flagged", () => {
  const lacking = lane("lacking", 200, 400, [
    made("short", 200, 200, 0, null),
    made("found", 300, 200, 9, 20),
  ]);
  const short = weighed([lacking], "short");
  assert.equal(short.margin, null);
  assert.equal(short.flagged, true);
  assert.equal(short.added, (200 - 20) * 2);
  assert.equal(weighed([lacking], "found").added, 0);
  assert.equal(weighed([lane("solo", 50, 50, [made("solo", 50, 50, 0, null)])], "solo").added, 50);
});

test("a pick is flagged above its share of the job's seconds or under its least margin", () => {
  const atShare = lane("cost", 10, 10, [made("cheap", 1000, 10, 1, 10)]);
  const rest = lane("rest", 100, 10 / ADDED_SHARE - 10, [made("big", 1000, 100, 50, 100)]);
  assert.equal(weighed([atShare, rest], "cheap").share, ADDED_SHARE);
  assert.equal(weighed([atShare, rest], "cheap").flagged, false);
  const over = lane("cost", 10, 10.1, [made("dear", 1000, 10, 1, 10)]);
  assert.equal(weighed([over, rest], "dear").flagged, true);
  const at = lane("margin", 10, 1, [made("edge", 15, 10, 1, 15 / MARGIN_LEAST)]);
  const under = lane("margin", 10, 1, [made("near", 14, 10, 1, 15 / MARGIN_LEAST)]);
  assert.equal(weighed([at, rest], "edge").flagged, false);
  assert.equal(weighed([under, rest], "near").flagged, true);
});

test("the lines of the weighing name each pick, and a log yields only its flagged ones", () => {
  const lines = weighingLines(weighedOf([shared, alone]));
  for (const name of ["common", "rare", "middle", "lone"]) {
    assert.ok(
      lines.some((line) => line.trim().startsWith(`${name} `)),
      name,
    );
  }
  const log = ["common (same): Elvex 2", ...lines, "found in 12 s on 4 threads"].join("\n");
  const flagged = flaggedIn(log);
  assert.equal(flagged.length, 3);
  assert.match(flagged[0], /^picks weighed: 4, flagged 2, in 290 s of threads$/);
  assert.match(
    flagged[1],
    /^ {2}flagged: rare, shared: 1 in 110 seeds, .* margin 1\.36; adds 140 s/,
  );
  assert.match(flagged[2], /^ {2}flagged: lone, alone: .* adds 40 s, 13\.8 % of the job$/);
});
