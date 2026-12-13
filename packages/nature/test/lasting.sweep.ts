import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, SUN_MASS, sketchSystem } from "../src/index.ts";
import type { Lasting } from "./lasting.ts";
import { spread } from "./spread.ts";

const ISSUES = [10, 12, 22, 26, 78, 158, 587];
const OWN_ISSUES = [223];
const WINDOW = Array.from({ length: 40 }, (_, at) => at + 1);
const NEVER_SEEN: [label: string, issue: number][] = [["seed 23 own star, Ardox", 393]];
const lastingIn = (name: string, seeds: number[]) =>
  spread<Lasting[]>(new URL("./lasting.ts", import.meta.url), name, seeds, 3);

test("a body read at one age is at every later one a body, swallowed, freed, gathered or lost by a rule, it falls at one time whatever age it is read at, and the list of what a star swallowed names only bodies that were", async () => {
  const parts = [
    ...(await lastingIn("lastingAtSunOf", [...new Set([...ISSUES, ...WINDOW])])),
    ...(await lastingIn("lastingOf", [...WINDOW, ...OWN_ISSUES])),
  ].flat();
  const sumOf = (key: "reads" | "falls" | "losses" | "swung") =>
    parts.reduce((total, part) => total + part[key], 0);
  const failures = parts.flatMap((part) => part.failures);
  const heldBy = (failure: string) => NEVER_SEEN.some(([label]) => failure.startsWith(`${label} `));
  assert.deepEqual(
    failures.filter((failure) => !heldBy(failure)),
    [],
  );
  assert.deepEqual(
    NEVER_SEEN.filter(([label]) => !failures.some((failure) => failure.startsWith(`${label} `))),
    [],
    "a case held by its issue no longer shows",
  );
  const told = `${sumOf("falls")} falls and ${sumOf("losses")} losses, ${sumOf("swung")} by cycles, in ${sumOf("reads")} reads`;
  assert.ok(sumOf("falls") > 0 && sumOf("swung") > 0, told);
});

test("the list of what a brown dwarf swallowed names only bodies that were", {
  todo: "Ardox of seed 23, 0.385 Earths at 0.00672 AU round Arshan, a brown dwarf of 0.034 Suns 0.00496 AU wide, is listed as it grows at 41.37 thousand years inside 1.5 radii of Arshan and falls at once, so Arshan lists a body no read shows: issue #393, star-tides.md, Known wrong",
}, async () => {
  const parts = (await lastingIn("lastingOf", [23])).flat();
  assert.deepEqual(
    parts.flatMap(({ failures }) => failures),
    [],
  );
});

test("a moon is a body while its planet is wide, as it was before and is after", () => {
  for (const age of [0.0025, 0.003, 0.004]) {
    const { bodies } = sketchSystem(2, { star: SUN_MASS, age: age * GIGAYEAR });
    assert.ok(
      bodies.some(({ name }) => name === "Momim"),
      `Momim at ${age} billion years`,
    );
  }
});
