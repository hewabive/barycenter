import assert from "node:assert/strict";
import { test } from "node:test";
import { starborn } from "../src/physics.ts";
import { stepsOf } from "../src/system.ts";
import { roundingOf, yieldOf } from "../src/tides.ts";
import { sketchedNow } from "./systems.ts";

test("tides have rounded the paths of old close moons unless a catch holds them or held them lately", () => {
  let rounded = 0;
  let forced = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const system = sketchedNow(seed, { star: null });
    const { bodies } = system;
    for (const body of bodies) {
      const host = body.parent === null ? null : bodies[body.parent].physics;
      const { physics } = body;
      if (host === null || starborn(host) || physics.lock === undefined || body.shared !== null) {
        continue;
      }
      const loss = yieldOf({ ...physics, tide: physics.tide ?? null });
      const stepped = stepsOf(system).some(
        (step) => step.inner === body.name || step.outer === body.name,
      );
      const caught = stepped
        ? 0
        : ((physics.pulls ?? []).findLast(({ heat }) => heat > 0)?.since ?? 0);
      const spans = (physics.age - caught) / roundingOf(physics, host.mass, loss);
      if (spans < 30) {
        continue;
      }
      if (stepped) {
        forced += physics.stretch > 1e-6 ? 1 : 0;
      } else {
        assert.ok(physics.stretch < 1e-6, `${seed} ${body.name} ${physics.stretch}`);
        rounded += 1;
      }
    }
  }
  assert.ok(rounded > 40, `rounded ${rounded}`);
  assert.ok(forced > 5, `forced ${forced}`);
});
