import { arranged, measured } from "./arranged.ts";
import { bulgingOf, turningOf } from "./interior.ts";
import { starAt } from "./kindling.ts";
import { reliefOf } from "./landform.ts";
import { stageAt } from "./momentum.ts";
import { MOON_REST, tideFor } from "./moons.ts";
import {
  ASTRONOMICAL_UNIT,
  densityOf,
  EARTH_MASS,
  EARTH_RADIUS,
  GRAVITY,
  HOUR,
  hillOf,
  SUN_MASS,
  YEAR,
  yearOf,
} from "./physics.ts";
import { type Probe, probeOf } from "./probe.ts";
import { createRandom } from "./random.ts";
import {
  type Given,
  type Heading,
  type Led,
  type Named,
  type Riding,
  RUNS,
  type Run,
  type RunName,
  SUN,
  SUN_LUCK,
} from "./solar.ts";
import { stagesOf } from "./stages.ts";
import { LONE } from "./stub.ts";
import { tipped } from "./swings.ts";
import { MOON_HOLD, tiedFrom } from "./system.ts";
import { type Bearer, dayOf, fateOf, type Path, type Rider, trainOf } from "./tides.ts";
import { trim, trimmed } from "./trims.ts";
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

type Turn = number | ((time: number) => number);

interface Tides {
  bearer: Bearer;
  path: Path;
  moon: number;
}

const tidings = new WeakMap<Run, Map<string, Tides>>();

function ledOf(path: Given["path"]): path is Led {
  return "first" in path;
}

function monthOf(rider: Given, path: Riding, host: Given): number {
  const mass = (rider.earths + host.earths) * EARTH_MASS;
  return 2 * Math.PI * Math.sqrt((path.reach * KILOMETRE) ** 3 / (GRAVITY * mass));
}

function heldOf(name: Named, bodies: Bodies): number {
  const given = bodies[name];
  const { path } = given;
  if (path.around !== "Sun" && !ledOf(path)) {
    return monthOf(given, path, bodies[path.around]);
  }
  for (const other of namesOf(bodies)) {
    const ridden = bodies[other].path;
    if (ridden.around === name && !ledOf(ridden)) {
      return monthOf(bodies[other], ridden, given);
    }
  }
  throw new Error(`${name} is held, but nothing rides it.`);
}

function probeFor(name: Named, run: Run, age: number, detail: number, turn: Turn): Probe {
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
    turn,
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

function madeTides(run: Run, name: Named, detail: number): Tides {
  const given = run.bodies[name];
  const { day } = given;
  const riders = namesOf(run.bodies).filter((other) => {
    const { path } = run.bodies[other];
    return path.around === name && ledOf(path);
  });
  if (typeof day !== "object" || riders.length !== 1) {
    throw new Error(`${name} is not turned by the tides of one moon made with it.`);
  }
  const [led] = riders;
  const moonGiven = run.bodies[led];
  const { path: ride } = moonGiven;
  if (!ledOf(ride)) {
    throw new Error(`${led} is not led.`);
  }
  const first = day.first * HOUR;
  const born = given.born * MEGAYEAR;
  const heading = headingOf(name, run.bodies);
  const orbit = heading.reach * ASTRONOMICAL_UNIT;
  const sun = SUN.suns * SUN_MASS;
  const planet = probeOf(probeFor(name, run, SOLAR_NOW, detail, first));
  const tide = tideFor({ ...planet, day: first });
  if (tide !== null) {
    throw new Error(`${name} is wrapped in gas, whose yield follows its day.`);
  }
  const stages = stagesOf(planet, born, SOLAR_NOW, true);
  const [birth] = stages;
  const start = ride.first * birth.radius;
  const lone = (moonGiven.earths + given.earths) * EARTH_MASS;
  const moon = probeOf(probeFor(led, run, SOLAR_NOW, detail, yearOf(start, lone)));
  const natal = { ...planet, mass: birth.mass, radius: birth.radius, ice: birth.ice, day: first };
  const bearer: Bearer = {
    stages,
    born,
    day: first,
    bid: yearOf(orbit, sun + planet.mass),
    tide,
    turning: turningOf(planet),
    tied: tiedFrom(orbit, sun, planet.mass),
    hold: hillOf(orbit * (1 - heading.stretch), birth.mass, sun),
    rest: MOON_REST,
    edge: MOON_HOLD,
    bulge: bulgingOf(natal),
  };
  const rider: Rider = {
    mass: moon.mass,
    orbit: start,
    born: moonGiven.born * MEGAYEAR,
    stretch: ride.stretch,
    grain: densityOf(moon.mass, moon.radius),
    far: Number.POSITIVE_INFINITY,
    led: true,
    seed: Math.floor(moonGiven.vigor * 0x7fffffff),
    regular: true,
    damping: null,
  };
  const [path] = trainOf(bearer, [rider]).paths;
  return { bearer, path, moon: moon.mass };
}

function tidesOf(run: Run, name: Named, detail: number): Tides {
  const known = tidings.get(run) ?? new Map<string, Tides>();
  tidings.set(run, known);
  const key = `${name}:${detail}`;
  const kept = known.get(key);
  if (kept !== undefined) {
    return kept;
  }
  const made = madeTides(run, name, detail);
  known.set(key, made);
  return made;
}

function ledMonth({ bearer, path, moon }: Tides, time: number): number {
  const { mass } = bearer.stages[stageAt(bearer, time)];
  return yearOf(fateOf(bearer, path, time).orbit, mass + moon);
}

function turnOf(name: Named, run: Run, detail: number): Turn {
  const { day, path } = run.bodies[name];
  if (typeof day === "object") {
    const { path: led } = tidesOf(run, name, detail);
    return (time) => trim(dayOf(led.spin, time));
  }
  if (day !== "held") {
    return day * HOUR;
  }
  if (path.around !== "Sun" && ledOf(path)) {
    const tides = tidesOf(run, path.around, detail);
    return (time) => ledMonth(tides, time);
  }
  return heldOf(name, run.bodies);
}

export interface Paired {
  orbit: number;
  month: number;
  day: number;
}

export function pairedAt(run: Run, name: Named, time: number, detail = 1): Paired {
  const { path } = run.bodies[name];
  if (path.around === "Sun" || !ledOf(path)) {
    throw new Error(`${name} is not made by tides.`);
  }
  const tides = tidesOf(run, path.around, detail);
  return {
    orbit: fateOf(tides.bearer, tides.path, time).orbit,
    month: ledMonth(tides, time),
    day: dayOf(tides.path.spin, time),
  };
}

export function tidedIn(name: RunName): Named[] {
  const { bodies } = RUNS[name];
  return namesOf(bodies).filter((body) => {
    const { day, path } = bodies[body];
    return typeof day === "object" || (path.around !== "Sun" && ledOf(path));
  });
}

export function remadeBody(run: Run, name: Named, age: number, detail: number): Physics {
  return probeOf(probeFor(name, run, age, detail, turnOf(name, run, detail)));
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
  if (path.around !== "Sun" && ledOf(path)) {
    const { orbit, month } = pairedAt(run, name, SOLAR_NOW, detail);
    return trimmed({
      ...made,
      orbit,
      stretch: path.stretch,
      year: month,
      day: month,
      lock: 1,
    });
  }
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
