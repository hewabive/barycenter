import assert from "node:assert/strict";
import { test } from "node:test";
import { sketchSystem } from "../src/index.ts";
import { starborn } from "../src/physics.ts";
import { legAt } from "../src/record.ts";
import { recordFor } from "../src/system.ts";

const near = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) <= share;

test("made planets end in the states of their orbits and turn as those say", {
  todo: "3:2 holds 0.030 of 797 braked solid planets in seeds 121 to 300: from a stretch at braking of 0.02 to 0.08, 44 of 230 are caught above 1:1, against 19 of 40 under the layer: issue #208, spin-lock.md, Known wrong",
}, () => {
  const states = new Map<number, number>();
  for (let seed = 121; seed <= 300; seed++) {
    const system = sketchSystem(seed, { star: null });
    for (const body of system.bodies) {
      const { physics } = body;
      const host = body.parent === null ? null : system.bodies[body.parent];
      const { lock } = physics;
      if (host === null || !starborn(host.physics) || starborn(physics) || lock === undefined) {
        continue;
      }
      if (body.freed !== null) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}: ${lock}`;
      assert.ok(near(physics.year / physics.day, lock, 2e-4), label);
      assert.ok(near(body.year / body.day, lock, 1e-9), label);
      assert.equal(physics.bands?.facing ?? lock === 1, lock === 1, label);
      const leg = recordFor(system, body.name);
      assert.ok(leg === null || legAt(leg, physics.age).lock !== null || body.shared, label);
      if (physics.gas === 0) {
        states.set(lock, (states.get(lock) ?? 0) + 1);
      }
    }
  }
  const count = (lock: number) => states.get(lock) ?? 0;
  const all = [...states.values()].reduce((sum, value) => sum + value, 0);
  const share = count(1.5) / all;
  assert.ok(share > 0.04 && share < 0.13, `3:2 ${share} of ${all}`);
  assert.ok(count(2) > 0 && count(2) < count(1.5), `2:1 ${count(2)}`);
});
