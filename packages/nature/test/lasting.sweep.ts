import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, SUN_MASS, sketchSystem } from "../src/index.ts";
import type { Lasting } from "./lasting.ts";
import { spread } from "./spread.ts";

const ISSUES = [10, 12, 22, 26, 78, 158, 587];
const OWN_ISSUES = [223];
const WINDOW = Array.from({ length: 40 }, (_, at) => at + 1);
const lastingIn = (name: string, seeds: number[]) =>
  spread<Lasting[]>(new URL("./lasting.ts", import.meta.url), name, seeds, 3);
const HELD_FALLING = ["seed 20 own star, Taral"];
const heldOf = (failure: string) => HELD_FALLING.some((held) => failure.startsWith(`${held} `));

test("a body read at one age is at every later one a body, swallowed, freed, gathered or lost by a rule, it falls at one time whatever age it is read at, and the list of what a star swallowed names only bodies that were", async () => {
  const parts = [
    ...(await lastingIn("lastingAtSunOf", [...new Set([...ISSUES, ...WINDOW])])),
    ...(await lastingIn("lastingOf", [...WINDOW, ...OWN_ISSUES])),
  ].flat();
  const sumOf = (key: "reads" | "falls" | "losses" | "swung") =>
    parts.reduce((total, part) => total + part[key], 0);
  const failures = parts.flatMap((part) => part.failures).filter((failure) => !heldOf(failure));
  assert.deepEqual(failures, []);
  const told = `${sumOf("falls")} falls and ${sumOf("losses")} losses, ${sumOf("swung")} by cycles, in ${sumOf("reads")} reads`;
  assert.ok(sumOf("falls") > 0 && sumOf("swung") > 0, told);
});

test("a moon sixty degrees from another goes into its star with its planet", {
  todo: "Taral of seed 20, sixty degrees behind Eltua round Talir, is traced round Talir after Talir falls into Nodoon at 3.39678 billion years with its other moons, and is neither swallowed nor a body: issue #433, star-tides.md, Known wrong",
}, async () => {
  const failures = (await lastingIn("lastingOf", [20])).flat().flatMap((part) => part.failures);
  assert.deepEqual(failures.filter(heldOf), []);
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
