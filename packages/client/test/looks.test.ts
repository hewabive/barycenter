import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Body,
  createRandom,
  GIGAYEAR,
  JUPITER_MASS,
  kindled,
  type Physics,
  SUN_MASS,
  surveySystem,
} from "@barycenter/nature";
import { examplesOf, todosOn } from "../../nature/test/examples.ts";
import {
  cellsOf,
  depthsOf,
  flameOf,
  flatnessOf,
  fringeOf,
  holeOf,
  hoopOf,
  layersOf,
  livelyOf,
  type Rime,
  rimeOf,
  skinOf,
  spansOf,
} from "../src/looks.ts";

const star = (suns: number, age: number) =>
  kindled(suns * SUN_MASS, age * GIGAYEAR, { next: () => 0.5 });

test("granules are as wide as the Sun's and narrower against the radius on a cooler star", () => {
  assert.ok(Math.abs(cellsOf(star(1, 4.57)) - 500) < 1);
  assert.ok(cellsOf(star(0.2, 4.57)) > 900 && cellsOf(star(0.2, 4.57)) < 1200);
  assert.ok(cellsOf(star(0.7, 4.57)) > cellsOf(star(1, 4.57)));
  assert.ok(cellsOf(star(1.2, 4.57)) < cellsOf(star(1, 4.57)));
});

test("a star is as lively as its age and its kind make it", () => {
  const sun = livelyOf(star(1, 4.57));
  assert.ok(sun > 0.1 && sun < 0.16, `the Sun at ${sun}`);
  assert.ok(livelyOf(star(1, 0.3)) > 0.4);
  assert.ok(livelyOf(star(0.2, 0.3)) > 0.95);
  assert.ok(livelyOf(star(1, 9)) <= sun);
  assert.equal(livelyOf(star(2, 1)), 0);
  const drawn = kindled(SUN_MASS, 4.57 * GIGAYEAR, createRandom(7));
  assert.ok(livelyOf(drawn) >= 0 && livelyOf(drawn) < 0.25);
});

test("a star is drawn by what its life has made of it", () => {
  const flame = (suns: number, age: number) =>
    flameOf({ physics: star(suns, age) } as unknown as Body);
  const sun = flame(1, 4.57);
  assert.equal(sun.coarse, 0);
  assert.ok(sun.regions > 0 && sun.poles === 0);
  const giant = flame(1, 11.384);
  assert.ok(giant.cells < 20 && giant.coarse > 0.7, `a red giant has ${giant.cells} cells`);
  assert.ok(giant.grain > 2 * flame(0.3, 4.57).grain);
  assert.ok(giant.lively < sun.lively);
  const clump = flame(2, 1.2);
  assert.ok(clump.lively < 0.2, `a giant born hot has slowed to ${clump.lively}`);
  const hot = flame(20, 0.004);
  assert.ok(hot.kelvin > 30000 && hot.grain === 0 && hot.regions === 0 && hot.poles > 0);
  assert.ok(flame(5, 0.1).kelvin > flame(2, 1).kelvin);
  assert.equal(flame(15, 0.01406).poles, 0);
  for (const left of [flame(1, 12.5), flame(3, 10), flame(15, 0.01587)]) {
    assert.deepEqual(
      [left.grain, left.regions, left.poles, left.lively, left.coarse],
      [0, 0, 0, 0, 0],
    );
  }
  assert.ok(flame(3, 10).kelvin < 6000 && flame(1, 11.6).kelvin > 20000);
  assert.equal(holeOf(star(30, 0.01)), true);
  assert.equal(flatnessOf(star(30, 0.01)), 0);
  assert.equal(holeOf(star(15, 0.01587)) || holeOf(star(1, 12.5)) || holeOf(star(1, 4.57)), false);
});

test("a ring breaks into narrower and fainter bands as it thins", () => {
  const ringed = surveySystem(3, { star: null }).bodies.find(
    (body) => body.parent !== null && body.physics.disks.some((disk) => disk.lasts > 0),
  );
  assert.ok(ringed !== undefined);
  const [ring] = ringed.physics.disks;
  const thinned = (depth: number): Body => ({
    ...ringed,
    physics: { ...ringed.physics, disks: [{ ...ring, depth }] },
  });
  const looks = [2, 0.5, 0.05, 0.005].map((depth) => hoopOf(thinned(depth)));
  const [heavy, broad, thin, faint] = looks.map((hoop) => hoop?.parts ?? []);
  assert.ok(broad.length >= 3 && looks.every((hoop) => hoop?.parts.length === broad.length));
  const laden = (parts: typeof broad) =>
    parts.reduce((sum, [from, to, dense]) => sum + (to - from) * dense, 0);
  const wide = (parts: typeof broad) => parts.reduce((sum, [from, to]) => sum + to - from, 0);
  assert.ok(Math.abs(laden(heavy) / laden(broad) - 4) < 1e-9);
  assert.ok(Math.abs(laden(thin) / laden(broad) - 0.1) < 1e-9);
  assert.ok(Math.abs(laden(faint) / laden(broad) - 0.01) < 1e-9);
  assert.equal(wide(heavy), wide(broad));
  assert.ok(wide(thin) < 0.4 * wide(broad) && wide(faint) < 0.5 * wide(thin));
  broad.forEach(([from, to, dense], at) => {
    assert.ok(thin[at][0] >= from - 1e-12 && thin[at][1] <= to + 1e-12);
    assert.ok(thin[at][2] < dense && faint[at][2] < thin[at][2]);
  });
  const gassy = { ...ring, gas: 1, lasts: 0 };
  assert.equal(hoopOf({ ...ringed, physics: { ...ringed.physics, disks: [gassy] } }), null);
});

test("the fringe of a gas giant is as deep as its air is high, and hides its clouds at the limb", () => {
  const wrap = (mass: number, radius: number, heat: number) =>
    ({ mass: mass * JUPITER_MASS, radius, heat }) as Physics;
  const cold = fringeOf(wrap(1, 6.9911e7, 125), 0.07);
  const hot = fringeOf(wrap(0.3, 8.4e7, 1500), 0.1);
  assert.ok(cold.top > 0.001 && cold.top < 0.004, `a Jupiter at ${cold.top}`);
  assert.ok(hot.top > 0.05 && hot.top < 0.12, `a hot light giant at ${hot.top}`);
  for (const fringe of [cold, hot, fringeOf(wrap(0.05, 2.5e7, 60), 0.4)]) {
    assert.ok(Math.exp(-fringe.depth) < 0.01);
    const faint = 1 - Math.exp(-fringe.depth * Math.exp(-fringe.top / fringe.thin));
    assert.ok(faint > 0.005 && faint < 0.011, `ends at ${faint}`);
  }
  assert.ok(fringeOf(wrap(1e-6, 8.4e7, 1500), 0.1).top < 0.25);
});

const seasonal = ({ winter }: Rime) => winter.flat().some((share) => share > 0 && share < 1);

const THAWED_ON_NO_LAND: Record<string, string> = {
  "seed 72, Tashaon":
    "Tashaon of seed 72, an ocean world of 0.77 Earths flooded whole, holds 0.22 of seasonal snow in its northmost band on land it does not have, so its thaw runs from the south pole to 0.83: issue #465, client.md, Known wrong",
};

test("ice is drawn over the spans of its bands, around a pole, in a belt or away from its star", async (t) => {
  assert.deepEqual(spansOf([-1, -0.9, 0.92, 1]), [-9, -0.9, 0.92, 9]);
  assert.deepEqual(spansOf([-0.5, 0.4]), [-0.5, 0.4, 3, 3]);
  assert.deepEqual(spansOf([]), [3, 3, 3, 3]);
  assert.deepEqual(spansOf([-1, -0.9, -0.1, 0.1, 0.9, 1]), [-9, -0.9, 0.9, 9]);
  const polar = examplesOf("polarCapped");
  const thawedOnNoLand = todosOn(
    polar.map(({ label }) => label),
    THAWED_ON_NO_LAND,
  );
  for (const { body, label } of polar) {
    await t.test(label, { todo: thawedOnNoLand(label) }, () => {
      const capped = rimeOf(body.physics);
      assert.equal(capped.facing, false, label);
      assert.ok(capped.sea[0] === -9 && capped.sea[3] === 9 && capped.land[0] === -9, label);
      const share = `${label}: ${capped.share}`;
      assert.ok(capped.share >= (body.physics.bands?.ice ?? 1) - 1e-4 && capped.share < 0.2, share);
      const [south, north] = capped.thaw;
      const thawed = seasonal(capped) ? south > -0.9 && north < 0.9 && south < north : south === -2;
      assert.ok(thawed && (seasonal(capped) || north === 2), `${label}: ${capped.thaw}`);
    });
  }
  for (const { body, label } of examplesOf("bare")) {
    const bare = rimeOf(body.physics);
    assert.equal(bare.share, 0, label);
    assert.deepEqual(bare.thaw, [-2, 2], label);
  }
});

test("a sea of nitrogen is drawn over the bands it floods, in their lowest ground", () => {
  for (const { body, label } of examplesOf("nitrogenSea")) {
    const sea = layersOf(body.physics, 4).find((layer) => layer.liquid && layer.gas === "nitrogen");
    const store = body.physics.bands?.stores.find(
      ({ gas, phase }) => gas === "nitrogen" && phase === "liquid",
    );
    assert.ok(sea !== undefined && store !== undefined, label);
    const mean = sea.shares.reduce((sum, share) => sum + share, 0) / sea.shares.length;
    assert.ok(Math.abs(mean - store.cover) < 1e-4, `${label}: ${mean} against ${store.cover}`);
    const depths = depthsOf(body, 17);
    assert.ok(
      depths.every((depth, at) => at === 0 || depth >= depths[at - 1]),
      label,
    );
  }
});

test("open water facing its star is drawn as an eye", () => {
  for (const { body, label } of examplesOf("eyed")) {
    const eye = rimeOf(body.physics);
    assert.equal(eye.facing, true, label);
    assert.ok(eye.sea[0] === -9 && eye.sea[1] > 0 && eye.sea[2] === 3, `${label}: ${eye.sea}`);
  }
});

test("the sea of an eye is water, and ice that lies all the year is left to the spans", () => {
  for (const { body, label } of examplesOf("eyed")) {
    const eye = rimeOf(body.physics);
    const water = skinOf(body, [0]).palette.slice(0, 2);
    assert.ok(
      water.every((shade) => shade > 0),
      `${label}: ${water}`,
    );
    if (!seasonal(eye)) {
      assert.deepEqual(eye.thaw, [-2, 2], label);
      const ice = body.physics.bands?.ice ?? 0;
      assert.ok(Math.abs(eye.share - ice) < 1e-4, `${label}: ${eye.share} against ${ice}`);
    }
  }
});
