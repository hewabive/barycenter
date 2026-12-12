import assert from "node:assert/strict";
import { test } from "node:test";
import { suppressionOf } from "../src/architecture.ts";
import { STAR_LEAST } from "../src/index.ts";
import type { Made } from "./empirical.ts";
import { spread } from "./spread.ts";
import { coinedOf } from "./systems.ts";

const SEEDS = 500;
const ISSUED = [267, 657, 703];
const THREADS = 2;

let madeOnce: Promise<Made[]> | null = null;

function made(): Promise<Made[]> {
  const seeds = [
    ...Array.from({ length: SEEDS }, (_, at) => at + 1),
    ...ISSUED.filter((seed) => seed > SEEDS),
  ];
  madeOnce ??= spread<Made[]>(
    new URL("./empirical.ts", import.meta.url),
    "madeOf",
    seeds,
    THREADS,
  ).then((parts) => parts.flat());
  return madeOnce;
}

test("every system of seeds 1 to 500 is made in the empirical layout", async () => {
  let planets = 0;
  for (const { seed, bodies, planets: kept } of (await made()).filter(
    ({ seed }) => seed <= SEEDS,
  )) {
    assert.ok(bodies > 0, `seed ${seed}`);
    planets += kept;
  }
  assert.ok(planets > SEEDS, `${planets}`);
});

test("the S_bin coin of every zone of seeds 1 to 500 and of issue #239 reads its nearest stellar companion at every level, never a brown dwarf (Moe and Kratter 2021)", async () => {
  let brown = 0;
  let under = 0;
  for (const { seed, zones } of await made()) {
    for (const { zone, level, under: deep, nearest, stellar } of coinedOf(zones)) {
      const where = `seed ${seed}, ${zone.star} at level ${level}`;
      assert.equal(zone.companion, stellar, where);
      assert.equal(
        suppressionOf(zone.companion ?? undefined),
        suppressionOf(stellar ?? undefined),
        where,
      );
      if (nearest !== null && nearest.mass < STAR_LEAST) {
        brown++;
        assert.notEqual(zone.companion, nearest.orbit, where);
      }
      if (deep && stellar !== null) {
        under++;
      }
    }
  }
  assert.ok(
    brown > 0 && under > 0,
    `${brown} zones beside a brown dwarf, ${under} round a companion's group`,
  );
});
