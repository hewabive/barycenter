import assert from "node:assert/strict";
import { ALUMINIUM, aliveAt } from "../../src/aluminium.ts";
import { LAMP_LEAST } from "../../src/courses.ts";
import { warmthOf } from "../../src/heat.ts";
import {
  angleBetween,
  type Body,
  BROWN_LEAST,
  classOf,
  GIGAYEAR,
  glowOf,
  heatAt,
  lampsAt,
  lampsOf,
  moltenOf,
  type Physics,
  poleOf,
  positionOf,
  SKY_LIGHT,
  type Sketch,
  STAR_LEAST,
  seenGlow,
  seenShare,
  starborn,
  stoodOf,
  swayOf,
  weightOf,
  wrapped,
} from "../../src/index.ts";
import { radiusOf, rockHeatAt } from "../../src/interior.ts";
import {
  aloftOf,
  BRIGHT_AIR,
  climateOf,
  columnOf,
  condensesAt,
  gravityOf,
  litReach,
  meltingAt,
  RADIATION,
  shareOf,
} from "../../src/physics.ts";
import { owedBy } from "../../src/steam.ts";
import { normalize } from "../../src/vector.ts";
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
    assert.ok(bodies.length >= 1, `seed ${seed}: no body`);
    tell("many", bodies.length > 12 ? 1 : 0);
    const { heat, disks } = bodies[0].physics;
    tell("cool", heat < 4200 ? 1 : 0);
    tell("hot", heat > 6500 ? 1 : 0);
    tell("fluid", bodies.some((body) => body.parent === 0 && wrapped(body.physics)) ? 1 : 0);
    const ringed = bodies.some((body) => body.parent !== null && body.physics.disks.length > 0);
    tell("ringed", ringed ? 1 : 0);
    tell("belted", disks.length > 0 ? 1 : 0);
  },
  bounds: (told) => [
    { what: "systems of more than 12 bodies", count: told("many"), over: 0 },
    { what: "first stars under 4200 K", count: told("cool"), over: 0 },
    { what: "first stars over 6500 K", count: told("hot"), over: 0 },
    { what: "systems with a body in gas", count: told("fluid"), over: 30 },
    { what: "systems with rings", count: told("ringed"), over: 10 },
    { what: "systems with belts", count: told("belted"), over: 15, under: 58 },
  ],
};

export const LIT: Claim = {
  id: "lit",
  says: "each body has the lamps bright enough to light it, the brightest first, and moons are lit and warmed by what they circle",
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
        const reach = litReach(body.physics.orbit, body.physics.stretch);
        const seen = seenGlow(sent) * (host.physics.radius / reach) ** 2;
        const listed = lamps.some((lamp) => lamp.source === host.id);
        assert.equal(listed, seen >= LAMP_LEAST * SKY_LIGHT, `${label}: ${seen}`);
        const near = body.physics.orbit < 20 * host.physics.radius;
        const fiery = glowOf(1, sent) > 4e5 * Math.PI * host.physics.light;
        if (near && fiery) {
          assert.ok(body.physics.light > 100 * host.physics.light, label);
          assert.ok(body.physics.heat > 100, `${label}: ${body.physics.heat}`);
          tell("warmed");
        }
        if (listed) {
          tell("lit");
        }
      }
    }
  },
  bounds: (told) => [
    { what: "moons lit by what they circle", count: told("lit"), over: 5 },
    { what: "moons warmed by what they circle", count: told("warmed"), over: 1 },
  ],
};

export const SWUNG: Claim = {
  id: "swung",
  says: "a world on a long oval is hot at its nearest and cold at its farthest",
  layout: "process",
  seeds: [1, 750],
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
  bounds: (told) => [{ what: "worlds with a wide swing", count: told("swung"), over: 10 }],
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
        (other) =>
          (other.parent === star.id || other.parent === body.id) &&
          swayOf(system, other.id) >= 0.01,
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
        const off =
          angleBetween(normalize(drawn), poleOf(stoodOf(body))) -
          angleBetween(normalize(truly), poleOf(body));
        assert.ok(Math.abs(off) < 0.02, `${label}: drawn ${off} radians off its season`);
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
  bounds: (told) => [
    { what: "worlds on long ovals", count: told("ovals"), over: 10 },
    { what: "lamps that are not the first star", count: told("lent"), over: 10 },
  ],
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
  bounds: (told) => [
    { what: "systems round a brown dwarf", count: told("dark"), over: 5, under: 60 },
    { what: "systems with a brown companion", count: told("paired"), over: 3, under: 45 },
    { what: "systems with a glowing body in gas", count: told("glowing"), over: 2 },
  ],
};

const MOLTEN_LEAST = 0.02;

const noonBy = ({ light }: Physics) => (light / RADIATION) ** 0.25;

const aluminiumOf = ({ age, mass, radius, rock }: Physics): number =>
  (mass * rock * ALUMINIUM.heat * aliveAt(age)) / ALUMINIUM.life / (4 * Math.PI * radius ** 2);

const groundUnder = (
  { air, gases, light, mass, radius }: Physics,
  hue: number,
  flow = 0,
): number => {
  const pull = gravityOf(mass, radius);
  return climateOf({
    glow: 4 * Math.PI * light,
    distance: 1,
    pull,
    well: pull * radius,
    hue,
    stock: gases.map((share) => share * air),
    pool: 0,
    frozen: false,
    flow,
  }).heat;
};

const condensesOver = (physics: Physics, hue: number): number => {
  const { mass, iron, rock, ice, gas } = physics;
  const wide = radiusOf(mass, { iron, rock, ice, gas });
  return condensesAt(mass, wide, hue, aloftOf(physics) * columnOf(mass, wide));
};

function meltedBy(
  system: Sketch,
  { parent, physics }: Body,
): "noon" | "steam" | "air" | "cooling" | "held" | "rock" | "aluminium" | "ocean" | null {
  const { age, air, heat, light, mass, radius, impacts, vent } = physics;
  const steam = shareOf(physics, "water") * air;
  let host = system.bodies[parent ?? 0];
  while (!starborn(host.physics)) {
    host = system.bodies[host.parent ?? 0];
  }
  if (noonBy(physics) > meltingAt(air, steam)) {
    return "noon";
  }
  const lacked = condensesOver(physics, host.physics.heat) - light;
  if (air > 0 && lacked < 0) {
    return steam > 0 ? "steam" : "air";
  }
  const froze = impacts?.since ?? 0;
  const mostGiven = (((1 - BRIGHT_AIR) * lacked) / 4) * (froze < age ? age - froze : age);
  const heatThen = vent?.past.find(({ since }) => since >= froze)?.heat ?? heat;
  if (steam > 0 && mostGiven < owedBy(steam, Math.max(heat, heatThen), gravityOf(mass, radius))) {
    return "cooling";
  }
  if (air > 0 && groundUnder(physics, host.physics.heat) > meltingAt(air, steam)) {
    return "held";
  }
  const given = warmthOf(physics, system.bodies[parent ?? 0].physics)?.flow ?? 0;
  if (steam > 0 && (4 * given) / (1 - BRIGHT_AIR) > lacked) {
    return "rock";
  }
  const kindled = groundUnder(physics, host.physics.heat, aluminiumOf(physics));
  if (air > 0 && moltenOf({ ...physics, heat: kindled }) > MOLTEN_LEAST) {
    return "aluminium";
  }
  return impacts?.since === Number.POSITIVE_INFINITY ? "ocean" : null;
}

export const LAVA: Claim = {
  id: "lava",
  says: "lava lies where light melts bare rock at noon or, under an air, keeps steam from raining, or where the heat that air holds back melts rock though steam alone would rain, or where its own rock gives as much heat as the light it lacks, or where air holds back the heat of the aluminium 26 left in its rock so that it melts, or where steam would still owe heat had it lacked the light it lacks now ever since its last ocean of magma froze, or where the ocean of magma of its birth or its last blow has not frozen, and on every bare ground that turns under its star twice as well lit as that",
  layout: "process",
  seeds: [1, 300],
  asks({ seed, system }, tell) {
    for (const body of system.bodies) {
      const { physics } = body;
      if (body.parent === null || starborn(physics) || wrapped(physics)) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      const molten = moltenOf(physics);
      if (molten > MOLTEN_LEAST) {
        const by = meltedBy(system, body);
        assert.ok(by !== null, `${label}: lava under ${physics.light} W/m² and no ocean of magma`);
        tell(by);
      }
      const turns = physics.bands?.facing !== true;
      if (turns && physics.air === 0 && physics.light > 2 * RADIATION * meltingAt(0, 0) ** 4) {
        assert.ok(molten > MOLTEN_LEAST, `${label}: solid under ${physics.light} W/m²`);
        tell("blazed");
      }
    }
  },
  bounds: (told) => [
    { what: "bodies light melts at noon", count: told("noon"), over: 0 },
    { what: "bodies molten under steam light keeps", count: told("steam"), over: 0 },
    { what: "bodies molten under other air in as strong a light", count: told("air") },
    { what: "bodies molten under steam that still owes its heat", count: told("cooling") },
    { what: "bodies molten by the heat their air holds back", count: told("held") },
    { what: "bodies molten under steam the heat of their rock keeps", count: told("rock") },
    { what: "bodies whose air holds back the heat of aluminium 26", count: told("aluminium") },
    { what: "bodies whose ocean of magma has not frozen", count: told("ocean"), over: 0 },
    { what: "bare bodies that turn, lit twice as well as melts rock", count: told("blazed") },
  ],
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
      const room = starborn(body.physics) ? 0.7 : 0.35;
      const near = body.orbit - body.radius - host.radius;
      const widest = Math.max(body.radius, host.radius);
      assert.ok(near > 0.999 * room * widest, `seed ${seed}, ${body.name} passes ${near} away`);
      tell("wider", body.radius > host.radius ? 1 : 0);
    }
  },
  bounds: (told) => [{ what: "bodies wider than what they circle", count: told("wider"), over: 5 }],
};
