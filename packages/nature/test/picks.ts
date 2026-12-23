import { iceAlbedo } from "../src/bands.ts";
import { warmthOf } from "../src/heat.ts";
import {
  type Body,
  hillOf,
  type Plan,
  type Sketch,
  type Swallowed,
  sketchSystem,
  starborn,
  zonesOf,
} from "../src/index.ts";
import { wrapped } from "../src/interior.ts";
import { litOf } from "../src/life.ts";
import { SHARE_REST } from "../src/moons.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  CRITICAL,
  classOf,
  DALTON,
  EARTH_MASS,
  escapeOf,
  floodedOf,
  GIGAYEAR,
  givenOff,
  gravityOf,
  holeRadius,
  ICE_DENSE,
  MELTING,
  moltenOf,
  RADIATION,
  STAR_LEAST,
  SUN_MASS,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import { clearingOf } from "../src/planets.ts";
import { legAt, lentAt, skyAt } from "../src/record.ts";
import { recordFor } from "../src/system.ts";
import { trim } from "../src/trims.ts";
import { GASES, type Physics, type Surface } from "../src/types.ts";
import { spent, trimmedOf } from "./systems.ts";

export interface Pick {
  plan: Plan;
  most: number;
  count: number;
  where: (body: Body, system: Sketch, seed: number) => boolean;
  rungOf?: (body: Body) => number;
  rungs?: number;
  momentsOf?: (body: Body, system: Sketch, seed: number) => number[];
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

const SUN_PRIME: Plan = { star: SUN_MASS, age: 4.5 * GIGAYEAR };
const SUN_LATE: Plan = { star: SUN_MASS, age: 12.5 * GIGAYEAR };
const WILD_LATE: Plan = { star: null, age: 12 * GIGAYEAR };
const WILD_SETTLED: Plan = { ...WILD_LATE, detail: 8 };
const WILD_YOUNG: Plan = { star: null, age: 0.01 * GIGAYEAR };
const WILD_FINISHED: Plan = { star: null, age: 0.015 * GIGAYEAR };
const FINISHED_WITHIN = 0.007 * GIGAYEAR;
const FINISHED_AT = 0.8 * ASTRONOMICAL_UNIT;
const FINISHED_LEAST = 0.1 * EARTH_MASS;
const WILD_RINGED: Plan = { star: null, age: 0.3 * GIGAYEAR };
const BIG = 2.5 * SUN_MASS;
const BIG_LATE: Plan = { star: BIG, age: 12 * GIGAYEAR };
const BIG_PRIME: Plan = { star: BIG };
const BIG_YOUNG: Plan = { star: BIG, age: 0.4 * GIGAYEAR };
const HEAVY_YOUNG: Plan = { star: 10 * SUN_MASS, age: 0.01 * GIGAYEAR };
const WILD_KEPT: Plan = { star: null, age: 2 * GIGAYEAR };
const WILD_OWN: Plan = { star: null };
const WILD_THIRD: Plan = { star: null, age: 3 * GIGAYEAR };
const WILD_EARLY: Plan = { star: null, age: 0.6 * GIGAYEAR };
const WATER_READ = 8 * GIGAYEAR;
const WATER_LOST = 1e-3;
const WARMING_READS = [0.75, 0.85, 0.94].map((age) => age * GIGAYEAR);
const FROZEN_HEAT = 255;
const STAR_SHARE = 0.9;
const TAKEN_RISE = 1e-3;
const VAPOR_HELD = 34.6;
const VAPOR_REST = 1000;
const DWARF_EARTHS = 3;
const THAWED_SINCE = 5 * GIGAYEAR;
const GATHERED_LATER = 0.5 * GIGAYEAR;
const STAR_LEFT = 0.5 * GIGAYEAR;
const HOLED: Plan = { star: 20 * SUN_MASS, age: 0.03 * GIGAYEAR };
const KEPT_AGES = [0.05, 0.4].map((age) => age * GIGAYEAR);
const HEAVY_MOON = 5e-3;
const LENT = 0.5;
const LEANING = 0.2;
const HOT = 1800;
const OVAL_HOST = 0.1;
const STRUCK_STEPS = 20;
const YOUNG_READ = 0.01 * GIGAYEAR;
const SHED_BEFORE = 0.15 * GIGAYEAR;
const PAST_STEPS = 40;
const ROUNDED_FIRST = GIGAYEAR;
const ROUNDED = 0.5;
const MELT_BEFORE = 0.0035 * GIGAYEAR;
const CYCLED_FROM = 0.3 * GIGAYEAR;
const REGATHERED_FROM = 0.05 * GIGAYEAR;
const RELEASE_CLOSE = 2e-4 * GIGAYEAR;
export const SHAKEN_FROM = 0.2 * GIGAYEAR;
export const SWUNG_BY = 10 * GIGAYEAR;
const WILD_SWUNG: Plan = { star: null, age: SHAKEN_FROM };
const GROWN = 1e-3;
const OWN_LIGHT = 0.9;
const MELTED = 0.5;
const STEAM_SEA_AIR = 1e6;
const STEAM_SEA_SHARE = 0.15;
const STEAM_SEA_HEAT = 373;
const OVAL = 0.5;
export const FALL_EVE = 1e-3;
const THIN_CRATERS = 0.4;
const BARE_HEAT = 600;
const BARE_MASS = 1e23;
const MANTLE_HOT = 2000;
const WALKED = 20;
const FREEZING_EDGE = 5;
const RAIN_FINE = 1e-4;
const UNBORN = 0;
const SPARED = 1;
const STRUCK_KINDS = 3;

const solid = ({ physics }: Body) => !starborn(physics) && !wrapped(physics);

const root = (body: Body) => body.parent === null && starborn(body.physics);

export const fallOf = (star: Body, { since }: Swallowed) => star.physics.age - since;

const fallenPlanets = (star: Body) => star.swallowed.filter(({ of }) => of === null);

export interface Falling {
  planet: Swallowed;
  torn: Swallowed[];
  kept: Swallowed[];
}

export function fallingOf(star: Body): Falling[] {
  return fallenPlanets(star).map((planet) => {
    const moons = star.swallowed.filter(({ of }) => of === planet.name);
    return {
      planet,
      torn: moons
        .filter(({ since }) => since < planet.since)
        .sort((one, two) => two.since - one.since),
      kept: moons.filter(({ since }) => since >= planet.since),
    };
  });
}

export const tornFallingOf = (star: Body) =>
  fallingOf(star).find(({ torn, kept }) => torn.length > 0 && kept.length > 0);

const gatheredOf = (body: Body, { bodies }: Sketch) =>
  bodies
    .filter((moon) => moon.parent === body.id && moon.gathered !== null)
    .map(({ name }) => name);

export function gatheredFallOf(body: Body, system: Sketch, seed: number): number | null {
  const gathered = gatheredOf(body, system);
  if (!onRoot(body, system) || gathered.length === 0) {
    return null;
  }
  const [star] = sketchSystem(seed, SUN_LATE).bodies;
  const fallen = star.swallowed.filter(
    ({ name, of }) =>
      (name === body.name && of === null) || (gathered.includes(name) && of === body.name),
  );
  if (fallen.length !== gathered.length + 1) {
    return null;
  }
  return eveOf(
    star,
    fallen.map(({ since }) => since),
  );
}

const eveOf = (star: Body, sinces: number[]) => {
  const first = Math.max(...sinces);
  return star.physics.age - first - 2 * trimmedOf(first);
};

export function tornEveOf(star: Body, { planet, kept }: Falling): number {
  return eveOf(star, [planet.since, ...kept.map(({ since }) => since)]);
}

const onRoot = (body: Body, { bodies }: Sketch) =>
  body.parent !== null && root(bodies[body.parent]) && !starborn(body.physics);

const hotPast = (body: Body) => pastOf(body).some(({ heat }) => heat > HOT);

const rainedOut = (body: Body) => {
  const past = pastOf(body);
  const hot = past.findIndex(({ heat }) => heat > HOT);
  return hot >= 0 && past.slice(hot).some(({ sea }) => sea);
};

const lastStepOf = (body: Body) => pastOf(body).at(-1);

let laidSeed = -1;
const laidNow = new Map<string, Sketch>();

function laidAt(seed: number, plan: Plan, age: number): Sketch {
  if (seed !== laidSeed) {
    laidNow.clear();
    laidSeed = seed;
  }
  const key = `${plan.star} ${age}`;
  const system = laidNow.get(key) ?? sketchSystem(seed, { ...plan, age });
  laidNow.set(key, system);
  return system;
}

function swungLoose(body: Body, system: Sketch, seed: number): boolean {
  const { shared, parent, name } = body;
  if (shared === null || parent === null || starborn(system.bodies[parent].physics)) {
    return false;
  }
  const { bodies } = laidAt(seed, WILD_SWUNG, SWUNG_BY);
  const lead = bodies.find((other) => other.name === system.bodies[shared.with].name);
  const host = lead === undefined || lead.parent === null ? undefined : bodies[lead.parent];
  if (
    lead === undefined ||
    host?.name !== system.bodies[parent].name ||
    host.parent === null ||
    bodies.some((other) => other.name === name)
  ) {
    return false;
  }
  const { orbit, stretch, mass } = host.physics;
  const [star, once] = [bodies, system.bodies].map((read) => read[host.parent ?? 0].physics.mass);
  const hold = hillOf(orbit * (1 - stretch), mass, star);
  return star > 0.99 * once && lead.physics.orbit * (1 + lead.physics.stretch) < SHARE_REST * hold;
}

export function shakenLooseOf(planet: Body, { bodies }: Sketch, seed: number): string[] {
  const before = laidAt(seed, SUN_PRIME, SHAKEN_FROM).bodies;
  const then = before.find(({ name }) => name === planet.name);
  const listed = new Set(bodies.flatMap(({ swallowed }) => swallowed.map(({ name }) => name)));
  return before
    .filter(({ name, parent, shared }) => {
      if (then === undefined || parent !== then.id || shared === null) {
        return false;
      }
      const lead = before.find(({ id }) => id === shared.with)?.name;
      return (
        !listed.has(name) &&
        !bodies.some((body) => body.name === name) &&
        bodies.some((body) => body.name === lead && body.parent === planet.id)
      );
    })
    .map(({ name }) => name);
}

const heavyMoonsOf = (body: Body, { bodies }: Sketch) =>
  bodies
    .filter((moon) => moon.parent === body.id && moon.physics.mass > HEAVY_MOON * body.physics.mass)
    .map(({ name }) => name);

function keptMoon(body: Body, system: Sketch, seed: number): boolean {
  if (!onRoot(body, system)) {
    return false;
  }
  let kept = heavyMoonsOf(body, system);
  for (const age of KEPT_AGES) {
    if (kept.length === 0) {
      return false;
    }
    const then = laidAt(seed, WILD_KEPT, age);
    const planet = then.bodies.find(({ name }) => name === body.name);
    const heavy = planet === undefined ? [] : heavyMoonsOf(planet, then);
    kept = kept.filter((name) => heavy.includes(name));
  }
  return kept.length > 0;
}

function planetLit(body: Body, system: Sketch): boolean {
  const host = hostOf(body, system);
  const record = recordFor(system, body.name);
  if (host === undefined || starborn(host.physics) || starborn(body.physics) || record === null) {
    return false;
  }
  const { age, light } = body.physics;
  return lentAt(record, age) > LENT * light && skyAt(record, age, YEAR).lean > LEANING;
}

const inBeltOf = (body: Body, { bodies }: Sketch) => {
  const { orbit } = body.physics;
  return bodies[0].physics.disks.find((disk) => disk.inner < orbit && disk.outer > orbit);
};

const cycled = (body: Body) => body.slanted?.by === "cycles";

function releasedAt(body: Body, system: Sketch): number | undefined {
  const star = hostOf(body, system);
  const from = cycled(body)
    ? recordFor(system, body.name)?.legs.find(({ what }) => what === "swings")?.from
    : undefined;
  const falls = star?.swallowed.filter((entry) => entry.of === null) ?? [];
  return from !== undefined &&
    star !== undefined &&
    falls.some((entry) => Math.abs(fallOf(star, entry) - from) < RELEASE_CLOSE)
    ? from
    : undefined;
}

const tooLight = (body: Body, system: Sketch) =>
  body.physics.mass < clearingOf(body.physics.orbit, system.bodies[0].physics.mass);

const shedOf = ({ passages }: Body) => passages.find(({ kind }) => kind === "shed")?.from ?? null;

function companionShedOf({ bodies }: Sketch, after = 0): number | null {
  const sheds = bodies
    .filter((star) => star.parent !== null && starborn(star.physics))
    .map(shedOf)
    .filter((at): at is number => at !== null && at > after);
  return sheds.length === 0 ? null : Math.min(...sheds);
}

function sunOf(body: Body, { bodies }: Sketch): Body | undefined {
  let sun = body.parent === null ? undefined : bodies[body.parent];
  while (sun !== undefined && !starborn(sun.physics)) {
    sun = sun.parent === null ? undefined : bodies[sun.parent];
  }
  return sun;
}

function companionLit(body: Body, system: Sketch): boolean {
  const at = companionShedOf(system, GIGAYEAR);
  const sun = sunOf(body, system);
  const record = recordFor(system, body.name);
  return (
    at !== null &&
    !starborn(body.physics) &&
    sun !== undefined &&
    sun.id === body.parent &&
    shedOf(sun) !== at &&
    record !== null &&
    legAt(record, at).beacons.length === 1
  );
}

const pastsBefore = ({ bodies }: Sketch, age: number) =>
  bodies.reduce((sum, body) => sum + pastOf(body).filter(({ since }) => since < age).length, 0);

function rounded(body: Body, system: Sketch): boolean {
  const host = hostOf(body, system);
  const record = recordFor(system, body.name);
  if (host === undefined || starborn(host.physics) || starborn(body.physics) || record === null) {
    return false;
  }
  const born = record.legs[0].stretch(0);
  return born > 0 && body.physics.stretch < ROUNDED * born;
}

function grownMelt(body: Body, seed: number): boolean {
  const from = meltOf(body);
  if (from === null || from <= 0) {
    return false;
  }
  const melted = from + MELT_BEFORE;
  const [before, at] = [from, melted].map(
    (age) =>
      laidAt(seed, BIG_LATE, age).bodies.find(({ name }) => name === body.name)?.physics.mass,
  );
  return before !== undefined && at !== undefined && Math.abs(before / at - 1) < GROWN;
}

function ownStarLit(body: Body, system: Sketch): boolean {
  const record = recordFor(system, body.name);
  return (
    record !== null &&
    pastOf(body).every(
      ({ since, light }) => light === undefined || lentAt(record, since) <= (1 - OWN_LIGHT) * light,
    )
  );
}

function meltOf(body: Body): number | null {
  const past = pastOf(body);
  const molten = past.map((step) =>
    moltenOf({ ...body.physics, heat: step.heat, air: step.air, gases: step.gases ?? [] }),
  );
  const melted = molten.findIndex((share) => share > MELTED);
  const before = melted - 1;
  return melted > 0 && molten[before] === 0 && steamy(past[before])
    ? past[melted].since - MELT_BEFORE
    : null;
}

function boiledOf(body: Body): number[] | null {
  const past = pastOf(body);
  const boiled = past.findIndex(
    (step, at) =>
      at > 0 &&
      steamy(step) &&
      past[at - 1].ice > 0 &&
      !past[at - 1].sea &&
      step.water <= past[at - 1].water,
  );
  const ended = past.findIndex((step, at) => at > boiled && !steamy(step));
  const frozen = past[ended];
  return boiled > 0 && ended > boiled && frozen.ice > 0 && !frozen.sea
    ? [past[boiled].since, past[ended - 1].since, frozen.since]
    : null;
}

const DEEP_WATER = 1e7;

function boiledDeep(body: Body): boolean | null {
  const [since] = boiledOf(body) ?? [];
  const step = pastOf(body).find((each) => each.since === since);
  return step === undefined ? null : step.air * (step.gases?.[WATER] ?? 0) >= DEEP_WATER;
}

const pastOf = ({ physics }: Body) => physics.vent?.past ?? [];

const gatheredWithPast = (body: Body) => body.gathered !== null && pastOf(body).length > 1;

const ownAgeOf = ({ bodies }: Sketch) => bodies[0].physics.age;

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

const bareSmall = ({ physics }: Body) =>
  physics.air === 0 && physics.heat < BARE_HEAT && physics.mass < BARE_MASS && physics.ice === 0;

function struckKindOf({ physics }: Body): number {
  const { craters, since } = physics.impacts ?? { craters: 0, since: 0 };
  return physics.age < since ? UNBORN : craters === 0 ? SPARED : SPARED + 1;
}

const thinlyStruck = (body: Body) =>
  solid(body) && bareSmall(body) && body.relief.craters <= THIN_CRATERS;

const firstMoonOf = (body: Body, { bodies }: Sketch) =>
  bodies.find((moon) => moon.parent === body.id);

export const besideOf = (body: Body, { bodies }: Sketch) =>
  bodies
    .filter(
      (other) => other.parent === body.parent && other.id !== body.id && !starborn(other.physics),
    )
    .sort(
      (one, two) =>
        Math.abs(one.physics.orbit - body.physics.orbit) -
        Math.abs(two.physics.orbit - body.physics.orbit),
    )[0];

const starsIn = ({ bodies }: Sketch) => bodies.filter(({ physics }) => starborn(physics));

function rainedFromSteam(body: Body): number[] | null {
  const past = pastOf(body);
  const rained = past.findIndex(
    (step, at) => at > 1 && step.sea && steamy(past[at - 1]) && steamy(past[at - 2]),
  );
  return rained < 0 ? null : past.slice(rained - 2, rained + 1).map(({ since }) => since);
}

function dwarfedOf(body: Body, system: Sketch): number | null {
  const sun = sunOf(body, system);
  const record = recordFor(system, body.name);
  if (
    !solid(body) ||
    sun === undefined ||
    sun.id !== body.parent ||
    starsIn(system).length !== 1 ||
    !spent(sun.physics) ||
    record === null
  ) {
    return null;
  }
  const marks = record.marks.filter((mark) => mark < body.physics.age);
  const last = Math.max(...marks);
  const step = pastOf(body).find(({ since }) => since === trim(last));
  return step !== undefined && steamy(step) ? last : null;
}

export function pairedOf(body: Body, system: Sketch): Body | undefined {
  const host = hostOf(body, system);
  const stars = starsIn(system);
  if (host === undefined || starborn(body.physics) || stars.length !== 2) {
    return undefined;
  }
  return stars.includes(host) ? stars.find((star) => star !== host) : undefined;
}

export function darkSince(past: Surface[], since: number): boolean {
  const from = past.findLast((step) => step.since <= since) ?? past[0];
  return past.slice(past.indexOf(from)).every((step) => !litOf(step));
}

export function steamStepOf(body: Body): Surface {
  const steps = pastOf(body).filter(steamy);
  return steps[Math.floor(steps.length / 2)];
}

const waterOf = ({ physics }: Body) => physics.ice * physics.mass;

function lostWater(body: Body, seed: number): boolean {
  const later = laidAt(seed, WILD_THIRD, WATER_READ).bodies.find(({ name }) => name === body.name);
  return (
    later !== undefined &&
    pastOf(later).length > 1 &&
    waterOf(later) < (1 - WATER_LOST) * waterOf(body)
  );
}

function takenBy(body: Body, { bodies }: Sketch): number | null {
  if (body.parent === null) {
    return null;
  }
  const host = bodies[body.parent].physics;
  const flow = warmthOf(body.physics, host)?.flow ?? 0;
  const [, brightestIce] = iceAlbedo(host.heat);
  const taken = (body.physics.light * (1 - brightestIce)) / 4 + flow;
  return 1 - flow / givenOff(body.physics.heat) >= STAR_SHARE ? taken : null;
}

function warmedByStar(body: Body, system: Sketch, seed: number): boolean {
  const frozen = (one: Body) => one.physics.bands?.ice === 1 && one.physics.heat < FROZEN_HEAT;
  let taken = takenBy(body, system);
  if (!onRoot(body, system) || !solid(body) || !frozen(body) || taken === null) {
    return false;
  }
  for (const age of WARMING_READS) {
    const then = laidAt(seed, WILD_EARLY, age);
    const again = then.bodies.find(({ name }) => name === body.name);
    const now = again === undefined ? null : takenBy(again, then);
    if (now === null || now < (1 + TAKEN_RISE) * taken) {
      return false;
    }
    taken = now;
  }
  return true;
}

function vaporHeld(body: Body): boolean {
  const { parent, physics } = body;
  const { air, gases, bands, mass, radius, gas } = physics;
  if (parent === null || starborn(physics) || gas > 0 || bands === undefined) {
    return false;
  }
  const layer = layerOf(body);
  const rest = layer - ((gases[WATER] ?? 0) * air) / gravityOf(mass, radius) / ICE_DENSE;
  return boundOf(body) > VAPOR_HELD && rest >= 1e-3 * layer && rest >= VAPOR_REST;
}

export function thawOf(body: Body): number {
  const past = pastOf(body);
  return past.findIndex(
    (step, at) =>
      at > 0 &&
      past[at - 1].ice === 1 &&
      step.ice < 1 &&
      step.since > THAWED_SINCE &&
      (step.sea || steamy(step) || step.heat > MELTING),
  );
}

function heldSteamSea(body: Body): boolean {
  return (
    body.physics.bands?.facing === true &&
    pastOf(body).some(
      (step) =>
        step.laid === true &&
        step.sea &&
        step.heat > STEAM_SEA_HEAT &&
        step.air > STEAM_SEA_AIR &&
        (step.gases?.[WATER] ?? 0) > STEAM_SEA_SHARE,
    )
  );
}

function frozenToFloor(body: Body): boolean {
  return pastOf(body).some(({ flooded, through }) => flooded > 0 && through === true);
}

export const frozenDioxide = ({ stores }: Surface): number =>
  stores.find(({ gas, phase }) => gas === "carbon dioxide" && phase === "ice")?.column ?? 0;

export function leftUnderFrost({ mass, radius, vent }: Physics): number {
  const pull = gravityOf(mass, radius);
  const past = vent?.past ?? [];
  return past.findIndex(({ laid, ice }, at) => {
    const before = past[at - 1];
    const left = laid !== true && ice > 0 && before?.laid === true;
    return left && pull * frozenDioxide(before) > before.air;
  });
}

function frozenAtLeast(body: Body): boolean {
  const past = pastOf(body);
  const lit = (step: Surface) => step.light ?? 0;
  return past.some((step, at) => {
    if (!(at > 0 && at + 1 < past.length && lit(step) <= lit(past[at + 1]))) {
      return false;
    }
    for (let back = at; back > 0 && lit(past[back]) < lit(past[back - 1]); back--) {
      if (past[back].sea) {
        return false;
      }
      if (past[back - 1].sea) {
        return true;
      }
    }
    return false;
  });
}

export const PICKS = {
  fallenPlanet: {
    plan: SUN_LATE,
    most: 100,
    count: 1,
    where: (body) => root(body) && fallenPlanets(body).length > 0,
    momentsOf: (body) => [fallOf(body, fallenPlanets(body)[0]) * (1 - FALL_EVE)],
  },
  tornFalling: {
    plan: SUN_LATE,
    most: 200,
    count: 1,
    where: (body) => root(body) && tornFallingOf(body) !== undefined,
    momentsOf: (body) => {
      const falling = tornFallingOf(body);
      return falling === undefined ? [] : [tornEveOf(body, falling)];
    },
  },
  gatheredFalling: {
    plan: SUN_PRIME,
    most: 200,
    count: 1,
    where: (body, system, seed) => gatheredFallOf(body, system, seed) !== null,
    momentsOf: (body, system, seed) => [gatheredFallOf(body, system, seed) ?? 0],
  },
  moonKept: {
    plan: WILD_KEPT,
    most: 100,
    count: 4,
    where: keptMoon,
  },
  bigUnderSteam: {
    plan: BIG_PRIME,
    most: 200,
    count: 1,
    where: (body, system) =>
      litMoon(body, system) && hostOf(body, system)?.physics.limb?.boiled === true,
  },
  bigPlanetLit: {
    plan: BIG_LATE,
    most: 200,
    count: 1,
    where: planetLit,
  },
  bigCycledMoons: {
    plan: BIG_LATE,
    most: 200,
    count: 1,
    where: (body, system) =>
      cycled(body) && system.bodies.filter(({ parent }) => parent === body.id).length > 2,
  },
  releasedCycler: {
    plan: WILD_LATE,
    most: 200,
    count: 1,
    where: (body, system) => releasedAt(body, system) !== undefined,
    momentsOf: (body, system) => [releasedAt(body, system) ?? 0],
  },
  cycledLostMoon: {
    plan: BIG_LATE,
    most: 200,
    count: 1,
    where: (body, system, seed) =>
      cycled(body) &&
      laidAt(seed, BIG_LATE, CYCLED_FROM).bodies.some(
        ({ parent, name }, _, then) =>
          parent !== null &&
          then[parent].name === body.name &&
          !system.bodies.some((moon) => moon.name === name),
      ),
    momentsOf: () => [CYCLED_FROM],
  },
  bigCycledEarly: {
    plan: BIG_PRIME,
    most: 200,
    count: 2,
    where: (body) => cycled(body) && body.slanted?.period === null,
  },
  bigInBelt: {
    plan: BIG_YOUNG,
    most: 200,
    count: 1,
    where: (body, system) =>
      onRoot(body, system) && tooLight(body, system) && inBeltOf(body, system) !== undefined,
  },
  bigLosing: {
    plan: BIG_LATE,
    most: 200,
    count: 2,
    where: (body) =>
      solid(body) &&
      body.physics.ice > 0 &&
      body.physics.lost > 0 &&
      pastOf(body).filter(({ thrown }) => (thrown ?? 0) > 0).length > STRUCK_STEPS,
  },
  bigOvalMoon: {
    plan: BIG_PRIME,
    most: 200,
    count: 1,
    where: (body, system, seed) => {
      const host = hostOf(body, system);
      if (host === undefined || !onRoot(host, system) || host.physics.stretch <= OVAL_HOST) {
        return false;
      }
      const young = laidAt(seed, BIG_PRIME, YOUNG_READ);
      const then = young.bodies.find(({ name }) => name === body.name);
      return then !== undefined && young.bodies[then.parent ?? 0].name === host.name;
    },
  },
  bigCompanionLit: {
    plan: BIG_LATE,
    most: 200,
    count: 1,
    where: companionLit,
    momentsOf: (_, system) => [companionShedOf(system, GIGAYEAR) ?? 0],
  },
  bigShedCompanion: {
    plan: BIG_LATE,
    most: 200,
    count: 1,
    where: (body, system) => {
      const shed = companionShedOf(system);
      return root(body) && shed !== null && pastsBefore(system, shed - SHED_BEFORE) > PAST_STEPS;
    },
    momentsOf: (_, system) => [(companionShedOf(system) ?? 0) - SHED_BEFORE],
  },
  bigRounded: {
    plan: BIG_LATE,
    most: 200,
    count: 2,
    where: (body, system) =>
      rounded(body, system) && pastsBefore(system, ROUNDED_FIRST) > PAST_STEPS,
  },
  bigMelting: {
    plan: BIG_LATE,
    most: 200,
    count: 1,
    where: (body, _system, seed) => solid(body) && grownMelt(body, seed),
    momentsOf: (body) => [meltOf(body) ?? 0],
  },
  bigBoiled: {
    plan: BIG_LATE,
    most: 200,
    count: 1,
    where: (body) => solid(body) && boiledDeep(body) === true,
    momentsOf: (body) => boiledOf(body) ?? [],
  },
  thinBoiled: {
    plan: BIG_LATE,
    most: 200,
    count: 3,
    where: (body) => solid(body) && boiledDeep(body) === false,
    momentsOf: (body) => boiledOf(body) ?? [],
  },
  ovalDrawn: {
    plan: SUN_LATE,
    most: 200,
    count: 1,
    where: (body, system) =>
      onRoot(body, system) && body.physics.stretch > OVAL && body.drawn !== null,
  },
  rainedIce: {
    plan: WILD_LATE,
    most: 400,
    count: 3,
    where: (body, system) => {
      const last = lastStepOf(body);
      return (
        solid(body) &&
        rainedOut(body) &&
        last !== undefined &&
        !last.sea &&
        last.ice > 0 &&
        ownStarLit(body, system)
      );
    },
  },
  rainedSea: {
    plan: BIG_LATE,
    most: 200,
    count: 1,
    where: (body) => solid(body) && rainedOut(body),
  },
  steamGone: {
    plan: BIG_LATE,
    most: 200,
    count: 2,
    where: (body) => {
      const last = lastStepOf(body);
      return solid(body) && hotPast(body) && last !== undefined && !last.sea && last.ice === 0;
    },
  },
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
      litMoon(body, system) && hostOf(body, system)?.physics.limb?.boiled === true,
  },
  hiddenUnderSteam: {
    plan: { star: null },
    most: 300,
    count: 7,
    where: (body, system) => {
      const host = hostOf(body, system)?.physics;
      return (
        litMoon(body, system) &&
        host?.limb?.boiled === true &&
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
  slowedWithPast: {
    plan: { star: null },
    most: 1000,
    count: 1,
    where: (body, system) =>
      moonHeld(body, system) &&
      system.bodies.some(({ physics }) => (physics.vent?.past.length ?? 0) > 0),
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
    plan: WILD_OWN,
    most: 2000,
    count: 1,
    where: (body, system, seed) => {
      const later = laidAt(seed, WILD_OWN, ownAgeOf(system) + GATHERED_LATER).bodies.find(
        ({ name }) => name === body.name,
      );
      return gatheredWithPast(body) && later !== undefined && gatheredWithPast(later);
    },
    momentsOf: (_, system) => [ownAgeOf(system), ownAgeOf(system) + GATHERED_LATER],
  },
  ringRegathered: {
    plan: WILD_RINGED,
    most: 100,
    count: 2,
    where: (body, system, seed) => {
      const host = hostOf(body, system);
      const early = laidAt(seed, WILD_RINGED, REGATHERED_FROM);
      const then = early.bodies.find(({ name }) => name === host?.name);
      const before = then === undefined ? [] : gatheredOf(then, early);
      return (
        body.gathered?.turn !== undefined &&
        before.length === 1 &&
        !system.bodies.some(({ name }) => name === before[0])
      );
    },
    momentsOf: () => [REGATHERED_FROM],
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
    most: 700,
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
  thinlyStruck: {
    plan: { star: null },
    most: 1000,
    count: 1,
    rungs: STRUCK_KINDS,
    where: thinlyStruck,
    rungOf: struckKindOf,
  },
  shakenLoose: {
    plan: SUN_PRIME,
    most: 120,
    count: 1,
    where: (body, system, seed) =>
      onRoot(body, system) && shakenLooseOf(body, system, seed).length > 0,
    momentsOf: () => [SHAKEN_FROM],
  },
  swungLoose: {
    plan: WILD_SWUNG,
    most: 80,
    count: 1,
    where: swungLoose,
  },
  leftWithStar: {
    plan: HEAVY_YOUNG,
    most: 120,
    count: 3,
    where: (body, system, seed) => {
      const star = hostOf(body, system);
      return (
        star !== undefined &&
        star.parent !== null &&
        starborn(star.physics) &&
        !starborn(body.physics) &&
        wrapped(body.physics) &&
        body.physics.disks.length > 0 &&
        !laidAt(seed, HEAVY_YOUNG, STAR_LEFT).bodies.some(({ name }) => name === star.name)
      );
    },
    momentsOf: () => [STAR_LEFT],
  },
  litByHostAlone: {
    plan: HOLED,
    most: 60,
    count: 7,
    where: (body, system) => {
      const host = hostOf(body, system);
      const star = host === undefined ? undefined : hostOf(host, system);
      return (
        solid(body) &&
        (body.physics.air ?? 0) > 0 &&
        host !== undefined &&
        host.physics.mass < STAR_LEAST &&
        star !== undefined &&
        star.physics.radius < 1.5 * holeRadius(star.physics.mass)
      );
    },
  },
  freedMoon: {
    plan: { star: null },
    most: 1000,
    count: 4,
    where: (body, system) =>
      body.freed !== null &&
      (recordFor(system, body.name)?.legs.some(({ what }) => what === "freed") ?? false),
  },
  mooned: {
    plan: { star: null },
    most: 300,
    count: 1,
    where: (body, system) => onRoot(body, system) && firstMoonOf(body, system) !== undefined,
  },
  moonedBeside: {
    plan: { star: null },
    most: 300,
    count: 1,
    where: (body, system) =>
      onRoot(body, system) &&
      firstMoonOf(body, system) !== undefined &&
      besideOf(body, system) !== undefined,
  },
  pairLit: {
    plan: { star: null },
    most: 300,
    count: 1,
    where: (body, system) => pairedOf(body, system) !== undefined,
  },
  freezingSea: {
    plan: { star: null },
    most: 1000,
    count: 1,
    where: (body) =>
      solid(body) &&
      body.physics.bands !== undefined &&
      floodedOf(body.physics) > 0 &&
      body.physics.heat >= MELTING &&
      body.physics.heat < MELTING + FREEZING_EDGE,
  },
  wholeSea: {
    plan: { star: null },
    most: 100,
    count: 2,
    where: (body) => solid(body) && floodedOf(body.physics) >= 1,
  },
  aloft: {
    plan: { star: null },
    most: 300,
    count: 1,
    where: ({ physics }) =>
      physics.bands !== undefined && physics.air > 0 && physics.heat > CRITICAL,
  },
  meltedGround: {
    plan: { star: null },
    most: 300,
    count: 3,
    where: (body, system) => {
      const past = pastOf(body);
      return (
        onRoot(body, system) &&
        solid(body) &&
        past.length > WALKED &&
        past.some(({ heat }) => heat > MANTLE_HOT)
      );
    },
  },
  rainedFromSteam: {
    plan: { star: null },
    most: 300,
    count: 1,
    where: (body) => solid(body) && rainedFromSteam(body) !== null,
    momentsOf: (body) => rainedFromSteam(body) ?? [],
  },
  rainFine: {
    plan: { star: null },
    most: 300,
    count: 1,
    where: ({ physics }) =>
      (physics.rain?.fall ?? []).some((depth) => depth > 0 && depth < RAIN_FINE),
  },
  steamLimb: {
    plan: WILD_YOUNG,
    most: 100,
    count: 1,
    where: (body) =>
      solid(body) && body.physics.limb?.boiled === true && classOf(body.physics) === STEAM_WORLD,
  },
  steamDwarfed: {
    plan: BIG_LATE,
    most: 200,
    count: 1,
    where: (body, system) => dwarfedOf(body, system) !== null,
    momentsOf: (body, system) => [dwarfedOf(body, system) ?? 0],
  },
  steamGoneWild: {
    plan: WILD_LATE,
    most: 400,
    count: 4,
    where: (body) => {
      const last = lastStepOf(body);
      return solid(body) && hotPast(body) && last !== undefined && !last.sea && last.ice === 0;
    },
  },
  rainedSeaSettled: {
    plan: WILD_SETTLED,
    most: 100,
    count: 1,
    where: (body) => solid(body) && rainedOut(body),
  },
  waterLost: {
    plan: WILD_THIRD,
    most: 200,
    count: 2,
    where: (body, _, seed) => solid(body) && pastOf(body).length > 1 && lostWater(body, seed),
  },
  justFinished: {
    plan: WILD_FINISHED,
    most: 60,
    count: 2,
    where: (body, system) => {
      const { mass, orbit, year, age, impacts } = body.physics;
      const since = impacts?.since ?? Number.POSITIVE_INFINITY;
      return (
        solid(body) &&
        onRoot(body, system) &&
        mass >= FINISHED_LEAST &&
        orbit <= FINISHED_AT &&
        year >= yearOf(FINISHED_AT, SUN_MASS) &&
        since <= age &&
        age - since <= FINISHED_WITHIN
      );
    },
  },
  youngGasDwarf: {
    plan: WILD_YOUNG,
    most: 300,
    count: 36,
    where: ({ physics }) =>
      !starborn(physics) &&
      classOf(physics) === "gas dwarf" &&
      physics.mass > DWARF_EARTHS * EARTH_MASS,
  },
  warmedByStar: {
    plan: WILD_EARLY,
    most: 300,
    count: 1,
    where: (body, system, seed) => warmedByStar(body, system, seed),
  },
  vaporHeld: {
    plan: WILD_OWN,
    most: 300,
    count: 101,
    where: vaporHeld,
  },
  thawedLate: {
    plan: WILD_OWN,
    most: 2000,
    count: 1,
    where: (body) => solid(body) && thawOf(body) > 0,
  },
  heldSteamSea: {
    plan: WILD_OWN,
    most: 900,
    count: 3,
    where: (body) => solid(body) && heldSteamSea(body),
  },
  frozenToFloor: {
    plan: WILD_OWN,
    most: 300,
    count: 2,
    where: (body) => solid(body) && frozenToFloor(body),
  },
  seaLeftUnderFrost: {
    plan: WILD_OWN,
    most: 300,
    count: 2,
    where: (body) => solid(body) && leftUnderFrost(body.physics) > 0,
  },
  frozenAtLeast: {
    plan: WILD_OWN,
    most: 300,
    count: 1,
    where: (body) => solid(body) && frozenAtLeast(body),
  },
  carbonBooked: {
    plan: WILD_OWN,
    most: 300,
    count: 2,
    where: (body) => solid(body) && (body.physics.vent?.carbon ?? 0) > 0,
  },
} satisfies Record<string, Pick>;

export type Picked = keyof typeof PICKS;
