import assert from "node:assert/strict";
import { test } from "node:test";
import { type Disk, type Fall, SUN_GLOW, SUN_RADIUS, surveySystem, YEAR } from "@barycenter/nature";
import { MathUtils, Vector3 } from "three";
import { bridgeDepth } from "../src/bridges.ts";
import {
  fallPath,
  fieldAxis,
  footingOf,
  glareOfLines,
  landsAt,
  leanedTo,
  liftedOf,
  lineDepths,
  linesOf,
  middleAt,
  poleOf,
  reachOf,
  shellAt,
  streamLight,
  wallAt,
} from "../src/falls.ts";

const SPOTS = 0.02;

test("a stream leaves the edge of the disk and lands on the star along a line of its field", () => {
  for (const [hole, lean] of [
    [1.5, 0.2],
    [2, 0],
    [4, 0.6],
    [1.2, 1.2],
    [7, 0.3],
  ]) {
    const footing = footingOf(hole, lean, 0.8, SPOTS);
    const path = fallPath(footing);
    const [first, last] = [path[0], path[path.length - 1]];
    const level = new Vector3(-Math.sin(lean), Math.cos(lean), 0);
    assert.ok(Math.abs(first.dot(level)) < 1e-6 * hole, "from the plane of the disk");
    assert.ok(Math.abs(first.length() / hole - 1) < 1e-6, `from ${first.length()} of ${hole}`);
    assert.ok(Math.abs(last.length() - 1) < 1e-6, `lands at ${last.length()}`);
    assert.ok(Math.abs(Math.acos(last.y) - middleAt(footing, footing.ahead)) < 1e-6);
    path.forEach((point, at) => {
      const far = point.length();
      const down = Math.acos(point.y / far);
      const bent = Math.sin(down) ** 2 * shellAt(footing.field, far);
      assert.ok(at === 0 || far < path[at - 1].length(), "ever nearer the star");
      assert.ok(Math.abs(Math.asin(Math.sqrt(bent)) - Math.acos(last.y)) < 1e-6, "on one line");
      assert.ok(far < reachOf(hole), "within the reach that is drawn");
    });
  }
});

test("gas lands 17 degrees from the pole however far the field holds the disk", () => {
  for (const hole of [1.5, 2.5, 5, 9]) {
    const { bent } = footingOf(hole, 0, 0.8, SPOTS);
    assert.ok(Math.abs(MathUtils.radToDeg(Math.asin(Math.sqrt(bent))) - 17) < 1e-9);
  }
  const { bent } = footingOf(20, 0, 0.8, SPOTS);
  assert.ok(Math.abs(bent - 1 / 20) < 1e-12, "a line of a dipole where the disk is far");
});

test("the feet of the streams cover the share of the star the core tells", () => {
  for (const [spots, lean] of [
    [0.001, 0.1],
    [0.02, 0.35],
    [0.1, 0.9],
  ]) {
    const footing = footingOf(2.5, lean, 0.8, spots);
    const { core, dense, broad, thin } = footing;
    const sized = (size: number) => ({
      ...footing,
      wide: size * footing.wide,
      long: size * footing.long,
    });
    const [middle, around] = [sized(core), sized(broad)];
    const [downs, turns] = [400, 200];
    let covered = 0;
    let shining = 0;
    for (let step = 0; step < turns; step++) {
      for (let ring = 0; ring < downs; ring++) {
        const down = ((ring + 0.5) / downs) * (Math.PI / 2);
        const turn = (2 * Math.PI * (step + 0.5)) / turns;
        const cell = (Math.sin(down) * (Math.PI / 2)) / downs / turns;
        covered += footing.peak * landsAt(footing, down, turn) * cell;
        shining +=
          (dense * landsAt(middle, down, turn) + thin * landsAt(around, down, turn)) * cell;
      }
    }
    assert.ok(Math.abs(covered / spots - 1) < 0.03, `${covered} of ${spots}`);
    assert.ok(Math.abs(shining / spots - 1) < 0.03, `${shining} of ${spots} with its halo`);
    assert.ok(Math.abs(dense + thin - 1) < 0.01, "the middle is as hot as the core tells");
  }
});

test("a foot is a ring at a small lean and a bow at a greater one", () => {
  const [upright, leaning] = [0.035, 0.52].map((lean) => footingOf(2.5, lean, 0.8, SPOTS));
  assert.ok(upright.long / upright.wide > 3 * (leaning.long / leaning.wide));
  const between = leanedTo([upright, leaning], 0.28);
  assert.ok(between.long < upright.long && between.long > leaning.long);
});

test("the pole that gas falls to is the one that leans to its side of the disk", () => {
  const up = new Vector3(0.2, 1, -0.3).normalize();
  for (const lean of [0, 0.4, 1.4, 1.8, Math.PI]) {
    const axis = fieldAxis(lean, 1);
    const { pole, lean: leant } = poleOf(axis, up);
    const seen = up.clone().applyMatrix3(pole);
    assert.ok(seen.y >= 0 && Math.abs(Math.acos(seen.y) - leant) < 1e-6);
    assert.ok(Math.abs(seen.z) < 1e-6 && seen.x <= 1e-6, "with the disk low on the near side");
    assert.ok(Math.abs(pole.determinant() + 1) < 1e-9, "with angles that grow as the disk turns");
  }
});

const fall: Fall = {
  rate: 1e19,
  edge: 0,
  light: SUN_GLOW,
  speed: 3e5,
  spots: SPOTS,
  heat: 8000,
};

test("a fall of one Sun of light gives hydrogen the light measured for it", () => {
  const [red, blue] = linesOf(SUN_GLOW).map(([, light]) => light / SUN_GLOW);
  assert.ok(Math.abs(Math.log10(red) + 1.54) < 0.01, `${red} Suns of red`);
  assert.ok(Math.abs(Math.log10(blue) + 2.27) < 0.01, `${blue} Suns of blue`);
  const [near, far] = [2, 5].map((hole) =>
    streamLight(fall, footingOf(hole, 0.2, 0.8, SPOTS), 2 * SUN_RADIUS),
  );
  assert.ok(near[0][0] > far[0][0] && far[0][0] > 0, "a longer stream is dimmer");
});

test("the red line is deepest, and a deep line shines little more for more gas", () => {
  const depths = lineDepths(fall, 2 * SUN_RADIUS);
  depths.forEach((depth, at) => {
    assert.ok(at === 0 || depth < depths[at - 1]);
  });
  const footing = footingOf(3, 0.2, 0.8, SPOTS);
  const [thin, twice, deep, deeper] = glareOfLines(footing, [1e-5, 2e-5, 1e5, 2e5]);
  assert.ok(Math.abs(twice / thin - 2) < 0.05, `${twice / thin} of a thin one`);
  assert.ok(deeper / deep < 1.15, `${deeper / deep} of a deep one`);
});

test("gas across a cavity is as deep as its rate and the dust of its disk make it", () => {
  const disk = { inner: 1.8e11, outer: 1.2e12, gas: 3.6e27, depth: 300 };
  const deep = (rate: number) =>
    bridgeDepth(rate, 1.1e30, disk as Parameters<typeof bridgeDepth>[2]);
  assert.ok(Math.abs(deep(2e17) / deep(1e17) - 2) < 1e-9);
  assert.ok(deep(8.2e13) > 1 && deep(8.2e13) < 3, `${deep(8.2e13)} deep`);
  assert.equal(bridgeDepth(1e17, 1.1e30, { ...disk, gas: 0 } as never), 0);
});

const dusty: Disk = {
  inner: 9 * 1.85 * SUN_RADIUS,
  outer: 10 * 1.85 * SUN_RADIUS,
  mass: 1e22,
  depth: 0,
  ice: 0,
  gas: 1e24,
  grain: 1e-5,
  height: 0.01,
  flare: 0.25,
  fade: 0,
  since: 0,
  lasts: 0,
  wreck: null,
};
const laden = (dusty.mass * 3) / (4 * 3000 * dusty.grain);
const wide = Math.PI * (dusty.outer ** 2 - dusty.inner ** 2);

test("gas carries dust as high over the disk of AA Tau as its light tells", () => {
  const star = { radius: 1.85 * SUN_RADIUS, glow: 0.8 * SUN_GLOW };
  const disks = [{ ...dusty, depth: laden / wide }];
  const lifted = liftedOf({ ...star, disks }, { ...fall, rate: 3e17 }, 8.8);
  assert.ok(lifted !== null && lifted.wall > 6 && lifted.wall < 8.8, `${lifted?.wall}`);
  const path = fallPath(footingOf(8.8, MathUtils.degToRad(15), 0.9, SPOTS));
  const high = Math.max(
    ...path.filter((point) => point.length() > lifted.wall).map(({ y }) => y / 8.8),
  );
  assert.ok(high > 0.3 && high < 0.6, `${high} of the distance`);
  const flow = 3e17 / (SPOTS * 4 * Math.PI * star.radius * fall.speed);
  const stops = (0.01 * 3) / (4 * 3000 * 1e-5);
  assert.ok(Math.abs(lifted.stops / (flow * stops) - 1) < 1e-9);
});

test("no dust is carried where it turned to gas before the edge, or where no gas is left", () => {
  const star = { radius: 1.85 * SUN_RADIUS, glow: 0.8 * SUN_GLOW };
  const disk = { ...dusty, depth: laden / wide };
  assert.equal(liftedOf({ ...star, disks: [disk] }, fall, 3), null);
  assert.equal(liftedOf({ ...star, disks: [{ ...disk, gas: 0 }] }, fall, 8.8), null);
  assert.equal(liftedOf({ ...star, disks: [] }, fall, 8.8), null);
});

test("dust turns to gas where the core begins the disk of a star with a weak field", () => {
  const plan = { star: null, age: 6e5 * YEAR, layout: "process" as const };
  const [{ physics }] = surveySystem(10, plan).bodies;
  const [{ inner }] = physics.disks;
  assert.ok(Math.abs(inner / wallAt(physics.glow) - 1) < 0.05, `${inner / wallAt(physics.glow)}`);
});
