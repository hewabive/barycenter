import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, sketchSystem, starborn, surveySystem, warmthOf } from "../src/index.ts";
import {
  ASTRONOMICAL_UNIT,
  classOf,
  condensesAt,
  EARTH_MASS,
  EARTH_RADIUS,
  gravityOf,
  SUN_HEAT,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { recordOf, standing } from "../src/record.ts";
import { GASES, type Physics, type Surface } from "../src/types.ts";
import { detailOf, nodesTo, walkOf } from "../src/water.ts";
import { examplesOf, todosOn } from "./examples.ts";
import { PICKS } from "./picks.ts";

const SEED = 25;
const MARS = { suns: 1, age: 4.567 * GIGAYEAR, light: 0.431, earths: 0.107, water: 1e-4 };
const readsOf = ({ bodies }: ReturnType<typeof surveySystem>) =>
  bodies.map(({ physics }) => [physics.heat, physics.air]);

test("a finer past meets the moments of a coarser one and those between", () => {
  const [coarse, fine] = [1, 4].map((detail) => nodesTo(GIGAYEAR, detail));
  assert.equal(Math.floor((fine.length - 1) / 4), coarse.length - 1);
  for (const [at, node] of coarse.slice(0, -1).entries()) {
    assert.ok(Math.abs(fine[4 * at + 3] / node - 1) < 1e-12, `${node}`);
  }
});

test("the plan and the body without a detail are of detail 1", () => {
  assert.equal(detailOf({}), 1);
  assert.throws(() => detailOf({ detail: 0.5 }), RangeError);
  assert.throws(() => detailOf({ detail: Number.NaN }), RangeError);
  const plain = probeOf(MARS);
  assert.equal("detail" in plain, false);
  assert.deepEqual(probeOf({ ...MARS, detail: 1 }), plain);
});

test("a body is asked of its heat at the detail it was made at", () => {
  const [plain, fine] = [1, 4].map((detail) => probeOf({ ...MARS, detail }));
  assert.equal(fine.detail, 4);
  const [past, finer] = [plain, fine].map((body) => warmthOf(body, null)?.past ?? []);
  assert.equal(Math.floor((finer.length - 1) / 4), past.length - 1);
});

test("every body of a detailed system but its stars carries the detail", () => {
  const { bodies } = sketchSystem(SEED, { star: null, detail: 2 });
  for (const { name, physics } of bodies) {
    assert.equal(physics.detail, starborn(physics) ? undefined : 2, name);
  }
});

test("a system kept for the next call is of the detail asked", () => {
  const fine = surveySystem(SEED, { star: null, detail: 2 });
  const plain = surveySystem(SEED, { star: null });
  assert.notDeepEqual(readsOf(fine), readsOf(plain));
  for (const [asked, unlike] of [
    [1, 2],
    [2, 1],
  ]) {
    sketchSystem(SEED, { star: null, detail: unlike });
    const made = surveySystem(SEED, { star: null, detail: asked });
    assert.deepEqual(made.bodies, (asked === 1 ? plain : fine).bodies);
  }
});

const NIGHT_RIM: Record<string, string> = {
  "seed 19, Ris":
    "the last band of the night that vapor reaches holds 155 K on a hundredth of a watt a square meter, or 27 K, by the last digits of its heat: issue #634",
};

test("a young star's least of light falls on a step of the past at every detail", async (t) => {
  const examples = examplesOf("frozenAtLeast");
  const todoOf = todosOn(
    examples.map(({ label }) => label),
    NIGHT_RIM,
  );
  for (const { seed, name, label, body } of examples) {
    const plain = body.physics;
    const fine = sketchSystem(seed, { star: null, detail: 2 }).bodies.find(
      (one) => one.name === name,
    )?.physics;
    assert.ok(fine !== undefined, label);
    assert.equal(classOf(plain), classOf(fine), label);
    await t.test(label, { todo: todoOf(label) }, () => {
      assert.ok(Math.abs(plain.heat / fine.heat - 1) < 0.02, `${plain.heat} ${fine.heat}`);
    });
  }
});

test("a sea that freezes on the way to its young star's least of light has one heat at every detail", async (t) => {
  for (const light of [0.24, 0.26, 0.28, 0.3]) {
    await t.test(`light ${light}`, () => {
      const [plain, ...fine] = [1, 2, 4, 8].map((detail) =>
        probeOf({ suns: 0.3, light, earths: 0.5, water: 0.02, age: GIGAYEAR, detail }),
      );
      for (const { vent } of [plain, ...fine]) {
        const past = vent?.past ?? [];
        const lit = past.map((step) => step.light ?? 0);
        const least = lit.indexOf(Math.min(...lit));
        assert.ok(least > 0 && least < past.length - 1 && !past[least].sea, `${least}`);
        assert.ok(past.slice(0, least).some(({ sea }) => sea));
      }
      for (const { heat } of fine) {
        assert.ok(Math.abs(plain.heat / heat - 1) < 0.02, `${plain.heat} ${heat}`);
      }
    });
  }
});

test("a step of the past falls where the light crosses the limit at which steam condenses", () => {
  const limit = condensesAt(EARTH_MASS, EARTH_RADIUS, SUN_HEAT);
  const crossing = 3e7 * YEAR;
  const distance = ASTRONOMICAL_UNIT;
  const shine = (time: number) => ({
    glow: 4 * Math.PI * distance ** 2 * limit * (1 + 0.2 * (1 - time / crossing)),
    mass: SUN_MASS,
    heat: SUN_HEAT,
    hue: SUN_HEAT,
    hard: 0,
    ionizing: 0,
    wind: 0,
    ultraviolet: () => ({ hard: 0, far: 0, c: 0, b: 0, a: 0, flares: [] }),
  });
  const walk = walkOf(
    {
      whole: EARTH_MASS,
      mass: EARTH_MASS,
      radius: EARTH_RADIUS,
      iceAt: () => 1e-3,
      widthAt: () => EARTH_RADIUS,
      room: 0,
      age: 1e9 * YEAR,
    },
    { done: 0, airborne: false, dawn: 0, steam: 1e8 * YEAR },
    recordOf(shine, [], standing(distance, YEAR)),
    1,
  );
  while (walk.nodes.length < walk.times.length) {
    walk.to(walk.times[walk.nodes.length]);
    walk.ahead();
  }
  const nearest = Math.min(...walk.nodes.map(({ time }) => Math.abs(time / crossing - 1)));
  assert.ok(nearest < 1e-3, `${nearest}`);
});

const frozenDioxide = ({ stores }: Surface): number =>
  stores.find(({ gas, phase }) => gas === "carbon dioxide" && phase === "ice")?.column ?? 0;

const leftUnderFrost = ({ mass, radius, vent }: Physics): number => {
  const pull = gravityOf(mass, radius);
  const past = vent?.past ?? [];
  return past.findIndex(({ laid, ice, left }, at) => {
    const before = past[at - 1];
    const leaves = laid !== true || (left !== undefined && before?.left === undefined);
    return leaves && ice > 0 && before?.laid === true && pull * frozenDioxide(before) > before.air;
  });
};

test("the sea of a given cold world leaves for its caps from under frozen carbon dioxide, which neither goes into the air nor opens it as it leaves, and it ends alike at every detail", () => {
  const ends = [1, 2, 4].map((detail) =>
    probeOf({
      suns: 0.9,
      age: 2 * GIGAYEAR,
      light: 0.36,
      earths: 0.25,
      kept: 1.7e-4,
      carbon: 4,
      stretch: 0.158,
      turn: 13542,
      living: () => null,
      detail,
    }),
  );
  for (const physics of ends) {
    const past = physics.vent?.past ?? [];
    const left = leftUnderFrost(physics);
    const read = `at detail ${detailOf(physics)}`;
    assert.ok(left > 0, `its sea does not leave from under its frost ${read}`);
    for (let at = left; at < past.length; at++) {
      const [before, after] = [past[at - 1], past[at]];
      const kept = frozenDioxide(after) / frozenDioxide(before);
      const said = `${before.heat} to ${after.heat} K, ${kept} of its frost left, at ${after.since / GIGAYEAR} ${read}`;
      assert.ok(after.open === 0 && after.heat < before.heat + 20 && kept > 0.25, said);
    }
  }
  const [coarse, ...finer] = ends;
  for (const fine of finer) {
    const said = `${classOf(coarse)} ${coarse.heat} K, ${classOf(fine)} ${fine.heat} K`;
    assert.equal(classOf(fine), classOf(coarse), said);
    assert.ok(Math.abs(fine.heat - coarse.heat) < 1, said);
  }
});

test("a sea at the edge of freezing settles at a coarse step and keeps its carbon dioxide steady", async (t) => {
  for (const { seed, name, label } of examplesOf("freezingSea")) {
    await t.test(label, () => {
      settlesAtEdge(seed, name);
    });
  }
});

function settlesAtEdge(seed: number, name: string): void {
  const dioxide = GASES.indexOf("carbon dioxide");
  const [coarse, fine] = [1, 2].map((detail) => {
    const body = sketchSystem(seed, { ...PICKS.freezingSea.plan, detail }).bodies.find(
      (each) => each.name === name,
    );
    assert.ok(body !== undefined);
    return body.physics;
  });
  assert.equal(classOf(coarse), classOf(fine));
  assert.ok(Math.abs(coarse.air / fine.air - 1) < 0.05, `${coarse.air} against ${fine.air}`);
  for (const physics of [coarse, fine]) {
    const past = physics.vent?.past ?? [];
    const swings = past.slice(1).map(({ gases, air }, at) => {
      const before = past[at];
      const ratio = ((gases?.[dioxide] ?? 0) * air) / ((before.gases?.[dioxide] ?? 0) * before.air);
      return ratio > 1.2 ? 1 : ratio < 1 / 1.2 ? -1 : 0;
    });
    let run = 0;
    for (const [at, swing] of swings.entries()) {
      run = swing !== 0 && swing === -(swings[at - 1] ?? 0) ? run + 1 : swing !== 0 ? 1 : 0;
      assert.ok(run < 4, `detail ${physics.detail ?? 1}, step ${at}`);
    }
  }
}
