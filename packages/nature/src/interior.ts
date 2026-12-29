import { HYDROGEN_ADIABATS, WATER_ADIABATS } from "./adiabats.ts";
import { breakOf, bulgedOf, flattenedOf, limitOf, paceOf, softOf } from "./figure.ts";
import {
  aloftOf,
  GRAVITY,
  gasAlbedo,
  heldOf,
  JUPITER_MASS,
  RADIATION,
  ROUND_ICE,
  ROUND_ROCK,
  STAR_LEAST,
  STAR_SPIN,
  seaCover,
  smooth,
  starborn,
  starHeat,
} from "./physics.ts";
import { type Adiabats, GAS_UNIT, quietOf, RATE, rowAt, warmAt } from "./quiet.ts";
import * as Real from "./real.ts";
import { withinOf } from "./stars.ts";
import type { Parting, Physics } from "./types.ts";

export type Matter = "iron" | "rock" | "ice" | "blend" | "metal" | "gas";

export interface Layer {
  matter: Matter;
  radius: number;
  mass: number;
  pressure: number;
}

export type Form =
  | "alloy"
  | "upper"
  | "transition"
  | "lower"
  | "Ih"
  | "II"
  | "III"
  | "V"
  | "VI"
  | "VII"
  | "X"
  | "blend"
  | "still"
  | "stirred"
  | "metal"
  | "water";

export interface Stratum {
  matter: Matter;
  form: Form;
  radius: number;
  pressure: number;
  heat: number | null;
}

export interface Interior {
  radius: number;
  centre: number;
  turning: number;
  skin: number;
  held: boolean;
  layers: Layer[];
  strata: Stratum[];
}

type Law = "birch" | "murnaghan" | "vinet";

interface Squeeze {
  law: Law;
  from: number;
  rest: number;
  stiff: number;
  slope: number;
}

interface Lazy {
  table: Float64Array;
  fill: ((index: number) => number) | null;
  low: Float64Array | null;
  high: Float64Array | null;
  share: number;
}

interface Phase extends Lazy {
  matter: Matter;
  form: Form;
  from: number;
  unit: number;
}

interface Part {
  bound: number;
  phases: Phase[];
}

type Solids = Pick<Physics, "iron" | "rock" | "ice" | "parting">;
type Curve = (pressure: number) => number;

const GIGAPASCAL = 1e9;
const IRON: Squeeze[] = [{ law: "birch", from: 0, rest: 7050, stiff: 201 * GIGAPASCAL, slope: 4 }];
const ROCK_FORMS: Form[] = ["upper", "upper", "transition", "lower"];
const ICE_FORMS: Form[] = ["Ih", "II", "VI", "VII", "X"];
const ROCK_SHALLOW = [
  [
    [0, 3381],
    [2.45, 3375],
    [7.11, 3360],
  ],
  [
    [7.11, 3436],
    [13.35, 3543],
  ],
  [
    [13.35, 3724],
    [21.04, 3976],
    [23.83, 3992],
  ],
];
const ROCK_DEEP: Squeeze = {
  law: "birch",
  from: 23.83 * GIGAPASCAL,
  rest: 3980,
  stiff: 206 * GIGAPASCAL,
  slope: 4,
};
export const ROCK_DEEP_FROM = ROCK_DEEP.from;
const ICE: Squeeze[] = [
  { law: "murnaghan", from: 0, rest: 934.31, stiff: 10.995 * GIGAPASCAL, slope: 7 },
  {
    law: "murnaghan",
    from: 0.213 * GIGAPASCAL,
    rest: 1199.65,
    stiff: 13.951 * GIGAPASCAL,
    slope: 5.5,
  },
  {
    law: "murnaghan",
    from: 0.6708 * GIGAPASCAL,
    rest: 1326.8,
    stiff: 17.82 * GIGAPASCAL,
    slope: 5.4,
  },
  { law: "birch", from: 2.216 * GIGAPASCAL, rest: 1460, stiff: 23.7 * GIGAPASCAL, slope: 4.15 },
  {
    law: "vinet",
    from: 44.3 * GIGAPASCAL,
    rest: 1460,
    stiff: 14.3771 * GIGAPASCAL,
    slope: 6.57972,
  },
];
const SOLID_UNIT = 1e7;
const SOLID_MOST = 1e15;
const GAS_MOST = 1e18;
const SKY = 1e5;
const DEEP_AIR = 1e8;
const METAL_FROM = 140 * GIGAPASCAL;
const OWN_LEAST = 1;
const JOINED = 0.01;
const SONIC = 2;
const LADEN = 2;
const STIR = [0.19, 0.14, 1.095, 1e6];
const STIR_MASS = [0.1, 0.5];
const NEWTON = 12;
const STEPS = 48;
const STRIDE = 0.25;
const START = 1e-3;
const SHOTS = 40;
const EXACT = 1e-6;
const LEAN_SOLID = 1.5;
const LEAN_FLUID = 0.6;
const CUTS = 6;
const FILLS = 40;
const FILLED = 1e-5;
const ROUGH = 1e-2;
const WEIGHED = 1.3;
const SETTLES = 45;
const SETTLED = 1e-4;
const HELD = 1e-3;
const LEAST = 1e-3;
const SHRINKS = 0.15;
const NARROW = 1e-9;
const KEPT = 4096;
const WIDTHS_KEPT = 16384;
const ROUNDED = 1e-3;
const THAWED = 273.16;
const POROUS_MOST = 0.4;
const POROUS_SPAN = [18.5, 20.5];
export const POROUS_UNDER = Real.pow(10, POROUS_SPAN[1]);
const TURNING_FLUID = 0.25;
const TURNING_EVEN = 0.4;
const LOVE_FLUID = 0.4;
const STAR_FLAT = 0.2;
const GAS_GUESS = 7e7;
const ROCK_WARMING = [
  { from: 0, step: 1, scale: 14.02, power: 0.1514 },
  { from: 13.35, step: 1.034, scale: 23.62, power: 0.1951 },
  { from: 17.9, step: 1.023, scale: 17.92, power: 0.1818 },
  { from: 23.83, step: 0.9827, scale: 27.33, power: 0.2441 },
  { from: 120.1, step: 1.014, scale: 44.67, power: 0.3108 },
];
const SOLIDUS = [1085.7 + 273.15, 132.9e-9, -5.1e-18];
const SOLIDUS_MOST = 10e9;
const SOLIDUS_MIDDLE = [1661.2, 1.336e9, 7.437];
const SOLIDUS_DEEP = [2081.8, 101.69e9, 1.226];
const SOLIDUS_DEEP_FROM = 20e9;
export const SOLIDUS_REACH = 140e9;
const LIQUIDUS = [1780 + 273.15, 45e-9, -2e-18];
const LIQUIDUS_MIDDLE = [1982.1, 6.594e9, 5.374];
const LIQUIDUS_DEEP = [2006.8, 34.65e9, 1.844];
const WET_FALL = [43, 0.75];
const WET_HELD = [12, 0.6, 1];
const EMPTY: Interior = {
  radius: 0,
  centre: 0,
  turning: TURNING_EVEN,
  skin: 0,
  held: true,
  layers: [],
  strata: [],
};

function pressed({ law, stiff, slope }: Squeeze, ratio: number): number {
  if (law === "vinet") {
    const short = 1 - Real.pow(ratio, -1 / 3);
    return 3 * stiff * Real.pow(ratio, 2 / 3) * short * Real.exp(1.5 * (slope - 1) * short);
  }
  const wide = Real.pow(ratio, 2 / 3);
  const bent = 1 + 0.75 * (slope - 4) * (wide - 1);
  return 1.5 * stiff * (Real.pow(wide, 3.5) - Real.pow(wide, 2.5)) * bent;
}

function squeezed(squeeze: Squeeze): Curve {
  const { law, rest, stiff, slope } = squeeze;
  if (law === "murnaghan") {
    return (pressure) => rest * Real.pow(1 + (slope * pressure) / stiff, 1 / slope);
  }
  let ratio = 1;
  return (pressure) => {
    for (let turn = 0; turn < NEWTON; turn++) {
      const nudge = 1e-6 * ratio;
      const rise =
        (pressed(squeeze, ratio + nudge) - pressed(squeeze, ratio - nudge)) / (2 * nudge);
      ratio = Math.max(1, ratio - (pressed(squeeze, ratio) - pressure) / rise);
    }
    return rest * ratio;
  };
}

function traced(nodes: number[][]): Curve {
  return (pressure) => {
    const depth = pressure / GIGAPASCAL;
    const above = nodes.findLastIndex(([from]) => depth >= from);
    const first = Math.max(0, Math.min(nodes.length - 2, above));
    const [from, low] = nodes[first];
    const [to, high] = nodes[first + 1];
    return low + ((high - low) * (depth - from)) / (to - from);
  };
}

function countOf(unit: number, most: number): number {
  return Math.ceil(RATE * Real.log1p(most / unit)) + 2;
}

function tabled(unit: number, most: number, curve: Curve): Float64Array {
  return Float64Array.from({ length: countOf(unit, most) }, (_, index) =>
    curve(unit * Real.expm1(index / RATE)),
  );
}

function lazily(unit: number, most: number, curve: Curve): Lazy {
  return {
    table: new Float64Array(countOf(unit, most)).fill(Number.NaN),
    fill: (index) => curve(unit * Real.expm1(index / RATE)),
    low: null,
    high: null,
    share: 0,
  };
}

function entryOf(phase: Phase, index: number): number {
  const value = phase.table[index];
  if (!Number.isNaN(value)) {
    return value;
  }
  const { low, high, fill } = phase;
  let made: number;
  if (low !== null && high !== null) {
    made = Real.exp(low[index] + (high[index] - low[index]) * phase.share);
  } else if (fill !== null) {
    made = fill(index);
  } else {
    return value;
  }
  phase.table[index] = made;
  return made;
}

function read(phase: Phase, pressure: number): number {
  const place = RATE * Real.log1p(Math.max(0, pressure) / phase.unit);
  const index = Math.min(phase.table.length - 2, Math.floor(place));
  const low = entryOf(phase, index);
  return low + (entryOf(phase, index + 1) - low) * (place - index);
}

function phaseOf(matter: Matter, form: Form, from: number, unit: number, lazy: Lazy): Phase {
  const { table, fill, low, high, share } = lazy;
  return { matter, form, from, unit, table, fill, low, high, share };
}

function solid(matter: Matter, form: Form, from: number, curve: Curve): Phase {
  const table = tabled(SOLID_UNIT, SOLID_MOST, curve);
  return phaseOf(matter, form, from, SOLID_UNIT, {
    table,
    fill: null,
    low: null,
    high: null,
    share: 0,
  });
}

function blended(curve: Curve): Phase {
  const unit = SOLID_UNIT;
  return phaseOf("blend", "blend", 0, unit, lazily(unit, SOLID_MOST, curve));
}

type Hard = "iron" | "rock" | "ice";

const HARD: Hard[] = ["iron", "rock", "ice"];
const SLIVER = 2e-5;

let stored: Record<Hard, Phase[]> | null = null;

function matters(): Record<Hard, Phase[]> {
  stored ??= {
    iron: IRON.map((squeeze) => solid("iron", "alloy", squeeze.from, squeezed(squeeze))),
    rock: [
      ...ROCK_SHALLOW.map((nodes, index) =>
        solid("rock", ROCK_FORMS[index], nodes[0][0] * GIGAPASCAL, traced(nodes)),
      ),
      solid("rock", ROCK_FORMS[ROCK_SHALLOW.length], ROCK_DEEP.from, squeezed(ROCK_DEEP)),
    ],
    ice: ICE.map((squeeze, index) =>
      solid("ice", ICE_FORMS[index], squeeze.from, squeezed(squeeze)),
    ),
  };
  return stored;
}

export function waterAdiabat(from: number, kelvin: number, to: number): number {
  return warmAt(WATER_ADIABATS, rowAt(WATER_ADIABATS, from, kelvin), to);
}

export const WATER_DENSE_FROM = Real.pow(10, WATER_ADIABATS.pressure.from);

export function waterDense(pascals: number, kelvin: number): number {
  const { pressure, density, fine } = WATER_ADIABATS;
  const place = rowAt(WATER_ADIABATS, pascals, kelvin);
  const along = (Real.log10(pascals) - pressure.from) / pressure.step;
  const index = Math.max(0, Math.min(density[0].length - 2, Math.floor(along)));
  const at = (row: number) =>
    density[row][index] + (density[row][index + 1] - density[row][index]) * (along - index);
  const row = Math.min(density.length - 2, Math.floor(place));
  return Real.pow(10, fine * (at(row) + (at(row + 1) - at(row)) * (place - row)));
}

interface Held {
  here: Float64Array;
  over: Float64Array;
}

let helds: Held[] | null = null;

function heldRows(): Held[] {
  const { entropy, pressure, heat, fine } = WATER_ADIABATS;
  const heatAt = (row: number, at: number) => Real.pow(10, fine * heat[row][at]);
  const pressures = heat[0].map((_, at) => Real.pow(10, pressure.from + pressure.step * at));
  const here = heat.map(() => new Float64Array(pressures.length));
  return heat.map((_, row) => {
    const over = new Float64Array(pressures.length);
    for (let at = 0; at < pressures.length; at++) {
      here[row][at] =
        row === 0
          ? 0
          : here[row - 1][at] +
            0.5 * (heatAt(row - 1, at) + heatAt(row, at)) * (entropy[row] - entropy[row - 1]);
      over[at] =
        at === 0
          ? here[row][0] * pressures[0]
          : over[at - 1] +
            0.5 * (here[row][at - 1] + here[row][at]) * (pressures[at] - pressures[at - 1]);
    }
    return { here: here[row], over };
  });
}

export function waterHeld(pascals: number, kelvin: number): number {
  helds ??= heldRows();
  const { pressure } = WATER_ADIABATS;
  const row = rowAt(WATER_ADIABATS, Math.max(pascals, WATER_DENSE_FROM), kelvin);
  const under = Math.min(helds.length - 2, Math.floor(row));
  const across = (low: number, high: number) => low + (high - low) * (row - under);
  const [cold, warm] = [helds[under], helds[under + 1]];
  if (pascals <= WATER_DENSE_FROM) {
    return across(cold.here[0], warm.here[0]) * pascals;
  }
  const along = (Real.log10(pascals) - pressure.from) / pressure.step;
  const at = Math.min(cold.here.length - 2, Math.floor(along));
  const from = Real.pow(10, pressure.from + pressure.step * at);
  const to = Real.pow(10, pressure.from + pressure.step * (at + 1));
  const part = (pascals - from) / (to - from);
  const first = across(cold.here[at], warm.here[at]);
  const next = across(cold.here[at + 1], warm.here[at + 1]);
  return (
    across(cold.over[at], warm.over[at]) +
    0.5 * (2 * first + (next - first) * part) * (pascals - from)
  );
}

const gridded = new Map<Adiabats, Float64Array[]>();

function adiabat(traced: Adiabats, unit: number, most: number, place: number): Lazy {
  const { pressure, density, fine } = traced;
  const rows =
    gridded.get(traced) ??
    density.map((row) =>
      tabled(unit, most, (pascals) => {
        const along = (Real.log10(Math.max(pascals, 1)) - pressure.from) / pressure.step;
        const index = Math.max(0, Math.min(row.length - 2, Math.floor(along)));
        return Math.LN10 * fine * (row[index] + (row[index + 1] - row[index]) * (along - index));
      }),
    );
  gridded.set(traced, rows);
  const row = Math.min(rows.length - 2, Math.floor(place));
  const [low, high] = [rows[row], rows[row + 1]];
  return {
    table: new Float64Array(low.length).fill(Number.NaN),
    fill: null,
    low,
    high,
    share: place - row,
  };
}

interface Air {
  phases: Phase[];
  skin: number;
  heat: (pascals: number) => number;
}

function gaseous(own: number, lit: number, gravity: number): Air {
  const quiet = quietOf(Math.max(own, OWN_LEAST), lit, gravity);
  const { foot, footing, entries } = quiet;
  const place = rowAt(HYDROGEN_ADIABATS, foot, footing);
  const deep = adiabat(HYDROGEN_ADIABATS, GAS_UNIT, GAS_MOST, place);
  const phases: Phase[] = [
    phaseOf("gas", "stirred", foot > SKY ? foot : 0, GAS_UNIT, deep),
    phaseOf("metal", "metal", METAL_FROM, GAS_UNIT, deep),
  ];
  const heat = (pascals: number) =>
    pascals < foot ? quiet.heat(pascals) : warmAt(HYDROGEN_ADIABATS, place, pascals);
  if (foot <= SKY) {
    return { phases, skin: heat(SKY), heat };
  }
  const thin: Lazy = {
    table: new Float64Array(Math.min(entries, countOf(GAS_UNIT, 1.1 * foot))).fill(Number.NaN),
    fill: quiet.dense,
    low: null,
    high: null,
    share: 0,
  };
  return {
    phases: [phaseOf("gas", "still", 0, GAS_UNIT, thin), ...phases],
    skin: heat(SKY),
    heat,
  };
}

interface Steam {
  phases: Phase[];
  heat: (pascals: number) => number;
}

function steamed(joint: number, kelvin: number): Steam {
  const place = rowAt(WATER_ADIABATS, joint, kelvin);
  const water = adiabat(WATER_ADIABATS, SOLID_UNIT, SOLID_MOST, place);
  return {
    phases: [phaseOf("ice", "water", 0, SOLID_UNIT, water)],
    heat: (pascals) => warmAt(WATER_ADIABATS, place, pascals),
  };
}

export function denseAt(matter: Hard, pressure: number): number {
  const phases = matters()[matter];
  let index = phases.length - 1;
  while (index >= 0 && !(pressure >= phases[index].from)) {
    index -= 1;
  }
  return read(phases[Math.max(0, index)], pressure);
}

interface Warming {
  from: number;
  scale: number;
  power: number;
  base: number;
}

const warmingAt = ({ base, from, scale, power }: Warming, pressure: number) =>
  base * Real.pow((scale + pressure) / (scale + from), power);

const ROCK_WARMED = ROCK_WARMING.reduce<Warming[]>((phases, { from, step, scale, power }) => {
  const above = phases[phases.length - 1];
  const start = from * GIGAPASCAL;
  const base = above === undefined ? step : step * warmingAt(above, start);
  phases.push({ from: start, scale: scale * GIGAPASCAL, power, base });
  return phases;
}, []);

export function rockHeatAt(mantle: number, pressure: number): number {
  let index = ROCK_WARMED.length - 1;
  while (index > 0 && !(pressure >= ROCK_WARMED[index].from)) {
    index -= 1;
  }
  return mantle * warmingAt(ROCK_WARMED[index], Math.max(0, pressure));
}

function curveAt(curve: number[], pressure: number): number {
  return curve[0] + curve[1] * pressure + curve[2] * pressure * pressure;
}

const meltCurve = (shallow: number[], middle: number[], deep: number[], pressure: number) => {
  if (pressure <= SOLIDUS_MOST) {
    return curveAt(shallow, pressure);
  }
  const [base, scale, power] = pressure <= SOLIDUS_DEEP_FROM ? middle : deep;
  return base * Real.pow(pressure / scale + 1, 1 / power);
};

export function solidusAt(pressure: number): number {
  return meltCurve(SOLIDUS, SOLIDUS_MIDDLE, SOLIDUS_DEEP, pressure);
}

export function meltSpanAt(pressure: number): number {
  const known = Math.min(pressure, SOLIDUS_REACH);
  return meltCurve(LIQUIDUS, LIQUIDUS_MIDDLE, LIQUIDUS_DEEP, known) - solidusAt(known);
}

export function solidusRise(pressure: number): number {
  return solidusAt(pressure) - SOLIDUS[0];
}

export function solidusFall(steam: number): number {
  const [fall, bend] = WET_FALL;
  const [gain, power, rise] = WET_HELD;
  const deep = Math.min(Math.max(0, steam), SOLIDUS_MOST) / GIGAPASCAL;
  return fall * Real.pow(gain * Real.pow(deep, power) + rise * deep, bend);
}

interface Shot {
  mass: number;
  radius: number;
  turning: number;
  layers: Layer[];
  strata: Stratum[];
  loose: boolean;
}

const reached = new Float64Array(4);
const standing = new Float64Array(5);

function fourthOf(x: number): number {
  const square = x * x;
  return square * square;
}

function advance(now: Phase, centre: number, span: number): void {
  const depth = standing[0];
  const radius = standing[1];
  const mass = standing[2];
  const turning = standing[3];
  const dense = standing[4];
  const half = depth + span / 2;
  const far = depth + span;
  const middle = read(now, centre - half * half);
  const farDense = read(now, centre - far * far);
  const swell1 = (2 * depth * (radius * radius)) / (GRAVITY * mass * dense);
  const gain1 = (8 * Math.PI * depth * fourthOf(radius)) / (GRAVITY * mass);
  const radius2 = radius + (span / 2) * swell1;
  const mass2 = mass + (span / 2) * gain1;
  const swell2 = (2 * half * (radius2 * radius2)) / (GRAVITY * mass2 * middle);
  const gain2 = (8 * Math.PI * half * fourthOf(radius2)) / (GRAVITY * mass2);
  const radius3 = radius + (span / 2) * swell2;
  const mass3 = mass + (span / 2) * gain2;
  const swell3 = (2 * half * (radius3 * radius3)) / (GRAVITY * mass3 * middle);
  const gain3 = (8 * Math.PI * half * fourthOf(radius3)) / (GRAVITY * mass3);
  const radius4 = radius + span * swell3;
  const mass4 = mass + span * gain3;
  const swell4 = (2 * far * (radius4 * radius4)) / (GRAVITY * mass4 * farDense);
  const gain4 = (8 * Math.PI * far * fourthOf(radius4)) / (GRAVITY * mass4);
  reached[0] = radius + (span / 6) * (swell1 + 2 * swell2 + 2 * swell3 + swell4);
  reached[1] = mass + (span / 6) * (gain1 + 2 * gain2 + 2 * gain3 + gain4);
  reached[2] =
    turning +
    (span / 9) *
      (gain1 * (radius * radius) +
        2 * gain2 * (radius2 * radius2) +
        2 * gain3 * (radius3 * radius3) +
        gain4 * (radius4 * radius4));
  reached[3] = farDense;
}

function phaseAt(part: Part, pressure: number): number {
  const { phases } = part;
  let index = phases.length - 1;
  while (index >= 0 && !(pressure >= phases[index].from)) {
    index -= 1;
  }
  return Math.max(0, index);
}

function shot(centre: number, parts: Part[], top: number, full = Number.POSITIVE_INFINITY): Shot {
  const reach = Math.sqrt(centre - top);
  let part = parts[0];
  let seat = 0;
  let depth = reach * Math.sqrt(START);
  let phase = phaseAt(part, centre - depth * depth);
  let now = part.phases[phase];
  let dense = read(now, centre);
  let radius = (depth * Math.sqrt(3 / (2 * Math.PI * GRAVITY))) / dense;
  let mass = (4 / 3) * Math.PI * dense * Real.pow(radius, 3);
  let turning = 0.4 * mass * Real.pow(radius, 2);
  let floor = centre;
  let below = 0;
  const layers: Layer[] = [];
  const strata: Stratum[] = [];
  let bottom = centre;
  let slack = false;
  let loose = false;
  const pace = (reach - depth) / STEPS;
  while (depth < reach * (1 - 1e-12)) {
    const pressure = centre - depth * depth;
    const edge = now.from > top ? Math.sqrt(centre - now.from) : reach;
    const stride = (STRIDE * (pressure + now.unit)) / (2 * depth);
    let span = Math.min(pace, stride, edge - depth);
    const turned = span === edge - depth;
    standing[0] = depth;
    standing[1] = radius;
    standing[2] = mass;
    standing[3] = turning;
    standing[4] = dense;
    advance(now, centre, span);
    const reaching = depth + span;
    const high = centre - reaching * reaching;
    const held = (GRAVITY * reached[1] * reached[3]) / (high * reached[0]);
    slack = now.matter === "gas" && !(held >= SONIC);
    if (slack && !(reached[1] <= full)) {
      loose = true;
      break;
    }
    const crossed = reached[1] > part.bound;
    if (crossed && mass >= part.bound) {
      span = 0;
      advance(now, centre, span);
    } else if (crossed) {
      let short = 0;
      let long = span;
      let under = mass - part.bound;
      let over = reached[1] - part.bound;
      for (
        let cut = 0;
        cut < CUTS && Math.abs(reached[1] - part.bound) > 1e-12 * part.bound;
        cut++
      ) {
        span = short - (under * (long - short)) / (over - under);
        advance(now, centre, span);
        if (reached[1] > part.bound) {
          long = span;
          over = reached[1] - part.bound;
        } else {
          short = span;
          under = reached[1] - part.bound;
        }
      }
    }
    depth = crossed || !turned ? depth + span : edge;
    radius = reached[0];
    mass = reached[1];
    turning = reached[2];
    dense = reached[3];
    if (crossed) {
      layers.push({ matter: now.matter, radius, mass: mass - below, pressure: floor });
      floor = centre - depth * depth;
      below = mass;
      strata.push({ matter: now.matter, form: now.form, radius, pressure: bottom, heat: null });
      bottom = centre - depth * depth;
      seat += 1;
      part = parts[seat];
      phase = phaseAt(part, floor);
      now = part.phases[phase];
      dense = read(now, floor);
    } else if (turned && now.from > top) {
      const next = part.phases[phase - 1];
      if (next.matter !== now.matter) {
        layers.push({ matter: now.matter, radius, mass: mass - below, pressure: floor });
        floor = centre - depth * depth;
        below = mass;
      }
      if (next.matter !== now.matter || next.form !== now.form) {
        strata.push({ matter: now.matter, form: now.form, radius, pressure: bottom, heat: null });
        bottom = centre - depth * depth;
      }
      phase -= 1;
      now = next;
      dense = read(now, centre - depth * depth);
    }
  }
  layers.push({ matter: now.matter, radius, mass: mass - below, pressure: floor });
  strata.push({ matter: now.matter, form: now.form, radius, pressure: bottom, heat: null });
  return {
    mass,
    radius,
    turning: turning / (mass * Real.pow(radius, 2)),
    layers,
    strata,
    loose: loose || slack,
  };
}

function solved(
  mass: number,
  parts: Part[],
  first: number,
  top: number,
  lean: number,
): Shot & { centre: number } {
  const least = Real.log(Math.max(top, 1e-300)) + 1e-3;
  let near = Math.max(least, Real.log(first));
  let found = shot(Real.exp(near), parts, top);
  let miss = Real.log(found.mass / mass);
  let far = Math.max(least, near - miss / lean);
  for (let turn = 0; turn < SHOTS && Math.abs(miss) > EXACT && far !== near; turn++) {
    const next = shot(Real.exp(far), parts, top);
    const off = Real.log(next.mass / mass);
    const slope = (off - miss) / (far - near);
    [near, miss, found] = [far, off, next];
    const step = slope > 0 ? -miss / slope : -miss;
    far = Math.max(least, near + Math.max(-3, Math.min(3, step)));
  }
  return { ...found, centre: Real.exp(near) };
}

const footOf = ({ layers }: Shot) =>
  layers.find(({ matter }) => matter === "metal" || matter === "gas")?.pressure ?? 0;

function filled(
  hard: number,
  gas: number,
  parts: Part[],
  first: { centre: number; joint: number; share: number; near: number },
): Shot & { centre: number; share: number; held: boolean } {
  const full = hard + LADEN * gas;
  let { centre, share } = first;
  let [light, heavy] = [0, Number.POSITIVE_INFINITY];
  let [last, lastMiss, lastCentre, lastFoot] = [Number.NaN, Number.NaN, Number.NaN, 0];
  let most: Shot | undefined;
  let mostAt = centre;
  for (let turn = 0; turn < FILLS && heavy - light > NARROW * centre; turn++) {
    const found = shot(centre, parts, SKY, full);
    const foot = footOf(found);
    if (foot === 0) {
      light = centre;
      centre =
        heavy < Number.POSITIVE_INFINITY ? (light + heavy) / 2 : centre + share * first.joint;
      continue;
    }
    const miss = found.loose ? Number.POSITIVE_INFINITY : Real.log((found.mass - hard) / gas);
    if (Math.abs(miss) < first.near) {
      return { ...found, centre, share, held: true };
    }
    if (miss < 0) {
      [light, most, mostAt] = [centre, found, centre];
    } else {
      heavy = centre;
    }
    const at = Real.log(foot);
    const slope = (miss - lastMiss) / (at - last);
    const steep = slope > 0.1 && slope < 1e3 ? slope : 1;
    const step = Number.isFinite(miss) ? Math.max(-1.5, Math.min(1.5, miss / steep)) : 1;
    const weighed = (centre - lastCentre) / (foot - lastFoot);
    share = weighed > 0.5 && weighed < 20 ? weighed : share;
    [last, lastMiss, lastCentre, lastFoot] = [at, miss, centre, foot];
    const wanted = centre + share * foot * (Real.exp(-step) - 1);
    const inside = wanted > light && wanted < heavy;
    const halved = light > 0 && heavy < Number.POSITIVE_INFINITY && turn % 4 === 3;
    centre = inside && !halved ? wanted : (light + heavy) / 2;
  }
  return { ...(most ?? shot(mostAt, parts, SKY, full)), centre: mostAt, share, held: false };
}

const kept = new Map<string, Interior>();

function remembered(key: string, make: () => Interior): Interior {
  const known = kept.get(key);
  if (known) {
    return known;
  }
  const made = make();
  if (kept.size >= KEPT) {
    kept.clear();
  }
  kept.set(key, made);
  return made;
}

function ordered(shares: Solids): { matter: Hard; share: number }[] {
  const whole = shares.iron + shares.rock + shares.ice;
  const [iron, ice] = [shares.iron / whole, shares.ice / whole];
  return [
    { matter: "iron" as const, share: iron },
    { matter: "rock" as const, share: 1 - iron - ice },
    { matter: "ice" as const, share: ice },
  ].filter(({ share }) => share > 0);
}

function stacked(mass: number, order: { matter: Hard; share: number }[], open: boolean): Part[] {
  const made = matters();
  let sum = 0;
  return order.map(({ matter, share }, index) => {
    sum += share;
    const last = open && index === order.length - 1;
    return { bound: last ? Number.POSITIVE_INFINITY : sum * mass, phases: made[matter] };
  });
}

const PARTED: Parting = { core: 1, metal: 0, rock: 1, ice: 1 };

function denseIn(matter: Hard, pressure: number): number {
  const phases = matters()[matter];
  return read(phases.findLast(({ from }) => from <= pressure) ?? phases[0], pressure);
}

function partsOf(mass: number, shares: Solids, open: boolean): Part[] {
  const { core, metal, rock, ice } = shares.parting ?? PARTED;
  const whole = shares.iron + shares.rock + shares.ice;
  const amounts = {
    core: shares.iron * core,
    metal: shares.iron * metal,
    rock: shares.rock * rock,
    ice: shares.ice * ice,
  };
  const left: Record<Hard, number> = {
    iron: Math.max(0, shares.iron - amounts.core - amounts.metal),
    rock: Math.max(0, shares.rock - amounts.rock),
    ice: Math.max(0, shares.ice - amounts.ice),
  };
  const bed = amounts.rock + amounts.metal;
  const mix = left.iron + left.rock + left.ice;
  const [grains, made] = [amounts.metal / bed, matters()];
  const curve = (pressure: number) =>
    mix / HARD.reduce((sum, matter) => sum + left[matter] / denseIn(matter, pressure), 0);
  const laid = [
    { amount: amounts.core, least: SLIVER, phases: () => made.iron },
    {
      amount: bed,
      least: SLIVER,
      phases: () =>
        made.rock.map((phase) =>
          phaseOf("rock", phase.form, phase.from, SOLID_UNIT, {
            ...lazily(SOLID_UNIT, SOLID_MOST, (pressure) =>
              amounts.metal > 0
                ? 1 / (grains / denseIn("iron", pressure) + (1 - grains) / read(phase, pressure))
                : read(phase, pressure),
            ),
          }),
        ),
    },
    { amount: mix, least: SLIVER, phases: () => [blended(curve)] },
    { amount: amounts.ice, least: 0, phases: () => made.ice },
  ].filter(({ amount, least }) => amount > least * whole);
  let sum = 0;
  return laid.map(({ amount, phases }, index) => {
    sum += amount;
    const last = open && index === laid.length - 1;
    return {
      bound: last ? Number.POSITIVE_INFINITY : (sum / whole) * mass,
      phases: phases(),
    };
  });
}

function settledSolid(mass: number, shares: Solids, whole: number): Interior {
  const made = matters();
  const order = ordered(shares);
  const mixed = (pressure: number) =>
    1 / order.reduce((sum, { matter, share }) => sum + share / read(made[matter][0], pressure), 0);
  const packed = mixed(0);
  const holes = POROUS_MOST * (1 - smooth(POROUS_SPAN[0], POROUS_SPAN[1], Real.log10(mass)));
  const loose = Real.cbrt((3 * mass) / (4 * Math.PI * packed * (1 - holes)));
  const round = ROUND_ROCK - (ROUND_ROCK - ROUND_ICE) * (shares.ice / whole);
  const parts: Part[] =
    shares.parting !== undefined
      ? partsOf(mass, shares, true)
      : loose >= round || order.length === 1
        ? stacked(mass, order, true)
        : [{ bound: Number.POSITIVE_INFINITY, phases: [blended(mixed)] }];
  const tight = Real.cbrt((3 * mass) / (4 * Math.PI * packed));
  const first = (4 * Math.PI * GRAVITY * Real.pow(packed, 2) * Real.pow(tight, 2)) / 3;
  const found = solved(mass, parts, first, 0, LEAN_SOLID);
  const swell = Real.pow(1 - holes, -1 / 3);
  return {
    radius: found.radius * swell,
    centre: found.centre / Real.pow(swell, 4),
    turning: found.turning,
    skin: 0,
    held: true,
    layers: found.layers.map((layer) => ({
      ...layer,
      radius: layer.radius * swell,
      pressure: layer.pressure / Real.pow(swell, 4),
    })),
    strata: found.strata.map((stratum) => ({
      ...stratum,
      radius: stratum.radius * swell,
      pressure: stratum.pressure / Real.pow(swell, 4),
    })),
  };
}

const partingKey = ({ parting }: Solids) =>
  parting === undefined ? "" : ` ${parting.core} ${parting.metal} ${parting.rock} ${parting.ice}`;

const solidKey = (mass: number, shares: Solids, whole: number) =>
  `${mass} ${shares.iron / whole} ${shares.ice / whole}${partingKey(shares)}`;

const widths = new Map<string, number>();

export function solidWidth(mass: number, shares: Solids): number {
  const whole = shares.iron + shares.rock + shares.ice;
  if (!(mass > 0) || !(whole > 0)) {
    return EMPTY.radius;
  }
  const key = solidKey(mass, shares, whole);
  const known = widths.get(key);
  if (known !== undefined) {
    return known;
  }
  const { radius } = settledSolid(mass, shares, whole);
  if (widths.size >= WIDTHS_KEPT) {
    widths.clear();
  }
  widths.set(key, radius);
  return radius;
}

export function solidOf(mass: number, shares: Solids): Interior {
  const whole = shares.iron + shares.rock + shares.ice;
  if (!(mass > 0) || !(whole > 0)) {
    return EMPTY;
  }
  return remembered(`hard ${solidKey(mass, shares, whole)}`, () =>
    settledSolid(mass, shares, whole),
  );
}

export function weightOf(water: number, stony: number, core: number): number {
  if (!(water > 0) || !(stony > 0)) {
    return 0;
  }
  const { layers } = solidOf(stony + water, {
    iron: core * stony,
    rock: (1 - core) * stony,
    ice: water,
  });
  return layers.find(({ matter }) => matter === "ice")?.pressure ?? 0;
}

type Shares = Solids & Pick<Physics, "gas">;

type Fluid = Interior & { joint: number; share: number };

export function leastWrap(mass: number, solids: Solids): number {
  const under = solidOf(mass, solids).radius;
  return (4 * Math.PI * Real.pow(under, 4) * DEEP_AIR) / (GRAVITY * Real.pow(mass, 2));
}

export function solidUnder(mass: number, shares: Shares): Interior {
  return solidOf(mass * (1 - shares.gas), shares);
}

export function wrapped(physics: Pick<Physics, "mass"> & Shares): boolean {
  if (physics.gas >= 1 || !(physics.gas > 0)) {
    return physics.gas >= 1;
  }
  const { mass, iron, rock, ice, gas } = physics;
  const under = solidUnder(mass, { iron, rock, ice, gas }).radius;
  return (GRAVITY * Real.pow(mass, 2) * gas) / (4 * Math.PI * Real.pow(under, 4)) >= DEEP_AIR;
}

function globe(mass: number, parts: Part[], first: number) {
  const found = solved(mass, parts, first, SKY, LEAN_FLUID);
  return { ...found, share: 0, held: !found.loose && Math.abs(Real.log(found.mass / mass)) < HELD };
}

function fluidAt(
  mass: number,
  shares: Shares,
  own: number,
  lit: number,
  gravity: number,
  first: { centre: number; joint: number; share: number; near: number },
): Fluid {
  const hard = mass * (1 - shares.gas);
  const { joint } = first;
  const whole = shares.iron + shares.rock + shares.ice;
  const air = gaseous(own, lit, gravity);
  const wet = shares.ice > 0 ? steamed(joint, air.heat(joint)) : null;
  const solids =
    shares.parting === undefined
      ? () => stacked(hard, ordered(shares), false)
      : () => partsOf(hard, shares, false);
  const under = (hard > 0 && whole > 0 ? solids() : []).map((part) =>
    part.phases[0].matter === "ice" && wet !== null ? { ...part, phases: wet.phases } : part,
  );
  const top = { bound: Number.POSITIVE_INFINITY, phases: air.phases };
  const parts = [...under, top];
  const found =
    under.length > 0 ? filled(hard, mass - hard, parts, first) : globe(mass, parts, first.centre);
  const foot = footOf(found);
  return {
    radius: found.radius,
    centre: found.centre,
    turning: found.turning,
    skin: air.skin,
    layers: found.layers,
    strata: found.strata.map((stratum) => ({
      ...stratum,
      heat:
        stratum.matter === "gas" || stratum.matter === "metal"
          ? air.heat(stratum.pressure)
          : stratum.matter === "ice" && wet !== null
            ? wet.heat(stratum.pressure)
            : null,
    })),
    joint: under.length > 0 && foot > 0 ? foot : joint,
    held: found.held,
    share: found.share,
  };
}

function settled(
  mass: number,
  shares: Shares,
  own: number,
  lit: number,
  under: { radius: number; centre: number },
): Fluid {
  const { gas } = shares;
  const weight = (width: number) => (GRAVITY * Real.pow(mass, 2)) / Real.pow(width, 4);
  const wide = Math.max(1.2 * under.radius, GAS_GUESS * Math.min(1, gas));
  const joint =
    under.radius > 0 ? Math.max((weight(under.radius) * gas) / (4 * Math.PI), 2 * SKY) : 2 * SKY;
  let first = {
    centre: under.radius > 0 ? under.centre + WEIGHED * joint : weight(wide),
    joint,
    share: WEIGHED,
    near: ROUGH,
  };
  let at = Real.log(wide);
  let least: { at: number; gap: number; found: Fluid } | undefined;
  let left = Number.NEGATIVE_INFINITY;
  let closing = Number.POSITIVE_INFINITY;
  let beyond = Number.POSITIVE_INFINITY;
  let [outer, lost] = [Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY];
  let [last, lastGap] = [Number.NaN, Number.NaN];
  for (let turn = 0; ; turn++) {
    const { near } = first;
    const found = fluidAt(mass, shares, own, lit, (GRAVITY * mass) / Real.exp(2 * at), first);
    const gap = Real.log(found.radius) - at;
    const joined = Math.abs(Real.log(found.joint / first.joint)) < JOINED;
    if (found.held && Math.abs(gap) < SETTLED && joined && near === FILLED) {
      return found;
    }
    if (found.held && gap > near) {
      outer = Math.max(outer, at);
    } else if (!found.held) {
      lost = Math.min(lost, at);
    }
    if (!found.held) {
      beyond = Math.min(beyond, at);
    } else if (gap < -near) {
      closing = Math.min(closing, at);
    } else if (gap > near && (least === undefined || gap < least.gap)) {
      if (least !== undefined && least.at < at) {
        left = least.at;
      } else if (least !== undefined) {
        beyond = least.at;
      }
      least = { at, gap, found };
    } else if (gap > near && least !== undefined && at < least.at) {
      left = Math.max(left, at);
    } else if (
      least !== undefined &&
      at > least.at &&
      (gap >= least.gap + near || beyond < Number.POSITIVE_INFINITY)
    ) {
      beyond = Math.min(beyond, at);
    }
    const open = closing === Number.POSITIVE_INFINITY && beyond < Number.POSITIVE_INFINITY;
    const lowest = open && beyond - left < LEAST;
    const edged = lost - outer < LEAST;
    if (turn >= SETTLES || Real.exp(at) < under.radius || (lowest && edged)) {
      return { ...(least?.found ?? found), held: false };
    }
    const finer = Math.max(FILLED, Math.min(ROUGH, Math.abs(gap) / 30));
    first = found.held ? { ...found, near: finer < 10 * FILLED || open ? FILLED : finer } : first;
    const slope = (gap - lastGap) / (at - last);
    const flat = gap > 0 ? 10 * LEAST : gap;
    const sloped = slope < -0.05 && slope > -20 ? at - gap / slope : at + Math.max(gap, flat);
    [last, lastGap] = [at, gap];
    if (!found.held && least === undefined) {
      at -= SHRINKS;
    } else if (lowest) {
      at = lost === Number.POSITIVE_INFINITY ? outer + SHRINKS : (outer + lost) / 2;
    } else if (open && least !== undefined) {
      const inward = least.at - left > beyond - least.at;
      const middle = inward ? (left + least.at) / 2 : (least.at + beyond) / 2;
      at = left === Number.NEGATIVE_INFINITY ? least.at - SHRINKS : middle;
    } else {
      const floor = least?.at ?? Number.NEGATIVE_INFINITY;
      const inside = found.held && sloped > floor - SETTLED && sloped < closing;
      at = inside || floor === Number.NEGATIVE_INFINITY ? sloped : (floor + closing) / 2;
    }
  }
}

function stirredBy(lit: number, mass: number): number {
  const [gain, peak, width, unit] = STIR;
  const bare = lit / Real.pow(1 - gasAlbedo(mass), 0.25);
  const flux = 4 * RADIATION * Real.pow(bare, 4);
  if (!(flux > 0)) {
    return 0;
  }
  const heavy = smooth(STIR_MASS[0], STIR_MASS[1], mass / JUPITER_MASS);
  return heavy * gain * bare * Real.exp(-Real.pow(Real.log10(flux / unit) - peak, 2) / width);
}

export function ownOf(inner: number, lit: number, mass: number): number {
  return Real.pow(Real.pow(inner, 4) + Real.pow(stirredBy(lit, mass), 4), 0.25);
}

export function envelopedOf(mass: number, shares: Shares, inner: number, lit: number): Interior {
  const under = solidUnder(mass, shares);
  const found = settled(mass, shares, ownOf(inner, lit, mass), lit, under);
  const { joint: _, share: __, ...interior } = found;
  return interior;
}

export function bodyOf(mass: number, shares: Shares, inner = 0, lit = 0): Interior {
  if (!wrapped({ mass, ...shares })) {
    return solidUnder(mass, shares);
  }
  const { iron, rock, ice, gas } = shares;
  const key = `${iron} ${rock} ${ice} ${gas}${partingKey(shares)}`;
  return remembered(`gas ${mass} ${key} ${inner} ${lit}`, () =>
    envelopedOf(mass, shares, inner, lit),
  );
}

export function radiusOf(mass: number, shares: Shares, inner = 0, lit = 0): number {
  return bodyOf(mass, shares, inner, lit).radius;
}

type Made = Pick<Physics, "mass" | "radius" | "heat" | "glow"> &
  Partial<Pick<Physics, "air" | "gases" | "vent" | "bands">> &
  Shares;

const seaLaid = ({ bands, vent }: Made): boolean =>
  (bands?.flooded ?? 0) > 0 || (vent?.past ?? []).some(({ flooded }) => flooded > 0);

export function groundedShares(made: Made): { mass: number; shares: Shares } {
  const physics =
    made.parting !== undefined && seaLaid(made)
      ? { ...made, parting: { ...made.parting, ice: 1 } }
      : made;
  const held = heldOf(physics);
  const open = physics.ice - held;
  const { air, gases, parting } = physics;
  const loose = parting === undefined ? open : Math.min(open, physics.ice * parting.ice);
  const found = Math.min(loose, aloftOf(physics));
  const aloft = loose - found < ROUNDED * loose ? loose : found;
  const soaked =
    air !== undefined &&
    gases !== undefined &&
    physics.heat > THAWED &&
    !((physics.bands?.flooded ?? 0) > 0) &&
    !(seaCover({ ...physics, air, gases }) > 0);
  if (!(aloft > 0) && !soaked && !(held > 0)) {
    return { mass: physics.mass, shares: physics };
  }
  const left = 1 - aloft;
  const lying = (open - aloft) / left;
  const mixed = parting === undefined ? 0 : (physics.ice * (1 - parting.ice)) / left;
  const clear = Math.max(0, lying - mixed);
  const stone = (physics.rock + held) / left;
  const drunk = soaked ? clear : 0;
  const ice = lying - drunk;
  return {
    mass: physics.mass * left,
    shares: {
      iron: physics.iron / left,
      rock: stone + drunk,
      ice,
      gas: physics.gas / left,
      ...(parting === undefined
        ? {}
        : {
            parting: {
              ...parting,
              rock: (stone * parting.rock + drunk) / (stone + drunk),
              ice: ice > 0 ? Math.max(0, 1 - mixed / ice) : 1,
            },
          }),
    },
  };
}

function gaseousOf(physics: Made): Interior {
  const inner = starHeat(physics.glow, physics.radius);
  const lit = Real.pow(Math.max(0, Real.pow(physics.heat, 4) - Real.pow(inner, 4)), 0.25);
  return bodyOf(physics.mass, physics, inner, lit);
}

export function interiorOf(physics: Made): Interior | null {
  if (starborn(physics) && physics.mass >= STAR_LEAST) {
    return null;
  }
  return wrapped(physics) ? scaledTo(physics.radius, gaseousOf(physics)) : interiorUnder(physics);
}

export function interiorUnder(physics: Made): Interior {
  const { mass, shares } = groundedShares(physics);
  return scaledTo(physics.radius, solidUnder(mass, shares));
}

function scaledTo(radius: number, found: Interior): Interior {
  const scale = radius / found.radius;
  const scaled = (at: number) => (at === found.radius ? radius : at * scale);
  return {
    radius,
    centre: found.centre / Real.pow(scale, 4),
    turning: found.turning,
    skin: found.skin,
    held: found.held,
    layers: found.layers.map((layer) => ({
      ...layer,
      radius: scaled(layer.radius),
      pressure: layer.pressure / Real.pow(scale, 4),
    })),
    strata: found.strata.map((stratum) => ({
      ...stratum,
      radius: scaled(stratum.radius),
      pressure: stratum.pressure / Real.pow(scale, 4),
    })),
  };
}

type Solid = Pick<Physics, "mass"> & Shares;

function firm(physics: Solid): boolean {
  return !starborn(physics) && !wrapped(physics);
}

export function turningOf(physics: Solid): number {
  return firm(physics) ? solidUnder(physics.mass, physics).turning : TURNING_FLUID;
}

type Spun = Solid & Pick<Physics, "radius" | "day" | "glow" | "age">;

export function loveOf(physics: Spun): number {
  if (starborn(physics)) {
    return withinOf(physics)?.love ?? 0;
  }
  if (!firm(physics)) {
    return LOVE_FLUID;
  }
  return softOf(turningOf(physics));
}

export function bulgingOf(
  physics: Spun,
): (rate: number, body: Pick<Physics, "mass" | "radius">) => number {
  const love = loveOf(physics);
  const turning = turningOf(physics);
  return (rate, { mass, radius }) =>
    bulgedOf(rate / breakOf(mass, radius), turning, love) * Real.pow(radius, 2);
}

export function bulgeOf(physics: Spun): number {
  return starborn(physics)
    ? (loveOf(physics) / 3) *
        Math.min(STAR_SPIN, Real.pow(paceOf(physics), 2)) *
        Real.pow(physics.radius, 2)
    : bulgingOf(physics)((2 * Math.PI) / physics.day, physics);
}

export function flatOf(physics: Spun): number {
  const love = loveOf(physics);
  const pace = paceOf(physics);
  return starborn(physics)
    ? Math.min(STAR_FLAT, ((1 + love) / 2) * Real.pow(pace, 2))
    : flattenedOf(pace, turningOf(physics), love);
}

export function quickestOf(physics: Solid & Pick<Physics, "radius">): number {
  const pace = limitOf(turningOf(physics));
  return (2 * Math.PI) / (pace * breakOf(physics.mass, physics.radius));
}

export function slowedTo(physics: Solid & Pick<Physics, "radius">, day: number): number {
  const { mass, radius } = physics;
  const calm = paceOf({ mass, radius, day }) < limitOf(TURNING_EVEN);
  return calm ? day : Math.max(day, quickestOf(physics));
}
