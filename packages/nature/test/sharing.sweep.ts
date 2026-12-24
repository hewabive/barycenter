import assert from "node:assert/strict";
import { type TestContext, test } from "node:test";
import { swept } from "../bin/swept.ts";
import { examplesOf, keptNow } from "./examples.ts";
import type { Shares } from "./sharing.ts";
import { spread } from "./spread.ts";

const FIRST = 1201;
const LAST = 1880;
const seedsOf = (first: number, last: number) =>
  Array.from({ length: last - first + 1 }, (_, at) => first + at);

const pickedOf = () => new Set(keptNow().picks.sharedPlanet.map(([seed]) => seed));
const laidOf = (seeds: number[]) =>
  spread<Shares>(new URL("./sharing.ts", import.meta.url), "sharesOf", seeds, 3);

let shared: Promise<Shares[] | null> | undefined;
const sharedOnce = () =>
  (shared ??= swept([...seedsOf(FIRST, LAST), ...seedsOf(2721, 2760), ...pickedOf()], laidOf));
const sumOf = (parts: Shares[], key: "chases" | "rimmed" | "moons" | "planets") =>
  parts.reduce((total, part) => total + part[key], 0);
const skipped = (t: TestContext) =>
  t.skip("a share of the seeds, held to the counts where the shares are composed");

test("bodies that share an orbit keep apart and trade places", async (t) => {
  const parts = await sharedOnce();
  if (parts === null) {
    skipped(t);
    return;
  }
  const laid = new Set(parts.flatMap(({ seeds }) => seeds));
  for (const { seed, label } of examplesOf("sharedPlanet")) {
    assert.ok(laid.has(seed), label);
  }
  const chases = sumOf(parts, "chases");
  const rimmed = sumOf(parts, "rimmed");
  const moons = sumOf(parts, "moons");
  const planets = sumOf(parts, "planets");
  assert.ok(chases > 0 && chases < 40, `pairs that trade places ${chases}`);
  assert.ok(rimmed > 0 && rimmed <= chases, `${rimmed} of them still at the rim of a ring`);
  assert.ok(moons < 2500, `moons at the points ahead of and behind a moon ${moons}`);
  assert.ok(planets > 0 && planets < 25, `planets that share an orbit ${planets}`);
});

test("giants keep moons at the points ahead of and behind their moons", async (t) => {
  const parts = await sharedOnce();
  if (parts === null) {
    skipped(t);
    return;
  }
  const within = parts.filter(({ seeds }) => seeds.every((seed) => seed >= FIRST && seed <= LAST));
  const moons = sumOf(within, "moons");
  assert.ok(moons > 0, `moons at the points ahead of and behind a moon ${moons}`);
});
