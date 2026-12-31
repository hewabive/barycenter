import assert from "node:assert/strict";
import { test } from "node:test";
import { readingReach } from "../bin/reach.ts";
import { madeOf } from "../forming/disks.ts";
import { SUN } from "../forming/seen.ts";
import { readOf } from "../forming/sizes.ts";
import type { Settled } from "../src/history.ts";
import { covering, heldSun, outside, SEEDS } from "./covered.ts";

test("the head of each forming sheet hashes every function its disks run: the sheet of the module round the Sun, and its radii", () =>
  covering(async (ranIn) => {
    const settledRoundSuns: Settled[][] = [];
    await heldSun(ranIn, "disks", (seed) => {
      const { disk, settled } = madeOf(seed);
      settledRoundSuns.push(settled);
      return disk;
    });
    assert.equal(settledRoundSuns.length, SEEDS.length);
    const read = await ranIn(() => {
      for (const [at, settled] of settledRoundSuns.entries()) {
        readOf(settled, SEEDS[at], SUN);
      }
    });
    assert.deepEqual(outside(read, readingReach()), [], "the radii");
  }));
