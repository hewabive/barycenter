import assert from "node:assert/strict";
import { test } from "node:test";
import { suppressionOf } from "../src/architecture.ts";
import { STAR_LEAST, sketchSystem, starborn, type Zoned, zonesOf } from "../src/index.ts";
import { coinedOf } from "./systems.ts";

const SEEDS = 500;
const ISSUED = [267, 657, 703];

interface Made {
  seed: number;
  bodies: number;
  planets: number;
  zones: Zoned[];
}

function madeOf(seed: number): Made {
  const system = sketchSystem(seed, { star: null, layout: "empirical" });
  const planets = system.bodies.filter(({ physics }) => !starborn(physics)).length;
  return { seed, bodies: system.bodies.length, planets, zones: zonesOf(system) };
}

let madeOnce: Made[] | null = null;

function made(): Made[] {
  madeOnce ??= Array.from({ length: SEEDS }, (_, at) => madeOf(at + 1));
  return madeOnce;
}

test("every system of seeds 1 to 500 is made in the empirical layout", () => {
  let planets = 0;
  for (const { seed, bodies, planets: kept } of made()) {
    assert.ok(bodies > 0, `seed ${seed}`);
    planets += kept;
  }
  assert.ok(planets > SEEDS, `${planets}`);
});

test("the S_bin coin of every zone of seeds 1 to 500 and of issue #239 reads its nearest stellar companion at every level, never a brown dwarf (Moe and Kratter 2021)", () => {
  let brown = 0;
  let under = 0;
  const issued = ISSUED.filter((seed) => seed > SEEDS).map(madeOf);
  for (const { seed, zones } of [...made(), ...issued]) {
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
