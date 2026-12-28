import { sightOf } from "../census/sight.ts";
import { type Cloud, cloudOf, metalsOf } from "../src/cloud.ts";
import { type Planet, sizeOf } from "../src/encounters.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn, stagesIn } from "../src/metals.ts";
import { type GasDisk, gasDiskOf, type Mate } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  GRAVITY,
  HOUR,
  SUN_MASS,
  SUN_RADIUS,
  starSpan,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import type { Pieces } from "../src/swarm.ts";
import { type Ties, tieLook, untied } from "./tie.ts";

export interface Kept {
  mass: number;
  orbit: number;
  stretch: number;
  size: number;
  fluid?: boolean;
}

export interface Seen {
  counts: number[];
  singles: [number, number];
  multis: [number, number];
  ratios: [number, number][];
  apart: [number, number][];
  heavier: [number, number];
  found: [number, number, number];
  leans: number[];
  ties: Ties;
}

export interface Conditioning {
  rejected: number[];
  emptied: boolean;
  exhausted: boolean;
  giants?: { count: number; redrawn: number; crowded: number; lowered: number };
}

export interface Freed {
  edges: number[];
  wanted: number[];
  added: number[];
}

export interface Ledger extends Pieces {
  dust: number;
  laid: number;
  pebbles: number;
  drained: number;
  thrown: number;
}

export interface Flaw {
  mass: number;
  orbit: number;
  error: string;
}

export interface Read {
  bodies: Kept[];
  seen: Seen;
  flaws: Flaw[];
}

export interface Disk {
  iron: number;
  cost: number;
  formed: Kept[];
  fell: number;
  bodies: Kept[];
  ejected: Kept[];
  fallen: Kept[];
  drawn: (Kept & { time: number })[];
  joined: number;
  events: number;
  unsettled: number;
  numberless: number;
  uncrossed?: number;
  unstirred?: number;
  excess: number;
  solids?: Ledger;
  cut: boolean;
  crossed: number | undefined;
  chain: number | undefined;
  broken: number | undefined;
  seen: Seen;
  conditioned?: Conditioning;
  free?: Freed;
  read?: Read;
}

export type Looked = Pick<Planet, "solids" | "gas" | "orbit" | "stretch" | "tilt"> & {
  node?: number;
  radius?: number;
};

export const numberlessIn = (bodies: Looked[]): number =>
  bodies.filter(
    ({ solids, gas, orbit, stretch, tilt }) =>
      ![solids, gas, orbit, stretch, tilt].every(Number.isFinite),
  ).length;

export const numberlessOver = (
  formed: Pick<Looked, "solids" | "gas" | "orbit">[],
  after: Looked[],
): number =>
  Math.max(
    numberlessIn(
      formed.map(({ solids, gas, orbit }) => ({ solids, gas, orbit, stretch: 0, tilt: 0 })),
    ),
    numberlessIn(after),
  );

export interface Sun {
  cloud: Cloud;
  metals: number;
  gas: GasDisk;
}

export interface Host {
  mass: number;
  age: number;
  count: number;
  looked: boolean;
  stage?: number;
}

export const DISKS = 4000;
const STAGE_MIDDLE = 0.5;
export const AGE = 5e9 * YEAR;
export const SUN: Host = { mass: SUN_MASS, age: AGE, count: DISKS, looked: true };

export function hostOf(suns: number, count: number): Host {
  const mass = suns * SUN_MASS;
  return {
    mass,
    age: AGE * Math.min(1, starSpan(mass) / starSpan(SUN_MASS)),
    count,
    looked: false,
  };
}

export function stagedOf(suns: number, stage: number, count: number): Host {
  return { ...hostOf(suns, count), stage };
}

export function hostAgeOf(seed: number, host: Host): number {
  if (host.stage === undefined) {
    return host.age;
  }
  const ends = stagesIn(host.mass, metalsOf(cloudOf(seed + 1)));
  const from = host.stage === 0 ? 0 : ends[host.stage - 1];
  return from + STAGE_MIDDLE * (ends[host.stage] - from);
}
export const FABRYCKY = [1409, 243, 85, 28, 8, 1];

const GLOW_STEPS = 400;
const SPIN_SALT = 0x5a827999;
const NODE_SALT = 0x6ed9eba1;
const SEEN = { most: 6000, looks: 2000 };
const KEPLER = {
  noise: 126.9e-6,
  trial: 6 * HOUR,
  first: (16 / 12) * YEAR,
  whole: (47 / 12) * YEAR,
  transits: 3,
};
const VETTED = [
  { from: 3, shape: 33.3884, scale: 0.264472, most: 0.699093 },
  { from: 4, shape: 32.886, scale: 0.269577, most: 0.768366 },
  { from: 5, shape: 31.5196, scale: 0.282741, most: 0.833673 },
  { from: 6, shape: 30.9919, scale: 0.286979, most: 0.859865 },
  { from: 7, shape: 30.1906, scale: 0.294688, most: 0.875042 },
  { from: 10, shape: 31.6342, scale: 0.279425, most: 0.886144 },
  { from: 19, shape: 32.6448, scale: 0.268898, most: 0.889724 },
  { from: 37, shape: 27.8185, scale: 0.32432, most: 0.945075 },
];
const LANCZOS = [
  0.9999999999998099, 676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406,
  12.507343278686905, -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7,
];
const GAMMA = { terms: 500, close: 1e-15, least: 1e-300 };

const heftOf = (planet: Looked) => planet.solids + planet.gas;
const radiusOf = (planet: Looked) => planet.radius ?? sizeOf(heftOf(planet), planet.gas);

export function keptOf(planet: Looked): Kept {
  return {
    mass: heftOf(planet) / EARTH_MASS,
    orbit: planet.orbit / ASTRONOMICAL_UNIT,
    stretch: planet.stretch,
    size: radiusOf(planet) / EARTH_RADIUS,
  };
}

const normalOf = (tilt: number, node: number) => [
  Math.sin(tilt) * Math.sin(node),
  -Math.sin(tilt) * Math.cos(node),
  Math.cos(tilt),
];

const leanAlong = (view: number[], normal: number[]) =>
  Math.sqrt(
    Math.max(0, 1 - (view[0] * normal[0] + view[1] * normal[1] + view[2] * normal[2]) ** 2),
  );

function logGammaOf(value: number): number {
  const shifted = value - 1;
  let sum = LANCZOS[0];
  for (let index = 1; index < LANCZOS.length; index++) {
    sum += LANCZOS[index] / (shifted + index);
  }
  const far = shifted + LANCZOS.length - 1.5;
  return 0.5 * Math.log(2 * Math.PI) + (shifted + 0.5) * Math.log(far) - far + Math.log(sum);
}

export function gammaShareOf(shape: number, value: number): number {
  if (!(value > 0)) {
    return 0;
  }
  const front = Math.exp(shape * Math.log(value) - value - logGammaOf(shape));
  if (value < shape + 1) {
    let term = 1 / shape;
    let sum = term;
    for (let step = 1; step < GAMMA.terms && term > sum * GAMMA.close; step++) {
      term *= value / (shape + step);
      sum += term;
    }
    return Math.min(1, front * sum);
  }
  let base = value + 1 - shape;
  let ahead = 1 / GAMMA.least;
  let behind = 1 / base;
  let fraction = behind;
  for (let step = 1; step < GAMMA.terms; step++) {
    const part = -step * (step - shape);
    base += 2;
    behind = part * behind + base;
    behind = Math.abs(behind) < GAMMA.least ? 1 / GAMMA.least : 1 / behind;
    ahead = base + part / ahead;
    ahead = Math.abs(ahead) < GAMMA.least ? GAMMA.least : ahead;
    fraction *= behind * ahead;
    if (Math.abs(behind * ahead - 1) < GAMMA.close) {
      break;
    }
  }
  return Math.max(0, 1 - front * fraction);
}

export function foundOf(depth: number, period: number, orbit: number, span: number): number {
  const transits = span / period;
  const whole = Math.floor(transits);
  if (whole < KEPLER.transits) {
    return 0;
  }
  const lasting = (SUN_RADIUS * period) / (Math.PI * orbit);
  const signal = (depth * Math.sqrt((transits * lasting) / KEPLER.trial)) / KEPLER.noise;
  const vetted = VETTED.findLast(({ from }) => whole >= from) ?? VETTED[0];
  return vetted.most * gammaShareOf(vetted.shape, signal / vetted.scale);
}

export function unseen(): Seen {
  return {
    counts: Array.from({ length: FABRYCKY.length }, () => 0),
    singles: [0, 0],
    multis: [0, 0],
    ratios: [],
    apart: [],
    heavier: [0, 0],
    found: [0, 0, 0],
    leans: [],
    ties: untied(),
  };
}

export function seenOf(bodies: Looked[], seed: number): Seen {
  const random = createRandom(seed + 7);
  const near = bodies.flatMap((planet, at) => {
    const period = 2 * Math.PI * Math.sqrt(planet.orbit ** 3 / (GRAVITY * SUN_MASS));
    if (heftOf(planet) > SEEN.most * EARTH_MASS || period * KEPLER.transits > KEPLER.whole) {
      return [];
    }
    const depth = (radiusOf(planet) / SUN_RADIUS) ** 2;
    return [
      {
        planet,
        at,
        first: foundOf(depth, period, planet.orbit, KEPLER.first),
        whole: foundOf(depth, period, planet.orbit, KEPLER.whole),
      },
    ];
  });
  const normals = near.map(({ planet }) => {
    const drawn = 2 * Math.PI * random.next();
    return normalOf(planet.tilt, planet.node ?? drawn);
  });
  const nodes = createRandom((seed + 1) ^ NODE_SALT);
  const wholes = bodies.map((planet, at) => {
    const index = near.findIndex((one) => one.at === at);
    return index >= 0
      ? normals[index]
      : normalOf(planet.tilt, planet.node ?? 2 * Math.PI * nodes.next());
  });
  const kept = bodies.map(keptOf);
  const sight = sightOf(seed);
  const seen = unseen();
  seen.leans = wholes.map((normal) => leanAlong([sight.x, sight.y, sight.z], normal));
  const share = 1 / SEEN.looks;
  for (let look = 0; look < SEEN.looks; look++) {
    const z = 2 * random.next() - 1;
    const turn = 2 * Math.PI * random.next();
    const side = Math.sqrt(1 - z * z);
    const view = [side * Math.cos(turn), side * Math.sin(turn), z];
    const crossing = near.filter(
      ({ planet }, index) =>
        Math.abs(
          view[0] * normals[index][0] + view[1] * normals[index][1] + view[2] * normals[index][2],
        ) <
        SUN_RADIUS / planet.orbit,
    );
    if (crossing.length === 0) {
      continue;
    }
    const draws = crossing.map(() => random.next());
    const early = crossing.filter((_, index) => draws[index] < crossing[index].first);
    const late = crossing.filter((_, index) => draws[index] < crossing[index].whole);
    tieLook(
      seen.ties,
      kept,
      (at) => leanAlong(view, wholes[at]),
      late.map(({ at }) => at),
      share,
    );
    seen.found[0] += share * crossing.length;
    seen.found[1] += share * early.length;
    seen.found[2] += share * late.length;
    if (early.length > 0) {
      seen.counts[Math.min(early.length, FABRYCKY.length) - 1] += share;
    }
    for (let index = 0; index < early.length - 1; index++) {
      const [inner, outer] = [early[index].planet, early[index + 1].planet];
      seen.ratios.push([(outer.orbit / inner.orbit) ** 1.5, share]);
    }
    const tally = late.length === 1 ? seen.singles : seen.multis;
    for (const { planet } of late) {
      tally[0] += share * planet.stretch;
      tally[1] += share;
    }
    for (let index = 0; index < late.length - 1; index++) {
      const [inner, outer] = [late[index].planet, late[index + 1].planet];
      const hill =
        Math.cbrt((heftOf(inner) + heftOf(outer)) / (3 * SUN_MASS)) *
        ((inner.orbit + outer.orbit) / 2);
      seen.apart.push([(outer.orbit - inner.orbit) / hill, share]);
      seen.heavier[0] += radiusOf(outer) > radiusOf(inner) ? share : 0;
      seen.heavier[1] += share;
    }
  }
  const merged = (pairs: [number, number][]) => {
    const bins = new Map<number, number>();
    for (const [value, weight] of pairs) {
      const key = Math.round(value * 1000) / 1000;
      bins.set(key, (bins.get(key) ?? 0) + weight);
    }
    return [...bins.entries()];
  };
  seen.ratios = merged(seen.ratios);
  seen.apart = merged(seen.apart);
  return seen;
}

export function ironsOf(count: number): number[] {
  return Array.from({ length: count }, (_, seed) => cloudOf(seed + 1).iron);
}

export function sunOf(seed: number, host: Host = SUN, mate: Mate | null = null): Sun {
  const cloud = cloudOf(seed + 1);
  const metals = metalsOf(cloud);
  const glows = new Map<number, number>();
  const glow = (time: number) => {
    const key = Math.round(Math.log(Math.max(time, 1e4 * YEAR)) * GLOW_STEPS);
    const known = glows.get(key);
    if (known !== undefined) {
      return known;
    }
    const shining = lifeIn(host.mass, metals, Math.exp(key / GLOW_STEPS)).glow;
    glows.set(key, shining);
    return shining;
  };
  const gas = gasDiskOf(
    { mass: host.mass, glow, ...loneWindingOf(host.mass, metals) },
    cloud,
    createRandom((seed + 1) ^ SPIN_SALT).next(),
    mate,
  );
  return { cloud, metals, gas };
}
