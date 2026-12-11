import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { digestOf } from "../census/digest.ts";
import { pairsSheet } from "../census/pairs.ts";
import {
  BODY_ROWS,
  ROWS,
  rowsHeldBy,
  SYSTEM_ROWS,
  seenOf,
  summed,
  tallyOf,
} from "../census/rows.ts";
import { headOf, seedsOf, sheetOf } from "../census/sheet.ts";
import { sketched } from "./systems.ts";

const SEEDS = [36, 81, 92, 371];
const KINDS = [
  "sea",
  "frozen-sea",
  "snowball",
  "steam",
  "veiled",
  "lava",
  "ice",
  "desert",
  "barren",
];
const ZONED = ["zone-open", "zone-hot", "zone-cycling", "zone-frozen", "zone-thin"];

test("the digest of a folder follows names and bytes and not the order they were written in", () => {
  const root = mkdtempSync(join(tmpdir(), "census-"));
  const lay = (name: string, files: [string, string][]) => {
    const folder = join(root, name);
    mkdirSync(join(folder, "in"), { recursive: true });
    for (const [file, text] of files) {
      writeFileSync(join(folder, file), text);
    }
    return digestOf(pathToFileURL(`${folder}/`));
  };
  try {
    const first = lay("a", [
      ["one.ts", "1"],
      ["in/two.ts", "2"],
    ]);
    const same = lay("b", [
      ["in/two.ts", "2"],
      ["one.ts", "1"],
    ]);
    const other = lay("c", [
      ["one.ts", "1"],
      ["in/two.ts", "3"],
    ]);
    const renamed = lay("d", [
      ["one.ts", "1"],
      ["in/three.ts", "2"],
    ]);
    assert.equal(first, same);
    assert.equal(new Set([first, other, renamed]).size, 3);
  } finally {
    rmSync(root, { recursive: true });
  }
});

test("every row of the census has its own id, a sentence and a row before it to be a part of", () => {
  assert.ok(ROWS.length <= 161, `${ROWS.length} rows`);
  const known = new Set<string>();
  for (const { id, of, says } of ROWS) {
    assert.ok(!known.has(id), id);
    assert.ok(of === null || known.has(of), `${id} of ${of}`);
    assert.match(says, /^[A-Z][^|]*\.$/, id);
    known.add(id);
  }
  for (const row of SYSTEM_ROWS) {
    assert.ok(row.with === null || BODY_ROWS.some(({ id }) => id === row.with), row.id);
  }
});

test("a solid body is of one kind and one in the zone in one state", () => {
  for (const seed of SEEDS) {
    const system = sketched(seed, { star: null });
    for (const body of system.bodies) {
      const held = rowsHeldBy(seenOf(system, body));
      const times = (ids: string[]) => ids.filter((id) => held.has(id)).length;
      const label = `seed ${seed}, ${body.name}`;
      assert.equal(times(KINDS), held.has("solid") ? 1 : 0, label);
      assert.equal(times(ZONED), held.has("zone") ? 1 : 0, label);
      assert.equal(
        held.has("sea"),
        held.has("solid") && times(["sea-m", "sea-k", "sea-g", "sea-f", "sea-hotter"]) === 1,
        label,
      );
    }
  }
});

test("a body falls in one bin of a target at most, and a pair in one of each", () => {
  const binned: [string, string[], boolean][] = [
    ["giants", ["0", "0.1", "0.3", "0.5"].map((key) => `giants-stretch-${key}`), true],
    [
      "giants-sun",
      ["0.03", "0.1", "0.4", "1.3", "4.6", "16"].map((key) => `giants-sun-${key}`),
      false,
    ],
    ["pairs", ["1", "1.5", "2", "3"].map((key) => `pairs-ratio-${key}`), true],
    ["pairs", ["10", "20", "wide"].map((key) => `pairs-hill-${key}`), true],
    ["fgk", ["1", "2", "4"].map((key) => `fgk-inner-${key}`), false],
  ];
  for (const seed of SEEDS) {
    const system = sketched(seed, { star: null });
    for (const body of system.bodies) {
      const held = rowsHeldBy(seenOf(system, body));
      for (const [whole, bins, filled] of binned) {
        const times = bins.filter((id) => held.has(id)).length;
        const label = `seed ${seed}, ${body.name}, ${whole}`;
        assert.ok(times <= (held.has(whole) ? 1 : 0), label);
        assert.ok(!filled || times === (held.has(whole) ? 1 : 0), label);
      }
    }
  }
});

test("the counts of parts of a set add up to those of the whole", () => {
  const pair = SEEDS.slice(0, 2);
  const whole = tallyOf(pair);
  assert.deepEqual(summed(pair.map((seed) => tallyOf([seed]))), whole);
  assert.equal(whole.systems, pair.length);
  assert.ok(whole.solid > 0 && whole.bodies > whole.solid + whole.gas);
});

test("the sheet says what it was made from and each number with what it is of", () => {
  assert.deepEqual(seedsOf("first", 3), [1, 2, 3]);
  assert.deepEqual(seedsOf("document", 3), [13, 7932, 15851]);
  const head = headOf({ code: "ab", rows: "cd" }, "first", 1500, "process");
  const tally = Object.fromEntries(ROWS.map(({ id }) => [id, id === "bodies" ? 12345 : 7]));
  const lines = sheetOf(head, tally).split("\n");
  assert.equal(lines[0], head);
  assert.match(
    head,
    /^Made by `pnpm census` .* ab,.* cd: 1500 systems of the set first .* process layout/,
  );
  const empirical = headOf({ code: "ab", rows: "cd" }, "first", 1500, "empirical");
  assert.match(empirical, /^Made by `pnpm census --layout empirical` .* empirical layout\.$/);
  assert.ok(lines.some((line) => line.startsWith("| `solid` | 7 | 12 345 `bodies` | ")));
  assert.equal(lines.length, ROWS.length + 5 + pairsSheet(tally).length);
});
