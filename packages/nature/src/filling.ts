import { FILLINGS } from "./fillings.ts";
import { BOLTZMANN, DALTON, EARTH_MASS, GAS_WEIGHT, GRAVITY } from "./physics.ts";
import * as Real from "./real.ts";
import type { Axis } from "./spans.ts";

export interface Filling {
  core: number;
  kind: "runs" | "fills";
  low: number;
  step: number;
  glows: Float64Array;
  weights: Float64Array;
  solids: number;
  held: number;
}

const { axes, borders, columns, filling, fine, hills, running } = FILLINGS;
const SHARES = (columns[columns.length - 1].length - 2) / 2;
const LAST = SHARES - 1;
const TALL = running.length + filling.length;
const HILLS = hills.map((hill) => Real.log(hill));
const LEAST = 1e-8;
const CLOSE = 1e-9;
const HOTTEST = 1.5;
const SHIFT = 0.6;
const BY_CORE = 5;
const LIGHTER = 2 / 3;

function placeOn({ from, step, count }: Axis, value: number): [at: number, part: number] {
  const place = Math.max(0, Math.min(count - 1, (value - from) / step));
  const at = Math.min(count - 2, Math.floor(place));
  return [at, place - at];
}

function placeAmong(nodes: number[], value: number): [at: number, part: number] {
  const way = Math.sign(nodes[1] - nodes[0]);
  let at = 0;
  while (at < nodes.length - 2 && way * (value - nodes[at + 1]) > 0) {
    at++;
  }
  const part = (value - nodes[at]) / (nodes[at + 1] - nodes[at]);
  return [at, Math.max(0, part)];
}

const corners = new Int32Array(8);
const parts = new Float64Array(8);

export function fillingOf(
  core: number,
  heat: number,
  density: number,
  hill: number,
  deep: number,
  solids: number,
  held: number,
): Filling {
  const bondi = (GRAVITY * core * GAS_WEIGHT * DALTON) / (BOLTZMANN * heat);
  const earths = Real.log(core / EARTH_MASS);
  const [heavy, heavier] = placeOn(axes.core, earths);
  const [thick, thicker] = placeOn(axes.density, Real.log(density));
  const [near, nearer] = placeAmong(HILLS, Math.min(HILLS[0], Real.log(hill / bondi)));
  const closer = Math.min(1, nearer);
  let once = 0;
  let fills = 0;
  for (let corner = 0; corner < 8; corner++) {
    const one = corner & 1;
    const two = (corner >> 1) & 1;
    const three = corner >> 2;
    const at = ((heavy + one) * axes.density.count + thick + two) * HILLS.length + near + three;
    const part =
      (one ? heavier : 1 - heavier) * (two ? thicker : 1 - thicker) * (three ? closer : 1 - closer);
    corners[corner] = at;
    parts[corner] = part;
    once += part * borders[at][0] * fine.border;
    fills += part * borders[at][1] * fine.border;
  }
  const warmth = Real.log(heat) + LIGHTER * Math.max(0, axes.core.from - earths);
  const glows = new Float64Array(SHARES);
  const weights = new Float64Array(SHARES);
  const full = Math.max(once, fills);
  const isRunning = warmth < full && fills > once;
  const over = Math.max(0, warmth - full);
  const own = Math.min(1, over / SHIFT);
  const first = isRunning ? 0 : running.length;
  let low = 0;
  let high = 0;
  let sum = 0;
  for (let corner = 0; corner < 8; corner++) {
    const [runs, filled] = borders[corners[corner]];
    const border = Math.max(runs, filled) * fine.border;
    const [row, part] = isRunning
      ? placeAmong(running, (warmth - once) / (fills - once))
      : placeAmong(filling, Math.min(HOTTEST, over + own * (full - border)));
    const up = Math.min(1, part);
    for (let next = 0; next < 2; next++) {
      const weight = parts[corner] * (next ? up : 1 - up);
      const column = columns[corners[corner] * TALL + first + row + next];
      if (weight === 0 || column.length === 0) {
        continue;
      }
      sum += weight;
      low += weight * column[0];
      high += weight * column[1];
      for (let share = 0; share < SHARES; share++) {
        glows[share] += weight * column[2 + share];
        weights[share] += weight * column[2 + SHARES + share];
      }
    }
  }
  const scale = fine.column / sum;
  const sunk = Real.log(deep);
  for (let share = 0; share < SHARES; share++) {
    glows[share] = glows[share] * scale - sunk;
    weights[share] *= scale;
  }
  return {
    core,
    kind: isRunning ? "runs" : "fills",
    low: low * scale,
    step: ((high - low) * scale) / LAST,
    glows,
    weights,
    solids,
    held,
  };
}

const along = (values: Float64Array, at: number, place: number) =>
  values[at] + (place - at) * (values[at + 1] - values[at]);

function glowIn({ glows, core: laid }: Filling, at: number, place: number, core: number): number {
  return at === LAST
    ? Number.NEGATIVE_INFINITY
    : along(glows, at, place) + BY_CORE * Real.log(core / laid);
}

const weightIn = ({ weights }: Filling, at: number, place: number) =>
  at === LAST ? weights[LAST] : along(weights, at, place);

function riseIn(from: Filling, at: number, level: number, core: number): number {
  const place = (level - from.low) / from.step;
  const gained = Real.exp(glowIn(from, at, place, core)) - from.solids;
  return gained / (Real.exp(weightIn(from, at, place) + level) * core);
}

function pieceAt({ low, step }: Filling, level: number): number {
  const place = (level - low) / step;
  return place > LAST + CLOSE ? LAST : Math.max(0, Math.min(LAST - 1, Math.floor(place)));
}

export function filledRateOf(from: Filling, gas: number, core = from.core): number {
  const level = Real.log(Math.max(LEAST, gas / core));
  const at = pieceAt(from, level);
  if (from.kind === "runs" && at === LAST) {
    return from.held;
  }
  return Math.min(riseIn(from, at, level, core) * core * Real.exp(level), from.held);
}

export function filledAfterOf(from: Filling, gas: number, span: number, core: number): number {
  if (!(span > 0) || !(core > 0)) {
    return gas;
  }
  const { kind, low, step, solids } = from;
  const supply = Math.max(0, from.held) / core;
  const most = gas + span * supply * core;
  const [top, bottom] = [low + LAST * step, Real.log(LEAST)];
  let level = Math.max(bottom, Real.log(gas / core));
  let left = span;
  while (left > 0) {
    if (kind === "runs" && level >= top - CLOSE) {
      return Math.min(most, core * (Real.exp(level) + left * supply));
    }
    const place = (level - low) / step;
    let at = pieceAt(from, level);
    let rise = riseIn(from, at, level, core);
    const beside =
      rise > 0 && place > at + 1 - CLOSE ? 1 : rise < 0 && at > 0 && place < at + CLOSE ? -1 : 0;
    if (beside !== 0) {
      at += beside;
      if (at >= LAST) {
        break;
      }
      rise = riseIn(from, at, level, core);
    }
    if (rise === 0 || (rise < 0 && level <= bottom)) {
      break;
    }
    const isGrowing = rise > 0;
    const under = at > 0 ? low + at * step : Math.max(bottom, Math.min(level, low) - 2);
    const next = isGrowing ? low + (at + 1) * step : under;
    const way = next - level;
    const last = riseIn(from, at, next, core);
    const supplied = Real.log(Real.exp(level) + left * supply);
    if (last !== 0 && last > 0 === isGrowing) {
      const bend = Real.log(last / rise) / way;
      const isEven = Math.abs(bend * way) < CLOSE;
      const free = isEven ? way / rise : -Real.expm1(-bend * way) / (rise * bend);
      const time = isGrowing ? Math.max(free, (Real.exp(next) - Real.exp(level)) / supply) : free;
      if (time <= left) {
        [level, left] = [next, left - time];
        continue;
      }
      const inside = 1 - rise * bend * left;
      const gone = isEven ? rise * left : inside > 0 ? -Real.log(inside) / bend : way;
      level = isGrowing ? Math.min(level + gone, next, supplied) : Math.max(level + gone, next);
      break;
    }
    const [here, there] = [level, next].map((at_) => glowIn(from, at, (at_ - low) / step, core));
    const fall = (here - there) / way;
    const rest = level + (here - Real.log(solids)) / fall;
    const middle = 0.5 * (level + rest);
    const weight = Real.exp(weightIn(from, at, (middle - low) / step) + middle) * core;
    const eased = Real.expm1(fall * (level - rest)) * Real.exp((-fall * solids * left) / weight);
    const settled = rest + Real.log(1 + eased) / fall;
    level = isGrowing ? Math.min(settled, supplied) : settled;
    break;
  }
  return Math.max(LEAST * core, Math.min(most, core * Real.exp(level)));
}
