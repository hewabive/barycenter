import assert from "node:assert/strict";
import { test } from "node:test";
import type { Births } from "./births.ts";
import { spread } from "./spread.ts";
import { GIVEN } from "./world.ts";

const SEEDS = [
  ...Array.from({ length: 60 }, (_, at) => at + 1),
  ...Array.from({ length: 30 }, (_, at) => GIVEN.merged + at),
];

test("what a body was born with is the same at every age", async () => {
  const told = await spread<Births>(new URL("./births.ts", import.meta.url), "birthsOf", SEEDS, 3);
  assert.deepEqual(
    told.flatMap(({ moved }) => moved),
    [],
  );
  const stars = told.reduce((sum, each) => sum + each.stars, 0);
  const bodies = told.reduce((sum, each) => sum + each.bodies, 0);
  assert.ok(stars > 300 && bodies > 3000, `${stars} stars and ${bodies} bodies read again`);
});
