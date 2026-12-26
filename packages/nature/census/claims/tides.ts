import assert from "node:assert/strict";
import { starborn } from "../../src/physics.ts";
import { stepsOf } from "../../src/system.ts";
import { roundingOf, yieldOf } from "../../src/tides.ts";
import type { Claim } from "../claimed.ts";

const COUNTED = 400;

export const ROUNDED: Claim = {
  id: "rounded",
  says: "tides have rounded the paths of old close moons unless a catch holds them or held them lately",
  layout: "process",
  asks({ seed, system }, tell) {
    const counted = seed <= COUNTED;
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
        tell("forced", counted && physics.stretch > 1e-6 ? 1 : 0);
      } else {
        assert.ok(physics.stretch < 1e-6, `${seed} ${body.name} ${physics.stretch}`);
        tell("rounded", counted ? 1 : 0);
      }
    }
  },
  bounds: (told) => [
    { what: "moons rounded", count: told("rounded"), over: 40 },
    { what: "moons a catch keeps stretched", count: told("forced"), over: 5 },
  ],
};
