import { type Cloud, type Mixture, metalsOf } from "./cloud.ts";
import { lifeIn } from "./metals.ts";
import { midHeatOf, type Shone, warmthOf } from "./midplane.ts";
import { cumulativeOf, deviateOf } from "./normal.ts";
import { lobeOf } from "./pairs.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  DAY,
  GAS_WEIGHT,
  GRAVITY,
  SUN_RADIUS,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import { solidsOf } from "./solids.ts";
import { DRIVE } from "./torque.ts";
import {
  type Around,
  type Fineness,
  HORIZON,
  type Infall,
  type Level,
  type Local,
  levelOf,
  PLAIN,
  SHELTERED,
} from "./viscous.ts";

export { cumulativeOf, deviateOf };

export interface Hearth {
  mass: number;
  glow: (time: number) => number;
  grazing: (time: number) => number;
  xray: (time: number) => number;
  ionizing: (time: number) => number;
  far: (time: number, feed: number) => number;
}

export interface Mate {
  mass: number;
  orbit: number;
  stretch: number;
}

export interface GasDisk {
  readonly mass: number;
  readonly radius: number;
  readonly inner: number;
  readonly rim: number;
  readonly end: number;
  readonly level: Level;
  afresh(): GasDisk;
  shoneAt(time: number): Shone;
  massAt(time: number): number;
  feedAt(time: number): number;
  fallenAt(time: number): number;
  readAt(orbit: number, time: number, place: Local): void;
  stirAt(orbit: number, time: number): number;
  aroundAt(orbit: number, time: number, stretch: number): Around;
  surfaceAt(orbit: number, time: number): number;
  surfaceFallAt(orbit: number, time: number): number;
  flowAt(orbit: number, time: number): number;
  heatAt(orbit: number, time: number): number;
  heatFallAt(orbit: number, time: number): number;
  heightAt(orbit: number, time: number): number;
}

const HELD_TURN = { mean: 0.67617866, spread: 0.3056733, least: 0.77 };
export const TURN = Real.pow(10, HELD_TURN.mean) * DAY;
const LIT = 1e6 * YEAR;
const FALLING = {
  whole: 1.1,
  fading: 0.2e6 * YEAR,
  land: 3 * ASTRONOMICAL_UNIT,
  reach: 37 * ASTRONOMICAL_UNIT,
  loose: 3e-2,
  shining: 0.5,
  size: 2.5 * SUN_RADIUS,
  youngest: 1e4 * YEAR,
};
const ROOM = 2;
const TRUNCATION = {
  shares: [0.1, 0.2, 0.3, 0.4, 0.5],
  reynolds: [4, 5, 6],
  calm: 0.88,
  calmPower: 0.01,
  heavier: {
    scale: [
      [-0.66, -0.72, -0.76, -0.77, -0.78],
      [-0.75, -0.78, -0.8, -0.81, -0.81],
      [-0.78, -0.8, -0.81, -0.82, -0.82],
    ],
    power: [
      [0.84, 0.88, 0.92, 0.95, 0.94],
      [0.68, 0.72, 0.75, 0.78, 0.78],
      [0.56, 0.6, 0.63, 0.66, 0.66],
    ],
  },
  lighter: {
    scale: [
      [-0.81, -0.81, -0.79, -0.8, -0.79],
      [-0.81, -0.82, -0.82, -0.82, -0.81],
      [-0.83, -0.83, -0.83, -0.83, -0.82],
    ],
    power: [
      [0.98, 0.99, 0.97, 0.98, 0.95],
      [0.8, 0.82, 0.81, 0.8, 0.78],
      [0.69, 0.7, 0.69, 0.68, 0.66],
    ],
  },
};

function boundedOf(luck: number, least: number, most: number): number {
  const [low, high] = [cumulativeOf(least), cumulativeOf(most)];
  return deviateOf(low + luck * (high - low));
}

export function heldTurnOf(luck: number): number {
  const { mean, spread, least } = HELD_TURN;
  const deviate = boundedOf(luck, (Real.log10(least) - mean) / spread, Number.POSITIVE_INFINITY);
  return DAY * Real.pow(10, mean + spread * deviate);
}

export function corotationOf(mass: number, turn = TURN): number {
  return Real.cbrt((GRAVITY * mass * turn * turn) / (4 * Math.PI * Math.PI));
}

export function heightOf(heat: number, orbit: number, mass: number): number {
  return Math.sqrt((BOLTZMANN * heat * orbit) / (GAS_WEIGHT * DALTON * GRAVITY * mass));
}

interface Place {
  low: number;
  share: number;
}

function placeOf(nodes: number[], at: number): Place {
  const held = Math.min(Math.max(at, nodes[0]), nodes[nodes.length - 1]);
  const low = Math.min(
    nodes.length - 2,
    nodes.findLastIndex((node) => node <= held),
  );
  return { low, share: (held - nodes[low]) / (nodes[low + 1] - nodes[low]) };
}

function tabledOf(rows: number[][], reynolds: Place, share: Place): number {
  const along = (row: number[]) =>
    row[share.low] + share.share * (row[share.low + 1] - row[share.low]);
  const [low, high] = [along(rows[reynolds.low]), along(rows[reynolds.low + 1])];
  return low + reynolds.share * (high - low);
}

export function tidalOf(mass: number, mate: Mate, heatAt: (orbit: number) => number): number {
  const share = Math.min(mass, mate.mass) / (mass + mate.mass);
  const lobe = mate.orbit * lobeOf(mass / mate.mass);
  const calm = TRUNCATION.calm * Real.pow(share, TRUNCATION.calmPower);
  const still = lobe * calm;
  const height = heightOf(heatAt(still), still, mass);
  const reynolds = placeOf(TRUNCATION.reynolds, -Real.log10(DRIVE.stirring * height * height));
  const shares = placeOf(TRUNCATION.shares, share);
  const side = mass >= mate.mass ? TRUNCATION.heavier : TRUNCATION.lighter;
  const scale = tabledOf(side.scale, reynolds, shares);
  const power = tabledOf(side.power, reynolds, shares);
  return lobe * (scale * Real.pow(mate.stretch, power) + calm);
}

const shoneOf = (star: Pick<Hearth, "glow" | "grazing">, time: number): Shone => ({
  glow: star.glow(time),
  grazing: star.grazing(time),
});

export function infallOf(
  star: Pick<Hearth, "mass" | "glow">,
  cloud: Pick<Cloud, "reach"> & Mixture,
): Infall {
  const { fading } = FALLING;
  const all = Real.expm1(-SHELTERED / fading);
  const land = FALLING.land * (cloud.reach / FALLING.reach);
  const metals = metalsOf(cloud);
  const [half, whole] = [0.5, 1].map((share) => lifeIn(share * star.mass, metals, LIT).glow);
  const steep = Real.log(half / whole) / Real.log(0.5);
  return {
    whole: FALLING.whole * star.mass,
    ends: SHELTERED,
    loose: FALLING.loose,
    fallenBy: (time) => Real.expm1(-Math.min(time, SHELTERED) / fading) / all,
    landing: () => land,
    glow: (mass, feed, time) =>
      star.glow(Math.max(time, FALLING.youngest)) * Real.pow(mass / star.mass, steep) +
      (FALLING.shining * GRAVITY * mass * feed) / FALLING.size,
  };
}

interface Seat {
  inner: number;
  rim: number;
}

function diskOf(
  star: Hearth,
  { inner, rim }: Seat,
  cloud: Pick<Cloud, "crowd" | "reach"> & Mixture,
  finer: Fineness,
): GasDisk {
  const { reach } = cloud;
  const level = levelOf(star, {
    laid: (cells) => new Float64Array(cells.places.length),
    ...(rim > inner ? { infall: infallOf(star, cloud) } : {}),
    light: cloud.crowd.light,
    hidden: SHELTERED,
    inner,
    rim: Math.max(rim, ROOM * inner),
    reach,
    metals: metalsOf(cloud),
    dustAt: (heat) => solidsOf(cloud, heat).dust,
    kept: true,
    finer,
  });
  const place: Local = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  const read = (key: keyof Local) => (orbit: number, time: number) => {
    level.readAt(orbit, time, place);
    return place[key];
  };
  const heatAt = read("heat");
  return {
    get mass() {
      return level.mass;
    },
    radius: Math.min(reach, rim),
    inner,
    rim,
    get end() {
      return level.end;
    },
    level,
    afresh: () => diskOf(star, { inner, rim }, cloud, finer),
    shoneAt: (time) => shoneOf(star, time),
    massAt: level.massAt,
    feedAt: level.feedAt,
    fallenAt: level.fallenAt,
    readAt: level.readAt,
    stirAt: level.stirAt,
    aroundAt: level.aroundAt,
    surfaceAt: read("surface"),
    surfaceFallAt: read("surfaceFall"),
    flowAt: level.flowAt,
    heatAt,
    heatFallAt: read("heatFall"),
    heightAt: (orbit, time) => heightOf(heatAt(orbit, time), orbit, star.mass),
  };
}

export function gasDiskOf(
  star: Hearth,
  cloud: Pick<Cloud, "reach" | "crowd"> & Mixture,
  spin: number,
  mate: Mate | null = null,
  hole = 0,
  finer = PLAIN,
): GasDisk {
  const metals = metalsOf(cloud);
  const shone = shoneOf(star, LIT);
  const lit = (orbit: number) =>
    midHeatOf(warmthOf(star.mass, metals, DRIVE.warming, orbit), shone, 0);
  const rim = mate === null ? Number.POSITIVE_INFINITY : tidalOf(star.mass, mate, lit);
  const inner = Math.max(hole, corotationOf(star.mass, heldTurnOf(spin)));
  const disk = diskOf(star, { inner, rim }, cloud, finer);
  disk.level.advance(HORIZON);
  return disk;
}
