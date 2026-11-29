import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { sketchSystem } from "../src/index.ts";
import type { Shares } from "./sharing.ts";
import { spread } from "./spread.ts";

test("bodies that share an orbit keep apart and trade places", async () => {
  const seeds = Array.from({ length: 600 }, (_, at) => 1201 + at);
  const parts = await spread<Shares>(
    new URL("./sharing.ts", import.meta.url),
    "sharesOf",
    seeds,
    3,
  );
  const sum = (key: keyof Shares) => parts.reduce((total, part) => total + part[key], 0);
  const chases = sum("chases");
  const rimmed = sum("rimmed");
  const moons = sum("moons");
  const planets = sum("planets");
  assert.ok(chases > 0 && chases < 40, `pairs that trade places ${chases}`);
  assert.ok(rimmed > 0 && rimmed <= chases, `${rimmed} of them still at the rim of a ring`);
  assert.ok(moons > 150 && moons < 2500, `moons at the points ahead of and behind a moon ${moons}`);
  assert.ok(planets > 0 && planets < 25, `planets that share an orbit ${planets}`);
});

test("a system comes out the same after others made in the same process", () => {
  const seeds = [1799, 1800];
  const madeOf = (seed: number) => sketchSystem(seed, { settled: seed % 3 === 0, star: null });
  const here = JSON.stringify(seeds.map(madeOf));
  const index = new URL("../src/index.ts", import.meta.url).href;
  const alone = execFileSync(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      `const { sketchSystem } = await import(${JSON.stringify(index)});
      const made = ${JSON.stringify(seeds)}.map((seed) =>
        sketchSystem(seed, { settled: seed % 3 === 0, star: null }));
      process.stdout.write(JSON.stringify(made));`,
    ],
    { encoding: "utf8", maxBuffer: 1 << 28 },
  );
  assert.equal(alone, here);
});
