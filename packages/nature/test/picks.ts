import { type Body, type Plan, type Sketch, starborn, zonesOf } from "../src/index.ts";
import { wrapped } from "../src/interior.ts";
import { litOf } from "../src/life.ts";
import {
  BOLTZMANN,
  classOf,
  DALTON,
  escapeOf,
  floodedOf,
  GIGAYEAR,
  givenOff,
  ICE_DENSE,
  MELTING,
  RADIATION,
  SUN_MASS,
} from "../src/physics.ts";
import { GASES, type Surface } from "../src/types.ts";

export interface Pick {
  plan: Plan;
  most: number;
  count: number;
  where: (body: Body, system: Sketch) => boolean;
  rungOf?: (body: Body) => number;
  rungs?: number;
}

const STEAM = 18.015 * DALTON;
const WATER = GASES.indexOf("water");
const STEAM_BOUND = 34;
const RUNAWAY_PAST = 1800;
const DEEP = 10;
const STEAMY = 300;
const STEAM_WORLD = "steam world";
const HIDDEN = 100;
const RUNGS = 5;
const SMALL_CAPS = 0.1;
const EYE_ICE = 0.5;
const MODULE_REACH = { least: 0.1, most: 5 };

const solid = ({ physics }: Body) => !starborn(physics) && !wrapped(physics);

const pastOf = ({ physics }: Body) => physics.vent?.past ?? [];

const BURIED_STEPS = 10;

const buriedSteps = (body: Body) => {
  const past = pastOf(body);
  const formed = past.findIndex(({ stores }) => stores.some(({ phase }) => phase === "clathrate"));
  return formed < 0 ? 0 : past.length - formed;
};

const MOON_LOSS = 1e-4;

const moonHeld = (body: Body, { bodies }: Sketch) => {
  const { parent, physics, shared } = body;
  if (
    parent === null ||
    shared !== null ||
    starborn(physics) ||
    !starborn(bodies[parent].physics)
  ) {
    return false;
  }
  const lead = bodies.find((moon) => moon.parent === body.id && moon.physics.year === physics.day);
  return lead !== undefined && lead.physics.lost / lead.physics.mass < MOON_LOSS;
};

const brightOf = ({ physics }: Body) => (physics.light / (4 * RADIATION)) ** 0.25;

const boundOf = (body: Body) =>
  (escapeOf(body.physics.mass, body.physics.radius) ** 2 * STEAM) /
  (2 * BOLTZMANN * brightOf(body));

const layerOf = ({ physics }: Body) =>
  (physics.ice * physics.mass - (physics.vent?.held ?? 0)) /
  (ICE_DENSE * 4 * Math.PI * physics.radius ** 2);

const steamy = ({ sea, air, gases, heat }: Surface) =>
  !sea && air > STEAMY && (gases?.[WATER] ?? 0) >= 0.5 && heat >= MELTING;

const outsideModule = (system: Sketch) => {
  const zones = zonesOf(system).map(({ centre, stars }) => ({
    suns: centre.mass / SUN_MASS,
    heaviest: Math.max(...stars) / SUN_MASS,
  }));
  return (
    zones.some(({ heaviest }) => heaviest > MODULE_REACH.most) &&
    zones.every(({ suns, heaviest }) => suns < MODULE_REACH.least || heaviest > MODULE_REACH.most)
  );
};

const hostOf = (body: Body, { bodies }: Sketch) => bodies.find(({ id }) => id === body.parent);

const polarCapped = (body: Body) => {
  const { bands } = body.physics;
  return (
    solid(body) &&
    bands !== undefined &&
    !bands.facing &&
    floodedOf(body.physics) > 0 &&
    bands.edges.length === 4 &&
    bands.edges[0] === -1 &&
    bands.edges[3] === 1 &&
    bands.ice < SMALL_CAPS
  );
};

const eyed = (body: Body) => {
  const { bands } = body.physics;
  return (
    solid(body) &&
    bands?.facing === true &&
    floodedOf(body.physics) > 0 &&
    bands.open > 0 &&
    bands.ice > EYE_ICE
  );
};

const litMoon = (body: Body, system: Sketch) => {
  const host = hostOf(body, system);
  return host !== undefined && host.physics.glow === 0 && body.physics.glow === 0;
};

const airless = (body: Body, system: Sketch) => {
  const host = hostOf(body, system);
  return litMoon(body, system) && host?.physics.air === 0;
};

const warmWithin = (body: Body, system: Sketch) => {
  const host = hostOf(body, system);
  return host !== undefined && givenOff(host.physics.heat) > 2 * givenOff(brightOf(host));
};

export function darkSince(past: Surface[], since: number): boolean {
  const from = past.findLast((step) => step.since <= since) ?? past[0];
  return past.slice(past.indexOf(from)).every((step) => !litOf(step));
}

export function steamStepOf(body: Body): Surface {
  const steps = pastOf(body).filter(steamy);
  return steps[Math.floor(steps.length / 2)];
}

export const PICKS = {
  steamBound: {
    plan: { star: null },
    most: 400,
    count: 2,
    rungs: RUNGS,
    where: (body) =>
      solid(body) &&
      body.physics.light > RUNAWAY_PAST &&
      boundOf(body) > STEAM_BOUND &&
      layerOf(body) > DEEP,
    rungOf: (body) =>
      Math.min(RUNGS - 1, Math.floor(2 * Math.log10(body.physics.light / RUNAWAY_PAST))),
  },
  clouded: {
    plan: { star: null },
    most: 300,
    count: 3,
    where: (body) =>
      solid(body) &&
      pastOf(body).some(({ flooded }) => flooded > 0) &&
      pastOf(body).filter(({ open }) => open > 0).length > 2,
  },
  steamPast: {
    plan: { star: null },
    most: 1000,
    count: 4,
    where: (body) =>
      solid(body) && classOf(body.physics) === STEAM_WORLD && pastOf(body).some(steamy),
  },
  underSteam: {
    plan: { star: null },
    most: 300,
    count: 12,
    where: (body, system) =>
      litMoon(body, system) && hostOf(body, system)?.physics.limb !== undefined,
  },
  hiddenUnderSteam: {
    plan: { star: null },
    most: 300,
    count: 7,
    where: (body, system) => {
      const host = hostOf(body, system)?.physics;
      return (
        litMoon(body, system) &&
        host?.limb !== undefined &&
        host.radiant !== undefined &&
        givenOff(host.heat) > HIDDEN * givenOff(host.radiant)
      );
    },
  },
  frozenFromLife: {
    plan: { star: null },
    most: 1000,
    count: 3,
    where: (body) => {
      const since = body.physics.biota?.since ?? null;
      return since !== null && darkSince(pastOf(body), since);
    },
  },
  buriedFrozen: {
    plan: { star: null },
    most: 1000,
    count: 1,
    where: (body) =>
      solid(body) && body.physics.bands?.open === 0 && buriedSteps(body) > BURIED_STEPS,
  },
  moonHeld: {
    plan: { star: null },
    most: 1000,
    count: 2,
    where: moonHeld,
  },
  polarCapped: {
    plan: { star: null },
    most: 1000,
    count: 1,
    where: polarCapped,
  },
  bare: {
    plan: { star: null },
    most: 300,
    count: 1,
    where: (body) => solid(body) && body.physics.bands !== undefined && body.physics.ice === 0,
  },
  eyed: {
    plan: { star: null },
    most: 1000,
    count: 1,
    where: eyed,
  },
  airlessLit: {
    plan: { star: null },
    most: 300,
    count: 3,
    where: (body, system) => airless(body, system) && !warmWithin(body, system),
  },
  nitrogenSea: {
    plan: { star: null },
    most: 1000,
    count: 2,
    where: (body) =>
      solid(body) &&
      (body.physics.bands?.stores.some(
        ({ gas, phase }) => gas === "nitrogen" && phase === "liquid",
      ) ??
        false),
  },
  ringGathered: {
    plan: { star: SUN_MASS, age: 4.5 * GIGAYEAR },
    most: 2000,
    count: 1,
    where: (body) => body.gathered !== null && (body.physics.vent?.past.length ?? 0) > 1,
  },
  chasingAtRim: {
    plan: { star: null },
    most: 1000,
    count: 2,
    where: (body, system) =>
      body.shared !== null &&
      body.shared.sway > Math.PI / 2 &&
      (hostOf(body, system)?.physics.disks.length ?? 0) > 0,
  },
  sharedPlanet: {
    plan: { star: null },
    most: 2000,
    count: 1,
    where: (body, system) => {
      const host = hostOf(body, system);
      return (
        body.shared !== null &&
        body.shared.sway <= Math.PI / 2 &&
        host !== undefined &&
        starborn(host.physics)
      );
    },
  },
  beyondModule: {
    plan: { star: null },
    most: 300,
    count: 3,
    where: (body, system) =>
      body.parent === null &&
      outsideModule(system) &&
      system.bodies.some(({ physics }) => !starborn(physics)),
  },
  innerLit: {
    plan: { star: null },
    most: 300,
    count: 3,
    where: (body, system) => airless(body, system) && warmWithin(body, system),
  },
} satisfies Record<string, Pick>;

export type Picked = keyof typeof PICKS;
