import assert from "node:assert/strict";
import { type Physics, starborn, wrapped } from "../../src/index.ts";
import { MOON_KEPT, WHOLE_LEAST } from "../../src/mix.ts";
import { MOON_LEAST } from "../../src/strike.ts";
import type { Claim } from "../claimed.ts";

const STRAY = 3.2e18;
const LOST_ROUNDING = 1e-14;

const bornWet = ({ ice, rock, mass, lost }: Physics) => (ice * mass + lost) / (rock * mass);
const metalOf = ({ iron, rock }: Physics) => iron / (iron + rock);

export const MIXED: Claim = {
  id: "mixed",
  says: "every moon an impact left holds its part of its planet",
  layout: "process",
  seeds: [1, 750],
  asks({ seed, system }, tell) {
    const { bodies } = system;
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
        tell("debris", kin ? 1 : 0);
        tell("caught", kin ? 0 : 1);
        continue;
      }
      const beyond = planet.vent === undefined;
      if (beyond && moon.rock === 0) {
        assert.deepEqual([moon.ice, moon.iron], [1, 0], label);
        tell("icy");
      } else if (beyond && Math.abs(metalOf(moon) / metalOf(planet) - 1) < 1e-3) {
        assert.ok(moon.mass > 0.9 * WHOLE_LEAST * planet.mass, `${label}: too light for a mix`);
        tell("whole");
      } else {
        if (bornWet(planet) === 0) {
          assert.equal(bornWet(moon), 0, `${label}: water of a dry planet`);
        } else {
          const share = bornWet(moon) / bornWet(planet);
          const blur = LOST_ROUNDING / (bornWet(planet) * planet.rock);
          assert.ok(
            Math.abs(share / MOON_KEPT.water - 1) < 1e-3 + blur,
            `${label}: ${share} of the water`,
          );
        }
        const metal = (moon.iron * moon.mass) / (moon.mass + moon.lost);
        assert.ok(Math.abs(metal / MOON_KEPT.metal - 1) < 0.03, `${label}: ${metal} metal`);
        assert.equal(moon.vent?.redox, planet.vent?.redox, label);
        if (beyond) {
          const water =
            bornWet(planet) * planet.rock * planet.mass + bornWet(moon) * moon.rock * moon.mass;
          assert.ok(water < moon.mass * (1 + 1e-3), `${label}: ${water / moon.mass} of its mass`);
        }
        tell("rocky");
      }
    }
  },
  bounds: (told) => [
    { what: "moons of rock", count: told("rocky"), over: 20 },
    { what: "moons of ice", count: told("icy"), over: 20 },
    { what: "whole moons", count: told("whole") },
    {
      what: "lumps of their planet, over those caught",
      count: told("debris"),
      over: told("caught"),
    },
    { what: "moons caught", count: told("caught") },
  ],
};
