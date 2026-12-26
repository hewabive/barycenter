import assert from "node:assert/strict";
import { test } from "node:test";
import {
  apartOf,
  CARRIED_LEAST,
  CLUSTERS,
  clustersOf,
  colourOf,
  countedShareOf,
  criticalOf,
  DWARF_CLUSTERS,
  DWARF_LEAST,
  deficitOf,
  ENVELOPE_LAW,
  envelopeOf,
  FREE_LAW,
  FREE_SUNS,
  FREE_WIDE,
  freeDexOf,
  freeOf,
  freeRateOf,
  GIANT_MASSES,
  GIANT_ORBITS,
  type Giant,
  type GiantDraw,
  giantGroundsOf,
  giantRateOf,
  giantsOf,
  groundsOf,
  HILL_APART,
  HOT_DAYS,
  hostShareOf,
  type Inner,
  IRON_CLASSES,
  innerAmongOf,
  innerOf,
  JOHNSON_COUNT,
  JOHNSON_POWERS,
  KEPLER_IRON,
  LOSS,
  MASS_BINS,
  type Orbiting,
  overlapOf,
  PERIOD_SPAN,
  resonantOf,
  retainedOf,
  SILICATE_LAW,
  shareOf,
  silicateOf,
  starFactorOf,
  staysApart,
  suppressionOf,
  TRIES,
  WOLTHOFF_BELL,
} from "../src/architecture.ts";
import { radiusOf, wrapped } from "../src/interior.ts";
import { kindled } from "../src/kindling.ts";
import { coolingOf, lotOf, sharesOf } from "../src/lots.ts";
import {
  ASTRONOMICAL_UNIT,
  balanceHeat,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  GRAVITY,
  gasAlbedo,
  JUPITER_MASS,
  SUN_GLOW,
  SUN_MASS,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { type Oval, stretchesOf } from "../src/secular.ts";
import { shaped } from "../src/shaped.ts";
import type { Site } from "../src/sites.ts";

const STARS = 20000;
const G2V = 5770;
const MIDDLE = 5828.5;
const DEGREE = Math.PI / 180;

const drawnFor = (heat: number) =>
  Array.from({ length: STARS }, (_, world) =>
    innerOf({ mass: SUN_MASS, heat, glow: SUN_GLOW }, world, 0),
  );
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

test("planets a star and the rows of He and Ford 2026, table 2, after the loss", () => {
  const inside = (planet: Inner) => days(planet) >= PERIOD_SPAN[0] && days(planet) <= 300;
  within(perStar(inside), [2.49 - 0.13, 2.49 + 0.23], "planets a star, 3–300 d");
  const sized = (planet: Inner) => planet.radius / EARTH_RADIUS;
  const rows: [string, number[], number[], (planet: Inner) => number, number[]][] = [
    ["2–4 Earth radii, 3–100 d", [3, 100], [2, 4], sized, [0.39, 0.47]],
    ["1.4–2.8 Earth radii, 3–100 d", [3, 100], [1.4, 2.8], sized, [0.53, 0.61]],
    ["0.75–1.4 Earth radii, 3–100 d", [3, 100], [0.75, 1.4], sized, [0.51, 0.59]],
    ["0.75–2.5 Earth radii, 50–300 d", [50, 300], [0.75, 2.5], sized, [0.79, 1.04]],
    ["50–1000 Earths, 3–11 d", [3, 11], [50, 1000], earths, [0.004, 0.014]],
    ["3–10 Earths, 3–50 d", [3, 50], [3, 10], earths, [0.21, 0.24]],
    ["1–3 Earths, 3–50 d", [3, 50], [1, 3], earths, [0.25, 0.3]],
  ];
  for (const [name, [first, last], [least, most], size, [low, high]] of rows) {
    const count = perStar(
      (planet) =>
        days(planet) >= first &&
        days(planet) <= last &&
        size(planet) >= least &&
        size(planet) <= most,
    );
    const noise = 2 * Math.sqrt(count / STARS);
    within(count, [low - noise, high + noise], name);
  }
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

test("each planet takes the envelope and loss of He and Ford 2026 and their radius", () => {
  const planets = sun.flatMap(({ planets }) => planets);
  const initial = planets.map((planet) => planet.initial / EARTH_RADIUS);
  assert.ok(initial.every((radius) => radius >= 0.5 && radius <= 10));
  within(medianOf(initial), [1.5, 2.5], "median initial radius");
  const [share, turn] = ENVELOPE_LAW;
  within(
    envelopeOf(EARTH_MASS) / EARTH_MASS,
    [share * 0.999, share * 1.001],
    "a tenth at an Earth",
  );
  within(envelopeOf(turn * EARTH_MASS) / EARTH_MASS, [8.76, 8.77], "half of each at 20 Earths");
  within(envelopeOf(300 * EARTH_MASS) / EARTH_MASS, [282.6, 282.8], "M − √M above");
  const kept = planets.filter(({ envelope }) => envelope > 0);
  const lost = planets.filter(({ envelope }) => envelope === 0);
  within(lost.length / planets.length, [0.2, 0.5], "share that lost its envelope");
  for (const planet of kept) {
    assert.equal(planet.radius, planet.initial);
    within(planet.envelope / envelopeOf(planet.mass), [1 - 1e-12, 1 + 1e-12], "envelope kept");
  }
  const scatter = SILICATE_LAW[SILICATE_LAW.length - 1];
  const spreads = lost.map((planet) => planet.radius / silicateOf(planet.mass) - 1);
  within(
    Math.sqrt(spreads.reduce((sum, each) => sum + each ** 2, 0) / spreads.length),
    [0.9 * scatter, 1.1 * scatter],
    "silicate scatter",
  );
  within(silicateOf(EARTH_MASS) / EARTH_RADIUS, [1.02, 1.03], "a silicate Earth");
  const [near, far] = [0.03, 0.3].map((orbit) =>
    retainedOf(envelopeOf(EARTH_MASS), 1.8 * EARTH_RADIUS, orbit * ASTRONOMICAL_UNIT, SUN_GLOW),
  );
  assert.ok(far < 1, `${far}`);
  within(
    far / near,
    [100 * (1 - 1e-12), 100 * (1 + 1e-12)],
    "retention as the inverse of the flux",
  );
  assert.equal(
    retainedOf(envelopeOf(300 * EARTH_MASS), 9 * EARTH_RADIUS, 0.05 * ASTRONOMICAL_UNIT, SUN_GLOW),
    1,
  );
});

test("periods lie in the fitted span or the carried one, and are marked", () => {
  const planets = sun.flatMap(({ planets }) => planets);
  assert.ok(planets.every((planet) => days(planet) >= CARRIED_LEAST && days(planet) <= 300));
  assert.ok(planets.every((planet) => planet.carried === days(planet) < PERIOD_SPAN[0]));
  assert.ok(planets.some(({ carried }) => carried));
});

test("a fixed seed gives fixed planets, and each zone its own", () => {
  const star = { mass: SUN_MASS, heat: G2V, glow: SUN_GLOW };
  assert.deepEqual(innerOf(star, 41, 0), innerOf(star, 41, 0));
  assert.notDeepEqual(innerOf(star, 41, 0), innerOf(star, 41, 1));
  const drawn = innerOf(star, 7, 0);
  assert.deepEqual(
    drawn.planets.map((planet) => [days(planet).toFixed(3), earths(planet).toFixed(3)]),
    [
      ["4.641", "1.082"],
      ["16.261", "0.959"],
      ["45.640", "0.941"],
    ],
  );
});

test("a pair stays apart until resonances overlap, as Petit and others 2017 give it, or orbits come within a mutual Hill radius", () => {
  const share = 1e-6;
  const pairAt = (ratio: number, stretch: number): [Oval, Oval] => [
    { mass: (share / 2) * SUN_MASS, orbit: ratio * ASTRONOMICAL_UNIT, stretch: 0 },
    { mass: (share / 2) * SUN_MASS, orbit: ASTRONOMICAL_UNIT, stretch },
  ];
  const apartUntil = (heldAt: (at: number) => boolean) => {
    let [low, high] = [0, 1];
    for (let halving = 0; halving < 60; halving++) {
      const at = (low + high) / 2;
      [low, high] = heldAt(at) ? [at, high] : [low, at];
    }
    return low;
  };
  const round = apartUntil((ratio) => staysApart(...pairAt(ratio, 0), SUN_MASS));
  within((1 - round) / share ** (2 / 7), [1.42, 1.5], "the round spacing of their eq. 77");
  const giant = (stretch: number): Oval => ({
    mass: 300 * EARTH_MASS,
    orbit: 2 * ASTRONOMICAL_UNIT,
    stretch,
  });
  const inner: Oval = { mass: EARTH_MASS, orbit: 0.3 * ASTRONOMICAL_UNIT, stretch: 0 };
  const most = apartUntil((stretch) => staysApart(inner, giant(stretch), SUN_MASS));
  const [reached, kept] = stretchesOf(inner, giant(most));
  const hill = Math.cbrt((301 * EARTH_MASS) / SUN_MASS / 3) * ((0.3 + 2) / 2);
  within(
    (2 * (1 - kept) - 0.3 * (1 + reached)) / hill,
    [1 - 1e-9, 1 + 1e-9],
    "a mutual Hill radius between the orbits at their most stretched",
  );
  for (const stretch of [0, 0.9 * most, 1.1 * most]) {
    assert.equal(staysApart(inner, giant(stretch), SUN_MASS), stretch < most);
    assert.equal(staysApart(giant(stretch), inner, SUN_MASS), stretch < most);
  }
});

test("inner systems beside other bodies are drawn again until one passes, and counted", () => {
  const star = { mass: SUN_MASS, heat: G2V, glow: SUN_GLOW };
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
      assert.ok(outermost === undefined || staysApart(outermost, other, SUN_MASS));
    }
  }
  const inside = Array.from({ length: 400 }, (_, world) => innerAmongOf(star, [hot], world, 0));
  assert.ok(inside.some(({ rejected }) => rejected.inside > 0));
  assert.ok(
    inside.every(({ planets }) => planets.every((planet) => staysApart(planet, hot, SUN_MASS))),
  );
  assert.deepEqual(innerAmongOf(star, [near], 5, 0), innerAmongOf(star, [near], 5, 0));
  const full = { mass: 0.7 * SUN_MASS, heat: 4440, glow: 0.2 * SUN_GLOW };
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

test("an inner system is held beside other bodies by what its star has left of it", () => {
  const star = { mass: SUN_MASS, heat: G2V, glow: SUN_GLOW };
  const near: Orbiting = {
    mass: 3 * EARTH_MASS,
    orbit: 1.2 * ASTRONOMICAL_UNIT,
    stretch: 0.25,
    lean: 0,
    node: 0,
  };
  const leftOf = (planets: Inner[]) =>
    planets.map((planet) => ({ ...planet, mass: 0.6 * planet.mass }));
  const held = (planets: Inner[]) => {
    const outermost = planets.at(-1);
    return outermost === undefined || staysApart(outermost, near, SUN_MASS);
  };
  let [again, sooner] = [0, 0];
  for (let world = 0; world < 400; world++) {
    const drawn = innerAmongOf(star, [near], world, 0);
    const left = innerAmongOf(star, [near], world, 0, Number.POSITIVE_INFINITY, leftOf);
    assert.ok(held(left.planets), `world ${world}`);
    if (left.rejected.nearest === drawn.rejected.nearest) {
      assert.deepEqual(left.planets, leftOf(drawn.planets));
    } else if (held(leftOf(drawn.planets))) {
      sooner += 1;
      assert.ok(left.rejected.nearest < drawn.rejected.nearest, `world ${world}`);
    } else {
      again += 1;
      assert.ok(left.rejected.nearest > drawn.rejected.nearest, `world ${world}`);
    }
  }
  assert.ok(again > 0 && sooner > 0, `${again} and ${sooner}`);
});

test("clusters rise round M dwarfs by the fitted law and hold below its least star", () => {
  const [join, power] = DWARF_CLUSTERS;
  assert.equal(clustersOf(SUN_MASS), CLUSTERS);
  assert.equal(clustersOf(join * SUN_MASS), CLUSTERS);
  within(
    clustersOf(0.2 * SUN_MASS) / CLUSTERS,
    [(join / 0.2) ** power * (1 - 1e-12), (join / 0.2) ** power * (1 + 1e-12)],
    "the law at 0.2 Suns",
  );
  assert.ok(clustersOf(0.2 * SUN_MASS) > clustersOf(0.4 * SUN_MASS));
  assert.equal(clustersOf(0.05 * SUN_MASS), clustersOf(DWARF_LEAST * SUN_MASS));
});

test("iron weighs planets under 10 days by the powers of Petigura and others 2018", () => {
  const count = 6000;
  const star = { mass: SUN_MASS, heat: G2V, glow: SUN_GLOW };
  const draws = (iron: (world: number) => number | undefined) =>
    Array.from({ length: count }, (_, world) => {
      const drawn = iron(world);
      return innerOf(drawn === undefined ? star : { ...star, iron: drawn }, world, 0);
    });
  const hotOf = (planet: Inner, kind: number) => {
    const [least, most] = IRON_CLASSES[kind];
    const radius = planet.initial / EARTH_RADIUS;
    return days(planet) < HOT_DAYS && radius >= least && radius < most;
  };
  const perStarOf = (drawn: ReturnType<typeof draws>, keep: (planet: Inner) => boolean) =>
    drawn.reduce((sum, { planets }) => sum + planets.filter(keep).length, 0) / count;
  const plain = draws(() => undefined);
  const poor = draws(() => -0.3);
  const rich = draws(() => 0.3);
  const field = createRandom(11);
  const [middle, spread] = KEPLER_IRON;
  const kepler = draws(() => {
    const [one, two] = [1 - field.next(), field.next()];
    return middle + spread * Math.sqrt(-2 * Math.log(one)) * Math.cos(2 * Math.PI * two);
  });
  const warm = (planet: Inner) => days(planet) >= HOT_DAYS;
  for (const drawn of [poor, rich, kepler]) {
    assert.equal(perStarOf(drawn, warm), perStarOf(plain, warm));
  }
  for (const [kind, [, , power]] of IRON_CLASSES.entries()) {
    const hot = (planet: Inner) => hotOf(planet, kind);
    const ratio = perStarOf(rich, hot) / perStarOf(poor, hot);
    const error = [0.2, 0.3][kind];
    within(ratio, [10 ** ((power - error) * 0.6), 10 ** ((power + error) * 0.6)], `rise ${kind}`);
    within(perStarOf(kepler, hot) / perStarOf(plain, hot), [0.85, 1.1], `field mean ${kind}`);
  }
});

test("a companion suppresses inner planets by S_bin of Moe and Kratter 2021", () => {
  const near = (value: number, wanted: number, name: string) =>
    within(value, [wanted - 1e-9, wanted + 1e-9], name);
  near(suppressionOf(undefined), 1, "alone");
  near(suppressionOf(0.5 * ASTRONOMICAL_UNIT), 0, "inside 1 AU");
  near(suppressionOf(ASTRONOMICAL_UNIT), 0, "at 1 AU");
  near(suppressionOf(Math.sqrt(10) * ASTRONOMICAL_UNIT), 0.075, "between 1 and 10 AU");
  near(suppressionOf(10 * ASTRONOMICAL_UNIT), 0.15, "at 10 AU");
  near(suppressionOf(200 * ASTRONOMICAL_UNIT), 1, "at 200 AU");
  near(suppressionOf(5000 * ASTRONOMICAL_UNIT), 1, "beyond 200 AU");
  const star = { mass: SUN_MASS, heat: G2V, glow: SUN_GLOW };
  near(hostShareOf({ ...star, companion: 10 * ASTRONOMICAL_UNIT }), 0.15 * shareOf(G2V), "share");
  const bound = Array.from({ length: STARS }, (_, world) =>
    innerOf({ ...star, companion: 10 * ASTRONOMICAL_UNIT }, world, 0),
  );
  const hosting = (drawn: { planets: Inner[] }[]) =>
    drawn.filter(({ planets }) => planets.length > 0).length / STARS;
  within(hosting(bound) / hosting(sun), [0.13, 0.17], "hosts inside a companion at 10 AU");
});

test("each draw says what it rests on", () => {
  const sunlike = { mass: SUN_MASS, heat: G2V, glow: SUN_GLOW };
  assert.deepEqual(groundsOf(sunlike), { star: "fit", iron: "fit", companion: "fit" });
  assert.equal(groundsOf({ mass: 0.3 * SUN_MASS, heat: 3300 }).star, "fit");
  assert.equal(groundsOf({ mass: 2 * SUN_MASS, heat: 8800 }).star, "carried");
  assert.equal(groundsOf({ mass: 0.08 * SUN_MASS, heat: 2700 }).star, "carried");
  assert.equal(groundsOf({ ...sunlike, iron: 0.5 }).iron, "carried");
  assert.equal(groundsOf({ ...sunlike, pair: true }).companion, "unread");
  const bound = { ...sunlike, companion: 30 * ASTRONOMICAL_UNIT };
  assert.equal(groundsOf(bound).companion, "fit");
  assert.equal(groundsOf({ ...bound, lesser: true }).companion, "carried");
  assert.deepEqual(
    innerOf({ ...sunlike, pair: true }, 7, 0).planets,
    innerOf(sunlike, 7, 0).planets,
  );
});

test("a planet born where it lies draws as any laid body, and born beyond the frost line holds ice", () => {
  const sun = kindled(SUN_MASS, 4.6 * GIGAYEAR, createRandom(7));
  const orbit = 0.1 * ASTRONOMICAL_UNIT;
  const site: Site = {
    star: sun,
    distance: orbit,
    around: sun,
    orbit,
    lent: 0,
    stretch: 0,
    tied: false,
    detail: 1,
    past: null,
  };
  const mass = 4 * EARTH_MASS;
  const here = lotOf(mass, site, createRandom(3), false, false, orbit);
  const far = lotOf(mass, site, createRandom(3), false, false, 100 * orbit);
  assert.deepEqual(here, lotOf(mass, site, createRandom(3), false));
  assert.equal(here.beyond, false);
  assert.equal(far.beyond, true);
  assert.ok(far.damp >= 0.3 && here.damp < 0.3, `${far.damp} ${here.damp}`);
});

test("a body told what water it gathered holds that and draws none, and is icy from a tenth on, wherever it was born: gathered-water.md", () => {
  const sun = kindled(SUN_MASS, 4.6 * GIGAYEAR, createRandom(7));
  const orbit = 0.1 * ASTRONOMICAL_UNIT;
  const site: Site = {
    star: sun,
    distance: orbit,
    around: sun,
    orbit,
    lent: 0,
    stretch: 0,
    tied: false,
    detail: 1,
    past: null,
  };
  for (const born of [orbit, 100 * orbit]) {
    const lotWith = (water: number) =>
      lotOf(EARTH_MASS, site, createRandom(3), false, false, born, undefined, { gas: 0, water });
    const [dry, damp, icy] = [0, 0.09, 0.2].map(lotWith);
    assert.deepEqual([dry.beyond, damp.beyond, icy.beyond], [false, false, true]);
    assert.equal(dry.damp, 0);
    assert.ok(damp.damp > 0.05 && damp.damp < 0.09, `${damp.damp}`);
    assert.equal(icy.damp, 0.2);
    assert.ok(dry.metal > 0 && damp.metal > dry.metal);
    within(icy.metal / dry.metal, [1 - 1e-12, 1 + 1e-12], "the iron of an icy body");
    const { ice, heat, radius } = shaped(dry, site);
    assert.equal(ice, 0);
    assert.ok(Number.isFinite(heat) && Number.isFinite(radius), `${heat} ${radius}`);
  }
});

test("a body given its envelope keeps it: no loss at birth, none of it later", () => {
  const sun = kindled(SUN_MASS, 4.6 * GIGAYEAR, createRandom(7));
  for (const [reach, earths] of [
    [0.1, 4],
    [0.3, 8],
  ]) {
    const orbit = reach * ASTRONOMICAL_UNIT;
    const site: Site = {
      star: sun,
      distance: orbit,
      around: sun,
      orbit,
      lent: 0,
      stretch: 0,
      tied: false,
      detail: 1,
      past: null,
    };
    const mass = earths * EARTH_MASS;
    const share = envelopeOf(mass) / mass;
    const own = lotOf(mass, site, createRandom(3), false, false, orbit);
    const given = lotOf(mass, site, createRandom(3), false, false, orbit, share);
    assert.ok(own.gas < 0.1 * share, `${own.gas}`);
    assert.equal(given.gas, share);
    assert.deepEqual([given.damp, given.metal, given.beyond], [own.damp, own.metal, own.beyond]);
    const body = shaped(given, site);
    within((body.gas * body.mass) / (share * mass), [1 - 1e-12, 1 + 1e-12], "gas kept to the age");
  }
});

test("a body given the radius of the fit takes the gas that makes it as wide, none if its solids are, and at least a wrap", () => {
  const sun = kindled(SUN_MASS, 4.6 * GIGAYEAR, createRandom(7));
  const most = 0.1;
  const filled = (earths: number, wide: number) => {
    const orbit = 0.5 * ASTRONOMICAL_UNIT;
    const site: Site = {
      star: sun,
      distance: orbit,
      around: sun,
      orbit,
      lent: 0,
      stretch: 0,
      tied: false,
      detail: 1,
      past: null,
    };
    const mass = earths * EARTH_MASS;
    const fitted = { radius: wide * EARTH_RADIUS, age: LOSS.span, most };
    const lot = lotOf(mass, site, createRandom(3), false, false, orbit, fitted);
    assert.equal(lot.mass, mass);
    const shares = sharesOf(lot.gas, lot.damp, lot.metal);
    const shone = balanceHeat(sun.glow, orbit, gasAlbedo(mass));
    const width = radiusOf(
      mass,
      shares,
      coolingOf({ mass, vigor: lot.vigor, ...shares })(LOSS.span, shone),
      shone,
    );
    return { gas: lot.gas, width: width / EARTH_RADIUS, fluid: wrapped({ mass, ...shares }) };
  };
  for (const [earths, wide] of [
    [1, 2.2],
    [3, 2],
    [3, 2.7],
    [8, 2.9],
  ]) {
    const { gas, width } = filled(earths, wide);
    assert.ok(gas > 0 && gas < most, `${earths} Earths: ${gas}`);
    within(width / wide, [0.995, 1.005], `width of ${earths} Earths`);
  }
  assert.ok(filled(3, 2.7).gas > filled(3, 2).gas);
  assert.equal(filled(8, 1.5).gas, 0);
  const thin = filled(1, 1.1);
  assert.ok(thin.fluid && thin.width > 1.1 && thin.gas < 2e-3, `${thin.gas}`);
  assert.equal(filled(1, 9).gas, most);
});

test("gas a body formed with meets the loss to hard light as a drawn lot's own does; an envelope given keeps it", () => {
  const sun = kindled(SUN_MASS, 4.6 * GIGAYEAR, createRandom(7));
  const lotAt = (reach: number, earths: number, gas: number) => {
    const orbit = reach * ASTRONOMICAL_UNIT;
    const site: Site = {
      star: sun,
      distance: orbit,
      around: sun,
      orbit,
      lent: 0,
      stretch: 0,
      tied: false,
      detail: 1,
      past: null,
    };
    const mass = earths * EARTH_MASS;
    return {
      formed: lotOf(mass, site, createRandom(3), false, false, orbit, undefined, { gas }),
      given: lotOf(mass, site, createRandom(3), false, false, orbit, gas),
    };
  };
  const close = lotAt(0.1, 4, 0.03);
  assert.equal(close.formed.gas, 0);
  assert.equal(close.given.gas, 0.03);
  const temperate = lotAt(1, 1, 1e-3);
  assert.ok(temperate.formed.gas > 0 && temperate.formed.gas < 1e-3, `${temperate.formed.gas}`);
  const giant = lotAt(5, 300, 0.9);
  within(giant.formed.gas / 0.9, [1 - 1e-6, 1], "a giant keeps its gas");
  assert.deepEqual(
    [close.formed.damp, close.formed.metal, close.formed.beyond],
    [close.given.damp, close.given.metal, close.given.beyond],
  );
});

test("a growing body under 3 Earths holds a thin envelope, and all of it once whole", () => {
  const sun = kindled(SUN_MASS, 4.6 * GIGAYEAR, createRandom(7));
  const orbit = 0.1 * ASTRONOMICAL_UNIT;
  const site: Site = {
    star: sun,
    distance: orbit,
    around: sun,
    orbit,
    lent: 0,
    stretch: 0,
    tied: false,
    detail: 1,
    past: null,
  };
  const mass = 2 * EARTH_MASS;
  const share = envelopeOf(mass) / mass;
  const given = lotOf(mass, site, createRandom(3), false, false, orbit, share);
  const growing = shaped(given, site, 0.5);
  assert.ok(Number.isFinite(growing.radius), `${growing.radius}`);
  assert.ok(growing.gas > 0 && growing.gas < given.gas, `${growing.gas} ${given.gas}`);
  const whole = shaped(given, site);
  within((whole.gas * whole.mass) / (share * mass), [1 - 1e-12, 1 + 1e-12], "envelope once whole");
});

const SUN_STAR = { mass: SUN_MASS, heat: G2V, glow: SUN_GLOW, iron: 0 };
const giantsFor = (star: typeof SUN_STAR, count = STARS) =>
  Array.from({ length: count }, (_, world) => giantsOf(star, world, 0));
const sunGiants = giantsFor(SUN_STAR);
const giantsPerHundred = (keep: (giant: Giant) => boolean, draws = sunGiants) =>
  (100 * draws.reduce((sum, { giants }) => sum + giants.filter(keep).length, 0)) / draws.length;
const inAu = (giant: Giant, low: number, high: number) =>
  giant.orbit >= low * ASTRONOMICAL_UNIT && giant.orbit < high * ASTRONOMICAL_UNIT;
const giantEarths = (giant: Giant) => giant.mass / EARTH_MASS;

test("giants round a Sun lie by the broken power law of Fulton and others 2021", () => {
  within(
    giantsPerHundred((giant) => inAu(giant, GIANT_ORBITS.from, GIANT_ORBITS.fit)),
    [33.5 * 0.95, 33.5 * 1.05],
    "giants of 30 to 6000 Earths a hundred stars from 0.03 to 30.7 AU, their figure 2 summed",
  );
  within(
    giantsPerHundred((giant) => inAu(giant, 2, 8)),
    [14.1 - 1.8, 14.1 + 2],
    "2 to 8 AU",
  );
  within(
    giantsPerHundred((giant) => inAu(giant, 8, 32)),
    [8.9 - 2.4, 8.9 + 3],
    "8 to 32 AU",
  );
  within(
    giantsPerHundred((giant) => inAu(giant, 1, 3)) /
      giantsPerHundred((giant) => inAu(giant, 0.1, 0.3)),
    [2, 4],
    "1 to 3 AU over 0.1 to 0.3 AU, their section 4.1",
  );
  const carried = sunGiants.flatMap(({ giants }) => giants);
  assert.ok(
    carried.every((giant) => giant.carried === giant.orbit > GIANT_ORBITS.fit * ASTRONOMICAL_UNIT),
  );
  assert.ok(carried.every((giant) => giant.orbit < GIANT_ORBITS.reach * ASTRONOMICAL_UNIT));
});

test("their masses are flat in ln M to 949 Earths and fall beyond as figure 6", () => {
  const edges = [GIANT_MASSES[0], 94.9, 300, GIANT_MASSES[1], 3000];
  const bins = edges
    .slice(1)
    .map((most, at) =>
      giantsPerHundred(
        (giant) =>
          inAu(giant, 1, 5) && giantEarths(giant) >= edges[at] && giantEarths(giant) < most,
      ),
    );
  const level = (bins[0] + bins[1] + bins[2]) / 3;
  for (const bin of bins.slice(0, 3)) {
    within(bin / level, [0.92, 1.08], "a flat bin under 949 Earths");
  }
  within(
    bins[3] / level / (MASS_BINS[3] / ((MASS_BINS[0] + MASS_BINS[1] + MASS_BINS[2]) / 3)),
    [0.85, 1.15],
    "949 to 3000 Earths against figure 6",
  );
  assert.ok(
    sunGiants.every(({ giants }) => giants.every((giant) => giantEarths(giant) <= GIANT_MASSES[2])),
  );
});

test("stretches of giants follow the Beta law of Kipping 2013", () => {
  const stretches = sunGiants.flatMap(({ giants }) => giants.map(({ stretch }) => stretch));
  within(
    stretches.reduce((sum, one) => sum + one, 0) / stretches.length,
    [0.2, 0.245],
    "mean 0.222",
  );
  assert.ok(stretches.every((stretch) => stretch >= 0 && stretch < 1));
});

test("the share Johnson and others 2010 count follows their fit in mass and iron", () => {
  const counted = (suns: number, iron: number) => {
    const mass = suns * SUN_MASS;
    const { glow, heat } = kindled(mass, 2 * GIGAYEAR, createRandom(7));
    const star = { mass, heat, glow, iron };
    return giantRateOf(star) * countedShareOf(mass, glow);
  };
  const sun = counted(1, 0);
  const [power, iron] = JOHNSON_POWERS;
  for (const suns of [0.2, 0.4, 1.6]) {
    within(counted(suns, 0) / sun / suns ** power, [1 - 1e-9, 1 + 1e-9], `${suns} Suns`);
  }
  within(counted(1, 0.3) / sun / 10 ** (0.3 * iron), [1 - 1e-9, 1 + 1e-9], "iron 0.3");
  const draws = giantsFor(SUN_STAR);
  const pull = (giant: Giant) =>
    (giant.mass / SUN_MASS) * Math.sqrt((GRAVITY * SUN_MASS) / giant.orbit);
  within(
    giantsPerHundred(
      (giant) =>
        giant.orbit < JOHNSON_COUNT.within * ASTRONOMICAL_UNIT && pull(giant) > JOHNSON_COUNT.pull,
      draws,
    ) / 100,
    [sun * 0.95, sun * 1.05],
    "drawn against counted round a Sun",
  );
  within(sun, [0.065 / 2, 0.065 * 2], "against their 6.5 percent round 0.7 to 1.3 Suns");
});

test("giants fall past 1.68 Suns as Wolthoff and others 2022, contested, and say what they rest on", () => {
  const [middle, width] = WOLTHOFF_BELL;
  within(starFactorOf(middle) / middle, [1 - 1e-12, 1 + 1e-12], "joined at the peak");
  within(
    starFactorOf(2) / (middle * Math.exp(-0.5 * ((2 - middle) / width) ** 2)),
    [1 - 1e-12, 1 + 1e-12],
    "their equation 6",
  );
  const grounded = (suns: number, iron = 0) =>
    giantGroundsOf({ mass: suns * SUN_MASS, heat: G2V, iron });
  assert.deepEqual(
    [0.1, 1, 2, 3.5].map((suns) => grounded(suns).star),
    ["carried", "fit", "contested", "carried"],
  );
  assert.deepEqual(
    [-0.7, 0, 0.6].map((iron) => grounded(1, iron).iron),
    ["carried", "fit", "carried"],
  );
  within(
    giantRateOf({ ...SUN_STAR, companion: 10 * ASTRONOMICAL_UNIT }) / giantRateOf(SUN_STAR),
    [0.15 - 1e-9, 0.15 + 1e-9],
    "S_bin at 10 AU",
  );
});

test("neighbouring giants stay apart, drawn again from fixed streams, and counted", () => {
  const heavy = { mass: 2 * SUN_MASS, heat: 9000, glow: 16 * SUN_GLOW, iron: 0.3 };
  const draws = giantsFor(heavy, 4000);
  assert.ok(draws.some(({ giants }) => giants.length >= 3));
  assert.ok(draws.some(({ redrawn }) => redrawn > 0));
  for (const { giants } of draws) {
    for (const [at, outer] of giants.slice(1).entries()) {
      assert.ok(staysApart(giants[at], outer, heavy.mass));
    }
  }
  const again = giantsFor(heavy, 200);
  assert.deepEqual(again, draws.slice(0, 200));
  assert.notDeepEqual(giantsOf(heavy, 7, 0), giantsOf(heavy, 7, 1));
});

test("the inner layer drawn under a mass leaves those planets out and tests only the rest", () => {
  const star = { mass: SUN_MASS, heat: G2V, glow: SUN_GLOW };
  const least = GIANT_MASSES[0] * EARTH_MASS;
  const draws = Array.from({ length: 2000 }, (_, world) => ({
    whole: innerOf(star, world, 0),
    under: innerAmongOf(star, [], world, 0, least),
  }));
  assert.ok(draws.some(({ whole }) => whole.planets.some(({ mass }) => mass >= least)));
  for (const { whole, under } of draws) {
    assert.deepEqual(
      under.planets,
      whole.planets.filter(({ mass }) => mass < least),
    );
  }
});

test("giants drawn beside other bodies stay apart from their neighbours among them", () => {
  const star = { mass: 0.4 * SUN_MASS, heat: 3500, glow: 0.025 * SUN_GLOW };
  const others: Orbiting[] = [0.3, 0.6, 1.2, 2.4, 4.8].map((orbit) => ({
    mass: 0.3 * EARTH_MASS,
    orbit: orbit * ASTRONOMICAL_UNIT,
    stretch: 0.05,
    lean: 0.02,
    node: orbit,
  }));
  const draws = Array.from({ length: 4000 }, (_, world) => giantsOf(star, world, 0, others));
  const free = Array.from({ length: 4000 }, (_, world) => giantsOf(star, world, 0));
  assert.ok(draws.some(({ crowded }) => crowded > 0));
  assert.ok(free.every(({ crowded }) => crowded === 0));
  for (const { giants } of draws) {
    const all = [...giants, ...others].sort((one, two) => one.orbit - two.orbit);
    for (const [at, outer] of all.slice(1).entries()) {
      const pair = [all[at], outer];
      if (pair.some((body) => giants.includes(body as Giant))) {
        assert.ok(staysApart(all[at], outer, star.mass));
      }
    }
  }
  assert.deepEqual(giantsOf(star, 9, 0, others), draws[9]);
});

const MEASURED_DRAWS = 10000;
const MONTET = { suns: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6], share: 0.065, error: 0.03, reach: 20 };
const BRYANT = { suns: [0.174, 0.34, 0.565], rate: 0.00194, error: 0.00072, days: [1, 10] };
const JOHNSON_BINS = [
  { suns: 0.4, share: 0.025, error: 0.009 },
  { suns: 1.6, share: 0.11, error: 0.02 },
];
const JOHNSON_SUN = { share: 0.065, error: 0.007 };
const WOLTHOFF = { share: 0.128, error: 0.027, days: [89, 3168], least: 0.8 };

const starAt = (suns: number) => {
  const mass = suns * SUN_MASS;
  const { glow, heat } = kindled(mass, 0.3 * GIGAYEAR, createRandom(7));
  return { mass, heat, glow, iron: 0 };
};
const measuredFor = (suns: number) =>
  Array.from({ length: MEASURED_DRAWS }, (_, world) => giantsOf(starAt(suns), world, 0, [], "au"));
const hostingOf = (draws: GiantDraw[], keep: (giant: Giant) => boolean) =>
  draws.filter(({ giants }) => giants.some(keep)).length / draws.length;
const daysOf = (giant: Giant, mass: number) =>
  (2 * Math.PI * Math.sqrt(giant.orbit ** 3 / (GRAVITY * mass))) / DAY;
const pullOf = (giant: Giant, mass: number) =>
  (giant.mass / mass) * Math.sqrt((GRAVITY * mass) / giant.orbit);

test("in the empirical layout giants lie in AU round every star, and in the process layout where it gives the Sun's light", () => {
  for (let world = 0; world < 2000; world++) {
    assert.deepEqual(giantsOf(SUN_STAR, world, 0, [], "au"), giantsOf(SUN_STAR, world, 0));
  }
  for (const suns of [0.3, 2]) {
    const star = starAt(suns);
    const lit = Math.sqrt(star.glow / SUN_GLOW) * ASTRONOMICAL_UNIT;
    const [measured, light] = (["au", "light"] as const).map((scale) =>
      Array.from({ length: 2000 }, (_, world) => giantsOf(star, world, 0, [], scale)).flatMap(
        ({ giants }) => giants,
      ),
    );
    assert.ok(measured.length > 0 && light.length > 0, `${suns} Suns`);
    assert.ok(
      measured.every(
        ({ orbit, carried }) =>
          orbit >= GIANT_ORBITS.from * ASTRONOMICAL_UNIT * (1 - 1e-12) &&
          orbit < GIANT_ORBITS.reach * ASTRONOMICAL_UNIT &&
          carried === orbit > GIANT_ORBITS.fit * ASTRONOMICAL_UNIT,
      ),
      `${suns} Suns in AU`,
    );
    assert.ok(
      light.every(
        ({ orbit, carried }) =>
          orbit >= GIANT_ORBITS.from * lit * (1 - 1e-12) &&
          orbit < GIANT_ORBITS.reach * lit &&
          carried === orbit > GIANT_ORBITS.fit * lit * (1 + 1e-12),
      ),
      `${suns} Suns by light`,
    );
  }
  const counted = (suns: number) => {
    const star = starAt(suns);
    return giantRateOf(star, "au") * countedShareOf(star.mass, star.glow, "au");
  };
  const sun = counted(1);
  for (const suns of [0.2, 0.4, 1.6]) {
    within(counted(suns) / sun / suns ** JOHNSON_POWERS[0], [1 - 1e-9, 1 + 1e-9], `${suns} Suns`);
  }
});

test("the empirical giants of M dwarfs meet Montet and others 2014 and the hot ones Bryant and others 2023", () => {
  const montet =
    MONTET.suns
      .map((suns) =>
        hostingOf(
          measuredFor(suns),
          (giant) =>
            giant.mass >= JUPITER_MASS &&
            giant.mass < 13 * JUPITER_MASS &&
            giant.orbit < MONTET.reach * ASTRONOMICAL_UNIT,
        ),
      )
      .reduce((sum, share) => sum + share, 0) / MONTET.suns.length;
  within(
    montet,
    [MONTET.share - MONTET.error, MONTET.share + MONTET.error],
    "stars of 0.1 to 0.6 Suns with a body of 1 to 13 Jupiters inside 20 AU, their section 4.1",
  );
  const hot =
    BRYANT.suns
      .map((suns) => {
        const mass = suns * SUN_MASS;
        const draws = measuredFor(suns);
        return (
          draws.reduce(
            (sum, { giants }) =>
              sum +
              giants.filter((giant) => {
                const days = daysOf(giant, mass);
                return days >= BRYANT.days[0] && days <= BRYANT.days[1];
              }).length,
            0,
          ) / draws.length
        );
      })
      .reduce((sum, rate) => sum + rate, 0) / BRYANT.suns.length;
  within(
    hot,
    [BRYANT.rate - BRYANT.error, BRYANT.rate + BRYANT.error],
    "giants of 30 Earths or more on orbits of 1 to 10 days round 0.088 to 0.71 Suns, their table 4, the middles of its three bins",
  );
});

test("the empirical giants keep the rise of Johnson and others 2010 and the peak of Wolthoff and others 2022", () => {
  const johnsonOf = (suns: number) =>
    hostingOf(
      measuredFor(suns),
      (giant) =>
        giant.orbit < JOHNSON_COUNT.within * ASTRONOMICAL_UNIT &&
        pullOf(giant, suns * SUN_MASS) > JOHNSON_COUNT.pull,
    );
  const sun = johnsonOf(1);
  for (const { suns, share, error } of JOHNSON_BINS) {
    const theirs = share / JOHNSON_SUN.share;
    const spread =
      theirs * Math.sqrt((error / share) ** 2 + (JOHNSON_SUN.error / JOHNSON_SUN.share) ** 2);
    within(johnsonOf(suns) / sun, [theirs - spread, theirs + spread], `${suns} Suns over a Sun`);
  }
  const [middle] = WOLTHOFF_BELL;
  const peak = hostingOf(measuredFor(middle), (giant) => {
    const days = daysOf(giant, middle * SUN_MASS);
    return (
      giant.mass >= WOLTHOFF.least * JUPITER_MASS &&
      days >= WOLTHOFF.days[0] &&
      days <= WOLTHOFF.days[1]
    );
  });
  within(
    peak,
    [WOLTHOFF.share - WOLTHOFF.error, WOLTHOFF.share + WOLTHOFF.error],
    "a giant of 0.8 Jupiters or more at 89 to 3168 days at 1.68 Suns, their equation 6",
  );
});

test("free planets follow Sumi and others 2023, their equation 15, in each power of ten of mass", () => {
  const [least, most] = FREE_SUNS.map((suns) => suns * SUN_MASS);
  const { edges } = freeOf(0, 0);
  assert.deepEqual(
    edges.map((edge) => Number((edge / EARTH_MASS).toPrecision(3))),
    [0.333, 1, 10, 100, 1000, 6660],
  );
  within(freeRateOf(least, most), [20.5, 21.5], "their 21 a star from 0.33 to 6660 Earths");
  const { level, pivot, power } = FREE_LAW;
  const step = 1e-4;
  const at = pivot * EARTH_MASS;
  within(
    freeRateOf(at * 10 ** (-step / 2), at * 10 ** (step / 2)) / step,
    [level * (1 - 1e-6), level * (1 + 1e-6)],
    "their 2.18 a dex at 8 Earths",
  );
  const worlds = 4000;
  const draws = Array.from({ length: worlds }, (_, world) => freeOf(world, 0));
  for (const [dex, low] of edges.slice(0, -1).entries()) {
    const rate = freeRateOf(low, edges[dex + 1]);
    const drawn = draws.reduce(
      (sum, { planets }) =>
        sum + planets.filter(({ mass }) => freeDexOf(mass, edges) === dex).length,
      0,
    );
    const wanted = draws.reduce((sum, draw) => sum + draw.wanted[dex], 0);
    assert.equal(drawn, wanted);
    const spread = 4 * Math.sqrt(rate / worlds);
    within(drawn / worlds, [rate - spread, rate + spread], `free planets in dex ${dex}`);
  }
  const jupiters = [0.3, 3].map((share) => share * JUPITER_MASS);
  const rate = freeRateOf(jupiters[0], jupiters[1]);
  within(
    rate,
    [0.07, 0.09],
    "Sumi's law at 0.3 to 3 Jupiters, under the 0.25 of Mróz and others 2017",
  );
  const heavy = draws.reduce(
    (sum, { planets }) =>
      sum + planets.filter(({ mass }) => mass >= jupiters[0] && mass <= jupiters[1]).length,
    0,
  );
  const spread = 4 * Math.sqrt(rate / worlds);
  within(heavy / worlds, [rate - spread, rate + spread], "drawn at 0.3 to 3 Jupiters");
  const slope = (() => {
    const masses = draws.flatMap(({ planets }) => planets.map(({ mass }) => mass));
    const mean = masses.reduce((sum, mass) => sum + Math.log(mass / least), 0) / masses.length;
    const span = Math.log(most / least);
    let [low, high] = [0.01, 3];
    for (let round = 0; round < 60; round++) {
      const middle = (low + high) / 2;
      const expected = 1 / middle - span / (Math.exp(middle * span) - 1);
      [low, high] = expected > mean ? [middle, high] : [low, middle];
    }
    return (low + high) / 2;
  })();
  within(slope, [power - 0.03, power + 0.03], "their power 0.96 in dN/dlog M");
  assert.deepEqual(freeOf(9, 0), draws[9]);
  assert.notDeepEqual(freeOf(9, 0), freeOf(9, 1));
  assert.ok(draws.every(({ planets }) => planets.every(({ free }) => free)));
});

test("free planets fill only what the planets thrown out and the bodies beyond 10 AU leave", () => {
  const alone = freeOf(7, 0);
  const wide = FREE_WIDE * ASTRONOMICAL_UNIT;
  const filled = freeOf(
    7,
    0,
    [0.5, 0.6, 300, 0.1].map((earths) => earths * EARTH_MASS),
    [
      { mass: 20 * EARTH_MASS, orbit: 2 * wide },
      { mass: 20 * EARTH_MASS, orbit: 0.5 * wide },
      ...Array.from({ length: 5 }, () => ({ mass: 3000 * EARTH_MASS, orbit: 3 * wide })),
    ],
  );
  assert.deepEqual(filled.present, [2, 0, 1, 1, 5]);
  assert.deepEqual(filled.wanted, alone.wanted);
  const { edges } = alone;
  for (const [dex, wanted] of alone.wanted.entries()) {
    const ownOf = (draw: typeof alone) =>
      draw.planets.filter(({ mass }) => freeDexOf(mass, edges) === dex).map(({ mass }) => mass);
    const own = ownOf(alone);
    assert.equal(own.length, wanted);
    assert.deepEqual(ownOf(filled), own.slice(filled.present[dex]));
  }
});

test("neighbours of the Solar System stay apart, and Neptune and Pluto by their resonance alone", () => {
  const orbits: Record<string, Oval> = Object.fromEntries(
    (
      [
        ["Mercury", 0.0553, 0.387, 0.206],
        ["Venus", 0.815, 0.723, 0.007],
        ["Earth", 1, 1, 0.017],
        ["Mars", 0.107, 1.524, 0.093],
        ["Vesta", 4.34e-5, 2.362, 0.089],
        ["Ceres", 1.57e-4, 2.766, 0.079],
        ["Hygiea", 1.4e-5, 3.14, 0.112],
        ["Jupiter", 317.8, 5.203, 0.048],
        ["Saturn", 95.2, 9.58, 0.054],
        ["Uranus", 14.5, 19.2, 0.047],
        ["Neptune", 17.15, 30.07, 0.009],
        ["Pluto", 2.18e-3, 39.5, 0.249],
        ["Quaoar", 2e-4, 43.7, 0.041],
        ["Makemake", 5e-4, 45.4, 0.161],
        ["Eris", 2.8e-3, 67.9, 0.437],
      ] as const
    ).map(([name, mass, orbit, stretch]) => [
      name,
      {
        mass: mass * EARTH_MASS,
        orbit: orbit * ASTRONOMICAL_UNIT,
        stretch,
      },
    ]),
  );
  const pairs = [
    ["Mercury", "Venus"],
    ["Venus", "Earth"],
    ["Earth", "Mars"],
    ["Mars", "Vesta"],
    ["Mars", "Ceres"],
    ["Mars", "Hygiea"],
    ["Mars", "Jupiter"],
    ["Vesta", "Jupiter"],
    ["Ceres", "Jupiter"],
    ["Hygiea", "Jupiter"],
    ["Jupiter", "Saturn"],
    ["Saturn", "Uranus"],
    ["Uranus", "Neptune"],
    ["Neptune", "Quaoar"],
    ["Neptune", "Makemake"],
    ["Neptune", "Eris"],
  ];
  for (const [inner, outer] of pairs) {
    assert.ok(staysApart(orbits[inner], orbits[outer], SUN_MASS), `${inner} and ${outer}`);
  }
  assert.ok(!staysApart(orbits.Neptune, orbits.Pluto, SUN_MASS));
});
