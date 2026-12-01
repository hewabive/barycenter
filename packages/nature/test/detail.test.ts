import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, sketchSystem, starborn, surveySystem, warmthOf } from "../src/index.ts";
import { probeOf } from "../src/probe.ts";
import { detailOf, nodesTo } from "../src/water.ts";

const SEED = 215;
const MARS = { suns: 1, age: 4.567 * GIGAYEAR, light: 0.431, earths: 0.107, water: 1e-4 };
const heatsOf = ({ bodies }: ReturnType<typeof surveySystem>) =>
  bodies.map(({ physics }) => physics.heat);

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
  assert.notDeepEqual(heatsOf(fine), heatsOf(plain));
  for (const [asked, unlike] of [
    [1, 2],
    [2, 1],
  ]) {
    sketchSystem(SEED, { star: null, detail: unlike });
    const made = surveySystem(SEED, { star: null, detail: asked });
    assert.deepEqual(made.bodies, (asked === 1 ? plain : fine).bodies);
  }
});
