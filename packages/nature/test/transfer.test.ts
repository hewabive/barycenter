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
  type Kick,
  lambert,
  type Outcome,
  type Rails,
  railsOf,
  seek,
} from "../src/index.ts";
import { examplesOf, todosOn } from "./examples.ts";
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

const rocketSpanOf = (cost: number) =>
  ((PARKED_MASS * drive.exhaust) / drive.force) * (1 - Math.exp(-cost / drive.exhaust));

const KICKED_NEAR: Record<string, string> = {
  "seed 1: Artuon, its moon Eldois and Havex":
    "the same push given at once passes Eldois 858 km off the height asked, where the check asks over 1000 km: the 1e6 m was read off Haraon of seed 46 with no source, to be replaced by a law: issue #437, verify.md",
};

const WAY_LOST: Record<string, string> = {
  "seed 1: Artuon, its moon Eldois and Havex":
    "the way from Artuon of seed 1 to Havex ends unsettled, 2.43e12 m off at 1.11e7 m/s, with no trouble given: issue #469, architecture.md",
};

const WAY_DOWN_LOST: Record<string, string> = {
  "seed 1: Artuon, its moon Eldois and Havex":
    "the way down from Eldois of seed 1 at 8000 s ends unsettled, 4.9e5 m under the ground, as a pass bound to its planet is read off a curve between two far points of the forecast: issue #600, architecture.md",
};

test("a way to a moon is found, and the engine flies the ship past it at the height asked: architecture.md", async (t) => {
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
  const least = hohmannOf(rails.pulls[planet], rails.radii[planet] + heightOf(planet), nearest);
  assert.ok(
    way.cost >= least && way.cost <= ABOVE_HOHMANN * least,
    `${label}: ${way.cost} m/s where the transfer of Hohmann takes ${least}`,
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

  const sudden = createForecast(rails, fly, flight, [{ ...way.kick, drive: null }], null, 4000);
  while (!sudden.done) {
    sudden.extend(64);
  }
  const other = approachOf(sudden, rails, moon, way.kick.time);
  const kickedNear = todosOn([label], KICKED_NEAR);
  await t.test(`${label}: the push given at once misses`, { todo: kickedNear(label) }, () => {
    assert.ok(other !== null && Math.abs(other.gap - wanted) > 1e6, `${other?.gap} for ${wanted}`);
  });
});

test("a way to another planet leaves the hold of the first and passes the second as asked", async (t) => {
  const { rails, parked, planet, beside, label } = scene();
  const wayLost = todosOn([label], WAY_LOST);
  await t.test(label, { todo: wayLost(label) }, async (u) => {
    const fly = createFlyer(rails);
    const { way } = found(
      seek({
        rails,
        fly,
        flight: parked(planet, PLANET_START),
        plan: [],
        kick: { ...blank, time: PLANET_START + 600 },
        target: beside,
        height: 1e6,
      }),
    );
    assert.ok(way?.settled);
    assert.ok(Math.abs(way.approach.gap - rails.radii[beside] - 1e6) < 5e3);
    await u.test(
      `${label}: its cost and its time`,
      {
        todo: "the way to another planet costs 4830 to 5440 m/s and takes more than 100 days, bounds read off Haraon of seed 46 with no source, and no law of Hohmann holds between planets on oval orbits: issue #437, verify.md",
      },
      () => {
        const days = (way.approach.time - way.kick.time) / 86400;
        assert.ok(way.cost > 4830 && way.cost < 5440, `${way.cost} m/s`);
        assert.ok(days > 100, `${days} days`);
      },
    );
  });
});

test("a way down to the body a moon circles is found from the moon", async (t) => {
  const { rails, parked, planet, moon, label } = scene();
  const fly = createFlyer(rails);
  const { way } = found(
    seek({
      rails,
      fly,
      flight: parked(moon),
      plan: [],
      kick: { ...blank, time: 8000 },
      target: planet,
      height: 3e5,
    }),
  );
  await t.test(label, { todo: todosOn([label], WAY_DOWN_LOST)(label) }, () => {
    assert.ok(way?.settled, `${way === null ? null : way.approach.gap - rails.radii[planet]} m`);
    assert.ok(Math.abs(way.approach.gap - rails.radii[planet] - 3e5) < 1500);
    assert.ok(way.cost < 1200);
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
