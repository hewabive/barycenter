import assert from "node:assert/strict";
import { test } from "node:test";
import { hittingOf } from "../census/claims/measures.ts";
import { centredOf } from "../src/courses.ts";
import {
  assemble,
  evolve,
  GIGAYEAR,
  GRAVITY,
  JUPITER_MASS,
  jacobiOf,
  type Sketch,
  type Survey,
  standingsOf,
  starborn,
  surveySystem,
  trial,
} from "../src/index.ts";
import { offsetOf } from "../src/resonance.ts";
import { orbitThen, tracedSystem } from "../src/system.ts";
import { surveyed } from "./systems.ts";
import {
  CYCLED,
  ICY_BY_DWARF,
  LEANING_GIANT,
  LEANING_THEN,
  planOf,
  RING_BORN,
  STRETCHED_ACROSS,
} from "./worlds.ts";

test("a planet in its cycles loses for good, and on its record, the moons its narrowest hold leaves", async (t) => {
  for (const world of CYCLED) {
    await t.test(world.label, () => {
      const late = tracedSystem(1, planOf(world));
      const planetOf = ({ bodies }: Sketch) =>
        bodies.find(({ slanted, physics }) => slanted !== null && physics.gas > 0.1);
      const cycled = planetOf(late);
      assert.equal(cycled?.slanted?.by, "cycles");
      const seen = new Set<string>();
      const lost = new Set<string>();
      let widest = 0;
      for (const age of [0.01, 0.015, 0.02, 0.025, 0.03, 0.033, 0.1, 0.3, 0.6, 1.2]) {
        const system = surveySystem(1, planOf(world, age * GIGAYEAR));
        const standings = standingsOf(system, jacobiOf(system));
        const planet = planetOf(system);
        widest = Math.max(widest, planet?.physics.stretch ?? 0);
        const moons = system.bodies.filter(({ parent }) => parent === planet?.id);
        for (const { id, name } of moons) {
          assert.ok(standings[id].hold < 0.361, `${name} at ${age}: ${standings[id].hold}`);
          assert.ok(!lost.has(name), `${name} is back at ${age}`);
          assert.ok(orbitThen(late, name, age * GIGAYEAR) !== null, `${name} at ${age}`);
          seen.add(name);
        }
        for (const name of seen) {
          if (moons.every((moon) => moon.name !== name)) {
            lost.add(name);
            assert.equal(orbitThen(late, name, age * GIGAYEAR), null, `${name} at ${age}`);
          }
        }
      }
      assert.ok(widest > 0.5, `stretched to ${widest}`);
      assert.ok(lost.size > 0 && seen.size > lost.size, `${lost.size} of ${seen.size} lost`);
    });
  }
});

const areStillMeeting = ({ bodies }: Survey, one: number, other: number): boolean => {
  const [low, high] = [one, other]
    .map((id) => bodies[id])
    .toSorted((left, right) => left.physics.orbit - right.physics.orbit);
  if (low.parent === null || low.parent !== high.parent) {
    return false;
  }
  const { physics } = bodies[low.parent];
  const far = low.physics.orbit * (1 + low.physics.stretch);
  const near = high.physics.orbit * (1 - high.physics.stretch);
  return starborn(physics) && far >= near && physics.age < hittingOf(low, high, physics.mass);
};

test("made systems keep their bodies for three hundred turns when all pull on all, but for two whose paths cross and that have yet to hit each other: encounters.md", async (t) => {
  let [asked, still] = [0, 0];
  for (let seed = 1; seed <= 5; seed++) {
    await t.test(`seed ${seed}`, () => {
      const system = surveyed(seed, { star: null });
      const { losses } = trial(system, 300);
      const meets = losses.map(({ body, other }) => areStillMeeting(system, body, other));
      assert.deepEqual(
        losses.filter((_, at) => !meets[at]),
        [],
      );
      asked += system.bodies.length;
      still += meets.filter(Boolean).length;
    });
  }
  assert.ok(asked > 60 && still < 0.05 * asked, `${still} of ${asked} bodies left out`);
});

test("a moon torn from its planet does not go on crossing the orbit of that planet", {
  todo: "nothing meets a body set free: it runs into the planet it left within 18 turns, issue #704",
}, () => {
  const system = surveySystem(1, planOf(ICY_BY_DWARF));
  const { label } = ICY_BY_DWARF;
  assert.ok(
    system.bodies.some(({ freed }) => freed !== null),
    label,
  );
  assert.deepEqual(trial(system, 300).losses, [], label);
});

test("a moon of a planet in gas lies in the plane of its side of the Laplace radius the planet has then: moon-tides.md", () => {
  let [inside, beyond] = [0, 0];
  const given = [0.02, LEANING_GIANT.age / GIGAYEAR].map((age) => ({
    of: LEANING_GIANT.label,
    age,
    system: surveySystem(1, planOf(LEANING_GIANT, age * GIGAYEAR)),
  }));
  const made = [
    [9, 0.02],
    [33, 0.02],
    [37, 0.02],
    [57, 0.7],
    [8, 0.02],
    [24, 0.02],
    [26, 0.02],
  ].map(([seed, age]) => ({
    of: `seed ${seed}`,
    age,
    system: surveyed(seed, { star: null, age: age * GIGAYEAR }),
  }));
  for (const { of, age, system } of [...given, ...made]) {
    const standings = standingsOf(system, jacobiOf(system));
    for (const { id, name, parent, gathered, shared } of system.bodies) {
      const host = parent === null ? null : system.bodies[parent];
      if (host === null || gathered !== null || shared !== null) {
        continue;
      }
      const tilt = host.tilt ?? 0;
      const leaning = Math.min(tilt, Math.PI - tilt) > 0.02;
      if (host.physics.mass > 13 * JUPITER_MASS || !(host.physics.gas > 0) || !leaning) {
        continue;
      }
      const { lean, laplace } = standings[id];
      const label = `${of} at ${age}, ${name}: ${lean} at ${laplace}`;
      if (laplace > 1.05) {
        beyond += 1;
        assert.ok(Math.abs(lean - tilt) > 1e-3, label);
      } else if (laplace < 0.95) {
        inside += 1;
        assert.ok(lean > 1e-3, label);
      }
    }
  }
  assert.ok(inside > 4 && beyond > 4, `${inside} inside, ${beyond} beyond`);
});

test("a moon lies in the plane of its side of the Laplace radius of its planet and moons as listed: growing, after the star has shed, once a moon has dried: moon-tides.md", () => {
  for (const world of LEANING_THEN) {
    const system = surveySystem(1, planOf(world));
    const standings = standingsOf(system, jacobiOf(system));
    const planet = system.bodies.find(({ parent }) => parent === 0);
    const rows = system.bodies
      .filter(({ parent }) => parent === planet?.id)
      .map(({ id }) => standings[id])
      .filter(({ laplace }) => Math.abs(laplace - 1) > 1e-3);
    const beyond = rows.filter(({ laplace }) => laplace > 1);
    assert.ok(beyond.length > 0 && beyond.length < rows.length, `${world.label}: one side alone`);
    for (const { lean, laplace } of rows) {
      const plane = laplace > 1 ? 0 : (planet?.tilt ?? 0);
      assert.ok(Math.abs(lean - plane) < 0.01, `${world.label}: ${lean} at ${laplace} radii`);
    }
  }
});

test("a moon its planet's ring gathered lies in the plane of its side of the Laplace radius, as one born with the planet: moon-tides.md", () => {
  const system = surveySystem(1, planOf(RING_BORN));
  const standings = standingsOf(system, jacobiOf(system));
  const [moon, ...others] = system.bodies.filter(({ gathered }) => gathered !== null);
  assert.ok(moon !== undefined && others.length === 0, RING_BORN.label);
  const { lean, laplace } = standings[moon.id];
  assert.ok(laplace > 1.05 && lean < 0.01, `${RING_BORN.label}: ${lean} at ${laplace} radii`);
});

const CROSSING_PLACES = 6;

test("a trial loses a body stretched across its neighbour within its first turns, from some places along its orbit and not from others", () => {
  const system = surveySystem(1, planOf(STRETCHED_ACROSS));
  const { label } = STRETCHED_ACROSS;
  const [star, near, far] = system.bodies;
  const { orbit, stretch } = far.physics;
  assert.equal(system.bodies.length, 3, label);
  assert.ok(
    orbit * (1 - stretch) < near.physics.orbit && orbit * (1 + stretch) > near.physics.orbit,
    label,
  );
  const flat = { slant: 0, node: 0, apse: 0, phase: 0 };
  const losses = Array.from({ length: CROSSING_PLACES }, (_, place) => {
    const phase = (2 * Math.PI * place) / CROSSING_PLACES;
    const bodies = [star, { ...near, ...flat }, { ...far, ...flat, phase }];
    return trial({ ...system, bodies }, 300).losses;
  });
  const lost = losses.flat();
  assert.ok(lost.length > 0 && losses.some((from) => from.length === 0), `${lost.length} lost`);
  for (const { body, other, kind, turns } of lost) {
    assert.deepEqual([body, other, kind], [far.id, near.id, "encounter"], label);
    assert.ok(turns < 3, `${label}: after ${turns} turns`);
  }
});

const UP = { x: 0, y: 0, z: 1 };

const placed = (pull: number, orbit: number, stretch: number, nearest: number, along: number) => {
  let anomaly = along;
  for (let turn = 0; turn < 30; turn++) {
    anomaly -= (anomaly - stretch * Math.sin(anomaly) - along) / (1 - stretch * Math.cos(anomaly));
  }
  const pace = Math.sqrt(pull / orbit ** 3) / (1 - stretch * Math.cos(anomaly));
  const narrow = Math.sqrt(1 - stretch ** 2);
  const x = orbit * (Math.cos(anomaly) - stretch);
  const y = orbit * narrow * Math.sin(anomaly);
  const vx = -orbit * pace * Math.sin(anomaly);
  const vy = orbit * pace * narrow * Math.cos(anomaly);
  const [cosine, sine] = [Math.cos(nearest), Math.sin(nearest)];
  return {
    at: [cosine * x - sine * y, sine * x + cosine * y, 0],
    speed: [cosine * vx - sine * vy, sine * vx + cosine * vy, 0],
  };
};

const longitudesOf = (pull: number, x: number, y: number, vx: number, vy: number) => {
  const reach = Math.hypot(x, y);
  const spin = x * vy - y * vx;
  const ex = (vy * spin) / pull - x / reach;
  const ey = (-vx * spin) / pull - y / reach;
  const stretch = Math.hypot(ex, ey);
  const nearest = Math.atan2(ey, ex);
  const half = Math.tan((Math.atan2(y, x) - nearest) / 2);
  const anomaly = 2 * Math.atan(Math.sqrt((1 - stretch) / (1 + stretch)) * half);
  return { nearest, along: nearest + anomaly - stretch * Math.sin(anomaly) };
};

test("a pair laid in step at the centre of its angle stays there for ten thousand turns", () => {
  const io = { mass: 8.93e22, orbit: 4.217e8, stretch: 0.004 };
  const europa = 4.8e22;
  const step = { fast: 2, slow: 1 };
  const swing = (turned: number) => {
    const offset = offsetOf(step, io.stretch, europa / JUPITER_MASS);
    const outer = io.orbit * (2 * (1 + offset)) ** (2 / 3);
    const inner = { node: 0, apse: 0.7, phase: 1.3 };
    const laid = centredOf(inner, { node: 0 }, step);
    const pulls = [JUPITER_MASS + io.mass, JUPITER_MASS + io.mass + europa].map(
      (mass) => GRAVITY * mass,
    );
    const one = placed(pulls[0], io.orbit, io.stretch, inner.apse, inner.phase);
    const two = placed(pulls[1], outer, 5e-4, laid.apse, laid.phase + turned);
    const jacobi = assemble(
      [
        { parent: null, mass: JUPITER_MASS, radius: 7e7, orbit: 0, bulge: 0, pole: UP },
        { parent: 0, mass: io.mass, radius: 1.8e6, orbit: io.orbit, bulge: 0, pole: UP },
        { parent: 0, mass: europa, radius: 1.56e6, orbit: outer, bulge: 0, pole: UP },
      ],
      new Float64Array([0, 0, 0, ...one.at, ...two.at]),
      new Float64Array([0, 0, 0, ...one.speed, ...two.speed]),
    );
    let widest = 0;
    const run = evolve(jacobi, {
      cut: 0,
      span: 1e4 * jacobi.years[1],
      sample: (_, offsets, rates, ids) => {
        const [near, far] = [1, 2].map((id, at) => {
          const seat = 3 * ids.indexOf(id);
          return longitudesOf(
            pulls[at],
            offsets[seat],
            offsets[seat + 1],
            rates[seat],
            rates[seat + 1],
          );
        });
        const angle = 2 * far.along - near.along - near.nearest;
        widest = Math.max(widest, Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle))));
      },
    });
    assert.equal(run.mishap, null);
    return (widest * 180) / Math.PI;
  };
  const centred = swing(0);
  assert.ok(centred < 30, `librates by ${centred} degrees`);
  const aside = swing(1.5);
  assert.ok(aside > 150, `laid aside it circulates, ${aside} degrees`);
});
