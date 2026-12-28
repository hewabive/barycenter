import assert from "node:assert/strict";
import { test } from "node:test";
import {
  approachOf,
  type Burn,
  burnFor,
  circling,
  createFlight,
  createFlyer,
  createForecast,
  type Drive,
  type Flight,
  type GivenPlanet,
  type Kick,
  lambert,
  type Outcome,
  type Rails,
  railsOf,
  seek,
} from "../src/index.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GIGAYEAR, SUN_MASS } from "../src/physics.ts";
import { examplesOf } from "./examples.ts";
import { besideOf, PICKS } from "./picks.ts";
import { surveyed } from "./systems.ts";

const EARTH_PULL = 3.986e14;

function lone(pull: number): Rails {
  return {
    count: 1,
    pulls: Float64Array.of(pull),
    radii: Float64Array.of(1),
    domains: Float64Array.of(Number.POSITIVE_INFINITY),
    parents: Int32Array.of(-1),
    place(_time, at, speed) {
      at.fill(0);
      speed.fill(0);
    },
  };
}

function found(run: Generator<number, Outcome, void>): Outcome {
  let step = run.next();
  while (!step.done) {
    step = run.next();
  }
  return step.value;
}

test("a way between two places in a given time is the one a ship then flies", () => {
  const rails = lone(EARTH_PULL);
  const fly = createFlyer(rails);
  const cases: [[number, number, number], [number, number, number], number, number][] = [
    [[5e6, 1e7, 2.1e6], [-1.46e7, 2.5e6, 7e6], 3600, 1],
    [[5e6, 1e7, 2.1e6], [-1.46e7, 2.5e6, 7e6], 30000, -1],
    [[7e6, 0, 0], [0, 4e8, 1e7], 40000, 1],
    [[7e6, 0, 0], [-3e7, 2e6, 1e6], 12000, 1],
  ];
  for (const [from, to, span, way] of cases) {
    const pole: [number, number, number] = [0, 0, way];
    const path = lambert(EARTH_PULL, from, to, span, pole);
    assert.ok(path !== null);
    const turn = from[0] * path.leave[1] - from[1] * path.leave[0];
    assert.ok(turn * way > 0);
    const flight = createFlight(0, [...from, ...path.leave, 1]);
    while (flight.time < span) {
      fly(flight, span, null, 64);
    }
    const size = Math.hypot(...to);
    for (let axis = 0; axis < 3; axis++) {
      assert.ok(Math.abs(flight.state[axis] - to[axis]) < 1e-6 * size);
      assert.ok(Math.abs(flight.state[3 + axis] - path.arrive[axis]) < 1e-3);
    }
  }
  assert.equal(lambert(EARTH_PULL, [7e6, 0, 0], [-1.4e7, 0, 0], 9000, [0, 0, 1]), null);
});

const PARKED_MASS = 2e4;
const ABOVE_HOHMANN = 1.1;
const ABOVE_CONIC = 0.1;

function sceneOf() {
  const [{ seed, body, system: sketch }] = examplesOf("moonedBeside");
  const system = surveyed(seed, PICKS.moonedBeside.plan);
  const rails = railsOf(system);
  const named = (name: string): number => {
    const found = system.bodies.find((each) => each.name === name);
    assert.ok(found !== undefined);
    return found.id;
  };
  const heightOf = (id: number) => Math.max(2e5, 0.05 * rails.radii[id]);
  const parked = (id: number, time = 0): Flight =>
    createFlight(time, [...circling(rails, system, id, heightOf(id), time), PARKED_MASS]);
  const moon = sketch.bodies.find((each) => each.parent === body.id);
  const beside = besideOf(body, sketch);
  assert.ok(moon !== undefined && beside !== undefined);
  return {
    rails,
    parked,
    heightOf,
    planet: named(body.name),
    moon: named(moon.name),
    beside: named(beside.name),
    moonOrbit: moon.physics,
    label: `seed ${seed}: ${body.name}, its moon ${moon.name} and ${beside.name}`,
  };
}

let sceneMade: ReturnType<typeof sceneOf> | null = null;
const scene = () => {
  sceneMade ??= sceneOf();
  return sceneMade;
};
const drive: Drive = { force: 1e5, exhaust: 4500, dry: 4000, endless: false };
const MOON_START = 4e5;
const PLANET_START = 3.6e7;
const blank: Kick = { time: 600, along: 0, north: 0, out: 0, about: null, drive };

const hohmannOf = (pull: number, from: number, to: number) =>
  Math.sqrt(pull / from) * Math.abs(Math.sqrt((2 * to) / (from + to)) - 1);

const roundOf = (one: Float64Array, two: Float64Array): number[] => {
  const [x, y, z, along, across, up] = [0, 1, 2, 3, 4, 5].map((at) => one[at] - two[at]);
  return [y * up - z * across, z * along - x * up, x * across - y * along];
};

const placedAt = (rails: Rails, id: number, time: number): Float64Array => {
  const [at, speed] = [new Float64Array(3 * rails.count), new Float64Array(3 * rails.count)];
  rails.place(time, at, speed);
  return Float64Array.of(...at.slice(3 * id, 3 * id + 3), ...speed.slice(3 * id, 3 * id + 3));
};

const turnedBetween = (rails: Rails, { time, state }: Flight, planet: number, moon: number) => {
  const centre = placedAt(rails, planet, time);
  const [ship, other] = [state, placedAt(rails, moon, time)].map((one) => roundOf(one, centre));
  const along = ship.reduce((sum, part, at) => sum + part * other[at], 0);
  return Math.acos(Math.min(1, along / (Math.hypot(...ship) * Math.hypot(...other))));
};

const turnedHohmannOf = (pull: number, from: number, to: number, turned: number) => {
  const round = Math.sqrt(pull / from);
  const leaving = round * Math.sqrt((2 * to) / (from + to));
  return Math.sqrt(round ** 2 + leaving ** 2 - 2 * round * leaving * Math.cos(turned));
};

const fallOf = (rails: Rails, [moon, planet]: [number, number], time: number, park: number) => {
  const [moonAt, planetAt] = [moon, planet].map((id) => placedAt(rails, id, time));
  const [far, speed] = [0, 3].map((from) =>
    Math.hypot(...[0, 1, 2].map((at) => moonAt[from + at] - planetAt[from + at])),
  );
  const low = rails.radii[planet] + 3e5;
  const free = speed - Math.sqrt((2 * rails.pulls[planet] * low) / (far * (far + low)));
  const pull = rails.pulls[moon];
  return Math.sqrt(free ** 2 + (2 * pull) / park) - Math.sqrt(pull / park);
};

const rocketSpanOf = (cost: number) =>
  ((PARKED_MASS * drive.exhaust) / drive.force) * (1 - Math.exp(-cost / drive.exhaust));

const MOON_GIVEN = {
  mass: 0.0123 * EARTH_MASS,
  orbit: 0.00257 * ASTRONOMICAL_UNIT,
  stretch: 0.0046,
};

const WAY_LOST =
  "a way to another planet ends unsettled, 1e10 to 6e11 m off on three given worlds that stand upright and on more that lean, with no trouble given: issue #469, architecture.md";

const WAY_DOWN_LOST =
  "a way down from a moon ends unsettled and under the ground, 850 to 900 km under it on a given Earth with its Moon, as a pass bound to its planet is read off a curve between two far points of the forecast: issue #600, architecture.md";

const rockAt = (
  earths: number,
  units: number,
  stretch: number,
  moons: GivenPlanet["moons"] = [],
  tilt = 0,
): GivenPlanet => ({
  orbit: units * ASTRONOMICAL_UNIT,
  stretch,
  mass: earths * EARTH_MASS,
  made: { gas: 0 },
  moons,
  tilt,
});

const givenRails = (suns: number, planets: GivenPlanet[]) => {
  const system = surveyed(1, {
    star: null,
    age: GIGAYEAR,
    layout: { star: { mass: suns * SUN_MASS }, zones: [{ planets }] },
  });
  const rails = railsOf(system);
  const parked = (id: number, time: number): Flight => {
    const height = Math.max(2e5, 0.05 * rails.radii[id]);
    return createFlight(time, [...circling(rails, system, id, height, time), PARKED_MASS]);
  };
  return { rails, parked };
};

test("a way to a moon is found, and the engine flies the ship past it at the height asked: architecture.md", () => {
  const { rails, parked, heightOf, planet, moon, moonOrbit, label } = scene();
  const fly = createFlyer(rails);
  const flight = parked(planet, MOON_START);
  const kick = { ...blank, time: MOON_START + 600 };
  const { way, trouble } = found(
    seek({ rails, fly, flight, plan: [], kick, target: moon, height: 1e5 }),
  );
  assert.equal(trouble, null);
  assert.ok(way?.settled);
  const wanted = rails.radii[moon] + 1e5;
  assert.ok(Math.abs(way.approach.gap - wanted) < 1e3);
  const nearest = moonOrbit.orbit * (1 - moonOrbit.stretch) - rails.domains[moon];
  const start = rails.radii[planet] + heightOf(planet);
  const turned = turnedBetween(rails, flight, planet, moon);
  const least = hohmannOf(rails.pulls[planet], start, nearest);
  const most = ABOVE_HOHMANN * turnedHohmannOf(rails.pulls[planet], start, nearest, turned);
  assert.ok(
    way.cost >= least && way.cost <= most,
    `${label}: ${way.cost} m/s where the transfer of Hohmann takes ${least}, and ${most} at most turned by ${turned}`,
  );

  const forecast = createForecast(rails, fly, flight, [way.kick], null, 4000);
  while (!forecast.done) {
    forecast.extend(64);
  }
  const size = Math.hypot(...forecast.pushes);
  const span = burnFor(drive, PARKED_MASS, size);
  const rocket = rocketSpanOf(way.cost);
  assert.ok(
    Math.abs(span / rocket - 1) < 1e-3,
    `${label}: ${span} s where the rocket takes ${rocket}`,
  );
  const burn: Burn = {
    ...drive,
    heading: "hold",
    about: planet,
    held: {
      x: forecast.pushes[0] / size,
      y: forecast.pushes[1] / size,
      z: forecast.pushes[2] / size,
    },
  };
  const real = createFlight(flight.time, flight.state);
  while (real.time < way.kick.time - span / 2) {
    fly(real, way.kick.time - span / 2, null, 64);
  }
  while (real.time < way.kick.time + span / 2) {
    fly(real, way.kick.time + span / 2, burn, 64);
  }
  const rest = createForecast(rails, fly, real, [], null, 4000);
  while (!rest.done) {
    rest.extend(64);
  }
  const pass = approachOf(rest, rails, moon, real.time);
  assert.ok(pass !== null && !pass.struck);
  assert.ok(Math.abs(pass.gap - wanted) < 5e3);
});

test("a way to the Moon of a given Earth costs a tenth over the transfer of Hohmann at most, and over one that turns its plane as it leaves when the Moon leans", async (t) => {
  for (const tip of [0, 0.2, 0.8]) {
    await t.test(`a Moon that leans ${tip}`, () => {
      const { rails, parked } = givenRails(1, [rockAt(1, 1, 0.01, [{ ...MOON_GIVEN, tip }])]);
      const flight = parked(1, MOON_START);
      const kick = { ...blank, time: MOON_START + 600 };
      const fly = createFlyer(rails);
      const { way } = found(seek({ rails, fly, flight, plan: [], kick, target: 2, height: 1e5 }));
      assert.ok(way?.settled);
      const start = rails.radii[1] + Math.max(2e5, 0.05 * rails.radii[1]);
      const nearest = MOON_GIVEN.orbit * (1 - MOON_GIVEN.stretch) - rails.domains[2];
      const turned = turnedBetween(rails, flight, 1, 2);
      assert.ok(tip === 0 ? turned < 1e-6 : turned > 0.3 * tip, `turned by ${turned}`);
      const least = hohmannOf(rails.pulls[1], start, nearest);
      const most = ABOVE_HOHMANN * turnedHohmannOf(rails.pulls[1], start, nearest, turned);
      assert.ok(way.cost >= least && way.cost <= most, `${least} ${way.cost} ${most}`);
    });
  }
});

test("the push an engine takes minutes to give, given at once, misses the Moon of a given Earth", () => {
  const { rails, parked } = givenRails(1, [rockAt(1, 1, 0.01, [MOON_GIVEN])]);
  const fly = createFlyer(rails);
  const flight = parked(1, MOON_START);
  const kick = { ...blank, time: MOON_START + 600 };
  const { way } = found(seek({ rails, fly, flight, plan: [], kick, target: 2, height: 1e5 }));
  assert.ok(way?.settled);
  const sudden = createForecast(rails, fly, flight, [{ ...way.kick, drive: null }], null, 4000);
  while (!sudden.done) {
    sudden.extend(64);
  }
  const other = approachOf(sudden, rails, 2, way.kick.time);
  const off = Math.abs((other?.gap ?? Number.NaN) - rails.radii[2] - 1e5);
  assert.ok(off > 1e6, `${off} m off after ${way.cost} m/s`);
});

interface Crossing {
  suns: number;
  inner: [units: number, stretch: number];
  outer: [units: number, stretch: number];
  lean: number;
  lost: ("out" | "in")[];
}

const CROSSINGS: Crossing[] = [
  { suns: 1, inner: [1, 0.0167], outer: [1.52, 0.093], lean: 0, lost: ["in"] },
  { suns: 1, inner: [1, 0.0167], outer: [1.52, 0.093], lean: 1.2, lost: ["out", "in"] },
  { suns: 1, inner: [1, 0.05], outer: [5, 0.05], lean: 0, lost: ["out"] },
  { suns: 0.225, inner: [20.7, 0.35], outer: [41, 0.46], lean: 0, lost: ["out"] },
  { suns: 0.225, inner: [20.7, 0.05], outer: [41, 0.05], lean: 0, lost: [] },
];

function beyondOf(
  { rails, parked }: Pick<ReturnType<typeof givenRails>, "rails" | "parked">,
  from: number,
  target: number,
) {
  const { way, trouble } = found(
    seek({
      rails,
      fly: createFlyer(rails),
      flight: parked(from, PLANET_START),
      plan: [],
      kick: { ...blank, time: PLANET_START + 600 },
      target,
      height: 1e6,
    }),
  );
  assert.equal(trouble, null);
  assert.ok(way !== null);
  return { way, off: Math.abs(way.approach.gap - rails.radii[target] - 1e6) };
}

test("a way to another planet leaves the hold of the first and passes the second as asked", async (t) => {
  for (const { suns, inner, outer, lean, lost } of CROSSINGS) {
    const flown = givenRails(
      suns,
      [inner, outer].map((orbit) => rockAt(0.1, ...orbit, [], lean)),
    );
    for (const way of ["out", "in"] as const) {
      const label = `${way} between ${inner[0]} and ${outer[0]} AU, stretched ${inner[1]} and ${outer[1]}, leaning by ${lean}, round ${suns} Suns`;
      await t.test(label, { todo: lost.includes(way) ? WAY_LOST : false }, () => {
        const { way: led, off } = way === "out" ? beyondOf(flown, 1, 2) : beyondOf(flown, 2, 1);
        assert.ok(led.settled && off < 5e3, `${off} m off`);
      });
    }
  }
  const { rails, parked, planet, beside, label } = scene();
  const { way, off } = beyondOf({ rails, parked }, planet, beside);
  await t.test(label, { todo: way.settled ? false : WAY_LOST }, () => {
    assert.ok(way.settled && off < 5e3, `${off} m off`);
  });
});

const PUSH_WASTED =
  "a way between two given planets costs 10.7 km/s where the conic between its two places asks 6.4, as one settled way in six costs 1.4 to 2 times that: issue #469, architecture.md";

interface RoundWay {
  suns: number;
  inner: number;
  outer: number;
  led: "out" | "in";
  isWasted?: boolean;
}

const ROUND_WAYS: RoundWay[] = [
  { suns: 1, inner: 1, outer: 1.3, led: "out" },
  { suns: 1, inner: 1, outer: 1.3, led: "in" },
  { suns: 1, inner: 1, outer: 2, led: "in", isWasted: true },
  { suns: 1, inner: 0.4, outer: 0.7, led: "in" },
  { suns: 0.3, inner: 0.3, outer: 0.5, led: "in" },
];

test("a way between upright planets on round orbits costs what the conic between its two places asks, and never less than the transfer of Hohmann: architecture.md", async (t) => {
  for (const { suns, inner, outer, led, isWasted = false } of ROUND_WAYS) {
    const label = `${led} between ${inner} and ${outer} AU round ${suns} Suns`;
    const given = givenRails(
      suns,
      [inner, outer].map((units) => ({ ...rockAt(1, units, 0), told: { lean: 0 } })),
    );
    const { rails, parked } = given;
    const [from, to] = led === "out" ? [1, 2] : [2, 1];
    const { way, off } = beyondOf(given, from, to);
    assert.ok(way.settled && off < 5e3, `${label}: ${off} m off`);
    const { time } = way.kick;
    const { state } = parked(from, time);
    const [sun, own] = [0, from].map((id) => rails.pulls[id]);
    const start = Math.hypot(
      ...[0, 1, 2].map((axis) => state[axis] - placedAt(rails, from, time)[axis]),
    );
    const burnTo = (free: number) =>
      Math.sqrt(free ** 2 + (2 * own) / start) - Math.sqrt(own / start);
    const aroundSun = (id: number, then: number) => {
      const [body, star] = [id, 0].map((each) => placedAt(rails, each, then));
      return body.map((part, axis) => part - star[axis]);
    };
    const leaving = aroundSun(from, time);
    const coming = aroundSun(to, way.approach.time);
    const pole = roundOf(leaving, new Float64Array(6));
    const leg = lambert(
      sun,
      [leaving[0], leaving[1], leaving[2]],
      [coming[0], coming[1], coming[2]],
      way.approach.time - time,
      [pole[0], pole[1], pole[2]],
    );
    assert.ok(leg !== null);
    const asked = burnTo(Math.hypot(...leg.leave.map((part, axis) => part - leaving[3 + axis])));
    const [leaves, comes] = led === "out" ? [inner, outer] : [outer, inner];
    const least = burnTo(hohmannOf(sun, leaves * ASTRONOMICAL_UNIT, comes * ASTRONOMICAL_UNIT));
    const told = `${label}: ${way.cost} m/s where the conic asks ${asked} and the transfer of Hohmann ${least}`;
    assert.ok(way.cost >= least, told);
    await t.test(label, { todo: isWasted ? PUSH_WASTED : false }, () => {
      assert.ok(Math.abs(way.cost / asked - 1) < ABOVE_CONIC, told);
    });
  }
});

const MOON_ASKED = Array.from({ length: 29 }, (_, at) => 1000 + 700 * at);

test("a way down to the body a moon circles is found from the moon", async (t) => {
  const downOf = (
    { rails, parked }: Pick<ReturnType<typeof givenRails>, "rails" | "parked">,
    [moon, planet]: [number, number],
    time: number,
  ) => {
    const { way, trouble } = found(
      seek({
        rails,
        fly: createFlyer(rails),
        flight: parked(moon, 0),
        plan: [],
        kick: { ...blank, time },
        target: planet,
        height: 3e5,
      }),
    );
    assert.equal(trouble, null);
    assert.ok(way !== null);
    return { way, over: way.approach.gap - rails.radii[planet] };
  };
  const earth = givenRails(1, [rockAt(1, 1, 0.01, [MOON_GIVEN])]);
  const asked = MOON_ASKED.map((time) => ({ time, ...downOf(earth, [2, 1], time) }));
  const missed = asked.filter(({ way }) => !way.settled).map(({ time }) => time);
  await t.test("a given Earth from its Moon at the height asked when it settles", () => {
    for (const { way, over, time } of asked) {
      assert.ok(!way.settled || Math.abs(over - 3e5) < 1500, `${over} m at ${time} s`);
    }
  });
  await t.test("a given Earth from its Moon at 29 moments", { todo: WAY_DOWN_LOST }, () => {
    assert.deepEqual(missed, []);
  });
  const { rails, parked, heightOf, planet, moon: own, label } = scene();
  const { way, over } = downOf({ rails, parked }, [own, planet], 8000);
  const lost = !way.settled && over < 0;
  await t.test(label, { todo: lost ? WAY_DOWN_LOST : false }, () => {
    assert.ok(way.settled, `${over} m`);
    assert.ok(Math.abs(over - 3e5) < 1500);
    const least = fallOf(rails, [own, planet], 8000, rails.radii[own] + heightOf(own));
    assert.ok(
      way.cost >= least / ABOVE_HOHMANN && way.cost <= ABOVE_HOHMANN * least,
      `${way.cost} m/s where a fall of Hohmann from the moon takes ${least}`,
    );
  });
});

test("no way is sought to the body the ship circles, nor from a moon to another planet", () => {
  const { rails, parked, planet, moon, beside } = scene();
  const fly = createFlyer(rails);
  const same = found(
    seek({
      rails,
      fly,
      flight: parked(planet),
      plan: [],
      kick: blank,
      target: planet,
      height: 1e5,
    }),
  );
  assert.equal(same.trouble, "same");
  assert.equal(same.way, null);
  const nested = found(
    seek({
      rails,
      fly,
      flight: parked(moon),
      plan: [],
      kick: blank,
      target: beside,
      height: 1e6,
    }),
  );
  assert.equal(nested.trouble, "nested");
});
