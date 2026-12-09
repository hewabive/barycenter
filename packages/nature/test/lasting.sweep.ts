import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, SUN_MASS, sketchSystem } from "../src/index.ts";
import type { Lasting } from "./lasting.ts";
import { spread } from "./spread.ts";

const ISSUES = [10, 12, 22, 26, 158, 587];
const OWN_ISSUES = [223];
const WINDOW = Array.from({ length: 40 }, (_, at) => at + 1);
const lastingIn = (name: string, seeds: number[]) =>
  spread<Lasting[]>(new URL("./lasting.ts", import.meta.url), name, seeds, 3);

test("a body read at one age is at every later one a body, swallowed, freed, gathered or lost by a rule, it falls at one time whatever age it is read at, and the list of what a star swallowed names only bodies that were", async () => {
  const parts = [
    ...(await lastingIn("lastingAtSunOf", [...new Set([...ISSUES, ...WINDOW])])),
    ...(await lastingIn("lastingOf", [...WINDOW, ...OWN_ISSUES])),
  ].flat();
  const sumOf = (key: "reads" | "falls" | "losses" | "swung") =>
    parts.reduce((total, part) => total + part[key], 0);
  assert.deepEqual(
    parts.flatMap(({ failures }) => failures),
    [],
  );
  const told = `${sumOf("falls")} falls and ${sumOf("losses")} losses, ${sumOf("swung")} by cycles, in ${sumOf("reads")} reads`;
  assert.ok(sumOf("falls") > 0 && sumOf("swung") > 0, told);
});

test("a moon is a body while its planet is wide, as it was before and is after", {
  todo: "Kerais of seed 78, a moon of Taveth round the Sun whose nearest point lies at 6.15·10^7 m, is missing at 0.0049 and 0.00505 billion years, while Taveth is 4.47·10^7 m wide, and a body again at 0.0051: issue #263, moon-tides.md, Known wrong",
}, () => {
  for (const age of [0.0049, 0.00505, 0.0051]) {
    const { bodies } = sketchSystem(78, { star: SUN_MASS, age: age * GIGAYEAR });
    assert.ok(
      bodies.some(({ name }) => name === "Kerais"),
      `Kerais at ${age} billion years`,
    );
  }
});
