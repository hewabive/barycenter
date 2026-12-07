import { arranged, measured } from "./arranged.ts";
import { driftedTo } from "./drafts.ts";
import { dampingOf, radiantOf } from "./heat.ts";
import { bulgingOf, turningOf } from "./interior.ts";
import { starAt } from "./kindling.ts";
import { reliefOf } from "./landform.ts";
import { tiedFrom } from "./layout.ts";
import { type Spin, stageAt } from "./momentum.ts";
import { MOON_REST, tideFor } from "./moons.ts";
import {
  ASTRONOMICAL_UNIT,
  densityOf,
  EARTH_MASS,
  EARTH_RADIUS,
  GRAVITY,
  HOUR,
  hillOf,
  READ_MOST,
  SUN_MASS,
  YEAR,
  yearOf,
} from "./physics.ts";
import { type Probe, probeGroundOf, probeOf } from "./probe.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import {
  type Given,
  type Heading,
  type Led,
  type Named,
  type Riding,
  RUNS,
  type Run,
  type RunName,
  type Slowed,
  SUN,
  SUN_LUCK,
} from "./solar.ts";
import { type Braking, brakingOf, LOCK_DRAWS } from "./spin.ts";
import { stagesOf } from "./stages.ts";
import { LONE } from "./stub.ts";
import { tipped } from "./swings.ts";
import { LOCK_SALT, MOON_HOLD } from "./system.ts";
import {
  aloneOf,
  type Bearer,
  dayOf,
  fateOf,
  type Path,
  pathOf,
  pullsOf,
  type Rider,
  spaceOf,
  type Train,
  tidedBy,
  tidedStages,
  trainOf,
  yieldOf,
} from "./tides.ts";
import { trim, trimmed } from "./trims.ts";
import type { Body, Physics, Plane, Planted, Pull, Sketch, Survey } from "./types.ts";

export type Remade = Record<Named, Physics>;

export const MEGAYEAR = 1e6 * YEAR;
const KILOMETRE = 1000;
const DEGREE = Math.PI / 180;

export const SOLAR_NOW = SUN.age * MEGAYEAR;
export const LIFE_AGO = 3800;
export const OXYGENIC_AGO = 3000;

const PLANTED: Planted = {
  since: SOLAR_NOW - LIFE_AGO * MEGAYEAR,
  oxygenic: SOLAR_NOW - OXYGENIC_AGO * MEGAYEAR,
};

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

function slowedOf(day: Given["day"]): day is Slowed {
  return typeof day === "object" && "by" in day;
}

function monthOf(rider: Given, path: Riding, host: Given): number {
  const mass = (rider.earths + host.earths) * EARTH_MASS;
  return 2 * Math.PI * Math.sqrt(Real.pow(path.reach * KILOMETRE, 3) / (GRAVITY * mass));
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

const LIFELESS = () => null;

function probeFor(
  name: Named,
  run: Run,
  age: number,
  detail: number,
  turn: Turn,
  planted: Planted | null = null,
): Probe {
  const given = run.bodies[name];
  const heading = headingOf(name, run.bodies);
  const { kept, delivered, hoard, gas, beyond, blend, vent, keeps } = given;
  return {
    suns: SUN.suns,
    age,
    light: Real.pow(heading.reach, -2),
    orbit: heading.reach,
    stretch: heading.stretch,
    earths: given.earths,
    iron: given.iron,
    redox: given.redox,
    vigor: given.vigor,
    decay: given.decay,
    lean: given.lean * DEGREE,
    turn,
    born: given.born * MEGAYEAR,
    luck: SUN_LUCK[run.sun],
    seed: run.seed,
    detail,
    ...(planted === null ? { living: LIFELESS } : { planted }),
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
  if (typeof day !== "object" || slowedOf(day) || riders.length !== 1) {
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

interface Slowing {
  spin: Spin;
  braking: Braking;
  year: number;
}

const slowings = new WeakMap<Run, Map<string, Slowing>>();

function madeSlowing(run: Run, name: Named, detail: number): Slowing {
  const given = run.bodies[name];
  const { day, path } = given;
  if (!slowedOf(day) || path.around !== "Sun") {
    throw new Error(`${name} is not braked by the Sun.`);
  }
  const first = day.first * HOUR;
  const born = given.born * MEGAYEAR;
  const orbit = path.reach * ASTRONOMICAL_UNIT;
  const sun = SUN.suns * SUN_MASS;
  const planet = probeOf(probeFor(name, run, SOLAR_NOW, detail, first));
  if (tideFor({ ...planet, day: first }) !== null) {
    throw new Error(`${name} is wrapped in gas, whose yield follows its day.`);
  }
  const year = yearOf(orbit, sun);
  const tied = tiedFrom(orbit, sun, planet.mass);
  const chance = createRandom(run.lockSeed ^ LOCK_SALT);
  const braking = brakingOf({
    mass: planet.mass,
    radius: planet.radius,
    around: sun,
    orbit,
    rock: radiantOf(planet),
    loss: yieldOf({ ...planet, tide: null }),
    fluid: false,
    from: tied,
    stretch: path.stretch,
    turns: given.lean > 90 ? 0 : year / first,
    draws: Array.from({ length: LOCK_DRAWS }, () => chance.next()),
  });
  const spin = aloneOf({
    stages: [{ from: born, mass: planet.mass, radius: planet.radius, ice: planet.ice }],
    born,
    day: first,
    bid: year / braking.at(tied).lock,
    tide: null,
    turning: turningOf(planet),
    tied,
    hold: Number.POSITIVE_INFINITY,
    rest: MOON_REST,
    edge: MOON_HOLD,
  });
  return { spin, braking, year };
}

function slowingOf(run: Run, name: Named, detail: number): Slowing {
  const known = slowings.get(run) ?? new Map<string, Slowing>();
  slowings.set(run, known);
  const key = `${name}:${detail}`;
  const made = known.get(key) ?? madeSlowing(run, name, detail);
  known.set(key, made);
  return made;
}

function lockAt(run: Run, name: Named, time: number, detail: number): number | null {
  if (!slowedOf(run.bodies[name].day)) {
    return null;
  }
  const { lock } = slowingOf(run, name, detail).braking.at(time);
  return lock > 0 ? lock : null;
}

function ledMonth({ bearer, path, moon }: Tides, time: number): number {
  const { mass } = bearer.stages[stageAt(bearer, time)];
  return yearOf(fateOf(bearer, path, time).orbit, mass + moon);
}

const NEAREST = 0.5;
const WIDE = 1.03;
const STARTS = 40;
const CARRY_SALT = 0x3c6ef372;

interface Carried {
  bearer: Bearer;
  train: Train;
  names: Named[];
}

const carryings = new WeakMap<Run, Map<string, Carried>>();

function carriedOf(path: Given["path"]): path is Riding & { carried: true } {
  return path.around !== "Sun" && "carried" in path && path.carried === true;
}

function startOf(bearer: Bearer, rider: Rider, reach: number, run: Run, name: Named): number {
  const { path } = run.bodies[name];
  if (run.resonant) {
    return carriedOf(path) && path.resonant !== undefined
      ? startOf(bearer, rider, reachOf(run, path.resonant), run, path.resonant) /
          Real.pow(2 * WIDE, 2 / 3)
      : reach;
  }
  const end = (start: number) =>
    fateOf(bearer, pathOf(bearer, { ...rider, orbit: start }), SOLAR_NOW).orbit;
  let low = NEAREST * reach;
  let high = reach;
  if (end(low) >= reach) {
    return low;
  }
  for (let halving = 0; halving < STARTS; halving++) {
    const middle = (low + high) / 2;
    if (end(middle) < reach) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
}

function madeCarried(run: Run, name: Named, detail: number): Carried {
  const given = run.bodies[name];
  const { day } = given;
  if (typeof day !== "number") {
    throw new Error(`${name} has no given day to carry its moons by.`);
  }
  const turn = day * HOUR;
  const planet = probeOf(probeFor(name, run, SOLAR_NOW, detail, turn));
  const tide = tideFor({ ...planet, day: turn });
  if (tide === null) {
    throw new Error(`${name} is not wrapped in gas.`);
  }
  const born = given.born * MEGAYEAR;
  const heading = headingOf(name, run.bodies);
  const orbit = heading.reach * ASTRONOMICAL_UNIT;
  const sun = SUN.suns * SUN_MASS;
  const laid = stagesOf(planet, born, SOLAR_NOW, true);
  const [birth] = laid;
  const turning = turningOf(planet);
  const natal = { ...planet, mass: birth.mass, radius: birth.radius, ice: birth.ice, day: turn };
  const alone: Bearer = {
    stages: laid,
    born,
    day: turn,
    bid: yearOf(orbit, sun + planet.mass),
    tide,
    turning,
    tied: tiedFrom(orbit, sun, planet.mass),
    hold: hillOf(orbit * (1 - heading.stretch), birth.mass, sun),
    rest: MOON_REST,
    edge: MOON_HOLD,
    bulge: bulgingOf(natal),
  };
  const yields = tidedBy(tide, { ...planet, turning }, turn);
  const until = Math.min(alone.tied, READ_MOST);
  const bearer = { ...alone, stages: tidedStages(laid, aloneOf(alone), until, yields) };
  const names = namesOf(run.bodies)
    .filter((other) => {
      const { path } = run.bodies[other];
      return path.around === name && carriedOf(path);
    })
    .sort((left, right) => reachOf(run, left) - reachOf(run, right));
  const draws = createRandom(run.seed ^ CARRY_SALT);
  const riders = names.map((moon): Rider => {
    const moonGiven = run.bodies[moon];
    const reach = reachOf(run, moon);
    const heft = moonGiven.earths * EARTH_MASS;
    const probe = probeFor(moon, run, SOLAR_NOW, detail, yearOf(reach, birth.mass + heft));
    const made = probeOf(probe);
    const seat: Rider = {
      mass: made.mass,
      orbit: reach,
      born: moonGiven.born * MEGAYEAR,
      stretch: moonGiven.path.stretch,
      grain: densityOf(made.mass, made.radius),
      far: Number.POSITIVE_INFINITY,
      led: false,
      seed: Math.floor(draws.next() * 0x7fffffff),
      regular: true,
      damping: dampingOf(made, probeGroundOf(probe)),
    };
    return { ...seat, orbit: startOf(bearer, seat, reach, run, moon) };
  });
  return { bearer, train: trainOf(bearer, riders), names };
}

function reachOf(run: Run, name: Named): number {
  const { path } = run.bodies[name];
  if (!carriedOf(path)) {
    throw new Error(`${name} is not carried by the tides of its planet.`);
  }
  return path.reach * KILOMETRE;
}

function carriedFor(run: Run, name: Named, detail: number): { carried: Carried; at: number } {
  const { path } = run.bodies[name];
  if (!carriedOf(path)) {
    throw new Error(`${name} is not carried by the tides of its planet.`);
  }
  const known = carryings.get(run) ?? new Map<string, Carried>();
  carryings.set(run, known);
  const key = `${path.around}:${detail}`;
  const carried = known.get(key) ?? madeCarried(run, path.around, detail);
  known.set(key, carried);
  return { carried, at: carried.names.indexOf(name) };
}

function carriedMonth({ bearer, train }: Carried, at: number, time: number): number {
  const path = train.paths[at];
  const { mass } = bearer.stages[stageAt(bearer, time)];
  return yearOf(fateOf(bearer, path, time).orbit, mass + path.rider.mass);
}

function pullsAt({ bearer, train }: Carried, at: number, age: number): Pull[] {
  const way = train.paths[at];
  const { rider } = way;
  const pullAt = (time: number) => {
    const fate = fateOf(bearer, way, time);
    if (fate.fell || fate.lost) {
      return null;
    }
    const { mass } = bearer.stages[stageAt(bearer, time)];
    return {
      orbit: driftedTo(rider.orbit, fate),
      around: mass,
      heat: way.heat(time),
      rest: way.rest(time),
      most: spaceOf(bearer, way, train.paths, time),
    };
  };
  const marks = [
    ...bearer.stages.map(({ from }) => from),
    ...train.locks.flatMap(({ from, to }) => [from, to]),
    way.end,
  ];
  return pullsOf(rider.born, age, marks, pullAt, trim);
}

function turnOf(name: Named, run: Run, detail: number): Turn {
  const { day, path } = run.bodies[name];
  if (carriedOf(path)) {
    const { carried, at } = carriedFor(run, name, detail);
    return (time) => carriedMonth(carried, at, time);
  }
  if (slowedOf(day)) {
    const { spin, braking, year } = slowingOf(run, name, detail);
    return (time) => {
      const { lock } = braking.at(time);
      return trim(lock > 0 ? year / lock : dayOf(spin, time));
    };
  }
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

export interface Caught {
  with: Named;
  fast: number;
  slow: number;
  slant: boolean;
}

export interface Paired {
  orbit: number;
  month: number;
  day: number;
  caught: Caught[];
}

export function pairedAt(run: Run, name: Named, time: number, detail = 1): Paired {
  const { path } = run.bodies[name];
  if (carriedOf(path)) {
    const { carried, at } = carriedFor(run, name, detail);
    const { bearer, train, names } = carried;
    const { rider } = train.paths[at];
    const month = carriedMonth(carried, at, time);
    return {
      orbit: fateOf(bearer, train.paths[at], time).orbit,
      month,
      day: month,
      caught: train
        .at(time)
        .filter((bond) => bond.inner === rider)
        .map((bond) => ({
          with: names[train.paths.findIndex((way) => way.rider === bond.outer)],
          fast: bond.step.fast,
          slow: bond.step.slow,
          slant: bond.slant,
        })),
    };
  }
  if (path.around === "Sun" || !ledOf(path)) {
    throw new Error(`${name} is not made by tides.`);
  }
  const tides = tidesOf(run, path.around, detail);
  return {
    orbit: fateOf(tides.bearer, tides.path, time).orbit,
    month: ledMonth(tides, time),
    day: dayOf(tides.path.spin, time),
    caught: [],
  };
}

export function tidedIn(name: RunName): Named[] {
  const { bodies } = RUNS[name];
  return namesOf(bodies).filter((body) => {
    const { day, path } = bodies[body];
    return typeof day === "object" || (path.around !== "Sun" && (ledOf(path) || carriedOf(path)));
  });
}

export function hostOf(run: Run, name: Named): Named | null {
  const { path } = run.bodies[name];
  return carriedOf(path) ? path.around : null;
}

export function remadeBody(
  run: Run,
  name: Named,
  age: number,
  detail: number,
  planted: Planted | null = null,
): Physics {
  const { path } = run.bodies[name];
  const probe = probeFor(name, run, age, detail, turnOf(name, run, detail), planted);
  if (!carriedOf(path)) {
    const lock = lockAt(run, name, age, detail);
    return lock === null ? probeOf(probe) : { ...probeOf(probe), lock };
  }
  const { carried, at } = carriedFor(run, name, detail);
  const laid = carried.train.paths[at].rider.stretch;
  return { ...probeOf({ ...probe, pulls: pullsAt(carried, at, age), laid }), lock: 1 };
}

export function livingEarthOf(run: Run, age: number, detail: number): Physics {
  return remadeBody(run, "Earth", age, detail, PLANTED);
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
  const made = remadeBody(run, name, SOLAR_NOW, detail, name === "Earth" ? PLANTED : null);
  if (path.around !== "Sun" && (ledOf(path) || carriedOf(path))) {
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
