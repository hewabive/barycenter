import assert from "node:assert/strict";
import { test } from "node:test";
import type { Shares } from "./sharing.ts";
import { spread } from "./spread.ts";

let shared: Promise<Shares[]> | undefined;
const sharedOnce = () =>
  (shared ??= spread<Shares>(
    new URL("./sharing.ts", import.meta.url),
    "sharesOf",
    Array.from({ length: 600 }, (_, at) => 1201 + at),
    3,
  ));
const sumOf = (parts: Shares[], key: keyof Shares) =>
  parts.reduce((total, part) => total + part[key], 0);

test("bodies that share an orbit keep apart and trade places", async () => {
  const parts = await sharedOnce();
  const chases = sumOf(parts, "chases");
  const rimmed = sumOf(parts, "rimmed");
  const moons = sumOf(parts, "moons");
  const planets = sumOf(parts, "planets");
  assert.ok(chases > 0 && chases < 40, `pairs that trade places ${chases}`);
  assert.ok(rimmed > 0 && rimmed <= chases, `${rimmed} of them still at the rim of a ring`);
  assert.ok(moons < 2500, `moons at the points ahead of and behind a moon ${moons}`);
  assert.ok(planets > 0 && planets < 25, `planets that share an orbit ${planets}`);
});

test("giants keep moons at the points ahead of and behind their moons", {
  todo: "the hybrid lays fewer giants with heavy moons: 145 such moons in seeds 1201 to 1800: issue #191, moons.md, Known wrong",
}, async () => {
  const moons = sumOf(await sharedOnce(), "moons");
  assert.ok(moons > 150, `moons at the points ahead of and behind a moon ${moons}`);
});
