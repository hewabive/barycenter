import assert from "node:assert/strict";
import { test } from "node:test";
import { fullOf, limitOf, rateOf, storeOf } from "../src/figure.ts";
import { turningOf } from "../src/interior.ts";
import { drawnBack, leanOf } from "../src/leans.ts";
import { framesOf, type Spin, stageAt } from "../src/momentum.ts";
import { DAY, EARTH_MASS, EARTH_RADIUS, GIGAYEAR, GRAVITY, HOUR, YEAR } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { drawStruck, stirredSpin, unitOf } from "../src/strike.ts";
import { spinFor } from "../src/system.ts";
import {
  aloneOf,
  type Bearer,
  dayOf,
  fateOf,
  orbitAt,
  type Path,
  pathOf,
  pullOf,
  type Rider,
  trainOf,
} from "../src/tides.ts";
import { lengthOf } from "../src/vector.ts";
import { sketched } from "./systems.ts";
import {
  FALLING_LATE,
  GATHERED,
  laidAs,
  type Mooned,
  moonedBy,
  planetOf,
  planOf,
} from "./worlds.ts";

const NEVER = Number.POSITIVE_INFINITY;
const BORN = 1e7 * YEAR;
const PARTS = 16;
const CLOSE = 1e-9;
const DEGREE = Math.PI / 180;
const HEAVY = 0.08;
const TIMES = Array.from({ length: 66 }, (_, at) => BORN + 13 * GIGAYEAR * (at / 65) ** 3);

interface Planet {
  mass: number;
  radius: number;
  turning: number;
  ice: number;
  day: number;
  hold: number;
}

const earth: Planet = {
  mass: EARTH_MASS,
  radius: EARTH_RADIUS,
  turning: 0.3307,
  ice: 0,
  day: 5 * HOUR,
  hold: 235,
};

const bearerOf = (planet: Planet, tied = NEVER, bid = NEVER): Bearer => ({
  stages: [{ from: 0, mass: planet.mass, radius: planet.radius, ice: planet.ice }],
  born: BORN,
  day: planet.day,
  bid,
  tide: null,
  turning: planet.turning,
  tied,
  hold: planet.hold * planet.radius,
  rest: 0.36,
  edge: 0.4,
});

const riderOf = (bearer: Bearer, share: number, orbit: number, led = true): Rider => ({
  mass: share * bearer.stages[0].mass,
  orbit: orbit * bearer.stages[0].radius,
  born: BORN,
  stretch: 0,
  grain: 3000,
  far: NEVER,
  led,
  seed: 1,
  regular: true,
  damping: null,
});

const swingAt = (bearer: Bearer, path: Path, time: number): number => {
  if (path.ending === "fell" && time >= path.end) {
    return 0;
  }
  const when = path.ending === null ? time : Math.min(time, path.end * (1 - 1e-12));
  const { mass } = bearer.stages[stageAt(bearer, when)];
  const moon = path.rider.mass;
  const orbit = orbitAt(bearer, path, when);
  return ((moon * mass) / (mass + moon)) * Math.sqrt(GRAVITY * (mass + moon) * orbit);
};

const paceOf = (bearer: Bearer, spin: Spin, time: number) =>
  spin.rate(time) / framesOf(bearer)[stageAt(bearer, time)].pace;

const drainedOver = (spin: Spin, from: number, to: number): number => {
  const marks = [from, ...spin.marks.filter((mark) => mark > from && mark < to), to];
  return marks.slice(1).reduce((sum, mark, piece) => {
    const part = (mark - marks[piece]) / PARTS;
    return Array.from({ length: PARTS }).reduce<number>(
      (inner, _, at) => inner + part * spin.drain(marks[piece] + (at + 0.5) * part),
      sum,
    );
  }, 0);
};

const missed = (
  bearer: Bearer,
  spin: Spin,
  paths: Path[],
  apart: number,
  strict = true,
): number => {
  const total = (time: number) =>
    spin.store(time) + paths.reduce((sum, path) => sum + swingAt(bearer, path, time), 0);
  const falls = paths.flatMap(({ ending, end }) =>
    ending === "fell" ? [end * (1 - CLOSE), end * (1 + CLOSE)] : [],
  );
  const times = [...TIMES, ...falls.filter((fall) => fall > BORN && fall < TIMES[65])].sort(
    (left, right) => left - right,
  );
  let most = 0;
  for (let at = 1; at < times.length; at++) {
    const [before, time] = [times[at - 1], times[at]];
    const stage = stageAt(bearer, time);
    const ends = paths.map(({ end }) => end).filter((end) => end > before && end <= time);
    assert.ok(paceOf(bearer, spin, time) <= limitOf(bearer.turning) * (1 + 1e-9));
    const left = ends.length > 0 && apart > 0;
    if (time >= bearer.tied || stageAt(bearer, before) !== stage || left) {
      continue;
    }
    const drained = drainedOver(spin, before, time);
    const held = framesOf(bearer)[stage].unit * fullOf(bearer.turning);
    const kept = ends.length > 0 ? Math.min(held, total(before)) : total(before);
    const gained = (total(time) + drained) / kept - 1;
    most = Math.max(most, strict ? Math.abs(gained) : gained);
  }
  return most;
};

const reckoned = (bearer: Bearer, rider: Rider, times: number[]) => {
  const [stage] = bearer.stages;
  const [{ unit, pace, least, loss }] = framesOf(bearer);
  const share = rider.mass / stage.mass;
  const swing = share / Math.sqrt(1 + share);
  const pull = pullOf({ ...stage, tide: bearer.tide }, rider.mass) / stage.radius ** 6.5;
  const drain = loss / unit;
  let orbit = rider.orbit / stage.radius;
  let store = storeOf((2 * Math.PI) / bearer.day / pace, bearer.turning);
  let time = BORN;
  return times.map((until) => {
    while (time < until) {
      const month = Math.sqrt(1 + share) / orbit ** 1.5;
      const lag = rateOf(store, bearer.turning) / month - 1;
      const sign = Math.max(-1, Math.min(1, lag / 0.02));
      const near = Math.abs(sign) < 1 ? 1e-3 : 4e-3;
      const span = Math.min(until - time, (near * orbit ** 6.5) / pull, 0.005 * time);
      const next = (orbit ** 6.5 + sign * pull * span) ** (1 / 6.5);
      store -= swing * (Math.sqrt(next) - Math.sqrt(orbit)) + drain * span;
      store = Math.max(store, least / unit);
      orbit = next;
      time += span;
    }
    return { orbit: orbit * stage.radius, store: store * unit };
  });
};

test("a moon and its planet move as a fine reckoning of their tide and their momentum has them", () => {
  const times = [0.05, 0.2, 0.8, 2, 4].map((age) => age * GIGAYEAR);
  const cases: [what: string, bearer: Bearer, share: number, orbit: number, close: number][] = [
    ["a Moon", bearerOf(earth), 0.0123, 6.2, 1e-3],
    ["a heavy moon that comes to be held", bearerOf({ ...earth, day: 3 * HOUR }), 0.1, 6, 1e-3],
    ["a moon of a planet its star slows", bearerOf(earth, 9 * GIGAYEAR, 80 * DAY), 2e-3, 8, 1e-3],
    ["a light moon, drawn back", bearerOf(earth, 5 * GIGAYEAR, 20 * DAY), 3e-4, 15, 5e-3],
  ];
  for (const [what, bearer, share, orbit, close] of cases) {
    const rider = riderOf(bearer, share, orbit);
    const path = pathOf(bearer, rider);
    for (const [at, known] of reckoned(bearer, rider, times).entries()) {
      const found = fateOf(bearer, path, times[at]);
      const label = `${what} at ${times[at] / GIGAYEAR}: ${found.orbit / known.orbit}`;
      assert.ok(!found.fell && Math.abs(found.orbit / known.orbit - 1) < close, label);
      const store = path.spin.store(times[at]);
      assert.ok(Math.abs(store - known.store) < 0.01 * known.store, `${label} ${store}`);
    }
  }
});

test("a Moon laid six radii from an Earth of 5.4 hours is where its yield takes it, and slows it", () => {
  const bearer = bearerOf({ ...earth, day: 5.4 * HOUR });
  const now = 4.567 * GIGAYEAR;
  const path = pathOf(bearer, riderOf(bearer, 0.0123, 6.2));
  const solid = fateOf(bearer, path, now).orbit / EARTH_RADIUS;
  assert.ok(Math.abs(solid / 53.5 - 1) < 0.01, `${solid}`);
  const seas = { ...bearer, tide: 0.0087 };
  const wet = pathOf(seas, riderOf(seas, 0.0123, 6.2));
  const orbit = fateOf(seas, wet, now).orbit / EARTH_RADIUS;
  assert.ok(Math.abs(orbit / 60.3 - 1) < 0.01, `${orbit}`);
  const day = dayOf(wet.spin, now) / HOUR;
  assert.ok(day > 15 && day < 24, `${day}`);
  for (const [planet, laid] of [
    [bearer, path],
    [seas, wet],
  ] as const) {
    assert.ok(missed(planet, laid.spin, [laid], 0) < 1e-9);
  }
});

test("Pluto and Charon, with the momentum they have, end held to each other as they are", () => {
  const pluto = { mass: 1.303e22, radius: 1.188e6, turning: 0.31, ice: 0.35, day: 1, hold: 6000 };
  const share = 0.1217;
  const whole = pluto.mass * (1 + share);
  const wide = Math.cbrt(pluto.radius ** 3 + 0.606e6 ** 3);
  const unit = pluto.mass * Math.sqrt(GRAVITY * pluto.mass * pluto.radius);
  const pace = Math.sqrt((GRAVITY * pluto.mass) / pluto.radius ** 3);
  const total = (0.38 * Math.sqrt(GRAVITY * whole ** 3 * wide)) / unit;
  const spin = total - (share / Math.sqrt(1 + share)) * Math.sqrt(5);
  const rate = rateOf(spin, pluto.turning);
  assert.ok(rate < limitOf(pluto.turning), `${rate}`);
  const bearer = bearerOf({ ...pluto, day: (2 * Math.PI) / (rate * pace) });
  const path = pathOf(bearer, riderOf(bearer, share, 5));
  const fate = fateOf(bearer, path, 4.5 * GIGAYEAR);
  const orbit = fate.orbit / pluto.radius;
  const day = dayOf(path.spin, 4.5 * GIGAYEAR) / DAY;
  assert.ok(fate.held && orbit > 15 && orbit < 17, `${orbit}`);
  assert.ok(day > 5.8 && day < 6.4, `${day}`);
  assert.ok(missed(bearer, path.spin, [path], 0) < 1e-9);
});

test("what a moon takes its planet loses, and only a star, a fallen or a lost moon changes the whole", () => {
  const random = createRandom(36);
  const between = (low: number, high: number) => low + (high - low) * random.next();
  let held = 0;
  let fell = 0;
  let most = 0;
  let pressed = 0;
  for (let draw = 0; draw < 400; draw++) {
    const planet: Planet = {
      mass: EARTH_MASS * 10 ** between(-3, 0.7),
      radius: EARTH_RADIUS * 10 ** between(-0.8, 0.2),
      turning: between(0.28, 0.38),
      ice: random.next() < 0.5 ? 0 : between(0.1, 0.6),
      day: HOUR * 10 ** between(0.75, 2.2),
      hold: 10 ** between(1.8, 3.5),
    };
    planet.radius = EARTH_RADIUS * Math.cbrt(planet.mass / EARTH_MASS) * between(0.95, 1.2);
    const tied = random.next() < 0.4 ? NEVER : GIGAYEAR * 10 ** between(-0.5, 2.5);
    const bearer = bearerOf(planet, tied, DAY * 10 ** between(0.7, 3));
    const { hold } = planet;
    const orbit = Math.min(0.3 * hold, 10 ** between(0.5, 1.8));
    const lead = riderOf(bearer, 10 ** between(-4, -0.3), orbit);
    const alone = pathOf(bearer, lead);
    held += alone.held(4 * GIGAYEAR) ? 1 : 0;
    fell += alone.ending === "fell" ? 1 : 0;
    const strict = lead.mass < HEAVY * bearer.stages[0].mass;
    const off = missed(bearer, alone.spin, [alone], 0, strict);
    const label = `${draw}: ${JSON.stringify({ planet, tied, lead, off })}`;
    assert.ok(off < 0.01, label);
    most = Math.max(most, off);
    if (orbit * 1.5 < 0.36 * hold) {
      const other = riderOf(bearer, (lead.mass / bearer.stages[0].mass) * 1e-3, orbit * 1.5, false);
      const train = trainOf(bearer, [lead, { ...other, seed: 2 }]);
      pressed += train.locks.length;
      assert.ok(missed(bearer, train.spin, train.paths, 1, strict) < 0.01, label);
    }
  }
  assert.ok(
    held > 20 && fell > 100 && pressed > 10,
    `${held} held, ${fell} fell, ${pressed} caught`,
  );
  assert.ok(most > 0);
});

test("a moon that falls leaves its planet all it holds from the Laplace radius on, wherever it was born and however the planet leans", () => {
  const bearer = bearerOf({ ...earth, day: 500 * HOUR });
  const [frame] = framesOf(bearer);
  const [level, share] = [6, 0.01];
  const born = aloneOf(bearer).store(BORN);
  let fallen = 0;
  for (const tilt of [0, 30, 60, 75, 80, 90, 100, 105, 128, 180]) {
    for (const start of [4, 9]) {
      const lean = leanOf(tilt * DEGREE, null, level * EARTH_RADIUS);
      const rider = { ...riderOf(bearer, share, start), lean };
      const path = pathOf(bearer, rider);
      const label = `${tilt} degrees from ${start} radii`;
      assert.ok(path.ending === "fell", `${label}: ${path.ending}`);
      const crosses = start > level && drawnBack(lean.beyond, false);
      const from = crosses ? Math.min(start, level) : start;
      const [mass, moon] = [bearer.stages[0].mass, rider.mass];
      const swing =
        ((mass * moon) / (mass + moon)) * Math.sqrt(GRAVITY * (mass + moon) * from * EARTH_RADIUS);
      const after = path.spin.store(path.end * (1 + CLOSE));
      assert.ok(
        Math.abs(after / (born + swing) - 1) < 1e-6,
        `${label}: ${after} of ${born + swing}`,
      );
      const rate = path.spin.rate(path.end * (1 + CLOSE));
      assert.ok(
        Math.abs(rate / (frame.pace * rateOf(after / frame.unit, earth.turning)) - 1) < 1e-9,
      );
      fallen += 1;
    }
  }
  assert.equal(fallen, 20);
});

test("a slow planet a tenth of an Earth falls into turns as fast after, upright or leaning past a right angle", () => {
  const { age, label, layout } = GATHERED;
  const [upright, past] = [0.14, 2.2].map((lean) => {
    const zones = layout.zones.map((zone) => ({
      ...zone,
      planets: zone.planets.map((planet) => ({ ...planet, told: { ...planet.told, lean } })),
    }));
    const planet = planetOf(laidAs({ age, label, layout: { ...layout, zones } }, 0.2 * GIGAYEAR));
    assert.ok(Math.abs((planet.tilt ?? 0) - lean) < 1e-9, `${planet.tilt} for ${lean}`);
    return planet.physics.day / HOUR;
  });
  assert.ok(upright < 10 && Math.abs(past / upright - 1) < 1e-3, `${upright} and ${past} hours`);
});

test("a planet and the moon an impact left it keep what the impact gave them, however heavy the moon", () => {
  const random = createRandom(404);
  let heavy = 0;
  let fell = 0;
  let held = 0;
  let most = 0;
  for (let draw = 0; draw < 800; draw++) {
    const icy = draw % 3 > 0;
    const mass = EARTH_MASS * 10 ** (icy ? -4 + 3 * random.next() : -2 + 2.5 * random.next());
    const radius = EARTH_RADIUS * Math.cbrt((mass / EARTH_MASS) * (icy ? 2.5 : 1));
    const turning = icy ? 0.31 : 0.34;
    const body = { mass, radius, turning };
    const struck = drawStruck(
      random,
      { ...body, icy, calm: icy, spin: stirredSpin(random, body) },
      ({ moon }) => moon !== null,
    );
    const { moon } = struck;
    assert.ok(moon !== null);
    const rate = rateOf(lengthOf(struck.spin) / unitOf({ mass: struck.mass, radius }), turning);
    const day = (2 * Math.PI) / (rate * Math.sqrt((GRAVITY * struck.mass) / radius ** 3));
    const planet = { mass: struck.mass, radius, turning, ice: icy ? 0.4 : 0, day, hold: 3000 };
    const tied = random.next() < 0.5 ? NEVER : GIGAYEAR * 10 ** (-0.5 + 2.5 * random.next());
    const bearer = bearerOf(planet, tied, 60 * DAY);
    const path = pathOf(bearer, riderOf(bearer, moon.mass / struck.mass, moon.orbit / radius));
    const off = missed(bearer, path.spin, [path], 0);
    assert.ok(off < 0.01, `${draw}: ${JSON.stringify({ planet, tied, moon, off })}`);
    most = Math.max(most, off);
    heavy += moon.mass > HEAVY * struck.mass ? 1 : 0;
    fell += path.ending === "fell" && path.end < 13 * GIGAYEAR ? 1 : 0;
    held += path.held(4 * GIGAYEAR) ? 1 : 0;
  }
  assert.ok(heavy > 25 && fell > 150 && held > 50, `${heavy} heavy, ${fell} fell, ${held} held`);
  assert.ok(most > 0);
});

test("a planet with no moon is braked to its year just as its star holds it, and one with a moon loses it", () => {
  const bearer = bearerOf(earth, 2 * GIGAYEAR, 30 * DAY);
  const alone = aloneOf(bearer);
  const days = [0, 0.5, 1, 1.5, 1.99].map((age) => dayOf(alone, age * GIGAYEAR) / HOUR);
  assert.ok(days.every((day, at) => at === 0 || day > days[at - 1]));
  assert.ok(Math.abs(days[0] / 5 - 1) < 1e-9 && days[4] < 720);
  assert.ok(Math.abs(dayOf(alone, 2 * GIGAYEAR) / (30 * DAY) - 1) < 1e-9);
  const half = bearerOf(earth, 0.5 * GIGAYEAR, 30 * DAY);
  const path = pathOf(half, riderOf(half, 0.01, 6));
  assert.ok(path.ending === "fell" && path.end > 0.3 * GIGAYEAR && path.end < GIGAYEAR);
  assert.equal(dayOf(path.spin, 2 * GIGAYEAR), 30 * DAY);
  const free = pathOf(bearerOf(earth), riderOf(bearerOf(earth), 0.01, 6));
  assert.equal(free.ending, null);
});

test("a star brings a planet to the day it bids, from above or below, whatever its moon left it", () => {
  const bid = 30 * DAY;
  const tied = 2 * GIGAYEAR;
  const near = (spin: Spin) => dayOf(spin, tied * (1 - 1e-9)) / bid;
  const slow = aloneOf(bearerOf({ ...earth, day: 90 * DAY }, tied, bid));
  const days = [0.1, 0.7, 1.3, 1.9].map((age) => dayOf(slow, age * GIGAYEAR) / DAY);
  assert.ok(days[0] < 90 && days.every((day, at) => at === 0 || day < days[at - 1]));
  assert.ok(Math.abs(near(slow) - 1) < 1e-6 && days[3] > 30);
  const bearer = bearerOf(earth, tied, bid);
  const inner = pathOf(bearer, riderOf(bearer, 3e-3, 1.8));
  assert.ok(inner.ending === "fell" && inner.end < 0.5 * GIGAYEAR);
  assert.ok(Math.abs(near(inner.spin) - 1) < 1e-6);
  for (const share of [1e-4, 2e-3, 0.01, 0.03]) {
    for (const orbit of [6, 15, 40]) {
      const path = pathOf(bearer, riderOf(bearer, share, orbit));
      assert.ok(Math.abs(near(path.spin) - 1) < 0.1, `${share} ${orbit} ${near(path.spin)}`);
      assert.ok(missed(bearer, path.spin, [path], 0) < 0.01, `${share} ${orbit}`);
      assert.equal(dayOf(path.spin, tied), bid);
    }
  }
});

test("a light moon is moved against the spin its planet has then", () => {
  const bearer = bearerOf({ ...earth, day: 4 * HOUR });
  const lead = pathOf(bearer, riderOf(bearer, 0.03, 8));
  const small = riderOf(bearer, 1e-9, 4, false);
  const led = pathOf(bearer, small, lead.spin);
  const free = pathOf(bearer, small);
  const early = 0.01 * GIGAYEAR;
  const late = 12 * GIGAYEAR;
  assert.ok(dayOf(lead.spin, BORN) < 4.1 * HOUR && dayOf(lead.spin, late) > 12 * HOUR);
  assert.ok(fateOf(bearer, free, late).orbit > fateOf(bearer, free, early).orbit);
  assert.ok(led.pieces.some(({ slope }) => slope > 0) && led.pieces.at(-1)?.slope !== undefined);
  assert.ok((led.pieces.at(-1)?.slope ?? 0) < 0, "drawn in once the planet turns slower than it");
});

test("a moon its planet holds and its star draws in takes the moons inside it down with it", () => {
  const planet = {
    mass: 1.2920857547918637e25,
    radius: 8193503.922506036,
    turning: 0.3448010032377058,
    ice: 4.934442506991842e-5,
    day: 13614.910595622467,
    hold: 110,
  };
  const bearer = { ...bearerOf(planet, 2.57187e17, 1.06e7), born: 2.2989e15 };
  const small = { born: bearer.born, led: false, far: NEVER, damping: null };
  const inner = {
    ...small,
    mass: 53128271724773890,
    orbit: 18303106.352299243,
    stretch: 0.008224957827478648,
    grain: 2425.2752654952556,
    seed: 1004035260,
    regular: true,
  };
  const caught = {
    ...small,
    mass: 39487896703481080,
    orbit: 23686416.581107743,
    stretch: 0.045632995478808884,
    grain: 2473.3314386441866,
    seed: 1658587891,
    regular: false,
  };
  const lead = {
    ...small,
    mass: 8.156093335391091e22,
    orbit: 51629666.46276071,
    stretch: 0.013306294106878341,
    grain: 3911.7674621762644,
    seed: 505351639,
    led: true,
  };
  const train = trainOf(bearer, [inner, caught, { ...lead, regular: true }]);
  const ends = train.paths.map(({ end }) => end);
  assert.ok(Math.max(...ends) < bearer.tied && Math.min(...ends) > 7 * GIGAYEAR, `${ends}`);
  for (let time = bearer.born; time < 13 * GIGAYEAR; time += 0.05 * GIGAYEAR) {
    const rate = train.spin.rate(time);
    assert.ok(rate > 0 && Number.isFinite(rate), `${time / GIGAYEAR}: ${rate}`);
  }
});

const HEAVY_MOONED: Mooned[] = [
  { suns: 0.19, units: 0.62, earths: 0.134, water: 0.059, stretch: 0.034, moon: [4.8e-3, 1e-3] },
  {
    suns: 0.19,
    units: 15.2,
    earths: 0.017,
    water: 0.127,
    icy: true,
    stretch: 0.37,
    moon: [1.2e-4, 3.9e-4],
  },
  {
    suns: 0.19,
    units: 18.2,
    earths: 0.015,
    water: 0.354,
    icy: true,
    stretch: 0.18,
    moon: [1.4e-4, 4.3e-4],
  },
  {
    suns: 0.22,
    units: 19.8,
    earths: 0.117,
    water: 0.54,
    gas: 0.0039,
    icy: true,
    stretch: 0.08,
    moon: [1.4e-3, 1.15e-3],
  },
  { suns: 0.19, units: 0.3, earths: 0.134, water: 0.059, moon: [4.8e-3, 2e-4] },
  { suns: 1, units: 1, earths: 1, moon: [0.0123, 2.6e-4] },
  { suns: 1, units: 0.4, earths: 1, moon: [0.0123, 2.6e-4] },
];

for (const detail of [1, 2, 4]) {
  test(`a moon that falls past 13 billion years stands until its hour and is gone after it, at detail ${detail}`, () => {
    const moonsAt = (age: number) => {
      const plan = { ...planOf(FALLING_LATE, age * GIGAYEAR), detail };
      return sketched(1, plan).bodies.filter(({ parent }) => parent === 1);
    };
    const [early, late] = [12.9, 14.1].map(moonsAt);
    assert.deepEqual([early.length, late.length], [1, 1]);
    assert.ok(late[0].physics.orbit < early[0].physics.orbit, `${late[0].physics.orbit}`);
    for (const age of [14.25, 14.75]) {
      assert.deepEqual(moonsAt(age), [], `${age} billion years`);
    }
  });
}

const HELD_AGES = [0.05, 0.4, 2].map((age) => age * GIGAYEAR);

test("a planet and its heavy moon hold between them what they held when young, less what their star took", async (t) => {
  const taken: number[] = [];
  for (const told of HEAVY_MOONED) {
    const { suns, units, earths, moon } = told;
    const label = `${earths} Earths at ${units} AU from ${suns} Suns with a moon of ${moon[0]} Earths`;
    const world = moonedBy(label, told);
    await t.test(label, () => {
      const totals = HELD_AGES.map((age) => {
        const system = laidAs(world, age);
        const body = planetOf(system);
        const spin = spinFor(system, body.name);
        assert.ok(spin !== null, `${age / GIGAYEAR}: no spin its moons turn`);
        const { physics } = body;
        const { mass, radius } = physics;
        const turning = turningOf(physics);
        const pace = Math.sqrt((GRAVITY * mass) / radius ** 3);
        const rate = (2 * Math.PI) / physics.day / pace;
        assert.ok(rate <= limitOf(turning) * (1 + 1e-3));
        const moons = system.bodies.filter(({ parent }) => parent === body.id);
        assert.ok(moons.some((moon) => moon.physics.mass > 5e-3 * mass));
        const drained = drainedOver(spin, HELD_AGES[0], age);
        const total = moons.reduce(
          (sum, { physics: moon }) =>
            sum +
            ((moon.mass * mass) / (moon.mass + mass)) *
              Math.sqrt(GRAVITY * (moon.mass + mass) * moon.orbit),
          mass * radius ** 2 * pace * storeOf(rate, turning) + drained,
        );
        taken.push(drained / total);
        return total;
      });
      for (const total of totals) {
        assert.ok(Math.abs(total / totals[0] - 1) < 0.01, `${totals}`);
      }
    });
  }
  assert.ok(Math.max(...taken) > 0.5, `their star took ${taken}`);
});
