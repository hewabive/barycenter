import assert from "node:assert/strict";
import { ICE_GRAIN } from "../../src/disks.ts";
import {
  densityOf,
  type Physics,
  poseOf,
  positionOf,
  rocheOf,
  starborn,
  weightOf,
  wrapped,
} from "../../src/index.ts";
import type { Claim } from "../claimed.ts";

const MOST = { chases: 40 / 721, moons: 2500 / 721, planets: 25 / 721 };
const LEAST = 1 / 721;

export const SHARED: Claim = {
  id: "shared",
  says: "bodies that share an orbit keep apart and trade places",
  layout: "process",
  asks({ seed, system }, tell) {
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
      const laid = (physics: Physics) => physics.mass + physics.lost;
      assert.ok(laid(body.physics) <= laid(lead.physics), `${label}: born no heavier than it`);
      const chasing = shared.sway > Math.PI / 2;
      const circled = system.bodies
        .filter((other) => other.parent === host.id && starborn(other.physics))
        .filter((other) => other.physics.orbit < body.physics.orbit)
        .reduce((sum, other) => sum + weightOf(system, other.id), host.physics.mass);
      const part = (body.physics.mass + lead.physics.mass) / circled;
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
        assert.ok(laid(lead.physics) < 6 * laid(body.physics), `${label}: of like mass`);
        const rim = Math.max(0, ...host.physics.disks.map((disk) => disk.outer));
        const { mass, radius } = host.physics;
        const reached = rim > 0 ? rim : rocheOf(radius, densityOf(mass, radius), ICE_GRAIN);
        const near = Math.max(4 * radius, 1.5 * reached);
        assert.ok(body.physics.orbit > rim && body.physics.orbit < near, label);
        tell("rimmed", rim > 0 ? 1 : 0);
        tell("chases");
      } else {
        assert.ok(Math.abs(Math.abs(shared.ahead) - Math.PI / 3) < 1e-4, label);
        assert.ok(shared.sway < 0.36, label);
        const round = body.physics.year / Math.sqrt((27 * part) / 4);
        assert.ok(Math.abs(shared.chase / round - 1) < 1e-3, `${label}: swings by its masses`);
        tell(starborn(host.physics) ? "planets" : "moons");
      }
    }
  },
  bounds: (told, systems) => [
    {
      what: "pairs that trade places",
      count: told("chases"),
      under: MOST.chases * systems,
    },
    { what: "pairs still at the rim of a ring", count: told("rimmed") },
    {
      what: "moons ahead of or behind a moon",
      count: told("moons"),
      least: LEAST * systems,
      under: MOST.moons * systems,
    },
    {
      what: "planets ahead of or behind a planet",
      count: told("planets"),
      under: MOST.planets * systems,
    },
  ],
};
