import assert from "node:assert/strict";
import { test } from "node:test";
import { type Lone, meetsAfter, nearingOf, staysClear } from "../src/crossings.ts";
import { normalOf, secularOf } from "../src/encounters.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, JUPITER_MASS, SUN_MASS, YEAR } from "../src/physics.ts";
import { createRandom, type Random } from "../src/random.ts";
import { followed, type Turns } from "./followed.ts";

const AU = ASTRONOMICAL_UNIT;
const loneOf = (mass: number, orbit: number, stretch = 0, tilt = 0): Lone => ({
  mass,
  orbit,
  stretch,
  tilt,
});
const nearedBy = (pair: Lone[], star: number, apses: number[]) =>
  nearingOf(
    secularOf(
      pair.map((one, id) => ({ ...one, id, solids: one.mass, gas: 0, gathered: [], seeds: 1 })),
      star,
      apses,
    ),
    star,
  );

test("two alone are proven apart past the limit of Gladman 1993, 2.4 times the cube root of their masses, by less where they are stretched or lean, as Jupiter and Saturn are and two on paths that cross are not: pair-test.md", () => {
  for (const share of [1e-6, 1e-4]) {
    const gap = 2.4 * Math.cbrt(2 * share);
    const isClear = (times: number, stretch = 0, tilt = 0) => {
      const [low, high] = [AU, AU * (1 + times * gap)];
      const mass = share * SUN_MASS;
      return staysClear(loneOf(mass, low), loneOf(mass, high, stretch, tilt), SUN_MASS);
    };
    assert.deepEqual(
      [0.97, 1.1].map((times) => isClear(times)),
      [false, true],
      `${share}`,
    );
    assert.deepEqual([isClear(1.1, gap), isClear(1.1, 0, gap)], [false, false], `${share}`);
    assert.ok(isClear(3, gap) && isClear(3, 0, gap), `${share}`);
  }
  const jupiter = loneOf(JUPITER_MASS, 5.203 * AU, 0.048, 0.006);
  const saturn = loneOf(5.683e26, 9.537 * AU, 0.054, 0.016);
  assert.ok(staysClear(jupiter, saturn, SUN_MASS));
  const inner = loneOf(477 * EARTH_MASS, 1.46 * AU, 0.852);
  const outer = loneOf(642 * EARTH_MASS, 2.576 * AU);
  assert.ok(!staysClear(inner, outer, 0.738 * SUN_MASS));
});

const drawnPair = (random: Random, from: number, to: number) => {
  for (;;) {
    const [first, second] = [0, 1].map(() => 50 * 40 ** random.next() * EARTH_MASS);
    const hill = Math.cbrt((first + second) / (3 * SUN_MASS));
    const apart = (3.5 + 6 * random.next()) * hill;
    const low = loneOf(first, (1 - apart / 2) * AU, 0.7 * random.next());
    const high = loneOf(second, (1 + apart / 2) * AU, 0.7 * random.next());
    const [apse, place, other, at] = [0, 1, 2, 3].map(() => 2 * Math.PI * random.next());
    const nearing = nearedBy([low, high], SUN_MASS, [apse, other]);
    const isDrawn = nearing.nearest >= from && nearing.nearest < to && apart < 1.4;
    if (isDrawn && !staysClear(low, high, SUN_MASS)) {
      return { low, high, nearing, turns: [apse, place, other, at] as Turns };
    }
  }
};
const metIn = (turns: number, { low, high, turns: from }: ReturnType<typeof drawnPair>) => {
  const { mishap } = followed(SUN_MASS, low, high, turns, from);
  return mishap === null
    ? Number.POSITIVE_INFINITY
    : mishap.time * Math.sqrt((high.orbit / AU) ** 3);
};

test("two giants alone whose paths come within a Hill radius as they turn meet in the time their chance gives, seven of ten within ten times beside orbits followed, their middle within twice: pair-test.md", () => {
  const random = createRandom(17);
  const offs = Array.from({ length: 40 }, () => {
    const pair = drawnPair(random, 0, 1);
    return Math.log10(meetsAfter(pair.nearing, 0.5, 0) / metIn(3000, pair));
  });
  const middle = offs.toSorted((one, two) => one - two)[offs.length >> 1];
  assert.ok(Math.abs(middle) < Math.log10(2), `the middle is off by 10^${middle}`);
  const near = offs.filter((off) => Math.abs(off) < 1).length;
  assert.ok(near >= 0.7 * offs.length, `${near} of ${offs.length} within ten times`);
});

test("of pairs of giants alone whose paths stay one and a half to three Hill radii apart as many meet in 1000 turns of the outer one as their line gives, within a fifth of all: pair-test.md", () => {
  const random = createRandom(29);
  const draws = Array.from({ length: 200 }, () => [random.next(), normalOf(random)]);
  let [met, told] = [0, 0];
  const count = 30;
  for (let at = 0; at < count; at++) {
    const pair = drawnPair(random, 1.5, 3);
    met += Number.isFinite(metIn(1000, pair)) ? 1 : 0;
    const until = 1000 * YEAR * Math.sqrt((pair.high.orbit / AU) ** 3);
    told +=
      draws.filter(([draw, swing]) => meetsAfter(pair.nearing, draw, swing) < until).length /
      draws.length;
  }
  assert.ok(Math.abs(met - told) < count / 5, `${met} of ${count} met, ${told} told`);
});
