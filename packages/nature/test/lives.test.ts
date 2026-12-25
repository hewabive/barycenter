import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { baseCodeOf, baseIn, baseKept, type Laying, type Wanted } from "../bin/bases.ts";
import { type Costs, EMPIRICAL, kindsOf, planOf, SHARED, TWICE } from "../bin/jobs.ts";
import {
  apartLines,
  type Life,
  type Listed,
  type Lives,
  livesKept,
  livesListed,
} from "../bin/lives.ts";

const COSTS: Costs = { runs: [], seconds: {} };
const LISTED: Listed = { set: "first", systems: 2, detail: 1, code: "c0de", commit: "abcdef" };
const SEA: Life = {
  seed: 1,
  name: "One",
  kind: "sea world",
  solid: true,
  mass: 1,
  orbit: 1,
  gas: 0,
  lost: 0.001,
  heat: 288,
  air: 1,
  oxygen: 0,
  water: 1,
  open: 0.7,
  ice: 0,
  age: 4.5,
  since: null,
  ended: null,
  cause: null,
};
const ALIVE: Life = { ...SEA, seed: 2, name: "Two", kind: "living world", since: 0.6 };
const DRY: Life = { ...SEA, name: "Three", kind: "desert world", water: 0, open: 0 };

function told(one: Life[], two: Life[]): string[] {
  return apartLines(livesListed(LISTED, one), livesListed(LISTED, two)).slice(3);
}

test("what a compare laid of a commit is read again seed by seed, and not for another source, node, layout or detail", () => {
  const folder = mkdtempSync(join(tmpdir(), "bases-"));
  const wanted: Wanted = { code: baseCodeOf("one", "v1"), layout: "process", detail: 2 };
  const laying = (heat: number): Laying => ({
    reads: [
      { seed: 7, name: "Ab", kind: "ice world", heat, air: 0.1, oxygen: 1 / 3, living: false },
    ],
    found: [{ row: "detail-turned-2", seed: 7, name: "Ab", line: "seed 7 Ab" }],
  });
  try {
    baseKept(folder, wanted, new Map([[7, laying(100.1)]]));
    const path = baseKept(folder, wanted, new Map([[8, laying(200.2)]]));
    assert.deepEqual(
      [...baseIn(folder, wanted)],
      [
        [7, laying(100.1)],
        [8, laying(200.2)],
      ],
    );
    for (const other of [
      { code: baseCodeOf("two", "v1") },
      { code: baseCodeOf("one", "v2") },
      { layout: "empirical" as const },
      { detail: 1 },
    ]) {
      assert.equal(baseIn(folder, { ...wanted, ...other }).size, 0, JSON.stringify(other));
    }
    writeFileSync(path, readFileSync(path, "utf8").slice(0, 90));
    assert.equal(baseIn(folder, wanted).size, 0);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

test("a list counts the living and the open seas, holds its bodies by seed and name and reads back as it was", () => {
  const folder = mkdtempSync(join(tmpdir(), "lives-"));
  try {
    const listed = livesListed(LISTED, [ALIVE, DRY, SEA]);
    assert.deepEqual([listed.living, listed.seas], [1, 2]);
    assert.deepEqual(
      listed.bodies.map(({ name }) => name),
      ["One", "Three", "Two"],
    );
    const text = readFileSync(livesKept(listed, folder), "utf8");
    assert.deepEqual(JSON.parse(text) as Lives, listed);
    assert.equal(
      text,
      readFileSync(livesKept(livesListed(LISTED, [SEA, ALIVE, DRY]), folder), "utf8"),
    );
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

test("two lists side by side name the bodies that live or have an open sea in one alone, and those missing", () => {
  assert.deepEqual(told([SEA, ALIVE, DRY], [SEA, ALIVE, DRY]), [
    "living in the first alone: 0",
    "living in the second alone: 0",
    "open seas in the first alone: 0",
    "open seas in the second alone: 0",
    "bodies in the first alone: 0",
    "bodies in the second alone: 0",
  ]);
  const frozen: Life = {
    ...ALIVE,
    kind: "frozen sea world",
    heat: 240,
    since: null,
    ended: 3,
    cause: "dry",
  };
  const lines = told([SEA, ALIVE], [frozen, DRY]);
  assert.deepEqual(
    lines.filter((line) => !line.startsWith(" ")),
    [
      "living in the first alone: 1",
      "living in the second alone: 0",
      "open seas in the first alone: 2",
      "open seas in the second alone: 0",
      "bodies in the first alone: 1: 1 One",
      "bodies in the second alone: 1: 1 Three",
    ],
  );
  assert.match(lines[2], /first: {2}living world, 288 K, .* alive since 0\.6$/);
  assert.match(lines[3], /second: frozen sea world, 240 K, .* life ended at 3, dry$/);
  assert.ok(lines.includes("    second: missing"));
});

test("a run in GitHub Actions makes the sheet of the empirical layout with the rest, or when that is named, and not with the census of the other", () => {
  assert.ok(kindsOf("").includes(EMPIRICAL));
  const sheets = (only: string) => [
    ...new Set(
      planOf(kindsOf(only), new Set(), COSTS).flatMap(({ units }) =>
        units.map(({ name }) => SHARED.exec(name)?.[1] ?? name),
      ),
    ),
  ];
  assert.deepEqual(sheets("census"), ["census"]);
  assert.deepEqual(sheets(EMPIRICAL), [EMPIRICAL]);
});

test("lists of other systems are not set side by side", () => {
  const [one, two] = [2, 3].map((systems) => livesListed({ ...LISTED, systems }, [SEA]));
  assert.throws(() => apartLines(one, two), /The lists are of other systems/);
});

test("a run in GitHub Actions lays the systems of the census at detail 2 only when that is named, in shares", () => {
  assert.equal(kindsOf("").includes(TWICE), false);
  const jobs = planOf(kindsOf(TWICE), new Set(), COSTS);
  const shares = jobs.filter(({ units }) => units[0].shared);
  assert.ok(shares.length > 1);
  assert.deepEqual(
    jobs.filter((job) => !shares.includes(job)).map(({ name, stage }) => `${name} ${stage}`),
    [`${TWICE} compose`],
  );
  assert.ok(shares.every(({ name }) => name.startsWith(`${TWICE}-share-`)));
  assert.ok(planOf(["census"], new Set(), COSTS).every(({ name }) => !name.startsWith(TWICE)));
});
