import {
  type Centre,
  criticalOf,
  GIANT_MASSES,
  innerEdgeOf,
  mixedOf,
  type Orbiting,
  poissonOf,
  stretchedOf,
  suppressionOf,
} from "./architecture.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  SUN_GLOW,
  SUN_MASS,
  yearOf,
} from "./physics.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";
import {
  type Drawn,
  heldBy,
  rockyMassOf,
  type Settled,
  settledOf,
  TEMPERATE_LIGHTS,
  TEMPERATE_RADII,
} from "./temperate.ts";

export const COLD_SALT = 0x8f1bbcdc;
export const SUZUKI_FIT = { planets: 0.61, bend: 1.7e-4, above: -0.93, below: 0.6, apart: 0.49 };
export const COLD_LEAST = 1e-6;
export const COLD_APART = 5;
export const SNOW_PIVOT = { lines: 3, snow: 2.7 };

const COUNT = 1;
const SET = 2;
const BODY = 3;
const BELOW_ALL = 1 / (SUZUKI_FIT.below * Math.LN10);

export interface Cold extends Orbiting {
  ratio: number;
  apart: number;
  seed: number;
}

export interface ColdDraw extends Settled<Cold> {
  rate: number;
}

export interface Span {
  ratios: number[];
  aparts: number[];
}

interface Point {
  ratio: number;
  apart: number;
}

type Star = Pick<Centre, "mass" | "heat" | "glow" | "companion">;

const WINDOW_MASSES = TEMPERATE_RADII.map((radius) => rockyMassOf(radius * EARTH_RADIUS));

export const pivotOf = (mass: number) =>
  (SNOW_PIVOT.lines * SNOW_PIVOT.snow * ASTRONOMICAL_UNIT * mass) / SUN_MASS;

export function ratioSumOf(ratio: number): number {
  const { bend, above, below } = SUZUKI_FIT;
  const scaled = ratio / bend;
  return scaled <= 1
    ? Real.pow(scaled, below) * BELOW_ALL
    : BELOW_ALL + (1 - Real.pow(scaled, above)) / (-above * Math.LN10);
}

function ratioAt(sum: number): number {
  const { bend, above, below } = SUZUKI_FIT;
  return sum <= BELOW_ALL
    ? bend * Real.pow(sum / BELOW_ALL, 1 / below)
    : bend * Real.pow(1 + (sum - BELOW_ALL) * above * Math.LN10, 1 / above);
}

export const apartSumOf = (apart: number) =>
  Real.pow(apart, SUZUKI_FIT.apart) / (SUZUKI_FIT.apart * Math.LN10);

const apartAt = (sum: number) => Real.pow(sum * SUZUKI_FIT.apart * Math.LN10, 1 / SUZUKI_FIT.apart);

export function coldSpanOf(star: Pick<Centre, "mass">): Span {
  const pivot = pivotOf(star.mass);
  return {
    ratios: [COLD_LEAST, (GIANT_MASSES[0] * EARTH_MASS) / star.mass],
    aparts: [innerEdgeOf(star.mass) / pivot, COLD_APART],
  };
}

export function windowSpanOf(star: Pick<Centre, "mass" | "heat" | "glow">): Span | null {
  if (!heldBy(star.heat)) {
    return null;
  }
  const pivot = pivotOf(star.mass);
  const orbitAt = (light: number) => ASTRONOMICAL_UNIT * Math.sqrt(star.glow / SUN_GLOW / light);
  return {
    ratios: WINDOW_MASSES.map((mass) => mass / star.mass),
    aparts: [orbitAt(TEMPERATE_LIGHTS[1]) / pivot, orbitAt(TEMPERATE_LIGHTS[0]) / pivot],
  };
}

const sumWithin = ([least, most]: number[], sum: (value: number) => number) =>
  most > least ? sum(most) - sum(least) : 0;

const weightOf = ({ ratios, aparts }: Span) =>
  sumWithin(ratios, ratioSumOf) * sumWithin(aparts, apartSumOf);

const meet = (one: number[], two: number[]) => [Math.max(one[0], two[0]), Math.min(one[1], two[1])];

export function coldRateOf(star: Star): number {
  const span = coldSpanOf(star);
  const window = windowSpanOf(star);
  const cut =
    window === null
      ? 0
      : weightOf({
          ratios: meet(span.ratios, window.ratios),
          aparts: meet(span.aparts, window.aparts),
        });
  return SUZUKI_FIT.planets * Math.max(0, weightOf(span) - cut) * suppressionOf(star.companion);
}

const inside = ({ ratios, aparts }: Span, { ratio, apart }: Point) =>
  ratio >= ratios[0] && ratio <= ratios[1] && apart >= aparts[0] && apart <= aparts[1];

function pointOf(random: Random, { ratios, aparts }: Span): Point {
  const drawn = ([least, most]: number[], sum: (value: number) => number) => {
    const [low, high] = [sum(least), sum(most)];
    return low + random.next() * (high - low);
  };
  return { ratio: ratioAt(drawn(ratios, ratioSumOf)), apart: apartAt(drawn(aparts, apartSumOf)) };
}

function setOf(
  seed: number,
  attempt: number,
  count: number,
  star: Centre,
  span: Span,
  window: Span | null,
): Drawn<Cold> {
  const pivot = pivotOf(star.mass);
  const drawn = Array.from({ length: count }, (_, slot) => {
    const random = createRandom(mixedOf(seed, SET, attempt, slot));
    let point = pointOf(random, span);
    while (window !== null && inside(window, point)) {
      point = pointOf(random, span);
    }
    const draws = [random.next(), random.next(), random.next(), random.next()];
    return {
      ...point,
      mass: point.ratio * star.mass,
      orbit: point.apart * pivot,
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
  const planets = drawn.map(({ ratio, apart, mass, orbit, draws, seed: own }) => {
    const { stretch, lean, node } = stretchedOf(
      { mass, orbit },
      count === 1 ? null : { heft, critical },
      draws,
    );
    return { mass, orbit, stretch, lean, node, ratio, apart, seed: own };
  });
  return { planets, paced, critical };
}

export function coldOf(star: Centre, others: Orbiting[], world: number, zone: number): ColdDraw {
  const seed = mixedOf(world ^ COLD_SALT, zone);
  const rate = coldRateOf(star);
  const span = coldSpanOf(star);
  const window = windowSpanOf(star);
  const count = poissonOf(rate, createRandom(mixedOf(seed, COUNT)).next());
  return {
    rate,
    ...settledOf(count, others, star.mass, (attempt, left) =>
      setOf(seed, attempt, left, star, span, window),
    ),
  };
}
