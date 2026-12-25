import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  escapeOf,
  GIGAYEAR,
  GRAVITY,
  gravityOf,
  JUPITER_MASS,
  SUN_MASS,
  YEAR,
} from "./physics.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";
import type { Impacts } from "./types.ts";

export interface Leftovers {
  rubble: number;
  inner: number;
  outer: number;
  giant: number;
}

export interface Flux {
  steady: number;
  tail: number;
  spike: Spike | null;
}

export interface Spike {
  from: number;
  amount: number;
}

export interface Target {
  mass: number;
  radius: number;
  icy: boolean;
  approach: number;
  crowd: number;
  from: number;
}

export interface Turned {
  at: number;
  approach: number;
  crowd: number;
}

export interface Step {
  since: number;
  water: number;
}

export interface Struck {
  impacts: Impacts;
  thrown: number[];
  struck: number[];
  struckAt: number[];
}

const TAIL = [5.44e-14, 6.93, 8.38e-4];
const SUN_AGE = 4.567;
export const TAIL_TIME = GIGAYEAR / TAIL[1];
export const TAIL_SHARE = ((TAIL[0] * TAIL[1]) / TAIL[2]) * Real.exp(TAIL[1] * SUN_AGE);
export const EARTH_RATE = 1.67e-6 / YEAR;
const EARTH_SPEED = 20.9e3;
const EARTH_ORBIT = Math.sqrt((GRAVITY * SUN_MASS) / ASTRONOMICAL_UNIT);
const EARTH_ESCAPE = escapeOf(EARTH_MASS, EARTH_RADIUS);
const EARTH_APPROACH = Math.sqrt(Real.pow(EARTH_SPEED, 2) - Real.pow(EARTH_ESCAPE, 2));
export const APPROACH_SHARE = EARTH_APPROACH / EARTH_ORBIT;
const EARTH_CATCH =
  Math.PI * Real.pow(EARTH_RADIUS, 2) * (1 + Real.pow(EARTH_ESCAPE / EARTH_APPROACH, 2));
export const SUN_RUBBLE = 0.01 * (1 + 0.815) * EARTH_MASS;
export const SUN_BELT = 4.008e-4 * EARTH_MASS;
export const SUN_KUIPER = 1.97e-2 * EARTH_MASS;
const COMET_SHARE = 0.01;
const SHIELD = [
  [0, 0],
  [0.01, 2930],
  [0.05, 10875],
  [0.1, 18107],
  [0.15, 19642],
  [0.2, 17632],
  [0.25, 18294],
  [0.33, 16063],
  [0.5, 13560],
  [0.75, 11447],
  [1, 10233],
  [1.5, 9841],
  [2, 9169],
];
const BELT = [
  [980.9, 1],
  [779.2, 0],
  [618.9, 0],
  [491.6, 2],
  [390.5, 1],
  [310.2, 3],
  [246.4, 8],
  [195.7, 17],
  [155.5, 38],
  [123.5, 64],
  [98.1, 91],
  [77.9, 116],
  [61.9, 164],
  [49.2, 185],
  [39.1, 224],
  [31.0, 338],
  [24.6, 554],
  [19.6, 789.7],
  [15.6, 1548],
  [12.4, 2992.3],
  [9.81, 5671.8],
  [7.79, 10463.9],
  [6.19, 18630.7],
  [4.92, 31739.6],
  [3.91, 51398.5],
  [3.1, 78939.8],
  [2.46, 115400.3],
  [1.96, 162026.4],
  [1.55, 221080.1],
  [1.23, 296503.1],
  [0.98, 394278.9],
];
const SMALL_SLOPE = 2.354;
const NEAR_SLOPE = 2.75;
const LARGE_SLOPE = 3;
const LARGEST = 4000e3;
const KILOMETER = 1e3;
const IMPACTOR_DENSE = 2700;
const ROCK_DENSE = 2700;
const ICE_DENSE = 930;
const CRATER = [1.161, 0.78, 0.44, -0.22, 1.25];
const SLANT = Real.pow(Real.sin(Math.PI / 4), 1 / 3);
const CRATER_WIDE = 1e3;
const SQUARE_KILOMETER = 1e6;
const DRAWN = 48;
const DRAWN_MOST = 256;
const HORIZON = 15 * GIGAYEAR;
const SPIKE = [0.4, 0.05 * GIGAYEAR, 4.4];
const HALVINGS = 64;
const OCEAN_HEAT = 8e27 / 1.4e21;
const OCEAN_SHARE = 0.5;
const PHOTIC = 200 * 1000;
const DRY = 1e26 / (4 * Math.PI * Real.pow(3.3895e6, 2));
const MELTING = (() => {
  const mass = (Math.PI / 6) * IMPACTOR_DENSE * Real.pow(2000e3, 3);
  return (mass * Real.pow(1.5 * EARTH_ESCAPE, 2)) / 2 / (4 * Math.PI * Real.pow(EARTH_RADIUS, 2));
})();
const THROWN = [0.02, 2.2, 12, 0.076, 1.65];
const THROWN_ESCAPE = 1e3;
const MASS_STEPS = 400;

type Nodes = number[][];

const OLD: Nodes = (() => {
  let sum = 0;
  const nodes = BELT.map(([wide, count]) => {
    sum += count;
    return [Real.log(wide * KILOMETER), Real.log(sum)];
  }).reverse();
  const [first] = nodes;
  const last = nodes[nodes.length - 1];
  nodes.push([Real.log(LARGEST), last[1] - LARGE_SLOPE * (Real.log(LARGEST) - last[0])]);
  const kilometer = first[1] + SMALL_SLOPE * (first[0] - Real.log(KILOMETER));
  return nodes.map(([at, count]) => [at, count - kilometer]);
})();

const NEAR: Nodes = [
  [Real.log(KILOMETER), 0],
  [Real.log(LARGEST), -NEAR_SLOPE * Real.log(LARGEST / KILOMETER)],
];

function beyondIn(nodes: Nodes, wide: number): number {
  if (!(wide > 0)) {
    return Number.POSITIVE_INFINITY;
  }
  const at = Real.log(wide);
  const [first] = nodes;
  if (at <= first[0]) {
    return Real.exp(first[1] - SMALL_SLOPE * (at - first[0]));
  }
  if (at >= nodes[nodes.length - 1][0]) {
    return 0;
  }
  let low = 0;
  let high = nodes.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (nodes[middle][0] <= at) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const [fromAt, fromCount] = nodes[low];
  const [toAt, toCount] = nodes[high];
  return Real.exp(fromCount + ((at - fromAt) / (toAt - fromAt)) * (toCount - fromCount));
}

function wideIn(nodes: Nodes, beyond: number): number {
  const count = Real.log(beyond);
  const [first] = nodes;
  if (count >= first[1]) {
    return Real.exp(first[0] - (count - first[1]) / SMALL_SLOPE);
  }
  const last = nodes[nodes.length - 1];
  if (!(count > last[1])) {
    return Real.exp(last[0]);
  }
  let low = 0;
  let high = nodes.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (nodes[middle][1] > count) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const [fromAt, fromCount] = nodes[low];
  const [toAt, toCount] = nodes[high];
  return Real.exp(fromAt + ((count - fromCount) / (toCount - fromCount)) * (toAt - fromAt));
}

export function beyondOf(wide: number, near = false): number {
  return beyondIn(near ? NEAR : OLD, wide);
}

export function massOf(wide: number): number {
  return (Math.PI / 6) * IMPACTOR_DENSE * Real.pow(wide, 3);
}

function belowIn(nodes: Nodes) {
  const from = Real.log(1e-2);
  const step = (Real.log(LARGEST) - from) / MASS_STEPS;
  const smallest = Real.exp(from);
  const sums = [(massOf(smallest) * SMALL_SLOPE * beyondIn(nodes, smallest)) / (3 - SMALL_SLOPE)];
  for (let at = 1; at <= MASS_STEPS; at++) {
    const left = Real.exp(from + (at - 1) * step);
    const right = Real.exp(from + at * step);
    sums.push(
      sums[at - 1] +
        massOf(Math.sqrt(left * right)) * (beyondIn(nodes, left) - beyondIn(nodes, right)),
    );
  }
  return (wide: number) => {
    const place = (Real.log(wide) - from) / step;
    if (place <= 0) {
      return (massOf(wide) * SMALL_SLOPE * beyondIn(nodes, wide)) / (3 - SMALL_SLOPE);
    }
    if (place >= MASS_STEPS) {
      return sums[MASS_STEPS];
    }
    const low = Math.floor(place);
    return sums[low] + (place - low) * (sums[low + 1] - sums[low]);
  };
}

const OLD_BELOW = belowIn(OLD);
const NEAR_BELOW = belowIn(NEAR);

export function massBelow(wide: number, near = false): number {
  return near ? NEAR_BELOW(wide) : OLD_BELOW(wide);
}

export function shieldOf(giant: number): number {
  const jupiters = giant / JUPITER_MASS;
  const full = SHIELD.find(([mass]) => mass === 1)?.[1] ?? 1;
  const last = SHIELD[SHIELD.length - 1];
  if (jupiters >= last[0]) {
    return last[1] / full;
  }
  let upper = 1;
  while (SHIELD[upper][0] < jupiters) {
    upper++;
  }
  const [fromMass, fromCount] = SHIELD[upper - 1];
  const [toMass, toCount] = SHIELD[upper];
  return (fromCount + ((jupiters - fromMass) / (toMass - fromMass)) * (toCount - fromCount)) / full;
}

export function fluxOf(left: Leftovers, spike: Spike | null): Flux {
  return {
    steady:
      (left.inner / SUN_BELT) * shieldOf(left.giant) + (COMET_SHARE * left.outer) / SUN_KUIPER,
    tail: (left.rubble + left.inner) / (SUN_RUBBLE + SUN_BELT),
    spike,
  };
}

export function spikeOf(tail: number, from: number): Spike {
  const [size, , since] = SPIKE;
  const start = (SUN_AGE - since) * GIGAYEAR;
  return { from, amount: size * tail * TAIL_SHARE * TAIL_TIME * Real.exp(-start / TAIL_TIME) };
}

export function oldRate(flux: Flux, time: number): number {
  const lasts = SPIKE[1];
  const spike =
    flux.spike === null || time < flux.spike.from
      ? 0
      : (flux.spike.amount / lasts) * Real.exp(-(time - flux.spike.from) / lasts);
  return flux.tail * TAIL_SHARE * Real.exp(-time / TAIL_TIME) + spike;
}

export function oldCount(flux: Flux, time: number): number {
  const lasts = SPIKE[1];
  const spike =
    flux.spike === null || time < flux.spike.from
      ? 0
      : flux.spike.amount * (1 - Real.exp(-(time - flux.spike.from) / lasts));
  return flux.tail * TAIL_SHARE * TAIL_TIME * (1 - Real.exp(-time / TAIL_TIME)) + spike;
}

export function oldGain(flux: Flux, from: number, to: number): number {
  const lasts = SPIKE[1];
  const tail =
    flux.tail *
    TAIL_SHARE *
    TAIL_TIME *
    Real.exp(-from / TAIL_TIME) *
    -Real.expm1(-(to - from) / TAIL_TIME);
  if (flux.spike === null || !(to > flux.spike.from)) {
    return tail;
  }
  const start = Math.max(from, flux.spike.from);
  return (
    tail +
    flux.spike.amount *
      Real.exp(-(start - flux.spike.from) / lasts) *
      -Real.expm1(-(to - start) / lasts)
  );
}

export function approachOf(star: number, orbit: number): number {
  return APPROACH_SHARE * Math.sqrt((GRAVITY * star) / orbit);
}

export function aroundOf(approach: number, planet: number, orbit: number) {
  const pull = (GRAVITY * planet) / orbit;
  return {
    approach: Math.sqrt(Real.pow(approach, 2) + 3 * pull),
    crowd: 1 + (2 * pull) / Real.pow(approach, 2),
  };
}

export function catchOf(target: Target): number {
  const leave = escapeOf(target.mass, target.radius);
  return (
    (target.crowd *
      Math.PI *
      Real.pow(target.radius, 2) *
      (1 + Real.pow(leave / target.approach, 2))) /
    EARTH_CATCH
  );
}

export function speedOf(target: Target): number {
  return Real.hypot(target.approach, escapeOf(target.mass, target.radius));
}

export function craterOf(target: Target, wide = CRATER_WIDE): number {
  const [scale, size, speed, pull, simple] = CRATER;
  const dense = target.icy ? ICE_DENSE : ROCK_DENSE;
  const per =
    simple *
    scale *
    Real.pow(IMPACTOR_DENSE / dense, 1 / 3) *
    Real.pow(speedOf(target), speed) *
    Real.pow(gravityOf(target.mass, target.radius), pull) *
    SLANT;
  return Real.pow(wide / per, 1 / size);
}

export function boilOf(water: number): number {
  return (water * OCEAN_HEAT) / OCEAN_SHARE;
}

export function scorchOf(radius: number, water: number): number {
  const face = 4 * Math.PI * Real.pow(radius, 2);
  return Math.max(DRY * face, boilOf(Math.min(water, PHOTIC * face)));
}

export function sterileOf(radius: number): number {
  return MELTING * 4 * Math.PI * Real.pow(radius, 2);
}

export function thrownShare(speed: number, leave: number): number {
  const [slow, slowPower, turn, fast, fastPower] = THROWN;
  const over = speed / Math.max(leave, THROWN_ESCAPE);
  return over < turn ? slow * Real.pow(over, slowPower) : fast * Real.pow(over, fastPower);
}

function gapOf(random: Random): number {
  return -Real.log(1 - random.next());
}

interface Leg {
  from: number;
  until: number;
  speed: number;
  share: number;
  rate: number;
  pit: number;
  old: (time: number) => number;
  near: (time: number) => number;
}

function legsOf(flux: Flux, target: Target, freed: Turned | null): Leg[] {
  const legOf = (met: Target, from: number, until: number): Leg => {
    const speed = speedOf(met);
    const rate = EARTH_RATE * catchOf(met);
    const start = oldCount(flux, from);
    const within = (time: number) => Math.max(from, Math.min(time, until));
    return {
      from,
      until,
      speed,
      share: thrownShare(speed, escapeOf(met.mass, met.radius)),
      rate,
      pit: craterOf(met),
      old: (time) => rate * (oldCount(flux, within(time)) - start),
      near: (time) => rate * flux.steady * (within(time) - from),
    };
  };
  if (freed === null) {
    return [legOf(target, target.from, Number.POSITIVE_INFINITY)];
  }
  const { at, approach, crowd } = freed;
  const loose = { ...target, approach, crowd };
  return at <= target.from
    ? [legOf(loose, target.from, Number.POSITIVE_INFINITY)]
    : [legOf(target, target.from, at), legOf(loose, at, Number.POSITIVE_INFINITY)];
}

export function struckOf(
  flux: Flux,
  target: Target,
  past: readonly Step[],
  age: number,
  random: Random,
  freed: Turned | null = null,
): Struck {
  const thrown = past.map(() => 0);
  const struck = past.map(() => 0);
  const struckAt = past.map(() => 0);
  const legs = legsOf(flux, target, freed);
  const [{ speed, rate }] = legs;
  const now = legs.findLast(({ from }) => from < age) ?? legs[0];
  const impacts: Impacts = {
    since: target.from,
    speed: now.speed,
    ...(now === legs[0] ? {} : { before: { until: now.from, speed } }),
    boiled: null,
    scorched: null,
    sterile: null,
    craters: 0,
    thrown: 0,
  };
  const oldBy = (time: number) => legs.reduce((sum, { old }) => sum + old(time), 0);
  const nearBy = (time: number) => legs.reduce((sum, { near }) => sum + near(time), 0);
  const until = target.from + HORIZON;
  const [oldAll, nearAll] = [
    rate * (oldCount(flux, until) - oldCount(flux, target.from)),
    rate * flux.steady * HORIZON,
  ];
  const countAbove = (wide: number) => beyondOf(wide) * oldAll + beyondOf(wide, true) * nearAll;
  if (!(age > target.from) || !(countAbove(KILOMETER) > 0)) {
    return { impacts, thrown, struck, struckAt };
  }
  const scorch = scorchOf(target.radius, 0);
  const sterile = sterileOf(target.radius);
  const widthOf = (count: number) => {
    let low = Real.log(1e-3);
    let high = Real.log(LARGEST);
    for (let step = 0; step < HALVINGS; step++) {
      const middle = (low + high) / 2;
      if (countAbove(Real.exp(middle)) > count) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return Real.exp(high);
  };
  const reach = Real.cbrt((12 * scorch) / (Math.PI * IMPACTOR_DENSE * Real.pow(speed, 2)));
  const drawn = Math.max(widthOf(DRAWN_MOST), Math.min(widthOf(DRAWN), reach));
  const oldAbove = beyondOf(drawn);
  const nearAbove = beyondOf(drawn, true);
  const oldSmall = massBelow(drawn);
  const nearSmall = massBelow(drawn, true);
  const smallIn = (from: number, to: number) =>
    legs.reduce((sum, leg) => {
      const [low, high] = [Math.max(from, leg.from), Math.min(to, leg.until)];
      return high > low
        ? sum +
            leg.share *
              leg.rate *
              (oldSmall * oldGain(flux, low, high) + nearSmall * flux.steady * (high - low))
        : sum;
    }, 0);
  let before = target.from;
  past.forEach(({ since }, at) => {
    const to = Math.min(since, age);
    if (to > before) {
      const small = smallIn(before, to);
      thrown[at] += small;
      impacts.thrown += small;
      before = to;
    }
  });
  impacts.thrown += smallIn(before, age);
  const countBy = (time: number) => oldAbove * oldBy(time) + nearAbove * nearBy(time);
  const legAt = (time: number) => legs.find((leg) => time < leg.until) ?? now;
  const pace = (time: number) =>
    legAt(time).rate * (oldAbove * oldRate(flux, time) + nearAbove * flux.steady);
  const end = countBy(age);
  let low = target.from;
  let at = 0;
  for (let need = gapOf(random); need <= end; need += gapOf(random)) {
    let high = age;
    let time = low;
    for (let step = 0; step < HALVINGS; step++) {
      const miss = countBy(time) - need;
      if (miss < 0) {
        low = time;
      } else {
        high = time;
      }
      if (Math.abs(miss) < 1e-9 * need || high - low < 1e-12 * high) {
        break;
      }
      const guess = time - miss / pace(time);
      time = guess > low && guess < high ? guess : (low + high) / 2;
    }
    low = time;
    const old = oldAbove * oldRate(flux, time);
    const near = random.next() * (old + nearAbove * flux.steady) >= old;
    const wide = near
      ? wideIn(NEAR, nearAbove * (1 - random.next()))
      : wideIn(OLD, oldAbove * (1 - random.next()));
    const mass = massOf(wide);
    const leg = legAt(time);
    const energy = (mass * Real.pow(leg.speed, 2)) / 2;
    while (at < past.length && past[at].since < time) {
      at++;
    }
    const water = at < past.length ? past[at].water : 0;
    if (at < past.length) {
      thrown[at] += leg.share * mass;
      if (energy > struck[at]) {
        struck[at] = energy;
        struckAt[at] = time;
      }
    }
    impacts.thrown += leg.share * mass;
    if (water > 0 && energy >= boilOf(water)) {
      impacts.boiled = time;
    }
    if (energy >= scorchOf(target.radius, water)) {
      impacts.scorched = time;
    }
    if (energy >= sterile) {
      impacts.sterile = time;
    }
  }
  const pits = legs.reduce(
    (sum, { pit, old, near }) => sum + beyondOf(pit) * old(age) + beyondOf(pit, true) * near(age),
    0,
  );
  impacts.craters =
    (CRATER_TRIM * pits * SQUARE_KILOMETER) / (4 * Math.PI * Real.pow(target.radius, 2));
  return { impacts, thrown, struck, struckAt };
}

const MOON: Target = {
  mass: 7.342e22,
  radius: 1.7374e6,
  icy: false,
  ...aroundOf(approachOf(SUN_MASS, ASTRONOMICAL_UNIT), EARTH_MASS, 3.844e8),
  from: 0,
};
const CRATER_TRIM =
  TAIL[2] /
  GIGAYEAR /
  ((EARTH_RATE * catchOf(MOON) * beyondOf(craterOf(MOON), true) * SQUARE_KILOMETER) /
    (4 * Math.PI * Real.pow(MOON.radius, 2)));
