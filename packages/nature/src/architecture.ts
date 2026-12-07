import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  GRAVITY,
  JUPITER_MASS,
  SUN_GLOW,
  SUN_MASS,
} from "./physics.ts";
import { kippingStretch, touching } from "./planets.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";

export const LAYER_SALT = 0x2b7e1516;
export const SHARE_LINE = [0.9, 0.81, 0.88];
export const CLUSTERS = Real.exp(-0.82);
export const DWARF_CLUSTERS = [0.4, 4];
export const DWARF_LEAST = 0.1;
export const FIT_COLOURS = [0.5, 1.7];
export const PLANETS = Real.exp(0.81);
export const CLUSTERS_MOST = 10;
export const PLANETS_MOST = 15;
export const MASS_SPREAD = [0.48, 1.77, 0.37];
export const MASS_SPAN = [0.1, 1000];
export const RADIUS_LAW = [1.8, 20, 0.09, 0.5, 0.37, 0.3];
export const RADIUS_SPAN = [0.5, 10];
export const BREAK_STEEPNESS = 5;
export const ENVELOPE_LAW = [0.1, 20];
export const LOSS = { efficiency: 0.1, hard: 0.504, span: 5 * GIGAYEAR, kept: Real.exp(2.27) };
export const SILICATE_LAW = [3.9, 10.55, -0.209594, 0.0799, 0.413, 0.05];
export const PERIOD_SPAN = [3, 300];
export const CARRIED_LEAST = 0.5;
export const PERIOD_POWER = 0.17;
export const PERIOD_SPREAD = 0.25;
export const HILL_APART = 10;
export const OVERLAP = [1.46, 2 / 7];
export const OVERLAP_REACH = 0.80199;
export const LONE_STRETCH = 0.25;
export const HOT_DAYS = 10;
export const IRON_CLASSES: [least: number, most: number, power: number][] = [
  [1, 1.7, 0.6],
  [1.7, 4, 1.6],
];
export const KEPLER_IRON = [-0.005, 0.207];
export const IRON_SPAN = [-0.4, 0.4];
export const PAIR_SUPPRESSION: [orbit: number, share: number][] = [
  [1, 0],
  [10, 0.15],
  [200, 1],
];
export const TRIES = {
  masses: 10,
  spacing: 1000,
  scale: 100,
  candidates: 100,
  giants: 100,
  disks: 10,
};
export const GIANT_ORBITS = {
  from: 0.03,
  fit: 30.68,
  reach: 100,
  bend: 3.6,
  falling: -0.86,
  rising: 1.59,
};
export const GIANTS_A_STAR = 0.335;
export const GIANT_MASSES = [30, 949, 6000];
export const MASS_BINS = [3.88, 6.34, 4.49, 2.12];
export const JOHNSON_POWERS = [1, 1.2];
export const GIANT_FIT = { suns: [0.2, 3], iron: [-0.5, 0.55] };
export const WOLTHOFF_BELL = [1.68, 0.7];
export const WOLTHOFF_SHARE = { level: 0.128, iron: 1.38, jupiters: 0.8, days: [89, 3168] };
export const MODULE_SUNS = [0.5, 1.5];
export const JOHNSON_COUNT = { within: 2.5, pull: 20 };
export const FREE_LAW = { level: 2.18, pivot: 8, power: 0.96 };
export const FREE_SUNS = [1e-6, 0.02];
export const FREE_WIDE = 10;
export const MILLI_COLOURS: [heat: number, colour: number][] = [
  [9700, -37],
  [9300, 5],
  [8800, 68],
  [8600, 110],
  [8250, 166],
  [8100, 194],
  [7910, 222],
  [7760, 263],
  [7590, 320],
  [7400, 327],
  [7220, 377],
  [7020, 434],
  [6820, 490],
  [6750, 518],
  [6670, 546],
  [6550, 587],
  [6350, 640],
  [6280, 670],
  [6180, 694],
  [6050, 719],
  [5990, 767],
  [5930, 784],
  [5860, 803],
  [5770, 823],
  [5720, 832],
  [5680, 841],
  [5660, 850],
  [5600, 869],
  [5550, 880],
  [5480, 900],
  [5380, 950],
  [5270, 983],
  [5170, 1010],
  [5100, 1100],
  [4830, 1210],
  [4600, 1340],
  [4440, 1430],
  [4300, 1530],
  [4100, 1700],
  [3990, 1730],
  [3930, 1790],
  [3850, 1840],
  [3770, 1970],
  [3660, 2090],
  [3620, 2130],
  [3560, 2230],
  [3470, 2390],
  [3430, 2500],
  [3270, 2780],
  [3210, 2940],
  [3110, 3160],
  [3060, 3350],
];

const INNER = 1;
const SYSTEM = 1;
const CLUSTER = 2;
const MASSES = 3;
const SPACING = 4;
const SCALE = 5;
const PLANET = 6;
const CANDIDATE = 7;
const IRON = 8;
const ADDED = 9;
const BODY = 10;
const LOST = 11;
const GIANTS = 2;
const THINNED = 3;
const FREE = 4;
const WANTED = 1;
const DISK = 2;
const CLASS = 3;
const COUNT = 1;
const SET = 2;
const ORBIT_STEPS = 512;
const LEAN_HILL = Real.pow(3, 4 / 3);

export interface Inner {
  orbit: number;
  period: number;
  mass: number;
  radius: number;
  initial: number;
  envelope: number;
  stretch: number;
  lean: number;
  node: number;
  bearing: number;
  cluster: number;
  carried: boolean;
  seed: number;
}

export interface Centre {
  mass: number;
  heat: number;
  glow: number;
  iron?: number;
  companion?: number;
  lesser?: boolean;
  pair?: boolean;
}

export type Ground = "fit" | "carried" | "unread" | "contested";

export interface Grounds {
  star: Ground;
  iron: Ground;
  companion: Ground;
}

export interface InnerDraw {
  share: number;
  planets: Inner[];
  critical: number;
  dropped: number;
  grounds: Grounds;
}

export interface Orbiting {
  mass: number;
  orbit: number;
  stretch: number;
  lean: number;
  node: number;
}

export interface Giant extends Orbiting {
  carried: boolean;
  seed: number;
}

export interface GiantDraw {
  rate: number;
  giants: Giant[];
  redrawn: number;
  crowded: number;
  lowered: number;
  grounds: Grounds;
}

export type GiantSource = "layer" | "module" | "thinned";

export interface DiskDraw {
  share: number;
  spin: number;
  luck: number;
}

export interface Free {
  mass: number;
  free: true;
}

export interface FreeDraw {
  edges: number[];
  wanted: number[];
  present: number[];
  planets: Free[];
}

export interface Rejections {
  own: number;
  nearest: number;
  inside: number;
}

export interface Stretched {
  stretch: number;
  lean: number;
  node: number;
  bearing: number;
}

export interface Conditioned extends InnerDraw {
  rejected: Rejections;
  first: number;
  exhausted: boolean;
}

export interface Paced {
  period: number;
  mass: number;
}

interface Drawn extends Paced {
  radius: number;
  cluster: number;
  slot: number;
}

interface Sized {
  mass: number;
  radius: number;
}

interface Kept extends Drawn {
  initial: number;
  envelope: number;
}

export function mixedOf(seed: number, ...keys: number[]): number {
  let hash = seed >>> 0;
  for (const key of keys) {
    hash = Math.imul(hash ^ Math.imul(key + 1, 0x9e3779b1), 0x85ebca6b);
    hash ^= hash >>> 13;
    hash = Math.imul(hash, 0xc2b2ae35);
    hash ^= hash >>> 16;
  }
  return hash >>> 0;
}

const streamOf = (seed: number, ...keys: number[]) => createRandom(mixedOf(seed, ...keys));

function normalOf(random: Random): number {
  const [one, two] = [1 - random.next(), random.next()];
  return Math.sqrt(-2 * Real.log(one)) * Real.cos(2 * Math.PI * two);
}

export function colourOf(heat: number): number {
  const at = MILLI_COLOURS.findIndex(([warmth]) => warmth <= heat);
  const edge = MILLI_COLOURS[at === 0 ? 0 : MILLI_COLOURS.length - 1];
  if (at <= 0) {
    return edge[1] / 1000;
  }
  const [hotter, bluer] = MILLI_COLOURS[at - 1];
  const [cooler, redder] = MILLI_COLOURS[at];
  return (redder + ((bluer - redder) * (heat - cooler)) / (hotter - cooler)) / 1000;
}

export function shareOf(heat: number): number {
  const [slope, middle, level] = SHARE_LINE;
  return Math.max(0, Math.min(1, slope * (colourOf(heat) - middle) + level));
}

export function suppressionOf(companion: number | undefined): number {
  if (companion === undefined) {
    return 1;
  }
  const reach = Real.log10(companion / ASTRONOMICAL_UNIT);
  const [first] = PAIR_SUPPRESSION;
  const last = PAIR_SUPPRESSION[PAIR_SUPPRESSION.length - 1];
  if (reach <= Real.log10(first[0])) {
    return first[1];
  }
  const at = PAIR_SUPPRESSION.findIndex(([orbit]) => Real.log10(orbit) >= reach);
  if (at < 0) {
    return last[1];
  }
  const [[closer, lower], [wider, higher]] = [PAIR_SUPPRESSION[at - 1], PAIR_SUPPRESSION[at]];
  const [from, to] = [Real.log10(closer), Real.log10(wider)];
  return lower + ((higher - lower) * (reach - from)) / (to - from);
}

export function hostShareOf(star: Omit<Centre, "glow">): number {
  return shareOf(star.heat) * suppressionOf(star.companion);
}

export function clustersOf(mass: number): number {
  const [join, power] = DWARF_CLUSTERS;
  const suns = Math.max(DWARF_LEAST, mass / SUN_MASS);
  return CLUSTERS * Math.max(1, Real.pow(join / suns, power));
}

export function ironWeightsOf(iron: number | undefined): number[] {
  const [middle, spread] = KEPLER_IRON;
  return IRON_CLASSES.map(([, , power]) =>
    iron === undefined
      ? 1
      : Real.pow(10, power * (iron - middle)) /
        Real.exp(0.5 * Real.pow(power * Math.LN10 * spread, 2)),
  );
}

function ironClassOf(planet: { period: number; radius: number }): number {
  const radius = planet.radius / EARTH_RADIUS;
  return planet.period < HOT_DAYS * DAY
    ? IRON_CLASSES.findIndex(([least, most]) => radius >= least && radius < most)
    : -1;
}

export function groundsOf(star: Omit<Centre, "glow">): Grounds {
  const colour = colourOf(star.heat);
  return {
    star: colour < FIT_COLOURS[0] || star.mass < DWARF_LEAST * SUN_MASS ? "carried" : "fit",
    iron:
      star.iron === undefined || (star.iron >= IRON_SPAN[0] && star.iron <= IRON_SPAN[1])
        ? "fit"
        : "carried",
    companion:
      star.pair === true
        ? "unread"
        : star.companion !== undefined && star.lesser === true
          ? "carried"
          : "fit",
  };
}

export function countOf(rate: number, most: number, chance: number): number {
  const weights: number[] = [];
  let weight = 1;
  for (let count = 1; count <= most; count++) {
    weight *= rate / count;
    weights.push(weight);
  }
  const whole = weights.reduce((sum, each) => sum + each, 0);
  let sum = 0;
  for (const [at, each] of weights.entries()) {
    sum += each / whole;
    if (chance < sum) {
      return at + 1;
    }
  }
  return most;
}

function radiusOf(mass: number, random: Random): number {
  const [norm, bend, low, high, lowSpread, highSpread] = RADIUS_LAW;
  const blend = 1 / (1 + Real.exp(-BREAK_STEEPNESS * (Real.log(mass) - Real.log(bend))));
  const middle =
    (1 - blend) * norm * Real.pow(mass, low) +
    blend * norm * Real.pow(bend, low - high) * Real.pow(mass, high);
  const spread = (1 - blend) * lowSpread + blend * highSpread;
  return middle * (1 + spread * normalOf(random));
}

export function envelopeOf(mass: number): number {
  const [share, turn] = ENVELOPE_LAW;
  const earths = mass / EARTH_MASS;
  const blend = 1 / (1 + Real.exp(-BREAK_STEEPNESS * (Real.log(earths) - Real.log(turn))));
  return ((1 - blend) * share * earths + blend * (earths - Math.sqrt(earths))) * EARTH_MASS;
}

export function retainedOf(envelope: number, radius: number, orbit: number, glow: number): number {
  const { efficiency, hard, span, kept } = LOSS;
  const lit = (glow / SUN_GLOW) * Real.pow(ASTRONOMICAL_UNIT / orbit, 2);
  const time =
    (GRAVITY * Real.pow(envelope, 2)) / (Math.PI * efficiency * Real.pow(radius, 3) * hard * lit);
  return Math.min(1, (kept * time) / span);
}

export function silicateOf(mass: number): number {
  const [radius, middle, level, bend, power] = SILICATE_LAW;
  const ratio = mass / (middle * EARTH_MASS);
  return (
    radius *
    Real.pow(10, level + Real.log10(ratio) / 3 - bend * Real.pow(ratio, power)) *
    EARTH_RADIUS
  );
}

function keptOf(seed: number, planet: Drawn, star: Centre): Kept {
  const { mass, radius, period, cluster, slot } = planet;
  const envelope = envelopeOf(mass);
  const orbit = orbitOf(period, star.mass);
  const random = streamOf(seed, LOST, cluster, slot);
  if (!(random.next() < 1 - retainedOf(envelope, radius, orbit, star.glow))) {
    return { ...planet, initial: radius, envelope };
  }
  const left = mass - envelope;
  const scatter = SILICATE_LAW[SILICATE_LAW.length - 1];
  return {
    ...planet,
    mass: left,
    radius: silicateOf(left) * (1 + scatter * normalOf(random)),
    initial: radius,
    envelope: 0,
  };
}

function massesOf(seed: number, cluster: number, count: number): Sized[] | null {
  const [level, spread, within] = MASS_SPREAD;
  for (let attempt = 0; attempt < TRIES.masses; attempt++) {
    const random = streamOf(seed, MASSES, cluster, attempt);
    const middle = level + spread * normalOf(random);
    const masses = Array.from({ length: count }, () =>
      Real.exp(middle + within * normalOf(random)),
    );
    const radii = masses.map((mass) => radiusOf(mass, random));
    const fits = (mass: number, radius: number) =>
      mass >= MASS_SPAN[0] &&
      mass <= MASS_SPAN[1] &&
      radius >= RADIUS_SPAN[0] &&
      radius <= RADIUS_SPAN[1];
    if (masses.every((mass, at) => fits(mass, radii[at]))) {
      return masses.map((mass, at) => ({
        mass: mass * EARTH_MASS,
        radius: radii[at] * EARTH_RADIUS,
      }));
    }
  }
  return null;
}

export function apartOf(inner: Paced, outer: Paced, star: number): number {
  const ratio = Real.pow(inner.period / outer.period, 2 / 3);
  const hill = ((1 + ratio) / 2) * Real.cbrt((inner.mass + outer.mass) / (3 * star));
  return (1 - ratio) / hill;
}

export function overlapOf(inner: Paced, outer: Paced, star: number): number {
  const [scale, power] = OVERLAP;
  return 1 - scale * Real.pow((inner.mass + outer.mass) / star, power);
}

export function spaced(planets: Paced[], star: number): boolean {
  return planets
    .slice(1)
    .every(
      (outer, at) =>
        apartOf(planets[at], outer, star) >= HILL_APART &&
        Real.pow(planets[at].period / outer.period, 2 / 3) < overlapOf(planets[at], outer, star),
    );
}

function unscaledOf(seed: number, cluster: number, sized: Sized[], star: number) {
  const masses = sized.map(({ mass }) => mass);
  const count = masses.length;
  if (count === 1) {
    return [1];
  }
  const reach = 0.5 * Real.log(PERIOD_SPAN[1] / PERIOD_SPAN[0]);
  const spread = count * PERIOD_SPREAD;
  for (let attempt = 0; attempt < TRIES.spacing; attempt++) {
    const random = streamOf(seed, SPACING, cluster, attempt);
    const periods = masses
      .map(() => {
        let drawn = spread * normalOf(random);
        while (Math.abs(drawn) > reach) {
          drawn = spread * normalOf(random);
        }
        return Real.exp(drawn);
      })
      .sort((left, right) => left - right);
    const drawn = periods.map((period, slot) => ({ period, mass: masses[slot] }));
    if (spaced(drawn, star)) {
      return periods;
    }
  }
  return null;
}

function scaledOf(
  seed: number,
  cluster: number,
  unscaled: number[],
  sized: Sized[],
  laid: Drawn[],
  star: number,
): Drawn[] | null {
  const least = (CARRIED_LEAST * DAY) / unscaled[0];
  const most = (PERIOD_SPAN[1] * DAY) / unscaled[unscaled.length - 1];
  const power = PERIOD_POWER + 1;
  for (let attempt = 0; attempt < TRIES.scale; attempt++) {
    const chance = streamOf(seed, SCALE, cluster, attempt).next();
    const scale = Real.pow(
      Real.pow(least, power) + chance * (Real.pow(most, power) - Real.pow(least, power)),
      1 / power,
    );
    const drawn = unscaled.map((period, slot) => ({
      period: scale * period,
      ...sized[slot],
      cluster,
      slot,
    }));
    const all = [...laid, ...drawn].sort((left, right) => left.period - right.period);
    if (spaced(all, star)) {
      return all;
    }
  }
  return null;
}

export function resonantOf(inner: Paced, outer: Paced, star: number): number {
  const ratio = Real.pow(inner.period / outer.period, 2 / 3);
  const reach = (inner.mass + outer.mass) / star;
  const room = 1 - ratio;
  const gap =
    (Real.pow(3, 4) * Real.pow(room, 5)) / (Real.pow(2, 9) * OVERLAP_REACH * reach) -
    (32 * OVERLAP_REACH * reach) / (9 * Real.pow(room, 2));
  const weight = (inner.mass / outer.mass) * Math.sqrt(ratio);
  return ratio < overlapOf(inner, outer, star) ? (Real.pow(gap, 2) * weight) / (2 + 2 * weight) : 0;
}

const orbitOf = (period: number, star: number) =>
  Real.cbrt((GRAVITY * star * Real.pow(period, 2)) / (4 * Real.pow(Math.PI, 2)));

const circularOf = ({ mass, orbit }: { mass: number; orbit: number }) => mass * Math.sqrt(orbit);

export function criticalOf(planets: (Paced & { orbit: number })[], star: number): number {
  const pairs = planets
    .slice(1)
    .map((outer, at) =>
      Math.min(
        touching(planets[at], outer),
        circularOf(outer) * resonantOf(planets[at], outer, star),
      ),
    );
  return Math.min(circularOf(planets[0]), ...pairs);
}

export function deficitOf(
  planets: { mass: number; orbit: number; stretch: number; lean: number }[],
) {
  return planets.reduce(
    (sum, planet) =>
      sum +
      circularOf(planet) * (1 - Math.sqrt(1 - Real.pow(planet.stretch, 2)) * Real.cos(planet.lean)),
    0,
  );
}

function loneStretch(chance: number): number {
  const tail = 1 - Real.exp(-1 / (2 * Real.pow(LONE_STRETCH, 2)));
  return LONE_STRETCH * Math.sqrt(-2 * Real.log(1 - chance * tail));
}

const innerSeedOf = (world: number, zone: number) => mixedOf(world ^ LAYER_SALT, zone, INNER);

export function innerOf(star: Centre, world: number, zone: number): InnerDraw {
  return drawnOf(star, innerSeedOf(world, zone));
}

function clusterOf(seed: number, cluster: number, laid: Drawn[], star: number): Drawn[] | null {
  const count = countOf(PLANETS, PLANETS_MOST, streamOf(seed, CLUSTER, cluster).next());
  const sized = massesOf(seed, cluster, count);
  const unscaled = sized === null ? null : unscaledOf(seed, cluster, sized, star);
  return sized === null || unscaled === null
    ? null
    : scaledOf(seed, cluster, unscaled, sized, laid, star);
}

function weighedOf(seed: number, star: Centre, base: Drawn[], rate: number): Drawn[] {
  const weights = ironWeightsOf(star.iron);
  const chanceOf = ({ cluster, slot }: Drawn) => streamOf(seed, IRON, cluster, slot).next();
  let laid = base.filter((planet) => {
    const kind = ironClassOf(planet);
    return kind < 0 || weights[kind] >= 1 || chanceOf(planet) < weights[kind];
  });
  const added = Math.ceil(Math.max(1, ...weights) - 1);
  for (let draw = 0; draw < added; draw++) {
    const clusters = countOf(rate, CLUSTERS_MOST, streamOf(seed, ADDED, draw).next());
    let own: Drawn[] = [];
    for (let at = 0; at < clusters; at++) {
      own = clusterOf(seed, (draw + 1) * CLUSTERS_MOST + at, own, star.mass) ?? own;
    }
    for (const planet of own) {
      const kind = ironClassOf(planet);
      if (kind < 0 || !(chanceOf(planet) < (weights[kind] - 1) / added)) {
        continue;
      }
      const tried = [...laid, planet].sort((left, right) => left.period - right.period);
      if (spaced(tried, star.mass)) {
        laid = tried;
      }
    }
  }
  return laid;
}

function drawnOf(star: Centre, seed: number): InnerDraw {
  const share = hostShareOf(star);
  const grounds = groundsOf(star);
  const rate = clustersOf(star.mass);
  const system = streamOf(seed, SYSTEM);
  const hosts = system.next() < share;
  const clusters = countOf(rate, CLUSTERS_MOST, system.next());
  if (!hosts) {
    return { share, planets: [], critical: 0, dropped: 0, grounds };
  }
  let base: Drawn[] = [];
  let dropped = 0;
  for (let cluster = 0; cluster < clusters; cluster++) {
    const placed = clusterOf(seed, cluster, base, star.mass);
    if (placed === null) {
      dropped++;
    } else {
      base = placed;
    }
  }
  const laid = weighedOf(seed, star, base, rate).map((planet) => keptOf(seed, planet, star));
  if (laid.length === 0) {
    return { share, planets: [], critical: 0, dropped, grounds };
  }
  const orbits = laid.map(({ period, mass }) => ({
    period,
    mass,
    orbit: orbitOf(period, star.mass),
  }));
  const critical = orbits.length > 1 ? criticalOf(orbits, star.mass) : 0;
  const heft = orbits.reduce((sum, { mass }) => sum + mass, 0);
  const planets = laid.map(({ cluster, slot, radius, initial, envelope }, at): Inner => {
    const { period, mass, orbit } = orbits[at];
    const random = streamOf(seed, PLANET, cluster, slot);
    const draws = [random.next(), random.next(), random.next(), random.next()];
    return {
      orbit,
      period,
      mass,
      radius,
      initial,
      envelope,
      cluster,
      carried: period < PERIOD_SPAN[0] * DAY,
      seed: mixedOf(seed, BODY, cluster, slot),
      ...stretchedOf({ mass, orbit }, orbits.length === 1 ? null : { heft, critical }, draws),
    };
  });
  return { share, planets, critical, dropped, grounds };
}

export function stretchedOf(
  { mass, orbit }: { mass: number; orbit: number },
  shared: { heft: number; critical: number } | null,
  [first, second, node, lone]: number[],
): Stretched {
  if (shared === null) {
    return {
      stretch: loneStretch(lone),
      lean: 0,
      node: 2 * Math.PI * node,
      bearing: 2 * Math.PI * first,
    };
  }
  const relative = ((mass / shared.heft) * shared.critical) / circularOf({ mass, orbit });
  const room = relative * (2 - relative);
  const [low, high] = first < second ? [first, second] : [second, first];
  const along = Math.sqrt(low * room);
  const across = Math.sqrt((high - low) * room);
  const out = Math.sqrt((1 - high) * room);
  return {
    stretch: Real.hypot(along, across),
    lean: Real.asin(Math.min(1, out)),
    node: 2 * Math.PI * node,
    bearing: Real.atan2(along, across),
  };
}

function momentumOf({ mass, orbit, stretch, lean, node }: Orbiting): number[] {
  const size = mass * Math.sqrt(orbit * (1 - Real.pow(stretch, 2)));
  return [
    size * Real.sin(lean) * Real.sin(node),
    -size * Real.sin(lean) * Real.cos(node),
    size * Real.cos(lean),
  ];
}

export function pairDeficitOf(inner: Orbiting, outer: Orbiting): number {
  const [one, two] = [momentumOf(inner), momentumOf(outer)];
  const whole = Real.hypot(one[0] + two[0], one[1] + two[1], one[2] + two[2]);
  return (circularOf(inner) + circularOf(outer) - whole) / circularOf(outer);
}

export function hillDeficitOf(
  inner: Pick<Orbiting, "mass" | "orbit">,
  outer: Pick<Orbiting, "mass" | "orbit">,
  star: number,
): number {
  const ratio = inner.orbit / outer.orbit;
  const weight = inner.mass / outer.mass;
  const share = (inner.mass + outer.mass) / star;
  const lift = 1 + (LEAN_HILL * Real.pow(share, 2 / 3) * weight) / Real.pow(1 + weight, 2);
  return (
    weight * Math.sqrt(ratio) +
    1 -
    Real.pow(1 + weight, 1.5) * Math.sqrt((ratio / (weight + ratio)) * lift)
  );
}

export function hillStable(one: Orbiting, two: Orbiting, star: number): boolean {
  const [inner, outer] = one.orbit <= two.orbit ? [one, two] : [two, one];
  return pairDeficitOf(inner, outer) < hillDeficitOf(inner, outer, star);
}

function rejectionOf(
  draw: InnerDraw,
  others: Orbiting[],
  star: number,
  edge: number,
): keyof Rejections | null {
  const { planets, critical } = draw;
  if (planets.length === 0) {
    return null;
  }
  if (planets.length > 1 && !(deficitOf(planets) <= critical)) {
    return "own";
  }
  const outermost = planets[planets.length - 1];
  const nearest = others.find(({ orbit }) => orbit > edge);
  if (nearest !== undefined && !hillStable(outermost, nearest, star)) {
    return "nearest";
  }
  const inside = others.filter(({ orbit }) => orbit <= edge);
  if (inside.some((other) => planets.some((planet) => !hillStable(planet, other, star)))) {
    return "inside";
  }
  return null;
}

export function innerAmongOf(
  star: Centre,
  others: Orbiting[],
  world: number,
  zone: number,
  under = Number.POSITIVE_INFINITY,
): Conditioned {
  const seed = innerSeedOf(world, zone);
  const edge = orbitOf(PERIOD_SPAN[1] * DAY, star.mass);
  const sorted = [...others].sort((one, two) => one.orbit - two.orbit);
  const rejected: Rejections = { own: 0, nearest: 0, inside: 0 };
  let first = 0;
  for (let candidate = 0; candidate < TRIES.candidates; candidate++) {
    const whole = drawnOf(star, candidate === 0 ? seed : mixedOf(seed, CANDIDATE, candidate));
    const draw = { ...whole, planets: whole.planets.filter(({ mass }) => mass < under) };
    if (candidate === 0) {
      first = draw.planets.length;
    }
    const rejection = rejectionOf(draw, sorted, star.mass, edge);
    if (rejection === null) {
      return { ...draw, rejected, first, exhausted: false };
    }
    rejected[rejection]++;
  }
  return {
    share: hostShareOf(star),
    planets: [],
    critical: 0,
    dropped: 0,
    grounds: groundsOf(star),
    rejected,
    first,
    exhausted: true,
  };
}

const shapeOf = (sunlit: number) => {
  const { bend, falling, rising } = GIANT_ORBITS;
  return Real.pow(sunlit, falling) * (1 - Real.exp(-Real.pow(sunlit / bend, rising)));
};

const orbitTable = (() => {
  const { from, fit, reach } = GIANT_ORBITS;
  const [low, high] = [Real.log(from), Real.log(reach)];
  const step = (high - low) / ORBIT_STEPS;
  const sums = [0];
  for (let at = 0; at < ORBIT_STEPS; at++) {
    sums.push(sums[at] + step * shapeOf(Real.exp(low + (at + 0.5) * step)));
  }
  const fitted = Math.round((Real.log(fit) - low) / step);
  return { low, step, sums, share: sums[ORBIT_STEPS] / sums[fitted] };
})();

function sunlitShareOf(sunlit: number): number {
  const { low, step, sums } = orbitTable;
  const at = Math.max(0, Math.min(ORBIT_STEPS, (Real.log(sunlit) - low) / step));
  const cell = Math.min(ORBIT_STEPS - 1, Math.floor(at));
  return (sums[cell] + (at - cell) * (sums[cell + 1] - sums[cell])) / sums[ORBIT_STEPS];
}

function sunlitOf(chance: number): number {
  const { low, step, sums } = orbitTable;
  const sought = chance * sums[ORBIT_STEPS];
  const at = Math.max(
    1,
    sums.findIndex((sum) => sum >= sought),
  );
  const part = (sought - sums[at - 1]) / (sums[at] - sums[at - 1]);
  return Real.exp(low + (at - 1 + part) * step);
}

const massLaw = (() => {
  const [least, turn, most] = GIANT_MASSES;
  const fall = MASS_BINS[3] / ((MASS_BINS[0] + MASS_BINS[1] + MASS_BINS[2]) / 3);
  const flat = Real.log(turn / least);
  return { least, turn, most, fall, flat, whole: flat + fall * Real.log(most / turn) };
})();

function giantMassOf(chance: number): number {
  const { least, turn, fall, flat, whole } = massLaw;
  const sought = chance * whole;
  const earths =
    sought <= flat ? least * Real.exp(sought) : turn * Real.exp((sought - flat) / fall);
  return earths * EARTH_MASS;
}

function heavierShareOf(mass: number): number {
  const { least, turn, most, fall, flat, whole } = massLaw;
  const earths = Math.min(most, Math.max(least, mass / EARTH_MASS));
  const below = earths <= turn ? Real.log(earths / least) : flat + fall * Real.log(earths / turn);
  return 1 - below / whole;
}

export function countedShareOf(mass: number, glow: number): number {
  const { low, step, sums } = orbitTable;
  const reach = Math.sqrt(glow / SUN_GLOW) * ASTRONOMICAL_UNIT;
  let share = 0;
  for (let at = 0; at < ORBIT_STEPS; at++) {
    const orbit = Real.exp(low + (at + 0.5) * step) * reach;
    if (orbit >= JOHNSON_COUNT.within * ASTRONOMICAL_UNIT) {
      break;
    }
    const least = (JOHNSON_COUNT.pull * mass) / Math.sqrt((GRAVITY * mass) / orbit);
    share += (sums[at + 1] - sums[at]) * heavierShareOf(least);
  }
  return share / sums[ORBIT_STEPS];
}

const SUN_COUNTED = countedShareOf(SUN_MASS, SUN_GLOW);

export function starFactorOf(suns: number): number {
  const [power] = JOHNSON_POWERS;
  const [middle, width] = WOLTHOFF_BELL;
  return suns <= middle
    ? Real.pow(suns, power)
    : Real.pow(middle, power) * Real.exp(-0.5 * Real.pow((suns - middle) / width, 2));
}

export function giantRateOf(star: Centre): number {
  const [, iron] = JOHNSON_POWERS;
  const counted = Math.max(Number.MIN_VALUE, countedShareOf(star.mass, star.glow));
  return (
    ((GIANTS_A_STAR * orbitTable.share * SUN_COUNTED) / counted) *
    starFactorOf(star.mass / SUN_MASS) *
    Real.pow(10, iron * (star.iron ?? 0)) *
    suppressionOf(star.companion)
  );
}

export function giantGroundsOf(star: Omit<Centre, "glow">): Grounds {
  const suns = star.mass / SUN_MASS;
  const [least, most] = GIANT_FIT.suns;
  const [poor, rich] = GIANT_FIT.iron;
  return {
    star: suns < least || suns > most ? "carried" : suns > WOLTHOFF_BELL[0] ? "contested" : "fit",
    iron: star.iron === undefined || (star.iron >= poor && star.iron <= rich) ? "fit" : "carried",
    companion: groundsOf(star).companion,
  };
}

export function poissonOf(rate: number, chance: number): number {
  let [count, weight] = [0, Real.exp(-rate)];
  let sum = weight;
  while (chance >= sum && weight > 0) {
    count++;
    weight *= rate / count;
    sum += weight;
  }
  return count;
}

const giantSeedOf = (world: number, zone: number) => mixedOf(world ^ LAYER_SALT, zone, GIANTS);

function giantSetOf(seed: number, attempt: number, count: number, star: Centre): Giant[] {
  const reach = Math.sqrt(star.glow / SUN_GLOW) * ASTRONOMICAL_UNIT;
  return Array.from({ length: count }, (_, slot): Giant => {
    const random = streamOf(seed, SET, attempt, slot);
    const [placed, weighed, stretched, turned] = [
      random.next(),
      random.next(),
      random.next(),
      random.next(),
    ];
    const sunlit = sunlitOf(placed);
    return {
      orbit: sunlit * reach,
      mass: giantMassOf(weighed),
      stretch: kippingStretch(stretched),
      lean: 0,
      node: 2 * Math.PI * turned,
      carried: sunlit > GIANT_ORBITS.fit,
      seed: mixedOf(seed, BODY, attempt, slot),
    };
  }).sort((one, two) => one.orbit - two.orbit);
}

function besideOf(giants: Giant[], others: Orbiting[], star: number): boolean {
  const all = [
    ...giants.map((body) => ({ body, giant: true })),
    ...others.map((body) => ({ body, giant: false })),
  ].sort((one, two) => one.body.orbit - two.body.orbit);
  return all
    .slice(1)
    .every(
      (outer, at) => outer.giant === all[at].giant || hillStable(all[at].body, outer.body, star),
    );
}

export function giantsOf(
  star: Centre,
  world: number,
  zone: number,
  others: Orbiting[] = [],
): GiantDraw {
  const seed = giantSeedOf(world, zone);
  const rate = giantRateOf(star);
  const grounds = giantGroundsOf(star);
  let count = poissonOf(rate, streamOf(seed, COUNT).next());
  let [redrawn, crowded, lowered, attempt] = [0, 0, 0, 0];
  while (count > 0) {
    for (let tried = 0; tried < TRIES.giants; tried++, attempt++) {
      const giants = giantSetOf(seed, attempt, count, star);
      if (giants.slice(1).every((outer, at) => hillStable(giants[at], outer, star.mass))) {
        if (besideOf(giants, others, star.mass)) {
          return { rate, giants, redrawn, crowded, lowered, grounds };
        }
        crowded++;
      }
      redrawn++;
    }
    count--;
    lowered++;
  }
  return { rate, giants: [], redrawn, crowded, lowered, grounds };
}

export function giantSourceOf(star: number): GiantSource {
  const suns = star / SUN_MASS;
  const [least, most] = MODULE_SUNS;
  return suns < least ? "layer" : suns > most ? "thinned" : "module";
}

export function wolthoffShareOf(star: Pick<Centre, "mass" | "iron" | "companion">): number {
  const { level, iron } = WOLTHOFF_SHARE;
  const [middle, width] = WOLTHOFF_BELL;
  const suns = star.mass / SUN_MASS;
  return Math.min(
    1,
    level *
      Real.exp(-0.5 * Real.pow((suns - middle) / width, 2)) *
      Real.pow(10, iron * (star.iron ?? 0)) *
      suppressionOf(star.companion),
  );
}

export function wolthoffClassOf(mass: number, orbit: number, star: number): boolean {
  const days = (2 * Math.PI * Math.sqrt(Real.pow(orbit, 3) / (GRAVITY * star))) / DAY;
  const [shortest, longest] = WOLTHOFF_SHARE.days;
  return mass >= WOLTHOFF_SHARE.jupiters * JUPITER_MASS && days >= shortest && days <= longest;
}

const thinnedSeedOf = (world: number, zone: number) => mixedOf(world ^ LAYER_SALT, zone, THINNED);

export interface ClassGiant {
  giant: Giant | null;
  crowded: number;
}

export function classGiantOf(
  star: Centre,
  world: number,
  zone: number,
  others: Orbiting[],
): ClassGiant {
  const seed = thinnedSeedOf(world, zone);
  const reach = Math.sqrt(star.glow / SUN_GLOW) * ASTRONOMICAL_UNIT;
  const [near, far] = WOLTHOFF_SHARE.days.map((days) =>
    sunlitShareOf(orbitOf(days * DAY, star.mass) / reach),
  );
  const heavier = heavierShareOf(WOLTHOFF_SHARE.jupiters * JUPITER_MASS);
  let crowded = 0;
  for (let attempt = 0; attempt < TRIES.giants; attempt++) {
    const random = streamOf(seed, CLASS, attempt);
    const [placed, weighed, stretched, turned] = [
      random.next(),
      random.next(),
      random.next(),
      random.next(),
    ];
    const sunlit = sunlitOf(near + placed * (far - near));
    const giant: Giant = {
      orbit: sunlit * reach,
      mass: giantMassOf(1 - heavier + weighed * heavier),
      stretch: kippingStretch(stretched),
      lean: 0,
      node: 2 * Math.PI * turned,
      carried: sunlit > GIANT_ORBITS.fit,
      seed: mixedOf(seed, BODY, attempt),
    };
    if (besideOf([giant], others, star.mass)) {
      return { giant, crowded };
    }
    crowded++;
  }
  return { giant: null, crowded };
}

export function wantedOf(
  star: Pick<Centre, "mass" | "iron" | "companion">,
  world: number,
  zone: number,
): boolean {
  return streamOf(thinnedSeedOf(world, zone), WANTED).next() < wolthoffShareOf(star);
}

export function diskDrawOf(world: number, zone: number, attempt: number): DiskDraw {
  const random = streamOf(thinnedSeedOf(world, zone), DISK, attempt);
  const [share, spin, luck] = [random.next(), random.next(), random.next()];
  return { share, spin, luck: Math.floor(luck * Real.pow(2, 32)) };
}

const freeEdges = (() => {
  const [least, most] = FREE_SUNS.map((suns) => (suns * SUN_MASS) / EARTH_MASS);
  const [low, high] = [Math.floor(Real.log10(least)) + 1, Math.ceil(Real.log10(most)) - 1];
  const powers = Array.from({ length: high - low + 1 }, (_, at) => Real.pow(10, low + at));
  return [least, ...powers, most].map((earths) => earths * EARTH_MASS);
})();

const freeShapeOf = (mass: number) =>
  Real.pow(mass / (FREE_LAW.pivot * EARTH_MASS), -FREE_LAW.power);

export function freeRateOf(low: number, high: number): number {
  const { level, power } = FREE_LAW;
  return (level / (power * Math.LN10)) * (freeShapeOf(low) - freeShapeOf(high));
}

function freeMassOf(low: number, high: number, chance: number): number {
  const [from, to] = [freeShapeOf(low), freeShapeOf(high)];
  return FREE_LAW.pivot * EARTH_MASS * Real.pow(from - chance * (from - to), -1 / FREE_LAW.power);
}

export function freeDexOf(mass: number, edges: number[]): number {
  const last = edges.length - 1;
  if (!(mass >= edges[0] && mass <= edges[last])) {
    return -1;
  }
  const above = edges.findIndex((edge) => edge > mass);
  return above < 0 ? last - 1 : above - 1;
}

const freeSeedOf = (world: number, zone: number) => mixedOf(world ^ LAYER_SALT, zone, FREE);

export function freeOf(
  world: number,
  zone: number,
  thrown: number[] = [],
  bound: Pick<Orbiting, "mass" | "orbit">[] = [],
): FreeDraw {
  const seed = freeSeedOf(world, zone);
  const edges = freeEdges;
  const present = edges.slice(1).map(() => 0);
  const wide = bound
    .filter(({ orbit }) => orbit > FREE_WIDE * ASTRONOMICAL_UNIT)
    .map(({ mass }) => mass);
  for (const mass of [...thrown, ...wide]) {
    const dex = freeDexOf(mass, edges);
    if (dex >= 0) {
      present[dex]++;
    }
  }
  const wanted = present.map((_, dex) =>
    poissonOf(freeRateOf(edges[dex], edges[dex + 1]), streamOf(seed, COUNT, dex).next()),
  );
  const planets = wanted.flatMap((count, dex) =>
    Array.from(
      { length: Math.max(0, count - present[dex]) },
      (_, at): Free => ({
        mass: freeMassOf(
          edges[dex],
          edges[dex + 1],
          streamOf(seed, MASSES, dex, present[dex] + at).next(),
        ),
        free: true,
      }),
    ),
  );
  return { edges, wanted, present, planets };
}
