import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Body,
  bowlOf,
  createRandom,
  EARTH_CONTINENTS,
  EARTH_MASS,
  EARTH_RADIUS,
  elevationAt,
  GROUND_GRAIN,
  gravityOf,
  groundAt,
  HEIGHT_SHARES,
  type Heights,
  heightsOf,
  type Laid,
  laidOf,
  normalize,
  PIT_SHAPE,
  pitsAt,
  pitsOf,
  platedOf,
  seaCover,
  spreadOf,
  type Top,
  warmthOf,
  wrapped,
} from "../src/index.ts";
import { floodedOf } from "../src/physics.ts";
import { laidRun, SOLAR_NOW } from "../src/runs.ts";
import { type Named, RUNS } from "../src/solar.ts";
import { scatter } from "../src/sphere.ts";
import { surveyed } from "./systems.ts";
import { BARE_AND_STRUCK, DROWNED, laidAs, planetOf } from "./worlds.ts";

const seeds = [1, 2, 4, 6, 7, 10, 11, 12, 16, 21, 24, 26, 36, 73, 81, 102, 138, 305, 344, 2161];

let bodiesMade: Body[] | null = null;

const bodiesRead = () => {
  bodiesMade ??= seeds.flatMap((seed) => surveyed(seed, { star: null }).bodies);
  return bodiesMade;
};

const DROWNED_POINTS = 20000;

const pockedRead = () => bodiesRead().filter((body) => body.relief.craters > 0.5);

const thinlyStruck = (body: Body, label: string): void => {
  const { craters } = body.physics.impacts ?? { craters: 0 };
  assert.ok(body.relief.craters <= 1e3 * craters + 5e-4, `${label} has ${body.relief.craters}`);
  if (body.relief.craters <= 0.4) {
    assert.ok(craters < 1.2e-3, `${label} has ${body.relief.craters}, struck ${craters}`);
  }
};

test("a bare body keeps the craters struck in it and air, a sea and gas leave none", async (t) => {
  assert.ok(pockedRead().length >= 10);
  for (const body of bodiesRead()) {
    const { physics, relief } = body;
    assert.ok(relief.craters >= 0 && relief.craters <= 1);
    if (wrapped(physics)) {
      assert.equal(relief.craters, 0);
      assert.equal(relief.height, 0);
      continue;
    }
    assert.ok(relief.height > 0 && relief.height <= 0.05 * physics.radius + 1);
    if (seaCover(physics) > 0 || physics.air > 1e5) {
      assert.equal(relief.craters, 0);
    }
    if (physics.air === 0 && physics.heat < 600 && physics.mass < 1e23 && physics.ice === 0) {
      thinlyStruck(body, body.name);
    }
  }
  for (const world of BARE_AND_STRUCK) {
    await t.test(world.label, () => {
      const { bodies } = laidAs(world);
      const body = bodies.find(({ parent, physics }) => parent === 0 && physics.mass < 1e23);
      assert.ok(body !== undefined);
      const { air, heat, ice, impacts, age } = body.physics;
      assert.ok(air === 0 && ice === 0 && heat < 600, "a bare body");
      assert.ok(impacts !== undefined);
      const { craters, since } = impacts;
      assert.deepEqual([age > since, craters > 0], [world.stands, world.struck]);
      assert.ok(body.relief.craters <= 0.4, `${body.relief.craters}`);
      thinlyStruck(body, world.label);
    });
  }
});

test("craters are fixed by the seed and the place and are absent where none are kept", () => {
  const body = pockedRead()[0];
  const { cover, bowl } = pitsOf(body);
  const grain = GROUND_GRAIN / body.physics.radius;
  const points = scatter(600, createRandom(9));
  const depths = points.map((at) => pitsAt(body.seed, cover, bowl, at, grain));
  assert.deepEqual(
    points.map((at) => pitsAt(body.seed, cover, bowl, { ...at }, grain)),
    depths,
  );
  assert.ok(points.every((at) => pitsAt(body.seed, 0, bowl, at, grain) === 0));
  const other = points.map((at) => pitsAt(body.seed + 1, cover, bowl, at, grain));
  assert.ok(other.filter((depth, index) => depth !== depths[index]).length > 500);
  assert.ok(depths.filter((depth) => depth < 0).length > 100);
  assert.ok(depths.filter((depth) => depth > 0).length > 100);
});

test("the ground has no step where the lattice of craters changes cell", () => {
  const random = createRandom(21);
  for (const body of pockedRead().slice(0, 4)) {
    const radius = body.physics.radius;
    const points = scatter(400, random);
    for (const at of points) {
      const nudge = 0.02 / radius;
      const beside = normalize({
        x: at.x + nudge * (random.next() - 0.5),
        y: at.y + nudge * (random.next() - 0.5),
        z: at.z + nudge * (random.next() - 0.5),
      });
      const change = Math.abs(groundAt(body, beside) - groundAt(body, at));
      assert.ok(change < 0.2, `${body.name} steps by ${change} m`);
    }
  }
});

test("a coarser grain drops small craters and keeps large ones", () => {
  const body = pockedRead()[1];
  const { cover, bowl } = pitsOf(body);
  const points = scatter(500, createRandom(33));
  const fine = 1e-6;
  const coarse = 1e-3;
  const least = PIT_SHAPE.blurTo * coarse;
  let moved = 0;
  for (const at of points) {
    const change = Math.abs(
      pitsAt(body.seed, cover, bowl, at, fine) - pitsAt(body.seed, cover, bowl, at, coarse),
    );
    assert.ok(change < 4 * least);
    moved += change > 0 ? 1 : 0;
  }
  assert.ok(moved > 100);
});

test("ground without craters follows the relief within its fine detail", () => {
  const smooth = bodiesRead().find(
    ({ physics, relief }) => !wrapped(physics) && relief.craters === 0,
  );
  assert.ok(smooth !== undefined);
  const { height, sea } = smooth.relief;
  for (const at of scatter(300, createRandom(4))) {
    const coarse: number = height * (elevationAt(smooth.seed, smooth.relief, at) - (sea ?? 0));
    assert.ok(Math.abs(groundAt(smooth, at) - coarse) < 0.08 * height);
    assert.equal(groundAt(smooth, at, 0.1), coarse);
  }
});

test("a small body digs bowls and a heavy one flat floors", () => {
  const pocked = pockedRead();
  const small = pocked.find((body) => body.physics.radius < 5e4);
  const large = pocked.find((body) => body.physics.radius > 1e6);
  assert.ok(small !== undefined && large !== undefined);
  assert.ok(bowlOf(small.physics) > PIT_SHAPE.most);
  assert.ok(bowlOf(large.physics) < 0.02);
});

test("a sea the core lays over the whole body leaves no land at any point", async (t) => {
  for (const world of DROWNED) {
    const { label } = world;
    await t.test(label, () => {
      const body = planetOf(laidAs(world));
      assert.ok(floodedOf(body.physics) >= 1, `${label} has dry ground`);
      const points = scatter(DROWNED_POINTS, createRandom(body.seed));
      const highest = Math.max(...points.map((at) => groundAt(body, at)));
      assert.ok(highest < 0, `${label} rises ${highest} m over its sea`);
    });
  }
});

const MEASURED: Record<string, [top: Top, deviation: number | null, middle: number | null]> = {
  Earth: ["plates", 2.52, 8.08],
  Venus: ["lid", 0.91, 3.85],
  Mercury: ["lid", 1.0, 3.9],
  Moon: ["lid", 2.33, 9.1],
  Mars: ["lid", 2.85, 10.1],
  Europa: ["shell", 0.32, null],
  Titan: ["shell", 0.26, 0.99],
  Triton: ["shell", 0.34, 1.32],
  Pluto: ["shell", 1.29, 5.18],
  Charon: ["ice", 2.53, 9.75],
};
const WITHIN: Record<Top, number> = { plates: 1.05, lid: 2, ice: 3.5, shell: 3.5, sea: 1 };
const IO_MOUNTAINS = 6300;
const ENCELADUS = 0.53;

let solarMade: Record<string, Heights> | null = null;

const solarRead = () => {
  if (solarMade === null) {
    const { bodies } = laidRun(RUNS.R0, SOLAR_NOW, 1);
    solarMade = Object.fromEntries(
      (Object.keys(bodies) as Named[]).flatMap((name) => {
        const { around } = RUNS.R0.bodies[name].path;
        const physics = bodies[name];
        assert.ok(physics !== undefined, name);
        const host = around === "Sun" ? null : (bodies[around] ?? null);
        const laid = laidOf(physics, warmthOf(physics, host));
        return laid === null ? [] : [[name, heightsOf(laid)]];
      }),
    );
  }
  return solarMade;
};

const laidAt = (given: Partial<Laid>): Laid => ({
  mass: EARTH_MASS,
  radius: EARTH_RADIUS,
  water: 0,
  flooded: 0,
  blended: false,
  plates: false,
  continents: EARTH_CONTINENTS,
  piped: 0,
  roof: null,
  ...given,
});

const meanOf = (heights: number[]) =>
  heights.slice(1).reduce((sum, high, at) => {
    const width = HEIGHT_SHARES[at + 1] - HEIGHT_SHARES[at];
    return sum + (width * (high + heights[at])) / 2;
  }, 0);

test("the heights of every kind fall with the share of area above and lie about the mean", () => {
  const icy = { water: 1e22, radius: 1.5e6, mass: 1.2e23 };
  for (const laid of [
    laidAt({ plates: true, flooded: 0.7, water: 1.4e21 }),
    laidAt({}),
    laidAt({ piped: 0.9 }),
    laidAt(icy),
    laidAt({ ...icy, roof: 2e4 }),
    laidAt({ water: 1e23, flooded: 1 }),
  ]) {
    const { heights } = heightsOf(laid);
    assert.equal(heights.length, HEIGHT_SHARES.length);
    for (let at = 1; at < heights.length; at++) {
      assert.ok(heights[at] <= heights[at - 1]);
    }
    assert.ok(Math.abs(meanOf(heights)) < 1e-6 * Math.max(1, heights[0]));
  }
});

test("the kind of top goes by the water over the rock, the plates, the sea and the ice", () => {
  assert.equal(heightsOf(laidAt({ plates: true, flooded: 0.7, water: 1.4e21 })).top, "plates");
  assert.equal(heightsOf(laidAt({ water: 1.5e21, flooded: 0.9 })).top, "sea");
  assert.equal(heightsOf(laidAt({ water: 1e19 })).top, "lid");
  assert.equal(heightsOf(laidAt({ water: 1e22 })).top, "ice");
  assert.equal(heightsOf(laidAt({ water: 1e22, roof: 3e4 })).top, "shell");
  assert.equal(heightsOf(laidAt({ water: 1e18, blended: true })).top, "ice");
  assert.ok(heightsOf(laidAt({ water: 1e23, flooded: 1 })).heights.every((height) => height === 0));
});

test("relief held by strength stands as one over the pull, and melt and a thin shell lower it", () => {
  const near = spreadOf(heightsOf(laidAt({})).heights).deviation;
  const far = spreadOf(heightsOf(laidAt({ radius: EARTH_RADIUS * Math.SQRT2 })).heights).deviation;
  assert.ok(Math.abs(far / near - 2) < 1e-9);
  const piped = spreadOf(heightsOf(laidAt({ piped: 0.75 })).heights).deviation;
  assert.ok(Math.abs(piped / near - 0.25) < 1e-9);
  const shell = heightsOf(laidAt({ water: 1e22, roof: 1e4 })).heights;
  assert.ok(shell[0] <= 0.07 * 1e4 + 1e-9 && shell[0] > 0);
});

test("the plated curve keeps the drop from the summit to the foot of the continents whatever their share", () => {
  const pull = gravityOf(EARTH_MASS, EARTH_RADIUS);
  const dropOf = (share: number) => {
    const heights = platedOf(pull, share);
    return heights[0] - heights[HEIGHT_SHARES.indexOf(share)];
  };
  const earth = dropOf(EARTH_CONTINENTS);
  for (const share of [0.3, 0.6]) {
    assert.ok(Math.abs(dropOf(share) - earth) < 1, `${share}`);
  }
  assert.ok(Math.abs(spreadOf(platedOf(pull, EARTH_CONTINENTS)).deviation - 2520) < 10);
});

test("the bodies of the Solar run take their measured kind of top and spread of heights, within the factor of their kind", () => {
  for (const [name, [top, deviation, middle]] of Object.entries(MEASURED)) {
    const made = solarRead()[name];
    assert.equal(made.top, top, name);
    const spread = spreadOf(made.heights);
    for (const [model, measured] of [
      [spread.deviation, deviation],
      [spread.middle, middle],
    ] as const) {
      if (measured !== null) {
        const factor = Math.max(model / (measured * 1e3), (measured * 1e3) / model);
        assert.ok(factor <= WITHIN[top], `${name}: ${Math.round(model)} m against ${measured} km`);
      }
    }
  }
});

test("Io, whose melt carries most of its heat, keeps its plains below the height of its mountains", () => {
  const { top, heights } = solarRead().Io;
  assert.equal(top, "lid");
  assert.ok(heights[HEIGHT_SHARES.indexOf(0.025)] < IO_MOUNTAINS);
});

test("Ganymede and Callisto lie on seas under ice", () => {
  assert.equal(solarRead().Ganymede.top, "shell");
  assert.equal(solarRead().Callisto.top, "shell");
});

test("Enceladus lies on a sea under ice, as smooth as measured within the factor of its kind", {
  todo: "issue #479, relief.md",
}, () => {
  const { top, heights } = solarRead().Enceladus;
  assert.equal(top, "shell");
  assert.ok(spreadOf(heights).deviation <= WITHIN.shell * ENCELADUS * 1e3);
});
