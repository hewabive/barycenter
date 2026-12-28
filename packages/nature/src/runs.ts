import { arranged, measured } from "./arranged.ts";
import { letGoOf } from "./braking.ts";
import { type Cloud, SUN_DENSITY, SUN_MIXTURE } from "./cloud.ts";
import type { GivenMoon } from "./drafts.ts";
import type { GivenPlanet, GivenSystem } from "./given.ts";
import { decayGiven, siliconOf, sulfurOf } from "./heat.ts";
import { reliefOf } from "./landform.ts";
import type { Lot } from "./lots.ts";
import {
  ASTRONOMICAL_UNIT,
  balanceHeat,
  EARTH_MASS,
  EARTH_RADIUS,
  HOUR,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
  yearOf,
} from "./physics.ts";
import { type Make, madeOf } from "./probe.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import {
  type Given,
  type Moon,
  type Named,
  type Planet,
  RUNS,
  type Run,
  type RunName,
  SUN,
  SUN_BIRTH,
  SUN_LUCK,
} from "./solar.ts";
import { LONE } from "./stub.ts";
import { tipped } from "./swings.ts";
import { orbitThen, stepsOf, tracedSystem } from "./system.ts";
import type { Body, Physics, Plane, Planted, Sketch, Survey } from "./types.ts";

export const MEGAYEAR = 1e6 * YEAR;
export const SOLAR_NOW = SUN.age * MEGAYEAR;
export const LIFE_AGO = 3800;
export const OXYGENIC_AGO = 3000;

const PLANTED: Planted = {
  since: SOLAR_NOW - LIFE_AGO * MEGAYEAR,
  oxygenic: SOLAR_NOW - OXYGENIC_AGO * MEGAYEAR,
};
const LIFELESS: Planted = {
  since: Number.POSITIVE_INFINITY,
  oxygenic: Number.POSITIVE_INFINITY,
};
const SUN_VIGOR = 0.5;
const KILOMETRE = 1000;
const DEGREE = Math.PI / 180;
const WIDE = 1.03;
const LIKE = 0.05;

const {
  reach,
  cluster: { suns, density, ...cluster },
} = SUN_BIRTH;
const CLOUD: Cloud = {
  ...SUN_MIXTURE,
  thorium: 0,
  uranium: undefined,
  potassium: undefined,
  aluminium: undefined,
  reach: reach * ASTRONOMICAL_UNIT,
  crowd: { ...cluster, mass: suns * SUN_MASS, density: density * SUN_DENSITY },
};

type Bodies = Run["bodies"];

const namesOf = (bodies: Bodies) => Object.keys(bodies) as Named[];

const planetsOf = (bodies: Bodies) =>
  namesOf(bodies).filter((name): name is Planet => bodies[name].path.around === "Sun");

const moonsOf = (bodies: Bodies, planet: Planet) =>
  namesOf(bodies).filter((name): name is Moon => bodies[name].path.around === planet);

const massOf = ({ earths }: Given) => earths * EARTH_MASS;

export function firstOrbitOf(run: Run, moon: Moon): number {
  const { path } = run.bodies[moon];
  if (path.around === "Sun") {
    throw new Error(`${moon} circles the Sun.`);
  }
  if ("first" in path) {
    return path.first * EARTH_RADIUS;
  }
  if (path.start !== undefined) {
    return path.start * KILOMETRE;
  }
  return run.resonant && path.resonant !== undefined
    ? firstOrbitOf(run, path.resonant) / Real.pow(2 * WIDE, 2 / 3)
    : path.reach * KILOMETRE;
}

function formedAt(bodies: Bodies, { path }: Given): number {
  const formed = path.around === "Sun" ? path : bodies[path.around].path;
  if (!("reach" in formed)) {
    throw new Error("A body forms where a planet circles the Sun.");
  }
  return balanceHeat(SUN_GLOW, formed.reach * ASTRONOMICAL_UNIT, 0);
}

function lotFor(bodies: Bodies, given: Given, more: Partial<Lot> = {}): Partial<Lot> {
  const { delivered, kept, hoard, redox, iron, vigor, decay, radiants, parted } = given;
  const { gas, beyond, blend, vent, keeps } = given;
  const mass = massOf(given);
  const formed = formedAt(bodies, given);
  const make: Make = {
    iron,
    sulfur: sulfurOf(formed),
    silicon: given.path.around === "Sun" ? siliconOf(formed) : 0,
    redox,
    vigor,
    ...(radiants === undefined ? { decay } : decayGiven(radiants)),
    ...(delivered === undefined ? {} : { water: delivered }),
    ...(kept === undefined ? {} : { kept }),
    ...(hoard === undefined ? {} : { hoard }),
    ...(parted === undefined ? {} : { parted }),
    ...(gas === undefined ? {} : { gas }),
    ...(beyond === undefined ? {} : { beyond }),
    ...(blend === undefined ? {} : { blend }),
    ...(vent === undefined ? {} : { vent }),
    ...(keeps === undefined ? {} : { keeps }),
  };
  return {
    ...madeOf(mass, make),
    mass,
    before: null,
    moon: null,
    ring: [],
    rim: [],
    breaks: [],
    planted: LIFELESS,
    ...more,
  };
}

function firstDayOf({ bodies }: Run, planet: Planet): number {
  const { day } = bodies[planet];
  if (day !== "held") {
    return (typeof day === "number" ? day : day.first) * HOUR;
  }
  for (const moon of moonsOf(bodies, planet)) {
    const { path } = bodies[moon];
    if ("reach" in path) {
      return yearOf(path.reach * KILOMETRE, massOf(bodies[planet]) + massOf(bodies[moon]));
    }
  }
  throw new Error(`${planet} is held, but nothing rides it.`);
}

function moonFor(run: Run, moon: Moon): GivenMoon {
  const given = run.bodies[moon];
  const { stretch, slant } = given.path;
  return {
    mass: massOf(given),
    orbit: firstOrbitOf(run, moon),
    stretch,
    begun: given.born * MEGAYEAR,
    told: lotFor(run.bodies, given),
    ...(slant > 90 ? { tip: slant * DEGREE } : {}),
  };
}

function planetFor(run: Run, planet: Planet, living: boolean): GivenPlanet {
  const given = run.bodies[planet];
  const { path, day, lean, tide, gas = 0 } = given;
  if (path.around !== "Sun") {
    throw new Error(`${planet} does not circle the Sun.`);
  }
  const whole = given.born * MEGAYEAR;
  const free = firstDayOf(run, planet);
  return {
    orbit: path.reach * ASTRONOMICAL_UNIT,
    mass: massOf(given),
    stretch: path.stretch,
    tilt: lean * DEGREE,
    done: whole,
    begun: whole,
    made: { gas, shed: true },
    told: lotFor(run.bodies, given, {
      free,
      ...(living && planet === "Earth" ? { planted: PLANTED } : {}),
    }),
    moons: moonsOf(run.bodies, planet).map((moon) => moonFor(run, moon)),
    ...(typeof day === "object" && "by" in day ? { lockSeed: run.lockSeed } : {}),
    ...(tide === undefined ? {} : { tide }),
  };
}

export function givenRun(run: Run, living = false): GivenSystem {
  const luck = SUN_LUCK[run.sun];
  return {
    star: { mass: SUN.suns * SUN_MASS, vigor: SUN_VIGOR, luck, freed: letGoOf(luck) },
    cloud: CLOUD,
    prime: SOLAR_NOW,
    zones: [{ planets: planetsOf(run.bodies).map((planet) => planetFor(run, planet, living)) }],
  };
}

export interface Caught {
  with: Named;
  fast: number;
  slow: number;
  slant: boolean;
}

export interface LaidRun {
  sun: Physics;
  bodies: Partial<Record<Named, Physics>>;
  orbitThen: (name: Named, time: number) => number | null;
  caught: (name: Named) => Caught[];
}

export function laidRun(run: Run, age: number, detail: number, living = false): LaidRun {
  const layout = givenRun(run, living);
  const system = tracedSystem(run.seed, { star: null, age, detail, layout });
  const [sun] = system.bodies;
  const about = (parent: number) => system.bodies.filter((body) => body.parent === parent);
  const orbiting = about(sun.id).sort((one, two) => one.physics.orbit - two.physics.orbit);
  const seats = new Map<Named, Body>();
  const reachOf = (planet: Planet) => {
    const { path } = run.bodies[planet];
    return "reach" in path ? path.reach : 0;
  };
  const planets = planetsOf(run.bodies).sort((one, two) => reachOf(one) - reachOf(two));
  for (const [at, planet] of planets.entries()) {
    const body = orbiting[at];
    if (body === undefined) {
      continue;
    }
    seats.set(planet, body);
    const riding = about(body.id);
    for (const moon of moonsOf(run.bodies, planet)) {
      const mass = massOf(run.bodies[moon]);
      const found = riding.find(({ physics }) => Math.abs(physics.mass / mass - 1) < LIKE);
      if (found !== undefined) {
        seats.set(moon, found);
      }
    }
  }
  const titles = new Map([...seats].map(([name, body]) => [body.name, name]));
  return {
    sun: sun.physics,
    bodies: Object.fromEntries([...seats].map(([name, { physics }]) => [name, physics])),
    orbitThen: (name, time) => {
      const body = seats.get(name);
      return body === undefined ? null : orbitThen(system, body.name, time);
    },
    caught: (name) =>
      stepsOf(system).flatMap(({ inner, outer, fast, slow, slant }) => {
        const other = titles.get(outer);
        return titles.get(inner) !== name || other === undefined
          ? []
          : [{ with: other, fast, slow, slant }];
      }),
  };
}

export function tidedIn(name: RunName): Named[] {
  const { bodies } = RUNS[name];
  return namesOf(bodies).filter((body) => {
    const { day, path } = bodies[body];
    return typeof day === "object" || path.around !== "Sun";
  });
}

const PLACES = 0x2545f491;
const TURN = 2 * Math.PI;
const ECLIPTIC: Plane = { slant: 0, node: 0 };

const angleOf = (degrees: number) => (((degrees * DEGREE) % TURN) + TURN) % TURN;

function placedBodies(
  name: RunName,
  plan: { detail?: number },
): { bodies: Body[]; earth: Physics } {
  const run = RUNS[name];
  const made = laidRun(run, SOLAR_NOW, plan.detail ?? 1, true);
  const draws = createRandom(PLACES);
  const sunSeed = Math.floor(draws.next() * 0x7fffffff);
  const sun: Body = {
    ...LONE,
    id: 0,
    name: "Sun",
    seed: sunSeed,
    parent: null,
    physics: made.sun,
    relief: reliefOf(made.sun, sunSeed),
    midplane: ECLIPTIC,
    skewed: { by: "birth", of: null, lean: 0, born: 0, period: null },
  };
  const bodies: Body[] = [sun];
  const equators = new Map<string, Plane>([["Sun", ECLIPTIC]]);
  const ids = new Map<string, number>([["Sun", 0]]);
  for (const body of namesOf(run.bodies)) {
    const seed = Math.floor(draws.next() * 0x7fffffff);
    const node = TURN * draws.next();
    const apse = TURN * draws.next();
    const phase = TURN * draws.next();
    const { path, lean } = run.bodies[body];
    const physics = made.bodies[body];
    if (physics === undefined) {
      throw new Error(`The model leaves no ${body} in run ${name}.`);
    }
    const plane: Plane =
      path.around === "Sun"
        ? { slant: angleOf(path.slant), node: angleOf(path.node) }
        : tipped(
            path.ecliptic === true ? ECLIPTIC : (equators.get(path.around) ?? ECLIPTIC),
            path.slant * DEGREE,
            node,
          );
    const pole = tipped(plane, lean * DEGREE, 0);
    const id = bodies.length;
    equators.set(body, pole);
    ids.set(body, id);
    bodies.push({
      ...LONE,
      id,
      name: body,
      seed,
      parent: ids.get(path.around) ?? 0,
      physics,
      relief: reliefOf(physics, seed),
      slant: plane.slant,
      node: plane.node,
      apse: path.around === "Sun" ? angleOf(path.perihelion - path.node) : apse,
      phase: path.around === "Sun" ? angleOf(path.longitude - path.perihelion) : phase,
      tilt: pole.slant,
      swing: pole.node,
    });
  }
  const { Earth: earth } = made.bodies;
  if (earth === undefined) {
    throw new Error("The Solar System has no Earth.");
  }
  return { bodies, earth };
}

export function solarSketch(name: RunName, plan: { detail?: number }): Sketch {
  const { bodies, earth } = placedBodies(name, plan);
  const { radius, orbit, year, day } = earth;
  return { bodies: arranged(bodies, { radius, orbit, year, day }) };
}

export function solarSurvey(name: RunName, plan: { detail?: number }): Survey {
  const { bodies } = placedBodies(name, plan);
  return { bodies: measured(bodies, EARTH_RADIUS), unit: EARTH_RADIUS };
}
