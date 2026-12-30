import { gasStateOf } from "./envelope.ts";
import * as Real from "./real.ts";

export interface Isentropes {
  heats: Float64Array;
  pressure: Float64Array;
  density: Float64Array;
  lift: Float64Array;
  energy: Float64Array;
  adiabatic: Float64Array;
}

export const LABELS = { from: -12, to: 26, step: 0.1 };
export const HEATS = { from: 20, to: 1e5, step: 0.05, reference: 1000 };
export const STEEPEST = 0.05;

export const columns = Math.round(Real.log(HEATS.to / HEATS.from) / HEATS.step) + 1;
export const lines = Math.round((LABELS.to - LABELS.from) / LABELS.step) + 1;

let kept: Isentropes | undefined;

export function isentropesOf(): Isentropes {
  kept ??= rowsOf();
  return kept;
}

export const steepnessOf = (pressure: number, heat: number) =>
  Math.max(STEEPEST, gasStateOf(pressure, heat).adiabatic);

function rowsOf(): Isentropes {
  const heats = Float64Array.from({ length: columns }, (_, at) =>
    Real.exp(Real.log(HEATS.from) + at * HEATS.step),
  );
  const pressure = new Float64Array(lines * columns);
  const density = new Float64Array(lines * columns);
  const lift = new Float64Array(lines * columns);
  const energy = new Float64Array(lines * columns);
  const adiabatic = new Float64Array(lines * columns);
  const logHeats = heats.map(Real.log);
  const slopeOf = (level: number, logHeat: number) =>
    steepnessOf(Real.exp(level), Real.exp(logHeat));
  const middle = Math.round(Real.log(HEATS.reference / HEATS.from) / HEATS.step);
  const levels = new Float64Array(columns);
  for (let line = 0; line < lines; line++) {
    levels[middle] = LABELS.from + line * LABELS.step;
    for (const way of [1, -1]) {
      const span = (way * LABELS.step) / 2;
      let [level, logHeat] = [levels[middle], logHeats[middle]];
      for (let at = middle + way; at >= 0 && at < columns; ) {
        const halfway = logHeat + 0.5 * span * slopeOf(level, logHeat);
        const climb = span * slopeOf(level + 0.5 * span, halfway);
        for (; at >= 0 && at < columns && way * (logHeat + climb - logHeats[at]) >= 0; at += way) {
          levels[at] = level + (span * (logHeats[at] - logHeat)) / climb;
        }
        level += span;
        logHeat += climb;
      }
    }
    for (let at = 0; at < columns; at++) {
      const index = line * columns + at;
      pressure[index] = Real.exp(levels[at]);
      const state = gasStateOf(pressure[index], heats[at]);
      density[index] = state.density;
      energy[index] = state.energy;
      adiabatic[index] = Math.max(STEEPEST, state.adiabatic);
      lift[index] =
        at === 0
          ? 0
          : lift[index - 1] +
            0.5 *
              (pressure[index] / density[index] + pressure[index - 1] / density[index - 1]) *
              (levels[at] - levels[at - 1]);
    }
  }
  return { heats, pressure, density, lift, energy, adiabatic };
}

export function labelOf(pressure: number, heat: number): number {
  const { pressure: levels } = isentropesOf();
  const across = Math.min(
    columns - 1.000001,
    Math.max(0, Real.log(heat / HEATS.from) / HEATS.step),
  );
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
  return LABELS.from + (low + (wanted - below) / (above - below)) * LABELS.step;
}
