import assert from "node:assert/strict";
import { test } from "node:test";
import { COUNTED, type Line, type Reader, type Status } from "../solar/card.ts";
import { checkedOf, scored, sealedLine, sheetOf, type Told, valuesOf } from "../solar/score.ts";
import type { RunName } from "../src/solar.ts";

const NOWHERE: Reader = () => {
  throw new Error("Nothing is read here.");
};

function lineOf(id: string, status: Status, value: (read: Reader) => number): Line {
  const part = { body: "Earth", measure: "ground", unit: "K", least: 0, most: 1, of: value };
  return { id, observable: id, status, runs: COUNTED, source: "a test", parts: [part] };
}

function toldOf(inside: Record<string, number>, tuned: Record<string, number>): Told {
  const runs: RunName[] = [...COUNTED, "tuned"];
  return Object.fromEntries(
    runs.map((run, at) => {
      const by = run === "tuned" ? tuned : inside;
      return [
        run,
        Object.fromEntries(Object.entries(by).map(([id, many]) => [id, [at < many ? 0.5 : 2]])),
      ];
    }),
  );
}

test("a row is held in six runs or more, fragile in two to five, failed below", () => {
  const card = ["held", "fragile", "low", "fails", "set"].map((id) =>
    lineOf(id, id === "set" ? "CS" : "C", () => 0),
  );
  const told = toldOf({ held: 6, fragile: 5, low: 2, fails: 1, set: 0 }, { held: 0, fragile: 9 });
  const scores = scored(card, told, false);
  assert.deepEqual(
    scores.map(({ verdict, passes }) => [verdict, passes]),
    [
      ["held", 6],
      ["fragile", 5],
      ["fragile", 2],
      ["fails", 1],
      ["set", 0],
    ],
  );
  assert.deepEqual(
    scores.map(({ tuned }) => tuned),
    [false, true, null, null, null],
  );
});

test("a row any run may reach is held by one run and fails with none", () => {
  const card = ["one", "none"].map((id): Line => ({ ...lineOf(id, "C", () => 0), anyRun: true }));
  const scores = scored(card, toldOf({ one: 1, none: 0 }, { one: 0, none: 9 }), false);
  assert.deepEqual(
    scores.map(({ verdict, passes, tuned }) => [verdict, passes, tuned]),
    [
      ["held", 1, false],
      ["fails", 0, true],
    ],
  );
});

test("a joint row passes in a run only where all its parts pass", () => {
  const parts = [0.5, 2].map((value) => ({
    body: "Earth",
    measure: "air",
    unit: "bar",
    most: 1,
    of: () => value,
  }));
  const joint: Line = {
    id: "X",
    observable: "X",
    status: "C",
    runs: COUNTED,
    source: "a test",
    parts,
  };
  const told: Told = Object.fromEntries(
    COUNTED.map((run, at) => [run, { X: at < 3 ? [0.5, 0.5] : [0.5, 2] }]),
  );
  const [score] = scored([joint], told, false);
  assert.equal(score.passes, 3);
  assert.equal(score.verdict, "fragile");
});

test("held-out rows are measured only when sealed, and the sealed line says no value", () => {
  const never = () => {
    throw new Error("A held-out row was measured in the open.");
  };
  const card = [lineOf("open", "C", () => 0.25), lineOf("hidden", "H", never)];
  assert.deepEqual(valuesOf(card, NOWHERE, false), { open: [0.25] });
  const hidden = [lineOf("open", "C", never), lineOf("hidden", "H", () => 0.375)];
  const values = valuesOf(hidden, NOWHERE, true);
  assert.deepEqual(values, { hidden: [0.375] });
  const told: Told = Object.fromEntries(COUNTED.map((run) => [run, values]));
  const scores = scored(hidden, told, true);
  assert.deepEqual(
    scores.map(({ line }) => line.id),
    ["hidden"],
  );
  const sheet = sheetOf("head", scores);
  assert.ok(sheet.includes("| hidden |") && !sheet.includes("| open |"));
  const line = sealedLine("sealed/solar.md", scores);
  assert.equal(line, "sealed/solar.md: 1 held-out row");
  assert.ok(!line.includes("0.375"));
});

test("the check of the sheet fails when one value of a row moved, and names that row alone", () => {
  const card = ["E1", "E2", "E3"].map((id) => lineOf(id, "C", () => 0));
  const told = toldOf({ E1: 8, E2: 5, E3: 1 }, { E1: 0, E2: 9, E3: 9 });
  const sheet = sheetOf("head", scored(card, told, false));
  assert.deepEqual(checkedOf("solar.md", sheet, sheet), {
    current: true,
    told: ["solar.md holds the rows the present card and runs make."],
  });
  const lines = sheet.split("\n");
  const at = lines.findIndex((line) => line.startsWith("| E2 | Earth |"));
  const tampered = lines[at].replace("| 0.5 |", "| 0.6 |");
  assert.notEqual(tampered, lines[at]);
  const has = lines.map((line, index) => (index === at ? tampered : line)).join("\n");
  assert.deepEqual(checkedOf("solar.md", has, sheet), {
    current: false,
    told: [
      "solar.md is not what the present card and runs make; moved: E2.",
      `  has:  ${tampered}`,
      `  want: ${lines[at]}`,
    ],
  });
  const headMoved = checkedOf("solar.md", sheet.replace("head", "old head"), sheet);
  assert.equal(headMoved.current, false);
  assert.equal(
    headMoved.told[0],
    "solar.md is not what the present card and runs make; moved: head.",
  );
  assert.equal(checkedOf("solar.md", null, sheet).current, false);
});
