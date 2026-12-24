import assert from "node:assert/strict";
import { test } from "node:test";
import { starborn } from "../src/physics.ts";
import { legAt } from "../src/record.ts";
import { recordFor } from "../src/system.ts";
import { sketched, willAskPast } from "./systems.ts";

const PLAN = { star: null };
const SEEDS = Array.from({ length: 180 }, (_, at) => at + 121);
willAskPast(SEEDS, PLAN);

const near = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) <= share;

test("made planets end in the states of their orbits and turn as those say, some in 3:2 and fewer in 2:1", () => {
  const states = new Map<number, number>();
  for (const seed of SEEDS) {
    const system = sketched(seed, PLAN);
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
  assert.ok(count(2) > 0 && count(2) < count(1.5), `3:2 ${count(1.5)}, 2:1 ${count(2)}`);
});
