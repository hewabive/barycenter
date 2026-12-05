import assert from "node:assert/strict";
import { test } from "node:test";
import {
  apartOf,
  CARRIED_LEAST,
  colourOf,
  criticalOf,
  deficitOf,
  HILL_APART,
  hillDeficitOf,
  hillStable,
  type Inner,
  innerAmongOf,
  innerOf,
  type Orbiting,
  overlapOf,
  PERIOD_SPAN,
  pairDeficitOf,
  resonantOf,
  shareOf,
  TRIES,
} from "../src/architecture.ts";
import { ASTRONOMICAL_UNIT, DAY, EARTH_MASS, EARTH_RADIUS, SUN_MASS } from "../src/physics.ts";

const STARS = 20000;
const G2V = 5770;
const MIDDLE = 5828.5;
const ENVELOPE = 0.9;
const DEGREE = Math.PI / 180;

const drawnFor = (heat: number) =>
  Array.from({ length: STARS }, (_, world) => innerOf({ mass: SUN_MASS, heat }, world, 0));
const middle = drawnFor(MIDDLE);
const sun = drawnFor(G2V);
const medianOf = (values: number[]) => {
  const sorted = [...values].sort((left, right) => left - right);
  return sorted[Math.floor(sorted.length / 2)];
};
const days = (planet: Inner) => planet.period / DAY;
const earths = (planet: Inner) => planet.mass / EARTH_MASS;
const perStar = (keep: (planet: Inner) => boolean) =>
  middle.reduce((sum, { planets }) => sum + planets.filter(keep).length, 0) / STARS;
const within = (value: number, [low, high]: number[], name: string) =>
  assert.ok(value >= low && value <= high, `${name}: ${value.toFixed(4)} against ${low}–${high}`);

test("the colour of a star follows the table of mean dwarfs", () => {
  assert.equal(colourOf(G2V), 0.823);
  assert.equal(colourOf(6820), 0.49);
  assert.equal(colourOf(4440), 1.43);
  within(colourOf(MIDDLE), [0.8099, 0.8101], "median colour");
  assert.equal(shareOf(3500), 1);
});

test("the share of Suns with inner planets is that of He and others 2020 at G2V", () => {
  const hosting = sun.filter(({ planets }) =>
    planets.some((planet) => days(planet) >= PERIOD_SPAN[0] && days(planet) <= PERIOD_SPAN[1]),
  ).length;
  within(hosting / STARS, [0.86 - 0.06, 0.86 + 0.08], "share at G2V");
  within(shareOf(MIDDLE), [0.88 - 1e-9, 0.88 + 1e-9], "share at the median colour");
});

test("planets a star and the mass rows of He and Ford 2026, table 2", () => {
  const inside = (planet: Inner) => days(planet) >= PERIOD_SPAN[0] && days(planet) <= 300;
  within(perStar(inside), [2.49 - 0.13, 2.49 + 0.23], "planets a star, 3–300 d");
  const row = (from: number, to: number, most: number, share: number) =>
    perStar(
      (planet) =>
        days(planet) >= PERIOD_SPAN[0] &&
        days(planet) <= most &&
        share * earths(planet) >= from &&
        share * earths(planet) <= to,
    );
  const bracket = (from: number, to: number, most: number, [low, high]: number[], name: string) => {
    const counts = [row(from, to, most, 1), row(from, to, most, ENVELOPE)];
    const noise = 2 * Math.sqrt(Math.max(...counts) / STARS);
    assert.ok(
      Math.min(...counts) - noise <= high && Math.max(...counts) + noise >= low,
      `${name}: ${counts.map((count) => count.toFixed(4)).join(" to ")} against ${low}–${high}`,
    );
  };
  bracket(3, 10, 50, [0.22 - 0.01, 0.22 + 0.02], "3–10 Earths, 3–50 d");
  bracket(1, 3, 50, [0.27 - 0.02, 0.27 + 0.03], "1–3 Earths, 3–50 d");
  bracket(50, 1000, 11, [0.008 - 0.004, 0.008 + 0.006], "50–1000 Earths, 3–11 d");
});

test("stretches and leans of multis are those of HM-C, above the medians of H20", () => {
  const multis = sun.filter(({ planets }) => planets.length > 1);
  const all = multis.flatMap(({ planets }) => planets);
  within(medianOf(all.map(({ stretch }) => stretch)), [0.065, 0.075], "median stretch");
  within(medianOf(all.map(({ lean }) => lean / DEGREE)), [1.5, 2.5], "median lean");
  let before = { stretch: Number.POSITIVE_INFINITY, lean: Number.POSITIVE_INFINITY };
  for (let count = 2; count <= 9; count++) {
    const planets = multis
      .filter(({ planets }) => planets.length === count)
      .flatMap(({ planets }) => planets);
    const stretch = medianOf(planets.map(({ stretch }) => stretch));
    const lean = medianOf(planets.map(({ lean }) => lean / DEGREE));
    within(stretch / (0.031 * (count / 5) ** -1.74), [1, 2], `stretch over H20 at ${count}`);
    within(lean / (1.1 * (count / 5) ** -1.73), [1, 2], `lean over H20 at ${count}`);
    assert.ok(stretch < before.stretch && lean < before.lean, `medians fall at ${count}`);
    before = { stretch, lean };
  }
});

test("every multi is spaced and at or under its critical deficit", () => {
  for (const { planets, critical } of sun) {
    if (planets.length < 2) {
      continue;
    }
    const deficit = deficitOf(planets);
    assert.ok(deficit <= critical * (1 + 1e-9) && deficit > 0.5 * critical);
    assert.ok(Math.abs(critical - criticalOf(planets, SUN_MASS)) <= 1e-12 * critical);
    for (const [at, outer] of planets.slice(1).entries()) {
      const inner = planets[at];
      assert.ok(apartOf(inner, outer, SUN_MASS) >= HILL_APART);
      assert.ok(inner.orbit / outer.orbit < overlapOf(inner, outer, SUN_MASS));
    }
  }
});

test("the critical deficit meets Laskar and Petit 2017 and Petit and others 2017 near touching", () => {
  const year = 365.25 * DAY;
  const pair = (ratio: number, mass: number) => [
    { mass, orbit: ASTRONOMICAL_UNIT * ratio, period: year * ratio ** 1.5 },
    { mass, orbit: ASTRONOMICAL_UNIT, period: year },
  ];
  const near = pair(0.99, 1e-9 * SUN_MASS);
  const touch = criticalOf(near, SUN_MASS) / (near[1].mass * Math.sqrt(near[1].orbit));
  within(touch / (0.5 * 0.5 * 0.01 ** 2), [0.95, 1.05], "collision as α nears 1");
  const tight = pair(0.9, 1e-5 * SUN_MASS);
  const room = 0.1;
  const reach = 2e-5;
  const gap = (81 * room ** 5) / (512 * 0.80199 * reach) - (32 * 0.80199 * reach) / (9 * room ** 2);
  within(
    resonantOf(tight[0], tight[1], SUN_MASS) /
      ((gap ** 2 / 2) * (Math.sqrt(0.9) / (1 + Math.sqrt(0.9)))),
    [1 - 1e-9, 1 + 1e-9],
    "overlap of resonances",
  );
});

test("each planet keeps the radius of the initial law it was drawn with, inside its span", () => {
  const radii = sun.flatMap(({ planets }) => planets.map(({ radius }) => radius / EARTH_RADIUS));
  assert.ok(radii.every((radius) => radius >= 0.5 && radius <= 10));
  within(medianOf(radii), [1.5, 2.5], "median initial radius");
});

test("periods lie in the fitted span or the carried one, and are marked", () => {
  const planets = sun.flatMap(({ planets }) => planets);
  assert.ok(planets.every((planet) => days(planet) >= CARRIED_LEAST && days(planet) <= 300));
  assert.ok(planets.every((planet) => planet.carried === days(planet) < PERIOD_SPAN[0]));
  assert.ok(planets.some(({ carried }) => carried));
});

test("a fixed seed gives fixed planets, and each zone its own", () => {
  const star = { mass: SUN_MASS, heat: G2V };
  assert.deepEqual(innerOf(star, 41, 0), innerOf(star, 41, 0));
  assert.notDeepEqual(innerOf(star, 41, 0), innerOf(star, 41, 1));
  const drawn = innerOf(star, 7, 0);
  assert.deepEqual(
    drawn.planets.map((planet) => [days(planet).toFixed(3), earths(planet).toFixed(3)]),
    [
      ["4.641", "1.203"],
      ["16.261", "1.066"],
      ["45.640", "0.941"],
    ],
  );
});

test("Hill stability in the AMD form meets Petit and others 2018", () => {
  const share = 1e-6;
  const pairAt = (ratio: number) => [
    { mass: (share / 2) * SUN_MASS, orbit: ratio * ASTRONOMICAL_UNIT },
    { mass: (share / 2) * SUN_MASS, orbit: ASTRONOMICAL_UNIT },
  ];
  let [low, high] = [0.5, 1 - 1e-9];
  for (let halving = 0; halving < 60; halving++) {
    const ratio = (low + high) / 2;
    const [inner, outer] = pairAt(ratio);
    if (hillDeficitOf(inner, outer, SUN_MASS) > 0) {
      low = ratio;
    } else {
      high = ratio;
    }
  }
  within(
    (1 - low) / (2.4 * Math.cbrt(share)),
    [0.97, 1.03],
    "the circular spacing of their eq. 29",
  );
  const flat = { stretch: 0, lean: 0, node: 0 };
  const inner: Orbiting = { mass: EARTH_MASS, orbit: 0.3 * ASTRONOMICAL_UNIT, ...flat };
  const giant: Orbiting = { mass: 300 * EARTH_MASS, orbit: 2 * ASTRONOMICAL_UNIT, ...flat };
  within(
    pairDeficitOf(inner, { ...giant, stretch: 0.3 }) / (1 - Math.sqrt(1 - 0.09)),
    [1 - 1e-12, 1 + 1e-12],
    "the relative deficit of their eq. 23",
  );
  assert.ok(hillStable(inner, giant, SUN_MASS));
  assert.ok(!hillStable(inner, { ...giant, stretch: 0.3 }, SUN_MASS));
  assert.equal(hillStable(inner, giant, SUN_MASS), hillStable(giant, inner, SUN_MASS));
});

test("inner systems beside other bodies are drawn again until one passes, and counted", () => {
  const star = { mass: SUN_MASS, heat: G2V };
  const lone = Array.from({ length: 400 }, (_, world) => innerAmongOf(star, [], world, 0));
  assert.ok(
    lone.every((drawn, world) => drawn.planets.length === innerOf(star, world, 0).planets.length),
  );
  assert.ok(lone.every(({ rejected }) => rejected.own + rejected.nearest + rejected.inside === 0));
  const flat = { lean: 0, node: 0 };
  const near: Orbiting = {
    mass: 300 * EARTH_MASS,
    orbit: 1.2 * ASTRONOMICAL_UNIT,
    stretch: 0.25,
    ...flat,
  };
  const light: Orbiting = {
    mass: 0.05 * EARTH_MASS,
    orbit: 0.95 * ASTRONOMICAL_UNIT,
    stretch: 0,
    ...flat,
  };
  const hot: Orbiting = {
    mass: EARTH_MASS,
    orbit: 0.1 * ASTRONOMICAL_UNIT,
    stretch: 0,
    ...flat,
  };
  for (const other of [near, light]) {
    const beside = Array.from({ length: 400 }, (_, world) =>
      innerAmongOf(
        star,
        [near, light].filter((one) => one.orbit >= other.orbit),
        world,
        0,
      ),
    );
    assert.ok(beside.some(({ rejected }) => rejected.nearest > 0));
    for (const { planets } of beside) {
      const outermost = planets.at(-1);
      assert.ok(outermost === undefined || hillStable(outermost, other, SUN_MASS));
    }
  }
  const inside = Array.from({ length: 400 }, (_, world) => innerAmongOf(star, [hot], world, 0));
  assert.ok(inside.some(({ rejected }) => rejected.inside > 0));
  assert.ok(
    inside.every(({ planets }) => planets.every((planet) => hillStable(planet, hot, SUN_MASS))),
  );
  assert.deepEqual(innerAmongOf(star, [near], 5, 0), innerAmongOf(star, [near], 5, 0));
  const full = { mass: 0.7 * SUN_MASS, heat: 4440 };
  const wall: Orbiting = {
    mass: 3000 * EARTH_MASS,
    orbit: 0.2 * ASTRONOMICAL_UNIT,
    stretch: 0.9,
    ...flat,
  };
  const none = innerAmongOf(full, [wall], 3, 0);
  assert.ok(none.exhausted && none.planets.length === 0);
  assert.equal(none.rejected.inside + none.rejected.nearest + none.rejected.own, TRIES.candidates);
});
