import assert from "node:assert/strict";
import { test } from "node:test";
import { closestOf } from "../census/claims/measures.ts";
import {
  type Body,
  type GivenSystem,
  type Sketch,
  starborn,
  surveySystem,
  type Wreck,
} from "../src/index.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GIGAYEAR, SUN_MASS, YEAR } from "../src/physics.ts";
import { orbitThen } from "../src/system.ts";
import { GATHERED } from "../src/tides.ts";
import { nestedIn, type Ringed } from "./rings.ts";
import { spread } from "./spread.ts";
import { sketched } from "./systems.ts";
import {
  CHASING_AT_RIM,
  icyRinged,
  LONE_GIANT,
  laidAs,
  NESTED,
  planOf,
  RETURNING,
  RING_FED,
  ringBeside,
  type World,
} from "./worlds.ts";

const FED_BY: [world: World, age: number, wreck: Wreck][] = [
  ...CHASING_AT_RIM.map((world): [World, number, Wreck] => [world, 0.02, "gas"]),
  [LONE_GIANT, 0.4, "break"],
  [RETURNING, 0.4, "tide"],
  [RETURNING, 1.5, "return"],
];

test("a ring tells what fed it: the gas of a young planet, a moon that broke, one the tide drew down or one it had gathered itself", async (t) => {
  for (const [world, age, wreck] of FED_BY) {
    await t.test(`${world.label} at ${age} billion years`, () => {
      const rings = laidAs(world, age * GIGAYEAR)
        .bodies.filter(({ parent, physics }) => parent !== null && !starborn(physics))
        .flatMap(({ physics }) => physics.disks);
      assert.ok(
        rings.some((ring) => ring.wreck === wreck),
        `${rings.map((ring) => ring.wreck)}`,
      );
    });
  }
});

test("a moon holds a moon of its own while its tide allows and has none after: Barnes and O'Brien 2002, moon-tides.md", () => {
  const { label, seed } = NESTED;
  const counts = [0.03, 0.1, 0.5, 1, 4.5].map((age) => {
    const { bodies } = sketched(seed, planOf(NESTED, age * GIGAYEAR));
    return nestedIn(bodies, `${label} at ${age} billion years`);
  });
  assert.deepEqual(counts, [1, 1, 1, 0, 0], label);
});

test("a moon of a ring gives way to a moon beyond it no farther than to where it is torn, and is hidden where that leaves it no room: ring-moons.md", () => {
  for (const [orbit, stands] of [
    [2.55e6, false],
    [2.8e6, true],
  ] as const) {
    const world = ringBeside(orbit);
    const { bodies } = laidAs(world);
    const moons = bodies.filter(({ gathered }) => gathered !== null);
    assert.equal(moons.length, stands ? 1 : 0, world.label);
    for (const { parent, physics } of moons) {
      assert.ok(parent !== null, world.label);
      const room = physics.orbit / closestOf(bodies[parent].physics, physics);
      assert.ok(room > 1 && room < 1.1, `${world.label}: ${room} of its tear`);
    }
  }
});

const MERGED_LATE = 1.1 * GIGAYEAR;
const MERGED_PLANET = {
  orbit: 5 * ASTRONOMICAL_UNIT,
  mass: 15 * EARTH_MASS,
  made: { gas: 0.15, water: 0.2 },
  done: MERGED_LATE,
  levels: [
    { time: 5e6 * YEAR, mass: 0.5, gas: 1 },
    { time: MERGED_LATE, mass: 1, gas: 1 },
  ],
  moons: [],
};

test("a ring of a planet that merged late was there before it merged or was fed after", {
  todo: "a moon broken 0.4 billion years before its planet doubled by a merger shows its ring only after the merger, as old as the break: issue #709, rings.md",
}, () => {
  const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [MERGED_PLANET] }] };
  const ringAt = (age: number) =>
    surveySystem(2, { star: null, age, layout }).bodies[1].physics.disks[0];
  const read = MERGED_LATE + 1e7 * YEAR;
  const late = ringAt(read);
  assert.ok(late !== undefined, "it has a ring after it merged");
  const fed = read - late.since;
  const isTold = fed >= MERGED_LATE || ringAt(fed + 1e7 * YEAR) !== undefined;
  assert.ok(isTold, `fed at ${fed / GIGAYEAR} billion years and not there then`);
});

test("some giants are ringed, and some densely", async () => {
  const seeds = Array.from({ length: 60 }, (_, at) => at + 61);
  const parts = await spread<Ringed>(new URL("./rings.ts", import.meta.url), "ringedOf", seeds, 3);
  const giants = parts.reduce((total, part) => total + part.giants, 0);
  const ringed = parts.reduce((total, part) => total + part.ringed, 0);
  const dense = parts.reduce((total, part) => total + part.dense, 0);
  assert.ok(ringed > 0, `${ringed} of ${giants} ringed`);
  assert.ok(dense > 0, `${dense} of ${ringed} ringed densely`);
});

const BORN_READS = [0.01, 0.1, 0.3];

const chasingIn = (world: World) => {
  const { bodies } = laidAs(world);
  const chaser = bodies.find(({ shared }) => shared !== null && shared.sway > Math.PI / 2);
  const lead = bodies.find(({ id }) => id === chaser?.shared?.with);
  const host = bodies.find(({ id }) => id === chaser?.parent);
  assert.ok(chaser !== undefined && lead !== undefined, `${world.label}: no pair chases`);
  assert.ok(host !== undefined && host.physics.disks.length > 0, `${world.label}: no ring`);
  return { world, host, pair: [lead, chaser] };
};

const bornOrGathered = ({ world, host, pair }: ReturnType<typeof chasingIn>) => {
  const early = BORN_READS.map((share) => laidAs(world, share * world.age).bodies);
  return pair.every(
    ({ name, gathered }) =>
      gathered !== null ||
      early.every(
        (bodies) =>
          !bodies.some((each) => each.name === host.name) ||
          bodies.some((each) => each.name === name),
      ),
  );
};

test("a moon of a pair that chases at the rim of a ring is born with its planet or gathered", {
  todo: "a pair that chases at the rim of a dense ring springs after its planet and is marked neither as born with it nor as gathered: issue #213, rings.md and orbits.md",
}, () => {
  for (const each of CHASING_AT_RIM.map(chasingIn)) {
    assert.ok(bornOrGathered(each), each.world.label);
  }
});

const lastOrbitOf = (system: Sketch, { name, physics }: Body): number => {
  let [held, gone] = [physics.age, 13 * GIGAYEAR];
  assert.equal(orbitThen(system, name, gone), null, `${name} is there to the end`);
  for (let halving = 0; halving < 60; halving++) {
    const middle = (held + gone) / 2;
    [held, gone] = orbitThen(system, name, middle) === null ? [held, middle] : [middle, gone];
  }
  return orbitThen(system, name, held) ?? 0;
};

const TURN_READS: [turn: number, ages: number[]][] = [
  [1, [0.2, 0.4, 0.6]],
  [2, [0.8, 1.5, 3]],
  [3, [4, 6, 9]],
];

test("a moon has its own mass on every turn of its ring, all of it in its make or lost", () => {
  const [fallen] = RETURNING.layout.zones[0].planets[0].moons ?? [];
  for (const [turn, ages] of TURN_READS) {
    const born = GATHERED ** turn * fallen.mass;
    for (const age of ages) {
      const { bodies } = laidAs(RETURNING, age * GIGAYEAR);
      const moon = bodies.find(({ gathered }) => gathered !== null);
      const label = `turn ${turn} at ${age}`;
      assert.ok(moon !== undefined && moon.gathered?.turn === turn, label);
      const { mass, iron, rock, ice, gas, lost, vent } = moon.physics;
      const made = iron + rock + ice + gas;
      assert.ok(Math.abs(made - 1) < 1e-4, `${label}: ${made} of its mass in its make`);
      assert.ok(lost >= 0, `${label}: ${lost} kg lost`);
      assert.ok(Math.abs((mass + lost) / born - 1) < 1e-4, `${label}: ${mass} of ${born} kg`);
      const water = ice * mass + lost;
      for (const step of vent?.past ?? []) {
        assert.ok(step.water + step.held <= water * (1 + 1e-4), `${label}: water at ${step.since}`);
      }
    }
  }
});

test("a moon loses some of its ice as it grows in the light of a young star, and falls and feeds a ring with 2e-4 of its planet", () => {
  for (const world of icyRinged(14)) {
    const { bodies } = laidAs(world);
    const moon = bodies.find(({ gathered }) => gathered !== null);
    assert.ok(moon?.gathered !== null && moon !== undefined, world.label);
    const { mass, lost } = moon.physics;
    const fell = (mass + lost) / GATHERED ** moon.gathered.turn / bodies[1].physics.mass;
    assert.ok(Math.abs(fell / RING_FED - 1) < 0.02, `${world.label}: ${fell} of it fell`);
  }
});

test("a moon gathered from a ring of ice is torn at the distance its own density gives", () => {
  for (const [world, least] of [
    ...icyRinged(8).map((world) => [world, 3] as const),
    ...icyRinged(14).map((world) => [world, 1] as const),
  ]) {
    const system = laidAs(world);
    const moons = system.bodies.filter(({ gathered }) => gathered !== null);
    assert.ok(moons.length >= least, `${world.label}: ${moons.length} moons`);
    for (const moon of moons) {
      assert.ok(moon.physics.ice > 0.4, `${world.label}: ${moon.physics.ice} of ice`);
      const share = lastOrbitOf(system, moon) / closestOf(system.bodies[1].physics, moon.physics);
      assert.ok(Math.abs(share - 1) < 1e-3, `${world.label}: torn at ${share} of it`);
    }
  }
});
