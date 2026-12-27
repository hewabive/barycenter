import { gasOpacityOf } from "./envelope.ts";
import {
  columns,
  HEATS,
  isentropesOf,
  LABELS,
  lines,
  STEEPEST,
  steepnessOf,
} from "./isentropes.ts";
import * as Real from "./real.ts";

export interface Still {
  hotter: number;
  swollen: number;
}

interface Line {
  outside: Float64Array;
  warmest: Float64Array;
  swollen: Float64Array;
  read: { logHeat: number; hotter: number; swollen: number };
}

const LAYER = { apart: 5, step: 0.5, steps: 40, even: 1e-4 };

export const LABELS_APART = LAYER.apart * LABELS.step;

const known = new Map<number, Line>();

function climbOf(pressure: number, heat: number): { outside: number; swollen: number } {
  const adiabatic = steepnessOf(pressure, heat);
  const light = (adiabatic * Real.pow(heat, 4)) / (gasOpacityOf(pressure, heat) * pressure);
  const slopeOf = (level: number, logHeat: number) => {
    const [outer, warm] = [Real.exp(level), Real.exp(logHeat)];
    const radiative = (light * gasOpacityOf(outer, warm) * outer) / Real.pow(warm, 4);
    return radiative < STEEPEST ? radiative : Math.min(radiative, steepnessOf(outer, warm));
  };
  const { step } = LAYER;
  let outside = Real.log(heat);
  let level = Real.log(pressure);
  let slope = adiabatic;
  let warmth = 0;
  let climbed = 0;
  for (; climbed < LAYER.steps && slope > LAYER.even; climbed++) {
    const two = slopeOf(level - 0.5 * step, outside - 0.5 * step * slope);
    const three = slopeOf(level - 0.5 * step, outside - 0.5 * step * two);
    const four = slopeOf(level - step, outside - step * three);
    const fallen = (step / 6) * (slope + 2 * two + 2 * three + four);
    const middle = outside - 0.5 * fallen + (step / 8) * (four - slope);
    warmth += (step / 6) * (Real.exp(outside) + 4 * Real.exp(middle) + Real.exp(outside - fallen));
    outside -= fallen;
    level -= step;
    slope = slopeOf(level, outside);
  }
  return { outside, swollen: warmth / Real.exp(outside) - climbed * step };
}

function lineOf(line: number): Line {
  const { pressure, heats } = isentropesOf();
  const [outside, swollen] = [new Float64Array(columns), new Float64Array(columns)];
  const warmest = new Float64Array(columns);
  for (let at = 0; at < columns; at++) {
    const climb = climbOf(pressure[line * columns + at], heats[at]);
    outside[at] = climb.outside;
    swollen[at] = climb.swollen;
    warmest[at] = at === 0 ? climb.outside : Math.max(climb.outside, warmest[at - 1]);
  }
  return { outside, warmest, swollen, read: { logHeat: Number.NaN, hotter: 0, swollen: 0 } };
}

function readOf(line: number, logHeat: number): Line["read"] {
  let found = known.get(line);
  if (found === undefined) {
    found = lineOf(line);
    known.set(line, found);
  }
  const { outside, warmest, swollen, read } = found;
  if (read.logHeat === logHeat) {
    return read;
  }
  let [low, high] = [0, columns - 1];
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    [low, high] = warmest[middle] < logHeat ? [middle, high] : [low, middle];
  }
  const part = Math.min(1, Math.max(0, (logHeat - outside[low]) / (outside[high] - outside[low])));
  read.logHeat = logHeat;
  read.hotter = FIRST + (low + part) * HEATS.step - logHeat;
  read.swollen = swollen[low] + part * (swollen[high] - swollen[low]);
  return read;
}

const FIRST = Real.log(HEATS.from);

let lastHeat = Number.NaN;
let lastLog = Number.NaN;

export function stillAt(label: number, heat: number, still: Still): Still {
  const { apart } = LAYER;
  const most = (lines - 1) / apart;
  const place = Math.min(most - 1e-6, Math.max(0, (label - LABELS.from) / (LABELS.step * apart)));
  const line = Math.floor(place);
  if (heat !== lastHeat) {
    [lastHeat, lastLog] = [heat, Real.log(heat)];
  }
  const share = place - line;
  const [low, high] = [readOf(line * apart, lastLog), readOf((line + 1) * apart, lastLog)];
  still.hotter = (1 - share) * low.hotter + share * high.hotter;
  still.swollen = (1 - share) * low.swollen + share * high.swollen;
  return still;
}
