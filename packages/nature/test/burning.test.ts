import assert from "node:assert/strict";
import { test } from "node:test";
import { startOf, trackAt } from "../bin/burning.ts";
import { coded } from "../bin/listed.ts";
import { GIANT_COOLINGS } from "../src/burnings.ts";
import { ballHeat, coredHeat } from "../src/burnt.ts";
import { radiusOf } from "../src/interior.ts";
import { coolingOf, leastWidth } from "../src/lots.ts";
import { EARTH_MASS, glowOf, JUPITER_MASS, SUN_GLOW, YEAR } from "../src/physics.ts";

const MILLION = 1e6 * YEAR;
const WHOLE = 3;
const REMADE = 43;
const LATEST = 10_000;
const STEP = 1.1;
const SEEN_FALL = 0.007;
const SINCES = [0.33, 1, 3, 10, 30, 100, 300, 1000, 5000];

const makeOf = (jupiters: number, earths: number, hot: boolean) => {
  const part = Math.min(0.6, (earths * EARTH_MASS) / (jupiters * JUPITER_MASS));
  const shares = { iron: 0.16 * part, rock: 0.34 * part, ice: 0.5 * part, gas: 1 - part };
  return hot ? { ...shares, hot } : shares;
};

const lightOf = (jupiters: number, earths: number, since: number, hot = false): number => {
  const mass = jupiters * JUPITER_MASS;
  const body = { mass, vigor: 0.6, ...makeOf(jupiters, earths, hot) };
  const age = (hot ? since : WHOLE + since) * MILLION;
  const inner = coolingOf(body, WHOLE * MILLION, 0)(age, 0);
  const radius = Math.max(radiusOf(mass, body, inner), leastWidth(body, age));
  return Math.log10(glowOf(radius, inner) / SUN_GLOW);
};

const massOf = (least: number, most: number, reached: (jupiters: number) => boolean): number => {
  let [low, high] = [least, most];
  while (high - low > 0.01) {
    const middle = (low + high) / 2;
    [low, high] = reached(middle) ? [low, middle] : [middle, high];
  }
  return high;
};

const fallsOf = (earths: number, since: number, hot: boolean): [number, number][] => {
  const falls: [number, number][] = [];
  let [lighter, before] = [Number.NaN, Number.NaN];
  for (let jupiters = 0.55; jupiters < 84; jupiters *= STEP) {
    const light = lightOf(jupiters, earths, since, hot);
    if (before - light > SEEN_FALL) {
      falls.push([lighter, jupiters]);
    }
    [lighter, before] = [jupiters, light];
  }
  return falls;
};

test("one track in 43 of the table of planets on cores is as its reference makes it now, and a change of the others alone goes unseen", () => {
  const { masses, solids, ages, heats } = GIANT_COOLINGS;
  let held = 0;
  for (const [core, earths] of solids.entries()) {
    for (const [heavy, jupiters] of masses.entries()) {
      if ((core * masses.length + heavy + 1) % REMADE !== 0) {
        continue;
      }
      held += 1;
      assert.deepEqual(
        heats.map((rows) => rows[core][heavy]),
        trackAt(jupiters, earths, ages).map(({ inner }) => coded(inner)),
        `${jupiters} Jupiters, ${earths} Earths: node bin/burnings.ts makes the table again`,
      );
    }
  }
  assert.ok(held >= 5, `${held} tracks`);
});

test("the table of planets on cores gives one between its nodes the light of its own track", () => {
  const ages = [0.6, 1.4, 4, 15, 53, 160, 420, 2300, 7000];
  for (const [jupiters, earths] of [
    [1.7, 29],
    [3.7, 60],
    [7, 40],
    [10, 100],
    [11.9, 150],
    [13.2, 62],
    [14.4, 220],
    [17.2, 90],
  ]) {
    trackAt(jupiters, earths, ages).forEach(({ inner }, index) => {
      const off = 4 * Math.log10(coredHeat(jupiters, earths, ages[index]) / inner);
      const label = `${jupiters} Jupiters, ${earths} Earths, ${ages[index]} million years: ${off}`;
      assert.ok(Math.abs(off) < 0.08, label);
    });
  }
});

test("on a core the light of a body in gas grows with its mass from half a Jupiter to a star, but where the published start does not grow or deuterium runs out", () => {
  for (const earths of [20, 49, 127]) {
    const known = new Map<number, number[]>();
    const leftOf = (jupiters: number, index: number) => {
      const ages = SINCES.flatMap((since) => [since / 4, since]);
      const found = known.get(jupiters) ?? trackAt(jupiters, earths, ages).map(({ left }) => left);
      known.set(jupiters, found);
      return found.slice(2 * index, 2 * index + 2);
    };
    for (const [index, since] of SINCES.entries()) {
      for (const [lighter, jupiters] of fallsOf(earths, since, false)) {
        const solids = earths * EARTH_MASS;
        const [dim, bright] = [jupiters, lighter].map((one) => startOf(one * JUPITER_MASS, solids));
        const [more, less] = [lighter, jupiters].map((one) => leftOf(one, index));
        assert.ok(
          (since < 30 && dim <= bright) || less.some((left, early) => left < more[early] - 0.02),
          `${earths} Earths, ${since} million years: ${lighter} to ${jupiters} Jupiters`,
        );
      }
    }
  }
});

test("the light of a ball of gas that begins hot grows with its mass from half a Jupiter to a star, but from 12 to 23 Jupiters, where deuterium runs out", () => {
  for (const since of SINCES) {
    for (const [lighter, jupiters] of fallsOf(1, since, true)) {
      const label = `${since} million years: ${lighter} to ${jupiters} Jupiters`;
      assert.ok(since > 3 && lighter > 11.4 && jupiters < 23, label);
    }
  }
});

test("a giant on a core cools as the published tracks of its mass and core", () => {
  for (const [jupiters, earths, published] of [
    [3, 20, [-5.26, -5.75, -6.25, -6.64]],
    [5, 33, [-4.78, -5.29, -5.85, -6.31]],
    [5, 127, [-4.57, -5.2, -5.8, -6.31]],
    [10, 20, [-5.21, -5.3, -5.54, -5.9]],
    [10, 49, [-4.19, -4.59, -5.2, -5.74]],
    [10, 127, [-3.89, -4.39, -5.13, -5.71]],
  ] as const) {
    [10, 30, 100, 300].forEach((since, index) => {
      const light = lightOf(jupiters, earths, since);
      const label = `${jupiters} Jupiters on ${earths} Earths, ${since} million years: ${light}`;
      assert.ok(Math.abs(light - published[index]) < 0.3, label);
    });
  }
});

test("from a billion years on a giant on a core of 20 to 50 Earths is as warm as the published ball of gas of its mass, however it began", () => {
  for (const jupiters of [2, 3, 5, 8, 10]) {
    for (const earths of [20, 49]) {
      for (const million of [1000, 3000, 5000, 10_000]) {
        const share = coredHeat(jupiters, earths, million) / ballHeat(jupiters, million);
        const label = `${jupiters} Jupiters, ${earths} Earths, ${million} million years: ${share}`;
        assert.ok(Math.abs(share - 1) < 0.05, label);
      }
    }
  }
});

test("beta Pictoris b, begun cold on a core of 65 Earths or more, shines at its age by a mass published for it", () => {
  for (const earths of [65, 100, 127]) {
    const jupiters = massOf(5, 16, (mass) => lightOf(mass, earths, 21) > -3.9);
    assert.ok(jupiters > 10.4 && jupiters < 13.3, `${earths} Earths: ${jupiters} Jupiters`);
  }
});

test("the planets of HR 8799 shine at 20 million years by the masses published for a hot start, on heavy cores as begun hot, and on light cores by more than their orbits allow", () => {
  for (const [light, jupiters, near] of [
    [-5.1, 4.4, 0.5],
    [-4.7, 6.3, 0.6],
  ]) {
    for (const hot of [false, true]) {
      const found = massOf(2, 12, (mass) => lightOf(mass, 127, 20, hot) > light);
      assert.ok(Math.abs(found - jupiters) < near, `${light}, hot ${hot}: ${found} Jupiters`);
    }
  }
  assert.ok(lightOf(10, 20, 20) < -4.8);
});

test("half the deuterium burns within 0.8 of 13 Jupiters in a giant on a light core", () => {
  for (const earths of [20, 33]) {
    const jupiters = massOf(9, 18, (mass) => trackAt(mass, earths, [LATEST])[0].left < 0.5);
    assert.ok(Math.abs(jupiters - 13) < 0.8, `${earths} Earths: ${jupiters} Jupiters`);
  }
});
