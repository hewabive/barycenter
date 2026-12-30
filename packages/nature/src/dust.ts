import { bell } from "./cloud.ts";
import { isolationOf, pressureFallOf } from "./cores.ts";
import { TURBULENCE } from "./disks.ts";
import {
  drivenOver,
  GRAINS,
  type Grains,
  leanOf,
  type Milled,
  meanSizeOf,
  millOf,
  type Surroundings,
  stokesOf,
  underOf,
} from "./grains.ts";
import { holdingOf } from "./heaviest.ts";
import { type Bed, frozenOf, ICES, KINDS, sharesOf, WATER } from "./opacity.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  GAS_WEIGHT,
  GRAVITY,
  SUN_MASS,
  YEAR,
} from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import { bracketedRoot } from "./solve.ts";
import { DRIVE } from "./torque.ts";
import { type Flows, fallOf, type Level, type Local, landedIn } from "./viscous.ts";

export { KINDS, sharesOf };

export interface Traps {
  share: number;
  apart: number;
  turns: number;
  sprung: number;
  settled: number;
}

export interface Gap {
  hour: number;
  ring: number;
  mass?: number;
}

export interface DustSetup {
  traps?: Traps;
  grains?: Grains;
  gap?: Gap;
  clumping?: Clumping;
  stirring?: number;
  mixing?: number;
  far?: number;
  finer?: { cells: number; steps: number };
}

export interface Stop {
  orbit: number;
  share: number;
  isolated: boolean;
  sweeping?: number;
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
  steep: number;
}

interface Ways {
  giving: Float64Array;
  taking: Float64Array;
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
  bed(): Bed;
  leftAt(orbit: number): number;
  dipAt(orbit: number, height: number): number | undefined;
  madeIn(near: number, far: number): Made;
  holdingOf?: Clumping["holdingOf"];
  iceAt(orbit: number): number;
}

export const TRAPS: Traps = {
  share: 0.05,
  apart: 5,
  turns: 100,
  sprung: 1600,
  settled: 2.6,
};
export const GAPS = {
  share: 0.65,
  rings: { middle: 35 * ASTRONOMICAL_UNIT, steep: 1.25, wide: 0.55 },
  hours: [0.1e6 * YEAR, 0.4e6 * YEAR],
  deep: 0.04,
  reach: 7,
};
const STAND_CLOSE = 1e-6;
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
  massOf: (falling: Falling) => number;
  holdingOf?: ((made: number, first: number) => number) | undefined;
}

export interface Falling {
  gas: number;
  height: number;
  orbit: number;
  turn: number;
  stokes: number;
  stirred: number;
}

interface Shaken {
  stokes: number;
  stirred: number;
  laden: number;
  wind: number;
}

const SELF = { share: 0.178, along: 1.5, stokes: 0.01, size: -0.05, laden: 1.06 };
const DAMPED = { share: 0.29, laden: 0.59 };
const KEPT = { share: 0.6, turn: (2 * Math.PI) / YEAR, rise: 0.135 };
const NARROWING = { rounds: 20, close: 1e-9 };

export function shakingOf({ stokes, stirred, laden, wind }: Shaken): {
  own: number;
  driven: number;
} {
  const sized = Real.pow(stokes / SELF.stokes, SELF.size);
  return {
    own: (SELF.share * wind * wind * sized) / Real.pow(laden, SELF.laden),
    driven: ((DAMPED.share * stirred) / (stirred + stokes)) * Real.pow(laden, -DAMPED.laden),
  };
}

export function clumpOf({ gas, height, orbit, turn, stokes, stirred }: Falling): number {
  const dense = gas / (Math.sqrt(2 * Math.PI) * height);
  const laden = 1 + (9 * turn * turn) / (4 * Math.PI * GRAVITY * dense);
  const wind = (STEEP_PLAIN / 2) * (height / orbit);
  const { own: up, driven } = shakingOf({ stokes, stirred, laden, wind });
  const own = Real.cbrt(SELF.along * SELF.along) * up;
  const eddy = Math.sqrt(stirred);
  let wide = Math.sqrt(own + driven) / 3;
  const passed = wide < eddy ? driven / (eddy * Real.cbrt(eddy)) : 0;
  for (let round = 0; passed > 0 && round < NARROWING.rounds; round++) {
    const root = Real.cbrt(wide);
    const over = 9 * wide * wide - own - passed * wide * root;
    const step = over / (18 * wide - (4 / 3) * passed * root);
    wide -= step;
    if (Math.abs(step) < NARROWING.close * wide) {
      break;
    }
  }
  const reach = wide * height;
  const clump = (3 * reach * reach * reach * turn * turn) / GRAVITY;
  return KEPT.share * Real.pow(turn / KEPT.turn, KEPT.rise) * clump;
}

export const CLUMPING: Clumping = {
  pace: 0.1,
  least: 0.01,
  most: 1,
  neededAt,
  massOf: clumpOf,
  holdingOf,
};
export const MIXED = 10;
const WIND_BASE = 4;
const STRESSED = 2.5;
const CALM = 1.01;
const GRID = { far: 400 * ASTRONOMICAL_UNIT, reaches: 10 };
const STEP = { share: 0.01, fresh: 0.05, first: 100 * YEAR, last: 1.3 };
const TRACE = 1e-6;
const SPECK = 1e-12;
const BARE = 1e-24;
const STEEP_PLAIN = 2.75;
const RINGING = { stride: 0.01, count: 250, halves: 30 };
const EXPONENT_MOST = 50;
const EVEN = 1e-6;
const SETTLING = { from: -9, stride: 0.1, count: 181, heights: 120 };
const SWEPT = Float64Array.from({ length: SETTLING.count }, (_, index) =>
  sweptIn(Real.exp(SETTLING.from + index * SETTLING.stride)),
);
const CELLS = 2;

export function gapOf(star: number, luck: number): Gap {
  const random = createRandom(luck ^ GAP_SALT);
  const [least, most] = GAPS.hours;
  const { middle, steep, wide } = GAPS.rings;
  return {
    hour: least + (most - least) * random.next(),
    ring: middle * Real.pow(star / SUN_MASS, steep) * Real.pow(10, wide * bell(random)),
  };
}

export function drawnGapOf(star: number, luck: number): Gap | undefined {
  return createRandom(luck ^ RINGED_SALT).next() < GAPS.share ? gapOf(star, luck) : undefined;
}

export function gappedOf(ratio: number, height: number, stirring: number) {
  const cubed = height * height * height;
  const deep = (GAPS.deep * ratio * ratio) / (cubed * height * height * stirring);
  const near = GAPS.reach / Math.sqrt(cubed * Math.sqrt(stirring));
  return (apart: number) => {
    const root = Real.pow(1 + apart, 1 / 6);
    const wing = near * (root - 1) * (root - 1);
    const beyond = 1 + wing * wing * wing;
    const taken = deep / Real.cbrt(beyond * beyond);
    const part = root === 1 ? 0 : ((beyond - 1) * root) / (beyond * (root - 1));
    return { left: 1 / (1 + taken), rise: (2 * part * taken) / (3 * (1 + taken)) };
  };
}

export function wallOf(ratio: number, height: number, stirring: number): number {
  const at = gappedOf(ratio, height, stirring);
  const { stride, count, halves } = RINGING;
  const apartAt = (index: number) => Real.expm1(index * stride);
  let [last, steepest] = [0, 0];
  for (let index = 1; index <= count; index++) {
    const { rise } = at(apartAt(index));
    last = rise >= Math.min(STEEP_PLAIN, steepest) ? index : last;
    steepest = Math.max(steepest, rise);
  }
  let [near, far] = [apartAt(last), apartAt(last + 1)];
  for (let half = 0; steepest > STEEP_PLAIN && half < halves; half++) {
    const middle = (near + far) / 2;
    [near, far] = at(middle).rise > STEEP_PLAIN ? [middle, far] : [near, middle];
  }
  return near;
}

function againstOf(steep: number): number {
  if (Math.abs(steep) > EXPONENT_MOST) {
    return Math.max(0, -steep);
  }
  return Math.abs(steep) < EVEN ? 1 - steep / 2 : steep / Real.expm1(steep);
}

const squaredSoundOf = (heat: number) => (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);

function sweptIn(settled: number): number {
  const fine = STRESSED / SETTLING.heights;
  let [moved, lying] = [0, 0];
  for (let index = 0; index < 2 * SETTLING.heights; index++) {
    const height = (index + 0.5) * fine;
    const thinning = Real.exp((height * height) / 2);
    const grains = Real.exp(-settled * (thinning - 1));
    moved += height < STRESSED ? grains : 0;
    lying += grains / thinning;
  }
  return (Math.sqrt(Math.PI / 2) / STRESSED) * (moved / lying);
}

export function sweptOf(settled: number): number {
  const { from, stride, count } = SETTLING;
  const at = settled > 0 ? (Real.log(settled) - from) / stride : -1;
  if (at < 0) {
    return 1;
  }
  const low = Math.min(Math.floor(at), count - 2);
  return SWEPT[low] + Math.min(1, at - low) * (SWEPT[low + 1] - SWEPT[low]);
}

export function liftedOf(flux: number, pull: number, squared: number): number {
  return ((Math.PI / 2) * Math.sqrt((8 / Math.PI) * squared) * flux) / pull;
}

export function basePullOf(star: number, orbit: number, height: number): number {
  const base = WIND_BASE * height;
  const across = 1 + base * base;
  return (GRAVITY * star * base) / (orbit * orbit * across * Math.sqrt(across));
}

export function leastHeldBy({ settled, turns }: Pick<Traps, "settled" | "turns">): number {
  return settled / (2 * Math.PI * turns);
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
    mixing: along = stirring,
    far = GRID.far,
    finer,
  }: DustSetup = {},
): Dust {
  const { infall } = level;
  const { inner, outer, open } = level.cells;
  const stride = level.cells.stride / (CELLS * (finer?.cells ?? 1));
  const [pace, fresh] = [STEP.share, STEP.fresh].map((share) => share / (finer?.steps ?? 1));
  let dug = -Infinity;
  const count = Math.round(Real.log(Math.max(far / inner, GRID.reaches)) / stride);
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
  const leastHeld = leastHeldBy(traps);

  const fine = KINDS.map(row);
  const coarse = KINDS.map(row);
  const vapour = KINDS.map(row);
  const made = KINDS.map(row);
  const frozen = KINDS.map(row);
  const [heat, gas, solid, lumps, tops, whole, warmth, bodies] = Array.from({ length: 8 }, row);
  const [upper, right, eaten, gusts, rounds, sweeping, breaking] = Array.from({ length: 7 }, row);
  const [bits, stokes, lifted, carried, held] = Array.from({ length: 5 }, row);
  const [across, slant, toward, aside] = Array.from({ length: 4 }, row);
  const [bitsGot, lumpsGot, motes] = [row(), row(), row()];
  const sizes = row().fill(grains.fresh);
  const dips = row().fill(1);
  const swept = row();
  let leftAt: ((orbit: number) => number) | undefined;
  const [flows, stirs, drops, drifts, passed] = Array.from({ length: 5 }, line);
  const [between, riding, mixing, caught, passing] = Array.from({ length: 5 }, line);
  const [spreads, spreading] = [line(), line()];
  const parts: Flows = { driven: 0, stirred: 0, swollen: 0 };
  const [ofLumps, ofBits, ofGas] = Array.from({ length: 3 }, () => ({
    giving: line(),
    taking: line(),
  }));
  const books: Books = { landed: 0, fallen: 0, beyond: 0, taken: 0, turned: 0, blown: 0 };
  const local: Local = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  const around: Surroundings = {
    heat: 0,
    gas: 0,
    squared: 0,
    turn: 0,
    pull: 0,
    stirring: 0,
    bulk: 0,
  };
  const milled: Milled = { sweeping: 0, breaking: 0, grown: 0, middle: 0, small: 0, large: 0 };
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

  const dig = ({ ring, mass }: Gap) => {
    const diggerAt = (orbit: number) => {
      level.readAt(orbit, time, local);
      const height = Math.sqrt(squaredSoundOf(local.heat)) / (turnAt(orbit) * orbit);
      const fall = pressureFallOf(local.surfaceFall, local.heatFall);
      return { height, ratio: (mass ?? isolationOf(height, stirring, fall, star)) / star };
    };
    const lacking = (orbit: number) => {
      const { ratio, height } = diggerAt(orbit);
      return ring - orbit * (1 + wallOf(ratio, height, stirring));
    };
    const nearest = ring / Real.exp((RINGING.count + 1) * RINGING.stride);
    const orbit = bracketedRoot(lacking, nearest, ring, STAND_CLOSE * ring, null).value;
    const { ratio, height } = diggerAt(orbit);
    const gappedAt = gappedOf(ratio, height, stirring);
    leftAt = (at) => gappedAt(at / orbit - 1).left;
    for (const [at, middle] of places.entries()) {
      dips[at] = leftAt(middle);
    }
  };

  const freeze = () => {
    motes.fill(0);
    lumps.fill(0);
    for (const kind of KINDS.keys()) {
      const [small, large, gone, share] = [fine[kind], coarse[kind], vapour[kind], frozen[kind]];
      for (let cell = 0; cell < count; cell++) {
        const dust = small[cell] + large[cell];
        const lying = dust + gone[cell];
        const now = frozenOf(kind, heat[cell], turns[cell], lying);
        share[cell] = now;
        if (now < 1 || gone[cell] > 0) {
          small[cell] = now * lying * (dust > 0 ? small[cell] / dust : 1);
          large[cell] = dust > 0 ? now * lying * (large[cell] / dust) : 0;
          gone[cell] = (1 - now) * lying;
        }
        motes[cell] += small[cell];
        lumps[cell] += large[cell];
      }
    }
    for (let cell = 0; cell < count; cell++) {
      solid[cell] = motes[cell] + lumps[cell];
    }
  };

  const steepnessAt = (cell: number) => {
    const [near, far] = [cell - 1, cell + 1];
    if (cell === 0 || far === count || !(gas[near] > TRACE) || !(gas[far] > TRACE)) {
      return STEEP_PLAIN;
    }
    const pressures = (gas[far] / gas[near]) * Math.sqrt(heat[far] / heat[near]);
    return Math.abs(Real.log(pressures) / (2 * stride) - 1.5);
  };

  const bulkIn = (cell: number) => {
    const { bulk } = grains;
    const icy = shares[WATER] > 0 ? frozen[WATER][cell] : 0;
    return icy === 1 ? bulk.icy : bulk.rocky * Real.pow(bulk.icy / bulk.rocky, icy);
  };

  const sift = (cell: number) => {
    const small = motes[cell];
    const lacking = grains.emptied * solid[cell] - lumps[cell];
    if (!(lacking > 0)) {
      return;
    }
    const part = Math.min(1, lacking / small);
    const left = lumps[cell] / (lumps[cell] + part * small);
    sizes[cell] = Math.max(grains.fresh, left * sizes[cell]);
    for (const kind of KINDS.keys()) {
      const moved = part * fine[kind][cell];
      coarse[kind][cell] += moved;
      fine[kind][cell] -= moved;
    }
    lumps[cell] += part * small;
    motes[cell] -= part * small;
  };

  const grow = (span: number) => {
    for (let cell = 0; cell < count; cell++) {
      sweeping[cell] = 0;
      breaking[cell] = 0;
      held[cell] = lumps[cell];
      if (!(gas[cell] > TRACE)) {
        bits[cell] = 0;
        stokes[cell] = 0;
        tops[cell] = 0;
        sizes[cell] = grains.fresh;
        continue;
      }
      const bulk = bulkIn(cell);
      if (!(solid[cell] > BARE * gas[cell])) {
        sizes[cell] = grains.fresh;
        stokes[cell] = stokesOf(grains.fresh, bulk, gas[cell]);
        bits[cell] = stokes[cell];
        tops[cell] = 0;
        continue;
      }
      sift(cell);
      held[cell] = lumps[cell];
      const squared = squaredSoundOf(heat[cell]);
      around.heat = heat[cell];
      around.gas = gas[cell];
      around.squared = squared;
      around.turn = turns[cell];
      around.pull = (steepnessAt(cell) * squared) / (places[cell] * turns[cell]);
      around.stirring = (stirs[cell] + stirs[cell + 1]) / 2;
      around.bulk = bulk;
      const small = Math.max(SPECK * lumps[cell], motes[cell]);
      millOf(around, small, lumps[cell], sizes[cell], span, grains, milled);
      sweeping[cell] = milled.sweeping;
      breaking[cell] = milled.breaking;
      sizes[cell] = Math.max(grains.fresh, milled.grown);
      bits[cell] = milled.small;
      stokes[cell] = milled.large;
      tops[cell] = stokesOf(milled.middle, bulk, gas[cell]);
    }
  };

  const leanIn = (cell: number) => {
    const small = Math.max(SPECK * lumps[cell], motes[cell]);
    const ratio = Math.sqrt(grains.least / Math.max(grains.fresh, sizes[cell]));
    return { ratio, lean: leanOf(small, Math.max(SPECK * small, lumps[cell]), ratio) };
  };

  const acrossOf = (row: Float64Array, edge: number, outward: number) =>
    outward > 0 ? (row[edge - 1] + row[edge]) / 2 : row[Math.min(count - 1, edge)];

  const move = (edge: number, size: number, share: number, kept: number, into: Ways) => {
    const round = 2 * Math.PI * edges[edge];
    const slow = 1 + size * size;
    const ride = riding[edge] + spreading[edge] * (sweptOf(size / stirs[edge]) - 1);
    let outward = round * (ride * (1 - share) + (share * (ride + drifts[edge] * size)) / slow);
    let stopped = Math.max(0, -outward) * kept;
    if (kept === 1) {
      outward += stopped;
      stopped = 0;
    }
    if (mixing[edge] > 0) {
      const lagging = size * share;
      const mixed = mixing[edge] / (1 + lagging * lagging);
      const steep = (outward * between[edge]) / mixed;
      const against = againstOf(steep);
      into.giving[edge] = (mixed * (against + steep)) / gas[edge - 1];
      into.taking[edge] = (mixed * against) / gas[edge];
      return (stopped * between[edge]) / gas[edge];
    }
    into.giving[edge] = edge > 0 ? Math.max(0, outward) : 0;
    into.taking[edge] = edge < count ? Math.max(0, -outward) : 0;
    return stopped;
  };

  const slide = () => {
    for (let edge = 0; edge <= count; edge++) {
      const near = Math.max(0, edge - 1);
      const far = Math.min(count - 1, edge);
      const isBetween = edge > 0 && edge < count;
      const amid = isBetween ? Math.sqrt(gas[near] * gas[far]) : gas[far];
      const round = 2 * Math.PI * edges[edge];
      between[edge] = amid;
      riding[edge] = amid > TRACE ? -flows[edge] / (round * amid) : 0;
      spreading[edge] = amid > TRACE ? -spreads[edge] / (round * amid) : 0;
      drifts[edge] = 0;
      mixing[edge] = 0;
      if (isBetween && gas[near] > 0 && gas[far] > 0) {
        const pressures = (gas[far] / gas[near]) * Math.sqrt(heat[far] / heat[near]);
        const fall = Real.log(pressures) / stride - 1.5;
        const squared = squaredSoundOf((heat[near] + heat[far]) / 2);
        drifts[edge] = (squared * fall) / (edges[edge] * edgeTurns[edge]);
        if (gas[near] > TRACE && gas[far] > TRACE) {
          mixing[edge] =
            (((Math.max(along, stirs[edge]) * squared) / edgeTurns[edge]) * amid * round) /
            (places[far] - places[near]);
        }
      }
      const kept = edge < count ? 1 - passed[edge] : 0;
      caught[edge] = move(edge, acrossOf(stokes, edge, drifts[edge]), 1, kept, ofLumps);
      move(edge, acrossOf(bits, edge, drifts[edge]), 1, 0, ofBits);
      move(edge, 0, 0, 0, ofGas);
    }
  };

  const blow = (at: number) => {
    const gale = level.galeAt(at);
    for (let cell = 0; cell < count; cell++) {
      const orbit = places[cell];
      const squared = squaredSoundOf(heat[cell]);
      const height = Math.sqrt(squared) / (turns[cell] * orbit);
      const load = tops[cell] * gas[cell];
      const blowing = gas[cell] > TRACE ? level.blowingAt(orbit, at) : 0;
      let leaving = 0;
      let little = 0;
      let much = 0;
      const lift = (rate: number, flux: number, pull: number) => {
        leaving += rate;
        const part = load > 0 ? liftedOf(flux, pull, squared) / load : 1;
        if (part >= 1) {
          little += rate;
          much += rate;
          return;
        }
        const { ratio, lean } = leanIn(cell);
        const [under, below] = [underOf(part, lean, ratio), underOf(ratio, lean, ratio)];
        little += rate * Math.min(1, under / below);
        much += (rate * Math.max(0, under - below)) / (1 - below);
      };
      if (blowing > 0) {
        lift(blowing / gas[cell], blowing / 2, basePullOf(star, orbit, height));
      }
      if (gale !== null && edges[cell + 1] > gale.from) {
        const gust = Math.min(1, Real.log(edges[cell + 1] / gale.from) / stride) * gale.rate;
        const sphere = 4 * Math.PI * orbit * orbit * (height / Math.sqrt(1 + height * height));
        lift(gust, gale.taking / sphere, (GRAVITY * star) / (orbit * orbit));
      }
      gusts[cell] = leaving;
      lifted[cell] = little;
      carried[cell] = much;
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

  const landingOf = (cell: number, falling: number) => falling * (drops[cell + 1] - drops[cell]);

  const landedLarge = (cell: number) => {
    const { least, fresh } = grains;
    const apart = Math.sqrt(least * Math.max(fresh, sizes[cell]));
    return apart < fresh ? 1 - underOf(apart / fresh, 0.5, Math.sqrt(least / fresh)) : 0;
  };

  const waft = (kind: number, span: number, falling: number) => {
    const [gone, share] = [vapour[kind], frozen[kind]];
    for (let cell = 0; cell < count; cell++) {
      const own = areas[cell] / span;
      const landing = landingOf(cell, falling) * shares[kind] * (1 - share[cell]);
      const from = ofGas.giving[cell];
      let middle = own + gusts[cell] * areas[cell] + ofGas.giving[cell + 1] + ofGas.taking[cell];
      middle += cell > 0 ? from * upper[cell - 1] : 0;
      upper[cell] = -ofGas.taking[cell + 1] / middle;
      right[cell] = (own * gone[cell] + landing + (cell > 0 ? from * right[cell - 1] : 0)) / middle;
    }
    gone[count - 1] = right[count - 1];
    for (let cell = count - 2; cell >= 0; cell--) {
      gone[cell] = right[cell] - upper[cell] * gone[cell + 1];
    }
    for (let cell = 0; cell < count; cell++) {
      books.blown += gusts[cell] * areas[cell] * gone[cell] * span;
    }
    books.fallen += ofGas.taking[0] * gone[0] * span;
    books.beyond += ofGas.giving[count] * gone[count - 1] * span;
  };

  const carry = (kind: number, span: number, falling: number) => {
    const [lying, grown, share] = [fine[kind], coarse[kind], frozen[kind]];
    for (let cell = 0; cell < count; cell++) {
      const own = areas[cell] / span;
      const milling = sweeping[cell] * areas[cell];
      const grinding = breaking[cell] * areas[cell];
      const landing = landingOf(cell, falling) * shares[kind] * share[cell];
      const heavy = landing > 0 ? landing * landedLarge(cell) : 0;
      let kept = own + lifted[cell] * areas[cell] + ofBits.giving[cell + 1] + ofBits.taking[cell];
      let stayed = own + lossIn(cell);
      let over = -grinding;
      let under = -milling;
      let first = own * lying[cell] + landing - heavy;
      let second = own * grown[cell] + heavy;
      if (cell > 0) {
        const low = ofBits.giving[cell];
        const high = ofLumps.giving[cell];
        const at = cell - 1;
        kept += low * across[at] + high * toward[at];
        stayed += low * slant[at] + high * aside[at];
        over += low * slant[at];
        under += high * toward[at];
        first += low * bitsGot[at];
        second += high * lumpsGot[at];
      }
      const top = kept - under;
      const bottom = stayed - over;
      const whole = top * stayed - over * kept;
      const up = -ofBits.taking[cell + 1];
      const down = caught[cell + 1] - ofLumps.taking[cell + 1];
      across[cell] = (bottom * up) / whole;
      slant[cell] = (-over * down) / whole;
      toward[cell] = (-under * up) / whole;
      aside[cell] = (top * down) / whole;
      bitsGot[cell] = (bottom * first - over * second) / whole;
      lumpsGot[cell] = (top * second - under * first) / whole;
    }
    lying[count - 1] = bitsGot[count - 1];
    grown[count - 1] = lumpsGot[count - 1];
    for (let cell = count - 2; cell >= 0; cell--) {
      const little = lying[cell + 1];
      const much = grown[cell + 1];
      lying[cell] = bitsGot[cell] - across[cell] * little - slant[cell] * much;
      grown[cell] = lumpsGot[cell] - toward[cell] * little - aside[cell] * much;
    }
    for (let edge = 0; edge < count; edge++) {
      passing[edge] +=
        ofLumps.taking[edge] * grown[edge] -
        (edge > 0 ? ofLumps.giving[edge] * grown[edge - 1] : 0);
    }
    for (let cell = 0; cell < count; cell++) {
      eaten[cell] += (caught[cell] + swept[cell]) * grown[cell] * span;
      books.blown +=
        (lifted[cell] * lying[cell] + carried[cell] * grown[cell]) * areas[cell] * span;
    }
    books.landed += falling * shares[kind] * span;
    books.beyond += falling * (1 - drops[count]) * shares[kind] * span;
    books.fallen += falling * drops[0] * shares[kind] * span;
    books.fallen +=
      (ofBits.taking[0] * lying[0] + (ofLumps.taking[0] - caught[0]) * grown[0]) * span;
    books.beyond +=
      (ofBits.giving[count] * lying[count - 1] + ofLumps.giving[count] * grown[count - 1]) * span;
  };

  const lossIn = (cell: number) =>
    carried[cell] * areas[cell] + swept[cell] + ofLumps.giving[cell + 1] + ofLumps.taking[cell];

  const weigh = (span: number, falling: number) => {
    for (let cell = 0; cell < count; cell++) {
      const own = areas[cell] / span;
      let floating = 0;
      let landing = 0;
      for (const kind of KINDS.keys()) {
        floating += fine[kind][cell];
        landing += falling > 0 ? shares[kind] * frozen[kind][cell] : 0;
      }
      let middle = own + lossIn(cell) + breaking[cell] * areas[cell];
      let sum = (own * held[cell] + sweeping[cell] * areas[cell] * floating) * sizes[cell];
      if (landing > 0) {
        sum += landing * landingOf(cell, falling) * landedLarge(cell) * grains.fresh;
      }
      if (cell > 0) {
        middle += ofLumps.giving[cell] * upper[cell - 1];
        sum += ofLumps.giving[cell] * right[cell - 1];
      }
      upper[cell] = (caught[cell + 1] - ofLumps.taking[cell + 1]) / middle;
      right[cell] = sum / middle;
    }
    for (let cell = count - 1; cell >= 0; cell--) {
      right[cell] -= cell < count - 1 ? upper[cell] * right[cell + 1] : 0;
    }
    for (let cell = 0; cell < count; cell++) {
      const lying = KINDS.reduce((sum, _, kind) => sum + coarse[kind][cell], 0);
      sizes[cell] = lying > 0 ? Math.max(grains.fresh, right[cell] / lying) : grains.fresh;
    }
  };

  const deal = (stops: Stop[], got: number[]) => {
    const seats = stops.map(({ orbit }) => cellOf(orbit));
    for (let cell = 0; cell < count; cell++) {
      const mass = eaten[cell];
      if (!(mass > 0)) {
        continue;
      }
      let left = 1;
      for (let index = 0; index < stops.length; index++) {
        if (seats[index] !== cell) {
          continue;
        }
        const { share, isolated, sweeping = 0 } = stops[index];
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
      const fell = (landingOf(cell, falling) * span) / areas[cell];
      const more = (turns[cell] * span) / (2 * Math.PI);
      rounds[cell] = gas[cell] > TRACE ? (rounds[cell] + more) / (1 + fell / gas[cell]) : 0;
    }
  };

  const bind = (cell: number, mass: number, body: number) => {
    const lying = whole[cell];
    const share = Math.min(1, mass / lumps[cell]);
    for (const kind of KINDS.keys()) {
      const turned = share * coarse[kind][cell];
      coarse[kind][cell] -= turned;
      made[kind][cell] += turned;
      whole[cell] += turned;
      warmth[cell] += turned * heat[cell];
      solid[cell] -= turned;
      books.turned += turned * areas[cell];
    }
    lumps[cell] *= 1 - share;
    bodies[cell] += (whole[cell] - lying) * Real.log(body);
  };

  const thickIn = (cell: number, least = clumping.least) => {
    const top = tops[cell];
    const stirred = (stirs[cell] + stirs[cell + 1]) / 2;
    const { ratio, lean } = leanIn(cell);
    const [low, high] = [Math.max(ratio, least / top), Math.min(1, clumping.most / top)];
    if (!(high > low) || !(lumps[cell] > 0)) {
      return { share: 0, size: clumping.least, needed: needing(clumping.least, stirred, cell) };
    }
    const share = underOf(high, lean, ratio) - underOf(low, lean, ratio);
    const size = top * meanSizeOf(low, high, lean);
    return { share, size, needed: needing(size, stirred, cell) };
  };

  const bodyIn = (cell: number, size: number) => {
    const height = Math.sqrt(squaredSoundOf(heat[cell])) / turns[cell];
    const stirred = (stirs[cell] + stirs[cell + 1]) / 2;
    const [orbit, turn] = [places[cell], turns[cell]];
    return clumping.massOf({ gas: gas[cell], height, orbit, turn, stokes: size, stirred });
  };

  const clump = (span: number) => {
    for (let cell = 0; cell < count; cell++) {
      if (!(tops[cell] > clumping.least) || !(lumps[cell] > 0)) {
        continue;
      }
      const { share, size, needed } = thickIn(cell);
      const most = needed / share;
      if (solid[cell] > most) {
        const settling = clumping.pace * share * size * turns[cell];
        const left = Math.max(most / solid[cell], Real.exp(-settling * span));
        bind(cell, (1 - left) * solid[cell], bodyIn(cell, size));
      }
    }
  };

  const gather = (span: number) => {
    for (let cell = 0; cell < count; cell++) {
      const sprung = (2 * Math.PI * (rounds[cell] - traps.sprung)) / turns[cell];
      if (!(sprung > 0) || !(lumps[cell] > 0) || !(tops[cell] > leastHeld)) {
        continue;
      }
      const [size, round] = [stokes[cell], 2 * Math.PI * places[cell]];
      const drifting = ((-(drifts[cell] + drifts[cell + 1]) / 2) * size) / (1 + size * size);
      const inward = Math.max(0, Math.min(drifting, passing[cell] / (round * lumps[cell])));
      const { ratio, lean } = leanIn(cell);
      const joining = drivenOver(leastHeld / tops[cell], lean, ratio);
      const flux = round * inward * lumps[cell] * joining;
      const lasting = (traps.turns * 2 * Math.PI) / turns[cell];
      const body = flux > 0 ? bodyIn(cell, thickIn(cell, leastHeld).size) : 0;
      if (flux * traps.share * lasting > body) {
        const height = Math.sqrt(squaredSoundOf(heat[cell])) / turns[cell];
        const share = -Real.expm1(
          (-traps.share * inward * joining * Math.min(span, sprung)) / (traps.apart * height),
        );
        bind(cell, share * lumps[cell], body);
      }
    }
  };

  const step = (span: number, stops: Stop[], got: number[]) => {
    const half = time + span / 2;
    const { landing, passed } =
      infall === undefined ? { landing: 0, passed: 0 } : fallOf(infall, time, time + span);
    const falling = (landing + passed) / span;
    const straight = passed > 0 ? landing / (landing + passed) : 1;
    const reach = infall === undefined ? 0 : infall.landing(infall.fallenBy(half));
    for (let edge = 0; edge <= count; edge++) {
      flows[edge] = level.flowAt(edge === 0 ? inner * (1 + 1e-4) : edges[edge], half, parts);
      spreads[edge] = parts.stirred;
      const moved = infall === undefined ? 0 : level.stirAt(edges[edge], half);
      stirs[edge] = moved > CALM * DRIVE.stirring ? Math.max(stirring, moved / MIXED) : stirring;
      drops[edge] = falling > 0 ? (edge < rim ? straight * landedIn(edges[edge], reach) : 1) : 0;
    }
    read(half);
    freeze();
    grow(span);
    blow(half);
    stopAt(stops);
    slide();
    eaten.fill(0);
    passing.fill(0);
    for (const kind of KINDS.keys()) {
      if (shares[kind] > 0) {
        waft(kind, span, falling);
        carry(kind, span, falling);
      }
    }
    weigh(span, falling);
    deal(stops, got);
    freeze();
    turn(span, falling);
    clump(span);
    gather(span);
    time += span;
  };

  if (infall === undefined) {
    read(0);
    const part = landedLarge(0);
    for (const kind of KINDS.keys()) {
      for (let cell = 0; cell < count; cell++) {
        const lying = shares[kind] * gas[cell];
        coarse[kind][cell] = part * lying;
        fine[kind][cell] = lying - coarse[kind][cell];
        books.landed += lying * areas[cell];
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
          dug = time;
        }
        const left = (coming ? Math.min(until, coming.hour) : until) - time;
        const most = Math.max(STEP.first, Math.min(pace * time, fresh * (time - dug)));
        step(left < STEP.last * most ? left : most, stops, got);
      }
      return got;
    },
    held: () =>
      [...fine, ...coarse, ...vapour].reduce(
        (sum, lying) => lying.reduce((all, surface, cell) => all + surface * areas[cell], sum),
        0,
      ),
    solidAt: (orbit) => lumps[cellOf(orbit)],
    stokesAt: (orbit) => stokes[cellOf(orbit)],
    grainsAt: (orbit) => {
      const cell = cellOf(orbit);
      return {
        solid: solid[cell],
        largest: sizes[cell],
        steep: tops[cell] > 0 ? 4 - leanIn(cell).lean : grains.steep.broken,
      };
    },
    bed: () => {
      const within = Math.round(level.cells.stride / stride);
      const seats = level.cells.places;
      const pooled = (valueIn: (cell: number) => number, bare: number) =>
        seats.map((_, seat) => {
          let [sum, held] = [0, 0];
          for (let cell = seat * within; cell < Math.min(count, (seat + 1) * within); cell++) {
            if (gas[cell] > TRACE) {
              sum += valueIn(cell) * gas[cell];
              held += gas[cell];
            }
          }
          return held > 0 ? sum / held : bare;
        });
      const lyingOf = (kind: number) => (cell: number) =>
        (fine[kind][cell] + coarse[kind][cell] + vapour[kind][cell]) / gas[cell];
      const rows = new Float32Array((shares.length + 1) * seats.length);
      for (const [kind, share] of shares.entries()) {
        rows.set(pooled(lyingOf(kind), share), kind * seats.length);
      }
      const larges = pooled((cell) => Real.log(sizes[cell]), Real.log(grains.fresh));
      rows.set(larges, shares.length * seats.length);
      return { time, rows };
    },
    holdingOf: clumping.holdingOf,
    leftAt: (orbit) => leftAt?.(orbit) ?? 1,
    dipAt: (orbit, height) => {
      if (leftAt === undefined) {
        return undefined;
      }
      const [near, far] = [leftAt(orbit * Real.exp(-height)), leftAt(orbit * Real.exp(height))];
      return Real.log(near / far) / (2 * height);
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
