import assert from "node:assert/strict";
import { test } from "node:test";
import { ASTRONOMICAL_UNIT, SUN_MASS, starborn, YEAR } from "../src/index.ts";
import { sketchSystem } from "../src/system.ts";
import type { Body } from "../src/types.ts";
import { starsAlone } from "./pairs.ts";

const AU = ASTRONOMICAL_UNIT;
const MYR = 1e6 * YEAR;

test("two close pairs in three lose their disks within a million years, the star of the lighter group first", () => {
  const gassy = (body: { physics: { disks: { gas: number }[] } }) =>
    body.physics.disks.some((disk) => disk.gas > 0);
  let close = 0;
  let bare = 0;
  for (let seed = 0; seed < 240; seed++) {
    const layout = starsAlone(seed, MYR);
    for (const age of [0.2, 1]) {
      const plan = { star: null, age: age * MYR };
      const { bodies } = sketchSystem(seed, { ...plan, layout });
      const kinOf = (id: number) =>
        bodies.filter((other) => other.parent === id && starborn(other.physics));
      const groupOf = (id: number): number =>
        kinOf(id).reduce((sum, other) => sum + groupOf(other.id), bodies[id].physics.mass);
      for (const body of bodies) {
        const host = body.parent === null ? null : bodies[body.parent];
        if (host === null || !starborn(body.physics) || !starborn(host.physics)) {
          continue;
        }
        const apart = body.physics.orbit;
        if (age === 1 && apart < 40 * AU && body.physics.mass >= 0.08 * SUN_MASS) {
          close += 1;
          bare += gassy(body) || gassy(host) ? 0 : 1;
        }
        const inner = kinOf(host.id).filter((other) => other.physics.orbit < apart);
        const held = inner.reduce((sum, other) => sum + groupOf(other.id), host.physics.mass);
        const lighter = groupOf(body.id) < held;
        if (apart < 100 * AU && lighter && gassy(body) && !gassy(host)) {
          const starsIn = (all: Body[]) => all.filter((other) => starborn(other.physics));
          const whole = starsIn(sketchSystem(seed, plan).bodies)[starsIn(bodies).indexOf(host)];
          assert.equal(
            whole.physics.disks.length,
            0,
            `seed ${seed} at ${age} Myr: ${body.name} outlives ${host.name}`,
          );
        }
      }
    }
  }
  assert.ok(close >= 15, `close pairs ${close}`);
  assert.ok(bare / close > 0.45 && bare / close < 0.9, `bare ${bare} of ${close}`);
});
