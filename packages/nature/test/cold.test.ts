import assert from "node:assert/strict";
import { test } from "node:test";
import { hillStable, innerEdgeOf, type Orbiting } from "../src/architecture.ts";
import { type Cold, coldOf, coldRateOf, pivotOf } from "../src/cold.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, EARTH_RADIUS, SUN_GLOW, SUN_MASS } from "../src/physics.ts";
import { lightAt, lightWithin, rockyMassOf } from "../src/temperate.ts";

const WORLDS = 3000;
const SIGMAS = 4;
const TABLE_5 = { planets: 0.61, bend: 1.7e-4, above: -0.93, below: 0.6, apart: 0.49 };
const PLANETS_68 = [0.61 - 0.16, 0.61 + 0.21];
const ABOVE_68 = [-0.93 - 0.13, -0.93 + 0.13];
const BELOW_68 = [0.6 - 0.4, 0.6 + 0.5];
const APART_68 = [0.49 - 0.49, 0.49 + 0.47];
const SNOW_AU = 2.7;
const PIVOT_LINES = 3;
const LEAST = 1e-6;
const MOST_APART = 5;
const GIANT_LEAST = 30 * EARTH_MASS;
const DWARF = { mass: 0.1 * SUN_MASS, heat: 2900, glow: 1e-3 * SUN_GLOW };
const SUN_LIKE = { mass: SUN_MASS, heat: 5778, glow: SUN_GLOW };
const RATIO_BINS = [1e-6, 1e-5, 5e-5, 1.7e-4, 4e-4, GIANT_LEAST / DWARF.mass];
const APART_BINS = [innerEdgeOf(DWARF.mass) / pivotOf(DWARF.mass), 1, 2, 3.5, 5];
const GRID = 2000;

const densityOf = (ratio: number, apart: number, fit = TABLE_5) =>
  fit.planets *
  (ratio / fit.bend) ** (ratio > fit.bend ? fit.above : fit.below) *
  apart ** fit.apart;

function windowOf(star: typeof SUN_LIKE) {
  const masses = [0.5, 2.5].map((radius) => rockyMassOf(radius * EARTH_RADIUS));
  return (ratio: number, apart: number) => {
    const mass = ratio * star.mass;
    const orbit = (apart * PIVOT_LINES * SNOW_AU * ASTRONOMICAL_UNIT * star.mass) / SUN_MASS;
    return (
      star.heat >= 3900 &&
      star.heat <= 6300 &&
      mass >= masses[0] &&
      mass <= masses[1] &&
      lightWithin(lightAt(star.glow, orbit))
    );
  };
}

function summedOf(star: typeof SUN_LIKE, fit = TABLE_5, apartFrom?: number): number {
  const pivot = (PIVOT_LINES * SNOW_AU * ASTRONOMICAL_UNIT * star.mass) / SUN_MASS;
  const ratios = [LEAST, GIANT_LEAST / star.mass].map(Math.log10);
  const aparts = [apartFrom ?? innerEdgeOf(star.mass) / pivot, MOST_APART].map(Math.log10);
  const [stepRatio, stepApart] = [ratios, aparts].map(([low, high]) => (high - low) / GRID);
  const inWindow = windowOf(star);
  let sum = 0;
  for (let one = 0; one < GRID; one++) {
    const ratio = 10 ** (ratios[0] + (one + 0.5) * stepRatio);
    for (let two = 0; two < GRID; two++) {
      const apart = 10 ** (aparts[0] + (two + 0.5) * stepApart);
      sum += inWindow(ratio, apart) ? 0 : densityOf(ratio, apart, fit);
    }
  }
  return sum * stepRatio * stepApart;
}

function drawsOf(star: typeof SUN_LIKE, worlds = WORLDS) {
  return Array.from({ length: worlds }, (_, world) => coldOf(star, [], world, 0));
}

function sharesOf(edges: number[], density: (value: number) => number): number[] {
  const parts = edges.slice(1).map((edge, at) => {
    const [low, high] = [Math.log10(edges[at]), Math.log10(edge)];
    let sum = 0;
    for (let step = 0; step < GRID; step++) {
      sum += density(10 ** (low + ((step + 0.5) * (high - low)) / GRID));
    }
    return (sum * (high - low)) / GRID;
  });
  const whole = parts.reduce((sum, part) => sum + part, 0);
  return parts.map((part) => part / whole);
}

function countsIn(edges: number[], values: number[]): number[] {
  const counts = edges.slice(1).map(() => 0);
  for (const value of values) {
    const at = edges.findIndex((edge) => edge > value) - 1;
    counts[Math.min(edges.length - 2, Math.max(0, at))]++;
  }
  return counts;
}

const ratiosOf = (planets: Cold[]) => planets.map(({ ratio }) => ratio);
const apartsOf = (planets: Cold[]) => planets.map(({ apart }) => apart);

test("the mean is the function of Suzuki and others summed over the span, the window cut out", () => {
  for (const suns of [0.1, 0.3, 2]) {
    const star = { ...DWARF, mass: suns * SUN_MASS };
    const rate = coldRateOf(star);
    assert.ok(Math.abs(rate / summedOf(star) - 1) < 2e-3, `${suns} Suns: ${rate}`);
  }
  const rate = coldRateOf(SUN_LIKE);
  assert.ok(Math.abs(rate / summedOf(SUN_LIKE) - 1) < 2e-3, `${rate}`);
  assert.ok(rate < coldRateOf({ ...SUN_LIKE, heat: 6400 }));
  const paired = coldRateOf({ ...SUN_LIKE, companion: 10 * ASTRONOMICAL_UNIT });
  assert.ok(Math.abs(paired / rate - 0.15) < 1e-9);
  assert.equal(coldRateOf({ ...DWARF, mass: 100 * SUN_MASS }), 0);
  assert.ok(Math.abs(pivotOf(SUN_MASS) / ASTRONOMICAL_UNIT - 8.1) < 1e-12);
});

test("the planets drawn and those given up keep the Poisson mean, within what their A allows", () => {
  for (const star of [DWARF, { ...DWARF, mass: 0.5 * SUN_MASS, heat: 3800 }, SUN_LIKE]) {
    const rate = coldRateOf(star);
    const draws = drawsOf(star);
    const drawn = draws.reduce((sum, { planets }) => sum + planets.length, 0);
    const lowered = draws.reduce((sum, draw) => sum + draw.lowered, 0);
    const spread = Math.sqrt(rate / WORLDS);
    assert.ok(
      Math.abs((drawn + lowered) / WORLDS - rate) < SIGMAS * spread,
      `${star.mass / SUN_MASS} Suns: ${(drawn + lowered) / WORLDS} against ${rate}`,
    );
    assert.ok(lowered < 0.01 * drawn, `${lowered} of ${drawn} given up`);
    const [least, most] = PLANETS_68.map((planets) => summedOf(star, { ...TABLE_5, planets }));
    assert.ok(drawn / WORLDS > least && drawn / WORLDS < most, `${drawn / WORLDS}`);
  }
});

test("a lone planet takes its mass ratio and separation by their function, below and above the break", () => {
  const planets = drawsOf(DWARF, 4 * WORLDS)
    .filter(({ planets: each, lowered }) => each.length === 1 && lowered === 0)
    .flatMap(({ planets: each }) => each);
  assert.ok(planets.length > 1500, `${planets.length}`);
  const ratioDensity = (ratio: number) => densityOf(ratio, 1);
  const apartDensity = (apart: number) => densityOf(TABLE_5.bend, apart);
  for (const [edges, values, density] of [
    [RATIO_BINS, ratiosOf(planets), ratioDensity],
    [APART_BINS, apartsOf(planets), apartDensity],
  ] as const) {
    const shares = sharesOf(edges, density);
    const counts = countsIn(edges, values);
    for (const [at, share] of shares.entries()) {
      const spread = Math.sqrt((share * (1 - share)) / planets.length);
      assert.ok(
        Math.abs(counts[at] / planets.length - share) < SIGMAS * spread,
        `${edges[at]}: ${counts[at] / planets.length} against ${share}`,
      );
    }
  }
});

test("all planets drawn keep their shares within what the 68 percent spans of the powers allow", () => {
  const planets = drawsOf(DWARF).flatMap(({ planets: each }) => each);
  const cornersOf = (
    edges: number[],
    fits: (typeof TABLE_5)[],
    density: (value: number, fit: typeof TABLE_5) => number,
  ) => fits.map((fit) => sharesOf(edges, (value) => density(value, fit)));
  const ratioFits = ABOVE_68.flatMap((above) =>
    BELOW_68.map((below) => ({ ...TABLE_5, above, below })),
  );
  const apartFits = APART_68.map((apart) => ({ ...TABLE_5, apart }));
  for (const [edges, values, corners] of [
    [
      RATIO_BINS,
      ratiosOf(planets),
      cornersOf(RATIO_BINS, ratioFits, (ratio: number, fit: typeof TABLE_5) =>
        densityOf(ratio, 1, fit),
      ),
    ],
    [
      APART_BINS,
      apartsOf(planets),
      cornersOf(APART_BINS, apartFits, (apart: number, fit: typeof TABLE_5) =>
        densityOf(TABLE_5.bend, apart, fit),
      ),
    ],
  ] as const) {
    const counts = countsIn(edges, values);
    for (const [at, count] of counts.entries()) {
      const shares = corners.map((shares) => shares[at]);
      const share = count / planets.length;
      assert.ok(
        share >= Math.min(...shares) && share <= Math.max(...shares),
        `${edges[at]}: ${share} outside ${Math.min(...shares)} to ${Math.max(...shares)}`,
      );
    }
  }
});

test("a cold planet lies beyond 300 days, within a separation of 5, under 30 Earths and outside the window", () => {
  for (const star of [
    DWARF,
    SUN_LIKE,
    { ...SUN_LIKE, mass: 0.8 * SUN_MASS, heat: 5000, glow: 0.4 * SUN_GLOW },
  ]) {
    const inWindow = windowOf(star);
    let drawn = 0;
    for (const { planets } of drawsOf(star, WORLDS / 3)) {
      for (const { mass, orbit, ratio, apart } of planets) {
        drawn++;
        assert.ok(orbit > innerEdgeOf(star.mass) && apart <= MOST_APART);
        assert.ok(mass < GIANT_LEAST && ratio >= LEAST);
        assert.ok(Math.abs(mass / (ratio * star.mass) - 1) < 1e-12);
        assert.ok(Math.abs(orbit / (apart * pivotOf(star.mass)) - 1) < 1e-12);
        assert.ok(
          !inWindow(ratio, apart),
          `${mass / EARTH_MASS} Earths at ${orbit / ASTRONOMICAL_UNIT} AU`,
        );
      }
    }
    assert.ok(drawn > 0);
  }
});

test("the draw keeps a stream of its own and stands Hill stable beside the bodies given", () => {
  assert.deepEqual(coldOf(DWARF, [], 7, 0), coldOf(DWARF, [], 7, 0));
  assert.notDeepEqual(coldOf(DWARF, [], 7, 0), coldOf(DWARF, [], 7, 1));
  const giant: Orbiting = {
    mass: 300 * EARTH_MASS,
    orbit: 1.5 * ASTRONOMICAL_UNIT,
    stretch: 0.1,
    lean: 0,
    node: 0,
  };
  let beside = 0;
  for (let world = 0; world < 300; world++) {
    const draw = coldOf(DWARF, [giant], world, 0);
    beside += draw.refused.beside;
    for (const planet of draw.planets) {
      assert.ok(hillStable(planet, giant, DWARF.mass), `${world}`);
    }
  }
  assert.ok(beside > 0);
});
