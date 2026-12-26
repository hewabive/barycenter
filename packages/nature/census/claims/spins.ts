import assert from "node:assert/strict";
import { starborn } from "../../src/physics.ts";
import { legAt } from "../../src/record.ts";
import { recordFor } from "../../src/system.ts";
import type { Claim } from "../claimed.ts";

const near = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) <= share;

export const SPINS: Claim = {
  id: "spins",
  says: "made planets end in the states of their orbits and turn as those say, some in 3:2 and fewer in 2:1",
  layout: "process",
  asks({ seed, system }, tell) {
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
        tell(`${lock}`);
      }
    }
  },
  bounds: (told) => [
    { what: "planets in 2:1, under those in 3:2", count: told("2"), over: 0, under: told("1.5") },
  ],
};
