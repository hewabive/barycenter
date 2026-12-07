import assert from "node:assert/strict";
import { test } from "node:test";
import { centreOf, clearOf, holdOf, hubOf, nestOf, poleOf, swayOf } from "../src/index.ts";
import { sharing, sketched } from "./systems.ts";

test("neighbours round the first star keep their orbits apart, few of them stretched or tilted", {
  todo: "the module keeps 65 pairs of neighbours whose orbits cross in 43 of seeds 1 to 150, 289 bodies round a first star stretched above 0.15 and 284 leaning more than 0.15 radians: issue #182, layout.md, Known wrong",
}, () => {
  const crossed: number[] = [];
  let stirred = 0;
  let tilted = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const system = sketched(seed, { star: null });
    const planets = system.bodies
      .filter((body) => body.parent === 0 && body.shared === null && body.freed === null)
      .sort((left, right) => left.physics.orbit - right.physics.orbit);
    planets.forEach((planet, index) => {
      const next = planets[index + 1];
      const far = planet.physics.orbit * (1 + planet.physics.stretch);
      if (next && far >= next.physics.orbit * (1 - next.physics.stretch)) {
        crossed.push(seed);
      }
    });
    for (const body of system.bodies) {
      if (body.parent === null || sharing(system, body)) {
        continue;
      }
      stirred += system.bodies[body.parent].parent === null && body.physics.stretch > 0.15 ? 1 : 0;
      tilted += system.bodies[body.parent].parent === null && body.slant > 0.15 ? 1 : 0;
    }
  }
  assert.equal(crossed.length, 0, `crossing in seeds ${crossed.join(", ")}`);
  assert.ok(stirred > 5 && stirred < 120, `stretched ${stirred}`);
  assert.ok(tilted < 150, `tilted ${tilted}`);
});

test("an orbit is an oval in a plane of its own, swept as the pull of its centre bids", () => {
  let tilted = 0;
  let tied = 0;
  let backward = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const system = sketched(seed, { star: null });
    for (const body of system.bodies) {
      const label = `seed ${seed}, ${body.name}`;
      if (body.parent === null || sharing(system, body)) {
        continue;
      }
      const around = system.bodies[body.parent];
      const whole = 1 - swayOf(system, body.id);
      const from = (tick: number) => {
        const at = hubOf(system, body.id, tick);
        const middle = centreOf(system, body.id, tick);
        return {
          x: (at.x - middle.x) / whole,
          y: (at.y - middle.y) / whole,
          z: (at.z - middle.z) / whole,
        };
      };
      const oval = body.physics.stretch;
      const nearest = (-body.phase * body.year) / (2 * Math.PI);
      const near = from(nearest);
      const far = from(nearest + body.year / 2);
      assert.ok(
        Math.abs(Math.hypot(near.x, near.y, near.z) / body.orbit - (1 - oval)) < 1e-6,
        label,
      );
      assert.ok(Math.abs(Math.hypot(far.x, far.y, far.z) / body.orbit - (1 + oval)) < 1e-6, label);
      const start = from(100);
      const later = from(100 + (body.year / 8) * (1 - oval) ** 1.5);
      const sweep = {
        x: start.y * later.z - start.z * later.y,
        y: start.z * later.x - start.x * later.z,
        z: start.x * later.y - start.y * later.x,
      };
      const size = Math.hypot(sweep.x, sweep.y, sweep.z);
      const up = {
        x: Math.sin(body.slant) * Math.sin(body.node),
        y: Math.cos(body.slant),
        z: Math.sin(body.slant) * Math.cos(body.node),
      };
      const along = (sweep.x * up.x + sweep.y * up.y + sweep.z * up.z) / size;
      assert.ok(Math.abs(along - 1) < 1e-6, `${label}: ${along}`);
      const pole = poleOf(body);
      const level = pole.x * up.x + pole.y * up.y + pole.z * up.z;
      if (body.physics.lock !== undefined) {
        assert.ok(Math.abs(level - 1) < 1e-6, label);
      }
      if (around.parent !== null && body.slant === around.tilt) {
        const host = poleOf(around);
        assert.ok(Math.abs(host.x * up.x + host.y * up.y + host.z * up.z - 1) < 1e-6, label);
      }
      tilted += around.parent === null && body.slant > 0.15 ? 1 : 0;
      tied += around.parent === null && body.physics.lock !== undefined ? 1 : 0;
      backward += body.slant > Math.PI / 2 ? 1 : 0;
    }
  }
  assert.ok(tilted > 10, `tilted ${tilted}`);
  assert.ok(tied > 30, `tied ${tied}`);
  assert.ok(backward > 1, `backward ${backward}`);
});

test("the stability of nested orbits follows the published fits", () => {
  const near = (value: number, wanted: number) => Math.abs(value / wanted - 1) < 0.02;
  assert.ok(near(holdOf(0.5, 0), 0.274) && near(holdOf(0.5, 0.5), 0.118));
  assert.ok(near(clearOf(0.5, 0), 2.39) && near(clearOf(0.5, 0.5), 3.6));
  assert.ok(clearOf(0.2, 0.3) === clearOf(0.8, 0.3) && holdOf(0.9, 0.7) > 0);
  assert.ok(near(nestOf(0.5, 0), 3.29) && nestOf(0.5, 0.4) > nestOf(0.5, 0));
  assert.ok(holdOf(0.2, 0.2) > holdOf(0.6, 0.2) && clearOf(0.5, 0.4) > clearOf(0.5, 0.1));
});
