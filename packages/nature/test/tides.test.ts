import assert from "node:assert/strict";
import { test } from "node:test";
import { leftOf, spreadOf } from "../src/disks.ts";
import { radiusThen } from "../src/drafts.ts";
import { bulgingOf } from "../src/interior.ts";
import { stageAt } from "../src/momentum.ts";
import {
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  GRAVITY,
  HOUR,
  JUPITER_MASS,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { pasts, stagesOf } from "../src/stages.ts";
import {
  aloneOf,
  type Bearer,
  bulgeAt,
  chainOf,
  chains,
  cycleOf,
  type Damping,
  dayOf,
  fateOf,
  GATHERED,
  orbitAt,
  type Path,
  pathOf,
  pullOf,
  type Rider,
  shownOf,
  spentOf,
  syncOf,
  type Turner,
  tidedBy,
  tidedStages,
  tornAt,
  trainOf,
  yieldOf,
} from "../src/tides.ts";
import type { Physics } from "../src/types.ts";
import type { Then } from "../src/water.ts";

const MYR = 1e6 * YEAR;
const NEVER = Number.POSITIVE_INFINITY;

const mars: Turner = {
  mass: 6.417e23,
  radius: 3.39e6,
  day: 88643,
  ice: 0,
  tide: null,
  turning: 0.364,
};
const earth: Turner = {
  mass: EARTH_MASS,
  radius: EARTH_RADIUS,
  day: 86164,
  ice: 0,
  tide: null,
  turning: 0.331,
};
const JUPITER_YIELD = 1.1e-5;
const jupiter: Turner = {
  mass: JUPITER_MASS,
  radius: 6.99e7,
  day: 9.93 * HOUR,
  ice: 0,
  tide: JUPITER_YIELD,
  turning: 0.25,
};

const bearerOf = (host: Turner, tied = NEVER, far = 300 * host.radius): Bearer => ({
  stages: [{ from: 0, mass: host.mass, radius: host.radius, ice: host.ice }],
  born: 0,
  day: host.day,
  bid: NEVER,
  tide: host.tide,
  turning: host.turning,
  tied,
  hold: far,
  rest: 1,
  edge: 1.1,
});

const riderOf = (mass: number, orbit: number, grain: number, led = false): Rider => ({
  mass,
  orbit,
  born: 0,
  stretch: 0,
  grain,
  far: NEVER,
  led,
  seed: 0,
  regular: false,
  damping: null,
});

const swingAt = (bearer: Bearer, path: Path, time: number) => {
  const { mass } = bearer.stages[stageAt(bearer, time)];
  const moon = path.rider.mass;
  return (
    ((moon * mass) / (mass + moon)) *
    Math.sqrt(GRAVITY * (mass + moon) * orbitAt(bearer, path, time))
  );
};

const tornOf = (host: Turner, grain: number) =>
  tornAt(host.radius, host.mass / ((4 / 3) * Math.PI * host.radius ** 3), grain);

test("a moon that circles faster than its planet turns is drawn down and torn", () => {
  const phobos = riderOf(1.07e16, 9.376e6, 1860);
  const bearer = bearerOf(mars);
  const path = pathOf(bearer, phobos);
  const torn = tornOf(mars, 1860);
  assert.ok(phobos.orbit < syncOf(mars.mass, mars.day));
  assert.ok(torn > 1.5 * mars.radius && torn < 2 * mars.radius);
  const soon = fateOf(bearer, path, 10 * MYR);
  assert.ok(!soon.fell && soon.orbit < phobos.orbit && soon.orbit > 0.9 * phobos.orbit);
  assert.ok(!fateOf(bearer, path, 20 * MYR).fell);
  assert.ok(fateOf(bearer, path, 50 * MYR).fell);
  const steps = [0, 5, 10, 15, 20].map((age) => fateOf(bearer, path, age * MYR).orbit);
  assert.ok(steps.every((orbit, at) => at === 0 || orbit < steps[at - 1]));
  assert.ok(steps[3] - steps[4] > steps[0] - steps[1]);
});

test("a small moon beyond that orbit hardly moves", () => {
  const deimos = riderOf(1.5e15, 2.346e7, 1500);
  assert.ok(deimos.orbit > syncOf(mars.mass, mars.day));
  const bearer = bearerOf(mars);
  const late = fateOf(bearer, pathOf(bearer, deimos), 4.5 * GIGAYEAR);
  assert.ok(!late.fell && late.orbit >= deimos.orbit && late.orbit < 1.01 * deimos.orbit);
});

test("a heavy moon was nearer once, and its planet turned faster", () => {
  const today = 3.844e8;
  const mass = 7.35e22;
  const now = 4.5 * GIGAYEAR;
  const born = (today ** 6.5 - pullOf(earth, mass) * now) ** (1 / 6.5);
  assert.ok(born > 10 * earth.radius, `${born / earth.radius}`);
  const late = bearerOf(earth);
  const moon = riderOf(mass, born, 3340, true);
  let [short, long] = [HOUR, earth.day];
  for (let step = 0; step < 60; step++) {
    const middle = (short + long) / 2;
    const { spin } = pathOf({ ...late, day: middle }, moon);
    [short, long] = dayOf(spin, now) < earth.day ? [middle, long] : [short, middle];
  }
  const bearer = { ...late, day: long };
  const path = pathOf(bearer, moon);
  const then = fateOf(bearer, path, now);
  assert.ok(Math.abs(then.orbit / today - 1) < 1e-9, `${then.orbit}`);
  const dayAt = (time: number) => dayOf(path.spin, time);
  assert.ok(Math.abs(dayAt(now) / earth.day - 1) < 1e-9, `${dayAt(now)}`);
  const once = fateOf(bearer, path, 0.5 * GIGAYEAR);
  assert.ok(once.orbit < today && once.orbit > 40 * earth.radius, `${once.orbit}`);
  const soon = dayAt(0.5 * GIGAYEAR);
  assert.ok(soon < earth.day && soon > 10 * HOUR, `${soon / HOUR}`);
  const totalAt = (time: number) => path.spin.store(time) + swingAt(bearer, path, time);
  for (let time = 0; time <= 13 * GIGAYEAR; time += 0.5 * GIGAYEAR) {
    assert.ok(Math.abs(totalAt(time) / totalAt(now) - 1) < 1e-9, `${time / GIGAYEAR}`);
  }
  const later = fateOf(bearer, path, 9 * GIGAYEAR);
  assert.ok(later.orbit > today && dayAt(9 * GIGAYEAR) > earth.day);
});

test("a moon as heavy as its planet can carry comes to hold the planet's face", () => {
  const pluto: Turner = {
    mass: 1.303e22,
    radius: 1.188e6,
    day: 6 * HOUR,
    ice: 0.3,
    tide: null,
    turning: 0.3,
  };
  const charon = riderOf(1.586e21, 8 * pluto.radius, 1700, true);
  const bearer = bearerOf(pluto);
  const path = pathOf(bearer, charon);
  const late = fateOf(bearer, path, 4 * GIGAYEAR);
  assert.ok(late.held && !late.fell);
  assert.ok(late.orbit > charon.orbit && late.orbit < 30 * pluto.radius, `${late.orbit}`);
  const month = yearOf(late.orbit, pluto.mass + charon.mass);
  const day = dayOf(path.spin, 4 * GIGAYEAR);
  assert.ok(Math.abs(day / month - 1) < 1e-6, `${day / month}`);
  const early = fateOf(bearer, path, 1e3 * YEAR);
  assert.ok(!early.held && early.orbit < late.orbit && dayOf(path.spin, 1e3 * YEAR) < day);
});

test("a planet held by its star loses the moons that are heavy or near", () => {
  const heavy = riderOf(0.012 * EARTH_MASS, 30 * EARTH_RADIUS, 3000);
  const light = riderOf(1e-5 * EARTH_MASS, 60 * EARTH_RADIUS, 3000);
  const held = bearerOf(earth, 0);
  assert.ok(fateOf(held, pathOf(held, heavy), GIGAYEAR).fell);
  assert.ok(!fateOf(held, pathOf(held, light), 10 * GIGAYEAR).fell);
  const later = bearerOf(earth, GIGAYEAR);
  const path = pathOf(later, { ...heavy, led: true });
  const free = fateOf(later, path, 0.5 * GIGAYEAR);
  assert.ok(!free.fell && free.orbit > heavy.orbit);
  const bound = fateOf(later, path, GIGAYEAR);
  assert.ok(!bound.fell && bound.orbit < free.orbit);
  assert.ok(fateOf(later, path, 9 * GIGAYEAR).fell);
});

test("a giant keeps its small inner moons and in time drops a large one", () => {
  const bearer = bearerOf(jupiter);
  const metis = riderOf(3.6e16, 1.28e8, 1000);
  const kept = fateOf(bearer, pathOf(bearer, metis), 10 * GIGAYEAR);
  assert.ok(metis.orbit < syncOf(jupiter.mass, jupiter.day));
  assert.ok(!kept.fell && kept.orbit > 0.99 * metis.orbit);
  const large = pathOf(bearer, riderOf(1e20, 2 * jupiter.radius, 1000));
  assert.ok(!fateOf(bearer, large, 0.2 * GIGAYEAR).fell);
  assert.ok(fateOf(bearer, large, 0.5 * GIGAYEAR).fell);
});

test("a dense moon reaches a light planet whole", () => {
  assert.equal(tornAt(7e7, 700, 3000), 1.02 * 7e7);
  assert.ok(tornAt(7e7, 1300, 1000) > 1.5 * 7e7);
});

test("a large rocky body gives way to a tide more than a small one or a giant", () => {
  const moon: Turner = {
    mass: 7.35e22,
    radius: 1.737e6,
    day: 2.36e6,
    ice: 0,
    tide: null,
    turning: 0.393,
  };
  const icy: Turner = { ...moon, ice: 1 };
  assert.ok(yieldOf(mars) > 1e-3 && yieldOf(mars) < 2.5e-3, `${yieldOf(mars)}`);
  assert.ok(yieldOf(moon) > 2e-4 && yieldOf(moon) < 8e-4, `${yieldOf(moon)}`);
  assert.ok(yieldOf(earth) > yieldOf(mars) && yieldOf(earth) <= 4e-3);
  assert.ok(yieldOf(icy) > 3 * yieldOf(moon));
  assert.ok(yieldOf(jupiter) < 0.1 * yieldOf(moon) && yieldOf(jupiter) > 1e-5);
});

const yielding =
  (radius: number, loss: number): Damping =>
  (orbit, host) =>
    (10.5 * loss * GRAVITY * host ** 2 * radius ** 5 * Math.sqrt((GRAVITY * host) / orbit ** 3)) /
    orbit ** 6;

const moonOf = (
  mass: number,
  radius: number,
  orbit: number,
  loss: number,
  seed: number,
  regular = true,
): Rider => ({
  ...riderOf(mass, orbit, mass / ((4 / 3) * Math.PI * radius ** 3)),
  stretch: 0.005,
  seed,
  regular,
  damping: yielding(radius, loss),
});

const ratioAt = (bearer: Bearer, paths: Path[], inner: number, outer: number, time: number) =>
  (fateOf(bearer, paths[outer], time).orbit / fateOf(bearer, paths[inner], time).orbit) ** 1.5;

test("moons that close in on each other are caught as Io, Europa and Ganymede were, two to one twice, each held oval", () => {
  const bearer = bearerOf(jupiter, NEVER, 5e10);
  const riders = [
    moonOf(8.93e22, 1.8216e6, 0.8 * 4.217e8, 0.015, 1),
    moonOf(4.8e22, 1.5608e6, 0.94 * 6.709e8, 0.01, 2),
    moonOf(1.4819e23, 2.6312e6, 1.0704e9, 0.004, 3),
  ];
  const { paths, locks, at } = trainOf(bearer, riders);
  assert.equal(locks.length, 2);
  const [first, second] = locks;
  assert.ok(first.inner === riders[0] && first.outer === riders[1], "Io catches Europa");
  assert.ok(second.inner === riders[1] && second.outer === riders[2], "then Ganymede");
  assert.ok(first.from < second.from && second.from < 4.5 * GIGAYEAR);
  for (const lock of locks) {
    assert.deepEqual([lock.step.fast, lock.step.slow, lock.to], [2, 1, NEVER]);
  }
  const now = 4.5 * GIGAYEAR;
  for (const [inner, outer] of [
    [0, 1],
    [1, 2],
  ]) {
    const ratio = ratioAt(bearer, paths, inner, outer, now);
    assert.ok(ratio > 2 && ratio < 2.05, `${inner} and ${outer} at ${ratio}`);
    assert.ok(Math.abs(ratioAt(bearer, paths, inner, outer, 2 * GIGAYEAR) / ratio - 1) < 1e-9);
  }
  assert.ok(fateOf(bearer, paths[2], now).orbit > fateOf(bearer, paths[2], 2 * GIGAYEAR).orbit);
  const bonds = at(now);
  assert.equal(bonds.length, 2);
  assert.ok(bonds.every((bond) => bond.heat > 1e12 && bond.forced > 0));
  const [io, europa, ganymede] = paths.map((path) => path.forced(now));
  assert.ok(io > 0.001 && io < 0.01, `Io ${io}`);
  assert.ok(europa > io && ganymede > 0 && ganymede < io, `Europa ${europa}, Ganymede ${ganymede}`);
  const group = bonds.reduce((sum, bond) => sum + bond.heat, 0);
  assert.ok(paths.every((path) => Math.abs(path.heat(now) / group - 1) < 1e-9));
  const rests = paths.map((path) => path.rest(now));
  assert.ok(rests[1] > rests[0] && rests[2] > rests[1], `Io sheds the most: ${rests}`);
});

test("moons that draw apart are never caught, and moons that cannot be caught keep five and a quarter Hill radii", () => {
  const bearer = bearerOf(jupiter, NEVER, 5e10);
  const parting = [
    moonOf(1e20, 3e5, 4e8, 0.01, 1),
    moonOf(1.5e23, 2.6e6, 4e8 * 2.4 ** (2 / 3), 0.01, 2),
  ];
  const apart = trainOf(bearer, parting);
  assert.equal(apart.locks.length, 0);
  assert.ok(
    ratioAt(bearer, apart.paths, 0, 1, 4 * GIGAYEAR) > ratioAt(bearer, apart.paths, 0, 1, 0),
  );
  const strays = [
    moonOf(8.9e22, 1.8e6, 0.8 * 4.2e8, 0.015, 1, false),
    moonOf(1e20, 3e5, 4.2e8, 0.01, 2, false),
  ];
  const { paths, locks } = trainOf(bearer, strays);
  assert.equal(locks.length, 0);
  const late = 4 * GIGAYEAR;
  const [inner, outer] = paths.map((path) => fateOf(bearer, path, late).orbit);
  const wedge = 2.625 * Math.cbrt((strays[0].mass + strays[1].mass) / (3 * jupiter.mass));
  const clear = (1 + 0.005 + wedge) / (1 - 0.005 - wedge);
  assert.ok(Math.abs(outer / inner / clear - 1) < 1e-6, `${outer / inner} against ${clear}`);
  const [near, far] = strays.map(({ mass, orbit }) => ({ mass, level: orbit ** 6.5 }));
  const [slow, fast] = [far.mass, near.mass].map((mass) => pullOf(jupiter, mass));
  const step = clear ** 6.5;
  const met = (far.level - step * near.level) / (step * fast - slow);
  const pulled = near.mass ** 2 + far.mass ** 2 / clear ** 6;
  const swung = near.mass + far.mass * Math.sqrt(clear);
  const shared = near.level + fast * met + pullOf(jupiter, pulled / swung) * (late - met);
  assert.ok(met > 0 && met < late, `${met / GIGAYEAR}`);
  assert.ok(Math.abs(inner / shared ** (1 / 6.5) - 1) < 1e-9, "the two share their momentum");
});

const PRESSED_BEARER: Bearer = {
  ...bearerOf({ ...earth, mass: 2e25, radius: 1.2e7, day: 12 * HOUR }, NEVER, 1.2e10),
  rest: 0.36,
  edge: 0.4,
};
const pressedMoon = (mass: number, orbit: number, stretch: number, born: number): Rider => ({
  ...riderOf(mass, orbit, 1900),
  stretch,
  born: born * MYR,
});
const PRESSED = [
  pressedMoon(9.47e20, 1.09e8, 0.01, 0),
  pressedMoon(1.2e21, 2.268e8, 0.35, 10),
  pressedMoon(1.58e22, 4.55e8, 0.0597, 20),
  pressedMoon(4.79e20, 7.295e8, 0.07, 0),
  pressedMoon(4.31e21, 9.804e8, 0.0116, 20),
];

test("five moons that all press on each other at one moment go on together, whatever the order they are told in", () => {
  const { paths } = trainOf(PRESSED_BEARER, PRESSED);
  for (let at = 1; at < PRESSED.length; at++) {
    const [met, later] = [20 * MYR, GIGAYEAR].map((time) =>
      ratioAt(PRESSED_BEARER, paths, at - 1, at, time),
    );
    assert.ok(Math.abs(later / met - 1) < 1e-12, `${at - 1} presses on ${at}: ${met}, ${later}`);
  }
  const told = [4, 2, 0, 3, 1];
  const turned = trainOf(
    PRESSED_BEARER,
    told.map((at) => PRESSED[at]),
  ).paths;
  for (const time of [30 * MYR, GIGAYEAR, 5 * GIGAYEAR]) {
    const orbits = paths.map((path) => fateOf(PRESSED_BEARER, path, time).orbit);
    for (const [place, at] of told.entries()) {
      const other = fateOf(PRESSED_BEARER, turned[place], time).orbit;
      assert.ok(Math.abs(other / orbits[at] - 1) < 1e-12, `${at}: ${other} and ${orbits[at]}`);
    }
    for (let at = 1; at < orbits.length; at++) {
      assert.ok(orbits[at] > orbits[at - 1], `${orbits}`);
    }
  }
});

test("moons that press on each other hold as much angular momentum as the tide alone has given them", () => {
  const { paths } = trainOf(PRESSED_BEARER, PRESSED);
  const { mass: host } = PRESSED_BEARER.stages[0];
  const heldAt = (time: number) =>
    paths.reduce((sum, path) => sum + swingAt(PRESSED_BEARER, path, time), 0);
  const givenAt = (time: number) =>
    paths.reduce((sum, { rider: { mass } }, at) => {
      const { orbit } = fateOf(PRESSED_BEARER, paths[at], time);
      const pace = pullOf(earthlike, mass) / orbit ** 6.5 / 13;
      return sum + swingAt(PRESSED_BEARER, paths[at], time) * pace;
    }, 0);
  const earthlike = { ...PRESSED_BEARER.stages[0], tide: PRESSED_BEARER.tide };
  const [from, until, steps] = [25 * MYR, 2 * GIGAYEAR, 4000];
  const span = (until - from) / steps;
  const given = Array.from({ length: steps }, (_, step) =>
    givenAt(from + (step + 0.5) * span),
  ).reduce((sum, torque) => sum + torque * span, 0);
  const gained = heldAt(until) - heldAt(from);
  const light = PRESSED.reduce((sum, { mass }) => sum + mass, 0) / host;
  assert.ok(gained > 0 && Math.abs(gained / given - 1) < light, `${gained} for ${given}`);
});

test("a moon that falls past 13 billion years falls in its train as on its own path", () => {
  const bearer: Bearer = {
    ...bearerOf({ ...earth, mass: 3.842e24, radius: 5.566e6, day: 9273 }, 16 * GIGAYEAR, 7e8),
    bid: 1.2517e7,
    turning: 0.33,
    rest: 0.36,
    edge: 0.4,
  };
  const heavy = { ...riderOf(9.507e22, 3.439e7, 3400, true), regular: true };
  const alone = pathOf(bearer, heavy);
  assert.equal(alone.ending, "fell");
  assert.ok(alone.end > 13 * GIGAYEAR && alone.end < bearer.tied, `${alone.end / GIGAYEAR}`);
  const [path] = trainOf(bearer, [heavy]).paths;
  for (const share of [0.9, 0.999, 1.001, 1.02, 1.2]) {
    const { orbit, fell, fall } = fateOf(bearer, path, share * alone.end);
    assert.equal(fell, share > 1);
    assert.ok(!fell || Math.abs(fall / alone.end - 1) < 1e-9, `${fall / GIGAYEAR}`);
    assert.ok(Math.abs(orbit / fateOf(bearer, alone, share * alone.end).orbit - 1) < 1e-9);
  }
});

test("a heavy moon falling as its planet slows to its month presses the moons inside it down in turn", () => {
  const host = { ...mars, mass: 6.7356e23, radius: 3.342e6, day: 3.1736 * HOUR, turning: 0.3445 };
  const bearer = {
    ...bearerOf(host, 3.0417 * MYR, 9.902e7),
    bid: 18.529 * DAY,
    rest: 0.36,
    edge: 0.4,
  };
  const riders = [
    { ...moonOf(2.0045e18, 5.7985e4, 7.1894e6, 1.79e-7, 1), stretch: 0.00195 },
    { ...moonOf(7.4536e15, 8983, 8.6071e6, 4.3e-9, 2), stretch: 0.00574 },
    { ...moonOf(2.4882e21, 5.5864e5, 1.92819e7, 3.2e-5, 3), stretch: 0.01995, led: true },
  ];
  const { paths } = trainOf(bearer, riders);
  assert.ok(paths.every(({ ending }) => ending === "fell"));
  const ends = paths.map(({ end }) => end);
  assert.ok(ends[0] < ends[1] && ends[1] < ends[2] && ends[2] < 5 * MYR, `${ends}`);
  for (let time = 0; time < ends[0]; time += 0.01 * MYR) {
    const orbits = paths.map((path) => orbitAt(bearer, path, time));
    assert.ok(0 < orbits[0] && orbits[0] < orbits[1] && orbits[1] < orbits[2], `${orbits}`);
  }
});

test("a moon follows its planet as it loses mass and leaves where its hold no longer keeps it", () => {
  const host = { mass: 0.02 * EARTH_MASS, radius: 1.6e6, ice: 0.6 };
  const lighter = { from: GIGAYEAR, mass: 0.4 * host.mass, radius: 1.2e6, ice: 0 };
  const bearer: Bearer = {
    stages: [{ from: 0, ...host }, lighter],
    born: 0,
    day: 10 * HOUR,
    bid: NEVER,
    tide: null,
    turning: 0.33,
    tied: NEVER,
    hold: 1e8,
    rest: 0.36,
    edge: 0.4,
  };
  const nearRider = { ...riderOf(1e15, 0.1 * bearer.hold, 1500), born: 0 };
  const farRider = { ...riderOf(1e15, 0.3 * bearer.hold, 1500), born: 0, seed: 1 };
  const near = pathOf(bearer, nearRider);
  const far = pathOf(bearer, farRider);
  const before = fateOf(bearer, near, GIGAYEAR * (1 - 1e-9));
  const after = fateOf(bearer, near, GIGAYEAR);
  const widened = (host.mass + 1e15) / (lighter.mass + 1e15);
  assert.ok(Math.abs(after.orbit / before.orbit / widened - 1) < 1e-6, `${after.orbit}`);
  assert.ok(!after.lost && near.ending === null);
  assert.ok(!fateOf(bearer, far, 0.99 * GIGAYEAR).lost);
  const [kept, freed] = trainOf(bearer, [nearRider, farRider]).paths;
  assert.ok(kept.ending === null && freed.ending === "freed" && freed.end === GIGAYEAR);
  assert.ok(fateOf(bearer, freed, 2 * GIGAYEAR).lost);
  assert.ok(
    Math.abs(orbitAt(bearer, kept, 2 * GIGAYEAR) / fateOf(bearer, near, 2 * GIGAYEAR).orbit - 1) <
      1e-9,
  );
});

test("a heavy ring gathers a moon that comes back as a lighter ring, time after time", () => {
  const edge = 3.06 * mars.radius;
  const rim = { edge, grain: () => 2000, turn: yearOf(edge, mars.mass), wear: 3e8 * YEAR };
  const red = bearerOf(mars, NEVER, 100 * mars.radius);
  const first = { at: 0, mass: 1e-5 * mars.mass, wreck: "tide" as const };
  const { feeds, moons } = cycleOf(red, first, rim);
  assert.deepEqual(feeds[0], first);
  assert.ok(feeds.length >= 3 && feeds.length <= 6, `${feeds.length} rings`);
  feeds.forEach((feed, at) => {
    assert.ok(at === 0 || (feed.at > feeds[at - 1].at && feed.at === moons[at - 1].end));
    assert.ok(Math.abs(feed.mass / first.mass - 0.2 ** at) < 1e-9);
    assert.equal(feed.wreck, at === 0 ? "tide" : "return");
  });
  const [one, two] = moons;
  assert.ok(one.born > 1e4 * YEAR && one.born < 2 * MYR && one.end > 10 * MYR);
  assert.ok(one.turn === 1 && Math.abs(one.mass / first.mass - 0.2) < 1e-9);
  const spotOf = (time: number) => fateOf(red, one.path, time).orbit;
  assert.ok(spotOf(2 * MYR) > edge && spotOf(2 * MYR) < 1.59 * edge, `${spotOf(2 * MYR) / edge}`);
  assert.ok(spotOf(10 * MYR) < spotOf(2 * MYR));
  assert.ok(two.turn === 2 && two.born > one.end && two.born < 30 * MYR && two.end > 30 * MYR);
  const quick: Turner = { ...mars, day: 5 * HOUR };
  assert.ok(syncOf(quick.mass, quick.day) < edge);
  const kept = cycleOf(bearerOf(quick, NEVER, 100 * mars.radius), first, rim);
  assert.ok(kept.feeds.length === 1 && kept.moons.length === 1 && kept.moons[0].path.end >= NEVER);
  const light = cycleOf(red, { ...first, mass: 1e-9 * mars.mass }, rim);
  assert.ok(light.feeds.length === 1 && light.moons.length === 0);
  const tight = cycleOf(bearerOf(mars, NEVER, 1.2 * edge), first, rim);
  assert.ok(tight.feeds.length === 1 && tight.moons.length === 0);
});

test("of the moons of its rings a planet shows the heaviest, each once", () => {
  const edge = 3.06 * mars.radius;
  const rim = { edge, grain: () => 2000, turn: yearOf(edge, mars.mass), wear: 3e8 * YEAR };
  const red = bearerOf(mars, NEVER, 100 * mars.radius);
  const [{ path }] = cycleOf(red, { at: 0, mass: 1e-5 * mars.mass, wreck: "tide" }, rim).moons;
  const moonOf = (mass: number, born: number, end: number) => ({ mass, born, end, turn: 1, path });
  const shown = shownOf([
    moonOf(3, 4, 8),
    moonOf(1, 0, 6),
    moonOf(2, 1, 9),
    moonOf(1, 2, 20),
    moonOf(1, 10, 12),
  ]);
  assert.deepEqual(
    shown.map(({ mass, born, end }) => [mass, born, end]),
    [
      [1, 0, 1],
      [2, 1, 4],
      [3, 4, 8],
      [1, 10, 12],
    ],
  );
});

test("a light ring around a quick planet gathers a chain of moons, the far and heavy ones first", () => {
  const saturn: Turner = {
    mass: 5.683e26,
    radius: 5.82e7,
    day: 10.7 * HOUR,
    ice: 0,
    tide: 1.59e-4,
    turning: 0.22,
  };
  const outer = 1.4e8;
  const rim = {
    edge: 1.05 * outer,
    torn: () => tornAt(saturn.radius, 687, 1000),
    far: 1e10,
    turn: yearOf(outer, saturn.mass),
    wear: 2.92e8 * YEAR,
  };
  const first = { at: 3 * MYR, mass: 1e-5 * saturn.mass, wreck: "gas" as const };
  assert.ok(chains(saturn, first, rim));
  assert.ok(!chains(saturn, { ...first, mass: 4e-3 * saturn.mass }, rim));
  assert.ok(!chains({ ...saturn, day: 40 * HOUR }, first, rim));
  const edge = 3.06 * mars.radius;
  const red = { edge, turn: yearOf(edge, mars.mass), wear: 3e8 * YEAR };
  assert.ok(!chains(mars, { at: 0, mass: 1e-5 * mars.mass, wreck: "tide" }, red));
  const spread = spreadOf(first.mass, saturn.mass, rim.turn);
  const worn = rim.wear / spread;
  for (const after of [0.1, 1, 10, 100].map((million) => million * MYR)) {
    const steps = 20000;
    let sum = 0;
    for (let step = 0; step < steps; step++) {
      const left = leftOf(
        first.mass,
        saturn.mass,
        rim.turn,
        rim.wear,
        ((step + 0.5) / steps) * after,
      );
      sum += ((left / first.mass) ** 3 / spread) * (after / steps);
    }
    const left = leftOf(first.mass, saturn.mass, rim.turn, rim.wear, after) / first.mass;
    assert.ok(Math.abs(spentOf(left, worn) / sum - 1) < 1e-3, `${after / MYR} million years`);
  }
  const gathered = GATHERED * first.mass * spentOf(1 / Math.sqrt(worn), worn);
  const end = first.at + (rim.wear / 2) * Math.log((2 * worn) / (1 + worn));
  const twoOne = 2 ** (2 / 3) - 1;
  const near = (orbit: number) => orbit / outer - 1;
  const far = (orbit: number) => orbit / outer;
  for (let seed = 1; seed <= 20; seed++) {
    const links = chainOf(saturn, first, rim, outer, NEVER, createRandom(seed));
    const total = links.reduce((sum, link) => sum + link.mass, 0);
    assert.ok(links.length >= 4 && links.length <= 14, `${links.length} moons`);
    assert.ok(total <= gathered * (1 + 1e-9) && total > 0.999 * gathered, `${total}`);
    assert.ok(Math.abs((links.at(-1)?.born ?? 0) / end - 1) < 1e-6);
    links.forEach((link, at) => {
      assert.ok(link.orbit > 1.0499 * outer && link.orbit <= 4 * outer, `${link.orbit / outer}`);
      if (at === 0) {
        return;
      }
      const before = links[at - 1];
      assert.ok(link.orbit < before.orbit && link.mass < before.mass && link.born > before.born);
      const inside = near(before.orbit) < twoOne;
      const beyond = near(link.orbit) > twoOne;
      const by = inside ? near : far;
      const power = Math.log(before.mass / link.mass) / Math.log(by(before.orbit) / by(link.orbit));
      assert.ok(!(inside || beyond) || Math.abs(power - (inside ? 1.8 : 3.9)) < 1e-6, `${power}`);
    });
  }
  const slow = { ...saturn, day: 20 * HOUR };
  const even = syncOf(slow.mass, slow.day);
  assert.ok(even > rim.edge && chains(slow, first, rim));
  const beyond = chainOf(slow, first, rim, outer, NEVER, createRandom(1));
  assert.ok(beyond.length > 0 && beyond.every((link) => link.orbit > even));
  const held = chainOf(saturn, first, rim, outer, 50 * MYR, createRandom(1));
  assert.ok(held.every((link) => link.born < 50 * MYR));
});

test("a planet in gas yields and bulges as it turns then, and once its star has slowed it its moons hardly move", () => {
  const saturn: Turner = {
    mass: 5.683e26,
    radius: 6.0268e7,
    day: 10.7 * HOUR,
    ice: 0,
    tide: 1.6e-4,
    turning: 0.25,
  };
  const yields = tidedBy(1.6e-4, saturn, saturn.day);
  assert.equal(yields(saturn.day), 1.6e-4);
  assert.ok(Math.abs(yields(10 * saturn.day) / 1.6e-6 - 1) < 1e-9);
  const limit = (2 * Math.PI) / (0.69 * Math.sqrt((GRAVITY * saturn.mass) / saturn.radius ** 3));
  assert.ok(Math.abs(yields(limit) - yields(0.5 * limit)) < 1e-12, "no more than its figure turns");
  const brown = { ...saturn, mass: 20 * 1.898e27 };
  assert.equal(tidedBy(1e-6, brown, saturn.day)(10 * saturn.day), 1e-6);
  const tied = 2 * GIGAYEAR;
  const bearer = {
    ...bearerOf(saturn, tied, 6e10),
    bid: 100 * DAY,
    bulge: bulgingOf({ ...saturn, gas: 0.8, iron: 0.06, rock: 0.14, glow: 0, age: 0 }),
  };
  const alone = aloneOf(bearer);
  const stages = tidedStages(bearer.stages, alone, tied, yields);
  assert.ok(stages.length > 20 && stages[0].from === 0 && stages.at(-1)?.from === tied);
  stages.forEach((stage, at) => {
    const next = stages[at + 1];
    assert.ok(next === undefined || (stage.tide ?? 0) > (next.tide ?? 1), `${at}`);
    const now = yields(dayOf(alone, stage.from));
    assert.ok((stage.tide ?? 0) <= now * (1 + 1e-9) && (stage.tide ?? 0) > 0.6 * now, `${at}`);
  });
  const moon = moonOf(6e19, 2.5e5, 3e8, 1e-8, 1);
  const late = [1.9, 6, 13].map((age) => age * GIGAYEAR);
  const still = fateOf(bearer, pathOf(bearer, moon), late[1]);
  assert.ok(still.orbit > 3.07e8, `with the yield of its birth it goes out to ${still.orbit}`);
  const slowed = { ...bearer, stages };
  const [early, , last] = late.map((time) => fateOf(slowed, pathOf(slowed, moon), time).orbit);
  assert.ok(Math.abs(last / early - 1) < 1e-3, `${early} ${last}`);
  assert.ok(last > moon.orbit && last < 3.05e8, `${last}`);
  const bulges = [0, 1.5 * GIGAYEAR, tied].map((time) => bulgeAt(bearer, alone, time));
  assert.ok(Math.abs(bulges[0] / saturn.radius ** 2 / 0.0163 - 1) < 0.35, `${bulges[0]}`);
  assert.ok(bulges[1] < 0.2 * bulges[0] && bulges[2] < 1e-4 * bulges[0]);
});

test("the bulge of a planet is that of the radius it has at the time", () => {
  const saturn: Turner = {
    mass: 5.683e26,
    radius: 6.0268e7,
    day: 10.7 * HOUR,
    ice: 0,
    tide: 1.6e-4,
    turning: 0.25,
  };
  const bearer: Bearer = {
    ...bearerOf(saturn, NEVER, 6e10),
    bulge: bulgingOf({ ...saturn, gas: 0.8, iron: 0.06, rock: 0.14, glow: 0, age: 0 }),
  };
  const widths = [1.2, 1.1, 1].map((share, at) => ({
    from: 10 ** at * 1e7 * YEAR,
    radius: share * saturn.radius,
  }));
  const wide = (time: number) => radiusThen(widths, time);
  const alone = aloneOf(bearer);
  const over = (time: number) =>
    bulgeAt({ ...bearer, wide }, alone, time) / bulgeAt(bearer, alone, time);
  const middle = Math.sqrt(1.2 * 1.1);
  for (const [time, share] of [
    [1e6 * YEAR, 1.2],
    [1e7 * YEAR, 1.2],
    [10 ** 7.5 * YEAR, middle],
    [1e8 * YEAR, 1.1],
    [2 * GIGAYEAR, 1],
  ]) {
    assert.ok(Math.abs(wide(time) / saturn.radius / share - 1) < 1e-9, `${time / YEAR}`);
    const grown = Math.log(over(time)) / Math.log(share);
    assert.ok(
      share === 1 ? over(time) === 1 : grown > 5 && grown < 5.5,
      `${time / YEAR}: ${grown}`,
    );
  }
});

test("Mimas and Tethys meeting on oval paths are caught by their slant, round ones and Io by their stretch", () => {
  const saturn: Turner = {
    mass: 5.683e26,
    radius: 6.0268e7,
    day: 10.7 * HOUR,
    ice: 0,
    tide: 1.6e-4,
    turning: 0.22,
  };
  const bearer = { ...bearerOf(saturn, NEVER, 6e10), bulge: () => 0.016298 * saturn.radius ** 2 };
  const pairOf = (stretch: number, beyond: number) => [
    { ...moonOf(3.75e19, 1.98e5, 0.97 * 1.855e8, 1e-8, 1), stretch },
    { ...moonOf(6.17e20, 5.31e5, 2.947e8, 1e-8, 2), stretch: beyond },
  ];
  const now = 4.5 * GIGAYEAR;
  const oval = trainOf(bearer, pairOf(0.02, 1e-4));
  assert.equal(oval.locks.length, 1);
  const [slanted] = oval.locks;
  assert.ok(slanted.slant && slanted.step.fast === 2 && slanted.step.slow === 1);
  assert.equal(oval.paths[0].heat(now), 0);
  const ratio = ratioAt(bearer, oval.paths, 0, 1, now);
  assert.ok(ratio > 2.002 && ratio < 2.01, `Mimas and Tethys at ${ratio}`);
  const round = trainOf(bearer, pairOf(0, 0));
  assert.equal(round.locks.length, 1);
  assert.ok(!round.locks[0].slant && round.paths[0].heat(now) > 0);
  const jovian = { ...bearerOf(jupiter, NEVER, 5e10), bulge: () => 0.014736 * jupiter.radius ** 2 };
  const io = trainOf(jovian, [
    { ...moonOf(8.93e22, 1.8216e6, 0.8 * 4.217e8, 0.015, 1), stretch: 0.01 },
    moonOf(4.8e22, 1.5608e6, 0.94 * 6.709e8, 0.01, 2),
  ]);
  assert.ok(io.locks.length > 0 && !io.locks[0].slant, "Io and Europa by their stretch");
});

test("moons that meet inside the floor of a tie are laid on, and two held in step stay so", () => {
  const host: Turner = {
    mass: 2.316e25,
    radius: 2.394e7,
    day: 11.117 * HOUR,
    ice: 0.413,
    tide: 9.13e-5,
    turning: 0.25,
  };
  const bearer = {
    ...bearerOf(host, NEVER, 3.336e9),
    bid: 617.4 * DAY,
    rest: 0.36,
    edge: 0.4,
    bulge: (rate: number) => 6.865e20 * rate ** 2,
  };
  const riders = [
    { ...moonOf(2.12e19, 1.66e5, 1.264e8, 3.1e-6, 3), born: 9.21 * MYR, stretch: 0 },
    { ...moonOf(4.59e18, 1.07e5, 8.53e7, 8.42e-7, 4), born: 44.4 * MYR, stretch: 0 },
    { ...moonOf(1.08e18, 6.64e4, 5.96e7, 3.15e-7, 5), born: 103 * MYR, stretch: 0 },
    { ...moonOf(3.79e17, 4.69e4, 5.06e7, 1.57e-7, 6), born: 170 * MYR, stretch: 0 },
  ];
  const { paths } = trainOf(bearer, riders);
  const [held, later] = [5, 12].map((time) => ratioAt(bearer, paths, 2, 1, time * GIGAYEAR));
  assert.ok(Math.abs(later / held - 1) < 1e-3, `${held} ${later}`);
});

test("a moon laid while its planet still eats weighs in its stages what it weighs then, up to its whole mass, and less again as its ice goes", () => {
  const whole = 4e21;
  const weighed = [0.07, 0.4, 1, 1, 0.9].map((share, at) => ({
    time: (at + 1) * GIGAYEAR,
    mass: share * whole,
  }));
  const moon = { mass: whole, radius: 1e6, lost: 0, iron: 0, rock: 0, ice: 1, gas: 0 };
  const made = moon as unknown as Physics;
  pasts.set(made, { nodes: weighed as Then[], later: () => [] });
  const stages = stagesOf(made, GIGAYEAR, 4 * GIGAYEAR, true);
  for (const { time, mass } of weighed) {
    const held = stages[stageAt({ stages }, time)].mass;
    assert.ok(Math.abs(held / mass - 1) < 1e-6, `${held} for ${mass} at ${time / GIGAYEAR}`);
  }
  assert.equal(stages.length, 4);
});
