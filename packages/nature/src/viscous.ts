import {
  faceOf,
  gasSoundOf,
  HOT,
  midHeatOf,
  SHONE,
  type Shone,
  stirredBy,
  VEIL,
  wallOf,
  warmthOf,
} from "./midplane.ts";
import type { Hearth } from "./nebula.ts";
import { type Bed, freshOf, lay, opaqueOf, plainSharesOf } from "./opacity.ts";
import { ASTRONOMICAL_UNIT, GRAVITY, SUN_MASS, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import { pebbleFrontOf } from "./solids.ts";
import { bracketedRoot } from "./solve.ts";
import { DRIVE, type Drive } from "./torque.ts";
import {
  clusterWindAt,
  ionizingReachOf,
  ionizingWindOf,
  ownShareFor,
  ownWindOf,
  xrayShareFor,
  xrayWindOf,
} from "./winds.ts";

export interface Cells {
  inner: number;
  outer: number;
  open: boolean;
  stride: number;
  edges: Float64Array;
  places: Float64Array;
  areas: Float64Array;
}

export interface Fineness {
  cells: number;
  steps: number;
}

export type Tally = (time: number) => number;

export interface Given {
  whole: number;
  landedBy: Tally;
  passedBy: Tally;
}

export interface Infall {
  whole: number;
  fallenBy: Tally;
  landing: (share: number) => number;
  glow: (mass: number, feed: number, time: number) => number;
  given?: Given;
}

export interface Setup {
  laid: (cells: Cells) => Float64Array;
  infall?: Infall;
  light: number;
  hidden?: number;
  inner: number;
  rim?: number;
  reach?: number;
  metals: number;
  shares?: number[];
  bedAt?: (time: number) => Bed | undefined;
  dustAt?: (heat: number) => number;
  drive?: Drive;
  thinnest?: number;
  gone?: number;
  kept?: boolean;
  finer?: Fineness;
  sink?: (orbit: number) => number;
  heat?: (orbit: number) => number;
}

export interface Local {
  heat: number;
  heatFall: number;
  surface: number;
  surfaceFall: number;
}

export interface Around {
  whole: number;
  ahead: number;
  wide: number;
}

const ROUND = Array.from({ length: 16 }, (_, index) => Real.cos(((index + 0.5) * Math.PI) / 16));

export function aroundOf(surfaceAt: (share: number) => number, stretch: number): Around {
  const near = surfaceAt(1 - stretch);
  if (near > 0 && surfaceAt(1 + stretch) <= near) {
    const here = surfaceAt(1);
    return { whole: here, ahead: 0, wide: here / 2 };
  }
  let whole = 0;
  let ahead = 0;
  let wide = 0;
  for (const out of ROUND) {
    const share = surfaceAt(1 + stretch * out) / ROUND.length;
    whole += share;
    ahead += share * out;
    wide += share * out * out;
  }
  return { whole, ahead, wide };
}

export type Taking = (surface: Float64Array, step: number) => Float64Array;

export interface Gale {
  taking: number;
  rate: number;
  from: number;
}

export interface Level {
  readonly time: number;
  readonly end: number;
  readonly ended: boolean;
  readonly steps: number;
  readonly mass: number;
  readonly held: number;
  readonly fallen: number;
  readonly blown: number;
  readonly escaped: number;
  readonly lifted: number;
  readonly taken: Float64Array;
  readonly cells: Cells;
  readonly infall: Infall | undefined;
  readonly caught: number;
  crossedAt(time: number): number;
  sieved(by: Tally): Tally;
  advance(until: number, taking?: Taking): void;
  stirAt(orbit: number, time: number): number;
  aroundAt(orbit: number, time: number, stretch: number): Around;
  massAt(time: number): number;
  feedAt(time: number): number;
  fallenAt(time: number): number;
  readAt(orbit: number, time: number, place: Local): void;
  flowAt(orbit: number, time: number, parts?: Flows): number;
  galeAt(time: number): Gale | null;
  blowingAt(orbit: number, time: number): number;
}

export interface Flows {
  driven: number;
  stirred: number;
  swollen: number;
}

interface Mark {
  time: number;
  passing: boolean;
  held: number;
  feed: number;
  fallen: number;
  landed: number;
  within: number;
  laid: Float64Array | null;
  heat: Float64Array | null;
  stirs: Float64Array | null;
  swift: number;
  swell: number;
  gale: Gale | null;
  blowing: Float64Array | null;
}

export const PLAIN: Fineness = { cells: 1, steps: 1 };
export const ROUGH: Fineness = { cells: 0.15, steps: 0.15 };
export const HORIZON = 30e6 * YEAR;
export const SHELTERED = 0.44e6 * YEAR;
export const GONE_GAS = 1e-6 * SUN_MASS;
const GONE_SURFACE = 1e-2;
export const TRACE = 1e-12;
const HELD_SHARE = 1 - Real.exp(-1);
const GRID = { stride: 1 / 16, least: 32, far: 1000 * ASTRONOMICAL_UNIT, reaches: 10 };
const STEP = {
  share: 0.01,
  renewed: 1e-4,
  least: 10 * YEAR,
  slower: 1 / 4,
  lights: 8,
  blown: 0.03,
};
export const MEMORY = 0.1;
const STRIPPED_MOST = 0.9;
const END_CLOSE = 1e-9;
const MARKED = 0.03;
const SETTLED = 1e-9;
export const HEAVY = {
  from: 2,
  least: 1,
  short: { most: 0.14, under: 1.69, steep: 1.15 },
  long: { most: 1.4e-3, steep: 1.25, light: 1e-2 },
};
export const BLOWN = {
  middle: 4.5e-3,
  fed: 5.9e-3,
  hard: 0.4,
  slim: 0.1,
  thick: 1.5,
  steep: 0.75,
  inner: { from: 0.2, steep: 1.4 },
  edge: 0.9,
};
const FACING = 0.5;
const NUDGED = { by: 1e-3, log: Real.log1p(1e-3), most: 50 };
const DRAWN = { from: 0.75 * HOT.heat, close: 1e-5, rounds: 12, root: 1e-5, least: 1e-3 };
const STAR_SEED = 1e-3;

export const landedIn = (orbit: number, reach: number) =>
  orbit >= reach ? 1 : 1 - Math.sqrt(1 - Math.sqrt(orbit / reach));

export function fallOf({ whole, fallenBy, given }: Infall, from: number, to: number) {
  return given === undefined
    ? { landing: whole * Math.max(0, fallenBy(to) - fallenBy(from)), passed: 0 }
    : {
        landing: Math.max(0, given.landedBy(to) - given.landedBy(from)),
        passed: Math.max(0, given.passedBy(to) - given.passedBy(from)),
      };
}

const comingTo = ({ whole, fallenBy, given }: Infall, at: number) =>
  given === undefined
    ? whole * (1 - fallenBy(at))
    : given.whole - given.landedBy(at) - given.passedBy(at);

export function heavyStirOf(share: number): (toomre: number) => number {
  const { from, least, short, long } = HEAVY;
  const starry = Real.pow(Math.max(0, 1 - share), short.steep);
  const heavy = Real.pow(Math.max(long.light, share), long.steep);
  return (toomre) => {
    const calm = Math.max(least, toomre);
    if (!(calm < from)) {
      return 0;
    }
    const near = short.most * Math.max(0, short.under / (calm * calm) - 1) * starry;
    const far = (long.most * (from - calm)) / (heavy * Math.sqrt(calm));
    return Math.sqrt(near * near + far * far);
  };
}

export function blownStirOf(fed: number, slim: number): number {
  const { middle, hard, thick } = BLOWN;
  return middle * Real.pow(Math.min(1, fed) / BLOWN.fed, hard) * Real.pow(slim / BLOWN.slim, thick);
}

export function blownInOf(share: number): number {
  const { inner, steep } = BLOWN;
  return (
    Real.pow(2 * Math.min(1, Math.max(inner.from, share)), steep) *
    Real.pow(Math.min(1, share / inner.from), inner.steep)
  );
}

export function cellsOf(
  inner: number,
  rim = Number.POSITIVE_INFINITY,
  finer = 1,
  reach = 0,
): Cells {
  const far = Math.max(GRID.far, GRID.reaches * Math.max(reach, inner));
  const open = rim > far;
  const outer = open ? far : rim;
  const span = Real.log(outer / inner);
  const count = Math.ceil(finer * Math.max(GRID.least, span / GRID.stride));
  const stride = span / count;
  const edges = Float64Array.from({ length: count + 1 }, (_, cell) =>
    cell === count ? outer : inner * Real.exp(cell * stride),
  );
  const places = Float64Array.from({ length: count }, (_, cell) =>
    Math.sqrt(edges[cell] * edges[cell + 1]),
  );
  const areas = places.map(
    (_, cell) => Math.PI * (edges[cell + 1] * edges[cell + 1] - edges[cell] * edges[cell]),
  );
  return { inner, outer, open, stride, edges, places, areas };
}

export function levelOf(star: Hearth, setup: Setup): Level {
  const finer = setup.finer ?? PLAIN;
  const cells = cellsOf(setup.inner, setup.rim, finer.cells, setup.reach);
  const { inner, outer, open, stride, edges, places, areas } = cells;
  const count = places.length;
  const drive = setup.drive ?? DRIVE;
  const { stirring, draining, lever } = drive;
  const thinnest = setup.thinnest ?? GONE_SURFACE;
  const gone = setup.gone ?? GONE_GAS;
  const hidden = setup.hidden ?? 0;
  const share = STEP.share / finer.steps;
  const surface = setup.laid(cells);
  const laid = surface.reduce((sum, value, cell) => sum + value * areas[cell], 0);
  const turns = places.map((orbit) => Math.sqrt((GRAVITY * star.mass) / (orbit * orbit * orbit)));
  const roots = places.map(Math.sqrt);
  const sound = gasSoundOf(1);
  const kinetics = turns.map((turn) => sound / turn);
  const across = edges.map((edge, cell) => {
    if (cell === count && !open) {
      return 0;
    }
    const left = cell === 0 ? inner : places[cell - 1];
    const right = cell === count ? outer : places[cell];
    return (6 * Math.PI * Math.sqrt(edge)) / (right - left);
  });
  const lifts = places.map(
    (orbit, cell) =>
      (3 * draining * kinetics[cell] * areas[cell]) / (4 * (lever - 1) * orbit * orbit),
  );
  const blownBy = (grains: "grown" | "fresh") =>
    Array.from(places, (orbit) => clusterWindAt(star.mass, setup.light, orbit, grains));
  const { dustAt } = setup;
  let isGrown = dustAt === undefined;
  let clusterAt = blownBy(isGrown ? "grown" : "fresh");
  const bared = places.findIndex((orbit, cell) => clusterAt[cell](1) > 0 && orbit > 0);
  const xrayShares = edges.map(xrayShareFor(star.mass));
  const ionized = ionizingReachOf(star.mass);
  const ionizedShares = edges.map((edge) => (edge > ionized ? 1 - Math.sqrt(ionized / edge) : 0));
  const ownShares = edges.map(ownShareFor(star.mass));
  const given = setup.sink === undefined ? null : places.map(setup.sink);
  const steady = setup.heat === undefined ? null : places.map(setup.heat);
  const heat = new Float64Array(count).fill(100);
  const idle = stirring - (drive.warming ?? stirring);
  const warmthIn = (cell: number, mass: number, stir: number) =>
    warmthOf(mass, stir - idle, places[cell]);
  const shares = setup.shares ?? plainSharesOf(setup.metals);
  const beds = Array.from(turns, (turn) => freshOf(shares, turn));
  const opaques = beds.map(opaqueOf);
  let laidBed: Bed | undefined;
  const warmths = Array.from(places, (_, cell) => warmthIn(cell, star.mass, stirring));
  const [lower, middle, upper, right, flow, pull, rates, taken, stirred, strips] = Array.from(
    { length: 10 },
    () => new Float64Array(count),
  );
  const winds = { xray: 0, ionizing: 0, own: 0 };
  const shone: Shone = { glow: 0, grazing: 0 };
  const marks: Mark[] = [];
  let [time, steps, step, held, leaving] = [0, 0, STEP.least, laid, 0];
  let [poured, fallen, blown, escaped, lifted] = [0, 0, 0, 0, 0];
  let [landed, within] = [0, 0];
  let gale: Gale | null = null;
  let [end, ended, warmed, blowing] = [Number.POSITIVE_INFINITY, false, false, 0];
  const { infall } = setup;
  const stirs = new Float64Array(count).fill(stirring);
  const [sources, climbs, walls, before, about] = Array.from(
    { length: 5 },
    () => new Float64Array(count),
  );
  const logs = places.map(Real.log);
  const [heights, raises, depths, shades] = Array.from(
    { length: 4 },
    () => new Float64Array(count),
  );
  const veiling = VEIL.opacity * VEIL.share * Real.pow(10, setup.metals);
  let [swift, growing, falling, landing, missed] = [1, 0, 0, 0, 0];
  const shining = { feed: 0, time: 0 };
  const starNow = () =>
    infall === undefined ? star.mass : Math.min(star.mass, Math.max(fallen, STAR_SEED * star.mass));

  const comingAt = (at: number) => (infall === undefined ? 0 : comingTo(infall, at));

  const fallIn = () => {
    if (infall === undefined || (poured > 0 && falling === 0)) {
      return;
    }
    const fall = fallOf(infall, time, time + step);
    landing = fall.landing / step;
    falling = landing + fall.passed / step;
    const reach = infall.landing((infall.fallenBy(time) + infall.fallenBy(time + step)) / 2);
    missed = landing * landedIn(inner, reach);
    for (let cell = 0; cell < count; cell++) {
      sources[cell] = landing * (landedIn(edges[cell + 1], reach) - landedIn(edges[cell], reach));
    }
    sources[count - 1] += landing * (1 - landedIn(outer, reach)) + fall.passed / step;
  };

  const face = () => {
    const ring = star.glow(time) > 0 ? (VEIL.ring * star.grazing(time)) / star.glow(time) : 0;
    for (let cell = 0; cell < count; cell++) {
      const depth = veiling * surface[cell];
      depths[cell] = depth > 0 ? Real.log(depth) : 0;
      shades[cell] = depth / (1 + depth);
    }
    const wide = Math.max(2, FACING / stride);
    const reach = Math.floor(wide);
    const riseIn = (cell: number) => {
      let all = 0;
      let places = 0;
      let values = 0;
      let squares = 0;
      let both = 0;
      for (let at = Math.max(0, cell - reach); at <= Math.min(count - 1, cell + reach); at++) {
        const off = at - cell;
        const weight = shades[at] * (1 - (off / wide) * (off / wide));
        all += weight;
        places += weight * off;
        values += weight * depths[at];
        squares += weight * off * off;
        both += weight * off * depths[at];
      }
      const spread = all * squares - places * places;
      return spread > 0 ? (all * both - places * values) / (spread * stride) : 0;
    };
    for (let cell = 0; cell < count; cell++) {
      if (!(surface[cell] > TRACE)) {
        raises[cell] = 0;
        continue;
      }
      const veil = { depth: veiling * surface[cell], rise: riseIn(cell) };
      const slim = Math.sqrt(sound * heat[cell]) / (turns[cell] * swift * places[cell]);
      const { height, flare } = faceOf(veil, ring / places[cell], slim, heights[cell] || undefined);
      heights[cell] = height;
      raises[cell] = (height * flare) / SHONE.flare;
    }
  };

  const settled = { stir: stirring, heat: 0, warmth: warmths[0] };
  const gusts = new Float64Array(count);
  const half = Math.LN2 / stride;
  const blow = () => {
    gusts.fill(0);
    if (!(falling > 0 && held > 0)) {
      return;
    }
    let [last, short] = [0, BLOWN.edge * held];
    while (last < count - 1 && short > surface[last] * areas[last]) {
      short -= surface[last] * areas[last];
      last++;
    }
    const spot = last - 0.5 + Math.min(1, short / (surface[last] * areas[last]));
    const placeAt = (cells: number) => places[0] * Real.exp(cells * stride);
    const turnAt = (cells: number) => turns[0] * swift * Real.exp(-1.5 * cells * stride);
    const middle = Math.max(0, spot - half);
    const near = Math.min(count - 2, Math.floor(middle));
    const warm = heat[near] + (middle - near) * (heat[near + 1] - heat[near]);
    const fed = (2 * Math.PI * falling) / (turnAt(spot) * held);
    const slim = Math.sqrt(sound * warm) / (turnAt(middle) * placeAt(middle));
    const top = blownStirOf(fed, slim);
    const rim = placeAt(spot);
    for (let cell = 0; cell < count; cell++) {
      gusts[cell] = top * blownInOf(places[cell] / rim);
    }
  };
  let heavy = { share: 0, stirAt: heavyStirOf(0) };
  const heavyAt = (share: number) => {
    heavy = share === heavy.share ? heavy : { share, stirAt: heavyStirOf(share) };
    return heavy.stirAt;
  };
  const lackingAt = (stir: number, cell: number, lying: number, now: number, guess: number) => {
    settled.stir = stir;
    settled.warmth = warmthIn(cell, now, stir);
    settled.heat = midHeatOf(
      settled.warmth,
      shone,
      lying,
      opaques[cell],
      guess,
      walls[cell],
      raises[cell],
    );
    const toomre =
      (Math.sqrt(sound * settled.heat) * turns[cell] * swift) / (Math.PI * GRAVITY * lying);
    return stirring + gusts[cell] + heavyAt(held / (held + now))(toomre) - stir;
  };
  const search = (cell: number, lying: number, now: number, guess: number, lacking: number) => {
    const calm = stirring + gusts[cell];
    const missAt = (stir: number) => lackingAt(stir, cell, lying, now, guess);
    let last = { at: calm, miss: lacking };
    const start = stirs[cell];
    const high = calm + heavyAt(held / (held + now))(0);
    if (missAt(high) >= 0) {
      return;
    }
    const { value } = bracketedRoot(missAt, calm, high, SETTLED * calm, "warmth", {
      start,
      step: (at, miss) => {
        const slope = at === last.at ? -1 : (miss - last.miss) / (at - last.at);
        last = { at, miss };
        return at - miss / slope;
      },
    });
    missAt(value);
  };
  const settle = (cell: number, lying: number, now: number, guess: number) => {
    const lacking = lackingAt(stirring + gusts[cell], cell, lying, now, guess);
    if (!(lacking <= 0)) {
      search(cell, lying, now, guess, lacking);
    }
  };
  const isWalled = (cell: number) => cell > 0 && (cell < count - 1 || !open);
  const stirUp = (cell: number, now: number, lying: number) => {
    climbs[cell] = 0;
    const calm = stirring + gusts[cell];
    if (!(lying > 0)) {
      stirs[cell] = calm;
      warmths[cell] = warmthIn(cell, now, calm);
      return;
    }
    settle(cell, lying, now, heat[cell]);
    const { heat: warm, warmth } = settled;
    const stir = stirredBy(settled.stir, warm);
    stirs[cell] = stir;
    heat[cell] = warm;
    warmths[cell] = warmth;
    if (stir > calm && isWalled(cell)) {
      settle(cell, lying * (1 + NUDGED.by), now, warm);
      const nudged = stirredBy(settled.stir, settled.heat);
      const climb = Real.log((nudged * settled.heat) / (stir * warm)) / NUDGED.log;
      climbs[cell] = Math.min(NUDGED.most, Math.max(0, climb));
    }
  };

  const isHot = (cell: number) => heat[cell] > DRAWN.from && about[cell] > 0 && isWalled(cell);
  const [hotHeat, hotStirs] = [new Float64Array(count), new Float64Array(count)];
  const keepHot = () => {
    for (let cell = 0; cell < count; cell++) {
      hotHeat[cell] = isHot(cell) ? heat[cell] : 0;
      hotStirs[cell] = stirs[cell];
    }
  };
  const flowIn = (cell: number) =>
    (stirs[cell] * kinetics[cell] * heat[cell] * roots[cell]) / swift;
  const warmUp = () => {
    if (infall !== undefined) {
      keepHot();
    }
    const isLitAnew = falling > 0 || steps % STEP.lights === 0;
    if (steps % STEP.lights === 0) {
      shone.glow = star.glow(time);
      shone.grazing = star.grazing(time);
    }
    const now = starNow();
    if (infall !== undefined) {
      swift = Math.sqrt(now / star.mass);
      growing = feeding();
      const kept = time > 0 ? Real.pow(shining.time / time, 1 / MEMORY) : 0;
      shining.feed = growing + kept * (shining.feed - growing);
      shining.time = time;
      if (isLitAnew) {
        shone.glow = infall.glow(now, shining.feed, time);
        walls.set(logs.map(wallOf(shone.glow)));
      }
    }
    if (steady === null && isLitAnew) {
      face();
    }
    const swell = now < star.mass ? growing / now : 0;
    if (infall !== undefined) {
      blow();
    }
    for (let cell = 0; cell < count; cell++) {
      if (infall !== undefined) {
        stirUp(cell, now, surface[cell]);
      }
      const isSettled = infall !== undefined && surface[cell] > 0;
      heat[cell] =
        steady?.[cell] ??
        (isSettled
          ? heat[cell]
          : midHeatOf(
              warmths[cell],
              shone,
              surface[cell],
              opaques[cell],
              heat[cell],
              walls[cell],
              raises[cell],
            ));
      const kinetic = (kinetics[cell] * heat[cell]) / swift;
      flow[cell] = flowIn(cell);
      pull[cell] =
        3 * Math.PI * draining * kinetic + 2 * Math.PI * places[cell] * places[cell] * swell;
    }
    warmed = true;
  };
  const feeding = () => (across[0] * flow[0] + pull[0]) * surface[0] + missed;
  const liftedAt = (cell: number) => (lifts[cell] * heat[cell]) / swift;

  const movedSince = (then: Mark) =>
    time >= then.time * (1 + MARKED) ||
    held <= then.held * (1 - MARKED) ||
    feeding() <= then.feed * (1 - 2 * MARKED);

  const mark = (always: boolean) => {
    const last = marks.at(-1);
    const isPassing = last?.passing === true;
    const settled = isPassing ? marks.at(-2) : last;
    const isDue =
      last === undefined ||
      settled === undefined ||
      movedSince(settled) ||
      (time === hidden && time > last.time);
    if (isDue || (always && time > last.time)) {
      if (isPassing) {
        marks.pop();
      }
      const isRead = setup.kept === true || last === undefined;
      const readOf = (row: Float64Array, hot: Float64Array) =>
        row.map((value, cell) => (hotHeat[cell] > 0 ? hot[cell] : value));
      marks.push({
        time,
        passing: !isDue,
        held,
        feed: feeding(),
        fallen,
        landed,
        within,
        laid: isRead ? surface.map((value, cell) => value * places[cell]) : null,
        heat: isRead ? readOf(heat, hotHeat) : null,
        stirs: isRead && infall !== undefined ? readOf(stirs, hotStirs) : null,
        swift,
        swell: starNow() < star.mass ? growing / starNow() : 0,
        gale,
        blowing: isRead ? rates.map((rate, cell) => rate + liftedAt(cell) * surface[cell]) : null,
      });
    }
  };

  const stripped = (span: number) => {
    let [left, lost] = [span, 0];
    gale = null;
    while (left > 0) {
      let peak = bared;
      for (let cell = bared; cell < count; cell++) {
        if (Math.abs(surface[cell] - stirred[cell]) > STEP.renewed * stirred[cell]) {
          strips[cell] = clusterAt[cell](surface[cell]);
          stirred[cell] = surface[cell];
        }
        peak = strips[cell] > strips[peak] ? cell : peak;
      }
      if (!isGrown && dustAt !== undefined) {
        isGrown = pebbleFrontOf(star.mass, dustAt(heat[peak]), time) >= places[peak];
        if (isGrown) {
          clusterAt = blownBy("grown");
          stirred.fill(0);
          continue;
        }
      }
      const [near, top, far] = [
        peak > bared ? strips[peak - 1] : 0,
        strips[peak],
        peak < count - 1 ? strips[peak + 1] : 0,
      ];
      if (!(top > 0)) {
        break;
      }
      const bend = near - 2 * top + far;
      const lean = bend < 0 ? (near - far) / (2 * bend) : 0;
      const within = 0.5 - Math.max(-0.5, Math.min(0.5, lean));
      let beyond = within * surface[peak] * areas[peak];
      let taking = strips[peak] * beyond;
      for (let cell = peak + 1; cell < count; cell++) {
        const lying = surface[cell] * areas[cell];
        beyond += lying;
        taking += strips[cell] * lying;
      }
      if (!(taking > 0)) {
        break;
      }
      const rate = taking / beyond;
      gale ??= { taking, rate, from: edges[peak + 1] * Real.exp(-within * stride) };
      const isLast = rate * left <= STRIPPED_MOST * beyond;
      const gust = isLast ? rate * left : STRIPPED_MOST * beyond;
      surface[peak] *= 1 - (within * gust) / beyond;
      for (let cell = peak + 1; cell < count; cell++) {
        surface[cell] *= 1 - gust / beyond;
      }
      lost += gust;
      left = isLast ? 0 : left - gust / rate;
    }
    return lost;
  };

  const blowOwn = () => {
    if (given !== null) {
      for (let cell = 0; cell < count; cell++) {
        rates[cell] = given[cell] * areas[cell];
      }
      return;
    }
    let within = 0;
    for (let cell = 0; cell < count; cell++) {
      const lying = surface[cell] * areas[cell];
      const reached =
        lying > 0 ? Math.max(0, Math.min(1, (HELD_SHARE * held - within) / lying)) : 0;
      within += lying;
      const hard =
        winds.xray * reached * (xrayShares[cell + 1] - xrayShares[cell]) +
        winds.ionizing * (ionizedShares[cell + 1] - ionizedShares[cell]);
      rates[cell] = Math.max(hard, winds.own * (ownShares[cell + 1] - ownShares[cell]));
    }
  };

  const solve = (sinks: Float64Array | null) => {
    for (let cell = 0; cell < count; cell++) {
      const eaten = sinks === null ? 0 : sinks[cell] * areas[cell];
      middle[cell] =
        areas[cell] / step +
        (across[cell] + across[cell + 1]) * flow[cell] * (1 + climbs[cell]) +
        pull[cell] +
        liftedAt(cell) +
        eaten;
      lower[cell] = cell > 0 ? -across[cell] * flow[cell - 1] * (1 + climbs[cell - 1]) : 0;
      upper[cell] =
        cell < count - 1
          ? -across[cell + 1] * flow[cell + 1] * (1 + climbs[cell + 1]) - pull[cell + 1]
          : 0;
      right[cell] = (areas[cell] * before[cell]) / step;
      if (infall !== undefined) {
        const [near, far] = [Math.max(0, cell - 1), Math.min(count - 1, cell + 1)];
        right[cell] +=
          sources[cell] +
          (across[cell] + across[cell + 1]) * flow[cell] * climbs[cell] * about[cell] -
          across[cell] * flow[near] * climbs[near] * about[near] -
          across[cell + 1] * flow[far] * climbs[far] * about[far];
      }
    }
    for (let cell = 1; cell < count; cell++) {
      const factor = lower[cell] / middle[cell - 1];
      middle[cell] -= factor * upper[cell - 1];
      right[cell] -= factor * right[cell - 1];
    }
    surface[count - 1] = right[count - 1] / middle[count - 1];
    for (let cell = count - 2; cell >= 0; cell--) {
      surface[cell] = (right[cell] - upper[cell] * surface[cell + 1]) / middle[cell];
    }
  };

  const lyingFor = (cell: number, now: number) => {
    const from = about[cell];
    const grown = (1 + climbs[cell]) * (surface[cell] / from - 1);
    const share = Math.max(DRAWN.least, 1 + grown);
    const wanted = Real.log(stirs[cell] * heat[cell] * from * share);
    const missAt = (at: number) => {
      const lying = Real.exp(at);
      settle(cell, lying, now, heat[cell]);
      return wanted - Real.log(stirredBy(settled.stir, settled.heat) * settled.heat * lying);
    };
    const start = Real.log(Math.max(DRAWN.least * from, surface[cell]));
    const known = missAt(start);
    if (Math.abs(known) < DRAWN.close && surface[cell] > 0) {
      return surface[cell];
    }
    const [still, moved] = [Real.log(from), Real.log(from * share)];
    let last = { at: still, miss: Real.log(share) };
    const { value } = bracketedRoot(
      missAt,
      Math.min(still, moved),
      Math.max(still, moved),
      DRAWN.root,
      "warmth",
      {
        start,
        known,
        step: (at, miss) => {
          const slope = at === last.at ? -1 : (miss - last.miss) / (at - last.at);
          last = { at, miss };
          return at - miss / slope;
        },
      },
    );
    return Real.exp(value);
  };

  const draw = (sinks: Float64Array | null) => {
    before.set(surface);
    about.set(surface);
    solve(sinks);
    if (infall === undefined) {
      return;
    }
    const now = starNow();
    for (let round = 0; round < DRAWN.rounds; round++) {
      let apart = 0;
      for (let cell = 0; cell < count; cell++) {
        if (isHot(cell)) {
          about[cell] = lyingFor(cell, now);
          apart = Math.max(apart, Math.abs(surface[cell] / about[cell] - 1));
        }
      }
      if (!(apart > DRAWN.close)) {
        return;
      }
      for (let cell = 0; cell < count; cell++) {
        if (isHot(cell)) {
          stirUp(cell, now, about[cell]);
          flow[cell] = flowIn(cell);
        }
      }
      solve(sinks);
    }
  };

  const spread = (sinks: Float64Array | null) => {
    draw(sinks);
    const fed = feeding() * step;
    const past = across[count] * flow[count - 1] * surface[count - 1] * step;
    leaving = fed + past - falling * step;
    poured += falling * step;
    landed += landing * step;
    within += missed * step;
    fallen += fed;
    escaped += past;
    for (let cell = 0; cell < count; cell++) {
      const rising = liftedAt(cell) * surface[cell] * step;
      const eaten = sinks === null ? 0 : sinks[cell] * areas[cell] * surface[cell] * step;
      lifted += rising;
      taken[cell] += eaten;
      leaving += rising + eaten;
    }
  };

  const loseToWinds = () => {
    if (time >= hidden && bared >= 0) {
      const gust = stripped(step);
      blown += gust;
      leaving += gust;
    }
    blowOwn();
    let kept = 0;
    for (let cell = 0; cell < count; cell++) {
      const lost = Math.min(surface[cell], (rates[cell] * step) / areas[cell]);
      blown += lost * areas[cell];
      leaving += lost * areas[cell];
      surface[cell] -= lost;
      kept += surface[cell] * areas[cell];
    }
    held = kept;
  };

  const walk = (sinks: Float64Array | null) => {
    const [since, whole] = [time, step];
    const passes = blowing > 0 ? (blowing * whole) / (STEP.blown * held) : 0;
    const parts = Math.max(1, Math.ceil(Math.min(passes, whole / STEP.least)));
    let left = 0;
    step = whole / parts;
    for (let part = 0; part < parts; part++) {
      time = since + part * step;
      fallIn();
      spread(sinks);
      loseToWinds();
      left += leaving;
    }
    [time, step, leaving] = [since, whole, left];
  };

  const thickest = () => surface.reduce((most, value) => Math.max(most, value), 0);
  const fellTo = (line: number, then: number, now: number) => {
    if (now >= line) {
      return 1;
    }
    return then > line ? (then - line) / (then - now) : 0;
  };

  const layBed = () => {
    const bed = setup.bedAt?.(time);
    if (bed === undefined || bed === laidBed) {
      return;
    }
    laidBed = bed;
    warmed = false;
    for (let cell = 0; cell < count; cell++) {
      lay(bed, cell, beds[cell]);
    }
  };

  const advance = (until: number, taking?: Taking) => {
    while (time < until && end === Number.POSITIVE_INFINITY) {
      layBed();
      if (!warmed) {
        warmUp();
      }
      mark(false);
      if (steps % STEP.lights === 0) {
        winds.xray = xrayWindOf(star.mass, star.xray(time));
        winds.ionizing = ionizingWindOf(star.mass, star.ionizing(time));
        winds.own = ownWindOf(star.mass, star.far(time, feeding()));
      }
      const fading = leaving > 0 ? (share * held * step) / leaving : Number.POSITIVE_INFINITY;
      const calm = Math.min(
        Math.max(STEP.least, share * time),
        Math.max(fading, STEP.slower * step, STEP.least),
      );
      const stop = Math.min(until, HORIZON, time < hidden ? hidden : HORIZON);
      const left = stop - time;
      step = left <= calm ? left : left < 2 * calm ? left / 2 : calm;
      const [heldThen, mostThen, blownThen] = [held, thickest(), blown];
      walk(taking?.(surface, step) ?? null);
      blowing = (blown - blownThen) / step;
      steps++;
      const next = left <= calm ? stop : time + step;
      warmed = false;
      const thinned = Math.min(
        fellTo(gone, heldThen, held),
        fellTo(thinnest, mostThen, thickest()),
      );
      if (thinned < 1 && comingAt(next) < gone) {
        const drained =
          comingAt(time) > gone
            ? bracketedRoot((at) => comingAt(at) - gone, time, next, END_CLOSE * next, null).over
            : time;
        end = Math.max(STEP.least, drained, time + thinned * (next - time));
        ended = true;
      }
      time = next;
      if (time >= HORIZON) {
        end = Math.min(end, HORIZON);
      }
    }
    if (!warmed) {
      warmUp();
    }
    mark(true);
  };

  let after = 1;
  const seek = (at: number) => {
    while (after > 1 && marks[after - 1].time >= at) {
      after--;
    }
    while (after < marks.length - 1 && marks[after].time < at) {
      after++;
    }
    const [from, to] = [marks[Math.min(after, marks.length) - 1], marks[after] ?? marks[0]];
    const part = to.time > from.time ? (at - from.time) / (to.time - from.time) : 0;
    return { from, to, part: Math.max(0, Math.min(1, part)) };
  };
  const recalled = <T>(of: (at: number) => T) => {
    let [hour, newest, known]: [number, Mark?, T?] = [Number.NaN];
    return (at: number): T => {
      const last = marks[marks.length - 1];
      if (at !== hour || last !== newest) {
        [hour, newest, known] = [at, last, of(at)];
      }
      return known as T;
    };
  };
  const spellAt = recalled(seek);
  const told = (key: "held" | "feed" | "fallen" | "within" | "swift" | "swell") => (at: number) => {
    const { from, to, part } = spellAt(at);
    return from[key] + part * (to[key] - from[key]);
  };
  const [heldAt, fallenAt, withinAt] = [told("held"), told("fallen"), told("within")];
  const sieved = (by: Tally): Tally => {
    const shares = marks.map((from, at) => {
      const to = marks[at + 1] ?? from;
      const came = to.landed - from.landed;
      return came > 0 ? Math.min(1, (to.within - from.within) / came) : 1;
    });
    const kept = [by(marks[0].time)];
    for (let at = 1; at < marks.length; at++) {
      kept.push(kept[at - 1] + shares[at - 1] * (by(marks[at].time) - by(marks[at - 1].time)));
    }
    return (time) => {
      seek(time);
      const last = time > marks[marks.length - 1].time ? marks.length - 1 : after - 1;
      return kept[last] + shares[last] * (by(time) - by(marks[last].time));
    };
  };
  const fedAt = (at: number) => {
    const { from, to, part } = spellAt(at);
    if (to.time <= from.time) {
      return from.feed;
    }
    const mean = (to.fallen - from.fallen) / (to.time - from.time);
    const [drop, rest] = [from.feed - to.feed, mean - to.feed];
    return drop * rest > 0 && Math.abs(rest) < Math.abs(drop)
      ? to.feed + drop * Real.pow(1 - part, drop / rest - 1)
      : mean;
  };
  const [swiftAt, swellAt] = [told("swift"), told("swell")];
  const stirIn = (cell: number, at: number) => {
    const { from, to, part } = spellAt(at);
    const [one, two] = [from.stirs?.[cell] ?? stirring, to.stirs?.[cell] ?? stirring];
    return one + part * (two - one);
  };
  const profilesAt = recalled((at) => {
    const { from, to, part } = at > 0 ? seek(at) : { from: marks[0], to: marks[0], part: 0 };
    if (from.laid === null || from.heat === null) {
      throw new Error("the rings of this disk were not kept");
    }
    return part > 0 && to.laid !== null && to.heat !== null
      ? { laid: [from.laid, to.laid], heat: [from.heat, to.heat], part }
      : { laid: [from.laid, from.laid], heat: [from.heat, from.heat], part: 0 };
  });
  const nodeOf = (rows: Float64Array[], part: number, cell: number, wall: boolean) => {
    const from = rows[0];
    const to = rows[1];
    if (cell < 0) {
      return wall ? from[0] + part * (to[0] - from[0]) : 0;
    }
    if (cell >= count) {
      return wall || !open ? from[count - 1] + part * (to[count - 1] - from[count - 1]) : 0;
    }
    return from[cell] + part * (to[cell] - from[cell]);
  };
  const spotOf = (orbit: number) => Real.log(orbit / inner) / stride - 0.5;
  const heatIn = (rows: Float64Array[], part: number, there: number, place: Local) => {
    const spot = Math.max(-0.5, Math.min(count - 0.5, there));
    const cell = Math.floor(spot);
    const one = nodeOf(rows, part, cell - 1, true);
    const two = nodeOf(rows, part, cell, true);
    const three = nodeOf(rows, part, cell + 1, true);
    const four = nodeOf(rows, part, cell + 2, true);
    const near = spot - cell;
    const low = (three - one) / two;
    const high = (four - two) / three;
    place.heat = two + near * (three - two);
    place.heatFall = -(low + near * (high - low)) / (2 * stride);
  };
  const lyingIn = (rows: Float64Array[], part: number, there: number) => {
    const spot = Math.min(count - 0.5, there);
    if (spot <= -0.5) {
      return 0;
    }
    const cell = Math.floor(spot);
    const low = nodeOf(rows, part, cell, false);
    const high = nodeOf(rows, part, cell + 1, false);
    const near = spot - cell;
    return cell < 0 ? high * (2 * near - 1) : low + near * (high - low);
  };
  const readAt = (orbit: number, at: number, place: Local) => {
    const { laid, heat: warmth, part } = profilesAt(at);
    const spot = spotOf(orbit);
    heatIn(warmth, part, spot, place);
    const isIn = orbit > inner && orbit <= outer && at < end;
    const lying = isIn ? lyingIn(laid, part, spot) / orbit : 0;
    place.surface = lying > TRACE ? lying : 0;
    const height = Math.sqrt((sound * place.heat * orbit) / (GRAVITY * star.mass));
    const within = lyingIn(laid, part, spotOf(orbit * (1 - height)));
    const beyond = lyingIn(laid, part, spotOf(orbit * (1 + height)));
    const both = within + beyond;
    place.surfaceFall = both > 0 ? 1 - (beyond - within) / (height * both) : 1;
  };
  const aroundAt = (orbit: number, at: number, stretch: number) => {
    const { laid, part } = profilesAt(at);
    const lying = (place: number) =>
      place > inner && at < end ? Math.max(0, lyingIn(laid, part, spotOf(place))) / place : 0;
    return aroundOf((share) => lying(share * orbit), stretch);
  };
  const flowsAt = recalled((at) => {
    const { laid, heat: warmth, part } = profilesAt(at);
    const [then, swell] = [swiftAt(at), swellAt(at)];
    const passing = (cell: number) => {
      const lying = nodeOf(laid, part, cell, false) / places[cell];
      return (lying * kinetics[cell] * nodeOf(warmth, part, cell, true)) / then;
    };
    const through = (edge: number) => {
      const near = edge > 0 ? passing(edge - 1) * roots[edge - 1] * stirIn(edge - 1, at) : 0;
      const far = edge < count ? passing(edge) : 0;
      const pushed = edge < count ? far * roots[edge] * stirIn(edge, at) : 0;
      const swollen =
        edge < count ? 2 * Math.PI * places[edge] * nodeOf(laid, part, edge, false) * swell : 0;
      const stirred = across[edge] * (pushed - near);
      const driven = 3 * Math.PI * draining * far;
      return { driven, stirred, swollen, whole: stirred + driven + swollen };
    };
    let last = { edge: 0, low: through(0), high: through(1) };
    return (edge: number) => {
      if (edge !== last.edge) {
        const low = edge === last.edge + 1 ? last.high : through(edge);
        last = { edge, low, high: through(edge + 1) };
      }
      return last;
    };
  });
  const flowAt = (orbit: number, at: number, parts?: Flows) => {
    if (!(orbit < outer) || at >= end) {
      if (parts) {
        [parts.driven, parts.stirred, parts.swollen] = [0, 0, 0];
      }
      return 0;
    }
    const spot = Math.max(0, Real.log(orbit / inner) / stride);
    const { edge, low, high } = flowsAt(at)(Math.min(count - 1, Math.floor(spot)));
    const part = spot - edge;
    if (parts) {
      parts.driven = low.driven + part * (high.driven - low.driven);
      parts.stirred = low.stirred + part * (high.stirred - low.stirred);
      parts.swollen = low.swollen + part * (high.swollen - low.swollen);
    }
    return low.whole + part * (high.whole - low.whole);
  };
  warmUp();
  mark(true);
  return {
    get time() {
      return time;
    },
    get end() {
      return end;
    },
    get ended() {
      return ended;
    },
    get steps() {
      return steps;
    },
    get held() {
      return held;
    },
    get fallen() {
      return fallen;
    },
    get blown() {
      return blown;
    },
    get escaped() {
      return escaped;
    },
    get lifted() {
      return lifted;
    },
    get mass() {
      return laid + poured;
    },
    taken,
    cells,
    infall,
    get caught() {
      return poured - within;
    },
    crossedAt: (at) => fallenAt(at) - withinAt(at),
    sieved,
    advance,
    stirAt: (orbit, at) => {
      const spot = Math.max(0, Math.min(count - 1, spotOf(orbit)));
      const cell = Math.min(count - 2, Math.floor(spot));
      const low = stirIn(cell, at);
      return low + (spot - cell) * (stirIn(cell + 1, at) - low);
    },
    aroundAt,
    massAt: (at) => (at >= end ? 0 : heldAt(at)),
    feedAt: (at) => (at >= end ? 0 : fedAt(at)),
    fallenAt,
    readAt,
    flowAt,
    galeAt: (at) => {
      const { from, to, part } = spellAt(at);
      return at >= end ? null : part < 0.5 ? from.gale : to.gale;
    },
    blowingAt: (orbit, at) => {
      const { from, to, part } = spellAt(at);
      const cell = Math.floor(spotOf(orbit) + 0.5);
      const blowing = part < 0.5 ? from.blowing : to.blowing;
      return at >= end || cell < 0 || cell >= count ? 0 : (blowing?.[cell] ?? 0) / areas[cell];
    },
  };
}
