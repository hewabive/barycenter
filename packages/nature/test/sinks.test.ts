import assert from "node:assert/strict";
import { test } from "node:test";
import { type CoreRates, coreRadiusOf, drinkingReachOf, entryOf } from "../src/cores.ts";
import { gappedOf } from "../src/dust.ts";
import { filledAfterOf, filledRateOf, fillingOf } from "../src/filling.ts";
import { gasSoundOf } from "../src/midplane.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GRAVITY, SUN_MASS, YEAR } from "../src/physics.ts";
import { drawnTo, gasIn, type Taker } from "../src/sinks.ts";
import { type Level, levelOf } from "../src/viscous.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;
const STIRRING = 1e-3;
const ORBIT = 5 * AU;
const TURN = Math.sqrt((GRAVITY * SUN_MASS) / ORBIT ** 3);
const heatAt = (orbit: number) => 150 * Math.sqrt(AU / orbit);
const HEIGHT = Math.sqrt(gasSoundOf(heatAt(ORBIT))) / (TURN * ORBIT);
const PASSING = 3 * Math.PI * STIRRING * HEIGHT * HEIGHT * ORBIT * ORBIT * TURN;
const calm = {
  mass: SUN_MASS,
  glow: () => 3.8e26,
  grazing: () => 0,
  xray: () => 0,
  ionizing: () => 0,
  far: () => 0,
};
const laidOut = (finer = 1): Level => {
  const level = levelOf(calm, {
    inner: 0.05 * AU,
    metals: 0,
    light: 0,
    heat: heatAt,
    sink: () => 0,
    hidden: 0,
    gone: 0,
    thinnest: 0,
    kept: true,
    drive: { stirring: STIRRING, draining: 0, lever: 3 },
    finer: { cells: finer, steps: finer },
    laid: ({ places }) =>
      Float64Array.from(places, (orbit) => 1000 * (AU / orbit) * Math.exp(-orbit / (300 * AU))),
  });
  level.advance(1.5 * MEGAYEAR);
  return level;
};
const summed = (row: ArrayLike<number>) => Array.from(row).reduce((sum, value) => sum + value, 0);
const wholeOf = (level: Level) =>
  level.held + level.fallen + level.blown + level.escaped + level.lifted + summed(level.taken);
const fillingAt = (core: number, orbit: number) =>
  fillingOf(
    core,
    heatAt(orbit),
    1e-8,
    orbit * Math.cbrt(core / (3 * SUN_MASS)),
    (GRAVITY * core) / coreRadiusOf(core, false),
    0,
    0,
  );
const takerOf = (gas: number, orbit = ORBIT, core = 20 * EARTH_MASS): Taker => {
  const known = { height: HEIGHT, viscosity: STIRRING, solids: 0, gas: 1, held: 1 };
  const rates = { filling: fillingAt(core, orbit), ...known } satisfies Partial<CoreRates>;
  const standing = { orbit, solids: core, gas, rates };
  return {
    gas,
    pace: 0,
    path: [
      { ...standing, time: 0 },
      { ...standing, time: 10 * MEGAYEAR },
    ],
  };
};
const isOpen = () => 1;
const gapped = gappedOf(150 * (EARTH_MASS / SUN_MASS), HEIGHT, STIRRING);
const inGap = (orbit: number) => gapped(orbit / ORBIT - 1).left;
const grownIn = (
  level: Level,
  takers: Taker[],
  until: number,
  turns = 1,
  leftAt: (orbit: number) => number = isOpen,
): number[] => {
  const from = level.time;
  let gas = takers.map((taker) => taker.gas);
  for (let turn = 1; turn <= turns; turn++) {
    const now = takers.map((taker, index) => ({ ...taker, gas: gas[index] }));
    const drawn = drawnTo(level, from + ((until - from) * turn) / turns, now, SUN_MASS, leftAt);
    gas = drawn.map(({ gas: row }) => row[row.length - 1]);
  }
  return gas;
};

test("a planet that takes D of each square meter beside it lets past what Tanaka and others 2020 have it let past", () => {
  for (const x of [0.1, 1, 4, 20]) {
    for (const finer of [1, 2]) {
      const level = laidOut(finer);
      const { edges, areas } = level.cells;
      const half = ORBIT * drinkingReachOf(1e-3 * SUN_MASS, SUN_MASS);
      const parts = Array.from(areas, (_, cell) => {
        const [low, high] = [
          Math.max(ORBIT - half, edges[cell]),
          Math.min(ORBIT + half, edges[cell + 1]),
        ];
        return high > low ? high * high - low * low : 0;
      });
      const zone = summed(parts);
      const rates = Float64Array.from(
        parts,
        (part, cell) => (x * PASSING * part) / (zone * areas[cell]),
      );
      level.advance(3 * MEGAYEAR, () => rates);
      const before = summed(level.taken);
      const span = 0.02 * MEGAYEAR;
      level.advance(3 * MEGAYEAR + span, () => rates);
      const share = (summed(level.taken) - before) / span / level.flowAt(1.15 * ORBIT, level.time);
      assert.ok(Math.abs(share - x / (1 + x)) <= 0.012, `x of ${x}, cells ${finer}: ${share}`);
    }
  }
});

test("the gas planets take is missing in the disk, to the last cell, and two that share a cell part it", () => {
  const level = laidOut();
  const whole = wholeOf(level);
  const from = 30 * EARTH_MASS;
  const gas = grownIn(level, [takerOf(from), takerOf(from, 1.01 * ORBIT)], 2 * MEGAYEAR, 8);
  assert.ok(Math.abs(wholeOf(level) / whole - 1) < 1e-12);
  assert.ok(Math.abs((summed(gas) - 2 * from) / summed(level.taken) - 1) < 1e-12);
  assert.ok(gas.every((mass) => mass > 2 * from));
  assert.ok(Math.abs(gas[0] / gas[1] - 1) < 0.05, `${gas.map((mass) => mass / EARTH_MASS)}`);
});

test("what a planet takes hangs neither on the turns of growth nor on the cells and steps of the disk, in a gap not its own as outside it", () => {
  assert.ok(inGap(ORBIT) < 0.1, `${inGap(ORBIT)}`);
  for (const [leftAt, earths] of [isOpen, inGap].flatMap((left) =>
    [30, 300].map((mass) => [left, mass] as const),
  )) {
    const grown = (finer: number, turns: number) =>
      grownIn(laidOut(finer), [takerOf(earths * EARTH_MASS)], 2 * MEGAYEAR, turns, leftAt)[0] -
      earths * EARTH_MASS;
    const plain = grown(1, 1);
    assert.ok(plain > EARTH_MASS, `${plain / EARTH_MASS} on ${earths} Earths`);
    for (const [finer, turns] of [
      [1, 8],
      [1, 64],
      [2, 8],
      [4, 8],
    ]) {
      const other = grown(finer, turns);
      assert.ok(
        Math.abs(other / plain - 1) < 0.01,
        `${earths} Earths of gas, ${leftAt(ORBIT)} left, ${finer} times the cells, ${turns} turns: ${other / plain}`,
      );
    }
  }
});

test("a planet takes no more than its envelope takes in, and one with no gas round it nothing", () => {
  const level = laidOut();
  const [slow] = grownIn(level, [takerOf(0, ORBIT, EARTH_MASS)], 2 * MEGAYEAR, 4);
  assert.ok(slow < 0.1 * EARTH_MASS && slow > 0, `${slow / EARTH_MASS}`);
  const entering =
    entryOf(EARTH_MASS, SUN_MASS, ORBIT, HEIGHT, STIRRING) * 1000 * (AU / ORBIT) * 0.5 * MEGAYEAR;
  assert.ok(slow < 0.1 * entering);
  const inside = laidOut();
  assert.deepEqual(grownIn(inside, [takerOf(EARTH_MASS, 0.01 * AU)], 2 * MEGAYEAR), [EARTH_MASS]);
  assert.equal(summed(inside.taken), 0);
});

test("a core with next to no gas fills as its envelope lets it, up to half its own mass, and does not leap past that to a giant between two steps of the disk", () => {
  for (const earths of [1, 1.5, 2, 3, 4, 6, 8, 10]) {
    const core = earths * EARTH_MASS;
    const taker = takerOf(1e-6 * core, ORBIT, core);
    const filling = fillingAt(core, ORBIT);
    filling.held = entryOf(core, SUN_MASS, ORBIT, HEIGHT, STIRRING) * 1000 * (AU / ORBIT);
    const walked = [{ time: 0, gas: taker.gas }];
    for (let now = walked[0]; now.gas < 0.5 * core && now.time < MEGAYEAR; now = walked[0]) {
      const step = (0.01 * now.gas) / filledRateOf(filling, now.gas);
      const gas = filledAfterOf(filling, now.gas, step, core);
      walked.unshift({ time: now.time + step, gas });
    }
    for (const share of [0.1, 0.4, 0.7]) {
      const span = share * walked[0].time;
      const filled = walked.find(({ time }) => time <= span)?.gas ?? 0;
      const level = laidOut();
      const [grown] = grownIn(level, [taker], level.time + span);
      const told = `${earths} Earths in ${span / YEAR} years: ${grown / core} for ${filled / core}`;
      assert.ok(grown > 0.93 * filled && grown < 1.05 * filled, told);
    }
  }
});

test("a planet that grows by its own envelope gets the gas its core reckoned, however many steps of the core lie in one of the disk", () => {
  const earths = [1, 1.3, 1.31, 1.6, 1.62, 1.9, 2];
  for (const span of [1e4, 3e4, 1e5]) {
    const level = laidOut();
    const { gas, path } = takerOf(EARTH_MASS);
    const from = level.time;
    const walked = earths.map((mass, index) => ({
      ...path[0],
      time: from + (index * span * YEAR) / (earths.length - 1),
      gas: mass * EARTH_MASS,
      rates: { ...path[0].rates, gas: 1e-3 },
    }));
    const [grown] = grownIn(level, [{ gas, pace: 0, path: walked }], from + span * YEAR);
    assert.ok(Math.abs(grown / EARTH_MASS - 2) < 0.05, `${span} years: ${grown / EARTH_MASS}`);
  }
});

test("the gas a planet held is read at every time, also where its disk had none left to give and took no step", () => {
  assert.equal(gasIn({ times: [2], gas: [5] })(3), 5);
  const between = gasIn({ times: [1, 2, 4], gas: [1, 3, 4] });
  assert.deepEqual([1, 1.5, 3, 4].map(between), [1, 2, 3.5, 4]);
});
