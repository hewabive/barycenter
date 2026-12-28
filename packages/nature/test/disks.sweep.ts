import assert from "node:assert/strict";
import { test } from "node:test";
import { ASTRONOMICAL_UNIT, type Body, SUN_MASS, starborn } from "../src/index.ts";
import { sketchSystem } from "../src/system.ts";
import { MEGAYEAR, TAURUS } from "../yardstick/regions.ts";
import { starsAlone } from "./pairs.ts";

const AU = ASTRONOMICAL_UNIT;
const HEAVIER_LONGER = { share: 17 / 24, error: 0.09 };

const gassy = ({ physics }: Body) => physics.disks.some((disk) => disk.gas > 0);

test("two close pairs in three have lost their disks by the age of Taurus, and where one star of a pair alone holds gas it is the heavier as often as Monin and others find or more: pair-disks.md", () => {
  let [close, bare, alone, heavier] = [0, 0, 0, 0];
  for (let seed = 0; seed < 240; seed++) {
    const layout = starsAlone(seed, MEGAYEAR);
    for (const age of [1, TAURUS.age]) {
      const { bodies } = sketchSystem(seed, { star: null, age: age * MEGAYEAR, layout });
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
        if (age === TAURUS.age && apart < 40 * AU && body.physics.mass >= 0.08 * SUN_MASS) {
          close += 1;
          bare += gassy(body) || gassy(host) ? 0 : 1;
        }
        const inner = kinOf(host.id).filter((other) => other.physics.orbit < apart);
        const held = inner.reduce((sum, other) => sum + groupOf(other.id), host.physics.mass);
        if (apart < 100 * AU && groupOf(body.id) < held && gassy(body) !== gassy(host)) {
          alone += 1;
          heavier += gassy(host) ? 1 : 0;
        }
      }
    }
  }
  assert.ok(close >= 15, `close pairs ${close}`);
  assert.ok(bare / close > 0.45 && bare / close < 0.9, `bare ${bare} of ${close}`);
  assert.ok(alone >= 15, `pairs with gas round one star ${alone}`);
  const least = HEAVIER_LONGER.share - HEAVIER_LONGER.error;
  assert.ok(heavier / alone > least, `round the heavier ${heavier} of ${alone}`);
});
