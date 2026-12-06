import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { sketchSystem } from "../src/index.ts";

test("a system comes out the same after others made in the same process", () => {
  const seeds = [1799, 1800];
  const madeOf = (seed: number) => sketchSystem(seed, { star: null });
  const here = JSON.stringify(seeds.map(madeOf));
  const index = new URL("../src/index.ts", import.meta.url).href;
  const alone = execFileSync(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      `const { sketchSystem } = await import(${JSON.stringify(index)});
      const made = ${JSON.stringify(seeds)}.map((seed) =>
        sketchSystem(seed, { star: null }));
      process.stdout.write(JSON.stringify(made));`,
    ],
    { encoding: "utf8", maxBuffer: 1 << 28 },
  );
  assert.equal(alone, here);
});
