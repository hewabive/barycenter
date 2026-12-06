import assert from "node:assert/strict";
import { test } from "node:test";
import { CARBON_KEPT } from "../src/carbon.ts";
import {
  birthOf,
  debrisOf,
  heldBy,
  type Laid,
  type Mix,
  MOON_KEPT,
  moonMix,
  partsOf,
  planetMix,
} from "../src/mix.ts";
import type { Mixes } from "./mixes.ts";
import { spread } from "./spread.ts";

const PPM = 1e-6;
const ROCK_OF_EARTH = 0.675;

const earth = (water: number, carbon: number, nitrogen: number): Mix => {
  const damp = water * PPM * ROCK_OF_EARTH;
  return {
    damp,
    metal: (1 - damp - ROCK_OF_EARTH) / (1 - damp),
    carbon: carbon / water,
    nitrogen: nitrogen / carbon,
  };
};

const mixes: Mix[] = [
  earth(1200, 100, 6.8),
  { damp: 1e-5, metal: 0.6, carbon: 0.05, nitrogen: 2e-3 },
  { damp: 1e-2, metal: 0.15, carbon: 0.18, nitrogen: 3e-3 },
  { damp: 0.3, metal: 0.3, carbon: 0.073, nitrogen: 2e-3 },
  { damp: 0.65, metal: 0.25, carbon: 0, nitrogen: 0 },
];
const shares = [1e-5, 1e-3, 0.0123, 0.043, 0.1];
const births = ({ damp, carbon }: Mix): Laid[] => [
  "whole",
  ...(carbon > 0 ? (["rock"] as const) : []),
  ...(damp > 0.1 ? (["ice"] as const) : []),
];
const close = (value: number, other: number, label: string) =>
  assert.ok(Math.abs(value - other) <= 1e-9 * Math.abs(other), `${label}: ${value} of ${other}`);

test("a moon struck from the Earth holds what the Moon does", () => {
  const perRock = (mix: Mix) => {
    const { water, rock } = partsOf(mix);
    const { carbon, nitrogen } = heldBy(mix);
    return [water, carbon, nitrogen].map((held) => held / rock / PPM);
  };
  for (const given of [1.8, 6.8]) {
    const moon = moonMix(earth(1200, 100, given), "rock");
    const [water, carbon, nitrogen] = perRock(moon);
    assert.ok(water > 3.1 && water < 292, `${water} ppm of water`);
    assert.ok(carbon > 0.014 && carbon < 0.57, `${carbon} ppm of carbon`);
    assert.ok(Math.abs(nitrogen - 0.18) < 0.16, `${nitrogen} ppm of nitrogen`);
    assert.ok(partsOf(moon).metal <= 0.015 + 1e-9, "metal of at most 1.5 percent");
  }
  assert.ok(MOON_KEPT.water > 0.0026 && MOON_KEPT.water < 0.24);
  assert.ok(MOON_KEPT.carbon > 1.4e-4 && MOON_KEPT.carbon < 5.7e-3);
  assert.ok(MOON_KEPT.nitrogen > 0.026 && MOON_KEPT.nitrogen < 0.1);
});

test("a planet and its moon hold together what was delivered to both", () => {
  for (const delivered of mixes) {
    for (const share of shares) {
      for (const birth of births(delivered)) {
        const label = `${birth} of ${share} from ${delivered.damp}`;
        const planet = planetMix(delivered, share, birth);
        const moon = moonMix(planet, birth);
        const [both, left, own] = [delivered, planet, moon].map(partsOf);
        for (const part of ["water", "metal", "rock"] as const) {
          assert.ok(left[part] > 0 && own[part] >= 0, label);
          close(left[part] + share * own[part], (1 + share) * both[part], `${label} ${part}`);
        }
        if (birth === "rock") {
          const [whole, stayed, gone] = [delivered, planet, moon].map(heldBy);
          const ample = delivered.carbon * delivered.damp;
          const given = planet.carbon * planet.damp;
          close(given + share * gone.carbon, (1 + share) * ample, `${label} carbon`);
          close(
            stayed.nitrogen + share * gone.nitrogen,
            (1 + share) * whole.nitrogen,
            `${label} nitrogen`,
          );
          assert.ok(stayed.carbon <= CARBON_KEPT, label);
          assert.ok(planet.damp > delivered.damp && moon.damp < delivered.damp, label);
        }
      }
    }
  }
});

test("a moon of rock holds the same part of what its planet holds, whatever its planet", () => {
  for (const delivered of mixes) {
    for (const share of shares) {
      const planet = planetMix(delivered, share, "rock");
      const moon = moonMix(planet, "rock");
      const [left, own] = [planet, moon].map(partsOf);
      const [stayed, gone] = [planet, moon].map(heldBy);
      const per = (held: number, whole: number) => held / own.rock / (whole / left.rock);
      close(per(own.water, left.water), MOON_KEPT.water, "water");
      close(own.metal, MOON_KEPT.metal, "metal");
      if (delivered.carbon > 0) {
        close(per(gone.carbon, stayed.carbon), MOON_KEPT.carbon, "carbon");
        close(per(gone.nitrogen, stayed.nitrogen), MOON_KEPT.nitrogen, "nitrogen");
      }
      const debris = moonMix(planet, "debris");
      const lump = partsOf(debris);
      close(lump.water / lump.rock / (left.water / left.rock), MOON_KEPT.water, "lump water");
      close(lump.metal / lump.rock, left.metal / left.rock, "lump metal");
    }
  }
});

test("an icy planet keeps its mix in a whole moon and gives ice alone to a disk", () => {
  assert.equal(birthOf(true, true, 0.122), "whole");
  assert.equal(birthOf(true, true, 0.0045), "ice");
  assert.equal(birthOf(true, false, 0.05), "ice");
  assert.equal(birthOf(false, true, 0.05), "whole");
  assert.equal(birthOf(false, true, 0.005), "rock");
  assert.equal(birthOf(false, false, 0.0123), "rock");
  assert.equal(debrisOf(true), "whole");
  assert.equal(debrisOf(false), "debris");
  const [, , , , pluto] = mixes;
  assert.deepEqual(moonMix(planetMix(pluto, 0.122, "whole"), "whole"), pluto);
  const hiiaka = moonMix(planetMix(pluto, 0.0045, "ice"), "ice");
  assert.deepEqual([hiiaka.damp, hiiaka.metal], [1, 0]);
});

test("every moon an impact left in made systems holds its part of its planet", async () => {
  const parts = await spread<Mixes>(
    new URL("./mixes.ts", import.meta.url),
    "mixesOf",
    Array.from({ length: 116 }, (_, at) => at + 105),
    2,
  );
  const sum = (key: keyof Mixes) => parts.reduce((total, part) => total + part[key], 0);
  assert.ok(sum("rocky") > 20, `moons of rock ${sum("rocky")}`);
  assert.ok(sum("icy") > 20, `moons of ice ${sum("icy")}`);
  assert.ok(sum("whole") > 5, `whole moons ${sum("whole")}`);
  assert.ok(sum("debris") > sum("caught"), `lumps of their planet ${sum("debris")}`);
  assert.ok(sum("caught") > 0, `caught ${sum("caught")}`);
});
