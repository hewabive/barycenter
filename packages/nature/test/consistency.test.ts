import assert from "node:assert/strict";
import { test } from "node:test";
import {
  describedOf,
  flawsOf,
  GIGAYEAR,
  missesOf,
  SOLVERS,
  type Solver,
  sketchSystem,
} from "../src/index.ts";
import { rockHeatAt, solidOf } from "../src/interior.ts";
import { heldBy, mantleOf } from "../src/oxygen.ts";
import { climateOf, fledApart, meltingAt, stocked } from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { putKey, recallOf, sealKey, sharedMoments, startKey } from "../src/recall.ts";
import { fixedPoint, MISSES, missedAt, missesWithheld, secantPoint } from "../src/solve.ts";
import { sketched } from "./systems.ts";
import { ICY_TO_STRIKE, planOf, WET_TO_STRIKE } from "./worlds.ts";

const BAR = 1e5;

test("the parts of every solid body agree with each other at every age", () => {
  for (let seed = 1; seed <= 40; seed++) {
    for (const plan of [
      { star: null },
      { star: null, age: 0.003 * GIGAYEAR },
      { star: null, age: 0.03 * GIGAYEAR },
    ]) {
      const system = sketched(seed, plan);
      const found = flawsOf(system).map(
        ({ body, flaw }) =>
          `seed ${seed} at ${plan.age ?? "its age"}, ${system.bodies[body].name}: ${flaw}`,
      );
      assert.deepEqual(found, []);
    }
  }
});

test("a planet gives the moon an impact strikes from it no more water than it holds, so none keeps more water in its air than in itself", () => {
  let icy = 0;
  let rocky = 0;
  for (const world of [WET_TO_STRIKE, ICY_TO_STRIKE]) {
    for (let seed = 1; seed <= 12; seed++) {
      const system = sketchSystem(seed, planOf(world));
      for (const { lot } of describedOf(system)?.zones[0].planets ?? []) {
        icy += lot?.moon?.icy === true ? 1 : 0;
        rocky += lot?.moon?.icy === false ? 1 : 0;
      }
      const found = flawsOf(system)
        .filter(({ flaw }) => flaw === "more water in the air than in the body")
        .map(({ body }) => `${world.label}, seed ${seed}, ${system.bodies[body].name}`);
      assert.deepEqual(found, []);
    }
  }
  assert.ok(icy > 10 && rocky > 5, `${icy} moons of ice and ${rocky} of rock are struck`);
});

test("the record of solvers that did not converge changes no answer, and a stored result counts again", () => {
  const physicsOf = (seed: number) =>
    JSON.stringify(sketchSystem(seed, { star: null }).bodies.map(({ physics }) => physics));
  for (let seed = 1; seed <= 40; seed++) {
    const plain = physicsOf(seed);
    const first = missesOf(() => physicsOf(seed));
    if (first.misses.size === 0) {
      continue;
    }
    const again = missesOf(() => physicsOf(seed));
    assert.equal(first.made, plain, `seed ${seed}: the physics read with the record on`);
    assert.equal(again.made, plain, `seed ${seed}: the physics read again`);
    assert.deepEqual(again.misses, first.misses, `seed ${seed}: the record read again`);
    return;
  }
  assert.fail("no system of seeds 1 to 40 has a solver that did not converge");
});

test("a body of a tenth of an Earth under 1740 bar of steam over its melt, asked for its climate over no store of heat and over a full one under one set of volatiles, gets two climates, whatever the order", () => {
  const [mass, iron, rock] = [7.81e23, 0.331, 0.656];
  const held = heldBy(
    mantleOf(solidOf(mass * (iron + rock), { iron, rock, ice: 0 }).layers) ?? assert.fail(),
  );
  const under = (store: number, press: number, wet: number) =>
    Math.max(meltingAt(press, wet), held(store, press, wet).heat * rockHeatAt(1, press));
  const climateOver = (store: number) =>
    climateOf({
      glow: 67100,
      distance: 1,
      pull: 4.27,
      hue: 3170,
      stock: stocked({ water: 1740 * BAR, nitrogen: 0.557 * BAR, "carbon dioxide": 0.11 * BAR }),
      pool: 0,
      frozen: false,
      boil: 0,
      well: 1.49e7,
      beneath: {
        rock: 1808,
        own: 1.9e-4,
        still: 2.77e-6,
        stir: 8e-6,
        lid: 0.015,
        least: { store, under },
      },
    }).heat;
  const [none, full] = [0, 1.37e29];
  const first = [climateOver(none), climateOver(full)];
  const then = [climateOver(full), climateOver(none)];
  assert.ok(
    first[1] > first[0] + 100,
    `${first[0]} K over no store, ${first[1]} K over a full one`,
  );
  assert.deepEqual(then, [first[1], first[0]]);
});

test("an answer that swings back past its end each round is met by the line through two tries, and one that falls off a cliff between two that part it", () => {
  const swings = (at: number) => 1.14 - 0.6 * (at - 1.14);
  const plain = fixedPoint(2.03, swings, (at) => Math.abs(swings(at) - at) <= 1e-3, 12, null);
  assert.equal(plain.converged, false);
  const met = secantPoint(2.03, (at) => at, swings, 1e-3, 12, null);
  assert.ok(met.converged && met.rounds <= 3, `${met.rounds} rounds`);
  assert.ok(Math.abs(met.value - 1.14) < 1e-3, `${met.value}`);
  const falls = (at: number) => (at < -2 ? -0.3 : Math.max(-20, -0.3 - 30 * (at + 2)));
  const fallen = secantPoint(-0.45, (at) => at, falls, 1e-3, 40, null);
  assert.ok(fallen.converged, `${fallen.rounds} rounds`);
  assert.ok(Math.abs(falls(fallen.value) - fallen.value) < 0.04, `${fallen.value}`);
});

test("a chain of stored results, each read twice by the next, carries the one solver that missed at its root", () => {
  const store = recallOf<number>(100);
  const linked = (depth: number): number => {
    startKey();
    putKey(depth);
    const key = sealKey();
    const found = store.find(key);
    if (found !== undefined) {
      return found;
    }
    const value =
      depth === 0
        ? fixedPoint(
            1,
            (now) => now,
            () => false,
            0,
            "relax",
          ).value
        : linked(depth - 1) + linked(depth - 1);
    return store.keep(key, value);
  };
  const started = performance.now();
  const { made, misses } = missesOf(() => linked(40));
  assert.equal(made, 2 ** 40);
  assert.deepEqual([...misses], ["relax"]);
  assert.ok(performance.now() - started < 1000, `${performance.now() - started} ms`);
});

test("one store of moments for three askers answers each with its own, works out none again that it holds, and is emptied for all when it is full", () => {
  const shared = sharedMoments(100);
  let made = 0;
  const asked = [1, 2, 3].map((slope) =>
    shared((time) => {
      made += 1;
      return slope * time;
    }),
  );
  for (const reading of ["first", "second"]) {
    for (let time = 0; time < 30; time++) {
      const read = asked.map((of) => of(time));
      assert.deepEqual(read, [time, 2 * time, 3 * time], reading);
    }
    assert.equal(made, 90, reading);
  }
  for (let time = 30; time < 60; time++) {
    assert.equal(asked[0](time), time);
  }
  assert.equal(made, 120);
  assert.equal(asked[2](1), 3);
  assert.equal(made, 121);
});

test("each solver that misses, to the last row, is counted by its own row alone and with all the others, and again from a stored result", () => {
  const store = recallOf<string>(100);
  const missing = (solver: Solver): string => {
    startKey();
    putKey(SOLVERS.indexOf(solver));
    const key = sealKey();
    const found = store.find(key);
    if (found !== undefined) {
      return found;
    }
    missedAt(solver);
    missedAt(solver);
    return store.keep(key, solver);
  };
  for (const solver of SOLVERS) {
    for (const read of ["first", "stored"]) {
      assert.deepEqual([...missesOf(() => missing(solver)).misses], [solver], read);
    }
  }
  const all = missesOf(() => [...SOLVERS, ...SOLVERS].map(missing));
  assert.deepEqual([...all.misses], [...SOLVERS]);
});

test("a body keeps the misses of the steps it keeps and none of a side it tried and left, and tells none before its system shows it", () => {
  const { made, misses } = missesOf(() =>
    probeOf({
      suns: 1,
      age: GIGAYEAR,
      light: 0.3,
      earths: 0.3,
      water: 0.003,
      tied: false,
      seed: 1,
      detail: 1,
    }),
  );
  assert.deepEqual([...misses], []);
  assert.deepEqual([...(made[MISSES] ?? [])], ["rime"]);
  assert.ok(!JSON.stringify(made).includes("misses"), "written with its body");
});

test("a reading that is not a number is told at once, also by a step that is left", () => {
  const left = missesOf(() =>
    missesWithheld(() => {
      missedAt("rounds");
      missedAt("number");
    }),
  );
  assert.deepEqual([...left.misses], ["number"]);
  assert.deepEqual([...left.made.misses], ["rounds", "number"]);
});

test("the record of solvers tells a reading that is not a number, where a stored result is looked up and where hard light meets the air", () => {
  const told = (value: number) => {
    const looked = missesOf(() => {
      startKey();
      putKey(value);
      sealKey();
    });
    const met = missesOf(() =>
      fledApart(
        stocked({ nitrogen: 2e4, "carbon dioxide": 1e3 }),
        {
          aloftOf: (now) => now,
          lostAt: () => 1,
          dragged: stocked({}),
          recombined: stocked({}),
          pull: 3.71,
        },
        { total: 1e3, aloftOf: (total) => total, leftAt: () => value },
      ),
    );
    return [looked, met].map(({ misses }) => misses.has("number"));
  };
  assert.deepEqual(told(1e3), [false, false]);
  assert.deepEqual(told(Number.NaN), [true, true]);
});
