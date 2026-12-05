import { DAY, EARTH_MASS, EARTH_RADIUS, GRAVITY } from "./physics.ts";
import { touching } from "./planets.ts";
import { createRandom, type Random } from "./random.ts";

export const LAYER_SALT = 0x2b7e1516;
export const SHARE_LINE = [0.9, 0.81, 0.88];
export const CLUSTERS = Math.exp(-0.82);
export const PLANETS = Math.exp(0.81);
export const CLUSTERS_MOST = 10;
export const PLANETS_MOST = 15;
export const MASS_SPREAD = [0.48, 1.77, 0.37];
export const MASS_SPAN = [0.1, 1000];
export const RADIUS_LAW = [1.8, 20, 0.09, 0.5, 0.37, 0.3];
export const RADIUS_SPAN = [0.5, 10];
export const BREAK_STEEPNESS = 5;
export const PERIOD_SPAN = [3, 300];
export const CARRIED_LEAST = 0.5;
export const PERIOD_POWER = 0.17;
export const PERIOD_SPREAD = 0.25;
export const HILL_APART = 10;
export const OVERLAP = [1.46, 2 / 7];
export const OVERLAP_REACH = 0.80199;
export const LONE_STRETCH = 0.25;
export const TRIES = { masses: 10, spacing: 1000, scale: 100, candidates: 100 };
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
const LEAN_HILL = 3 ** (4 / 3);

export interface Inner {
  orbit: number;
  period: number;
  mass: number;
  radius: number;
  stretch: number;
  lean: number;
  node: number;
  bearing: number;
  cluster: number;
  carried: boolean;
}

export interface InnerDraw {
  share: number;
  planets: Inner[];
  critical: number;
  dropped: number;
}

export interface Orbiting {
  mass: number;
  orbit: number;
  stretch: number;
  lean: number;
  node: number;
}

export interface Rejections {
  own: number;
  nearest: number;
  inside: number;
}

export interface Conditioned extends InnerDraw {
  rejected: Rejections;
  first: number;
  exhausted: boolean;
}

interface Paced {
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
  return Math.sqrt(-2 * Math.log(one)) * Math.cos(2 * Math.PI * two);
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
  const blend = 1 / (1 + Math.exp(-BREAK_STEEPNESS * (Math.log(mass) - Math.log(bend))));
  const middle =
    (1 - blend) * norm * mass ** low + blend * norm * bend ** (low - high) * mass ** high;
  const spread = (1 - blend) * lowSpread + blend * highSpread;
  return middle * (1 + spread * normalOf(random));
}

function massesOf(seed: number, cluster: number, count: number): Sized[] | null {
  const [level, spread, within] = MASS_SPREAD;
  for (let attempt = 0; attempt < TRIES.masses; attempt++) {
    const random = streamOf(seed, MASSES, cluster, attempt);
    const middle = level + spread * normalOf(random);
    const masses = Array.from({ length: count }, () =>
      Math.exp(middle + within * normalOf(random)),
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
  const ratio = (inner.period / outer.period) ** (2 / 3);
  const hill = ((1 + ratio) / 2) * Math.cbrt((inner.mass + outer.mass) / (3 * star));
  return (1 - ratio) / hill;
}

export function overlapOf(inner: Paced, outer: Paced, star: number): number {
  const [scale, power] = OVERLAP;
  return 1 - scale * ((inner.mass + outer.mass) / star) ** power;
}

function spaced(planets: Paced[], star: number): boolean {
  return planets
    .slice(1)
    .every(
      (outer, at) =>
        apartOf(planets[at], outer, star) >= HILL_APART &&
        (planets[at].period / outer.period) ** (2 / 3) < overlapOf(planets[at], outer, star),
    );
}

function unscaledOf(seed: number, cluster: number, sized: Sized[], star: number) {
  const masses = sized.map(({ mass }) => mass);
  const count = masses.length;
  if (count === 1) {
    return [1];
  }
  const reach = 0.5 * Math.log(PERIOD_SPAN[1] / PERIOD_SPAN[0]);
  const spread = count * PERIOD_SPREAD;
  for (let attempt = 0; attempt < TRIES.spacing; attempt++) {
    const random = streamOf(seed, SPACING, cluster, attempt);
    const periods = masses
      .map(() => {
        let drawn = spread * normalOf(random);
        while (Math.abs(drawn) > reach) {
          drawn = spread * normalOf(random);
        }
        return Math.exp(drawn);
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
    const scale = (least ** power + chance * (most ** power - least ** power)) ** (1 / power);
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
  const ratio = (inner.period / outer.period) ** (2 / 3);
  const reach = (inner.mass + outer.mass) / star;
  const room = 1 - ratio;
  const gap =
    (3 ** 4 * room ** 5) / (2 ** 9 * OVERLAP_REACH * reach) -
    (32 * OVERLAP_REACH * reach) / (9 * room ** 2);
  const weight = (inner.mass / outer.mass) * Math.sqrt(ratio);
  return ratio < overlapOf(inner, outer, star) ? (gap ** 2 * weight) / (2 + 2 * weight) : 0;
}

const orbitOf = (period: number, star: number) =>
  Math.cbrt((GRAVITY * star * period ** 2) / (4 * Math.PI ** 2));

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
      sum + circularOf(planet) * (1 - Math.sqrt(1 - planet.stretch ** 2) * Math.cos(planet.lean)),
    0,
  );
}

function loneStretch(chance: number): number {
  const tail = 1 - Math.exp(-1 / (2 * LONE_STRETCH ** 2));
  return LONE_STRETCH * Math.sqrt(-2 * Math.log(1 - chance * tail));
}

const innerSeedOf = (world: number, zone: number) => mixedOf(world ^ LAYER_SALT, zone, INNER);

export function innerOf(
  star: { mass: number; heat: number },
  world: number,
  zone: number,
): InnerDraw {
  return drawnOf(star, innerSeedOf(world, zone));
}

function drawnOf(star: { mass: number; heat: number }, seed: number): InnerDraw {
  const share = shareOf(star.heat);
  const system = streamOf(seed, SYSTEM);
  const hosts = system.next() < share;
  const clusters = countOf(CLUSTERS, CLUSTERS_MOST, system.next());
  if (!hosts) {
    return { share, planets: [], critical: 0, dropped: 0 };
  }
  let laid: Drawn[] = [];
  let dropped = 0;
  for (let cluster = 0; cluster < clusters; cluster++) {
    const count = countOf(PLANETS, PLANETS_MOST, streamOf(seed, CLUSTER, cluster).next());
    const sized = massesOf(seed, cluster, count);
    const unscaled = sized === null ? null : unscaledOf(seed, cluster, sized, star.mass);
    const placed =
      sized === null || unscaled === null
        ? null
        : scaledOf(seed, cluster, unscaled, sized, laid, star.mass);
    if (placed === null) {
      dropped++;
    } else {
      laid = placed;
    }
  }
  if (laid.length === 0) {
    return { share, planets: [], critical: 0, dropped };
  }
  const orbits = laid.map(({ period, mass }) => ({
    period,
    mass,
    orbit: orbitOf(period, star.mass),
  }));
  const critical = orbits.length > 1 ? criticalOf(orbits, star.mass) : 0;
  const heft = orbits.reduce((sum, { mass }) => sum + mass, 0);
  const planets = laid.map(({ cluster, slot, radius }, at): Inner => {
    const { period, mass, orbit } = orbits[at];
    const [first, second, node, lone] = (() => {
      const random = streamOf(seed, PLANET, cluster, slot);
      return [random.next(), random.next(), random.next(), random.next()];
    })();
    const base = {
      orbit,
      period,
      mass,
      radius,
      cluster,
      carried: period < PERIOD_SPAN[0] * DAY,
    };
    if (orbits.length === 1) {
      return {
        ...base,
        stretch: loneStretch(lone),
        lean: 0,
        node: 2 * Math.PI * node,
        bearing: 2 * Math.PI * first,
      };
    }
    const relative = ((mass / heft) * critical) / circularOf({ mass, orbit });
    const room = relative * (2 - relative);
    const [low, high] = first < second ? [first, second] : [second, first];
    const along = Math.sqrt(low * room);
    const across = Math.sqrt((high - low) * room);
    const out = Math.sqrt((1 - high) * room);
    return {
      ...base,
      stretch: Math.hypot(along, across),
      lean: Math.asin(Math.min(1, out)),
      node: 2 * Math.PI * node,
      bearing: Math.atan2(along, across),
    };
  });
  return { share, planets, critical, dropped };
}

function momentumOf({ mass, orbit, stretch, lean, node }: Orbiting): number[] {
  const size = mass * Math.sqrt(orbit * (1 - stretch ** 2));
  return [
    size * Math.sin(lean) * Math.sin(node),
    -size * Math.sin(lean) * Math.cos(node),
    size * Math.cos(lean),
  ];
}

export function pairDeficitOf(inner: Orbiting, outer: Orbiting): number {
  const [one, two] = [momentumOf(inner), momentumOf(outer)];
  const whole = Math.hypot(one[0] + two[0], one[1] + two[1], one[2] + two[2]);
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
  const lift = 1 + (LEAN_HILL * share ** (2 / 3) * weight) / (1 + weight) ** 2;
  return (
    weight * Math.sqrt(ratio) +
    1 -
    (1 + weight) ** 1.5 * Math.sqrt((ratio / (weight + ratio)) * lift)
  );
}

export function hillStable(one: Orbiting, two: Orbiting, star: number): boolean {
  const [inner, outer] = one.orbit <= two.orbit ? [one, two] : [two, one];
  return pairDeficitOf(inner, outer) < hillDeficitOf(inner, outer, star);
}

function rejectionOf(
  draw: InnerDraw,
  giants: Orbiting[],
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
  const nearest = giants.find(({ orbit }) => orbit > edge);
  if (nearest !== undefined && !hillStable(outermost, nearest, star)) {
    return "nearest";
  }
  const inside = giants.filter(({ orbit }) => orbit <= edge);
  if (inside.some((giant) => planets.some((planet) => !hillStable(planet, giant, star)))) {
    return "inside";
  }
  return null;
}

export function innerAmongOf(
  star: { mass: number; heat: number },
  giants: Orbiting[],
  world: number,
  zone: number,
): Conditioned {
  const seed = innerSeedOf(world, zone);
  const edge = orbitOf(PERIOD_SPAN[1] * DAY, star.mass);
  const sorted = [...giants].sort((one, two) => one.orbit - two.orbit);
  const rejected: Rejections = { own: 0, nearest: 0, inside: 0 };
  let first = 0;
  for (let candidate = 0; candidate < TRIES.candidates; candidate++) {
    const draw = drawnOf(star, candidate === 0 ? seed : mixedOf(seed, CANDIDATE, candidate));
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
    share: shareOf(star.heat),
    planets: [],
    critical: 0,
    dropped: 0,
    rejected,
    first,
    exhausted: true,
  };
}
