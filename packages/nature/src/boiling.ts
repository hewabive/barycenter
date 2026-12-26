import { gasOpacityOf, gasStateOf } from "./envelope.ts";
import { BOLTZMANN, DALTON, GAS_WEIGHT, GRAVITY, RADIATION, YEAR } from "./physics.ts";
import * as Real from "./real.ts";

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

interface Rows {
  heats: Float64Array;
  pressure: Float64Array;
  density: Float64Array;
  lift: Float64Array;
  energy: Float64Array;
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
  pressure: Float64Array;
  lift: Float64Array;
  energy: Float64Array;
}

interface Isotherms {
  lift: Float64Array;
  density: Float64Array;
  energy: Float64Array;
}

interface Isotherm extends Isotherms {
  heat: number;
  worthHeat: number;
  lifts: number;
  densities: number;
  byLift: { density: Float64Array; energy: Float64Array };
  byDensity: Float64Array;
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

const [LABEL_FROM, LABEL_TO, LABEL_STEP] = [-12, 26, 0.1];
const [PRESSURE_FROM, PRESSURE_TO, PRESSURE_STEP] = [-18, 32, 0.05];
const MIDDLE = 0.5 * (LABEL_FROM + LABEL_TO);
const [HEAT_FROM, HEAT_TO, HEAT_STEP, HEAT_REFERENCE] = [20, 1e5, 0.05, 1000];
export const STORED = 1e3;
const HELD = { years: 1e5, molten: 1e2 };
const STEEPEST = 0.05;
const SPEED = { share: Real.exp(-0.5) };
const EFFICIENCY = 0.1;
const STEP = {
  most: 0.07,
  first: 100 * YEAR,
  least: 1e-6 * YEAR,
  fading: 0.2,
  felt: 1e-3,
  age: 0.4,
  idle: 1e-4,
  steps: 4000,
};
const SOLVE = { rounds: 60, close: 1e-7, nudge: 1e-4, newton: 10, leap: 0.5 };
const SKIN = 1e-9;
const CRAMPED = 1.001;
const GONE = 1e-9;
const DEPTH = 2 / 3;
const THINNEST = 0.01;
const DENSITIES: [number, number] = [-700, 14];
const INVERSE = 3;
const OVERFULL = 50;

let kept: Rows | undefined;
let isotherms: Isotherms | undefined;

const columns = Math.round(Real.log(HEAT_TO / HEAT_FROM) / HEAT_STEP) + 1;
const lines = Math.round((LABEL_TO - LABEL_FROM) / LABEL_STEP) + 1;
const depths = Math.round((PRESSURE_TO - PRESSURE_FROM) / PRESSURE_STEP) + 1;

function rowsOf(): Rows {
  const heats = Float64Array.from({ length: columns }, (_, at) =>
    Real.exp(Real.log(HEAT_FROM) + at * HEAT_STEP),
  );
  const pressure = new Float64Array(lines * columns);
  const density = new Float64Array(lines * columns);
  const lift = new Float64Array(lines * columns);
  const energy = new Float64Array(lines * columns);
  const slopeOf = (level: number, heat: number) =>
    1 / Math.max(STEEPEST, gasStateOf(Real.exp(level), heat).adiabatic);
  const middle = Math.round(Real.log(HEAT_REFERENCE / HEAT_FROM) / HEAT_STEP);
  const levels = new Float64Array(columns);
  for (let line = 0; line < lines; line++) {
    levels[middle] = LABEL_FROM + line * LABEL_STEP;
    for (const way of [1, -1]) {
      const half = Real.exp((way * HEAT_STEP) / 2);
      for (let at = middle + way; at >= 0 && at < columns; at += way) {
        const [level, heat] = [levels[at - way], heats[at - way]];
        const span = way * HEAT_STEP;
        const one = slopeOf(level, heat);
        const two = slopeOf(level + 0.5 * span * one, heat * half);
        const three = slopeOf(level + 0.5 * span * two, heat * half);
        const four = slopeOf(level + span * three, heats[at]);
        levels[at] = level + (span / 6) * (one + 2 * two + 2 * three + four);
      }
    }
    for (let at = 0; at < columns; at++) {
      const index = line * columns + at;
      pressure[index] = Real.exp(levels[at]);
      const state = gasStateOf(pressure[index], heats[at]);
      density[index] = state.density;
      energy[index] = state.energy;
      lift[index] =
        at === 0
          ? 0
          : lift[index - 1] +
            0.5 *
              (pressure[index] / density[index] + pressure[index - 1] / density[index - 1]) *
              (levels[at] - levels[at - 1]);
    }
  }
  return { heats, pressure, density, lift, energy };
}

export function labelOf(pressure: number, heat: number): number {
  kept ??= rowsOf();
  const { pressure: levels } = kept;
  const across = Math.min(columns - 1.000001, Math.max(0, Real.log(heat / HEAT_FROM) / HEAT_STEP));
  const at = Math.floor(across);
  const part = across - at;
  const levelOf = (line: number) => {
    const thin = Real.log(levels[line * columns + at]);
    return thin + part * (Real.log(levels[line * columns + at + 1]) - thin);
  };
  const wanted = Real.log(pressure);
  let [low, high] = [0, lines - 1];
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    [low, high] = levelOf(middle) <= wanted ? [middle, high] : [low, middle];
  }
  const [below, above] = [levelOf(low), levelOf(high)];
  return LABEL_FROM + (low + (wanted - below) / (above - below)) * LABEL_STEP;
}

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

const madeColumns = new Uint8Array(columns);

function isothermsOf(): Isotherms {
  return {
    lift: new Float64Array(columns * depths),
    density: new Float64Array(columns * depths),
    energy: new Float64Array(columns * depths),
  };
}

function columnOf({ lift, density, energy }: Isotherms, at: number): void {
  if (madeColumns[at] === 1) {
    return;
  }
  const heat = Real.exp(Real.log(HEAT_FROM) + at * HEAT_STEP);
  const square = soundOf(heat);
  let before = 1;
  for (let depth = 0; depth < depths; depth++) {
    const level = PRESSURE_FROM + depth * PRESSURE_STEP;
    const index = at * depths + depth;
    const state = gasStateOf(Real.exp(level), heat);
    const squeezed = Real.exp(level) / (state.density * square);
    density[index] = Real.log(state.density);
    energy[index] = state.energy;
    lift[index] = depth === 0 ? level : lift[index - 1] + 0.5 * (before + squeezed) * PRESSURE_STEP;
    before = squeezed;
  }
  madeColumns[at] = 1;
}

const isotherm: Isotherm = {
  heat: Number.NaN,
  worthHeat: Number.NaN,
  lift: new Float64Array(depths),
  density: new Float64Array(depths),
  energy: new Float64Array(depths),
  lifts: 0,
  densities: 0,
  byLift: {
    density: new Float64Array(INVERSE * depths),
    energy: new Float64Array(INVERSE * depths),
  },
  byDensity: new Float64Array(INVERSE * depths),
};

const invertedCount = (from: Float64Array) =>
  Math.min(INVERSE * depths, Math.ceil((from[depths - 1] - from[0]) / PRESSURE_STEP) + 2);

function invertedOf(
  from: Float64Array,
  to: Float64Array,
  out: Float64Array,
  first: number,
  until: number,
  cursor: number,
): number {
  const last = depths - 1;
  let at = cursor;
  for (let index = first; index < until; index++) {
    const value = from[0] + index * PRESSURE_STEP;
    while (at < last - 1 && from[at + 1] <= value) {
      at++;
    }
    const share = (value - from[at]) / (from[at + 1] - from[at]);
    out[index] = to[at] + share * (to[at + 1] - to[at]);
  }
  return at;
}

let liftsFilled = 0;
let liftsCursor = 0;
let densitiesFilled = 0;
let densitiesCursor = 0;

function isothermAt(heat: number): Isotherm {
  if (heat === isotherm.heat) {
    return isotherm;
  }
  blendedOf(heat, "lift");
  blendedOf(heat, "density");
  isotherm.lifts = invertedCount(isotherm.lift);
  isotherm.densities = invertedCount(isotherm.density);
  liftsFilled = 0;
  liftsCursor = 0;
  densitiesFilled = 0;
  densitiesCursor = 0;
  isotherm.heat = heat;
  return isotherm;
}

function worthOf(curve: Isotherm): Isotherm {
  if (curve.worthHeat !== curve.heat) {
    blendedOf(curve.heat, "energy");
    const count = invertedCount(curve.lift);
    invertedOf(curve.lift, curve.energy, curve.byLift.energy, 0, count, 0);
    curve.worthHeat = curve.heat;
  }
  return curve;
}

function blendedOf(heat: number, key: keyof Isotherms): void {
  isotherms ??= isothermsOf();
  const across = Math.min(columns - 1.000001, Math.max(0, Real.log(heat / HEAT_FROM) / HEAT_STEP));
  const at = Math.floor(across);
  const part = across - at;
  columnOf(isotherms, at);
  columnOf(isotherms, at + 1);
  const values = isotherms[key];
  const blended = isotherm[key];
  const [low, high] = [at * depths, (at + 1) * depths];
  for (let depth = 0; depth < depths; depth++) {
    blended[depth] = values[low + depth] + part * (values[high + depth] - values[low + depth]);
  }
}

const lowestOf = (count: number, from: number, value: number) =>
  Math.floor(Math.min(count - 1.000001, Math.max(0, (value - from) / PRESSURE_STEP)));

function readAt(values: Float64Array, at: number, from: number, value: number): number {
  const slope = (values[at + 1] - values[at]) / PRESSURE_STEP;
  return values[at] + (value - from - at * PRESSURE_STEP) * slope;
}

const AHEAD = 32;

function densityAt(curve: Isotherm, lift: number): number {
  const from = curve.lift[0];
  const at = lowestOf(curve.lifts, from, lift);
  if (at + 2 > liftsFilled) {
    const until = Math.min(curve.lifts, at + 2 + AHEAD);
    const out = curve.byLift.density;
    liftsCursor = invertedOf(curve.lift, curve.density, out, liftsFilled, until, liftsCursor);
    liftsFilled = until;
  }
  return readAt(curve.byLift.density, at, from, lift);
}

const energyAt = (curve: Isotherm, lift: number) =>
  readAt(curve.byLift.energy, lowestOf(curve.lifts, curve.lift[0], lift), curve.lift[0], lift);

function liftAt(curve: Isotherm, density: number): number {
  const from = curve.density[0];
  const at = lowestOf(curve.densities, from, density);
  if (at + 2 > densitiesFilled) {
    const until = Math.min(curve.densities, at + 2 + AHEAD);
    const out = curve.byDensity;
    densitiesCursor = invertedOf(
      curve.density,
      curve.lift,
      out,
      densitiesFilled,
      until,
      densitiesCursor,
    );
    densitiesFilled = until;
  }
  return readAt(curve.byDensity, at, from, density);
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
    const valued = worthOf(curve);
    let worth = 0;
    for (let at = 0; at < SPOTS.length; at++) {
      const place = 1 / (1 / reach - (span * SPOTS[at]) / bondi);
      const lift = top - span * SPOTS[at];
      const square = place * place;
      const weight = SHARES[at] * Real.exp(densityAt(curve, lift) - base) * (square * square);
      worth += weight * (energyAt(valued, lift) - pull / place);
    }
    out.energy = (4 * Math.PI * density * span * worth) / bondi;
  }
  return out;
}

function rowAt(label: number, heat: number, row: Row): Row {
  kept ??= rowsOf();
  const { pressure, density, lift, energy } = kept;
  row.label = label;
  const place = Math.min(lines - 1.000001, Math.max(0, (label - LABEL_FROM) / LABEL_STEP));
  const line = Math.floor(place);
  const share = place - line;
  const [low, high] = [line * columns, (line + 1) * columns];
  const blend = (values: Float64Array, at: number) =>
    values[low + at] + share * (values[high + at] - values[low + at]);
  const across = Math.min(columns - 1.000001, Math.max(0, Real.log(heat / HEAT_FROM) / HEAT_STEP));
  const at = Math.floor(across);
  const part = across - at;
  const [thin, thick] = [blend(pressure, at), blend(pressure, at + 1)];
  const steep = Real.log(thick / thin);
  row.first = at + 1;
  row.top.heat = heat;
  row.top.pressure = thin * Real.exp(part * steep);
  row.top.density =
    blend(density, at) * Real.exp(part * Real.log(blend(density, at + 1) / blend(density, at)));
  row.top.lift = blend(lift, at) + part * (blend(lift, at + 1) - blend(lift, at));
  row.top.energy = blend(energy, at) + part * (blend(energy, at + 1) - blend(energy, at));
  row.top.adiabatic = HEAT_STEP / steep;
  row.low = low;
  row.share = share;
  row.filled = at + 1;
  return row;
}

function fillTo(row: Row, at: number): void {
  const { pressure, lift, energy } = kept as Rows;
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
  const heats = (kept as Rows).heats;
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
  pressure: new Float64Array(columns),
  lift: new Float64Array(columns),
  energy: new Float64Array(columns),
});

function thickLabelOf(density: number, heat: number, guess: number, row: Row): number {
  const missOf = (label: number) => Real.log(rowAt(label, heat, row).top.density / density);
  return nearOf(missOf, guess, 0.01, [LABEL_FROM, LABEL_TO], SOLVE.close);
}

const shiningOf = (row: Row, mass: number) =>
  (64 * Math.PI * RADIATION * GRAVITY * mass * Real.pow(row.top.heat, 4) * row.top.adiabatic) /
  (3 * gasOpacityOf(row.top.pressure, row.top.heat) * row.top.pressure);

function faceOf(row: Row, mass: number, reach: number): number {
  const { heat, pressure } = row.top;
  const bondi = (GRAVITY * mass) / soundOf(heat);
  const opaque = Real.log((DEPTH * GRAVITY * mass) / pressure);
  const missOf = (deep: number) => {
    const place = 1 / (1 / reach - deep);
    const opacity = gasOpacityOf(Math.max(pressure * Real.exp(-bondi * deep), THINNEST), heat);
    return Real.log(opacity * place * place) - bondi * deep - opaque;
  };
  if (!(missOf(0) > 0)) {
    return reach;
  }
  const farthest = Math.max(0, 1 / reach - 2 / bondi);
  return 1 / (1 / reach - rootOf(missOf, 0, farthest, SOLVE.close * (1 / reach)));
}

function rootOf(
  missOf: (at: number) => number,
  from: number,
  to: number,
  close: number,
  kept: "middle" | "from" = "middle",
): number {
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
  return kept === "from" ? low : 0.5 * (low + high);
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
  let [label, heat] = [Number.NaN, Number.NaN];
  let depth = Number.NaN;
  let limited = false;
  let resting = false;
  let ceiling = Number.POSITIVE_INFINITY;
  const bondiOf = (mass: number) => (GRAVITY * mass) / soundOf(around.heat);
  const sonicOf = (mass: number) => bondiOf(mass) / 2;
  const deepestOf = (outer: number) => Real.log(Math.max(2 * skin, surface - 1 / outer));
  const reachAt = (at: number) => 1 / (surface - Real.exp(at));
  let burst = 0;
  const ended = (left: number): Boiled => ({ gas: left, warm: { label, heat }, burst });
  const layer: Layer = { mass: 0, held: 0, energy: 0 };
  const curveOf = () => isothermAt(around.heat);
  const logHeldAt = (reach: number, mass: number, outer: number) =>
    thinnedOf(curveOf(), row.top.density, bondiOf(mass) * (1 / reach - 1 / outer));
  const heldAt = (reach: number, mass: number, outer: number) =>
    Real.exp(logHeldAt(reach, mass, outer));
  const wholeAt = (reach: number, mass: number, outer: number) =>
    readOf(row, body, gas, reach, read).gas +
    layerOf(curveOf(), row.top.density, bondiOf(mass), reach, outer, layer).mass;
  const depthOf = (wanted: (reach: number) => number, outer: number) => {
    const missOf = (at: number) => wanted(reachAt(at));
    const bounds: [number, number] = [shallowest, deepestOf(outer)];
    depth = Number.isNaN(depth)
      ? rootOf(missOf, ...bounds, SOLVE.close)
      : nearOf(missOf, depth, 0.02, bounds, SOLVE.close);
    return depth;
  };
  const calmOf = (
    mass: number,
    outer: number,
    lossOf: (held: number) => number,
    span: number,
    start: number,
  ) => {
    const bondi = bondiOf(mass);
    const curve = curveOf();
    const missOf = (at: number) => {
      layerOf(curve, Real.exp(at), bondi, lowest, outer, layer);
      return Real.log((layer.mass + span * lossOf(Real.exp(layer.held))) / gas);
    };
    const whole = nearOf(
      (at) => Real.log(layerOf(curve, Real.exp(at), bondi, lowest, outer, layer).mass / gas),
      start,
      0.01,
      DENSITIES,
      1e-9,
    );
    const at = span > 0 ? nearOf(missOf, whole, 1e-3, [whole - 60, whole], 1e-9) : whole;
    const held = Real.exp(layerOf(curve, Real.exp(at), bondi, lowest, outer, layer).held);
    const guess = Number.isNaN(label) ? MIDDLE : label;
    return { label: thickLabelOf(Real.exp(at), around.heat, guess, row), held };
  };
  const touchOf = () => {
    const mass = core + gas;
    const outer = Math.max(CRAMPED * radius, sonicOf(mass));
    const calm = calmOf(mass, outer, () => 0, 0, DENSITIES[0]);
    if (calm.label < LABEL_TO && calm.held >= around.density) {
      return undefined;
    }
    const overOf = (trial: number) => {
      rowAt(trial, around.heat, row);
      const full = wholeAt(outer, mass, outer);
      if (full < gas) {
        return 100 + Real.log(gas / full);
      }
      const reach = reachAt(depthOf((place) => wholeAt(place, mass, outer) - gas, outer));
      return logHeldAt(reach, mass, outer) - Real.log(around.density);
    };
    depth = Number.NaN;
    const found = rootOf(overOf, LABEL_FROM, Math.min(calm.label, LABEL_TO), SOLVE.close);
    overOf(found);
    const reach = reachAt(depth);
    readOf(row, body, gas, reach, read, true);
    const energy =
      read.energy +
      layerOf(curveOf(), row.top.density, bondiOf(mass), reach, outer, layer, true).energy;
    return { label: found, heat: read.base, cooling: Math.abs(energy) / shiningOf(row, mass) };
  };
  const startOf = (): Warm | undefined => {
    const age = boiling.from - boiling.begun;
    const whole = gas;
    let touch = touchOf();
    if (touch === undefined || touch.cooling > age) {
      const missOf = (at: number) => {
        gas = Real.exp(at);
        const tried = touchOf();
        return tried === undefined ? OVERFULL : Real.log(tried.cooling / age);
      };
      const least = Real.log(GONE * core);
      gas =
        missOf(least) > 0
          ? 0
          : Real.exp(rootOf(missOf, least, Real.log(whole), SOLVE.close, "from"));
      touch = gas > 0 ? touchOf() : undefined;
      burst = whole - gas;
    }
    if (touch === undefined && gas > 0) {
      throw new Error(`no envelope of ${gas / core} of its core touches the disk`);
    }
    return touch === undefined ? undefined : { label: touch.label, heat: touch.heat };
  };
  const shoneOn = (face: number) =>
    4 * Math.PI * RADIATION * Real.pow(around.heat, 4) * face * face;
  const asksMore = (mass: number, { lost, reach }: Trial, face: number) =>
    lost * GRAVITY * mass > shoneOn(face) * reach;
  const lossOf = (mass: number, held: number, reach: number) => {
    const blown = escapingOf(mass, held, around.density, around.heat);
    const hard = around.hard ?? 0;
    if (!(limited && blown > 0) && !(hard > 0)) {
      return blown;
    }
    const face = faceOf(row, mass, reach);
    const slowed = limited ? Math.min(blown, (shoneOn(face) * reach) / (GRAVITY * mass)) : blown;
    return Math.max(slowed, strippedOf(mass, face));
  };
  const strippedOf = (mass: number, face: number) =>
    (EFFICIENCY * Math.PI * face * face * face * (around.hard ?? 0)) / (GRAVITY * mass);
  const judge = (trial: Trial, mass: number, outer: number, span: number): Trial => {
    if (trial.label !== row.label || around.heat !== row.top.heat) {
      rowAt(trial.label, around.heat, row);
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
    trial.balance =
      trial.label - label - (span * light - stored * (heat - warmed)) / (constant * read.warmth);
    return trial;
  };
  const trials = [emptyTrial(), emptyTrial(), emptyTrial()];
  const quickOf = (mass: number, outer: number, span: number, guess: number) => {
    const [at, byLabel, byDepth] = trials;
    const [highest, deepest] = [Math.min(label + 10 * most, LABEL_TO), deepestOf(outer)];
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
      if (!(at.label < highest && at.depth > shallowest && at.depth < deepest)) {
        return undefined;
      }
      judge(at, mass, outer, span);
      if (leap < SOLVE.close) {
        return at;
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
    rowAt(Math.min(label + 1, LABEL_TO), around.heat, row);
    const holds = layerOf(curveOf(), row.top.density, bondiOf(mass), lowest, outer, layer).mass;
    ceiling =
      holds > gas
        ? calmOf(mass, outer, (held) => lossOf(mass, held, lowest), span, Real.log(row.top.density))
            .label
        : Number.POSITIVE_INFINITY;
    if (ceiling > Math.min(label + 10 * most, LABEL_TO)) {
      return false;
    }
    const [at] = trials;
    at.label = ceiling;
    at.depth = shallowest;
    return pullOf(judge(at, mass, outer, span), span) < 0;
  };
  const slowOf = (mass: number, outer: number, span: number, guess: number) => {
    const [at] = trials;
    const pullAt = (trial: number) => {
      at.label = trial;
      rowAt(trial, around.heat, row);
      at.depth = depthOf((reach) => {
        const held = wholeAt(reach, mass, outer);
        return held + span * lossOf(mass, heldAt(reach, mass, outer), reach) - gas;
      }, outer);
      return pullOf(judge(at, mass, outer, span), span);
    };
    const highest = Math.min(ceiling, label + 10 * most, LABEL_TO);
    const lowestLabel = Math.min(label, highest) - 10 * most;
    pullAt(nearOf(pullAt, guess, 0.01, [lowestLabel, highest], SOLVE.close));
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
  for (let steps = 0; time < boiling.to && steps < STEP.steps; ) {
    span = Math.min(span, boiling.to - time);
    around = boiling.around(time + span);
    if (around.density > STEP.felt * pressed) {
      const over = Real.log(around.density / Math.max(pressed, 1e-300 * around.density));
      span = Math.min(span, Math.max(fading, 0.3 * share * over) * boiling.fading);
      around = boiling.around(time + span);
    }
    const mass = core + gas;
    const outer = sonicOf(mass);
    if (outer <= radius * CRAMPED) {
      return ended(0);
    }
    const solvedOf = () => {
      if (resting && restsIn(mass, outer, span)) {
        return trials[0];
      }
      const guess = label + rate * span;
      const quick = Number.isNaN(depth) ? undefined : quickOf(mass, outer, span, guess);
      if (quick !== undefined) {
        resting = false;
        return quick;
      }
      resting = resting ? false : restsIn(mass, outer, span);
      return resting ? trials[0] : slowOf(mass, outer, span, guess);
    };
    limited = false;
    let next = solvedOf();
    if (asksMore(mass, next, next.reach) && asksMore(mass, next, faceOf(row, mass, next.reach))) {
      limited = true;
      next = solvedOf();
    }
    const change = Math.max(
      Real.log(gas / Math.max(next.left, 1e-300)),
      next.left > GONE * core ? Math.abs(next.label - label) : 0,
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
    pressed = heldAt(next.reach, mass, outer);
    if (rate >= 0 && (around.density <= STEP.felt * pressed || around.density === 0)) {
      const face = around.hard === undefined ? 0 : faceOf(row, mass, next.reach);
      const ahead = Math.max(next.lost, strippedOf(mass, Math.min(outer, face)));
      if (ahead * (boiling.to - time) < STEP.idle * gas) {
        break;
      }
    }
    span = Math.min(
      span * Math.min(3, most / Math.max(change, 1e-9)),
      Math.max(span * 1.0001, age * (time - boiling.from + STEP.first)),
    );
  }
  return ended(gas);
}
