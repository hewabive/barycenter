import assert from "node:assert/strict";
import { test } from "node:test";
import { centredOf } from "../src/courses.ts";
import { GROWN_MOST } from "../src/disks.ts";
import {
  assemble,
  BROWN_LEAST,
  evolve,
  GIGAYEAR,
  GRAVITY,
  JUPITER_MASS,
  jacobiOf,
  standingsOf,
  starborn,
  surveySystem,
  trial,
} from "../src/index.ts";
import { offsetOf } from "../src/resonance.ts";
import { orbitThen } from "../src/system.ts";

const LEAN = [0.96, 2.269];

test("neighbors keep six Hill radii apart and moons stay well inside the hold of their host", () => {
  let planets = 0;
  let moons = 0;
  let level = 0;
  for (const seed of [...Array.from({ length: 140 }, (_, at) => at + 1), 181, 244, 324]) {
    const system = surveySystem(seed, { star: null });
    const jacobi = jacobiOf(system);
    const standings = standingsOf(system, jacobi);
    for (const body of system.bodies) {
      const { id, parent, physics } = body;
      const parted =
        body.freed !== null || system.bodies.some(({ freed }) => freed?.from === body.name);
      if (parent === null || starborn(physics) || body.shared !== null || parted) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      const { gap, hold, lean, laplace } = standings[id];
      const host = system.bodies[parent];
      const led = system.bodies.some((other) => other.shared?.with === id);
      if (starborn(host.physics)) {
        const heavy = system.bodies.some(
          (other) => other.parent === parent && other.physics.mass >= BROWN_LEAST,
        );
        planets += 1;
        assert.ok(heavy || gap > 5.99, `${label}: ${gap}`);
        continue;
      }
      if (host.parent === null || !starborn(system.bodies[host.parent].physics)) {
        continue;
      }
      moons += 1;
      const sun = system.bodies[host.parent];
      const fed = sun.passages.some(({ kind }) => kind === "took");
      const growing = sun.physics.age < GROWN_MOST;
      const dried = Math.cbrt((host.physics.mass + host.physics.lost) / host.physics.mass);
      const most = (fed ? 0.491 : growing ? 0.361 / Math.cbrt(0.6) : 0.361) * dried;
      assert.ok(hold < most, `${label}: ${hold}`);
      assert.ok(led || gap > 4.99 / dried, `${label}: ${gap}`);
      if (laplace > 1.05) {
        level += lean < 1e-3 ? 1 : 0;
        assert.ok(fed || lean < LEAN[0] + 1e-3 || lean > LEAN[1] - 1e-3, `${label}: ${lean}`);
      }
      const sharers = system.bodies.filter((other) => other.shared?.with === id);
      assert.ok(sharers.length === 0 || hold < 0.07, `${label}: ${hold}`);
    }
  }
  assert.ok(planets > 600 && moons > 600);
  assert.ok(level > 0.25 * moons, `${level} of ${moons}`);
});

test("a planet in its cycles loses for good, and on its record, the moons its narrowest hold leaves", () => {
  const ages = [0.002, 0.0025, 0.003, 0.006, 0.008, 0.01, 0.03, 0.1, 0.3, 0.5, 0.85, 0.913, 1, 1.2];
  const late = surveySystem(69, { star: null, age: 1.2 * GIGAYEAR });
  assert.equal(late.bodies.find(({ name }) => name === "Ritul")?.slanted?.by, "cycles");
  const seen = new Set<string>();
  const lost = new Set<string>();
  for (const age of ages.map((share) => share * GIGAYEAR)) {
    const system = surveySystem(69, { star: null, age });
    const standings = standingsOf(system, jacobiOf(system));
    const ritul = system.bodies.find(({ name }) => name === "Ritul");
    const moons = system.bodies.filter(({ parent }) => parent === ritul?.id);
    for (const { id, name } of moons) {
      assert.ok(standings[id].hold < 0.361, `${name} at ${age}: ${standings[id].hold}`);
      assert.ok(!lost.has(name) && orbitThen(late, name, age) !== null, `${name} at ${age}`);
      seen.add(name);
    }
    for (const name of seen) {
      if (moons.every((moon) => moon.name !== name)) {
        lost.add(name);
        assert.equal(orbitThen(late, name, age), null, `${name} at ${age}`);
      }
    }
  }
  assert.ok(lost.has("Suran") && lost.has("Havem") && seen.size > lost.size, [...lost].join());
});

test("made systems keep their bodies for three hundred turns when all pull on all", () => {
  for (let seed = 1; seed <= 6; seed++) {
    const system = surveySystem(seed, { star: null });
    const { losses } = trial(system, 300);
    assert.deepEqual(losses, [], `seed ${seed}`);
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
