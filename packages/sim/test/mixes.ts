import assert from "node:assert/strict";
import { type Physics, sketchSystem, starborn, wrapped } from "../src/index.ts";
import { MOON_KEPT, WHOLE_LEAST } from "../src/mix.ts";
import { MOON_LEAST } from "../src/strike.ts";

export interface Mixes {
  rocky: number;
  icy: number;
  whole: number;
  caught: number;
  debris: number;
}

const STRAY = 3.2e18;

const bornWet = ({ ice, rock, mass, lost }: Physics) => (ice * mass + lost) / (rock * mass);
const metalOf = ({ iron, rock }: Physics) => iron / (iron + rock);

export function mixesOf(seeds: number[]): Mixes {
  const seen: Mixes = { rocky: 0, icy: 0, whole: 0, caught: 0, debris: 0 };
  for (const seed of seeds) {
    const { bodies } = sketchSystem(seed, { star: null });
    for (const body of bodies) {
      const host = bodies[body.parent ?? 0];
      const moon = body.physics;
      const planet = host.physics;
      const label = `seed ${seed}, ${body.name}`;
      assert.ok(moon.mass > 0 && moon.radius > 0, label);
      if (body.parent === null || starborn(planet) || wrapped(planet) || body.gathered !== null) {
        continue;
      }
      if (!starborn(bodies[host.parent ?? 0].physics)) {
        assert.ok(Math.abs(metalOf(moon) - metalOf(planet)) < 1e-4, `${label}: of its moon`);
        continue;
      }
      if (moon.mass < Math.max(STRAY, MOON_LEAST * planet.mass)) {
        const kin = Math.abs(metalOf(moon) / metalOf(planet) - 1) < 0.02;
        seen.debris += kin ? 1 : 0;
        seen.caught += kin ? 0 : 1;
        continue;
      }
      if (planet.vent !== undefined) {
        const share = bornWet(moon) / bornWet(planet);
        assert.ok(Math.abs(share / MOON_KEPT.water - 1) < 1e-3, `${label}: ${share} of the water`);
        assert.ok(Math.abs(moon.iron / MOON_KEPT.metal - 1) < 0.03, `${label}: ${moon.iron} metal`);
        assert.equal(moon.vent?.redox, planet.vent.redox, label);
        seen.rocky += 1;
      } else if (moon.rock === 0) {
        assert.deepEqual([moon.ice, moon.iron], [1, 0], label);
        seen.icy += 1;
      } else {
        assert.ok(moon.mass > 0.9 * WHOLE_LEAST * planet.mass, `${label}: too light for a mix`);
        assert.ok(Math.abs(metalOf(moon) / metalOf(planet) - 1) < 1e-3, label);
        seen.whole += 1;
      }
    }
  }
  return seen;
}
