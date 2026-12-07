import assert from "node:assert/strict";
import { test } from "node:test";
import { hillStable, type Orbiting, silicateOf } from "../src/architecture.ts";
import { EARTH_MASS, EARTH_RADIUS, SUN_GLOW, SUN_MASS } from "../src/physics.ts";
import {
  BRYSON_FIT,
  poweredOf,
  rockyMassOf,
  TEMPERATE_HEATS,
  TEMPERATE_LIGHTS,
  TEMPERATE_RADII,
  type Temperate,
  temperateOf,
  temperateRateOf,
} from "../src/temperate.ts";

const WORLDS = 2000;
const SIGMAS = 4;
const SUN_LIKE = { mass: SUN_MASS, heat: 5778, glow: SUN_GLOW };
const RADIUS_BINS = [0.5, 1, 1.5, 2.5];
const LIGHT_BINS = [0.2, 0.5, 1, 2.2];
const ALPHA_68 = [-1.18 - 0.87, -1.18 + 0.96];
const BETA_68 = [-1.19 - 0.36, -1.19 + 0.37];
const ETA_68 = [0.6 - 0.36, 0.6 + 0.9];
const RUNAWAY = [1.107, 1.332e-4, 1.58e-8, -8.308e-12, -1.931e-15];
const MOST_GREENHOUSE = [0.356, 6.171e-5, 1.698e-9, -3.198e-12, -5.575e-16];

const integralOf = (least: number, most: number, power: number) =>
  (most ** (power + 1) - least ** (power + 1)) / (power + 1);

const sharesOf = (edges: number[], power: number) =>
  edges
    .slice(1)
    .map(
      (edge, at) =>
        integralOf(edges[at], edge, power) / integralOf(edges[0], edges.at(-1) ?? edge, power),
    );

const binOf = (edges: number[], value: number) =>
  Math.min(edges.length - 2, Math.max(0, edges.findIndex((edge) => edge > value) - 1));

const edgeOf = (terms: number[], heat: number) =>
  terms.reduceRight((sum, term) => sum * (heat - 5780) + term, 0);

const radiiOf = (planets: Temperate[]) => planets.map(({ radius }) => radius / EARTH_RADIUS);

function drawsOf(star: typeof SUN_LIKE, worlds = WORLDS) {
  return Array.from({ length: worlds }, (_, world) => temperateOf(star, [], world, 0));
}

function countsIn(edges: number[], values: number[]): number[] {
  const counts = edges.slice(1).map(() => 0);
  for (const value of values) {
    counts[binOf(edges, value)]++;
  }
  return counts;
}

test("the rate in the window is model 1 of Bryson and others, averaged to F0 over their stars of 3900 to 6300 K", () => {
  const [least, most] = TEMPERATE_HEATS;
  let sum = 0;
  for (let heat = least; heat < most; heat++) {
    sum += temperateRateOf({ heat: heat + 0.5 });
  }
  assert.ok(Math.abs(sum / (most - least) / BRYSON_FIT.planets - 1) < 1e-4, `${sum}`);
  assert.equal(temperateRateOf({ heat: least - 1 }), 0);
  assert.equal(temperateRateOf({ heat: most + 1 }), 0);
  const alone = temperateRateOf({ heat: 5778 });
  assert.ok(
    Math.abs(temperateRateOf({ heat: 5778, companion: 10 * 1.496e11 }) / alone - 0.15) < 1e-9,
  );
  assert.ok(temperateRateOf({ heat: 6200 }) > alone && alone > temperateRateOf({ heat: 4500 }));
});

test("a lone planet takes its radius and light from the powers of the model", () => {
  const lone = drawsOf(SUN_LIKE, 4 * WORLDS).filter(
    ({ planets, lowered }) => planets.length === 1 && lowered === 0,
  );
  const planets = lone.flatMap(({ planets: each }) => each);
  assert.ok(planets.length > 1000, `${planets.length}`);
  for (const [edges, values, power] of [
    [RADIUS_BINS, radiiOf(planets), BRYSON_FIT.radius],
    [LIGHT_BINS, planets.map(({ light }) => light), BRYSON_FIT.light],
  ] as const) {
    const shares = sharesOf(edges, power);
    const counts = countsIn(edges, values);
    for (const [at, share] of shares.entries()) {
      const spread = Math.sqrt((share * (1 - share)) / planets.length);
      assert.ok(
        Math.abs(counts[at] / planets.length - share) < SIGMAS * spread,
        `${edges[at]}: ${counts[at] / planets.length} against ${share}`,
      );
    }
  }
  for (const { radius, light, mass, stretch, lean } of planets) {
    assert.ok(
      radius >= TEMPERATE_RADII[0] * EARTH_RADIUS && radius <= TEMPERATE_RADII[1] * EARTH_RADIUS,
    );
    assert.ok(light >= TEMPERATE_LIGHTS[0] && light <= TEMPERATE_LIGHTS[1]);
    assert.ok(Math.abs(silicateOf(mass) / radius - 1) < 1e-12);
    assert.ok(stretch >= 0 && stretch < 1);
    assert.equal(lean, 0);
  }
});

test("the planets drawn and those given up keep the Poisson mean of the model", () => {
  for (const heat of [4000, 5778, 6250]) {
    const star = { ...SUN_LIKE, heat };
    const rate = temperateRateOf(star);
    const draws = drawsOf(star);
    const drawn = draws.reduce((sum, { planets }) => sum + planets.length, 0);
    const lowered = draws.reduce((sum, draw) => sum + draw.lowered, 0);
    const spread = Math.sqrt(rate / WORLDS);
    assert.ok(
      Math.abs((drawn + lowered) / WORLDS - rate) < SIGMAS * spread,
      `${heat} K: ${(drawn + lowered) / WORLDS} against ${rate}`,
    );
    assert.ok(lowered < 0.05 * drawn, `${heat} K: ${lowered} of ${drawn} given up`);
  }
});

test("the spacing of neighbours keeps the spreads within what the 68 percent spans of the powers allow", () => {
  const star = { ...SUN_LIKE, heat: TEMPERATE_HEATS[1] };
  const planets = drawsOf(star).flatMap(({ planets: each }) => each);
  for (const [edges, values, span] of [
    [RADIUS_BINS, radiiOf(planets), ALPHA_68],
    [LIGHT_BINS, planets.map(({ light }) => light), BETA_68],
  ] as const) {
    const counts = countsIn(edges, values);
    const [steep, flat] = span.map((power) => sharesOf(edges, power));
    for (const [at, count] of counts.entries()) {
      const [low, high] = [steep[at], flat[at]].sort((one, two) => one - two);
      const share = count / planets.length;
      assert.ok(share >= low && share <= high, `${edges[at]}: ${share} outside ${low} to ${high}`);
    }
  }
});

test("rocky planets in the conservative zone number within Bryson's 68 percent span of eta Earth", () => {
  const [least, most] = [4800, 6300];
  let found = 0;
  let model = 0;
  const { radius, light } = BRYSON_FIT;
  const radii = integralOf(0.5, 1.5, radius) / integralOf(0.5, 2.5, radius);
  for (let world = 0; world < WORLDS; world++) {
    const heat = least + ((world + 0.5) * (most - least)) / WORLDS;
    const [outer, inner] = [MOST_GREENHOUSE, RUNAWAY].map((terms) => edgeOf(terms, heat));
    const star = { ...SUN_LIKE, heat };
    model +=
      (temperateRateOf(star) * radii * integralOf(outer, inner, light)) /
      integralOf(TEMPERATE_LIGHTS[0], TEMPERATE_LIGHTS[1], light);
    found += temperateOf(star, [], world, 0).planets.filter(
      (planet) =>
        planet.radius <= 1.5 * EARTH_RADIUS && planet.light >= outer && planet.light <= inner,
    ).length;
  }
  const [eta, drawn] = [model / WORLDS, found / WORLDS];
  assert.ok(eta >= ETA_68[0] && eta <= ETA_68[1], `${eta}`);
  assert.ok(drawn >= ETA_68[0] && drawn <= ETA_68[1], `${drawn}`);
});

test("the mass of a planet is the silicate law's for its radius", () => {
  for (let radius = TEMPERATE_RADII[0]; radius <= TEMPERATE_RADII[1]; radius += 0.05) {
    const mass = rockyMassOf(radius * EARTH_RADIUS);
    assert.ok(Math.abs(silicateOf(mass) / (radius * EARTH_RADIUS) - 1) < 1e-12, `${radius}`);
  }
  assert.ok(Math.abs(rockyMassOf(EARTH_RADIUS) / EARTH_MASS - 0.926) < 1e-3);
});

test("a power is drawn by its inverse share", () => {
  assert.ok(Math.abs(poweredOf([0.5, 2.5], -1.18, 0) - 0.5) < 1e-12);
  assert.ok(Math.abs(poweredOf([0.5, 2.5], -1.18, 1) - 2.5) < 1e-12);
  const middle = poweredOf([0.2, 2.2], -1.19, 0.5);
  assert.ok(Math.abs(integralOf(0.2, middle, -1.19) / integralOf(0.2, 2.2, -1.19) - 0.5) < 1e-12);
});

test("the draw keeps a stream of its own and stands Hill stable beside the bodies given", () => {
  assert.deepEqual(temperateOf(SUN_LIKE, [], 7, 0), temperateOf(SUN_LIKE, [], 7, 0));
  assert.notDeepEqual(temperateOf(SUN_LIKE, [], 7, 0), temperateOf(SUN_LIKE, [], 7, 1));
  const giant: Orbiting = {
    mass: 300 * EARTH_MASS,
    orbit: 1.6 * 1.496e11,
    stretch: 0.1,
    lean: 0,
    node: 0,
  };
  let beside = 0;
  for (let world = 0; world < 200; world++) {
    const draw = temperateOf(SUN_LIKE, [giant], world, 0);
    beside += draw.refused.beside;
    for (const planet of draw.planets) {
      assert.ok(hillStable(planet, giant, SUN_MASS), `${world}`);
    }
  }
  assert.ok(beside > 0);
});
