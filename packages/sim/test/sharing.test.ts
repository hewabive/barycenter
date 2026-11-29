import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import {
  type Physics,
  poseOf,
  positionOf,
  sketchSystem,
  starborn,
  weightOf,
  wrapped,
} from "../src/index.ts";

test("bodies that share an orbit keep apart and trade places", () => {
  let chases = 0;
  let rimmed = 0;
  let moons = 0;
  let planets = 0;
  for (let seed = 1201; seed <= 1800; seed++) {
    const system = sketchSystem(seed, { settled: seed % 3 === 0, star: null });
    for (const body of system.bodies) {
      const { shared } = body;
      if (shared === null || body.parent === null) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      const lead = system.bodies[shared.with];
      const host = system.bodies[body.parent];
      assert.equal(lead.parent, body.parent, label);
      assert.equal(lead.shared, null, label);
      assert.equal(body.physics.orbit, lead.physics.orbit, label);
      assert.equal(body.physics.year, lead.physics.year, label);
      assert.ok(body.physics.mass <= lead.physics.mass, label);
      const chasing = shared.sway > Math.PI / 2;
      const part = (body.physics.mass + lead.physics.mass) / host.physics.mass;
      assert.ok(part < (chasing ? 1 / 1200 : 1 / 27), `${label}: light enough to last`);
      assert.ok(shared.chase > 2 * body.physics.year && shared.year > body.year, label);
      const others = system.bodies.filter((other) => other.shared?.with === lead.id);
      const ahead = (tick: number) =>
        shared.ahead + poseOf(system, body.id, tick).shift - poseOf(system, lead.id, tick).shift;
      const wider = (tick: number) =>
        poseOf(system, body.id, tick).scale - poseOf(system, lead.id, tick).scale;
      const ticks = Array.from({ length: 96 }, (_, step) => (step * shared.year) / 96);
      const angles = ticks.map(ahead);
      const least = shared.ahead - shared.sway;
      const most = shared.ahead + shared.sway;
      assert.ok(Math.min(...angles) > least - 1e-9 && Math.max(...angles) < most + 1e-9, label);
      assert.ok(Math.max(...angles) - Math.min(...angles) > 1.9 * shared.sway, label);
      const turned = body.apse - lead.apse - shared.ahead;
      assert.ok(
        Math.abs(Math.sin(turned / 2)) < 1e-4,
        `${label}: its nearest point turned with it`,
      );
      for (const tick of ticks) {
        const one = positionOf(system, lead.id, tick);
        const other = positionOf(system, body.id, tick);
        const apart = Math.hypot(one.x - other.x, one.y - other.y, one.z - other.z);
        assert.ok(apart > lead.radius + body.radius, `${label}: the two never touch on screen`);
        const turn = ahead(tick + 1e-3 * shared.year) - ahead(tick);
        if (Math.abs(wider(tick)) > 0.3 * shared.lane) {
          assert.ok(turn * wider(tick) < 0, `${label}: the one on the wider orbit falls behind`);
        }
        if (others.length === 1) {
          const weighed =
            weightOf(system, body.id) * (poseOf(system, body.id, tick).shift + shared.ahead) +
            weightOf(system, lead.id) * poseOf(system, lead.id, tick).shift;
          assert.ok(Math.abs(weighed) < 1e-9 * weightOf(system, lead.id), label);
        }
      }
      const gaps = ticks.map(wider);
      assert.ok(Math.abs(Math.max(...gaps) / shared.lane - 1) < 0.02, label);
      assert.ok(Math.abs(Math.min(...gaps) / shared.lane + 1) < 0.02, label);
      if (chasing) {
        assert.ok(wrapped(host.physics), label);
        const laid = (physics: Physics) => physics.mass + physics.lost;
        assert.ok(laid(lead.physics) < 6 * laid(body.physics), `${label}: of like mass`);
        const rim = Math.max(0, ...host.physics.disks.map((disk) => disk.outer));
        const near = Math.max(4 * host.physics.radius, 1.5 * rim);
        assert.ok(body.physics.orbit > rim && body.physics.orbit < near, label);
        rimmed += rim > 0 ? 1 : 0;
        chases += 1;
      } else {
        assert.ok(Math.abs(Math.abs(shared.ahead) - Math.PI / 3) < 1e-4, label);
        assert.ok(shared.sway < 0.36, label);
        planets += starborn(host.physics) ? 1 : 0;
        moons += starborn(host.physics) ? 0 : 1;
      }
    }
  }
  assert.ok(chases > 0 && chases < 40, `pairs that trade places ${chases}`);
  assert.ok(rimmed > 0 && rimmed <= chases, `${rimmed} of them still at the rim of a ring`);
  assert.ok(moons > 150 && moons < 2500, `moons at the points ahead of and behind a moon ${moons}`);
  assert.ok(planets > 0 && planets < 25, `planets that share an orbit ${planets}`);
});

test("a system comes out the same after others made in the same process", () => {
  const seeds = [1799, 1800];
  const madeOf = (seed: number) => sketchSystem(seed, { settled: seed % 3 === 0, star: null });
  const here = JSON.stringify(seeds.map(madeOf));
  const index = new URL("../src/index.ts", import.meta.url).href;
  const alone = execFileSync(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      `const { sketchSystem } = await import(${JSON.stringify(index)});
      const made = ${JSON.stringify(seeds)}.map((seed) =>
        sketchSystem(seed, { settled: seed % 3 === 0, star: null }));
      process.stdout.write(JSON.stringify(made));`,
    ],
    { encoding: "utf8", maxBuffer: 1 << 28 },
  );
  assert.equal(alone, here);
});
