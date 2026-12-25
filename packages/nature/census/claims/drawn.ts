import assert from "node:assert/strict";
import {
  BROWN_LEAST,
  classOf,
  GIGAYEAR,
  glowOf,
  heatAt,
  lampsAt,
  lampsOf,
  moltenOf,
  type Physics,
  positionOf,
  roughOf,
  STAR_LEAST,
  seenGlow,
  seenShare,
  starborn,
  swayOf,
  weightOf,
  wrapped,
} from "../../src/index.ts";
import { rockHeatAt } from "../../src/interior.ts";
import { shareOf } from "../../src/physics.ts";
import type { Claim } from "../claimed.ts";
import { placedOnDrawn, spent } from "./measures.ts";

const REACH_SLACK = 0.02;

const near = (left: number, right: number, slack: number) =>
  Math.abs(left - right) <= slack * Math.abs(right);

export const VARIED: Claim = {
  id: "varied",
  says: "systems differ in their stars, their size and in what circles them",
  layout: "process",
  seeds: [1, 60],
  asks({ seed, system }, tell) {
    const { bodies } = system;
    assert.ok(bodies.length >= 1 && bodies.length < 120, `seed ${seed}: ${bodies.length} bodies`);
    tell("many", bodies.length > 12 ? 1 : 0);
    const { heat, disks } = bodies[0].physics;
    tell("cool", heat < 4200 ? 1 : 0);
    tell("hot", heat > 6500 ? 1 : 0);
    tell("fluid", bodies.some((body) => body.parent === 0 && wrapped(body.physics)) ? 1 : 0);
    const ringed = bodies.some((body) => body.parent !== null && body.physics.disks.length > 0);
    tell("ringed", ringed ? 1 : 0);
    tell("belted", disks.length > 0 ? 1 : 0);
  },
  holds(told) {
    const [many, cool, hot, fluid, ringed, belted] = [
      "many",
      "cool",
      "hot",
      "fluid",
      "ringed",
      "belted",
    ].map(told);
    assert.ok(many > 0, "no system of more than 12 bodies");
    assert.ok(cool > 0 && hot > 0, `first stars under 4200 K ${cool}, over 6500 K ${hot}`);
    assert.ok(fluid > 30, `systems with a body in gas ${fluid}`);
    assert.ok(ringed > 10, `with rings ${ringed}`);
    assert.ok(belted > 15 && belted < 58, `with belts ${belted}`);
  },
};

export const LIT: Claim = {
  id: "lit",
  says: "each body has the lamps that light it, the brightest first, and moons are lit and warmed by what they circle",
  layout: "process",
  seeds: [1, 120],
  asks({ seed, system }, tell) {
    for (const body of system.bodies) {
      const lamps = lampsOf(system, body.id);
      const label = `seed ${seed}, ${body.name}`;
      if (body.parent === null) {
        const suns = system.bodies.filter(
          (other) =>
            other.id !== body.id && other.physics.mass >= STAR_LEAST && !spent(other.physics),
        );
        assert.ok(
          suns.every((other) => lamps.some((lamp) => lamp.source === other.id)),
          label,
        );
        assert.ok(
          lamps.every((lamp) => system.bodies[lamp.source].physics.heat > 500),
          label,
        );
        continue;
      }
      const centre = system.bodies[0].physics;
      const sun = lamps.find((lamp) => lamp.source === 0);
      if (centre.mass >= STAR_LEAST && !spent(centre)) {
        assert.ok(sun, label);
      }
      const suns = system.bodies.filter((other) => starborn(other.physics)).length;
      if (sun && body.parent === 0 && suns === 1) {
        const given = body.physics.light * seenShare(centre.heat);
        assert.ok(Math.abs(sun.seen / given - 1) < 0.01, `${label}: ${sun.seen} ${given}`);
      }
      assert.ok(
        lamps.every((lamp, at) => at === 0 || lamp.seen <= lamps[at - 1].seen),
        label,
      );
      const host = system.bodies[body.parent];
      if (host.parent !== null) {
        assert.ok(body.physics.light >= host.physics.light, label);
      }
      const sent = host.physics.radiant ?? host.physics.heat;
      if (host.parent !== null && sent > 900) {
        assert.ok(
          lamps.some((lamp) => lamp.source === host.id),
          label,
        );
        const near = body.physics.orbit < 20 * host.physics.radius;
        const fiery = glowOf(1, sent) > 4e5 * Math.PI * host.physics.light;
        if (near && fiery) {
          assert.ok(body.physics.light > 100 * host.physics.light, label);
          assert.ok(body.physics.heat > 100, `${label}: ${body.physics.heat}`);
          tell("warmed");
        }
        tell("lit");
      }
    }
  },
  holds(told) {
    const [lit, warmed] = ["lit", "warmed"].map(told);
    assert.ok(lit > 5, `moons lit by what they circle ${lit}`);
    assert.ok(warmed > 1, `moons warmed by what they circle ${warmed}`);
  },
};

export const SWUNG: Claim = {
  id: "swung",
  says: "a world on a long oval is hot at its nearest and cold at its farthest",
  layout: "process",
  seeds: [1, 200],
  asks({ seed, system }, tell) {
    for (const body of system.bodies) {
      const { heat, coldest, hottest } = body.physics;
      const label = `seed ${seed}, ${body.name}`;
      const samples = Array.from({ length: 24 }, (_, step) =>
        heatAt(system, body.id, (step * body.year) / 24),
      );
      assert.ok(Math.min(...samples) >= coldest - 1e-6 * heat, label);
      assert.ok(Math.max(...samples) <= hottest + 1e-6 * heat, label);
      if (body.parent === 0 && hottest > 1.15 * coldest) {
        const nearest = (-body.phase * body.year) / (2 * Math.PI);
        assert.ok(Math.abs(heatAt(system, body.id, nearest) - hottest) < 1e-6 * heat, label);
        const farthest = nearest + body.year / 2;
        assert.ok(Math.abs(heatAt(system, body.id, farthest) - coldest) < 1e-6 * heat, label);
        const moons = system.bodies.filter((moon) => moon.parent === body.id);
        assert.ok(
          moons.every(({ physics: moon }) => {
            const steam = shareOf(moon, "water") * moon.air;
            const held = moon.heat >= rockHeatAt(2000, moon.air) - 1 || steam > 1e10;
            return moon.hottest > moon.coldest || held;
          }),
          label,
        );
        tell("swung");
      }
    }
  },
  holds(told) {
    assert.ok(told("swung") > 10, `worlds with a wide swing ${told("swung")}`);
  },
};

export const LAMPS: Claim = {
  id: "lamps",
  says: "a lamp is as bright as it is near at the moment, and over a year as bright as counted, and on a long oval as near as its orbit says where its star swings by less than that slack",
  layout: "process",
  seeds: [1, 150],
  asks({ seed, system }, tell) {
    const star = system.bodies[0];
    for (const body of system.bodies) {
      const label = `seed ${seed}, ${body.name}`;
      const counted = lampsOf(system, body.id);
      const now = lampsAt(system, body.id, 777);
      assert.deepEqual(
        now.map((lamp) => lamp.source),
        counted.map((lamp) => lamp.source),
        label,
      );
      const here = positionOf(system, body.id, 777, true);
      for (const lamp of now) {
        const { heat, radiant, radius } = system.bodies[lamp.source].physics;
        const there = positionOf(system, lamp.source, 777, true);
        const apart = Math.hypot(there.x - here.x, there.y - here.y, there.z - here.z);
        assert.ok(near(lamp.reach, apart, 1e-9), label);
        const shone = seenGlow(radiant ?? heat) * (radius / apart) ** 2;
        assert.ok(near(lamp.seen, shone, 1e-9), label);
        tell("lent", lamp.source === star.id ? 0 : 1);
      }
      const heavy = system.bodies.some(
        (other) => other.parent !== null && swayOf(system, other.id) >= 0.01,
      );
      if (body.parent !== star.id || heavy) {
        continue;
      }
      const from = (real: boolean) => {
        const one = positionOf(system, body.id, 777, real);
        const sun = positionOf(system, star.id, 777, real);
        return { x: one.x - sun.x, y: one.y - sun.y, z: one.z - sun.z };
      };
      if (placedOnDrawn(system, body)) {
        const drawn = from(false);
        const truly = from(true);
        const span = Math.hypot(truly.x, truly.y, truly.z);
        const scale = span / Math.hypot(drawn.x, drawn.y, drawn.z);
        for (const axis of ["x", "y", "z"] as const) {
          const off = (drawn[axis] * scale - truly[axis]) / span;
          assert.ok(Math.abs(off) < 0.02, `${label}: drawn ${off} off its direction`);
        }
      }
      const oval = body.physics.stretch;
      const swing = system.bodies
        .filter((other) => other.parent === star.id && other.id !== body.id)
        .reduce(
          (sum, other) =>
            sum + swayOf(system, other.id) * other.physics.orbit * (1 + other.physics.stretch),
          0,
        );
      if (oval < 0.2 || swing >= REACH_SLACK * body.physics.orbit * (1 - oval)) {
        continue;
      }
      const sun = (tick: number) => {
        const lamp = lampsAt(system, body.id, tick).find(({ source }) => source === star.id);
        assert.ok(lamp, label);
        return lamp;
      };
      const nearest = (-body.phase * body.year) / (2 * Math.PI);
      const close = sun(nearest);
      const far = sun(nearest + body.year / 2);
      assert.ok(near(close.reach, body.physics.orbit * (1 - oval), REACH_SLACK), label);
      assert.ok(near(far.reach, body.physics.orbit * (1 + oval), REACH_SLACK), label);
      assert.ok(near(close.seen / far.seen, ((1 + oval) / (1 - oval)) ** 2, 0.06), label);
      const steps = Math.max(720, 2 ** Math.ceil(Math.log2(6 * (1 - oval) ** -1.5)));
      let sum = 0;
      for (let step = 0; step < steps; step++) {
        sum += sun((step * body.year) / steps).seen / steps;
      }
      const whole = counted.find(({ source }) => source === star.id);
      assert.ok(whole && near(sum, whole.seen, 0.02), `${label}: ${sum} against ${whole?.seen}`);
      tell("ovals");
    }
  },
  holds(told) {
    const [ovals, lent] = ["ovals", "lent"].map(told);
    assert.ok(ovals > 10, `worlds on long ovals ${ovals}`);
    assert.ok(lent > 10, `lamps that are not the first star ${lent}`);
  },
};

export const RARE: Claim = {
  id: "rare",
  says: "rare bodies turn up among many systems",
  layout: "process",
  seeds: [1, 300],
  asks({ seed, system }, tell) {
    const { bodies } = system;
    const having = (name: string, test: (physics: Physics) => boolean) =>
      tell(name, bodies.some((body) => test(body.physics)) ? 1 : 0);
    const centre = bodies[0].physics;
    tell("dark", centre.mass < STAR_LEAST ? 1 : 0);
    having(
      "paired",
      (physics) => physics.orbit > 0 && physics.mass >= BROWN_LEAST && physics.mass < STAR_LEAST,
    );
    having("lumpy", (physics) => roughOf(physics) > 0.5);
    having("glowing", (physics) => physics.orbit > 0 && wrapped(physics) && physics.heat > 800);
    assert.ok(centre.age > 0 && centre.age <= 12 * GIGAYEAR, `seed ${seed}`);
    const heavy = bodies.filter(
      (body) => body.physics.mass >= BROWN_LEAST && body.physics.mass < STAR_LEAST && body.id > 0,
    );
    const made = heavy.filter((body) => !starborn(body.physics));
    assert.ok(
      made.every((body) => body.physics.mass < 0.081 * weightOf(system, 0)),
      `seed ${seed}`,
    );
    assert.ok(
      heavy.every((body) => classOf(body.physics).startsWith("brown dwarf")),
      `seed ${seed}`,
    );
  },
  holds(told) {
    const [dark, paired, lumpy, glowing] = ["dark", "paired", "lumpy", "glowing"].map(told);
    assert.ok(dark > 5 && dark < 60, `brown centres ${dark}`);
    assert.ok(paired > 3 && paired < 45, `companions ${paired}`);
    assert.ok(lumpy > 150, `lumps ${lumpy}`);
    assert.ok(glowing > 2, `glowing ${glowing}`);
  },
};

export const LAVA: Claim = {
  id: "lava",
  says: "lava lies on some bodies among many systems, in few of them",
  layout: "process",
  seeds: [1, 300],
  todo: "148 of seeds 1 to 300 have a body with more than 0.02 of its ground molten, against at most 110: issue #236, rock.md",
  asks({ system }, tell) {
    tell("molten", system.bodies.some((body) => moltenOf(body.physics) > 0.02) ? 1 : 0);
  },
  holds(told) {
    assert.ok(told("molten") > 8 && told("molten") < 110, `lava ${told("molten")}`);
  },
};

export const APART: Claim = {
  id: "apart",
  says: "on the drawn scale a body keeps clear of a wider one it circles",
  layout: "process",
  seeds: [1, 300],
  asks({ seed, system }, tell) {
    for (const body of system.bodies) {
      if (body.parent === null) {
        continue;
      }
      const host = system.bodies[body.parent];
      const room = host.parent === null || starborn(host.physics) ? 0.7 : 0.35;
      const near = body.orbit * (1 - body.physics.stretch) - body.radius - host.radius;
      const widest = Math.max(body.radius, host.radius);
      assert.ok(near > 0.999 * room * widest, `seed ${seed}, ${body.name} passes ${near} away`);
      tell("wider", body.radius > host.radius ? 1 : 0);
    }
  },
  holds(told) {
    assert.ok(told("wider") > 5, `${told("wider")} bodies wider than what they circle`);
  },
};
