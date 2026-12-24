import assert from "node:assert/strict";
import { test } from "node:test";
import { cooledOf, type Ladder, ladderOf } from "../bin/cooling.ts";
import { HYDROGEN_ADIABATS } from "../src/adiabats.ts";
import { ownHeat, trackHeat } from "../src/cooled.ts";
import { GAS_COOLINGS } from "../src/coolings.ts";
import { gasStateOf } from "../src/envelope.ts";
import { radiusOf } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  formedLight,
  GIGAYEAR,
  gasShare,
  glowOf,
  JUPITER_MASS,
  lifeOf,
  lightAt,
  RADIATION,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { rowAt, warmAt } from "../src/quiet.ts";

const SUNLIGHT = 1361;
const FOLLOWED = 5;
const REMADE = 97;

const shared = (gas: number, ice = 0) => ({
  iron: 0.325 * (1 - ice) * (1 - gas),
  rock: 0.675 * (1 - ice) * (1 - gas),
  ice: ice * (1 - gas),
  gas,
});

const readBy = ({ rungs }: Ladder, deep: number, key: "inner" | "light" | "radius") => {
  const at = rungs.findIndex((rung) => rung.deep <= deep);
  const [one, two] = [rungs[at - 1], rungs[at]];
  const part = Math.log(one.deep / deep) / Math.log(one.deep / two.deep);
  return one[key] * (two[key] / one[key]) ** part;
};

const quantile = (values: number[], share: number) =>
  [...values].sort((one, two) => one - two)[Math.floor(share * values.length)];

test("the gas of a track keeps its entropy, by its own energy, along each adiabat it is laid with", () => {
  const stateAt = (pressure: number, heat: number) => {
    const { energy, density } = gasStateOf(pressure, heat);
    return { pressure, heat, energy, room: 1 / density };
  };
  const gained = (one: ReturnType<typeof stateAt>, two: ReturnType<typeof stateAt>) =>
    (two.energy - one.energy + ((one.pressure + two.pressure) / 2) * (two.room - one.room)) /
    ((one.heat + two.heat) / 2);
  for (const heat of [500, 1000, 2000, 4000, 6000]) {
    const row = rowAt(HYDROGEN_ADIABATS, 1e8, heat);
    const states = Array.from({ length: 81 }, (_, index) => {
      const pressure = 1e8 * 10 ** (index / 40);
      return stateAt(pressure, warmAt(HYDROGEN_ADIABATS, row, pressure));
    });
    const percent = gained(states[0], stateAt(1e8, 1.01 * heat));
    let sum = 0;
    for (let index = 1; index < states.length; index++) {
      sum += gained(states[index - 1], states[index]);
      assert.ok(Math.abs(sum) < percent, `${heat} K, ${states[index].pressure} Pa: ${sum}`);
    }
  }
});

test("a small planet under gas cools to the width that Tang and others give it at a billion years", async (t) => {
  for (const [light, solids, share, wide] of [
    [1, 3, 0.1, 4.88],
    [10, 3, 0.02, 3.02],
    [1, 5, 0.01, 2.35],
    [1, 5, 0.1, 4.29],
    [1, 20, 0.2, 5.24],
    [10, 5, 0.05, 3.65],
    [100, 10, 0.02, 3.1],
    [100, 20, 0.1, 4.52],
    [1000, 20, 0.05, 4.21],
  ]) {
    await t.test(`${solids} Earths and ${share} of gas under ${light} Earth lights`, () => {
      const ladder = ladderOf({
        solids: solids * EARTH_MASS,
        gas: (solids * EARTH_MASS * share) / (1 - share),
        ice: 0,
        lit: ((light * SUNLIGHT) / 4 / RADIATION) ** 0.25,
      });
      const [cooled] = cooledOf(ladder, [GIGAYEAR], {
        age: GIGAYEAR / 1000,
        light: Number.POSITIVE_INFINITY,
      });
      const ratio = cooled.high / EARTH_RADIUS / wide;
      assert.ok(Math.abs(ratio - 1) < 0.1, `${ratio} of ${wide}`);
    });
  }
});

test("a body under gas cools without a turn, and slower when it holds more", () => {
  const body = { solids: 5 * EARTH_MASS, gas: 0.25 * EARTH_MASS, ice: 0, lit: 280 };
  const scorched = { solids: 1.4 * EARTH_MASS, gas: 4e-4 * EARTH_MASS, ice: 0, lit: 1980 };
  const ages = [0.003, 0.01, 0.03, 0.1, 0.3, 1, 3, 10].map((age) => age * GIGAYEAR);
  const begin = { age: GIGAYEAR / 1000, light: Number.POSITIVE_INFINITY };
  const cooled = cooledOf(ladderOf(body), ages, begin);
  for (const track of [cooled, cooledOf(ladderOf(scorched), ages, begin)]) {
    for (let index = 1; index < track.length; index++) {
      assert.ok(track[index].inner < track[index - 1].inner, `heat at ${ages[index]}`);
      assert.ok(track[index].radius < track[index - 1].radius, `width at ${ages[index]}`);
    }
  }
  const heavier = cooledOf(ladderOf({ ...body, gas: 0.5 * EARTH_MASS }), ages, begin);
  const last = ages.length - 1;
  assert.ok(heavier[last].light > cooled[last].light);
});

test("a planet on its full track is as wide as the body laid with its heat", () => {
  for (const [earths, gas, lit, ice] of [
    [1.8, 0.02, 300, 0],
    [3.6, 0.17, 220, 0],
    [3.6, 0.17, 220, 0.3],
    [4, 0.03, 700, 0.6],
    [7, 0.25, 350, 0],
    [16, 0.4, 700, 0.3],
  ]) {
    const mass = earths * EARTH_MASS;
    const ladder = ladderOf({ solids: mass * (1 - gas), gas: mass * gas, ice, lit });
    const ages = [0.005, 0.1, 5].map((age) => age * GIGAYEAR);
    for (const { inner, radius } of cooledOf(ladder, ages, { age: 0, light: formedLight(mass) })) {
      const ratio = radius / radiusOf(mass, shared(gas, ice), inner, lit);
      assert.ok(Math.abs(ratio - 1) < 0.03, `${earths} Earths, ${gas}, ${inner} K: ${ratio}`);
    }
  }
});

test("a planet read by the light of its age is as warm and as wide as one followed as its star brightens", () => {
  const whole = 0.005 * GIGAYEAR;
  for (const [suns, orbit, earths, gas, ages] of [
    [1, 0.1, 5, 0.05, [0.03, 1, 9]],
    [1.8, 0.3, 3, 0.02, [0.03, 0.3, 1.4]],
  ] as const) {
    const mass = earths * EARTH_MASS;
    const laddered = (age: number) => {
      const glow = lifeOf(suns * SUN_MASS, age).glow;
      const lit = (lightAt(glow, orbit * ASTRONOMICAL_UNIT) / 4 / RADIATION) ** 0.25;
      return ladderOf({ solids: mass * (1 - gas), gas: mass * gas, ice: 0, lit });
    };
    let time = 0;
    let light = formedLight(mass);
    let deep: number | undefined;
    for (const age of ages) {
      const until = age * GIGAYEAR - whole;
      const from = Math.max(time, 1e5 * YEAR);
      for (let step = 1; step <= FOLLOWED; step++) {
        const next = from * (until / from) ** (step / FOLLOWED);
        const ladder = laddered(whole + (time + next) / 2);
        if (deep !== undefined) {
          light = readBy(ladder, deep, "light");
        }
        [{ deep }] = cooledOf(ladder, [next], { age: time, light });
        time = next;
      }
      const ladder = laddered(age * GIGAYEAR);
      const [read] = cooledOf(ladder, [until], { age: 0, light: formedLight(mass) });
      const label = `${earths} Earths round ${suns} Suns at ${age} billion years`;
      for (const [key, bound] of [
        ["inner", 0.05],
        ["radius", 0.01],
      ] as const) {
        const ratio = read[key] / readBy(ladder, Number(deep), key);
        assert.ok(Math.abs(ratio - 1) < bound, `${label}, ${key}: ${ratio}`);
      }
    }
  }
});

test("one track in 97 of the table is as its reference makes it now, and a change of the others alone goes unseen", () => {
  const { axes, fine, heats } = GAS_COOLINGS;
  const ages = Array.from(
    { length: axes.since.count },
    (_, index) => 1e6 * YEAR * Math.expm1(axes.since.from + axes.since.step * index),
  );
  let held = 0;
  for (let row = 0; row < heats.length; row += REMADE) {
    let left = row;
    const [ice, warm, gassy, heavy] = [axes.ice, axes.lit, axes.gas, axes.mass].map(
      ({ from, step, count }) => {
        const at = left % count;
        left = (left - at) / count;
        return from + step * at;
      },
    );
    const mass = EARTH_MASS * Math.exp(heavy);
    const gas = 1 / (1 + Math.exp(-gassy));
    const lit = Math.exp(warm);
    const ladder = ladderOf({ solids: mass * (1 - gas), gas: mass * gas, ice, lit });
    if (ladder.rungs.length < 4) {
      continue;
    }
    held += 1;
    const made = cooledOf(ladder, ages, { age: 0, light: formedLight(mass) });
    assert.deepEqual(
      heats[row],
      made.map(({ inner }) => Math.round(Math.log(inner) / fine)),
      `row ${row}: node bin/coolings.ts makes the table again`,
    );
  }
  assert.ok(held >= 20, `${held} rows`);
});

test("the table of tracks gives a planet between its nodes the heat and the width of its own track", () => {
  const ages = [0.01, 0.1, 1, 5].map((age) => age * GIGAYEAR);
  const heats: number[] = [];
  const widths: number[] = [];
  for (const [earths, gas, lit, ice] of [
    [0.3, 0.004, 120, 0.4],
    [0.5, 0.003, 260, 0],
    [1, 0.003, 300, 0],
    [1, 0.03, 70, 0.4],
    [1.6, 0.01, 700, 0],
    [2.5, 0.02, 150, 0.3],
    [2.5, 0.05, 450, 0],
    [4, 0.03, 900, 0],
    [4, 0.1, 250, 0.2],
    [7, 0.005, 600, 0.5],
    [7, 0.2, 350, 0],
    [12, 0.04, 1100, 0],
    [12, 0.35, 200, 0.1],
    [17, 0.15, 90, 0.4],
    [30, 0.6, 500, 0],
    [60, 0.85, 120, 0],
  ]) {
    const mass = earths * EARTH_MASS;
    const shares = shared(gas, ice);
    const ladder = ladderOf({ solids: mass * (1 - gas), gas: mass * gas, ice, lit });
    const track = cooledOf(ladder, ages, { age: 0, light: formedLight(mass) });
    for (const [index, { inner }] of track.entries()) {
      const heat = trackHeat({ mass, ...shares }, lit, ages[index]);
      heats.push(Math.abs(heat / inner - 1));
      const wide = radiusOf(mass, shares, heat, lit) / radiusOf(mass, shares, inner, lit);
      widths.push(Math.abs(wide - 1));
      assert.ok(
        widths[widths.length - 1] < 0.13,
        `${earths} Earths, ${gas} of gas, ${lit} K, ${ages[index] / GIGAYEAR} Gyr: ${wide}`,
      );
    }
  }
  assert.ok(quantile(heats, 0.5) < 0.015, `heat ${quantile(heats, 0.5)}`);
  assert.ok(quantile(heats, 0.9) < 0.11, `heat ${quantile(heats, 0.9)}`);
  assert.ok(quantile(widths, 0.5) < 0.005, `width ${quantile(widths, 0.5)}`);
  assert.ok(quantile(widths, 0.9) < 0.03, `width ${quantile(widths, 0.9)}`);
});

test("a planet with more gas than its track finds a width for reads the heat at that edge", () => {
  for (const [earths, lit, from] of [
    [0.7, 625, 0.6],
    [1.4, 992, 0.6],
    [2.8, 2000, 0.6],
  ]) {
    const heatAt = (gas: number) =>
      trackHeat({ mass: earths * EARTH_MASS, ice: 0, gas }, lit, GIGAYEAR);
    const edge = heatAt(from);
    for (const gas of [0.86, 0.92, 0.99]) {
      assert.ok(Math.abs(heatAt(gas) / edge - 1) < 0.03, `${earths} Earths, ${gas} of gas`);
    }
  }
});

test("a body in gas grows and brightens with its mass across the join of its track and the giants' law", () => {
  const masses = Array.from({ length: 24 }, (_, index) => 0.05 * 10 ** (index / 23));
  for (const light of [1, 30, 1000]) {
    for (const age of [0.03, 1, 5]) {
      const lit = ((light * SUNLIGHT) / 4 / RADIATION) ** 0.25;
      const reads = masses.map((jupiters) => {
        const mass = jupiters * JUPITER_MASS;
        const body = { mass, vigor: 0.6, ...shared(gasShare(mass)) };
        const clock = {
          aged: age * GIGAYEAR,
          since: (age - 0.005) * GIGAYEAR,
          age: age * GIGAYEAR,
        };
        const inner = ownHeat(body, lit, clock);
        const radius = radiusOf(mass, body, inner, lit);
        return { radius, light: glowOf(radius, inner) };
      });
      for (const [key, bend] of [
        ["radius", 0.4],
        ["light", 1.4],
      ] as const) {
        const slopes = reads
          .slice(1)
          .map((read, index) => (23 * Math.log(read[key] / reads[index][key])) / Math.LN10);
        for (const [index, slope] of slopes.entries()) {
          const label = `${key} at ${masses[index]} Jupiters, ${light} lights, ${age} Gyr`;
          assert.ok(slope > 0, `${label}: ${slope}`);
          const before = slopes[Math.max(0, index - 1)];
          assert.ok(Math.abs(slope - before) < bend, `${label}: ${before} to ${slope}`);
        }
      }
    }
  }
});
