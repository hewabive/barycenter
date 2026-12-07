import {
  type Centre,
  criticalOf,
  deficitOf,
  hillStable,
  mixedOf,
  type Orbiting,
  type Paced,
  poissonOf,
  SILICATE_LAW,
  silicateOf,
  spaced,
  stretchedOf,
  suppressionOf,
  TRIES,
} from "./architecture.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, EARTH_RADIUS, SUN_GLOW, yearOf } from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";

export const TEMPERATE_SALT = 0xe9b5dba5;
export const TEMPERATE_HEATS = [3900, 6300];
export const TEMPERATE_RADII = [0.5, 2.5];
export const TEMPERATE_LIGHTS = [0.2, 2.2];
export const BRYSON_FIT = { planets: 1.59, radius: -1.18, light: -1.19, heat: -1.38 };
export const ZONE_WIDTH = { bend: 5117, cool: [-11.84, 3.16], hot: [-16.77, 4.49] };

const COUNT = 1;
const SET = 2;
const BODY = 3;
const ROCKY_POWER = 3.7;
const NEWTON_STEPS = 8;

export interface Temperate extends Orbiting {
  radius: number;
  light: number;
  seed: number;
}

export interface Refusals {
  spacing: number;
  own: number;
  beside: number;
}

export interface TemperateDraw extends Settled<Temperate> {
  rate: number;
}

export function heldBy(heat: number): boolean {
  return heat >= TEMPERATE_HEATS[0] && heat <= TEMPERATE_HEATS[1];
}

export function lightWithin(light: number): boolean {
  return light >= TEMPERATE_LIGHTS[0] && light <= TEMPERATE_LIGHTS[1];
}

export function lightAt(glow: number, orbit: number): number {
  return glow / SUN_GLOW / Real.pow(orbit / ASTRONOMICAL_UNIT, 2);
}

export function widthOf(heat: number): number {
  const [level, power] = heat <= ZONE_WIDTH.bend ? ZONE_WIDTH.cool : ZONE_WIDTH.hot;
  return Real.pow(10, level) * Real.pow(heat, power);
}

const shapeOf = (heat: number) => Real.pow(heat, BRYSON_FIT.heat) * widthOf(heat);

const meanShape = (() => {
  const [least, most] = TEMPERATE_HEATS;
  const { bend, cool, hot } = ZONE_WIDTH;
  const part = ([level, power]: number[], from: number, to: number) => {
    const raised = power + BRYSON_FIT.heat + 1;
    return (Real.pow(10, level) * (Real.pow(to, raised) - Real.pow(from, raised))) / raised;
  };
  return (part(cool, least, bend) + part(hot, bend, most)) / (most - least);
})();

export function temperateRateOf(star: Pick<Centre, "heat" | "companion">): number {
  return heldBy(star.heat)
    ? (BRYSON_FIT.planets * shapeOf(star.heat) * suppressionOf(star.companion)) / meanShape
    : 0;
}

export function poweredOf([least, most]: number[], power: number, chance: number): number {
  const raised = power + 1;
  const [low, high] = [Real.pow(least, raised), Real.pow(most, raised)];
  return Real.pow(low + chance * (high - low), 1 / raised);
}

export function rockyMassOf(radius: number): number {
  const [, middle, , bend, power] = SILICATE_LAW;
  const sought = Real.log10(radius);
  let earths = Real.pow(radius / EARTH_RADIUS, ROCKY_POWER);
  for (let step = 0; step < NEWTON_STEPS; step++) {
    const mass = earths * EARTH_MASS;
    const slope = 1 / (3 * Math.LN10) - bend * power * Real.pow(earths / middle, power);
    earths *= Real.exp((sought - Real.log10(silicateOf(mass))) / slope);
  }
  return earths * EARTH_MASS;
}

export interface Drawn<T extends Orbiting> {
  planets: T[];
  paced: Paced[];
  critical: number;
}

export interface Settled<T extends Orbiting> {
  planets: T[];
  refused: Refusals;
  lowered: number;
}

function setOf(seed: number, attempt: number, count: number, star: Centre): Drawn<Temperate> {
  const drawn = Array.from({ length: count }, (_, slot) => {
    const random = createRandom(mixedOf(seed, SET, attempt, slot));
    const radius = poweredOf(TEMPERATE_RADII, BRYSON_FIT.radius, random.next()) * EARTH_RADIUS;
    const light = poweredOf(TEMPERATE_LIGHTS, BRYSON_FIT.light, random.next());
    const orbit = ASTRONOMICAL_UNIT * Math.sqrt(star.glow / SUN_GLOW / light);
    const draws = [random.next(), random.next(), random.next(), random.next()];
    return {
      radius,
      light,
      orbit,
      mass: rockyMassOf(radius),
      draws,
      seed: mixedOf(seed, BODY, attempt, slot),
    };
  }).sort((one, two) => one.orbit - two.orbit);
  const paced = drawn.map(({ mass, orbit }) => ({
    mass,
    orbit,
    period: yearOf(orbit, star.mass),
  }));
  const critical = count > 1 ? criticalOf(paced, star.mass) : 0;
  const heft = drawn.reduce((sum, { mass }) => sum + mass, 0);
  const planets = drawn.map(({ radius, light, orbit, mass, draws, seed: own }) => {
    const { stretch, lean, node } = stretchedOf(
      { mass, orbit },
      count === 1 ? null : { heft, critical },
      draws,
    );
    return { mass, orbit, stretch, lean, node, radius, light, seed: own };
  });
  return { planets, paced, critical };
}

function refusalOf<T extends Orbiting>(
  { planets, paced, critical }: Drawn<T>,
  others: Orbiting[],
  star: number,
): keyof Refusals | null {
  if (!spaced(paced, star)) {
    return "spacing";
  }
  if (planets.length > 1 && !(deficitOf(planets) <= critical)) {
    return "own";
  }
  return planets.every((planet) => others.every((other) => hillStable(planet, other, star)))
    ? null
    : "beside";
}

export function settledOf<T extends Orbiting>(
  count: number,
  others: Orbiting[],
  star: number,
  setOf: (attempt: number, count: number) => Drawn<T>,
): Settled<T> {
  const refused: Refusals = { spacing: 0, own: 0, beside: 0 };
  let [left, lowered, attempt] = [count, 0, 0];
  while (left > 0) {
    for (let tried = 0; tried < TRIES.candidates; tried++, attempt++) {
      const drawn = setOf(attempt, left);
      const refusal = refusalOf(drawn, others, star);
      if (refusal === null) {
        return { planets: drawn.planets, refused, lowered };
      }
      refused[refusal]++;
    }
    left--;
    lowered++;
  }
  return { planets: [], refused, lowered };
}

export function temperateOf(
  star: Centre,
  others: Orbiting[],
  world: number,
  zone: number,
): TemperateDraw {
  const seed = mixedOf(world ^ TEMPERATE_SALT, zone);
  const rate = temperateRateOf(star);
  const count = poissonOf(rate, createRandom(mixedOf(seed, COUNT)).next());
  return {
    rate,
    ...settledOf(count, others, star.mass, (attempt, left) => setOf(seed, attempt, left, star)),
  };
}
