import { mixedOf } from "./architecture.ts";
import { steadinessOf } from "./chains.ts";
import { meetsAfter, type Nearing, nearingOf, staysClear } from "./crossings.ts";
import type { Fed, Feeding } from "./feeding.ts";
import type { Formed } from "./forming.ts";
import type { Blow } from "./history.ts";
import { type Sinker, sinkerOf, type Track } from "./infall.ts";
import { radiusOf, wrapped } from "./interior.ts";
import { driftedOf, type Gathered, meetingsOf } from "./meetings.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GRAVITY,
  READ_MOST,
  SUN_MASS,
  YEAR,
  yearOf,
} from "./physics.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";
import type { Step } from "./resonance.ts";
import { scatter, type Taken } from "./scattering.ts";
import { laplaceOf, tugsOf, turningOf } from "./secular.ts";
import { type Braking, brakingOf } from "./spin.ts";
import { heldTideOf, roundingOf, yieldOf } from "./tides.ts";

export interface Planet {
  id: number;
  solids: number;
  gas: number;
  gathered: number[];
  seeds: number;
  orbit: number;
  stretch: number;
  tilt: number;
}

export type Neighbour = Pick<Planet, "solids" | "gas" | "orbit" | "stretch"> &
  Partial<Pick<Planet, "tilt">>;
export type Seat = Pick<Planet, "orbit" | "stretch" | "tilt">;
export type Seated = Seat & Pick<Planet, "id" | "solids" | "gas">;

export interface Totals {
  mass: number;
  energy: number;
  momentum: number;
}

export interface Joining {
  from: [number, number];
  into: number;
  speed: number;
  heat: number;
}

export interface Encounter {
  time: number;
  giants: boolean;
  bodies: number[];
  scattered: number[];
  ejected: number[];
  fallen: number[];
  joined: Joining[];
  stood: Seated[];
  moved: Seated[];
  before: Totals;
  after: Totals;
  out: Totals;
  star: Totals;
  heat: number;
}

export interface Drawn {
  time: number;
  planet: Planet;
}

export interface Encounters {
  bodies: Planet[];
  ejected: Planet[];
  fallen: Planet[];
  drawn: Drawn[];
  encounters: Encounter[];
  uncrossed: number;
  unstirred: number;
  fed?: Fed;
}

interface Due {
  at: number;
  low: Planet;
  high: Planet;
  meets: "giants" | "row" | "stir" | "strike" | "pass";
}

interface Clock {
  marks: number[];
  begun: number;
  from: number;
  spent: number;
  wait: number;
  moved: number;
}

export interface EncounterSetup {
  star: number;
  age: number;
  luck: number;
  surfaceAt: (time: number) => number;
  track?: Track;
  feeding?: Feeding;
  steps?: number;
}

const GIANT = { mass: 30 * EARTH_MASS, escape: 1 };
const CROSSING = { scale: 2.3, spread: 0.43, stable: 2 * Math.sqrt(3), oval: 0.9 };
const FILLING = 6.55;
const LEANS = 0.25;
const ROW = { gaps: 3, apart: 20, members: 4 };
const LINKED = { middle: 0.874, slope: 2.33 };
const LASTING = { mass: 6 * EARTH_MASS, spacing: 0.5, uneven: 0.5, first: 0.6, time: 0.35 };
const STEPS = 1e6;
const REACHED = { inner: [1.2, 0.28], outer: [1.7, 0.31], within: 2, overlap: 2.2 };
const LEAVING = { scale: 3.2e-6, slope: 7.4 };
const LINGER = { first: -0.51, mass: -1.15, short: 0.7, orbit: 10.6, spread: 1.24 };
const SOLIDS = { iron: 0.32, rock: 0.68 };
const SIZES = { from: -2, to: 4, step: 1, gas: [0, 0.03, 0.1, 0.3, 0.6, 0.9, 0.99] };
const KEPT = {
  reach: [0.01, 0.02, 0.04, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35],
  share: [0.54, 0.44, 0.29, 0.14, 0.12, 0.065, 0.04, 0.045, 0.035, 0.02],
};
export const STRETCH_MOST = 0.99;
const CALMED = 0.99;
const CALMING = 100;
const SPREAD_MOST = 40;
const HALVINGS = 80;
const AT_EDGE = 1 + 1e-9;
const SETTLED = 1e-12;
const HELD = 1e-9;
const SWEEPS = 60;
const MERGED = 1048576;
const DRAWS = {
  spread: 1,
  giants: 2,
  small: 3,
  stir: 4,
  strike: 5,
  apse: 6,
  pass: 7,
  wait: 8,
  row: 9,
  chain: 10,
};
const NEAR = { last: 8, most: 0.1 };
const WANDER = 4 / 5;
const BRIEF = 0.01;

let sizes: Float64Array | undefined;

function pullOf(orbit: number, other: number): { own: number; forcing: number } {
  const ratio = Math.min(orbit / other, other / orbit);
  const [first, second] = laplaceOf(ratio);
  const reach = orbit > other ? ratio : ratio * ratio;
  return { own: (reach * first) / 4, forcing: (-reach * second) / 4 };
}

function eigenOf(matrix: number[][]): { values: number[]; vectors: number[][] } {
  const size = matrix.length;
  const work = matrix.map((row) => [...row]);
  const vectors = matrix.map((_, row) =>
    matrix.map((_, column): number => (row === column ? 1 : 0)),
  );
  for (let sweep = 0; sweep < SWEEPS; sweep++) {
    let off = 0;
    for (let row = 0; row < size; row++) {
      for (let column = row + 1; column < size; column++) {
        off += work[row][column] * work[row][column];
      }
    }
    if (off === 0) {
      break;
    }
    for (let one = 0; one < size; one++) {
      for (let two = one + 1; two < size; two++) {
        if (work[one][two] === 0) {
          continue;
        }
        const theta = (work[two][two] - work[one][one]) / (2 * work[one][two]);
        const tangent =
          Math.abs(theta) > 1e150
            ? 1 / (2 * theta)
            : (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const cosine = 1 / Math.sqrt(tangent * tangent + 1);
        const sine = tangent * cosine;
        for (let index = 0; index < size; index++) {
          const [low, high] = [work[index][one], work[index][two]];
          work[index][one] = cosine * low - sine * high;
          work[index][two] = sine * low + cosine * high;
        }
        for (let index = 0; index < size; index++) {
          const [low, high] = [work[one][index], work[two][index]];
          work[one][index] = cosine * low - sine * high;
          work[two][index] = sine * low + cosine * high;
        }
        for (let index = 0; index < size; index++) {
          const [low, high] = [vectors[index][one], vectors[index][two]];
          vectors[index][one] = cosine * low - sine * high;
          vectors[index][two] = sine * low + cosine * high;
        }
      }
    }
  }
  return { values: work.map((row, index) => row[index]), vectors };
}

export interface Secular {
  orbits: number[];
  masses: number[];
  frequencies: number[];
  modes: [number, number][][];
}

const motionOf = (orbit: number, mass: number) =>
  Math.sqrt((GRAVITY * mass) / (orbit * orbit * orbit));

function quickenNear(
  rates: number[][],
  [inner, outer]: [number, number],
  { orbits, masses }: Pick<Secular, "orbits" | "masses">,
  star: number,
): void {
  const ratio = orbits[inner] / orbits[outer];
  const [fast, late] = [inner, outer].map((at) => motionOf(orbits[at], star + masses[at]));
  const [within, beyond] = [masses[inner] / star, masses[outer] / star];
  for (let slow = 1; slow <= NEAR.last; slow++) {
    const beat = slow * fast - (slow + 1) * late;
    const [one, two] = tugsOf(ratio, slow);
    const [along, across] = [fast * beyond * ratio, late * within];
    const swayed =
      1.5 *
      (beyond * Real.pow(slow / ratio, 2) + within * Real.pow(slow + 1, 2)) *
      Real.pow(late / beat, 2);
    const most = (NEAR.most * Math.abs(beat)) / (along * one * one + across * two * two);
    const weight = Math.min(swayed, most);
    rates[inner][inner] += weight * along * one * one;
    rates[inner][outer] += weight * along * one * two;
    rates[outer][inner] += weight * across * one * two;
    rates[outer][outer] += weight * across * two * two;
  }
}

export function ratesOf(orbits: number[], masses: number[], star: number): number[][] {
  const motions = orbits.map((orbit, index) => motionOf(orbit, star + masses[index]));
  const rates = orbits.map((orbit, row) =>
    orbits.map((other, column) => {
      const share = (motions[row] * masses[column]) / (star + masses[row]);
      return column === row ? 0 : share * pullOf(orbit, other).forcing;
    }),
  );
  for (const [row, orbit] of orbits.entries()) {
    rates[row][row] = orbits.reduce(
      (sum, other, column) =>
        column === row
          ? sum
          : sum +
            ((motions[row] * masses[column]) / (star + masses[row])) * pullOf(orbit, other).own,
      0,
    );
  }
  return rates;
}

export function nearedOf(orbits: number[], masses: number[], star: number): number[][] {
  const rates = ratesOf(orbits, masses, star);
  for (const [inner, orbit] of orbits.entries()) {
    for (const [outer, other] of orbits.entries()) {
      if (orbit < other) {
        quickenNear(rates, [inner, outer], { orbits, masses }, star);
      }
    }
  }
  return rates;
}

export function modesOf(
  rates: number[][],
  held: number[],
): { values: number[]; vectors: number[][] } {
  return eigenOf(
    rates.map((line, row) =>
      line.map((_, column) =>
        row === column
          ? rates[row][row]
          : (rates[row][column] * Math.sqrt(held[row] / held[column]) +
              rates[column][row] * Math.sqrt(held[column] / held[row])) /
            2,
      ),
    ),
  );
}

export function secularOf(giants: Planet[], star: number, apses: number[]): Secular {
  const orbits = giants.map(({ orbit }) => orbit);
  const masses = giants.map(massOf);
  const held = orbits.map(
    (orbit, index) => masses[index] * motionOf(orbit, star + masses[index]) * orbit * orbit,
  );
  const { values, vectors } = modesOf(nearedOf(orbits, masses, star), held);
  const starting = giants.map(({ stretch }, index) => [
    Math.sqrt(held[index]) * stretch * Real.cos(apses[index]),
    Math.sqrt(held[index]) * stretch * Real.sin(apses[index]),
  ]);
  const modes = values.map((_, mode) => {
    let [along, across] = [0, 0];
    for (const [index, [one, two]] of starting.entries()) {
      along += vectors[index][mode] * one;
      across += vectors[index][mode] * two;
    }
    return giants.map((_, index): [number, number] => [
      (vectors[index][mode] * along) / Math.sqrt(held[index]),
      (vectors[index][mode] * across) / Math.sqrt(held[index]),
    ]);
  });
  return { orbits, masses, frequencies: values, modes };
}

export function turnedOf(planet: Neighbour, among: Neighbour[], star: number): number {
  const { orbit, stretch } = planet;
  const motion = motionOf(orbit, star);
  let turned = 0;
  for (const other of among) {
    if (Math.abs(other.orbit - orbit) > stretch * orbit + other.stretch * other.orbit) {
      const ratio = Math.min(orbit / other.orbit, other.orbit / orbit);
      const reach = orbit > other.orbit ? ratio : ratio * ratio;
      turned += ((motion * massOf(other)) / star) * ((reach * turningOf(ratio)) / 4);
    }
  }
  return turned;
}

interface Forcing {
  own: number;
  reach: number[];
}

function forcingOf(secular: Secular, orbit: number, star: number): Forcing {
  const motion = motionOf(orbit, star);
  let own = 0;
  const forcing = secular.orbits.map((other, index) => {
    const pull = pullOf(orbit, other);
    own += ((motion * secular.masses[index]) / star) * pull.own;
    return ((motion * secular.masses[index]) / star) * pull.forcing;
  });
  const reach = secular.modes.map((shape) => {
    let [along, across] = [0, 0];
    for (const [index, [one, two]] of shape.entries()) {
      along += forcing[index] * one;
      across += forcing[index] * two;
    }
    return Math.sqrt(along * along + across * across);
  });
  return { own, reach };
}

const metBy = ({ own, reach }: Forcing, { frequencies }: Secular, turned: number): number =>
  reach.reduce((sum, along, mode) => {
    const pace = turned > frequencies[mode] ? 0 : frequencies[mode];
    return sum + (along / Math.abs(own - pace) || 0);
  }, 0);

export function forcedOf(secular: Secular, orbit: number, star: number, turned = 0): number {
  return metBy(forcingOf(secular, orbit, star), secular, turned);
}

function sizesOf(): Float64Array {
  if (sizes === undefined) {
    const masses = Math.round((SIZES.to - SIZES.from) / SIZES.step) + 1;
    const table = new Float64Array(masses * SIZES.gas.length);
    for (let step = 0; step < masses; step++) {
      const mass = EARTH_MASS * Real.pow(10, SIZES.from + step * SIZES.step);
      for (const [band, gas] of SIZES.gas.entries()) {
        const shares = {
          iron: SOLIDS.iron * (1 - gas),
          rock: SOLIDS.rock * (1 - gas),
          ice: 0,
          gas,
        };
        table[step * SIZES.gas.length + band] = Real.log(radiusOf(mass, shares));
      }
    }
    sizes = table;
  }
  return sizes;
}

export function sizeOf(mass: number, gas: number): number {
  const table = sizesOf();
  const bands = SIZES.gas.length;
  const masses = table.length / bands;
  const place = Math.min(
    masses - 1.000001,
    Math.max(0, (Real.log10(mass / EARTH_MASS) - SIZES.from) / SIZES.step),
  );
  const low = Math.floor(place);
  const share = Math.min(SIZES.gas[bands - 1], Math.max(0, gas / mass));
  let band = 0;
  while (band < bands - 2 && share > SIZES.gas[band + 1]) {
    band++;
  }
  const across = (share - SIZES.gas[band]) / (SIZES.gas[band + 1] - SIZES.gas[band]);
  const at = (step: number) =>
    table[step * bands + band] * (1 - across) + table[step * bands + band + 1] * across;
  const along = place - low;
  const lighter = Math.min(1, mass / (EARTH_MASS * Real.pow(10, SIZES.from)));
  return Real.cbrt(lighter) * Real.exp(at(low) * (1 - along) + at(low + 1) * along);
}

export const massOf = (planet: Pick<Planet, "solids" | "gas">) => planet.solids + planet.gas;
const radiusOfPlanet = (planet: Pick<Planet, "solids" | "gas">) =>
  sizeOf(massOf(planet), planet.gas);

export function pulledOf(planet: Planet) {
  const mass = massOf(planet);
  const gas = planet.gas / mass;
  return {
    mass,
    radius: radiusOfPlanet(planet),
    fluid: wrapped({
      mass,
      iron: SOLIDS.iron * (1 - gas),
      rock: SOLIDS.rock * (1 - gas),
      ice: 0,
      gas,
    }),
  };
}

export function roundedBy(planet: Planet, star: number, from: number): Braking | null {
  const { orbit, stretch } = planet;
  if (stretch === 0 || from > READ_MOST) {
    return null;
  }
  const { mass, radius, fluid } = pulledOf(planet);
  const core = { mass: planet.solids, radius: sizeOf(planet.solids, 0) };
  const yields = (day: number) => heldTideOf({ mass, radius }, core, day);
  const nearest = orbit * (1 - stretch);
  const soonest = { mass, radius, orbit: nearest, year: yearOf(nearest, star + mass) };
  if (roundingOf(soonest, star, fluid ? yields(soonest.year) : 1) > CALMING * READ_MOST) {
    return null;
  }
  return brakingOf({
    ...{ mass, radius, around: star, orbit, stretch, fluid, from },
    ...{ rock: SOLIDS.rock * planet.solids, turns: 1, draws: [] },
    ...(fluid
      ? { loss: yields(yearOf(orbit, star + mass)), yields }
      : { loss: yieldOf({ mass, radius, ice: 0, tide: null }) }),
  });
}

export function energyOf(planet: Planet, star: number): number {
  return (-GRAVITY * star * massOf(planet)) / (2 * planet.orbit);
}

export function momentumOf(planet: Planet, star: number): number {
  return (
    massOf(planet) *
    Math.sqrt(GRAVITY * star * planet.orbit * (1 - Real.pow(planet.stretch, 2))) *
    Real.cos(planet.tilt)
  );
}

export function totalsOf(planets: Planet[], star: number): Totals {
  let [mass, energy, momentum] = [0, 0, 0];
  for (const planet of planets) {
    mass += massOf(planet);
    energy += energyOf(planet, star);
    momentum += momentumOf(planet, star);
  }
  return { mass, energy, momentum };
}

export function escapeOf(one: Planet, two: Planet, orbit: number, star: number): number {
  const reach = radiusOfPlanet(one) + radiusOfPlanet(two);
  return Math.sqrt((2 * (massOf(one) + massOf(two)) * orbit) / (reach * star));
}

export function giantOf(planet: Pick<Planet, "solids" | "gas" | "orbit">, star: number): boolean {
  const mass = massOf(planet);
  return (
    mass > GIANT.mass &&
    Math.sqrt((2 * mass * planet.orbit) / (radiusOfPlanet(planet) * star)) > GIANT.escape
  );
}

export function besideOf<Body extends { orbit: number }>(
  bodies: Body[],
  index: number,
  isGiant: (body: Body) => boolean,
): number {
  const [below, above] = [bodies[index - 1], bodies[index + 2]];
  return Math.min(
    below === undefined || isGiant(below)
      ? Number.POSITIVE_INFINITY
      : 1 - below.orbit / bodies[index].orbit,
    above === undefined || isGiant(above)
      ? Number.POSITIVE_INFINITY
      : 1 - bodies[index + 1].orbit / above.orbit,
  );
}

const gapOf = ({ orbit }: Planet, low: Planet, high: Planet) =>
  orbit < low.orbit ? 1 - orbit / low.orbit : 1 - high.orbit / orbit;

const turnOf = (orbit: number, star: number) =>
  2 * Math.PI * Math.sqrt(Real.pow(orbit, 3) / (GRAVITY * star));

const isClose = (low: Neighbour, high: Neighbour, star: number, edge = 1) =>
  Math.abs(high.orbit - low.orbit) <
  edge *
    CROSSING.stable *
    Real.cbrt((massOf(low) + massOf(high)) / (3 * star)) *
    ((low.orbit + high.orbit) / 2);

export function crossingOf(
  low: Neighbour,
  high: Neighbour,
  star: number,
  beside = Number.POSITIVE_INFINITY,
): number {
  const apart = Math.abs(high.orbit - low.orbit);
  const mean = Math.sqrt(low.orbit * high.orbit);
  const masses = massOf(low) + massOf(high);
  if (isClose(low, high, star)) {
    return 0;
  }
  const hill = Real.cbrt(masses / (3 * star)) * Math.min(low.orbit, high.orbit);
  const share = Real.log10(masses / 2 / star);
  const stretch = Math.min(CROSSING.oval, ((low.stretch + high.stretch) * mean) / apart);
  const first = -2 + stretch - 0.27 * share;
  const slope = 18.7 + 1.1 * share - (16.8 + 1.2 * share) * stretch;
  const own = 1 - Math.min(low.orbit, high.orbit) / Math.max(low.orbit, high.orbit);
  const even = beside === Number.POSITIVE_INFINITY ? apart : (2 * apart * beside) / (own + beside);
  return (
    turnOf(mean, star) * Real.pow(10, first + slope * Real.log10(even / (CROSSING.scale * hill)))
  );
}

const wideOf = ({ stretch, tilt = 0 }: Neighbour) => stretch + LEANS * tilt;

const nearestOf = (low: Neighbour, high: Neighbour) =>
  Math.max(0, 1 - (low.orbit * (1 + wideOf(low))) / (high.orbit * Math.max(0, 1 - wideOf(high))));

const spacingOf = (low: Neighbour, high: Neighbour, star: number) =>
  (nearestOf(low, high) * high.orbit * Math.max(0, 1 - wideOf(high))) /
  (((low.orbit + high.orbit) / 2) * Real.cbrt((massOf(low) + massOf(high)) / (3 * star)));

export function fillingOf([low, middle, high]: Neighbour[], star: number): number {
  const [inner, outer] = [nearestOf(low, middle), nearestOf(middle, high)];
  if (inner === 0 || outer === 0) {
    return Number.POSITIVE_INFINITY;
  }
  const share = inner / (inner + outer);
  const [below, above] = [low.orbit / middle.orbit, middle.orbit / high.orbit];
  const masses = Math.sqrt(
    massOf(low) * massOf(high) +
      massOf(middle) * massOf(high) * Real.pow(share / below, 2) +
      massOf(low) * massOf(middle) * Real.pow(above * (1 - share), 2),
  );
  const spacing = (inner * outer) / (inner + outer);
  return (FILLING * (masses / star) * Real.pow(share * (1 - share), 1.5)) / Real.pow(spacing, 4);
}

export const steadyFrom = (draw: number): number =>
  Real.pow(10, LINKED.middle + Real.log(draw / (1 - draw)) / LINKED.slope);

export interface Row<Body> {
  bodies: Body[];
  held: boolean[];
  at: number;
}

export function rowOf<Body extends Neighbour>(
  bodies: Body[],
  index: number,
  star: number,
  isGiant: (body: Body) => boolean,
  isHeld: (at: number) => boolean,
): Row<Body> {
  const joins = (at: number) =>
    at >= 0 &&
    at < bodies.length - 1 &&
    !isGiant(bodies[at]) &&
    !isGiant(bodies[at + 1]) &&
    spacingOf(bodies[at], bodies[at + 1], star) <= ROW.apart;
  let [first, last] = [index, index + 1];
  const alone = !joins(index);
  while (!alone && first > index - ROW.gaps && joins(first - 1)) {
    first--;
  }
  while (!alone && last < index + 1 + ROW.gaps && joins(last)) {
    last++;
  }
  const held = bodies.slice(first, last).map((_, gap) => isHeld(first + gap));
  return { bodies: bodies.slice(first, last + 1), held, at: index - first };
}

export function waitingOf(
  row: Row<Neighbour>,
  star: number,
  crossing: number,
  draw: number,
): number {
  if (crossing === 0) {
    return 0;
  }
  const { bodies, at } = row;
  if (bodies.length >= ROW.members) {
    return lastingOf(row, star, draw);
  }
  const filled = bodies.length === 3 && fillingOf(bodies, star) >= 1;
  return filled || overlaps(bodies[at], bodies[at + 1], star) ? crossing : Number.POSITIVE_INFINITY;
}

function lastingOf({ bodies, held, at }: Row<Neighbour>, star: number, draw: number): number {
  const shares = held.map(
    (_, index) =>
      ((massOf(bodies[index]) + massOf(bodies[index + 1])) / 2 / star) * (SUN_MASS / LASTING.mass),
  );
  const spacings = shares.map(
    (share, index) => spacingOf(bodies[index], bodies[index + 1], star) * Real.pow(share, 1 / 12),
  );
  const meanOf = (values: number[]) => {
    const loose = values.filter((_, index) => !held[index]);
    return loose.reduce((sum, value) => sum + value, 0) / loose.length;
  };
  const mean = meanOf(spacings);
  const spread = Math.sqrt(meanOf(spacings.map((spacing) => Real.pow(spacing - mean, 2))));
  const whole = LASTING.spacing * (mean - LASTING.uneven * spread) - LASTING.first;
  const own = spacings[at];
  const others = held.filter((isHeld) => !isHeld).length;
  const part =
    others *
    meanOf(
      spacings.map((spacing) => Real.pow(10, (LASTING.spacing / LASTING.time) * (own - spacing))),
    );
  const left = Math.sqrt(-Real.log(1 - Real.pow(draw, part)));
  const turns = Real.pow(10, (whole - left) / LASTING.time);
  return (turnOf(bodies[0].orbit, star) * turns) / meanOf(shares);
}

export function reachedOf(giant: Neighbour, body: Neighbour, star: number): boolean {
  const share = massOf(giant) / star;
  const apart = Math.abs(body.orbit - giant.orbit);
  const inside = body.orbit <= giant.orbit;
  const [width, power] = inside ? REACHED.inner : REACHED.outer;
  if (apart <= width * Real.pow(share, power) * giant.orbit) {
    return true;
  }
  if (inside) {
    return shortOf(giant, body, star) <= REACHED.within;
  }
  return overlaps(giant, body, star);
}

function overlaps(low: Neighbour, high: Neighbour, star: number): boolean {
  const apart = high.orbit - low.orbit;
  const share = (massOf(low) + massOf(high)) / star;
  const lap = Real.cbrt(share) * Real.pow(high.orbit / apart, 4 / 3);
  return high.stretch + low.stretch >= (apart / high.orbit) * Real.exp(-REACHED.overlap * lap);
}

function shortOf(giant: Neighbour, body: Neighbour, star: number): number {
  const nearest = giant.orbit * (1 - giant.stretch);
  return (
    (nearest - body.orbit * (1 + body.stretch)) / (Real.cbrt(massOf(giant) / (3 * star)) * nearest)
  );
}

export function clearingOf(
  giant: Neighbour,
  body: Neighbour,
  star: number,
  random: Random,
): number {
  const turn = 2 * Math.PI * Math.sqrt(Real.pow(giant.orbit, 3) / (GRAVITY * star));
  const share = massOf(giant) / star;
  if (body.orbit <= giant.orbit) {
    const short = Math.max(0, shortOf(giant, body, star));
    const middle = LINGER.first + LINGER.mass * Real.log10(share) + LINGER.short * short;
    const drawn = Real.pow(10, middle + LINGER.spread * normalOf(random));
    return turn * drawn * Real.pow(giant.orbit / body.orbit, LINGER.orbit);
  }
  const reach = (body.orbit * (1 - body.stretch)) / giant.orbit - giant.stretch;
  const spread = (LEAVING.scale / (share * share)) * Real.exp(LEAVING.slope * Math.max(1, reach));
  const drawn = -Real.log((1 - random.next()) * (1 - random.next()));
  return (8 * turn * spread * Math.sqrt(giant.orbit / body.orbit)) / drawn;
}

export function keptOf(reach: number): number {
  const { reach: reaches, share } = KEPT;
  if (!(reach > reaches[0])) {
    return share[0];
  }
  for (let step = 1; step < reaches.length; step++) {
    if (reach <= reaches[step]) {
      const along =
        Real.log(reach / reaches[step - 1]) / Real.log(reaches[step] / reaches[step - 1]);
      return share[step - 1] + (share[step] - share[step - 1]) * along;
    }
  }
  return share[share.length - 1];
}

const keptIn = (calmed: number) => (calmed > 0 ? -Real.expm1(-calmed) / calmed : 1);

export const rayleighOf = (random: Random) => Math.sqrt(-Real.log(1 - random.next()));

export function normalOf(random: Random): number {
  const [one, two] = [1 - random.next(), random.next()];
  return Math.sqrt(-2 * Real.log(one)) * Real.cos(2 * Math.PI * two);
}

export function retainedOf(kept: number, lost: number, keptOrbit: number, lostOrbit: number) {
  const ratio = lost / kept;
  const root = Math.SQRT2 - 1;
  return (
    2 * root * ratio * Math.sqrt(lostOrbit / keptOrbit) -
    Real.pow(root, 2) * Real.pow(ratio, 2) * (lostOrbit / keptOrbit)
  );
}

function kickOf(kept: Planet, lost: Planet, random: Random): number {
  const peak = retainedOf(massOf(kept), massOf(lost), kept.orbit, lost.orbit);
  let kick = -1;
  while (!(kick >= 0 && kick < 1)) {
    kick = peak + (peak / 3) * normalOf(random);
  }
  return kick;
}

export function settle(
  planets: Planet[],
  energy: number,
  momentum: number,
  star: number,
  nears = false,
): boolean {
  if (planets.length === 0) {
    return energy === 0 && momentum === 0;
  }
  const target = (-2 * energy) / (GRAVITY * star);
  if (!(target > 0)) {
    return false;
  }
  const base = planets.map((planet) => ({
    orbit: planet.orbit,
    stretch: planet.stretch,
    tilt: planet.tilt,
  }));
  const masses = planets.map(massOf);
  const total = masses.reduce((sum, mass) => sum + mass, 0);
  const middle = Real.exp(
    base.reduce((sum, { orbit }, index) => sum + masses[index] * Real.log(orbit), 0) / total,
  );
  const most = Math.max(...base.map(({ stretch }) => stretch));
  const leanest = Math.max(...base.map(({ tilt }) => Math.min(tilt, Math.PI - tilt)));
  const fastest = Math.min(STRETCH_MOST / most, Math.PI / 2 / leanest, Number.MAX_VALUE / 2);
  const order = base
    .map(({ orbit }, index) => ({ orbit, index }))
    .sort((one, two) => one.orbit - two.orbit)
    .map(({ index }) => index);
  const ranks = new Float64Array(base.length);
  for (const [rank, index] of order.entries()) {
    ranks[index] = rank - (base.length - 1) / 2;
  }
  const shifted = (index: number, spread: number) => {
    const { orbit } = base[index];
    return spread >= 0
      ? orbit * Real.exp(spread * ranks[index])
      : orbit * Real.pow(orbit / middle, spread);
  };
  const place = (spread: number, scale: number, rise = 0) => {
    let held = 0;
    for (const index of base.keys()) {
      held += masses[index] / shifted(index, spread);
    }
    const factor = held / target;
    let sum = 0;
    for (const [index, planet] of planets.entries()) {
      const { stretch, tilt } = base[index];
      const scaled = Math.min(STRETCH_MOST, stretch * scale);
      planet.orbit = factor * shifted(index, spread);
      planet.stretch = scaled + (STRETCH_MOST - scaled) * rise;
      const isBack = tilt > Math.PI / 2;
      const lean = (isBack ? Math.PI - tilt : tilt) * scale + (planet.stretch - scaled) / 2;
      planet.tilt = isBack ? Math.PI - lean : lean;
      sum += momentumOf(planet, star);
    }
    return momentum < 0 ? momentum - sum : sum - momentum;
  };
  const solve = (low: number, high: number, run: (value: number) => number) => {
    const [first, last] = [run(low), run(high)];
    if (first * last > 0) {
      return false;
    }
    let [near, far] = first <= 0 ? [low, high] : [high, low];
    for (let halving = 0; halving < HALVINGS; halving++) {
      const mid = (near + far) / 2;
      if (run(mid) <= 0) {
        near = mid;
      } else {
        far = mid;
      }
    }
    run(near);
    return true;
  };
  const many = planets.length > 1;
  const miss = place(0, 1);
  if (Math.abs(miss) <= SETTLED * Math.abs(momentum)) {
    return true;
  }
  if (miss < 0) {
    return (
      (many && solve(0, SPREAD_MOST, (spread) => place(spread, 1))) ||
      solve(0, 1, (scale) => place(0, scale))
    );
  }
  return (
    (nears && many && solve(-1, 0, (spread) => place(spread, 1))) ||
    solve(1, fastest, (scale) => place(0, scale)) ||
    (many && solve(-1, 0, (spread) => place(spread, fastest))) ||
    solve(0, 1, (rise) => place(0, 1, rise))
  );
}

export function scaledTo(planets: Planet[], energy: number, star: number): boolean {
  if (planets.length > 0 && energy >= 0) {
    return false;
  }
  const factor = totalsOf(planets, star).energy / energy;
  for (const planet of planets) {
    planet.orbit *= factor;
  }
  return true;
}

export function mergedId(one: number, two: number): number {
  const merges = Math.floor(one / MERGED) + Math.floor(two / MERGED) + 1;
  return merges * MERGED + Math.min(one % MERGED, two % MERGED);
}

const mergedOf = (heir: Planet, one: Planet, two: Planet): Planet => ({
  ...heir,
  id: mergedId(one.id, two.id),
  solids: one.solids + two.solids,
  gas: one.gas + two.gas,
  gathered: one.gathered.map((share, band) => share + two.gathered[band]),
  seeds: one.seeds + two.seeds,
});

export function joinOf(
  one: Planet,
  two: Planet,
  star: number,
  random: Random,
  paid = false,
): { planet: Planet; joining: Joining } | undefined {
  const [inner, outer] = (one.orbit <= two.orbit ? [one, two] : [two, one]).map((planet) => ({
    ...planet,
  }));
  const [m1, m2] = [massOf(inner), massOf(outer)];
  const mass = m1 + m2;
  const held = totalsOf([inner, outer], star).energy;
  let low = Math.max(inner.orbit * (1 - inner.stretch), outer.orbit * (1 - outer.stretch));
  let high = Math.min(inner.orbit * (1 + inner.stretch), outer.orbit * (1 + outer.stretch));
  if (!(high >= low)) {
    const [near, far] = [inner, outer].map(
      ({ orbit, stretch }) => orbit * (1 - Real.pow(stretch, 2)),
    );
    const round = Real.pow((m1 * Math.sqrt(near) + m2 * Math.sqrt(far)) / mass, 2);
    const touch = Math.min(low, Math.max(high, round));
    inner.stretch = 1 - near / touch;
    outer.stretch = far / touch - 1;
    inner.orbit = near / (1 - Real.pow(inner.stretch, 2));
    outer.orbit = far / (1 - Real.pow(outer.stretch, 2));
    [low, high] = [touch, touch];
  }
  const where = low + (high - low) * random.next();
  const pull = GRAVITY * star;
  const motion = (planet: Planet, sign: number) => {
    const turning = Math.sqrt(pull * planet.orbit * (1 - Real.pow(planet.stretch, 2))) / where;
    const speed = pull * (2 / where - 1 / planet.orbit);
    return [turning, sign * Math.sqrt(Math.max(0, speed - turning * turning))];
  };
  const signs = [random.next() < 0.5 ? 1 : -1, random.next() < 0.5 ? 1 : -1];
  const [first, second] = [motion(inner, signs[0]), motion(outer, signs[1])];
  const along = (m1 * first[0] + m2 * second[0]) / mass;
  const across = (m1 * first[1] + m2 * second[1]) / mass;
  const relative = Real.pow(first[0] - second[0], 2) + Real.pow(first[1] - second[1], 2);
  const lent = totalsOf([inner, outer], star).energy - held;
  const pair = (m1 * m2) / mass;
  const reach = radiusOfPlanet(inner) + radiusOfPlanet(outer);
  const square = relative + (2 * GRAVITY * mass) / reach - (paid ? 0 : (2 * lent) / pair);
  if (!(square > 0)) {
    return undefined;
  }
  const heat = 0.5 * pair * relative - (paid ? 0 : lent);
  const orbit = 1 / (2 / where - (along * along + across * across) / pull);
  const stretch = Math.sqrt(Math.max(0, 1 - Real.pow(where * along, 2) / (pull * orbit)));
  const [held1, held2] = [m1 * first[0], m2 * second[0]];
  const tilt = Real.acos(
    Math.min(1, (held1 * Real.cos(inner.tilt) + held2 * Real.cos(outer.tilt)) / (held1 + held2)),
  );
  const planet = mergedOf({ ...inner, orbit, stretch, tilt }, inner, outer);
  const from: [number, number] = [inner.id, outer.id];
  return { planet, joining: { from, into: planet.id, speed: Math.sqrt(square), heat } };
}

export function blowOf(one: Neighbour, two: Neighbour, star: number): Blow {
  const [first, second] = [massOf(one), massOf(two)];
  const whole = first + second;
  const orbit = (first * one.orbit + second * two.orbit) / whole;
  const relative = ((Real.pow(one.stretch, 2) + Real.pow(two.stretch, 2)) * GRAVITY * star) / orbit;
  const reach = sizeOf(first, one.gas) + sizeOf(second, two.gas);
  return {
    mass: Math.min(first, second),
    whole,
    speed: Math.sqrt(relative + (2 * GRAVITY * whole) / reach),
    heat: 0.5 * ((first * second) / whole) * relative,
  };
}

function fallOf(planet: Planet, star: number, surface: number): Totals {
  const mass = massOf(planet);
  return {
    mass,
    energy: energyOf(planet, star),
    momentum:
      planet.orbit * (1 - planet.stretch) <= surface
        ? momentumOf(planet, star)
        : mass * Math.sqrt(GRAVITY * star * surface * (2 - surface / planet.orbit)),
  };
}

const NONE: Totals = { mass: 0, energy: 0, momentum: 0 };
const plus = (one: Totals, two: Totals): Totals => ({
  mass: one.mass + two.mass,
  energy: one.energy + two.energy,
  momentum: one.momentum + two.momentum,
});

export function unheldIn(encounters: Encounter[]): Encounter[] {
  return encounters.filter(({ before, after, out, star, heat }) => {
    const held = plus(plus(after, out), plus(star, { ...NONE, energy: heat }));
    return (["mass", "energy", "momentum"] as const).some(
      (kind) => !(Math.abs(before[kind] - held[kind]) <= HELD * Math.abs(before[kind])),
    );
  });
}

const seatedOf = (planets: Planet[]): Seated[] =>
  planets.map(({ id, solids, gas, orbit, stretch, tilt }) => ({
    id,
    solids,
    gas,
    orbit,
    stretch,
    tilt,
  }));

const placesOf = (planets: Planet[]): Seat[] =>
  planets.map(({ orbit, stretch, tilt }) => ({ orbit, stretch, tilt }));

function putBack(planets: Planet[], places: Seat[]): void {
  for (const [index, planet] of planets.entries()) {
    Object.assign(planet, places[index]);
  }
}

const isBound = ({ orbit, stretch, tilt }: Seat): boolean =>
  orbit > 0 && [orbit, stretch, tilt].every(Number.isFinite);

function unboundIn(planets: Planet[], time: number): string {
  const places = planets.map((planet) => {
    const [earths, orbit, stretch, tilt] = [
      massOf(planet) / EARTH_MASS,
      planet.orbit / ASTRONOMICAL_UNIT,
      planet.stretch,
      planet.tilt,
    ].map((value) => value.toPrecision(4));
    return `${planet.id} of ${earths} Earths at ${orbit} AU, stretch ${stretch}, tilt ${tilt}`;
  });
  return `at ${(time / YEAR).toFixed(0)} years an encounter leaves a body on no orbit: ${places.join("; ")}`;
}

export interface Grown {
  bodies: (Pick<Formed, "solids" | "gas" | "gathered" | "seeds" | "orbit"> &
    Partial<Pick<Formed, "growth" | "joinings" | "outer">> & {
      stretch?: number;
      tilt?: number;
      apse?: number;
    })[];
  end: number;
}

export function encountersOf(forming: Grown, setup: EncounterSetup): Encounters {
  const { star, age } = setup;
  let planets: Planet[] = forming.bodies
    .map((body, id) => ({
      id,
      solids: body.solids,
      gas: body.gas,
      gathered: [...body.gathered],
      seeds: body.seeds,
      orbit: body.orbit,
      stretch: body.stretch ?? 0,
      tilt: body.tilt ?? 0,
    }))
    .sort((one, two) => one.orbit - two.orbit);
  const apses = new Map<number, number>(
    forming.bodies.flatMap(({ apse }, id) => (apse === undefined ? [] : [[id, apse]])),
  );
  const links = new Map<number, Step>(
    forming.bodies.flatMap(({ outer }, id) => (outer ? [[id, outer]] : [])),
  );
  const since = new Map<number, number>(planets.map(({ id }) => [id, forming.end]));
  const changes = new Map<number, number>();
  const moves = new Map<number, number>();
  const ejected: Planet[] = [];
  const fallen: Planet[] = [];
  const drawn: Drawn[] = [];
  const encounters: Encounter[] = [];
  const uncrossed = new Set<string>();
  const settled = new Set<string>();
  let unstirred = 0;
  let time = forming.end;
  let standing = seatedOf(planets);
  const { track, feeding } = setup;
  const clocks = new Map<string, Clock>();
  const sinkers = new Map<Planet, { sinker: Sinker; orbit: number; stretch: number }>();
  const sinkerFor = (planet: Planet, tide: Track) => {
    const known = sinkers.get(planet);
    if (known !== undefined && known.orbit === planet.orbit && known.stretch === planet.stretch) {
      return known;
    }
    const made = {
      sinker: sinkerOf(
        tide,
        pulledOf(planet),
        planet.orbit,
        planet.stretch,
        time,
        roundedBy(planet, star, time),
      ),
      orbit: planet.orbit,
      stretch: planet.stretch,
    };
    sinkers.set(planet, made);
    return made;
  };
  const drawnBy = (until: number): boolean => {
    if (track === undefined) {
      return false;
    }
    let first: Drawn | undefined;
    let calmed = false;
    for (const planet of planets) {
      const sunk = planet.orbit * (1 - planet.stretch) <= setup.surfaceAt(time);
      const fell = sunk ? time : sinkerFor(planet, track).sinker.at(until).fell;
      if (fell !== null && (first === undefined || fell < first.time)) {
        first = { time: fell, planet };
      }
    }
    const at = first?.time ?? until;
    planets = planets.filter((planet) => planet !== first?.planet);
    for (const planet of planets) {
      const held = sinkerFor(planet, track);
      const { orbit, stretch } = held.sinker.at(at);
      calmed ||= stretch < CALMED * planet.stretch;
      [planet.orbit, planet.stretch, held.orbit, held.stretch] = [orbit, stretch, orbit, stretch];
    }
    planets.sort((one, two) => one.orbit - two.orbit);
    standing = seatedOf(planets);
    time = Math.max(time, at);
    if (first === undefined) {
      return calmed;
    }
    drawn.push(first);
    return true;
  };
  const closingBy = (until: number, giants: Set<Planet>): number => {
    if (track === undefined) {
      return until;
    }
    let first = until;
    for (const [index, high] of planets.slice(1).entries()) {
      const low = planets[index];
      const closeAt = (at: number, edge = 1) => {
        const [one, two] = [low, high].map((planet) => ({
          ...planet,
          orbit: sinkerFor(planet, track).sinker.at(at).orbit,
        }));
        return two.orbit <= one.orbit || isClose(one, two, star, edge);
      };
      if (giants.has(low) || giants.has(high) || closeAt(time, AT_EDGE) || !closeAt(first)) {
        continue;
      }
      let since = time;
      for (let halving = 0; halving < HALVINGS; halving++) {
        const middle = (since + first) / 2;
        [since, first] = closeAt(middle) ? [since, middle] : [middle, first];
      }
    }
    return first;
  };
  const drawsOf = (purpose: number, low: Planet, high: Planet): Random =>
    createRandom(
      mixedOf(
        setup.luck,
        purpose,
        low.id,
        high.id,
        changes.get(low.id) ?? 0,
        changes.get(high.id) ?? 0,
      ),
    );
  const caughtIn = (low: Planet, high: Planet | undefined): Step | undefined =>
    high?.id === low.id + 1 && !moves.has(low.id) && !moves.has(high.id)
      ? links.get(low.id)
      : undefined;
  const steadyAmong = (giants: Set<Planet>): Set<Planet> => {
    const steady = new Set<Planet>();
    let chain: Planet[] = [];
    let steps: Step[] = [];
    for (const [index, planet] of planets.entries()) {
      const next = planets[index + 1];
      const step = giants.has(planet) || giants.has(next) ? undefined : caughtIn(planet, next);
      chain.push(planet);
      if (step !== undefined) {
        steps.push(step);
        continue;
      }
      const members = chain.map((one) => ({ mass: massOf(one), orbit: one.orbit }));
      const lot = mixedOf(setup.luck, DRAWS.chain, ...chain.map(({ id }) => id));
      const least = steadyFrom(createRandom(lot).next());
      if (steps.length > 0 && steadinessOf(members, steps, star) >= least) {
        for (const member of chain.slice(0, -1)) {
          steady.add(member);
        }
      }
      [chain, steps] = [[], []];
    }
    return steady;
  };
  const spreadOf = (low: Planet, high: Planet) =>
    Real.pow(10, CROSSING.spread * normalOf(drawsOf(DRAWS.spread, low, high)));
  const excitedOf = (planet: Planet, by: Planet, draw: number) =>
    (massOf(by) * draw * escapeOf(planet, by, planet.orbit, star)) / (massOf(planet) + massOf(by));
  const thrownOf = (planet: Planet): Totals => ({
    mass: massOf(planet),
    energy: 0,
    momentum: massOf(planet) * Math.sqrt(2 * GRAVITY * star * planet.orbit),
  });
  const meetings = meetingsOf<Planet>(star, radiusOfPlanet, (one, two, tries) => {
    const [first, last] = one.id < two.id ? [one.id, two.id] : [two.id, one.id];
    const random = createRandom(mixedOf(setup.luck, DRAWS.strike, first, last, tries));
    return -Real.log(1 - random.next());
  });
  const close = (
    giants: boolean,
    touched: Planet[],
    scattered: Planet[],
    before: Totals,
    kept: Planet[],
    lost: {
      out: Planet[];
      down: Planet[];
      slack: Planet | undefined;
      joined: Joining[];
      taken?: { out: Taken[]; down: Taken[] };
    },
    fresh: Planet[] = kept,
    passed = false,
  ): boolean => {
    const surface = setup.surfaceAt(time);
    let out = (lost.taken?.out ?? lost.out.map(thrownOf)).reduce(plus, NONE);
    let onto = (
      lost.taken?.down ?? lost.down.map((planet) => fallOf(planet, star, surface))
    ).reduce(plus, NONE);
    const heat = lost.joined.reduce((sum, joining) => sum + joining.heat, 0);
    const energy = before.energy - out.energy - onto.energy - heat;
    const momentum = before.momentum - out.momentum - onto.momentum;
    const thrown = [...lost.out];
    if (lost.slack !== undefined) {
      if (!scaledTo(kept, energy, star)) {
        return false;
      }
      const freed = momentum - totalsOf(kept, star).momentum;
      out = plus(out, { mass: massOf(lost.slack), energy: 0, momentum: freed });
      thrown.push(lost.slack);
    } else if (kept.length === 0) {
      onto = plus(onto, { mass: 0, energy: 0, momentum });
    } else {
      const drawn = placesOf(kept);
      if (!settle(kept, energy, momentum, star, passed)) {
        putBack(kept, drawn);
        if ((lost.down.length === 0 && thrown.length === 0) || !scaledTo(kept, energy, star)) {
          return false;
        }
        const spun = momentum - totalsOf(kept, star).momentum;
        onto = plus(onto, { mass: 0, energy: 0, momentum: spun });
      }
    }
    if (kept.length === 0) {
      onto = plus(onto, { mass: 0, energy, momentum: 0 });
    }
    if (!kept.every(isBound)) {
      throw new Error(unboundIn(kept, time));
    }
    meetings.jumped(kept);
    for (const planet of fresh) {
      moves.set(planet.id, (moves.get(planet.id) ?? 0) + 1);
      if (!passed) {
        since.set(planet.id, time);
        changes.set(planet.id, (changes.get(planet.id) ?? 0) + 1);
      }
    }
    const gone = new Set(touched.map(({ id }) => id));
    const stood = standing.filter(({ id }) => gone.has(id));
    if (feeding !== undefined) {
      for (const seat of stood) {
        feeding.tell(seat, time);
      }
      for (const joining of lost.joined) {
        const [one, two] = joining.from.map((id) => stood.find((seat) => seat.id === id));
        const isFirst = one === undefined || two === undefined || massOf(one) >= massOf(two);
        feeding.joined(joining, isFirst ? 0 : 1);
      }
      for (const planet of fresh) {
        feeding.moved(planet, time);
      }
    }
    encounters.push({
      time,
      giants,
      bodies: touched.map(({ id }) => id),
      scattered: scattered.map(({ id }) => id),
      ejected: thrown.map(({ id }) => id),
      fallen: lost.down.map(({ id }) => id),
      joined: lost.joined,
      stood,
      moved: seatedOf(kept),
      before,
      after: totalsOf(kept, star),
      out,
      star: onto,
      heat,
    });
    ejected.push(...thrown);
    fallen.push(...lost.down);
    planets = [...planets.filter(({ id }) => !gone.has(id)), ...kept].sort(
      (one, two) => one.orbit - two.orbit,
    );
    standing = seatedOf(planets);
    return true;
  };
  const arrangedOf = (low: Planet, high: Planet) =>
    `${low.id}:${high.id}:${changes.get(low.id) ?? 0}:${changes.get(high.id) ?? 0}`;
  const apseOf = ({ id }: Planet) =>
    apses.get(id) ?? 2 * Math.PI * createRandom(mixedOf(setup.luck, DRAWS.apse, id)).next();
  let swaying: { by: string; secular: Secular } | undefined;
  let nearing: { secular: Secular; found: Nearing } | undefined;
  const secularBy = (giants: Planet[]): Secular => {
    const by = JSON.stringify(
      giants.map((giant) => [giant.id, giant.orbit, giant.stretch, apseOf(giant)]),
    );
    if (swaying?.by !== by) {
      swaying = { by, secular: secularOf(giants, star, giants.map(apseOf)) };
    }
    return swaying.secular;
  };
  const forcings = new Map<Planet, { orbit: number; secular: Secular; forcing: Forcing }>();
  const forcingFor = (planet: Planet, secular: Secular): Forcing => {
    const known = forcings.get(planet);
    if (known?.orbit === planet.orbit && known.secular === secular) {
      return known.forcing;
    }
    const forcing = forcingOf(secular, planet.orbit, star);
    forcings.set(planet, { orbit: planet.orbit, secular, forcing });
    return forcing;
  };
  let turns = new Map<Planet, { laid: Neighbour; turned: number }>();
  const turnedAmong = (small: Planet[]) => {
    const now = new Map(small.map((planet) => [planet, { ...planet }]));
    const stands = (planet: Planet) => {
      const laid = turns.get(planet)?.laid;
      return laid?.orbit === planet.orbit && laid.stretch === planet.stretch;
    };
    const come = small.filter((planet) => !stands(planet));
    const left = [...turns].flatMap(([planet, { laid }]) =>
      now.has(planet) && stands(planet) ? [] : [laid],
    );
    turns = new Map(
      [...now].map(([planet, laid]) => {
        const known = turns.get(planet);
        const turned =
          known !== undefined && stands(planet)
            ? known.turned + turnedOf(planet, come, star) - turnedOf(planet, left, star)
            : turnedOf(planet, small, star);
        return [planet, { laid, turned }];
      }),
    );
    return turns;
  };
  const swayedBy = (giants: Planet[]): Map<Planet, number> => {
    if (giants.every(({ stretch }) => stretch === 0)) {
      return new Map();
    }
    const secular = secularBy(giants);
    const small = planets.filter((planet) => !giants.includes(planet));
    return new Map(
      [...turnedAmong(small)].map(([planet, { turned }]) => [
        planet,
        metBy(forcingFor(planet, secular), secular, turned),
      ]),
    );
  };
  const waitAlone = (low: Planet, high: Planet): number => {
    if (settled.has(arrangedOf(low, high)) || caughtIn(low, high) !== undefined) {
      return Number.POSITIVE_INFINITY;
    }
    if (isClose(low, high, star)) {
      return 0;
    }
    const [one, two] = [low, high].map((giant) => ({ ...giant, mass: massOf(giant) }));
    if (staysClear(one, two, star)) {
      return Number.POSITIVE_INFINITY;
    }
    const secular = secularBy([low, high]);
    if (nearing?.secular !== secular) {
      nearing = { secular, found: nearingOf(secular, star) };
    }
    const random = drawsOf(DRAWS.spread, low, high);
    return meetsAfter(nearing.found, random.next(), normalOf(random));
  };
  const sweep = (giants: Planet[], swayed: Map<Planet, number>) => {
    const surface = setup.surfaceAt(time);
    const down = [...swayed]
      .filter(
        ([planet, forced]) =>
          planet.stretch + 2 * forced >= 1 - surface / planet.orbit &&
          giants.every((giant) => !reachedOf(giant, planet, star)),
      )
      .map(([planet]) => planet);
    if (down.length > 0) {
      close(true, down, [], totalsOf(down, star), [], {
        out: [],
        down,
        slack: undefined,
        joined: [],
      });
    }
  };
  let stepsLeft = setup.steps ?? STEPS;
  const giantsCross = (giants: Planet[], low: Planet, high: Planet) => {
    const random = drawsOf(DRAWS.giants, low, high);
    const [near, far] = [
      low.orbit * (1 - excitedOf(low, high, 1)),
      high.orbit * (1 + excitedOf(high, low, 1)),
    ];
    const group = giants.filter(
      (giant) =>
        giant === low ||
        giant === high ||
        (giant.orbit * (1 + giant.stretch) >= near && giant.orbit * (1 - giant.stretch) <= far),
    );
    const places = placesOf(group);
    const touch = (high.orbit - low.orbit) / (high.orbit + low.orbit);
    let held = totalsOf(group, star);
    if (low.orbit * (1 + low.stretch) < high.orbit * (1 - high.stretch)) {
      const [inner, outer] = [low, high].map((giant) => massOf(giant) * Math.sqrt(giant.orbit));
      for (const [giant, other] of [
        [low, outer],
        [high, inner],
      ] as const) {
        giant.stretch = Math.max(giant.stretch, touch);
        giant.tilt = Math.max(giant.tilt, (touch * other) / (inner + outer));
      }
    }
    const passes = settle(group, held.energy, held.momentum, star);
    const passers = group.map((giant) => ({
      ...giant,
      mass: massOf(giant),
      radius: radiusOfPlanet(giant),
    }));
    putBack(group, places);
    if (!passes) {
      uncrossed.add(arrangedOf(low, high));
      return;
    }
    const known = new Map(group.map((giant) => [giant.id, giant]));
    const knownBy = ({ id }: { id: number }): Planet => {
      const giant = known.get(id);
      if (giant === undefined) {
        throw new Error(`no giant ${id} is in the crossing`);
      }
      return giant;
    };
    const { passings, steps, apart } = scatter(passers, {
      star,
      surface: setup.surfaceAt(time),
      steps: stepsLeft,
      random,
      join: (one, two) => {
        const [first, second] = [knownBy({ id: one }), knownBy({ id: two })];
        const giant = mergedOf(first, first, second);
        known.set(giant.id, giant);
        return { id: giant.id, mass: massOf(giant), radius: radiusOfPlanet(giant) };
      },
    });
    stepsLeft -= steps;
    let stood = group;
    for (const { kept, out, down, met } of passings) {
      const moved = kept.map(({ id, orbit, stretch, tilt }) => ({
        ...knownBy({ id }),
        orbit,
        stretch,
        tilt,
      }));
      const lost = {
        out: out.map(knownBy),
        down: down.map(knownBy),
        slack: undefined,
        joined: met,
        taken: { out, down },
      };
      if (!close(true, stood, stood, held, moved, lost)) {
        uncrossed.add(arrangedOf(low, high));
        return;
      }
      for (const { id } of moved) {
        apses.set(id, 2 * Math.PI * random.next());
      }
      stood = moved;
      held = totalsOf(moved, star);
    }
    if (apart) {
      for (const [index, giant] of stood.entries()) {
        for (const other of stood.slice(index + 1)) {
          settled.add(arrangedOf(giant, other)).add(arrangedOf(other, giant));
        }
      }
    } else {
      const boundBy = (giant: Planet) => massOf(giant) / giant.orbit;
      const loosest = stood.reduce((least, giant) =>
        boundBy(giant) < boundBy(least) ? giant : least,
      );
      const kept = stood.filter((giant) => giant !== loosest).map((giant) => ({ ...giant }));
      close(true, stood, stood, held, kept, { out: [], down: [], slack: loosest, joined: [] });
    }
  };
  const paidBy = (
    rest: Planet[],
    made: ReturnType<typeof joinOf>,
    { energy, momentum }: Pick<Totals, "energy" | "momentum">,
  ) => {
    if (made === undefined || rest.length === 0) {
      return undefined;
    }
    const bounds = rest.map((one) => [one.orbit, one.orbit * excitedOf(one, made.planet, 1)]);
    const stood = placesOf(rest);
    const held =
      settle([...rest, made.planet], energy - made.joining.heat, momentum, star) &&
      rest.every(({ orbit }, at) => Math.abs(orbit - bounds[at][0]) <= bounds[at][1]);
    if (!held) {
      putBack(rest, stood);
    }
    return held ? made : undefined;
  };
  const payersOf = (low: Planet, high: Planet, giants: Set<Planet>) => {
    const joins = (one: Planet, two: Planet) =>
      !giants.has(one) && !giants.has(two) && spacingOf(one, two, star) <= ROW.apart;
    const [first, last] = [low, high].map((planet) => planets.indexOf(planet));
    let [from, to] = [first, last];
    while (from > 0 && joins(planets[from - 1], planets[from])) {
      from--;
    }
    while (to < planets.length - 1 && joins(planets[to], planets[to + 1])) {
      to++;
    }
    return planets
      .slice(from, to + 1)
      .filter((planet) => planet !== low && planet !== high)
      .toSorted((one, two) => gapOf(one, low, high) - gapOf(two, low, high));
  };
  const strike = (pair: [Planet, Planet], giants: Set<Planet>) => {
    const [low, high] = pair.toSorted((one, two) => planets.indexOf(one) - planets.indexOf(two));
    const tried = [low, high].map(({ id }) => moves.get(id) ?? 0);
    const random = createRandom(mixedOf(setup.luck, DRAWS.small, low.id, high.id, ...tried));
    const crossing = [low, high];
    const rest: Planet[] = [];
    let before = totalsOf(crossing, star);
    let made = joinOf(low, high, star, random);
    if (made === undefined) {
      const owed = joinOf(low, high, star, random, true);
      for (const payer of owed === undefined ? [] : payersOf(low, high, giants)) {
        crossing.push(payer);
        rest.push(payer);
        before = totalsOf(crossing, star);
        made = paidBy(rest, owed, before);
        if (made !== undefined) {
          break;
        }
      }
    }
    const lost = { out: [], down: [], slack: undefined };
    if (
      made === undefined ||
      !close(false, crossing, [], before, [...rest, made.planet], {
        ...lost,
        joined: [made.joining],
      })
    ) {
      uncrossed.add([low.id, high.id, ...tried].join(":"));
      meetings.hold(low, high, time);
    }
  };
  const swayedTo = (planet: Planet, gathered: Gathered): Seat => {
    const random = createRandom(
      mixedOf(setup.luck, DRAWS.pass, planet.id, moves.get(planet.id) ?? 0),
    );
    const walkedOf = (own: number, gain: number, calmed: number) => {
      const spread = Math.sqrt((gain * keptIn(calmed)) / 2);
      const along = own * Real.exp(-calmed / 2) + spread * normalOf(random);
      const across = spread * normalOf(random);
      return Math.sqrt(along * along + across * across);
    };
    return {
      stretch: walkedOf(planet.stretch, gathered.stretch, gathered.calmed),
      tilt: walkedOf(planet.tilt, gathered.tilt, gathered.levelled),
      orbit: planet.orbit * Real.exp(Math.sqrt(WANDER * gathered.stretch) * normalOf(random)),
    };
  };
  const pass = (first: Planet) => {
    const drawn = meetings
      .lumpOf(first, time)
      .map(({ body, gathered }) => ({ body, to: swayedTo(body, gathered) }));
    const wildest = drawn.reduce((most, one) => (one.to.stretch > most.to.stretch ? one : most));
    const slack = wildest.to.stretch >= 1 ? wildest.body : undefined;
    const touched = drawn.map(({ body }) => body).toSorted((one, two) => one.orbit - two.orbit);
    const before = totalsOf(touched, star);
    const places = placesOf(touched);
    const out = drawn.flatMap(({ body, to }) =>
      body !== slack && to.stretch >= 1 ? [{ ...body }] : [],
    );
    const gone = new Set(out.map(({ id }) => id));
    for (const { body, to } of drawn) {
      if (body !== slack && !gone.has(body.id)) {
        Object.assign(body, { ...to, stretch: Math.min(STRETCH_MOST, to.stretch) });
      }
    }
    const surface = setup.surfaceAt(time);
    const bound = touched.filter((planet) => planet !== slack && !gone.has(planet.id));
    const down = bound.filter(({ orbit, stretch }) => orbit * (1 - stretch) <= surface);
    const kept = bound.filter((planet) => !down.includes(planet));
    meetings.settled(touched, time);
    const lost = { out, down, slack, joined: [] };
    if (!close(false, touched, [], before, kept, lost, kept, true)) {
      putBack(touched, places);
      uncrossed.add([time, ...touched.map(({ id }) => id)].join(":"));
    }
  };
  const spent = new Map<string, { wait: number; from: number; share: number }>();
  const stirredAt = (giant: Planet, planet: Planet): number => {
    const change = changes.get(planet.id) ?? 0;
    const key = `${giant.id}:${planet.id}:${change}`;
    const random = createRandom(mixedOf(setup.luck, DRAWS.wait, giant.id, planet.id, 0, change));
    const wait = reachedOf(giant, planet, star)
      ? clearingOf(giant, planet, star, random)
      : Number.POSITIVE_INFINITY;
    let clock = spent.get(key) ?? { wait, from: time, share: 0 };
    if (clock.wait !== wait) {
      clock = { wait, from: time, share: clock.share + (time - clock.from) / clock.wait };
    }
    spent.set(key, clock);
    if (wait === Number.POSITIVE_INFINITY) {
      return wait;
    }
    return clock.from + Math.max(0, 1 - clock.share) * wait;
  };
  const unmoved = new Set<string>();
  const stir = (giant: Planet, planet: Planet) => {
    const touched = [giant, planet];
    const before = totalsOf(touched, star);
    const random = drawsOf(DRAWS.stir, giant, planet);
    const stretch = excitedOf(planet, giant, rayleighOf(random));
    if (stretch > 1) {
      const [kick, turn] = [kickOf(giant, planet, random), 2 * Math.PI * random.next()];
      const apse = apseOf(giant);
      const along = giant.stretch * Real.cos(apse) + kick * Real.cos(turn);
      const across = giant.stretch * Real.sin(apse) + kick * Real.sin(turn);
      giant.stretch = Math.min(STRETCH_MOST, Math.sqrt(along * along + across * across));
      apses.set(giant.id, Real.atan2(across, along));
      giant.tilt = giant.stretch / 2;
      const lost = { out: [], down: [], slack: planet, joined: [] };
      close(true, touched, [giant], before, [giant], lost, []);
      return;
    }
    const places = placesOf(touched);
    planet.stretch = stretch;
    planet.tilt = stretch / 2;
    planet.orbit /= 1 - stretch;
    const lost = { out: [], down: [], slack: undefined, joined: [] };
    if (!close(true, touched, [giant], before, [giant, planet], lost, [planet])) {
      putBack(touched, places);
      unmoved.add(arrangedOf(giant, planet));
      unstirred++;
    }
  };
  let walked = time;
  const hourOf = (at: number, low: Planet, high: Planet): number => {
    if (Number.isNaN(at)) {
      throw new Error(
        `at ${(time / YEAR).toFixed(0)} years bodies ${low.id} and ${high.id} meet at no hour`,
      );
    }
    return Math.max(time, at);
  };
  const sweepUp = (until: number) => {
    if (feeding === undefined) {
      return;
    }
    walked = until;
    const sprung = feeding.feed(planets, until);
    for (const { id } of sprung) {
      since.set(id, until);
    }
    planets = [...planets, ...sprung].sort((one, two) => one.orbit - two.orbit);
    standing = seatedOf(planets);
    time = Math.max(time, until);
  };
  let [still, left, latest] = [0, planets.length, time];
  for (;;) {
    const giants = planets.filter((planet) => giantOf(planet, star));
    const giant = new Set(giants);
    const swayed = swayedBy(giants);
    sweep(giants, swayed);
    const led = (planet: Planet): Planet => {
      const forced = swayed.get(planet) ?? 0;
      return forced === 0
        ? planet
        : { ...planet, stretch: Math.min(STRETCH_MOST, planet.stretch + forced) };
    };
    const followed = planets.map(led);
    const heavy = new Set(giants.map(({ id }) => id));
    const steady = steadyAmong(giant);
    let first: Due | undefined;
    const small = planets.filter((planet) => !giant.has(planet));
    meetings.seat(small, time);
    const consider = (
      low: Planet,
      high: Planet,
      alone: boolean,
      among: boolean,
      beside = Number.POSITIVE_INFINITY,
      row?: Row<Planet>,
    ) => {
      const pair = arrangedOf(low, high);
      const lone = alone && among;
      const crossing = lone ? waitAlone(low, high) : crossingOf(led(low), led(high), star, beside);
      if ((alone && !among && crossing > 0) || uncrossed.has(pair)) {
        return;
      }
      const long = row !== undefined && crossing > 0 && row.bodies.length >= ROW.members;
      const bodies = long ? row.bodies : [low, high];
      const marks = [row?.at ?? 0, ...bodies.flatMap(({ id }) => [id, changes.get(id) ?? 0])];
      const moved = bodies.reduce((sum, { id }) => sum + (moves.get(id) ?? 0), 0);
      const begun = Math.max(...bodies.map(({ id }) => since.get(id) ?? 0));
      const known = clocks.get(pair);
      const fresh = known === undefined || known.begun < begun;
      const clock = fresh ? { marks, begun, from: begun, spent: 0, wait: 0, moved: 0 } : known;
      const drawn = lone ? crossing : crossing * spreadOf(low, high);
      const draw = createRandom(mixedOf(setup.luck, DRAWS.row, ...clock.marks)).next();
      const wait = row === undefined ? drawn : waitingOf(row, star, drawn, draw);
      if (!fresh && clock.wait !== wait) {
        const pace = clock.moved === moved ? driftedOf(1 / clock.wait, 1 / wait) : 1 / clock.wait;
        clock.spent += clock.wait > 0 && wait > 0 ? Math.max(0, time - clock.from) * pace : 1;
        clock.from = Math.max(clock.from, time);
      }
      [clock.wait, clock.moved] = [wait, moved];
      clocks.set(pair, clock);
      if (wait === Number.POSITIVE_INFINITY) {
        return;
      }
      const at = hourOf(clock.from + Math.max(0, 1 - clock.spent) * wait, low, high);
      if (first === undefined || at < first.at) {
        first = { at, low, high, meets: among ? "giants" : "row" };
      }
    };
    for (let index = 0; index < giants.length - 1; index++) {
      consider(giants[index], giants[index + 1], giants.length < 3, true);
    }
    for (let index = 0; index < planets.length - 1; index++) {
      const [low, high] = [planets[index], planets[index + 1]];
      if (giant.has(low) || giant.has(high)) {
        continue;
      }
      if (meetings.meets(low, high) || (steady.has(low) && crossingOf(low, high, star) > 0)) {
        continue;
      }
      const beside = besideOf(planets, index, (planet) => giant.has(planet));
      const row = rowOf(
        followed,
        index,
        star,
        ({ id }) => heavy.has(id),
        (at) => steady.has(planets[at]),
      );
      consider(low, high, beside === Number.POSITIVE_INFINITY, false, beside, row);
    }
    for (const giant of giants) {
      for (const planet of planets) {
        if (giants.includes(planet) || unmoved.has(arrangedOf(giant, planet))) {
          continue;
        }
        const at = hourOf(stirredAt(giant, planet), giant, planet);
        if (first === undefined || at < first.at) {
          first = { at, low: giant, high: planet, meets: "stir" };
        }
      }
    }
    const met = meetings.next(time);
    if (met !== undefined && met.at < (first?.at ?? Number.POSITIVE_INFINITY)) {
      first = met.hit
        ? { at: met.at, low: met.one, high: met.two, meets: "strike" }
        : { at: met.at, low: met.body, high: met.body, meets: "pass" };
    }
    const chosen: Due | undefined = first;
    const due = chosen !== undefined && chosen.at <= age;
    const target = due ? chosen.at : age;
    const reach = closingBy(
      feeding === undefined ? target : Math.min(target, feeding.next(time)),
      giant,
    );
    if (drawnBy(reach)) {
      sweepUp(time);
      continue;
    }
    const isPass = due && chosen.meets === "pass" && reach === target;
    if (!isPass || reach - walked > BRIEF * reach) {
      sweepUp(reach);
    }
    if (reach < target) {
      continue;
    }
    if (chosen === undefined || !due) {
      break;
    }
    still = chosen.at > latest || planets.length < left ? 0 : still + 1;
    [left, latest] = [planets.length, chosen.at];
    if (still > planets.length * planets.length) {
      throw new RangeError(
        `${still} crossings among ${planets.length} bodies come at ${time} s and none moves on or takes a body away`,
      );
    }
    time = chosen.at;
    if (chosen.meets === "stir") {
      stir(chosen.low, chosen.high);
    } else if (chosen.meets === "giants") {
      giantsCross(giants, chosen.low, chosen.high);
    } else if (chosen.meets === "row") {
      meetings.open(chosen.low, chosen.high);
    } else if (chosen.meets === "strike") {
      strike([chosen.low, chosen.high], giant);
    } else {
      pass(chosen.low);
    }
  }
  while (drawnBy(age)) {}
  return {
    bodies: planets,
    ejected,
    fallen,
    drawn,
    encounters,
    uncrossed: uncrossed.size,
    unstirred,
    ...(feeding === undefined ? {} : { fed: feeding.told() }),
  };
}
