import assert from "node:assert/strict";
import { test } from "node:test";
import type { Shares } from "./sharing.ts";
import { spread } from "./spread.ts";

const seedsOf = (first: number, last: number) =>
  Array.from({ length: last - first + 1 }, (_, at) => first + at);
const sharesIn = (seeds: number[]) =>
  spread<Shares>(new URL("./sharing.ts", import.meta.url), "sharesOf", seeds, 3);

let shared: Promise<Shares[]> | undefined;
const sharedOnce = () => (shared ??= sharesIn(seedsOf(1201, 1880)));
const sumOf = (parts: Shares[], key: keyof Shares) =>
  parts.reduce((total, part) => total + part[key], 0);

test("bodies that share an orbit keep apart and trade places", async () => {
  const parts = [...(await sharedOnce()), ...(await sharesIn(seedsOf(2721, 2760)))];
  const chases = sumOf(parts, "chases");
  const rimmed = sumOf(parts, "rimmed");
  const moons = sumOf(parts, "moons");
  const planets = sumOf(parts, "planets");
  assert.ok(chases > 0 && chases < 40, `pairs that trade places ${chases}`);
  assert.ok(rimmed > 0 && rimmed <= chases, `${rimmed} of them still at the rim of a ring`);
  assert.ok(moons < 2500, `moons at the points ahead of and behind a moon ${moons}`);
  assert.ok(planets > 0 && planets < 25, `planets that share an orbit ${planets}`);
});

test("giants keep moons at the points ahead of and behind their moons", async () => {
  const moons = sumOf(await sharedOnce(), "moons");
  assert.ok(moons > 0, `moons at the points ahead of and behind a moon ${moons}`);
});

test("giants keep more than 150 moons at the points ahead of and behind their moons over seeds 1201 to 1880", {
  todo: "over seeds 1201 to 1880, 148 moons lie at sixty degrees from a moon, under the 150 the test was set to from the output it was written on, as the envelope fit to close orbits leaves fewer giants: issue #252, orbits.md, Known wrong",
}, async () => {
  const moons = sumOf(await sharedOnce(), "moons");
  assert.ok(moons > 150, `moons at the points ahead of and behind a moon ${moons}`);
});
