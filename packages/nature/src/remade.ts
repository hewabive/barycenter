import { EARTH_MASS, GRAVITY, HOUR, YEAR } from "./physics.ts";
import { type Probe, probeOf } from "./probe.ts";
import {
  type Given,
  type Heading,
  type Named,
  type Riding,
  type Run,
  SUN,
  SUN_LUCK,
} from "./solar.ts";
import type { Physics } from "./types.ts";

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
