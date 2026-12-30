import { gasOpacityOf, gasStateOf } from "./envelope.ts";
import { columns, HEATS, isentropesOf, LABELS, lines } from "./isentropes.ts";
import { BOLTZMANN, DALTON, GAS_WEIGHT, GRAVITY, RADIATION, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import { missedAt } from "./solve.ts";
import { LABELS_APART, type Still, stillAt } from "./still.ts";

export interface Wrapped {
  core: number;
  radius: number;
  gas: number;
}

export interface Around {
  heat: number;
  density: number;
  hard?: number;
}

export interface Warm {
  label: number;
  heat: number;
}

export interface Boiled {
  gas: number;
  warm?: Warm;
  burst: number;
}

export interface Boiling {
  from: number;
  to: number;
  around: (time: number) => Around;
  fading: number;
  warm?: Warm;
  begun: number;
  molten?: boolean;
  stepShare?: number;
}

interface Row {
  label: number;
  first: number;
  filled: number;
  low: number;
  share: number;
  top: {
    pressure: number;
    density: number;
    lift: number;
    energy: number;
    heat: number;
    adiabatic: number;
  };
  over: { heat: number; pressure: number; density: number; swollen: number };
  pressure: Float64Array;
  lift: Float64Array;
  energy: Float64Array;
}

interface Column {
  densityByLift: Float64Array;
  energyByLift: Float64Array;
  liftByDensity: Float64Array;
  thinnest: number;
  lift: Float64Array;
  density: Float64Array;
  energy: Float64Array;
}

interface Isotherm {
  heat: number;
  part: number;
  cold: Column;
  warm: Column;
}

interface Layer {
  mass: number;
  held: number;
  energy: number;
}

interface Read {
  gas: number;
  warmth: number;
  energy: number;
  base: number;
}

const [PRESSURE_FROM, PRESSURE_TO, PRESSURE_STEP] = [-18, 32, 0.05];
export const STORED = 1e3;
const HELD = { years: 1e5, molten: 1e2 };
const SPEED = { share: Real.exp(-0.5) };
const EFFICIENCY = 0.1;
const STEP = {
  most: 0.07,
  lost: 0.02,
  first: 100 * YEAR,
  least: 1e-6 * YEAR,
  fading: 0.2,
  warmed: 0.02,
  balances: 6,
  handed: 100,
  scant: 1e-4,
  easing: 0.25,
  felt: 1e-3,
  age: 0.4,
  idle: 1e-4,
  steps: 4000,
};
const SOLVE = { rounds: 60, close: 1e-7, lit: 1e-3, nudge: 1e-4, newton: 10, leap: 0.5 };
const HALVES = [0.5 - Math.sqrt(1 / 12), 0.5 + Math.sqrt(1 / 12)];
const SKIN = 1e-9;
const CRAMPED = 1.001;
const GONE = 1e-9;
const DEPTH = 2 / 3;
const THINNEST = 0.01;
const EDGE = 1e-3;
const LACKS = 0.9;
const DENSITIES: [number, number] = [-700, 14];
const [LACK_LEAST, LACK_MOST] = [1e-13, 60];
const INVERSE = 3;
const OVERFULL = 50;

const depths = Math.round((PRESSURE_TO - PRESSURE_FROM) / PRESSURE_STEP) + 1;
const READS = INVERSE * depths;
const READS_A_FOLD = 1 / PRESSURE_STEP;

const soundOf = (heat: number) => (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);

export function escapingOf(mass: number, held: number, outside: number, heat: number): number {
  if (!(held > outside)) {
    return 0;
  }
  const square = soundOf(heat);
  const reach = (GRAVITY * mass) / (2 * square);
  const breeze = outside > held * SPEED.share;
  const speed = breeze ? Math.sqrt(2 * square * Real.log(held / outside)) : Math.sqrt(square);
  return 4 * Math.PI * reach * reach * speed * (breeze ? outside : held * SPEED.share);
}

export function holdingOf(mass: number, loss: number, outside: number, heat: number): number {
  const square = soundOf(heat);
  const reach = (GRAVITY * mass) / (2 * square);
  const sonic = loss / (4 * Math.PI * reach * reach * Math.sqrt(square));
  return sonic < outside
    ? outside * Real.exp(0.5 * Real.pow(sonic / outside, 2))
    : sonic / SPEED.share;
}

const NODES = [
  0.125233408511469, 0.36783149899818, 0.587317954286617, 0.769902674194305, 0.904117256370475,
  0.981560634246719,
];
const WEIGHTS = [
  0.249147045813403, 0.233492536538355, 0.203167426723066, 0.160078328543346, 0.106939325995318,
  0.047175336386508,
];
const DEEP = 10;
const SPOTS = [...NODES.map((node) => -node).reverse(), ...NODES].map((node) => 0.5 * (1 + node));
const SHARES = [...[...WEIGHTS].reverse(), ...WEIGHTS].map((weight) => 0.5 * weight);

const known: (Column | undefined)[] = [];

function readingOf(from: Float64Array, to: Float64Array): Float64Array {
  const last = depths - 1;
  const values = new Float64Array(READS);
  let at = 0;
  for (let index = 0; index < values.length; index++) {
    const value = from[0] + index * PRESSURE_STEP;
    while (at < last - 1 && from[at + 1] <= value) {
      at++;
    }
    const share = (value - from[at]) / (from[at + 1] - from[at]);
    values[index] = to[at] + share * (to[at + 1] - to[at]);
  }
  return values;
}

function columnOf(at: number): Column {
  const made = known[at];
  if (made !== undefined) {
    return made;
  }
  const heat = Real.exp(Real.log(HEATS.from) + at * HEATS.step);
  const square = soundOf(heat);
  const [lift, density] = [new Float64Array(depths), new Float64Array(depths)];
  const energy = new Float64Array(depths);
  let before = 1;
  for (let depth = 0; depth < depths; depth++) {
    const level = PRESSURE_FROM + depth * PRESSURE_STEP;
    const state = gasStateOf(Real.exp(level), heat);
    const squeezed = Real.exp(level) / (state.density * square);
    density[depth] = Real.log(state.density);
    energy[depth] = state.energy;
    lift[depth] = depth === 0 ? level : lift[depth - 1] + 0.5 * (before + squeezed) * PRESSURE_STEP;
    before = squeezed;
  }
  const column = {
    densityByLift: readingOf(lift, density),
    energyByLift: readingOf(lift, energy),
    liftByDensity: readingOf(density, lift),
    thinnest: density[0],
    lift,
    density,
    energy,
  };
  known[at] = column;
  return column;
}

const acrossOf = (heat: number) =>
  Math.min(columns - 1.000001, Math.max(0, Real.log(heat / HEATS.from) / HEATS.step));

let isotherm: Isotherm | undefined;

function isothermAt(heat: number): Isotherm {
  if (isotherm === undefined || heat !== isotherm.heat) {
    const across = acrossOf(heat);
    const at = Math.floor(across);
    isotherm = { heat, part: across - at, cold: columnOf(at), warm: columnOf(at + 1) };
  }
  return isotherm;
}

function readAt(values: Float64Array, place: number): number {
  const at = Math.floor(Math.min(READS - 1.000001, Math.max(0, place)));
  return values[at] + (place - at) * (values[at + 1] - values[at]);
}

function stiffAt({ lift: lifts }: Column, values: Float64Array, lift: number): number {
  let [low, high] = [0, depths - 1];
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    [low, high] = lifts[middle] < lift ? [middle, high] : [low, middle];
  }
  const share = (lift - lifts[low]) / (lifts[high] - lifts[low]);
  return values[low] + share * (values[high] - values[low]);
}

function densityAt({ part, cold, warm }: Isotherm, lift: number): number {
  const place = (lift - PRESSURE_FROM) * READS_A_FOLD;
  if (place > READS - 1) {
    const low = stiffAt(cold, cold.density, lift);
    return low + part * (stiffAt(warm, warm.density, lift) - low);
  }
  const low = readAt(cold.densityByLift, place);
  return low + part * (readAt(warm.densityByLift, place) - low);
}

function energyAt({ part, cold, warm }: Isotherm, lift: number): number {
  const place = (lift - PRESSURE_FROM) * READS_A_FOLD;
  if (place > READS - 1) {
    const low = stiffAt(cold, cold.energy, lift);
    return low + part * (stiffAt(warm, warm.energy, lift) - low);
  }
  const low = readAt(cold.energyByLift, place);
  return low + part * (readAt(warm.energyByLift, place) - low);
}

function liftAt({ part, cold, warm }: Isotherm, density: number): number {
  const low = readAt(cold.liftByDensity, (density - cold.thinnest) * READS_A_FOLD);
  const high = readAt(warm.liftByDensity, (density - warm.thinnest) * READS_A_FOLD);
  return low + part * (high - low);
}

let toppedHeat = Number.NaN;
let toppedDensity = Number.NaN;
let toppedDense = 0;
let toppedLift = 0;
let toppedBase = 0;
let toppedFloor = Number.NaN;

function toppedAt(curve: Isotherm, density: number): void {
  if (curve.heat !== toppedHeat || density !== toppedDensity) {
    toppedDense = Real.log(density);
    toppedLift = liftAt(curve, toppedDense);
    toppedBase = densityAt(curve, toppedLift);
    toppedFloor = Number.NaN;
    toppedHeat = curve.heat;
    toppedDensity = density;
  }
}

function thinnedOf(curve: Isotherm, density: number, deep: number): number {
  toppedAt(curve, density);
  return toppedDense + densityAt(curve, toppedLift - deep) - toppedBase;
}

function layerOf(
  curve: Isotherm,
  density: number,
  bondi: number,
  reach: number,
  outer: number,
  out: Layer,
  worthy = false,
): Layer {
  const deep = bondi * (1 / reach - 1 / outer);
  toppedAt(curve, density);
  const dense = toppedDense;
  const top = toppedLift;
  const base = toppedBase;
  out.held = dense + densityAt(curve, top - Math.max(0, deep)) - base;
  out.energy = Number.NaN;
  if (!(deep > 0)) {
    out.mass = 0;
    out.energy = 0;
    return out;
  }
  if (Number.isNaN(toppedFloor)) {
    toppedFloor = liftAt(curve, base - DEEP);
  }
  const span = Math.min(deep, top - toppedFloor);
  let sum = 0;
  for (let at = 0; at < SPOTS.length; at++) {
    const place = 1 / (1 / reach - (span * SPOTS[at]) / bondi);
    const square = place * place;
    sum +=
      SHARES[at] * Real.exp(densityAt(curve, top - span * SPOTS[at]) - base) * (square * square);
  }
  out.mass = (4 * Math.PI * density * span * sum) / bondi;
  if (worthy) {
    const pull = bondi * soundOf(curve.heat);
    let worth = 0;
    for (let at = 0; at < SPOTS.length; at++) {
      const place = 1 / (1 / reach - (span * SPOTS[at]) / bondi);
      const lift = top - span * SPOTS[at];
      const square = place * place;
      const weight = SHARES[at] * Real.exp(densityAt(curve, lift) - base) * (square * square);
      worth += weight * (energyAt(curve, lift) - pull / place);
    }
    out.energy = (4 * Math.PI * density * span * worth) / bondi;
  }
  return out;
}

const still: Still = { hotter: 0, swollen: 0 };

function rowAt(label: number, outside: number, row: Row): Row {
  const { pressure, density, lift, energy, adiabatic } = isentropesOf();
  const { hotter, swollen } = stillAt(label, outside, still);
  const heat = outside * Real.exp(hotter);
  row.label = label;
  const place = Math.min(lines - 1.000001, Math.max(0, (label - LABELS.from) / LABELS.step));
  const line = Math.floor(place);
  const share = place - line;
  const [low, high] = [line * columns, (line + 1) * columns];
  const blend = (values: Float64Array, at: number) =>
    values[low + at] + share * (values[high + at] - values[low + at]);
  const across = acrossOf(heat);
  const at = Math.floor(across);
  const part = across - at;
  const [thin, thick] = [blend(pressure, at), blend(pressure, at + 1)];
  const steep = Real.log(thick / thin);
  row.first = at + 1;
  row.top.heat = heat;
  row.top.pressure = thin * Real.exp(part * steep);
  row.top.density =
    blend(density, at) * Real.exp(part * Real.log(blend(density, at + 1) / blend(density, at)));
  const between = (values: Float64Array) =>
    blend(values, at) + part * (blend(values, at + 1) - blend(values, at));
  row.top.lift = between(lift);
  row.top.energy = between(energy);
  row.top.adiabatic = between(adiabatic);
  const pushed = Real.exp(swollen);
  row.over.heat = outside;
  row.over.swollen = swollen;
  row.over.pressure = row.top.pressure * pushed;
  row.over.density = (row.top.density * pushed * heat) / outside;
  row.low = low;
  row.share = share;
  row.filled = at + 1;
  return row;
}

function fillTo(row: Row, at: number): void {
  const { pressure, lift, energy } = isentropesOf();
  const { low, share } = row;
  const until = Math.min(columns, at + 8);
  for (let index = row.filled; index < until; index++) {
    const thin = pressure[low + index];
    const light = lift[low + index];
    const worth = energy[low + index];
    row.pressure[index] = thin + share * (pressure[low + columns + index] - thin);
    row.lift[index] = light + share * (lift[low + columns + index] - light);
    row.energy[index] = worth + share * (energy[low + columns + index] - worth);
  }
  row.filled = until;
}

function readOf(
  row: Row,
  body: Wrapped,
  whole: number,
  reach: number,
  out: Read,
  valued = false,
): Read {
  const { heats } = isentropesOf();
  const floor = 1 / body.radius;
  let inside = GRAVITY * (body.core + whole);
  let gas = 0;
  let warmth = 0;
  let energy = 0;
  let turn = 1 / reach;
  let pressure = row.top.pressure;
  let lift = row.top.lift;
  let heat = row.top.heat;
  let worth = row.top.energy;
  for (let at = row.first; at < columns; at++) {
    if (at >= row.filled) {
      fillTo(row, at);
    }
    let next = turn + (row.lift[at] - lift) / inside;
    let pressed = row.pressure[at];
    let warmed = heats[at];
    let worthy = valued ? row.energy[at] : 0;
    const last = next >= floor;
    if (last) {
      const share = (floor - turn) / (next - turn);
      pressed = pressure * Real.exp(share * Real.log(pressed / pressure));
      warmed = heat + share * (warmed - heat);
      worthy = valued ? worth + share * (worthy - worth) : 0;
      next = floor;
    }
    const outer = turn * turn * turn * turn;
    const inner = next * next * next * next;
    const shell = ((2 * Math.PI) / inside) * (1 / outer + 1 / inner) * (pressed - pressure);
    gas += shell;
    warmth += 0.5 * shell * (heat + warmed);
    if (valued) {
      energy +=
        shell * (0.5 * (worth + worthy) - 0.5 * (inside - 0.5 * GRAVITY * shell) * (turn + next));
      worth = worthy;
    }
    inside = Math.max(GRAVITY * body.core, inside - GRAVITY * shell);
    turn = next;
    pressure = pressed;
    lift = row.lift[at];
    heat = warmed;
    if (last) {
      break;
    }
  }
  out.gas = gas;
  out.warmth = warmth;
  out.energy = valued ? energy : Number.NaN;
  out.base = heat;
  return out;
}

const emptyRow = (): Row => ({
  label: Number.NaN,
  first: 0,
  filled: 0,
  low: 0,
  share: 0,
  top: { pressure: 0, density: 0, lift: 0, energy: 0, heat: 0, adiabatic: 0 },
  over: { heat: Number.NaN, pressure: 0, density: 0, swollen: 0 },
  pressure: new Float64Array(columns),
  lift: new Float64Array(columns),
  energy: new Float64Array(columns),
});

function warmestLabelOf(density: number, heat: number, row: Row): number {
  const missOf = (label: number) => Real.log(rowAt(label, heat, row).over.density / density);
  const nextOf = (label: number) => Math.min(LABELS.to, label + LABELS_APART);
  let at = LABELS.from;
  while (at < LABELS.to && missOf(nextOf(at)) < 0) {
    at = nextOf(at);
  }
  return at < LABELS.to ? rootOf(missOf, at, nextOf(at), SOLVE.close) : at;
}

function thickLabelOf(density: number, heat: number, guess: number, row: Row): number {
  const missOf = (label: number) => Real.log(rowAt(label, heat, row).over.density / density);
  return leanOf(missOf, guess, 0.01, [LABELS.from, LABELS.to], SOLVE.close);
}

const shiningOf = (row: Row, mass: number) =>
  (64 * Math.PI * RADIATION * GRAVITY * mass * Real.pow(row.top.heat, 4) * row.top.adiabatic) /
  (3 * gasOpacityOf(row.top.pressure, row.top.heat) * row.top.pressure);

function faceOf(row: Row, mass: number, reach: number): number {
  const { heat, pressure } = row.over;
  const bondi = (GRAVITY * mass) / soundOf(heat);
  const opaque = Real.log((DEPTH * GRAVITY * mass) / pressure);
  const lackOf = (folds: number) => {
    const place = 1 / (1 / reach - folds / bondi);
    const opacity = gasOpacityOf(Math.max(pressure * Real.exp(-folds), THINNEST), heat);
    return folds + opaque - Real.log(opacity * place * place);
  };
  const lack = lackOf(0);
  if (!(lack < 0)) {
    return reach;
  }
  const farthest = Math.max(0, bondi / reach - 2);
  const folds = leanOf(lackOf, -lack, 0.1, [0, farthest], SOLVE.close * (bondi / reach));
  return 1 / (1 / reach - folds / bondi);
}

function rootOf(missOf: (at: number) => number, from: number, to: number, close: number): number {
  let [low, high] = [from, to];
  let [lowMiss, highMiss] = [missOf(low), missOf(high)];
  if (lowMiss > 0 === highMiss > 0) {
    return Math.abs(lowMiss) < Math.abs(highMiss) ? low : high;
  }
  let side = 0;
  for (let round = 0; round < SOLVE.rounds && Math.abs(high - low) > close; round++) {
    const at = (low * highMiss - high * lowMiss) / (highMiss - lowMiss);
    const miss = missOf(at);
    if (miss === 0) {
      return at;
    }
    if (miss > 0 === lowMiss > 0) {
      [low, lowMiss] = [at, miss];
      highMiss = side === -1 ? highMiss / 2 : highMiss;
      side = -1;
    } else {
      [high, highMiss] = [at, miss];
      lowMiss = side === 1 ? lowMiss / 2 : lowMiss;
      side = 1;
    }
  }
  return 0.5 * (low + high);
}

function nearOf(
  missOf: (at: number) => number,
  guess: number,
  stride: number,
  [least, most]: [number, number],
  close: number,
): number {
  let at = Math.min(most, Math.max(least, guess));
  let miss = missOf(at);
  for (let reach = stride; reach < 4 * (most - least); reach *= 4) {
    const next = Math.min(most, Math.max(least, miss > 0 ? at - reach : at + reach));
    const then = missOf(next);
    if (then > 0 !== miss > 0) {
      const misses = new Map([
        [at, miss],
        [next, then],
      ]);
      return rootOf(
        (place) => misses.get(place) ?? missOf(place),
        Math.min(at, next),
        Math.max(at, next),
        close,
      );
    }
    if (next === least || next === most) {
      return next;
    }
    [at, miss] = [next, then];
  }
  return at;
}

function leanOf(
  missOf: (at: number) => number,
  guess: number,
  stride: number,
  [least, most]: [number, number],
  close: number,
): number {
  let at = Math.min(most, Math.max(least, guess));
  let miss = missOf(at);
  let lean = 1;
  for (let round = 0; round < SOLVE.newton; round++) {
    const next = Math.min(most, Math.max(least, at - miss / lean));
    if (Math.abs(next - at) < close) {
      return next;
    }
    const then = missOf(next);
    lean = Math.min(10, Math.max(0.1, (then - miss) / (next - at)));
    [at, miss] = [next, then];
  }
  return nearOf(missOf, guess, stride, [least, most], close);
}

interface Touch {
  gas: number;
  label: number;
  heat: number;
  light: number;
  cooling: number;
  warmer: number;
  from: Touching;
}

interface Touching {
  label: number;
  depth: number;
  whole: number;
}

interface Lying {
  lying: number;
  held: number;
}

interface Drained {
  at: number;
  lost: number;
  blown: number;
}

interface Lacked extends Omit<Drained, "blown"> {
  held: number;
  needed: number;
}

function lackedOf(
  lackedAt: (lack: number) => Lacked,
  first: number,
  most: number,
  close: number,
): Lacked {
  let [low, high] = [0, most];
  let last = Math.min(first, 0.5 * most);
  let found = lackedAt(last);
  let lack = last * Real.exp(Math.max(-0.7, Math.min(0.7, found.held - found.needed)));
  for (let round = 0; round < SOLVE.rounds && high - low > LACK_LEAST; round++) {
    if (Math.abs(found.held - found.needed) < close) {
      return found;
    }
    [low, high] = found.held > found.needed ? [last, high] : [low, last];
    if (!(lack > low && lack < high)) {
      lack = low > 0 ? Math.sqrt(low * high) : high / 30;
    }
    const next = lackedAt(lack);
    const steep = Math.max(0, (found.held - next.held) / (lack - last));
    const lean = Math.max(0, (next.needed - found.needed) / Real.log(lack / last));
    [found, last] = [next, lack];
    lack = crossingOf(steep, lean, next.held - next.needed + steep * last, last);
  }
  return found;
}

function crossingOf(steep: number, lean: number, sum: number, from: number): number {
  let at = 0;
  const rise = steep * from;
  for (let round = 0; round < SOLVE.newton; round++) {
    const raised = rise * Real.exp(at);
    const by = (raised + lean * at - sum) / (raised + lean);
    at -= by;
    if (Math.abs(by) < 1e-10) {
      break;
    }
  }
  return from * Real.exp(at);
}

interface Trial {
  label: number;
  depth: number;
  reach: number;
  lost: number;
  left: number;
  light: number;
  base: number;
  heat: number;
  full: number;
  balance: number;
  store: number;
}

const emptyTrial = (): Trial => ({
  label: Number.NaN,
  depth: Number.NaN,
  reach: 0,
  lost: 0,
  left: 0,
  light: 0,
  base: 0,
  heat: 0,
  full: 0,
  balance: 0,
  store: 0,
});

export function boiledOf(body: Wrapped, boiling: Boiling): Boiled {
  const share = boiling.stepShare ?? 1;
  const [most, fading, age] = [STEP.most * share, STEP.fading * share, STEP.age * share];
  const row = emptyRow();
  const read: Read = { gas: 0, warmth: 0, energy: 0, base: 0 };
  const { core, radius } = body;
  const stored = STORED * core;
  const settling = (boiling.molten ? HELD.molten : HELD.years) * YEAR;
  const surface = 1 / radius;
  const skin = SKIN * surface;
  const shallowest = Real.log(skin);
  const lowest = 1 / (surface - skin);
  let gas = body.gas;
  let time = boiling.from;
  let around = boiling.around(time);
  const hardOver = (since: number, span: number) =>
    HALVES.reduce((sum, at) => sum + 0.5 * (boiling.around(since + at * span).hard ?? 0), 0);
  let [label, heat] = [Number.NaN, Number.NaN];
  let depth = Number.NaN;
  let limited = false;
  let resting = false;
  let ceiling = Number.POSITIVE_INFINITY;
  let own = 0;
  let overHeat = around.heat;
  let swollen = 0;
  let edge = 0;
  const bondiOf = (mass: number) => (GRAVITY * mass) / soundOf(overHeat);
  const sonicOf = (mass: number) => (GRAVITY * mass) / (2 * soundOf(around.heat));
  const deepestOf = (outer: number) => Real.log(Math.max(2 * skin, surface - 1 / outer));
  const reachAt = (at: number) => 1 / (surface - Real.exp(at));
  let burst = 0;
  const ended = (left: number): Boiled => ({ gas: left, warm: { label, heat }, burst });
  const layer: Layer = { mass: 0, held: 0, energy: 0 };
  const curveOf = () => isothermAt(overHeat);
  const farOf = (dense: number, mass: number, outer: number): number => {
    const [within, beyond] = [soundOf(overHeat), soundOf(around.heat)];
    const deep = Real.log(EDGE / within) - dense;
    if (!(deep > 0)) {
      edge = outer;
      return dense + Real.log(within / beyond);
    }
    edge = 1 / (1 / outer + deep / bondiOf(mass));
    return Real.log(EDGE / beyond) - ((GRAVITY * mass) / beyond) * (1 / edge - 1 / outer);
  };
  const ownOf = (light: number) => {
    const square = soundOf(around.heat);
    const pressure = Math.max(EDGE, around.density * square);
    const depth = (gasOpacityOf(pressure, around.heat) * pressure * edge) / square;
    return (3 * Math.max(DEPTH, depth) * light) / (8 * Math.PI * RADIATION * edge * edge);
  };
  const logHeldAt = (reach: number, mass: number, outer: number) => {
    const deep = bondiOf(mass) * (1 / reach - 1 / outer);
    return farOf(thinnedOf(curveOf(), row.over.density, deep), mass, outer);
  };
  const lyingOf = (
    density: number,
    swelling: number,
    mass: number,
    reach: number,
    outer: number,
  ): number => {
    const even = layerOf(curveOf(), density, bondiOf(mass), reach, outer, layer).mass;
    const pushed = density * soundOf(overHeat) * (1 - Real.exp(-swelling));
    const lacking = (4 * Math.PI * Real.pow(reach, 4) * pushed) / (GRAVITY * mass);
    return even - Math.min(LACKS * even, lacking);
  };
  const heldAt = (reach: number, mass: number, outer: number) =>
    Real.exp(logHeldAt(reach, mass, outer));
  const wholeAt = (reach: number, mass: number, outer: number) =>
    readOf(row, body, gas, reach, read).gas +
    lyingOf(row.over.density, row.over.swollen, mass, reach, outer);
  const depthOf = (wanted: (reach: number) => number, outer: number) => {
    const missOf = (at: number) => wanted(reachAt(at));
    const bounds: [number, number] = [shallowest, deepestOf(outer)];
    depth = Number.isNaN(depth)
      ? rootOf(missOf, ...bounds, SOLVE.close)
      : nearOf(missOf, depth, 0.02, bounds, SOLVE.close);
    return depth;
  };
  const drainedOf = (
    mass: number,
    span: number,
    whole: number,
    least: number,
    first: number,
    lyingAt: (at: number) => Lying,
    boundsAt: (at: number) => [number, number],
  ): Drained => {
    const calm = lyingAt(whole);
    const { density, heat } = around;
    const calmly = escapingOf(mass, Real.exp(calm.held), density, heat);
    const lackedAt = (lack: number): Lacked => {
      const at = whole - lack;
      const { lying, held } = lyingAt(at);
      const lost = Math.max(0, calm.lying - lying) / span;
      return { at, lost, held, needed: Real.log(holdingOf(mass, lost, density, heat)) };
    };
    const start = first > 0 ? first : Math.min(1e-3, (span * calmly) / gas);
    const { at: free, lost: blown } =
      span * calmly > 1e-9 * gas
        ? lackedOf(lackedAt, start, whole - least, 1e-9)
        : { at: whole, lost: calmly };
    const [bare, full] = boundsAt(free);
    const side = blown > full ? 1 : blown < bare ? 0 : undefined;
    if (side === undefined) {
      return { at: free, lost: blown, blown };
    }
    const missOf = (at: number) => Real.log((lyingAt(at).lying + span * boundsAt(at)[side]) / gas);
    const at = leanOf(missOf, free, 0.01, [least, whole], 1e-9);
    return { at, lost: boundsAt(at)[side], blown };
  };
  const calmOf = (mass: number, outer: number, span: number, start: number) => {
    const lyingAt = (at: number): Lying => {
      const lying = lyingOf(Real.exp(at), swollen, mass, lowest, outer);
      return { lying, held: farOf(layer.held, mass, outer) };
    };
    const missOf = (at: number) => Real.log(lyingAt(at).lying / gas);
    const whole = leanOf(missOf, start, 0.01, DENSITIES, 1e-9);
    const bounds = span > 0 ? boundsOf(mass, lowest) : undefined;
    const { at, blown } =
      bounds === undefined
        ? { at: whole, blown: 0 }
        : drainedOf(mass, span, whole, whole - LACK_MOST, 0, lyingAt, () => bounds);
    const held = Real.exp(lyingAt(at).held);
    const thick = Number.isNaN(label)
      ? warmestLabelOf(Real.exp(at), overHeat, row)
      : thickLabelOf(Real.exp(at), overHeat, label, row);
    return { label: thick, held, blown, whole };
  };
  let warmer = 0;
  let touching: Touching = { label: Number.NaN, depth: Number.NaN, whole: DENSITIES[0] };
  const takenOf = (touch: Touch | undefined): Touch | undefined => {
    if (touch !== undefined) {
      ({ gas, warmer, from: touching } = touch);
      depth = touching.depth;
      overHeat = around.heat * Real.exp(warmer);
    }
    own = Real.pow(overHeat, 4) - Real.pow(around.heat, 4);
    return touch;
  };
  const touchOf = (): Touch | undefined => {
    const touchAt = (at: number) => {
      warmer = at;
      overHeat = around.heat * Real.exp(at);
      const touch = touchedOf();
      own = touch === undefined ? 0 : ownOf(touch.light);
      return { touch, miss: Real.log(litHeatOf() / overHeat) };
    };
    let cooler: Touch | undefined;
    let [low, high] = [Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY];
    let last = Number.NaN;
    let lean = 1;
    let next = warmer;
    for (let round = 0; round < SOLVE.rounds && high - low > SOLVE.lit; round++) {
      const [at, before] = [warmer, last];
      const { touch, miss } = touchAt(next);
      if (touch === undefined ? next === 0 : Math.abs(miss) <= SOLVE.lit) {
        return takenOf(touch);
      }
      if (miss > 0) {
        [low, cooler] = [next, touch];
      } else {
        high = next;
      }
      last = touch === undefined ? Number.NaN : miss;
      const leaning = (before - last) / (next - at);
      lean = leaning > 0 ? Math.min(10, Math.max(0.3, leaning)) : lean;
      next += miss / lean;
      if (touch === undefined || next <= low || next >= high) {
        next = low < 0 && (next <= 0 || touch === undefined) ? 0 : 0.5 * (Math.max(0, low) + high);
      }
    }
    return takenOf(cooler ?? touchAt(0).touch);
  };
  const litHeatOf = () => Real.pow(Real.pow(around.heat, 4) + own, 0.25);
  const eased = (lit: number): number => {
    const [cold, now] = [Real.pow(around.heat, 4), litHeatOf()];
    const [low, high] = [-STEP.warmed, STEP.warmed].map(
      (by) => Real.pow(now * Real.exp(by), 4) - cold,
    );
    const sought = own > 0 && lit > 0 ? Math.sqrt(own * lit) : lit;
    return Math.max(0, low, Math.min(high, sought));
  };
  const touchedOf = (): Touch | undefined => {
    const mass = core + gas;
    const outer = Math.max(CRAMPED * radius, sonicOf(mass));
    const calm = calmOf(mass, outer, 0, touching.whole);
    if (calm.label < LABELS.to && calm.held >= around.density) {
      return undefined;
    }
    const overOf = (trial: number) => {
      rowAt(trial, overHeat, row);
      const full = wholeAt(outer, mass, outer);
      if (full < gas) {
        return 100 + Real.log(gas / full);
      }
      const reach = reachAt(depthOf((place) => wholeAt(place, mass, outer) - gas, outer));
      return logHeldAt(reach, mass, outer) - Real.log(around.density);
    };
    const thickest = Math.min(calm.label, LABELS.to);
    depth = touching.depth;
    const found = Number.isNaN(touching.label)
      ? rootOf(overOf, LABELS.from, thickest, SOLVE.close)
      : nearOf(
          (trial) => -overOf(trial),
          touching.label,
          0.05,
          [LABELS.from, thickest],
          SOLVE.close,
        );
    overOf(found);
    touching = { label: found, depth, whole: calm.whole };
    const reach = reachAt(depth);
    readOf(row, body, gas, reach, read, true);
    const energy =
      read.energy +
      layerOf(curveOf(), row.over.density, bondiOf(mass), reach, outer, layer, true).energy;
    const light = shiningOf(row, mass);
    const cooling = Math.abs(energy) / light;
    return { gas, label: found, heat: read.base, light, cooling, warmer, from: touching };
  };
  const startOf = (): Warm | undefined => {
    const age = boiling.from - boiling.begun;
    const whole = gas;
    let touch = touchOf();
    if (touch === undefined || touch.cooling > age) {
      let fullest: Touch | undefined;
      const missOf = (at: number) => {
        gas = Real.exp(at);
        const tried = touchOf();
        const miss = tried === undefined ? OVERFULL : Real.log(tried.cooling / age);
        fullest = miss <= 0 ? tried : fullest;
        return miss;
      };
      const [least, most] = [Real.log(GONE * core), Real.log(whole)];
      const ends = new Map([
        [most, touch === undefined ? OVERFULL : Real.log(touch.cooling / age)],
        [least, missOf(least)],
      ]);
      if (fullest !== undefined) {
        rootOf((at) => ends.get(at) ?? missOf(at), least, most, SOLVE.close);
      }
      touch = takenOf(fullest);
      gas = touch?.gas ?? 0;
      burst = whole - gas;
    }
    return touch === undefined ? undefined : { label: touch.label, heat: touch.heat };
  };
  const shoneOn = (face: number) =>
    4 * Math.PI * RADIATION * Real.pow(around.heat, 4) * face * face;
  const asksMore = (mass: number, { lost, reach }: Trial, face: number) =>
    lost * GRAVITY * mass > shoneOn(face) * reach;
  const boundsOf = (mass: number, reach: number): [number, number] => {
    const hard = around.hard ?? 0;
    if (!limited && !(hard > 0)) {
      return [0, Number.POSITIVE_INFINITY];
    }
    const face = faceOf(row, mass, reach);
    const most = limited ? (shoneOn(face) * reach) / (GRAVITY * mass) : Number.POSITIVE_INFINITY;
    return [strippedOf(mass, face), most];
  };
  const lossOf = (mass: number, held: number, reach: number) => {
    const blown = escapingOf(mass, held, around.density, around.heat);
    if (!(limited && blown > 0) && !((around.hard ?? 0) > 0)) {
      return blown;
    }
    const [least, most] = boundsOf(mass, reach);
    return Math.max(Math.min(blown, most), least);
  };
  const strippedOf = (mass: number, face: number) =>
    (EFFICIENCY * Math.PI * face * face * face * (around.hard ?? 0)) / (GRAVITY * mass);
  const judge = (trial: Trial, mass: number, outer: number, span: number): Trial => {
    if (trial.label !== row.label || overHeat !== row.over.heat) {
      rowAt(trial.label, overHeat, row);
    }
    const reach = reachAt(trial.depth);
    const held = wholeAt(reach, mass, outer);
    const lost = lossOf(mass, heldAt(reach, mass, outer), reach);
    const light = shiningOf(row, mass);
    const warmed = (heat + (span / settling) * read.base) / (1 + span / settling);
    const constant = row.top.pressure / (row.top.density * row.top.heat);
    trial.reach = reach;
    trial.lost = lost;
    trial.left = Math.max(0, gas - span * lost);
    trial.light = light;
    trial.base = read.base;
    trial.heat = warmed;
    trial.full = Real.log((held + span * lost) / gas);
    trial.store = constant * read.warmth;
    trial.balance = trial.label - label - (span * light - stored * (heat - warmed)) / trial.store;
    return trial;
  };
  const trials = [emptyTrial(), emptyTrial(), emptyTrial()];
  const quickOf = (mass: number, outer: number, span: number, guess: number) => {
    const [at, byLabel, byDepth] = trials;
    const deepest = deepestOf(outer);
    at.label = guess;
    at.depth = depth;
    judge(at, mass, outer, span);
    byDepth.label = at.label;
    byDepth.depth = at.depth - SOLVE.nudge;
    judge(byDepth, mass, outer, span);
    byLabel.label = at.label + SOLVE.nudge;
    byLabel.depth = at.depth;
    judge(byLabel, mass, outer, span);
    let a = (byLabel.full - at.full) / SOLVE.nudge;
    let b = (at.full - byDepth.full) / SOLVE.nudge;
    let c = (byLabel.balance - at.balance) / SOLVE.nudge;
    let d = (at.balance - byDepth.balance) / SOLVE.nudge;
    for (let round = 0; round < SOLVE.newton; round++) {
      const { full, balance } = at;
      const whole = a * d - b * c;
      let [up, down] = [(b * balance - d * full) / whole, (c * full - a * balance) / whole];
      const leap = Math.max(Math.abs(up), Math.abs(down));
      if (!(leap < Number.POSITIVE_INFINITY)) {
        return undefined;
      }
      if (leap > SOLVE.leap) {
        [up, down] = [(up * SOLVE.leap) / leap, (down * SOLVE.leap) / leap];
      }
      at.label += up;
      at.depth += down;
      const isKnown = at.label > LABELS.from && at.label < LABELS.to;
      if (!(isKnown && at.depth > shallowest && at.depth < deepest)) {
        return undefined;
      }
      judge(at, mass, outer, span);
      if (leap < SOLVE.close) {
        const isStable = b * (a * d - b * c) < 0;
        return isStable ? at : undefined;
      }
      const square = up * up + down * down;
      const [off, out] = [
        (at.full - full - a * up - b * down) / square,
        (at.balance - balance - c * up - d * down) / square,
      ];
      [a, b, c, d] = [a + off * up, b + off * down, c + out * up, d + out * down];
    }
    return undefined;
  };
  const pullOf = (trial: Trial, span: number) =>
    read.warmth > 0 ? trial.balance : -span * trial.light + stored * (heat - trial.heat);
  const restsIn = (mass: number, outer: number, span: number): boolean => {
    rowAt(Math.min(label + 1, LABELS.to), overHeat, row);
    const { density } = row.over;
    const holds = layerOf(curveOf(), density, bondiOf(mass), lowest, outer, layer).mass;
    const calm = holds > gas ? calmOf(mass, outer, span, Real.log(density)) : undefined;
    ceiling = calm?.label ?? Number.POSITIVE_INFINITY;
    if (calm === undefined || ceiling > LABELS.to) {
      return false;
    }
    const [at] = trials;
    at.label = ceiling;
    at.depth = shallowest;
    if (!(pullOf(judge(at, mass, outer, span), span) < 0)) {
      return false;
    }
    const { heat: turned } = row.top;
    const [cold, hot] = [Real.pow(overHeat, 4), Real.pow(turned, 4)];
    const shareOf = (base: number) => (Real.pow(base, 4) - cold) / (hot - cold);
    const mixed = span / settling;
    const given = (stored * mixed) / (1 + mixed);
    const base = rootOf(
      (warm) => given * (heat - warm) - span * at.light * shareOf(warm),
      overHeat,
      turned,
      SOLVE.close * overHeat,
    );
    at.light *= shareOf(base);
    at.base = base;
    at.heat = (heat + mixed * base) / (1 + mixed);
    const [least, full] = boundsOf(mass, lowest);
    at.lost = Math.max(Math.min(calm.blown, full), least);
    at.left = Math.max(0, gas - span * at.lost);
    swollen = (row.over.swollen * (base - overHeat)) / (turned - overHeat);
    return true;
  };
  const slowOf = (mass: number, outer: number, span: number, guess: number) => {
    const [at] = trials;
    const bounds: [number, number] = [shallowest, deepestOf(outer)];
    let whole = Number.isNaN(depth) ? 0.5 * (bounds[0] + bounds[1]) : depth;
    let first = 0;
    const lyingAt = (place: number): Lying => {
      const reach = reachAt(place);
      return { lying: wholeAt(reach, mass, outer), held: logHeldAt(reach, mass, outer) };
    };
    const boundsAt = (place: number) => boundsOf(mass, reachAt(place));
    const thinned = (): Drained => {
      const { lying, held } = lyingAt(shallowest);
      const lost = lossOf(mass, Real.exp(held), reachAt(shallowest));
      if (lying + span * lost >= gas) {
        return { at: shallowest, lost, blown: lost };
      }
      whole = leanOf((place) => Real.log(lyingAt(place).lying / gas), whole, 0.02, bounds, 1e-9);
      return drainedOf(mass, span, whole, shallowest, first, lyingAt, boundsAt);
    };
    const pullAt = (trial: number) => {
      at.label = trial;
      rowAt(trial, overHeat, row);
      const drained = thinned();
      first = Math.max(0, whole - drained.at);
      depth = drained.at;
      at.depth = depth;
      judge(at, mass, outer, span);
      at.lost = drained.lost;
      at.left = Math.max(0, gas - span * drained.lost);
      return pullOf(at, span);
    };
    const known: [number, number] = [LABELS.from, Math.min(ceiling, LABELS.to)];
    pullAt(nearOf(pullAt, guess, 0.01, known, SOLVE.close));
    return at;
  };
  if (sonicOf(core + gas) <= radius * CRAMPED) {
    return { gas: 0, burst };
  }
  const warm = boiling.warm ?? startOf();
  if (warm === undefined) {
    return { gas: 0, burst };
  }
  ({ label, heat } = warm);
  let span = STEP.first * share;
  let pressed = around.density;
  let rate = 0;
  const roots = { free: { depth, rate }, limited: { depth, rate } };
  let losing = Number.POSITIVE_INFINITY;
  let steps = 0;
  while (time < boiling.to && steps < STEP.steps) {
    span = Math.min(span, boiling.to - time);
    around = boiling.around(time + span);
    if (around.density > STEP.felt * pressed) {
      const over = Real.log(around.density / Math.max(pressed, 1e-300 * around.density));
      span = Math.min(span, Math.max(fading, 0.3 * share * over) * boiling.fading);
      around = boiling.around(time + span);
    }
    if (around.hard !== undefined) {
      around = { ...around, hard: hardOver(time, span) };
    }
    const mass = core + gas;
    const outer = sonicOf(mass);
    if (outer <= radius * CRAMPED) {
      return ended(0);
    }
    const solvedFrom = (guess: number) => {
      if (resting && restsIn(mass, outer, span)) {
        return trials[0];
      }
      const quick = Number.isNaN(depth) ? undefined : quickOf(mass, outer, span, guess);
      if (quick !== undefined) {
        resting = false;
        return quick;
      }
      resting = resting ? false : restsIn(mass, outer, span);
      return resting ? trials[0] : slowOf(mass, outer, span, guess);
    };
    const solvedOf = () => {
      const root = roots[limited ? "limited" : "free"];
      depth = Number.isNaN(root.depth) ? depth : root.depth;
      const next = solvedFrom(label + root.rate * span);
      root.depth = resting ? depth : next.depth;
      root.rate = (next.label - label) / span;
      return next;
    };
    limited = false;
    overHeat = litHeatOf();
    let next = solvedOf();
    if (asksMore(mass, next, next.reach) && asksMore(mass, next, faceOf(row, mass, next.reach))) {
      limited = true;
      next = solvedOf();
    }
    const oldest = age * (time - boiling.from + STEP.first);
    const settlingIn = ({ lost, light, store }: Trial): number => {
      const drained = (STEP.lost * share * gas) / Math.max(losing, lost, Number.MIN_VALUE);
      return resting ? 0 : store / (light * Math.min(drained, oldest, boiling.to - time));
    };
    const settles = settlingIn(next) < 1;
    let [low, high] = [0, Number.POSITIVE_INFINITY];
    for (let round = 0; settles && round < STEP.balances; round++) {
      const given = ownOf(next.light);
      if (Math.abs(given - own) < STEP.warmed * (Real.pow(around.heat, 4) + own)) {
        break;
      }
      [low, high] = given > own ? [own, high] : [low, own];
      const middle = own > 0 ? Math.sqrt(own * given) : given;
      own = middle > low && middle < high ? middle : Math.sqrt(low * high);
      overHeat = litHeatOf();
      next = solvedOf();
    }
    const relief = Math.max(1, Real.pow((STEP.scant * core) / gas, STEP.easing));
    const change = Math.max(
      (STEP.most / (STEP.lost * relief)) * Real.log(gas / Math.max(next.left, 1e-300)),
      next.left > GONE * core
        ? Math.min(1, STEP.handed * settlingIn(next)) * Math.abs(next.label - label)
        : 0,
    );
    if (change > 3 * most && span > STEP.least) {
      span *= Math.max(0.1, (1.5 * most) / change);
      continue;
    }
    rate = (next.label - label) / span;
    gas = next.left;
    ({ label, heat, depth } = next);
    time += span;
    steps++;
    if (gas <= GONE * core) {
      return ended(0);
    }
    swollen = resting ? swollen : row.over.swollen;
    pressed = heldAt(next.reach, mass, outer);
    losing = next.lost;
    own = settles ? own : eased(ownOf(next.light));
    if (rate >= 0 && (around.density <= STEP.felt * pressed || around.density === 0)) {
      const face = around.hard === undefined ? 0 : faceOf(row, mass, next.reach);
      const ahead = Math.max(next.lost, strippedOf(mass, Math.min(outer, face)));
      if (ahead * (boiling.to - time) < STEP.idle * gas) {
        return ended(gas);
      }
    }
    span = Math.min(
      span * Math.min(3, most / Math.max(change, 1e-9)),
      Math.max(span * 1.0001, age * (time - boiling.from + STEP.first)),
    );
  }
  if (time < boiling.to) {
    missedAt("outflow");
  }
  return ended(gas);
}
