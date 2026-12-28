import { bell, type Mixture } from "./cloud.ts";
import { TURBULENCE } from "./disks.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  SUN_MASS,
  YEAR,
} from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import { solidsOf } from "./solids.ts";
import { DRIVE } from "./torque.ts";
import { type Level, type Local, landedIn } from "./viscous.ts";

export interface Traps {
  share: number;
  apart: number;
  turns: number;
  sprung: number;
  stokes: number;
  steep: number;
}

export interface Grains {
  breaking: number;
  unlike: number;
  broken: number;
  drifting: number;
  large: { broken: number; drifting: number };
  bulk: { icy: number; rocky: number };
  fresh: number;
}

export interface Gap {
  hour: number;
  ring: number;
  mass: number;
}

export interface DustSetup {
  traps?: Traps;
  grains?: Grains;
  gap?: Gap;
  clumping?: Clumping;
  stirring?: number;
  finer?: { cells: number; steps: number };
}

export interface Stop {
  orbit: number;
  share: number;
  isolated: boolean;
  sweeping?: number;
}

export interface Dip {
  left: number;
  fall: number;
}

export interface Books {
  landed: number;
  fallen: number;
  beyond: number;
  taken: number;
  turned: number;
  blown: number;
}

export interface Made {
  mass: number;
  water: number;
  cold: number;
  heat: number;
  body: number;
}

export interface Grown {
  solid: number;
  largest: number;
  steep: 3.5 | 2.5;
}

export interface Dust {
  readonly time: number;
  readonly books: Readonly<Books>;
  readonly far: number;
  advance(until: number, stops?: Stop[]): number[];
  held(): number;
  solidAt(orbit: number): number;
  stokesAt(orbit: number): number;
  grainsAt(orbit: number): Grown;
  dipAt(orbit: number, height: number): Dip | undefined;
  madeIn(near: number, far: number): Made;
  iceAt(orbit: number): number;
}

export const TRAPS: Traps = {
  share: 0.05,
  apart: 5,
  turns: 100,
  sprung: 1600,
  stokes: 0.005,
  steep: 12 / Math.LN10,
};
export const GRAINS: Grains = {
  breaking: 2,
  unlike: 0.3,
  broken: 0.37,
  drifting: 0.55,
  large: { broken: 0.75, drifting: 0.97 },
  bulk: { icy: 1000, rocky: 3000 },
  fresh: 1e-6,
};
export const GAPS = {
  share: 0.65,
  rings: { middle: 35 * ASTRONOMICAL_UNIT, steep: 1.25, wide: 0.55 },
  hours: [0.1e6 * YEAR, 0.4e6 * YEAR],
  masses: [150 * EARTH_MASS, 1050 * EARTH_MASS],
  deep: 0.04,
  wall: { steep: 4, foot: 0.32 },
};
const SETTLED = 6;
const GAP_SALT = 0x1f83d9ab;
const RINGED_SALT = 0x5be0cd19;
const SHAKEN = { everyWay: 2.6, least: 1e-3 };

export function neededAt(stokes: number, stirred: number): number {
  const size = Real.log10(stokes);
  const shaken = Real.log10(Math.max(SHAKEN.everyWay * stirred, SHAKEN.least * stokes));
  return Real.pow(10, (0.15 * shaken - 0.24 * size + 1.18) * shaken - 1.48 * size);
}

export interface Clumping {
  pace: number;
  least: number;
  most: number;
  neededAt: (stokes: number, stirred: number) => number;
  massOf: (gas: number, thick: number, height: number, turn: number) => number;
}

const CLUMP = { mass: 5e-5, dust: 0.02 };

export function clumpOf(gas: number, thick: number, height: number, turn: number): number {
  const dense = gas / (Math.sqrt(2 * Math.PI) * height);
  const pull = (4 * Math.PI * GRAVITY * dense) / (turn * turn);
  const share = CLUMP.mass * Math.sqrt((thick / CLUMP.dust) * Math.PI * pull);
  return share * dense * height * height * height;
}

export const CLUMPING: Clumping = {
  pace: 0.1,
  least: 0.01,
  most: 1,
  neededAt,
  massOf: clumpOf,
};
export const MIXED = 10;
const WIND_BASE = 4;
const CALM = 1.01;
const VAPOUR = { level: 28.868, slope: 6132.9, weight: 18.015 };
const ROCK = { heats: [1400, 1000], steep: 40 };
const COLD = 47;
const READ_AT = { rock: 700, dry: 200, wet: 100, cold: 25 };
export const KINDS = ["enduring", "yielding", "water", "cold"] as const;
const [WATER, ICES] = [KINDS.indexOf("water"), KINDS.indexOf("cold")];
const GRID = { far: 400 * ASTRONOMICAL_UNIT, reaches: 10 };
const STEP = { share: 0.01, first: 100 * YEAR, last: 1.3 };
const TRACE = 1e-6;
const STEEP_LEAST = 0.1;
const STEEP_PLAIN = 2.75;
const EXPONENT_MOST = 50;
const EVEN = 1e-6;
const CARRIED = 1.5;
const PASSING = { from: -5, stride: 0.02, count: 800 };
const CELLS = 2;

export function gapOf(star: number, luck: number): Gap {
  const random = createRandom(luck ^ GAP_SALT);
  const between = ([least, most]: number[]) => least + (most - least) * random.next();
  const { middle, steep, wide } = GAPS.rings;
  return {
    hour: between(GAPS.hours),
    mass: between(GAPS.masses),
    ring: middle * Real.pow(star / SUN_MASS, steep) * Real.pow(10, wide * bell(random)),
  };
}

export function drawnGapOf(star: number, luck: number): Gap | undefined {
  return createRandom(luck ^ RINGED_SALT).next() < GAPS.share ? gapOf(star, luck) : undefined;
}

function widthOf(ratio: number, height: number, stirring: number): number {
  return (ratio * ratio) / (height * height * height * stirring);
}

export function wallOf(ratio: number, height: number, stirring: number): number {
  const wide = widthOf(ratio, height, stirring);
  return ((1 + GAPS.wall.foot) / GAPS.wall.steep) * Math.sqrt(Math.sqrt(wide));
}

export function gappedOf(ratio: number, height: number, stirring: number) {
  const wide = widthOf(ratio, height, stirring);
  const floor = 1 / (1 + (GAPS.deep * wide) / (height * height));
  const steep = GAPS.wall.steep / Math.sqrt(Math.sqrt(wide));
  return (apart: number) => Math.max(floor, Math.min(1, steep * Math.abs(apart) - GAPS.wall.foot));
}

function againstOf(steep: number): number {
  if (Math.abs(steep) > EXPONENT_MOST) {
    return Math.max(0, -steep);
  }
  return Math.abs(steep) < EVEN ? 1 - steep / 2 : steep / Real.expm1(steep);
}

export function sharesOf(cloud: Mixture): number[] {
  const dustAt = (heat: number) => solidsOf(cloud, heat).dust;
  const rock = dustAt(READ_AT.rock);
  const wet = dustAt(READ_AT.wet);
  return [rock / 2, rock / 2, wet - dustAt(READ_AT.dry), dustAt(READ_AT.cold) - wet];
}

const squaredSoundOf = (heat: number) => (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);

export function vapourMostOf(heat: number, turn: number): number {
  const pressure = Real.exp(VAPOUR.level - VAPOUR.slope / heat);
  const density = (pressure * VAPOUR.weight * DALTON) / (BOLTZMANN * heat);
  return (density * Math.sqrt(2 * Math.PI) * Math.sqrt(squaredSoundOf(heat))) / turn;
}

export function entrainedOf(flux: number, pull: number, squared: number, load: number): number {
  const lifted = ((Math.PI / 2) * Math.sqrt((8 / Math.PI) * squared) * flux) / pull;
  return lifted < load ? Math.sqrt(lifted / load) : 1;
}

export function basePullOf(star: number, orbit: number, height: number): number {
  const base = WIND_BASE * height;
  const across = 1 + base * base;
  return (GRAVITY * star * base) / (orbit * orbit * across * Math.sqrt(across));
}

export function passingOf({
  stokes,
  steep,
}: Pick<Traps, "stokes" | "steep">): (top: number) => number {
  if (steep === Number.POSITIVE_INFINITY) {
    return (top) => (top > stokes ? 1 - Real.pow(stokes / top, CARRIED) : 0);
  }
  const { from, stride, count } = PASSING;
  const shares = new Float64Array(count);
  let passed = Real.exp((CARRIED + steep) * from) / (CARRIED + steep);
  for (let index = 0; index < count; index++) {
    const at = from + index * stride;
    const middle = at + stride / 2;
    shares[index] = (CARRIED * passed) / Real.exp(CARRIED * at);
    passed += (stride * Real.exp(CARRIED * middle)) / (1 + Real.exp(-steep * middle));
  }
  return (top) => {
    const at = top > 0 ? (Real.log(top / stokes) - from) / stride : -1;
    const low = Math.min(Math.floor(at), count - 2);
    return low < 0 ? 0 : shares[low] + Math.min(1, at - low) * (shares[low + 1] - shares[low]);
  };
}

export function dustOf(
  level: Level,
  star: number,
  shares: number[],
  {
    traps = TRAPS,
    grains = GRAINS,
    gap,
    clumping = CLUMPING,
    stirring = TURBULENCE,
    finer,
  }: DustSetup = {},
): Dust {
  const { infall } = level;
  const { inner, outer, open } = level.cells;
  const stride = level.cells.stride / (CELLS * (finer?.cells ?? 1));
  const pace = STEP.share / (finer?.steps ?? 1);
  const count = Math.round(Real.log(Math.max(GRID.far / inner, GRID.reaches)) / stride);
  const row = () => new Float64Array(count);
  const line = () => new Float64Array(count + 1);
  const edges = line().map((_, edge) => inner * Real.exp(edge * stride));
  const places = row().map((_, cell) => Math.sqrt(edges[cell] * edges[cell + 1]));
  const squares = row().map(
    (_, cell) => edges[cell + 1] * edges[cell + 1] - edges[cell] * edges[cell],
  );
  const areas = squares.map((square) => Math.PI * square);
  const beyond = places.findIndex((orbit) => orbit > outer);
  const rim = open || beyond < 0 ? count + 1 : beyond;
  const turnAt = (orbit: number) => Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const turns = places.map(turnAt);
  const edgeTurns = edges.map(turnAt);
  const joiningOf = passingOf(traps);

  const laid = KINDS.map(row);
  const made = KINDS.map(row);
  const frozen = KINDS.map(row);
  const [heat, gas, solid, stokes, tops, whole, warmth, bodies] = Array.from({ length: 8 }, row);
  const [middle, upper, right, eaten, gusts, carried, rounds] = Array.from({ length: 7 }, row);
  const sizes = row().fill(grains.fresh);
  const large = row().fill(1);
  const dips = row().fill(1);
  const swept = row();
  let leftAt: ((orbit: number) => number) | undefined;
  const [flows, stirs, drops, drifts, passed] = Array.from({ length: 5 }, line);
  const [outward, giving, taking, caught, passing] = Array.from({ length: 5 }, line);
  const books: Books = { landed: 0, fallen: 0, beyond: 0, taken: 0, turned: 0, blown: 0 };
  const local: Local = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  let time = 0;
  let coming = gap;

  const cellAt = (orbit: number) => Math.floor(Real.log(orbit / inner) / stride);
  const cellOf = (orbit: number) => Math.max(0, Math.min(count - 1, cellAt(orbit)));

  const read = (at: number) => {
    for (let cell = 0; cell < count; cell++) {
      level.readAt(places[cell], at, local);
      heat[cell] = local.heat;
      gas[cell] = local.surface * dips[cell];
    }
  };

  const heightAt = (orbit: number) => {
    level.readAt(orbit, time, local);
    return Math.sqrt(squaredSoundOf(local.heat)) / (turnAt(orbit) * orbit);
  };

  const dig = ({ ring, mass }: Gap) => {
    let orbit = ring;
    for (let turn = 0; turn < SETTLED; turn++) {
      orbit = ring / (1 + wallOf(mass / star, heightAt(orbit), stirring));
    }
    const gappedAt = gappedOf(mass / star, heightAt(orbit), stirring);
    leftAt = (at) => gappedAt(at / orbit - 1);
    for (const [at, middle] of places.entries()) {
      dips[at] = leftAt(middle);
    }
  };

  const frozenShareOf = (kind: number, cell: number) => {
    const warm = heat[cell];
    if (kind === ICES) {
      return warm <= COLD ? 1 : 0;
    }
    if (kind === WATER) {
      const lying = laid[WATER][cell];
      const most = vapourMostOf(warm, turns[cell]);
      return lying > most ? 1 - most / lying : 0;
    }
    return 1 / (1 + Real.pow(warm / ROCK.heats[kind], ROCK.steep));
  };

  const freeze = () => {
    solid.fill(0);
    for (const kind of KINDS.keys()) {
      const [share, lying] = [frozen[kind], laid[kind]];
      for (let cell = 0; cell < count; cell++) {
        share[cell] = frozenShareOf(kind, cell);
        solid[cell] += share[cell] * lying[cell];
      }
    }
  };

  const steepnessAt = (cell: number) => {
    const [near, far] = [cell - 1, cell + 1];
    if (cell === 0 || far === count || !(gas[near] > TRACE) || !(gas[far] > TRACE)) {
      return STEEP_PLAIN;
    }
    const pressures = (gas[far] / gas[near]) * Math.sqrt(heat[far] / heat[near]);
    return Math.max(STEEP_LEAST, Math.abs(Real.log(pressures) / (2 * stride) - 1.5));
  };

  const dragIn = (cell: number) => {
    const { bulk } = grains;
    const icy = shares[WATER] > 0 ? frozen[WATER][cell] : 0;
    const heavy = bulk.rocky * Real.pow(bulk.icy / bulk.rocky, icy);
    return ((Math.PI / 4) * heavy) / gas[cell];
  };

  const grow = (span: number, falling: number) => {
    const { breaking, unlike, broken, drifting, fresh } = grains;
    for (let cell = 0; cell < count; cell++) {
      let newly = 0;
      if (falling > 0) {
        for (const kind of KINDS.keys()) {
          newly += frozen[kind][cell] * shares[kind];
        }
        newly *= (falling * (drops[cell + 1] - drops[cell]) * span) / areas[cell];
      }
      if (!(gas[cell] > TRACE) || !(solid[cell] + newly > 0)) {
        stokes[cell] = 0;
        tops[cell] = 0;
        sizes[cell] = fresh;
        continue;
      }
      const drag = dragIn(cell);
      const squared = squaredSoundOf(heat[cell]);
      const [round, steep] = [(GRAVITY * star) / places[cell], steepnessAt(cell)];
      const stirred = (breaking * breaking) / (3 * stirs[cell]);
      const apart = (breaking * Math.sqrt(round)) / (steep * (1 - unlike));
      const breaks = (broken * Math.min(stirred, apart)) / squared;
      const falls = (drifting * solid[cell] * round) / (gas[cell] * squared * steep);
      const isBroken = breaks < falls;
      const growing = Math.min(EXPONENT_MOST, (span * turns[cell] * solid[cell]) / gas[cell]);
      const grown = Math.min(Math.min(breaks, falls) / drag, sizes[cell] * Real.exp(growing));
      sizes[cell] = Math.max(fresh, (solid[cell] * grown + newly * fresh) / (solid[cell] + newly));
      large[cell] = isBroken ? grains.large.broken : grains.large.drifting;
      stokes[cell] = drag * sizes[cell];
      tops[cell] = stokes[cell] / (isBroken ? broken : drifting);
    }
  };

  const acrossOf = (row: Float64Array, edge: number, outward: number) =>
    outward > 0 ? (row[edge - 1] + row[edge]) / 2 : row[Math.min(count - 1, edge)];

  const slide = () => {
    for (let edge = 1; edge < count; edge++) {
      const [near, far] = [edge - 1, edge];
      if (!(gas[near] > 0) || !(gas[far] > 0)) {
        drifts[edge] = 0;
        continue;
      }
      const pressures = (gas[far] / gas[near]) * Math.sqrt(heat[far] / heat[near]);
      const fall = Real.log(pressures) / stride - 1.5;
      drifts[edge] =
        (acrossOf(large, edge, fall) * squaredSoundOf((heat[near] + heat[far]) / 2) * fall) /
        (edges[edge] * edgeTurns[edge]);
    }
  };

  const blow = (at: number) => {
    const gale = level.galeAt(at);
    for (let cell = 0; cell < count; cell++) {
      const [orbit, squared] = [places[cell], squaredSoundOf(heat[cell])];
      const height = Math.sqrt(squared) / (turns[cell] * orbit);
      const load = tops[cell] * gas[cell];
      const blowing = gas[cell] > TRACE ? level.blowingAt(orbit, at) : 0;
      let [leaving, lifted] = [0, 0];
      if (blowing > 0) {
        leaving = blowing / gas[cell];
        lifted = leaving * entrainedOf(blowing / 2, basePullOf(star, orbit, height), squared, load);
      }
      if (gale !== null && edges[cell + 1] > gale.from) {
        const gust = Math.min(1, Real.log(edges[cell + 1] / gale.from) / stride) * gale.rate;
        const sphere = 4 * Math.PI * orbit * orbit * (height / Math.sqrt(1 + height * height));
        const pull = (GRAVITY * star) / (orbit * orbit);
        leaving += gust;
        lifted += gust * entrainedOf(gale.taking / sphere, pull, squared, load);
      }
      gusts[cell] = leaving;
      carried[cell] = leaving > 0 ? lifted / leaving : 1;
    }
  };

  const stopAt = (stops: Stop[]) => {
    passed.fill(1);
    swept.fill(0);
    for (const { orbit, share, isolated, sweeping = 0 } of stops) {
      passed[cellOf(orbit)] *= isolated ? 0 : 1 - share;
      swept[cellOf(orbit)] += sweeping;
    }
  };

  const pebblesOver = (kind: number, edge: number) => {
    if (edge >= count || !(passed[edge] < 1) || !(outward[edge] < 0)) {
      return 0;
    }
    const [size, round] = [stokes[edge], 2 * Math.PI * edges[edge]];
    const carried = gas[edge] > TRACE ? -flows[edge] / (round * gas[edge]) : 0;
    const slid = drifts[edge] / acrossOf(large, edge, drifts[edge]);
    const inward = -(carried + slid * size) / (1 + size * size);
    const pebbles = round * frozen[kind][edge] * large[edge] * Math.max(0, inward);
    return Math.min(-outward[edge], pebbles) * (1 - passed[edge]);
  };

  const carry = (kind: number, span: number, falling: number, isStopped: boolean) => {
    const [lying, share] = [laid[kind], frozen[kind]];
    const blownAt = (cell: number) =>
      gusts[cell] * areas[cell] * (1 - share[cell] * (1 - carried[cell]));
    const sweptAt = (cell: number) => (isStopped ? swept[cell] * share[cell] * large[cell] : 0);
    for (let edge = 0; edge <= count; edge++) {
      const [near, far] = [Math.max(0, edge - 1), Math.min(count - 1, edge)];
      const isBetween = edge > 0 && edge < count;
      const between = isBetween ? Math.sqrt(gas[near] * gas[far]) : gas[far];
      const round = 2 * Math.PI * edges[edge];
      const carried = between > TRACE ? -flows[edge] / (round * between) : 0;
      const size = acrossOf(stokes, edge, drifts[edge]);
      const loose = acrossOf(share, edge, drifts[edge]);
      outward[edge] =
        round *
        (carried * (1 - loose) + (loose * (carried + drifts[edge] * size)) / (1 + size * size));
      caught[edge] = isStopped ? pebblesOver(kind, edge) : 0;
      if (isStopped && passed[edge] === 0) {
        outward[edge] += caught[edge];
        caught[edge] = 0;
      }
      giving[edge] = edge > 0 ? Math.max(0, outward[edge]) : 0;
      taking[edge] = edge < count ? Math.max(0, -outward[edge]) : 0;
      if (isBetween && gas[near] > TRACE && gas[far] > TRACE) {
        const lagging = size * loose;
        const spread =
          (stirs[edge] * squaredSoundOf((heat[near] + heat[far]) / 2)) /
          (edgeTurns[edge] * (1 + lagging * lagging));
        const mixing = (spread * between * round) / (places[far] - places[near]);
        const steep = (outward[edge] * between) / mixing;
        const against = againstOf(steep);
        giving[edge] = (mixing * (against + steep)) / gas[near];
        taking[edge] = (mixing * against) / gas[far];
        caught[edge] *= between / gas[far];
      }
    }
    for (let cell = 0; cell < count; cell++) {
      middle[cell] =
        areas[cell] / span + blownAt(cell) + sweptAt(cell) + giving[cell + 1] + taking[cell];
      upper[cell] = caught[cell + 1] - taking[cell + 1];
      right[cell] =
        (areas[cell] * lying[cell]) / span +
        falling * (drops[cell + 1] - drops[cell]) * shares[kind];
      if (cell > 0) {
        const factor = -giving[cell] / middle[cell - 1];
        middle[cell] -= factor * upper[cell - 1];
        right[cell] -= factor * right[cell - 1];
      }
    }
    lying[count - 1] = right[count - 1] / middle[count - 1];
    for (let cell = count - 2; cell >= 0; cell--) {
      lying[cell] = (right[cell] - upper[cell] * lying[cell + 1]) / middle[cell];
    }
    for (let edge = 0; edge < count; edge++) {
      const net = taking[edge] * lying[edge] - (edge > 0 ? giving[edge] * lying[edge - 1] : 0);
      passing[edge] += net * acrossOf(share, edge, drifts[edge]);
    }
    if (isStopped) {
      for (let cell = 0; cell < count; cell++) {
        eaten[cell] += (caught[cell] + sweptAt(cell)) * lying[cell] * span;
      }
    }
    books.landed += falling * drops[count] * shares[kind] * span;
    books.fallen += falling * drops[0] * shares[kind] * span;
    books.fallen += (taking[0] - caught[0]) * lying[0] * span;
    books.beyond += giving[count] * lying[count - 1] * span;
    for (let cell = 0; cell < count; cell++) {
      books.blown += blownAt(cell) * lying[cell] * span;
    }
  };

  const deal = (stops: Stop[], got: number[]) => {
    for (const [cell, mass] of eaten.entries()) {
      if (!(mass > 0)) {
        continue;
      }
      let left = 1;
      for (const [index, { orbit, share, isolated, sweeping = 0 }] of stops.entries()) {
        if (cellOf(orbit) !== cell) {
          continue;
        }
        if (sweeping > 0) {
          got[index] += (mass * sweeping) / swept[cell];
        } else if (!isolated && !(swept[cell] > 0)) {
          got[index] += (mass * left * share) / (1 - passed[cell]);
          left *= 1 - share;
        }
      }
      books.taken += mass;
    }
  };

  const needing = (size: number, stirred: number, cell: number) =>
    clumping.neededAt(size, stirred) * gas[cell];

  const turn = (span: number, falling: number) => {
    for (let cell = 0; cell < count; cell++) {
      const fell = (falling * (drops[cell + 1] - drops[cell]) * span) / areas[cell];
      const more = (turns[cell] * span) / (2 * Math.PI);
      rounds[cell] = gas[cell] > TRACE ? (rounds[cell] + more) / (1 + fell / gas[cell]) : 0;
    }
  };

  const bind = (cell: number, share: number, body: number) => {
    const lying = whole[cell];
    for (const kind of KINDS.keys()) {
      const turned = share * frozen[kind][cell] * laid[kind][cell];
      laid[kind][cell] -= turned;
      made[kind][cell] += turned;
      whole[cell] += turned;
      warmth[cell] += turned * heat[cell];
      solid[cell] -= turned;
      books.turned += turned * areas[cell];
    }
    bodies[cell] += (whole[cell] - lying) * Real.log(body);
  };

  const thickIn = (cell: number) => {
    const top = tops[cell];
    const stirred = (stirs[cell] + stirs[cell + 1]) / 2;
    if (!(top > clumping.least)) {
      return { share: 0, size: clumping.least, needed: needing(clumping.least, stirred, cell) };
    }
    const steep = large[cell] === grains.large.broken ? 0.5 : 1.5;
    const [low, high] = [clumping.least / top, Math.min(1, clumping.most / top)];
    const [under, within] = [Real.pow(low, steep), Real.pow(high, steep)];
    const share = within - under;
    const size = ((steep / (steep + 1)) * top * (high * within - low * under)) / share;
    return { share, size, needed: needing(size, stirred, cell) };
  };

  const bodyIn = (cell: number, column: number) => {
    const height = Math.sqrt(squaredSoundOf(heat[cell])) / turns[cell];
    return clumping.massOf(gas[cell], column / gas[cell], height, turns[cell]);
  };

  const clump = (span: number) => {
    for (let cell = 0; cell < count; cell++) {
      if (!(tops[cell] > clumping.least)) {
        continue;
      }
      const { share, size, needed } = thickIn(cell);
      const most = needed / share;
      if (solid[cell] > most) {
        const settling = clumping.pace * share * size * turns[cell];
        const left = Math.max(most / solid[cell], Real.exp(-settling * span));
        bind(cell, 1 - left, bodyIn(cell, solid[cell] * share));
      }
    }
  };

  const gather = (span: number) => {
    for (let cell = 0; cell < count; cell++) {
      const sprung = (2 * Math.PI * (rounds[cell] - traps.sprung)) / turns[cell];
      if (!(sprung > 0) || !(solid[cell] > 0)) {
        continue;
      }
      const [size, round] = [stokes[cell], 2 * Math.PI * places[cell]];
      const drifting = ((-(drifts[cell] + drifts[cell + 1]) / 2) * size) / (1 + size * size);
      const inward = Math.max(0, Math.min(drifting, passing[cell] / (round * solid[cell])));
      const joining = joiningOf(tops[cell]);
      const flux = round * inward * solid[cell] * joining;
      const lasting = (traps.turns * 2 * Math.PI) / turns[cell];
      const body = flux > 0 ? bodyIn(cell, thickIn(cell).needed) : 0;
      if (flux * traps.share * lasting > body) {
        const height = Math.sqrt(squaredSoundOf(heat[cell])) / turns[cell];
        const share = -Real.expm1(
          (-traps.share * inward * joining * Math.min(span, sprung)) / (traps.apart * height),
        );
        bind(cell, share, body);
      }
    }
  };

  const step = (span: number, stops: Stop[], got: number[]) => {
    const half = time + span / 2;
    const falling =
      infall === undefined
        ? 0
        : (infall.whole * Math.max(0, infall.fallenBy(time + span) - infall.fallenBy(time))) / span;
    const reach = infall === undefined ? 0 : infall.landing(infall.fallenBy(half));
    for (let edge = 0; edge <= count; edge++) {
      flows[edge] = level.flowAt(edge === 0 ? inner * (1 + 1e-4) : edges[edge], half);
      const moved = infall === undefined ? 0 : level.stirAt(edges[edge], half);
      stirs[edge] = moved > CALM * DRIVE.stirring ? Math.max(stirring, moved / MIXED) : stirring;
      drops[edge] = falling > 0 ? (edge < rim ? landedIn(edges[edge], reach) : 1) : 0;
    }
    read(half);
    freeze();
    grow(span, falling);
    blow(half);
    slide();
    const isStopped = stops.length > 0;
    if (isStopped) {
      stopAt(stops);
      eaten.fill(0);
    }
    passing.fill(0);
    for (const kind of KINDS.keys()) {
      if (shares[kind] > 0) {
        carry(kind, span, falling, isStopped);
      }
    }
    if (isStopped) {
      deal(stops, got);
    }
    freeze();
    turn(span, falling);
    clump(span);
    gather(span);
    time += span;
  };

  if (infall === undefined) {
    read(0);
    for (const kind of KINDS.keys()) {
      for (let cell = 0; cell < count; cell++) {
        laid[kind][cell] = shares[kind] * gas[cell];
        books.landed += laid[kind][cell] * areas[cell];
      }
    }
    freeze();
  }

  return {
    get time() {
      return time;
    },
    books,
    far: edges[count],
    advance: (until, stops = []) => {
      const got = stops.map(() => 0);
      while (time < until * (1 - 1e-12)) {
        if (coming && time >= coming.hour * (1 - 1e-12)) {
          dig(coming);
          coming = undefined;
        }
        const left = (coming ? Math.min(until, coming.hour) : until) - time;
        const most = Math.max(STEP.first, pace * time);
        step(left < STEP.last * most ? left : most, stops, got);
      }
      return got;
    },
    held: () =>
      laid.reduce(
        (sum, lying) => lying.reduce((all, surface, cell) => all + surface * areas[cell], sum),
        0,
      ),
    solidAt: (orbit) => solid[cellOf(orbit)] * large[cellOf(orbit)],
    stokesAt: (orbit) => stokes[cellOf(orbit)],
    grainsAt: (orbit) => {
      const cell = cellOf(orbit);
      return {
        solid: solid[cell],
        largest: tops[cell] > 0 ? tops[cell] / dragIn(cell) : grains.fresh,
        steep: large[cell] === grains.large.broken ? 3.5 : 2.5,
      };
    },
    dipAt: (orbit, height) => {
      if (leftAt === undefined) {
        return undefined;
      }
      const [near, far] = [leftAt(orbit * Real.exp(-height)), leftAt(orbit * Real.exp(height))];
      return { left: leftAt(orbit), fall: Real.log(near / far) / (2 * height) };
    },
    madeIn: (near, far) => {
      const sum: Made = { mass: 0, water: 0, cold: 0, heat: 0, body: 0 };
      const last = Math.min(count - 1, cellAt(far) + 1);
      for (let cell = Math.max(0, cellAt(near) - 1); cell <= last; cell++) {
        const [low, high] = [Math.max(near, edges[cell]), Math.min(far, edges[cell + 1])];
        if (high > low) {
          const part = ((high * high - low * low) / squares[cell]) * areas[cell];
          sum.mass += part * whole[cell];
          sum.water += part * made[WATER][cell];
          sum.cold += part * made[ICES][cell];
          sum.heat += part * warmth[cell];
          sum.body += part * bodies[cell];
        }
      }
      sum.body = sum.mass > 0 ? Real.exp(sum.body / sum.mass) : 0;
      sum.heat = sum.mass > 0 ? sum.heat / sum.mass : 0;
      return sum;
    },
    iceAt: (orbit) => {
      const cell = cellOf(orbit);
      return whole[cell] > 0 ? (made[WATER][cell] + made[ICES][cell]) / whole[cell] : 0;
    },
  };
}
