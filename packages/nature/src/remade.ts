import { arranged, measured } from "./arranged.ts";
import { starAt } from "./kindling.ts";
import { reliefOf } from "./landform.ts";
import { EARTH_MASS, EARTH_RADIUS, GRAVITY, HOUR, SUN_MASS, YEAR } from "./physics.ts";
import { type Probe, probeOf } from "./probe.ts";
import { createRandom } from "./random.ts";
import {
  type Given,
  type Heading,
  type Named,
  type Riding,
  RUNS,
  type Run,
  type RunName,
  SUN,
  SUN_LUCK,
} from "./solar.ts";
import { LONE } from "./stub.ts";
import { tipped } from "./swings.ts";
import { trimmed } from "./trims.ts";
import type { Body, Physics, Plane, Sketch, Survey } from "./types.ts";

export type Remade = Record<Named, Physics>;

export const MEGAYEAR = 1e6 * YEAR;
const KILOMETRE = 1000;
const DEGREE = Math.PI / 180;

export const SOLAR_NOW = SUN.age * MEGAYEAR;

type Bodies = Record<Named, Given>;

function namesOf(bodies: Bodies): Named[] {
  return Object.keys(bodies) as Named[];
}

function headingOf(name: Named, bodies: Bodies): Heading {
  const { path } = bodies[name];
  return path.around === "Sun" ? path : headingOf(path.around, bodies);
}

function monthOf(rider: Given, path: Riding, host: Given): number {
  const mass = (rider.earths + host.earths) * EARTH_MASS;
  return 2 * Math.PI * Math.sqrt((path.reach * KILOMETRE) ** 3 / (GRAVITY * mass));
}

function heldOf(name: Named, bodies: Bodies): number {
  const given = bodies[name];
  const { path } = given;
  if (path.around !== "Sun") {
    return monthOf(given, path, bodies[path.around]);
  }
  for (const other of namesOf(bodies)) {
    const ridden = bodies[other].path;
    if (ridden.around === name) {
      return monthOf(bodies[other], ridden, given);
    }
  }
  throw new Error(`${name} is held, but nothing rides it.`);
}

function probeFor(name: Named, run: Run, age: number, detail: number): Probe {
  const given = run.bodies[name];
  const heading = headingOf(name, run.bodies);
  const { kept, delivered, hoard, gas, beyond, blend, vent, keeps } = given;
  return {
    suns: SUN.suns,
    age,
    light: heading.reach ** -2,
    orbit: heading.reach,
    stretch: heading.stretch,
    earths: given.earths,
    iron: given.iron,
    redox: given.redox,
    vigor: given.vigor,
    lean: given.lean * DEGREE,
    turn: given.day === "held" ? heldOf(name, run.bodies) : given.day * HOUR,
    born: given.born * MEGAYEAR,
    luck: SUN_LUCK[run.sun],
    seed: run.seed,
    detail,
    ...(kept === undefined ? {} : { kept }),
    ...(delivered === undefined ? {} : { water: delivered }),
    ...(hoard === undefined ? {} : { hoard }),
    ...(gas === undefined ? {} : { gas }),
    ...(beyond === undefined ? {} : { beyond }),
    ...(blend === undefined ? {} : { blend }),
    ...(vent === undefined ? {} : { vent }),
    ...(keeps === undefined ? {} : { keeps }),
  };
}

export function remadeBody(run: Run, name: Named, age: number, detail: number): Physics {
  return probeOf(probeFor(name, run, age, detail));
}

export function remadeOf(run: Run, age: number, detail: number): Remade {
  const made: Partial<Remade> = {};
  for (const name of namesOf(run.bodies)) {
    made[name] = remadeBody(run, name, age, detail);
  }
  return made as Remade;
}

const SUN_VIGOR = 0.5;
const PLACES = 0x2545f491;
const TURN = 2 * Math.PI;
const ECLIPTIC: Plane = { slant: 0, node: 0 };

const angleOf = (degrees: number) => (((degrees * DEGREE) % TURN) + TURN) % TURN;

function placedOf(run: Run, name: Named, detail: number): Physics {
  const given = run.bodies[name];
  const { path } = given;
  const made = remadeBody(run, name, SOLAR_NOW, detail);
  const month = given.day === "held" ? heldOf(name, run.bodies) : null;
  return trimmed(
    path.around === "Sun"
      ? { ...made, ...(month === null ? {} : { day: month }) }
      : {
          ...made,
          orbit: path.reach * KILOMETRE,
          stretch: path.stretch,
          year: monthOf(given, path, run.bodies[path.around]),
          ...(month === null ? {} : { day: month, lock: 1 }),
        },
  );
}

function solarBodies(name: RunName, plan: { detail?: number }): { bodies: Body[]; earth: Physics } {
  const run = RUNS[name];
  const detail = plan.detail ?? 1;
  const draws = createRandom(PLACES);
  const sunSeed = Math.floor(draws.next() * 0x7fffffff);
  const sunMade = trimmed(starAt(SUN_MASS, SOLAR_NOW, SUN_VIGOR, SUN_LUCK[run.sun]));
  const sun: Body = {
    ...LONE,
    id: 0,
    name: "Sun",
    seed: sunSeed,
    parent: null,
    physics: sunMade,
    relief: reliefOf(sunMade, sunSeed),
    midplane: ECLIPTIC,
    skewed: { by: "birth", of: null, lean: 0, born: 0, period: null },
  };
  const bodies: Body[] = [sun];
  const equators = new Map<string, Plane>([["Sun", ECLIPTIC]]);
  const ids = new Map<string, number>([["Sun", 0]]);
  for (const name of namesOf(run.bodies)) {
    const seed = Math.floor(draws.next() * 0x7fffffff);
    const node = TURN * draws.next();
    const apse = TURN * draws.next();
    const phase = TURN * draws.next();
    const given = run.bodies[name];
    const { path } = given;
    const physics = placedOf(run, name, detail);
    const plane: Plane =
      path.around === "Sun"
        ? { slant: angleOf(path.slant), node: angleOf(path.node) }
        : tipped(
            path.ecliptic === true ? ECLIPTIC : (equators.get(path.around) ?? ECLIPTIC),
            path.slant * DEGREE,
            node,
          );
    const pole = tipped(plane, given.lean * DEGREE, 0);
    const id = bodies.length;
    equators.set(name, pole);
    ids.set(name, id);
    bodies.push({
      ...LONE,
      id,
      name,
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
  const earth = bodies.find((body) => body.name === "Earth")?.physics;
  if (earth === undefined) {
    throw new Error("The Solar System has no Earth.");
  }
  return { bodies, earth };
}

export function solarSketch(name: RunName, plan: { detail?: number }): Sketch {
  const { bodies, earth } = solarBodies(name, plan);
  const { radius, orbit, year, day } = earth;
  return { bodies: arranged(bodies, { radius, orbit, year, day }) };
}

export function solarSurvey(name: RunName, plan: { detail?: number }): Survey {
  const { bodies } = solarBodies(name, plan);
  return { bodies: measured(bodies, EARTH_RADIUS), unit: EARTH_RADIUS };
}
