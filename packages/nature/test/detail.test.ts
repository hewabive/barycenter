import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, sketchSystem, starborn, surveySystem, warmthOf } from "../src/index.ts";
import {
  ASTRONOMICAL_UNIT,
  classOf,
  condensesAt,
  EARTH_MASS,
  EARTH_RADIUS,
  floodedOf,
  gravityOf,
  MELTING,
  SUN_HEAT,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { type Probe, probeOf } from "../src/probe.ts";
import { recordOf, standing } from "../src/record.ts";
import { GASES, type Physics, type Surface } from "../src/types.ts";
import { detailOf, nodesTo, walkOf } from "../src/water.ts";

const SEED = 32;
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

const FROZEN_AT_LEAST = [
  { orbit: 0.23, earths: 0.159, water: 0.017 },
  { orbit: 0.21, earths: 0.159, water: 0.017 },
  { orbit: 0.25, earths: 0.159, water: 0.017 },
  { orbit: 0.23, earths: 0.12, water: 0.017 },
  { orbit: 0.23, earths: 0.2, water: 0.017 },
  { orbit: 0.23, earths: 0.159, water: 0.01 },
  { orbit: 0.23, earths: 0.159, water: 0.03 },
];

function freezesBeforeLeast({ vent }: Physics): void {
  const past = vent?.past ?? [];
  const lit = past.map((step) => step.light ?? 0);
  const least = lit.indexOf(Math.min(...lit));
  assert.ok(least > 0 && least < past.length - 1 && !past[least].sea, `${least}`);
  assert.ok(past.slice(0, least).some(({ sea }) => sea));
}

test("a young star's least of light falls on a step of the past at every detail", async (t) => {
  for (const world of FROZEN_AT_LEAST) {
    const { orbit, earths, water } = world;
    await t.test(`${earths} Earths, ${water} of it water, at ${orbit} AU`, () => {
      const [plain, fine] = [1, 2].map((detail) =>
        probeOf({ suns: 0.189, ...world, tied: true, age: 4.75 * GIGAYEAR, detail }),
      );
      freezesBeforeLeast(plain);
      freezesBeforeLeast(fine);
      assert.equal(classOf(plain), classOf(fine));
      assert.ok(Math.abs(plain.heat / fine.heat - 1) < 0.02, `${plain.heat} ${fine.heat}`);
    });
  }
});

const APART_AT_LEAST =
  "it ends at 322.5, 216.4, 219.4 and 219.5 K at details 1, 2, 4 and 8. Of the lights from 0.32 to 0.52 in steps of 0.01 some detail parts from another by more than 6 percent under 0.37, 0.39, 0.40, 0.44 and 0.45, and none by 2 under the others: issue #45";

test("a sea that freezes on the way to its young star's least of light has one heat at every detail", async (t) => {
  for (const light of [0.24, 0.26, 0.28, 0.3, 0.44]) {
    await t.test(`light ${light}`, { todo: light === 0.44 ? APART_AT_LEAST : false }, () => {
      const [plain, ...fine] = [1, 2, 4, 8].map((detail) =>
        probeOf({ suns: 0.3, light, earths: 0.5, water: 0.02, age: GIGAYEAR, detail }),
      );
      for (const physics of [plain, ...fine]) {
        freezesBeforeLeast(physics);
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
      light: 0.353,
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

const WHOLE_EARLY = 6.4e5 * YEAR;
const SEAS_AT_EDGE = [
  ...[0.49, 0.5, 0.51, 0.52, 0.53].map((light) => ({ suns: 1, earths: 2, light })),
  ...[0.54, 0.56, 0.58].map((light) => ({ suns: 0.7, earths: 1, light })),
];

test("a sea at the edge of freezing settles at a coarse step and keeps its carbon dioxide steady", async (t) => {
  for (const world of SEAS_AT_EDGE) {
    const { suns, earths, light } = world;
    await t.test(`${earths} Earths of ${suns} Suns under ${light} of the Earth's light`, () => {
      settlesAtEdge({ ...world, water: 0.003, whole: WHOLE_EARLY, age: 4.5 * GIGAYEAR });
    });
  }
});

function settlesAtEdge(world: Probe): void {
  const dioxide = GASES.indexOf("carbon dioxide");
  const [coarse, fine] = [1, 2].map((detail) => probeOf({ ...world, detail }));
  const { heat, vent } = coarse;
  assert.ok(floodedOf(coarse) > 0 && heat >= MELTING && heat < MELTING + 5, `${heat} K`);
  assert.ok((vent?.past ?? []).length > 40, "it has no past to swing in");
  assert.equal(classOf(coarse), classOf(fine));
  assert.ok(Math.abs(coarse.air / fine.air - 1) < 0.05, `${coarse.air} against ${fine.air}`);
  for (const physics of [coarse, fine]) {
    const past = physics.vent?.past ?? [];
    const swings = past.slice(1).map(({ gases, air }, at) => {
      const before = past[at];
      const ratio = ((gases?.[dioxide] ?? 0) * air) / ((before.gases?.[dioxide] ?? 0) * before.air);
      assert.ok(!Number.isNaN(ratio), `detail ${physics.detail ?? 1}, step ${at}: ${ratio}`);
      return ratio > 1.2 ? 1 : ratio < 1 / 1.2 ? -1 : 0;
    });
    let run = 0;
    for (const [at, swing] of swings.entries()) {
      run = swing !== 0 && swing === -(swings[at - 1] ?? 0) ? run + 1 : swing !== 0 ? 1 : 0;
      assert.ok(run < 4, `detail ${physics.detail ?? 1}, step ${at}`);
    }
  }
}
