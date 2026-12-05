import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { mediumOf } from "../src/cores.ts";
import {
  adiabaticOf,
  apartOf,
  beltsOf,
  boundaryOf,
  formingOf,
  fragmentOf,
  fragmentsOf,
  joinedOf,
  paceOf,
  seedsOf,
  throughOf,
} from "../src/forming.ts";
import { corotationOf, gasDiskOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  JUPITER_MASS,
  SUN_GLOW,
  SUN_MASS,
} from "../src/physics.ts";
import { coefficientsOf } from "../src/resonance.ts";
import type { Giants } from "./giants.ts";
import { spread } from "./spread.ts";

const AU = ASTRONOMICAL_UNIT;
const near = (value: number, expected: number, share: number) =>
  Math.abs(value / expected - 1) <= share;

const FULTON = {
  orbits: [2.15, 1.6, 1.54, 2.7, 2.71, 8.83, 6.54, 9.39, 8.39, 4.6, 4.73],
  metals: [0.87, 9.12, 2.92, 7.47, 18.2, 24.9],
  giants: 16.6,
  all: 33.5,
};
const ORBIT_BINS = { from: 0.03, width: 0.63 };
const METAL_BINS = { from: -0.5, width: 0.15 };
const SURVEYED = { reach: 2.5, pull: 20 };
let census: Promise<Giants[]> | undefined;
const censusOf = async () => {
  census ??= spread<Giants[]>(
    new URL("./giants.ts", import.meta.url),
    "giantsOf",
    Array.from({ length: 1000 }, (_, seed) => seed),
    4,
  ).then((parts) => parts.flat());
  return census;
};
const perHundredOf = (disks: Giants[], least: number, inner: number, outer: number) =>
  (100 *
    disks.reduce(
      (sum, { bodies }) =>
        sum +
        bodies.filter(
          ({ orbit, mass }) => mass >= least && mass < 6000 && orbit >= inner && orbit < outer,
        ).length,
      0,
    )) /
  disks.length;
const binOf = (bins: { from: number; width: number }, index: number) => [
  bins.from * Math.exp(bins.width * index),
  bins.from * Math.exp(bins.width * (index + 1)),
];
const heldWithin = (value: number, [least, most]: number[], name: string) =>
  assert.ok(value >= least && value <= most, `${name}: ${value.toFixed(2)} of theirs`);

test("seeds lie as NGPPS lays its embryos, even in log a from the inner edge, 10 Hill radii apart", () => {
  const inner = corotationOf(SUN_MASS);
  const seeds = seedsOf(SUN_MASS, inner, 7);
  assert.equal(seeds.length, 100);
  const hill = Math.cbrt((0.01 * EARTH_MASS) / (3 * SUN_MASS));
  for (let index = 1; index < seeds.length; index++) {
    const [low, high] = [seeds[index - 1], seeds[index]];
    assert.ok(high - low >= ((10 * hill * (low + high)) / 2) * (1 - 1e-12), `${index}`);
  }
  assert.ok(seeds[0] >= inner && seeds[seeds.length - 1] <= 40 * AU);
  const middle = Math.sqrt(inner * 40 * AU);
  const below = seeds.filter((orbit) => orbit < middle).length / seeds.length;
  assert.ok(below > 0.35 && below < 0.65, `${below}`);
  const small = seedsOf(0.1 * SUN_MASS, corotationOf(0.1 * SUN_MASS), 7);
  assert.ok(small[small.length - 1] <= 40 * AU * Math.cbrt(0.1));
});

test("outer cores take their share of the pebbles of inner ones, and one at isolation stops them (Lambrechts and others 2019)", () => {
  const reaching = throughOf([
    { share: 0.3, isolated: false },
    { share: 0.5, isolated: false },
    { share: 0, isolated: true },
    { share: 0.2, isolated: false },
  ]);
  const expected = [1, 0.7, 0.35, 0];
  for (const [index, value] of reaching.entries()) {
    assert.ok(Math.abs(value - expected[index]) < 1e-12, `${index} ${value}`);
  }
});

test("neighbours split their planetesimals where NGPPS splits feeding zones (Emsenhuber and others 2021a, their equation 78)", () => {
  const member = (mass: number, orbit: number) => ({ mass, orbit, drift: 0, frozen: false });
  assert.ok(near(boundaryOf(member(1, 1), member(1, 2)), 1.5, 1e-12));
  assert.ok(near(boundaryOf(member(4, 1), member(1, 2)), 5 / 3, 1e-12));
});

test("a pair is caught only when it closes on a commensurability as slowly as Batygin 2015 asks", () => {
  const step = { fast: 2, slow: 1 };
  const [k, s, h] = [2, 3.8, 0.05];
  const [inner, outer] = [3 * EARTH_MASS, 4.5 * EARTH_MASS];
  const far = 0.3 * AU;
  const close = far * (1 / 2) ** (2 / 3);
  const f = Math.abs(coefficientsOf(k)[0]);
  const bound =
    ((4 / s) * h * h * (k - 1) ** (11 / 9) * 3 ** (2 / 3) * (f * (inner + outer)) ** (4 / 3)) /
    (Math.abs(Math.cbrt((k - 1) ** 2 * k) * inner - (k - 1) * outer) * Math.cbrt(SUN_MASS));
  const surface = (bound * SUN_MASS) / (2 * Math.PI * far);
  const rateOf = (mass: number, orbit: number) =>
    (s * mass * surface * orbit * Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3)) /
    (SUN_MASS * SUN_MASS * h * h);
  const closing = Math.abs(rateOf(inner, close) - rateOf(outer, far));
  assert.ok(near(adiabaticOf(step, inner + outer, SUN_MASS, far, closing), 1, 1e-9));
  assert.ok(adiabaticOf(step, inner + outer, SUN_MASS, far, closing / 2) < 1);
});

test("a chain moves as one by the torques on its members outside the inner edge", () => {
  const lone = paceOf([{ mass: 2, orbit: 3, drift: -0.6, frozen: false }]);
  assert.ok(near(lone, -0.2, 1e-12));
  const members = [
    { mass: 1, orbit: 1, drift: 0.5, frozen: true },
    { mass: 3, orbit: 4, drift: -2, frozen: false },
  ];
  const pace = paceOf(members);
  const held = 1 * Math.sqrt(1) + 3 * Math.sqrt(4);
  const torque = (3 * Math.sqrt(4) * -2) / 4;
  assert.ok(near(pace * held, torque, 1e-12));
});

test("bodies closer than 2√3 mutual Hill radii merge, keeping their mass and momentum (Ida and others 2013)", () => {
  const inner = { mass: 3 * EARTH_MASS, orbit: AU, drift: 0, frozen: false };
  const outer = { mass: 1 * EARTH_MASS, orbit: 1.05 * AU, drift: 0, frozen: false };
  const hill = Math.cbrt((4 * EARTH_MASS) / (3 * SUN_MASS)) * 1.025 * AU;
  assert.ok(near(apartOf(inner, outer, SUN_MASS), (0.05 * AU) / hill, 1e-12));
  const orbit = joinedOf(inner, outer);
  const momentum = inner.mass * Math.sqrt(inner.orbit) + outer.mass * Math.sqrt(outer.orbit);
  assert.ok(near((inner.mass + outer.mass) * Math.sqrt(orbit), momentum, 1e-12));
});

test("the cores of one disk grow together on one planetesimal disk, each made of what it gathered", () => {
  const cloud = cloudOf(3);
  const disk = gasDiskOf({ mass: SUN_MASS, glow: () => SUN_GLOW }, cloud, 0.6);
  const made = formingOf(disk, SUN_MASS, cloud, { luck: 3, count: 16 });
  assert.equal(made.cut, false);
  assert.equal(made.bodies.length + made.merged + made.fallen, made.seeds);
  assert.ok(made.bodies.reduce((sum, body) => sum + body.seeds, 0) <= made.seeds);
  const laid = mediumOf(disk, SUN_MASS, cloud).solidsIn?.(0, 1e4 * AU) ?? 0;
  let taken = 0;
  for (const [index, body] of made.bodies.entries()) {
    const gathered = body.gathered.reduce((sum, mass) => sum + mass, 0);
    assert.ok(near(gathered, body.solids, 1e-9), `${index} ${gathered} ${body.solids}`);
    taken += body.solids - body.pebbles - body.seeds * 0.01 * EARTH_MASS;
    const next = made.bodies[index + 1];
    if (next !== undefined) {
      assert.ok(next.orbit > body.orbit);
      if (body.outer !== null) {
        const ratio = (next.orbit / body.orbit) ** 1.5;
        assert.ok(near(ratio, body.outer.fast / body.outer.slow, 1e-9), `${index} ${ratio}`);
      }
    }
  }
  assert.ok(taken <= laid * (1 + 1e-6), `${taken / EARTH_MASS} ${laid / EARTH_MASS}`);
  const left = made.belts.reduce((sum, belt) => sum + belt.mass, 0);
  assert.ok(left > 0 && taken + left <= laid * (1 + 1e-6), `${left / EARTH_MASS}`);
  for (const belt of made.belts) {
    const gathered = belt.gathered.reduce((sum, mass) => sum + mass, 0);
    assert.ok(near(gathered, belt.mass, 1e-9) && belt.outer > belt.inner);
  }
  assert.equal(made.fragments.length, 0);
});

test("a disk breaks into fragments only beyond the radius of Kratter and others 2010, at the mass of their equation 6", () => {
  const star = 1.5 * SUN_MASS;
  const heat = 40;
  const sound = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON));
  const ringAt = (orbit: number) => {
    const turn = Math.sqrt((GRAVITY * star) / orbit ** 3);
    return { orbit, surface: (sound * turn) / (Math.PI * GRAVITY * 0.99), heat };
  };
  const rings = Array.from({ length: 200 }, (_, index) => ringAt(20 * AU * 1.01 ** index));
  const first = rings.find((ring) => fragmentOf(ring, star) !== undefined);
  assert.ok(first !== undefined && near(first.orbit, 70 * AU, 0.1), `${(first?.orbit ?? 0) / AU}`);
  const fragment = fragmentOf(ringAt(75 * AU), star);
  const height = sound / Math.sqrt((GRAVITY * star) / (75 * AU) ** 3);
  const expected = (4 * Math.PI * (height / (75 * AU)) ** 3 * star) / 0.99;
  assert.ok(fragment !== undefined && near(fragment.mass, expected, 1e-9));
  assert.ok(near(fragment.mass / JUPITER_MASS, 13, 0.15), `${fragment.mass / JUPITER_MASS}`);
  assert.equal(fragmentsOf(rings, star).length, 1);
  const warm = { ...ringAt(100 * AU), surface: ringAt(100 * AU).surface / 1.2 };
  assert.equal(fragmentOf(warm, star), undefined);
});

test("what no core took stays as belts where at least half the planetesimals are left", () => {
  const bounds = [1, 2, 3, 4, 5, 6];
  const belts = beltsOf(bounds, [1, 1, 1, 1, 1], [1, 0.2, 0.9, 0.6, 0], (orbit) =>
    orbit < 3.5 ? 0 : 1,
  );
  assert.equal(belts.length, 2);
  assert.deepEqual(
    belts.map(({ inner, outer, mass }) => [inner, outer, mass]),
    [
      [1, 2, 1],
      [3, 5, 1.5],
    ],
  );
  assert.equal(belts[1].gathered[0] + belts[1].gathered[1], 1.5);
});

test("giants of 300 and of 30 to 6000 Earths are as many a hundred Suns at 5 billion years as Fulton and others 2021 count, within twice", async () => {
  const disks = await censusOf();
  const far = binOf(ORBIT_BINS, FULTON.orbits.length - 1)[1];
  heldWithin(
    perHundredOf(disks, 300, ORBIT_BINS.from, far) / FULTON.giants,
    [0.5, 2],
    "300 Earths",
  );
  heldWithin(perHundredOf(disks, 30, ORBIT_BINS.from, far) / FULTON.all, [0.5, 2], "30 Earths");
});

test("giants lie by orbit at 5 billion years as in the bins of Fulton and others 2021, within twice, but too few beyond 16 AU (#119)", async () => {
  const disks = await censusOf();
  const held = new Map([[10, 0.25]]);
  FULTON.orbits.forEach((theirs, index) => {
    const [inner, outer] = binOf(ORBIT_BINS, index);
    const ours = perHundredOf(disks, 30, inner, outer) / ORBIT_BINS.width;
    heldWithin(
      ours / theirs,
      [held.get(index) ?? 0.5, 2],
      `${inner.toFixed(2)} to ${outer.toFixed(2)} AU`,
    );
  });
});

test("giants of 100 Earths at 1 to 5 AU follow iron at 5 billion years as in Fulton and others 2021, Fig. 8, within twice, but none under −0.2 and too many from −0.2 to 0.1 (#120)", async () => {
  const disks = await censusOf();
  const held = new Map([
    [0, [0, 2]],
    [1, [0, 2]],
    [2, [0.5, 3]],
    [3, [0.5, 3]],
  ]);
  FULTON.metals.forEach((theirs, index) => {
    const least = METAL_BINS.from + METAL_BINS.width * index;
    const within = disks.filter(({ iron }) => iron >= least && iron < least + METAL_BINS.width);
    const ours = perHundredOf(within, 100, 1, 5);
    heldWithin(ours / theirs, held.get(index) ?? [0.5, 2], `[Fe/H] from ${least.toFixed(2)}`);
  });
});

test("stars with a giant inside 2.5 AU at 5 billion years, counted as Johnson and others 2010, rise with iron a little more steeply than the span of them and Fischer and Valenti 2005 (#120)", async () => {
  const disks = await censusOf();
  const pullOf = (orbit: number, mass: number) =>
    ((mass * EARTH_MASS) / SUN_MASS) * Math.sqrt((GRAVITY * SUN_MASS) / (orbit * AU));
  const hosts = disks.map(({ bodies }) =>
    bodies.some(({ orbit, mass }) => orbit < SURVEYED.reach && pullOf(orbit, mass) > SURVEYED.pull),
  );
  const likelihoodOf = (slope: number, level: number) =>
    disks.reduce((sum, { iron }, index) => {
      const chance = Math.min(1 - 1e-6, Math.exp(level) * 10 ** (slope * iron));
      return sum + Math.log(hosts[index] ? chance : 1 - chance);
    }, 0);
  const golden = (Math.sqrt(5) - 1) / 2;
  let best = { likelihood: Number.NEGATIVE_INFINITY, slope: 0 };
  for (let step = 0; step <= 500; step += 2) {
    const slope = step / 100;
    let [low, high] = [Math.log(1e-4), 0];
    for (let round = 0; round < 40; round++) {
      const [left, right] = [high - golden * (high - low), low + golden * (high - low)];
      if (likelihoodOf(slope, left) < likelihoodOf(slope, right)) {
        low = left;
      } else {
        high = right;
      }
    }
    const likelihood = likelihoodOf(slope, (low + high) / 2);
    if (likelihood > best.likelihood) {
      best = { likelihood, slope };
    }
  }
  assert.ok(best.slope >= 1 && best.slope <= 2.25, `${best.slope}`);
});
