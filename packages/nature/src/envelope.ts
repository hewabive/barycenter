import { HYDROGEN_ADIABATS } from "./adiabats.ts";
import { coreRadiusOf } from "./cores.ts";
import { BOLTZMANN, DALTON, GAS_WEIGHT, GRAVITY, RADIATION } from "./physics.ts";
import * as Real from "./real.ts";

export interface Nebula {
  heat: number;
  surface: number;
  height: number;
}

export interface CoreAt {
  mass: number;
  rate: number;
}

export type Grains = number | { opacity: number; below: number } | "gas";

export interface EnvelopeSetup {
  star: number;
  orbit: number;
  icy: boolean;
  start: number;
  end: number;
  core(time: number): CoreAt;
  nebula(time: number): Nebula;
  grains?: Grains;
  envelope?: number;
  isStirred?: boolean;
}

export interface StaticSetup {
  star: number;
  orbit: number;
  core: number;
  coreRadius: number;
  luminosity: number;
  heat: number;
  density: number;
  grains?: Grains;
  hill?: boolean;
}

export interface EnvelopeNode {
  time: number;
  core: number;
  envelope: number;
  luminosity: number;
  radius: number;
  most: number;
  pressure: number;
  heat: number;
}

export interface EnvelopeTrack {
  nodes: EnvelopeNode[];
  crossover: { time: number; core: number } | undefined;
  detached: number | undefined;
  steps: number;
  structures: number;
}

export interface GasState {
  density: number;
  adiabatic: number;
  energy: number;
}

const PLANCK = 6.62607e-34;
const ELECTRON = 9.10938e-31;
const ELECTRON_VOLT = 1.602177e-19;
const HYDROGEN = 1.00794 * DALTON;
const HELIUM_ATOM = 4.002602 * DALTON;
const HELIUM = 0.2703;
const BINDING = 4.4781 * ELECTRON_VOLT;
const IONIZING = [13.5984, 24.5874, 54.4178].map((volts) => volts * ELECTRON_VOLT);
const ROTATION = 87.6;
const VIBRATION = 5987;
const GRID = { heat: [1, 5.3, 0.02], pressure: [-8, 14, 0.04] };
const DENSE = { from: 7, to: 8 };
export const GRAINS = 0.003;
const BELL_LIN = {
  ice: [2e-4, 0, 2],
  thawing: [2e16, 0, -7],
  metal: [0.1, 0, 0.5],
  melting: [2e81, 1, -24],
  molecules: [1e-8, 2 / 3, 3],
  ions: [1e-36, 1 / 3, 10],
  free: [1.5e20, 1, -2.5],
  electrons: [0.348, 0, 0],
};
const FREEDMAN = {
  low: [10.602, 2.882, 6.09e-15, 2.954, -2.526, 0.843, -5.49],
  cold: [-14.051, 3.055, 0.024, 1.877, -0.445],
  hot: [82.241, -55.456, 8.754, 0.7048, -0.0414],
  switch: 800,
};
const BOUNDARY = { bondi: 1, hill: 1 / 4, depth: 2 / 3 };
const FOOT = { bondi: 0.4, hill: 1 / 4, steps: 200 };
const CORE_ENERGY = 3 / 5;
const STEP = { pressure: 0.25, radius: 0.08, mass: 0.05, heat: 0.05 };
const TRACK = {
  core: 0.02,
  envelope: 0.04,
  time: 0.1,
  first: 0.01,
  shrink: 0.5,
  grow: 1.5,
  reject: 3,
  least: 1e-9,
  most: 20000,
};
export const SOLVE = { inner: 1e-8, outer: 1e-7, rounds: 80, newton: 8, nudge: 1e-5, leap: 0.5 };
const SCAN = { least: 1e-7, most: 100, stride: 0.1 * Math.LN10, halvings: 30 };

const thermalOf = (mass: number, heat: number) =>
  Real.pow((2 * Math.PI * mass * BOLTZMANN * heat) / (PLANCK * PLANCK), 1.5);

interface Molecule {
  states: number;
  energy: number;
}

function moleculeOf(heat: number): Molecule {
  let [states, energy] = [0, 0];
  for (let level = 0; level < 400; level++) {
    const above = (level * (level + 1) * ROTATION) / heat;
    if (above > 60) {
      break;
    }
    const weight = (2 * level + 1) * (level % 2 === 0 ? 1 : 3) * Real.exp(-above);
    states += weight;
    energy += weight * above;
  }
  const vibrating = 1 / -Real.expm1(-VIBRATION / heat);
  return {
    states: states * vibrating,
    energy: energy / states + VIBRATION / heat / Real.expm1(VIBRATION / heat),
  };
}

interface Mixture {
  pressure: number;
  entropy: number;
  energy: number;
}

interface Warmed {
  thermal: number;
  parted: number;
  hydrogenIon: number;
  heliumIon: number;
  heliumTwice: number;
  inner: number;
  room: number[];
}

function warmedOf(heat: number): Warmed {
  const molecule = moleculeOf(heat);
  const thermal = BOLTZMANN * heat;
  const free = thermalOf(ELECTRON, heat);
  const kinds: [number, number][] = [
    [2 * HYDROGEN, molecule.states],
    [HYDROGEN, 4],
    [HYDROGEN, 2],
    [HELIUM_ATOM, 1],
    [HELIUM_ATOM, 2],
    [HELIUM_ATOM, 1],
    [ELECTRON, 2],
  ];
  return {
    thermal,
    parted:
      (thermalOf(HYDROGEN, heat) / Real.pow(2, 1.5)) *
      (16 / molecule.states) *
      Real.exp(-BINDING / thermal),
    hydrogenIon: free * Real.exp(-IONIZING[0] / thermal),
    heliumIon: 4 * free * Real.exp(-IONIZING[1] / thermal),
    heliumTwice: free * Real.exp(-IONIZING[2] / thermal),
    inner: molecule.energy,
    room: kinds.map(([mass, states]) => thermalOf(mass, heat) * states),
  };
}

function mixtureOf(density: number, warmed: Warmed): Mixture {
  const { thermal, parted, hydrogenIon, heliumIon, heliumTwice, inner, room } = warmed;
  const nuclei = ((1 - HELIUM) * density) / HYDROGEN;
  const heliums = (HELIUM * density) / HELIUM_ATOM;
  const chargeOf = (electrons: number) => {
    const ionized = hydrogenIon / electrons;
    const once = heliumIon / electrons;
    const twice = heliumTwice / electrons;
    const open = 1 + ionized;
    const atoms = (2 * nuclei) / (open + Math.sqrt(open * open + (8 * nuclei) / parted));
    const neutral = heliums / (1 + once + once * twice);
    return atoms * ionized + neutral * once + 2 * (neutral * once * twice);
  };
  const split = (electrons: number) => {
    const ionized = electrons > 0 ? hydrogenIon / electrons : 0;
    const once = electrons > 0 ? heliumIon / electrons : 0;
    const twice = electrons > 0 ? heliumTwice / electrons : 0;
    const open = 1 + ionized;
    const atoms = (2 * nuclei) / (open + Math.sqrt(open * open + (8 * nuclei) / parted));
    const neutral = heliums / (1 + once + once * twice);
    return {
      molecules: Math.max(0, 0.5 * (nuclei - atoms * open)),
      atoms,
      protons: atoms * ionized,
      neutral,
      single: neutral * once,
      double: neutral * once * twice,
    };
  };
  let electrons = 0;
  if (hydrogenIon + heliumIon > 1e-24 * (nuclei + heliums)) {
    let [low, high] = [Real.log(1e-30 * (nuclei + heliums)), Real.log(nuclei + 2 * heliums)];
    for (let round = 0; round < 70; round++) {
      const middle = 0.5 * (low + high);
      const trial = Real.exp(middle);
      if (chargeOf(trial) > trial) {
        low = middle;
      } else {
        high = middle;
      }
    }
    electrons = Real.exp(0.5 * (low + high));
  }
  const parts = split(electrons);
  const { molecules, atoms, protons, neutral, single, double } = parts;
  const species = [molecules, atoms, protons, neutral, single, double, electrons];
  let [count, entropy] = [0, 0];
  for (let kind = 0; kind < species.length; kind++) {
    const number = species[kind];
    if (number > 0) {
      count += number;
      entropy += number * (Real.log(room[kind] / number) + 2.5 + (kind === 0 ? inner : 0));
    }
  }
  const stored =
    1.5 * thermal * count +
    parts.molecules * inner * thermal +
    parts.atoms * (BINDING / 2) +
    parts.protons * (BINDING / 2 + IONIZING[0]) +
    parts.single * IONIZING[1] +
    parts.double * (IONIZING[1] + IONIZING[2]);
  return {
    pressure: count * thermal,
    entropy: (BOLTZMANN * entropy) / density,
    energy: stored / density,
  };
}

interface Table {
  heats: number;
  pressures: number;
  density: Float64Array;
  adiabatic: Float64Array;
  energy: Float64Array;
}

let table: Table | undefined;

function tableOf(): Table {
  const [heatFrom, heatTo, heatStep] = GRID.heat;
  const [pressureFrom, pressureTo, pressureStep] = GRID.pressure;
  const heats = Math.round((heatTo - heatFrom) / heatStep) + 1;
  const pressures = Math.round((pressureTo - pressureFrom) / pressureStep) + 1;
  const size = heats * pressures;
  const density = new Float64Array(size);
  const entropy = new Float64Array(size);
  const energy = new Float64Array(size);
  for (let row = 0; row < heats; row++) {
    const heat = Real.pow(10, heatFrom + row * heatStep);
    const warmed = warmedOf(heat);
    let guess = pressureFrom * Math.LN10 + Real.log((2.3 * HYDROGEN) / (BOLTZMANN * heat));
    for (let column = 0; column < pressures; column++) {
      const wanted = (pressureFrom + column * pressureStep) * Math.LN10;
      let found = guess;
      let mixture = mixtureOf(Real.exp(found), warmed);
      for (let round = 0; round < 40; round++) {
        const miss = Real.log(mixture.pressure) - wanted;
        if (Math.abs(miss) < 1e-12) {
          break;
        }
        const nudged = mixtureOf(Real.exp(found + 1e-6), warmed);
        const slope = (Real.log(nudged.pressure) - Real.log(mixture.pressure)) / 1e-6;
        found -= miss / Math.max(slope, 0.1);
        mixture = mixtureOf(Real.exp(found), warmed);
      }
      const index = row * pressures + column;
      density[index] = found;
      entropy[index] = mixture.entropy;
      energy[index] = mixture.energy;
      guess = found + pressureStep * Math.LN10;
    }
  }
  const adiabatic = new Float64Array(size);
  for (let row = 0; row < heats; row++) {
    for (let column = 0; column < pressures; column++) {
      const [down, up] = [Math.max(0, row - 1), Math.min(heats - 1, row + 1)];
      const [left, right] = [Math.max(0, column - 1), Math.min(pressures - 1, column + 1)];
      const byHeat =
        (entropy[up * pressures + column] - entropy[down * pressures + column]) /
        ((up - down) * heatStep);
      const byPressure =
        (entropy[row * pressures + right] - entropy[row * pressures + left]) /
        ((right - left) * pressureStep);
      adiabatic[row * pressures + column] = -byPressure / byHeat;
    }
  }
  const dense = denseOf();
  for (let row = 0; row < heats; row++) {
    const heat = heatFrom + row * heatStep;
    for (let column = 0; column < pressures; column++) {
      const pressure = pressureFrom + column * pressureStep;
      const weight = Math.min(1, Math.max(0, (pressure - DENSE.from) / (DENSE.to - DENSE.from)));
      if (weight <= 0) {
        continue;
      }
      const found = dense(pressure, heat);
      if (found === undefined) {
        continue;
      }
      const index = row * pressures + column;
      density[index] += weight * (found.density - density[index]);
      energy[index] += weight * (found.energy - energy[index]);
      adiabatic[index] += weight * (found.adiabatic - adiabatic[index]);
    }
  }
  return { heats, pressures, density, adiabatic, energy };
}

function denseOf(): (pressure: number, heat: number) => GasState | undefined {
  const { pressure, fine, density, heat } = HYDROGEN_ADIABATS;
  const columns = density[0].length;
  const energies = density.map((row, line) => {
    const start = Real.pow(10, fine * heat[line][0]);
    const warmed = warmedOf(start);
    let low = Real.log(Real.pow(10, pressure.from) * ((2.3 * HYDROGEN) / (BOLTZMANN * start)));
    for (let round = 0; round < 60; round++) {
      const trial = mixtureOf(Real.exp(low), warmed);
      low += Real.log(Real.pow(10, pressure.from)) - Real.log(trial.pressure);
    }
    const out = [mixtureOf(Real.exp(low), warmed).energy];
    for (let at = 1; at < columns; at++) {
      const [before, after] = [
        Real.pow(10, pressure.from + (at - 1) * pressure.step),
        Real.pow(10, pressure.from + at * pressure.step),
      ];
      const [thin, thick] = [Real.pow(10, fine * row[at - 1]), Real.pow(10, fine * row[at])];
      out.push(out[at - 1] + 0.5 * (before / thin + after / thick) * Real.log(thick / thin));
    }
    return out;
  });
  return (logPressure, logHeat) => {
    const along = (logPressure - pressure.from) / pressure.step;
    if (along < 0 || along > columns - 1) {
      return undefined;
    }
    const at = Math.min(columns - 2, Math.floor(along));
    const share = along - at;
    const heatAt = (line: number) =>
      fine * (heat[line][at] + share * (heat[line][at + 1] - heat[line][at]));
    if (logHeat > heatAt(heat.length - 1)) {
      return undefined;
    }
    const coldest = heatAt(0);
    const warm = Math.max(logHeat, coldest);
    let line = 0;
    while (line < heat.length - 2 && heatAt(line + 1) < warm) {
      line += 1;
    }
    const across = (warm - heatAt(line)) / (heatAt(line + 1) - heatAt(line));
    const blend = (table: number[][], column: number) =>
      table[line][column] + across * (table[line + 1][column] - table[line][column]);
    const valueAt = (table: number[][]) =>
      blend(table, at) + share * (blend(table, at + 1) - blend(table, at));
    const steepness = ((blend(heat, at + 1) - blend(heat, at)) * fine) / pressure.step;
    const found = Math.LN10 * fine * valueAt(density);
    const energyAt = (logged: number) =>
      mixtureOf(Real.exp(found), warmedOf(Real.pow(10, logged))).energy;
    const cooled = warm > logHeat ? energyAt(logHeat) - energyAt(coldest) : 0;
    return { density: found, energy: valueAt(energies) + cooled, adiabatic: steepness };
  };
}

interface Looked {
  density: number;
  adiabatic: number;
  energy: number;
  opacity: number;
}

const opacities = new Map<string, Float64Array>();

export function opacityTableOf(grains: Grains): Float64Array {
  table ??= tableOf();
  const key = typeof grains === "object" ? `${grains.opacity}<${grains.below}` : `${grains}`;
  let found = opacities.get(key);
  if (found === undefined) {
    const { heats, pressures, density } = table;
    const [heatFrom, , heatStep] = GRID.heat;
    const [pressureFrom, , pressureStep] = GRID.pressure;
    found = new Float64Array(heats * pressures);
    for (let row = 0; row < heats; row++) {
      const heat = Real.pow(10, heatFrom + row * heatStep);
      for (let column = 0; column < pressures; column++) {
        const index = row * pressures + column;
        const pressure = Real.pow(10, pressureFrom + column * pressureStep);
        found[index] = Real.log(
          envelopeOpacityOf(pressure, Real.exp(density[index]), heat, grains),
        );
      }
    }
    opacities.set(key, found);
  }
  return found;
}

function lookUp(
  pressure: number,
  heat: number,
  opacity: Float64Array | undefined,
  out: Looked,
): void {
  table ??= tableOf();
  const { heats, pressures } = table;
  const [heatFrom, , heatStep] = GRID.heat;
  const [pressureFrom, , pressureStep] = GRID.pressure;
  const across = Math.min(
    pressures - 1.000001,
    Math.max(0, (Real.log10(pressure) - pressureFrom) / pressureStep),
  );
  const up = Math.min(heats - 1.000001, Math.max(0, (Real.log10(heat) - heatFrom) / heatStep));
  const column = Math.floor(across);
  const row = Math.floor(up);
  const right = across - column;
  const high = up - row;
  const at = row * pressures + column;
  const [a, b, c, d] = [
    (1 - high) * (1 - right),
    (1 - high) * right,
    high * (1 - right),
    high * right,
  ];
  const above = at + pressures;
  const blend = (values: Float64Array) =>
    a * values[at] + b * values[at + 1] + c * values[above] + d * values[above + 1];
  out.density = Real.exp(blend(table.density));
  out.adiabatic = blend(table.adiabatic);
  out.energy = blend(table.energy);
  out.opacity = opacity === undefined ? 0 : Real.exp(blend(opacity));
}

export function gasStateOf(pressure: number, heat: number): GasState {
  const out = { density: 0, adiabatic: 0, energy: 0, opacity: 0 };
  lookUp(pressure, heat, undefined, out);
  return { density: out.density, adiabatic: out.adiabatic, energy: out.energy };
}

const lawOf = ([scale, byDensity, byHeat]: number[], density: number, heat: number) =>
  scale * Real.pow(density, byDensity) * Real.pow(heat, byHeat);

export function grainOpacityOf(
  density: number,
  heat: number,
  grains: Exclude<Grains, "gas"> = GRAINS,
): number {
  const dense = density * 1e-3;
  const law = (part: number[]) => lawOf(part, dense, heat);
  const { ice, thawing, metal, melting, molecules, ions, free, electrons } = BELL_LIN;
  const thawed = Real.pow(thawing[0] / metal[0], 1 / (metal[2] - thawing[2]));
  const dust =
    typeof grains === "number"
      ? grains *
        (heat < thawed ? Math.min(law(ice), law(thawing)) : Math.min(law(metal), law(melting)))
      : heat < grains.below
        ? 10 * grains.opacity
        : 0;
  const gas =
    law(free) < law(electrons)
      ? law(electrons)
      : Math.min(Math.max(law(molecules), law(ions)), law(free));
  return 0.1 * Math.max(dust, gas);
}

const [
  FREEDMAN_RISE,
  FREEDMAN_FROM,
  FREEDMAN_DIP,
  FREEDMAN_SHIFT,
  FREEDMAN_CENTRE,
  ,
  FREEDMAN_LOW,
] = FREEDMAN.low;
const FREEDMAN_SWITCH = FREEDMAN.switch;
let opacityHeat = Number.NaN;
let opacityRise = 0;
let opacityBend = 0;
let opacityHigh = 0;
let opacitySlope = 0;

function opacityHeatOf(heat: number): void {
  const [c8, c9, c10, c11, c12] = heat < FREEDMAN_SWITCH ? FREEDMAN.cold : FREEDMAN.hot;
  const byHeat = Real.log10(heat);
  opacityRise = FREEDMAN_RISE * Real.atan(byHeat - FREEDMAN_FROM);
  opacityBend = Real.exp(Real.pow(byHeat - FREEDMAN_CENTRE, 2));
  opacityHigh = c8 + c9 * byHeat + c10 * byHeat * byHeat;
  opacitySlope = c11 + c12 * byHeat;
  opacityHeat = heat;
}

export function gasOpacityOf(pressure: number, heat: number): number {
  if (heat !== opacityHeat) {
    opacityHeatOf(heat);
  }
  const byPressure = Real.log10(pressure * 10);
  const low =
    opacityRise - (FREEDMAN_DIP / (byPressure + FREEDMAN_SHIFT)) * opacityBend + FREEDMAN_LOW;
  const high = opacityHigh + byPressure * opacitySlope;
  return 0.1 * (Real.pow(10, low) + Real.pow(10, high));
}

export function envelopeOpacityOf(
  pressure: number,
  density: number,
  heat: number,
  grains: Grains = GRAINS,
): number {
  const gas = gasOpacityOf(pressure, heat);
  return grains === "gas" ? gas : Math.max(grainOpacityOf(density, heat, grains), gas);
}

export interface Boundary {
  star: number;
  orbit: number;
  core: number;
  coreRadius: number;
  pressure: number;
  heat: number;
  density: number;
  sound: number;
  grains: Grains;
  opacity: Float64Array;
  hill: boolean;
  reach?: number;
  isStirred?: boolean;
  skin?: number;
}

export interface Turn {
  radius: number;
  gas: number;
  energy: number;
  pressure: number;
  heat: number;
  lift: number;
  warmth: number;
}

export interface Built {
  envelope: number;
  energy: number;
  reached: boolean;
  short: number;
  radius: number;
  pressure: number;
  heat: number;
  warmth?: number;
  turn?: Turn;
}

function outerRadiusOf(total: number, boundary: Boundary): number {
  if (boundary.reach !== undefined) {
    return boundary.reach;
  }
  const bondi = (GRAVITY * total) / boundary.sound;
  const hill = boundary.orbit * Real.cbrt(total / (3 * boundary.star));
  return 1 / (1 / (BOUNDARY.bondi * bondi) + (boundary.hill ? 1 / (BOUNDARY.hill * hill) : 0));
}

const SIZE = 5;
const looked: Looked = { density: 0, adiabatic: 0, energy: 0, opacity: 0 };
const [k1, k2, k3, k4, trial, probe] = [0, 1, 2, 3, 4, 5].map(() => new Float64Array(SIZE));

export function footOf(total: number, given: Boundary): Boundary {
  const bondi = (GRAVITY * total) / given.sound;
  const hill = given.orbit * Real.cbrt(total / (3 * given.star));
  const top = Math.min(bondi, hill);
  const reach = Math.min(FOOT.bondi * bondi, FOOT.hill * hill, top);
  const at: Looked = { density: 0, adiabatic: 0, energy: 0, opacity: 0 };
  const lift = (GRAVITY * total * (1 / reach - 1 / top)) / FOOT.steps;
  let [level, warmth] = [Real.log(given.pressure), Real.log(given.heat)];
  for (let step = 0; step < FOOT.steps; step++) {
    lookUp(Real.exp(level), Real.exp(warmth), given.opacity, at);
    const half = (0.5 * lift * at.density) / Real.exp(level);
    const middle = Real.exp(level + half);
    lookUp(middle, Real.exp(warmth + half * at.adiabatic), given.opacity, at);
    const risen = (lift * at.density) / middle;
    level += risen;
    warmth += risen * at.adiabatic;
  }
  const [pressure, heat] = [Real.exp(level), Real.exp(warmth)];
  lookUp(pressure, heat, given.opacity, at);
  const skin = given.skin ?? BOUNDARY.depth;
  return { ...given, pressure, heat, density: at.density, reach, skin };
}

const footedOf = (total: number, given: Boundary): Boundary =>
  given.isStirred && given.reach === undefined ? footOf(total, given) : given;

export function builtOf(total: number, luminosity: number, given: Boundary): Built {
  const boundary = footedOf(total, given);
  const { core, coreRadius, opacity } = boundary;
  const radius = outerRadiusOf(total, boundary);
  const wanted = total - core;
  const depth =
    boundary.skin ??
    Math.max(
      envelopeOpacityOf(boundary.pressure, boundary.density, boundary.heat, boundary.grains) *
        boundary.density *
        radius,
      BOUNDARY.depth,
    );
  const surfaceHeat = Real.pow(
    Real.pow(boundary.heat, 4) +
      (3 * depth * luminosity) / (8 * Math.PI * RADIATION * radius * radius),
    0.25,
  );
  const radiating = (3 * luminosity) / (64 * Math.PI * RADIATION * GRAVITY);
  const slopes = (level: number, state: Float64Array, out: Float64Array): boolean => {
    const place = state[0];
    const inside = total - state[1];
    if (!(inside > 0) || !(place > 0)) {
      return false;
    }
    const pressure = Real.exp(level);
    const heat = Real.exp(state[2]);
    lookUp(pressure, heat, opacity, looked);
    const inward = -(pressure * place * place) / (GRAVITY * inside * looked.density);
    const gained = -4 * Math.PI * place * place * looked.density * inward;
    const radiative = (radiating * looked.opacity * pressure) / (inside * Real.pow(heat, 4));
    out[0] = inward;
    out[1] = gained;
    out[2] = Math.min(radiative, looked.adiabatic);
    out[3] = ((-GRAVITY * inside) / place + looked.energy) * gained;
    out[4] = heat * gained;
    return true;
  };
  const advance = (from: Float64Array, at: number, span: number, to: Float64Array): boolean => {
    if (!slopes(at, from, k1)) {
      return false;
    }
    for (let index = 0; index < SIZE; index++) {
      trial[index] = from[index] + 0.5 * span * k1[index];
    }
    if (!slopes(at + 0.5 * span, trial, k2)) {
      return false;
    }
    for (let index = 0; index < SIZE; index++) {
      trial[index] = from[index] + 0.5 * span * k2[index];
    }
    if (!slopes(at + 0.5 * span, trial, k3)) {
      return false;
    }
    for (let index = 0; index < SIZE; index++) {
      trial[index] = from[index] + span * k3[index];
    }
    if (!slopes(at + span, trial, k4)) {
      return false;
    }
    for (let index = 0; index < SIZE; index++) {
      to[index] =
        from[index] + (span / 6) * (k1[index] + 2 * k2[index] + 2 * k3[index] + k4[index]);
    }
    return true;
  };
  const failed = (place: number): Built => ({
    envelope: Number.POSITIVE_INFINITY,
    energy: 0,
    reached: false,
    short: Real.log(Math.max(place, coreRadius) / coreRadius),
    radius,
    pressure: 0,
    heat: 0,
  });
  const state = Float64Array.of(radius, 0, Real.log(surfaceHeat), 0, 0);
  const next = new Float64Array(SIZE);
  let level = Real.log(boundary.pressure);
  let reached = level;
  let turn: Turn | undefined;
  const stirs = (at: number, from: Float64Array) =>
    slopes(at, from, probe) && probe[2] >= looked.adiabatic;
  const turnAt = (at: number, from: Float64Array): Turn => {
    const pressure = Real.exp(at);
    lookUp(pressure, Real.exp(from[2]), opacity, looked);
    return {
      radius: from[0],
      gas: from[1],
      energy: from[3],
      pressure,
      heat: Real.exp(from[2]),
      warmth: from[4],
      lift: looked.energy + pressure / looked.density - (GRAVITY * (total - from[1])) / from[0],
    };
  };
  for (let round = 0; round < 100000; round++) {
    if (!slopes(level, state, probe)) {
      return failed(state[0]);
    }
    const place = state[0];
    const span = Math.min(
      STEP.pressure,
      (STEP.radius * place) / Math.abs(probe[0]),
      (STEP.mass * Math.max(state[1], 0.01 * wanted)) / Math.max(probe[1], Number.MIN_VALUE),
      STEP.heat / Math.max(probe[2], Number.MIN_VALUE),
    );
    if (!advance(state, level, span, next)) {
      return failed(place);
    }
    if (boundary.reach !== undefined && turn === undefined && stirs(level + span, next)) {
      let [low, high] = stirs(level, state) ? [0, 0] : [0, span];
      for (let pass = 0; pass < 40; pass++) {
        const middle = 0.5 * (low + high);
        if (!advance(state, level, middle, next)) {
          return failed(place);
        }
        [low, high] = stirs(level + middle, next) ? [low, middle] : [middle, high];
      }
      advance(state, level, high, next);
      turn = turnAt(level + high, next);
      advance(state, level, span, next);
    } else if (turn !== undefined && !stirs(level + span, next)) {
      turn = undefined;
    }
    if (next[0] > coreRadius) {
      state.set(next);
      level += span;
      continue;
    }
    let [low, high] = [0, span];
    let [lowPlace, highPlace] = [place, next[0]];
    for (let pass = 0; pass < 8; pass++) {
      const share = (lowPlace - coreRadius) / (lowPlace - highPlace);
      const guess = low + Math.min(0.999, Math.max(0.001, share)) * (high - low);
      if (!advance(state, level, guess, next)) {
        return failed(place);
      }
      reached = level + guess;
      if (Math.abs(next[0] / coreRadius - 1) < 1e-10) {
        break;
      }
      if (next[0] > coreRadius) {
        [low, lowPlace] = [guess, next[0]];
      } else {
        [high, highPlace] = [guess, next[0]];
      }
    }
    return {
      envelope: next[1],
      energy: next[3],
      warmth: next[4],
      reached: true,
      short: 0,
      radius,
      pressure: Real.exp(reached),
      heat: Real.exp(next[2]),
      turn: turn !== undefined && turn.radius > coreRadius ? turn : turnAt(reached, next),
    };
  }
  return failed(state[0]);
}

export function rootOf(
  missOf: (at: number) => number,
  start: number,
  stride: number,
  tolerance: number,
  kept: "last" | "across" = "last",
): { at: number; calls: number } | undefined {
  let calls = 1;
  let [low, high] = [start, start];
  let lowMiss = missOf(start);
  let highMiss = 0;
  if (Number.isNaN(lowMiss)) {
    return undefined;
  }
  if (lowMiss === 0) {
    return { at: start, calls };
  }
  const rising = lowMiss < 0;
  let reach = stride;
  for (;;) {
    const at = rising ? start + reach : start - reach;
    const miss = missOf(at);
    calls += 1;
    if (Number.isNaN(miss)) {
      return undefined;
    }
    if (miss < 0 === lowMiss < 0) {
      [low, lowMiss] = [at, miss];
    } else {
      [high, highMiss] = [at, miss];
      break;
    }
    reach *= 2;
    if (reach > 200) {
      return undefined;
    }
  }
  let side = 0;
  for (let round = 0; round < SOLVE.rounds; round++) {
    const at = (low * highMiss - high * lowMiss) / (highMiss - lowMiss);
    const miss = missOf(at);
    calls += 1;
    if (Math.abs(high - low) < tolerance || miss === 0) {
      return { at: kept === "across" && miss < 0 === lowMiss < 0 && miss !== 0 ? high : at, calls };
    }
    if (miss < 0 === lowMiss < 0) {
      [low, lowMiss] = [at, miss];
      if (side === -1) {
        highMiss /= 2;
      }
      side = -1;
    } else {
      [high, highMiss] = [at, miss];
      if (side === 1) {
        lowMiss /= 2;
      }
      side = 1;
    }
  }
  return { at: kept === "across" ? high : 0.5 * (low + high), calls };
}

export interface Held {
  luminosity: number;
  built: Built;
  calls: number;
}

export function heldOf(
  total: number,
  guess: number,
  given: Boundary,
  close = SOLVE.inner,
): Held | undefined {
  const boundary = footedOf(total, given);
  const wanted = total - boundary.core;
  const missOf = (logLuminosity: number) => {
    const built = builtOf(total, Real.exp(logLuminosity), boundary);
    return built.reached
      ? (wanted - built.envelope) / wanted
      : -boundary.core / wanted - 1 - built.short;
  };
  const found = rootOf(missOf, Real.log(guess), 0.25, close);
  if (found === undefined) {
    return undefined;
  }
  const luminosity = Real.exp(found.at);
  return { luminosity, built: builtOf(total, luminosity, boundary), calls: found.calls + 1 };
}

const coreEnergyOf = (boundary: Boundary) =>
  (-CORE_ENERGY * GRAVITY * boundary.core * boundary.core) / boundary.coreRadius;

interface Stepped {
  envelope: number;
  held: Held;
  calls: number;
}

function stepOf(
  next: Boundary,
  before: { energy: number; luminosity: number },
  span: number,
  envelope: number,
  luminosity: number,
): Stepped | undefined {
  const residual = (logEnvelope: number, logLuminosity: number): [number, number, Built] => {
    const grown = Real.exp(logEnvelope);
    const glow = Real.exp(logLuminosity);
    const built = builtOf(next.core + grown, glow, next);
    const balance =
      -(
        (coreEnergyOf(next) + built.energy - before.energy) / span +
        0.5 * (before.luminosity + glow)
      ) / Math.max(before.luminosity, glow);
    return [built.reached ? (grown - built.envelope) / grown : Number.NaN, balance, built];
  };
  let [a, b] = [Real.log(envelope), Real.log(luminosity)];
  let calls = 0;
  for (let round = 0; round < SOLVE.newton; round++) {
    const [first, second, built] = residual(a, b);
    calls += 1;
    if (Number.isNaN(first)) {
      break;
    }
    if (Math.abs(first) < SOLVE.inner && Math.abs(second) < SOLVE.outer) {
      return {
        envelope: Real.exp(a),
        held: { luminosity: Real.exp(b), built, calls },
        calls,
      };
    }
    const [byEnvelope, byEnvelopeToo] = residual(a + SOLVE.nudge, b);
    const [byLuminosity, byLuminosityToo] = residual(a, b + SOLVE.nudge);
    calls += 2;
    if (Number.isNaN(byEnvelope) || Number.isNaN(byLuminosity)) {
      break;
    }
    const [j11, j12] = [(byEnvelope - first) / SOLVE.nudge, (byLuminosity - first) / SOLVE.nudge];
    const [j21, j22] = [
      (byEnvelopeToo - second) / SOLVE.nudge,
      (byLuminosityToo - second) / SOLVE.nudge,
    ];
    const determinant = j11 * j22 - j12 * j21;
    if (!(Math.abs(determinant) > 0)) {
      break;
    }
    let da = -(j22 * first - j12 * second) / determinant;
    let db = -(-j21 * first + j11 * second) / determinant;
    const most = Math.max(Math.abs(da), Math.abs(db));
    if (most > SOLVE.leap) {
      da *= SOLVE.leap / most;
      db *= SOLVE.leap / most;
    }
    a += da;
    b += db;
  }
  const found = rootOf(
    (logEnvelope: number) => {
      const held = heldOf(next.core + Real.exp(logEnvelope), luminosity, next);
      calls += held?.calls ?? 0;
      if (held === undefined) {
        return Number.NaN;
      }
      return (
        -(
          (coreEnergyOf(next) + held.built.energy - before.energy) / span +
          0.5 * (before.luminosity + held.luminosity)
        ) / Math.max(before.luminosity, held.luminosity)
      );
    },
    Real.log(envelope),
    0.05,
    SOLVE.outer,
  );
  if (found === undefined) {
    return undefined;
  }
  const grown = Real.exp(found.at);
  const held = heldOf(next.core + grown, luminosity, next);
  if (held === undefined) {
    return undefined;
  }
  calls += held.calls;
  return { envelope: grown, held, calls };
}

export function envelopeOf(setup: StaticSetup): number | undefined {
  const grains = setup.grains ?? GRAINS;
  const sound = (BOLTZMANN * setup.heat) / (GAS_WEIGHT * DALTON);
  const boundary: Boundary = {
    star: setup.star,
    orbit: setup.orbit,
    core: setup.core,
    coreRadius: setup.coreRadius,
    pressure: setup.density * sound,
    heat: setup.heat,
    density: setup.density,
    sound,
    grains,
    opacity: opacityTableOf(grains),
    hill: setup.hill ?? true,
  };
  const missOf = (logEnvelope: number) => {
    const guess = Real.exp(logEnvelope);
    const built = builtOf(setup.core + guess, setup.luminosity, boundary);
    return built.reached ? Real.log(built.envelope / guess) : 1;
  };
  let low = Real.log(SCAN.least * setup.core);
  let lowMiss = missOf(low);
  for (
    let high = low + SCAN.stride;
    high <= Real.log(SCAN.most * setup.core);
    high += SCAN.stride
  ) {
    const highMiss = missOf(high);
    if (lowMiss > 0 && highMiss <= 0) {
      for (let round = 0; round < SCAN.halvings; round++) {
        const middle = 0.5 * (low + high);
        if (missOf(middle) > 0) {
          low = middle;
        } else {
          high = middle;
        }
      }
      return Real.exp(0.5 * (low + high));
    }
    [low, lowMiss] = [high, highMiss];
  }
  return undefined;
}

export function envelopeTrackOf(setup: EnvelopeSetup): EnvelopeTrack {
  const { star, orbit, icy } = setup;
  const grains = setup.grains ?? GRAINS;
  const opacity = opacityTableOf(grains);
  const turn = Math.sqrt((GRAVITY * star) / Real.pow(orbit, 3));
  const boundaryAt = (time: number): Boundary => {
    const { mass } = setup.core(time);
    const { heat, surface, height } = setup.nebula(time);
    const sound = Real.pow(height * turn, 2);
    const density = surface / (Math.sqrt(2 * Math.PI) * height);
    return {
      star,
      orbit,
      core: mass,
      coreRadius: coreRadiusOf(mass, icy),
      pressure: density * sound,
      heat,
      density,
      sound,
      grains,
      opacity,
      hill: true,
      isStirred: setup.isStirred ?? false,
    };
  };
  const mostOf = (time: number, total: number) => {
    const { surface, height } = setup.nebula(time);
    const reach = outerRadiusOf(total, boundaryAt(time));
    const speed = Math.max(turn * reach, height * turn);
    return Math.min(
      (surface / height) * Math.PI * reach * reach * speed,
      2 * reach * surface * speed,
    );
  };
  let structures = 0;
  let time = setup.start;
  let boundary = boundaryAt(time);
  const first = setup.core(time);
  const glow = (GRAVITY * first.mass * Math.max(first.rate, 0)) / boundary.coreRadius;
  const guess =
    setup.envelope === undefined
      ? glow
      : (GRAVITY * first.mass * setup.envelope) / (boundary.coreRadius * time);
  const started =
    setup.envelope === undefined
      ? rootOf(
          (logEnvelope: number) => {
            const held = heldOf(boundary.core + Real.exp(logEnvelope), glow, boundary);
            structures += held?.calls ?? 0;
            return held === undefined ? Number.NaN : Real.log(glow) - Real.log(held.luminosity);
          },
          Real.log(1e-4 * boundary.core),
          1,
          1e-8,
        )
      : { at: Real.log(setup.envelope), calls: 0 };
  const empty = { nodes: [], crossover: undefined, detached: undefined, steps: 0, structures };
  if (started === undefined || !(guess > 0)) {
    return empty;
  }
  let envelope = Real.exp(started.at);
  const held = heldOf(boundary.core + envelope, guess, boundary);
  if (held === undefined) {
    return empty;
  }
  let energy = coreEnergyOf(boundary) + held.built.energy;
  let luminosity = held.luminosity;
  const nodes: EnvelopeNode[] = [
    {
      time,
      core: boundary.core,
      envelope,
      luminosity,
      radius: held.built.radius,
      most: mostOf(time, boundary.core + envelope),
      pressure: held.built.pressure,
      heat: held.built.heat,
    },
  ];
  let crossover: EnvelopeTrack["crossover"];
  let detached: number | undefined;
  let [rate, brightening] = [0, 0];
  let span = TRACK.first * time;
  let steps = 0;
  while (time < setup.end && steps < TRACK.most) {
    const now = setup.core(time);
    span = Math.min(
      span,
      setup.end - time,
      TRACK.time * time,
      (TRACK.core * now.mass) / Math.max(now.rate, Number.MIN_VALUE),
      (TRACK.envelope * envelope) / Math.max(Math.abs(rate), Number.MIN_VALUE),
      TRACK.envelope / Math.max(Math.abs(brightening), Number.MIN_VALUE),
    );
    if (span < TRACK.least * time) {
      break;
    }
    const next = boundaryAt(time + span);
    const stepped = stepOf(
      next,
      { energy, luminosity },
      span,
      Math.max(envelope + rate * span, 0.5 * envelope),
      luminosity * Real.exp(Math.max(-1, Math.min(1, brightening * span))),
    );
    if (stepped !== undefined) {
      structures += stepped.calls;
    }
    if (
      stepped === undefined ||
      Math.abs(Real.log(stepped.envelope / envelope)) > TRACK.reject * TRACK.envelope
    ) {
      span *= TRACK.shrink;
      continue;
    }
    const grown = stepped.envelope;
    rate = (grown - envelope) / span;
    brightening = Real.log(stepped.held.luminosity / luminosity) / span;
    const most = mostOf(time + span, next.core + grown);
    if (crossover === undefined && grown >= next.core) {
      const share = (boundary.core - envelope) / (grown - next.core - (envelope - boundary.core));
      crossover = {
        time: time + share * span,
        core: boundary.core + share * (next.core - boundary.core),
      };
    }
    time += span;
    envelope = grown;
    boundary = next;
    energy = coreEnergyOf(next) + stepped.held.built.energy;
    luminosity = stepped.held.luminosity;
    steps += 1;
    const { radius, pressure, heat } = stepped.held.built;
    nodes.push({ time, core: next.core, envelope, luminosity, radius, most, pressure, heat });
    if (rate > most) {
      detached = time;
      break;
    }
    span *= TRACK.grow;
  }
  return { nodes, crossover, detached, steps, structures };
}
