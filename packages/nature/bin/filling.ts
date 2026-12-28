import { coreRadiusOf } from "../src/cores.ts";
import { type Boundary, builtOf, GRAINS, heldOf, opacityTableOf } from "../src/envelope.ts";
import { BOLTZMANN, DALTON, EARTH_MASS, GAS_WEIGHT, GRAVITY, SUN_MASS } from "../src/physics.ts";
import * as Real from "../src/real.ts";
import type { Axis } from "../src/spans.ts";

export interface Setting {
  core: number;
  density: number;
  hill: number;
}

export interface Column {
  low: number;
  high: number;
  glows: number[];
  weights: number[];
}

export interface Borders {
  once: number;
  fills: number;
}

const HEATS = { least: 12, most: 4e4, rounds: 18, apart: 0.02 };
const BRIGHT = 1e45;
const SHARE = { least: 1e-12, close: 1e-5, most: 20, rounds: 400 };
const RUNS = { from: 1e-4, stride: 1.3, most: 3, weight: 0.01, jump: 1, grown: 1.6, rounds: 7 };
const COLUMN = { above: 1.03, under: 1 / 1.012, part: 0.02, deep: 1e-3 };
const GLOWS = [1e23, 1e20, 1e17, 1e26];
const NEAR = [1, 1.6, 1 / 1.6, 4, 1 / 4, 20, 1 / 20];
const NUDGED = 1.01;

export const deepOf = (core: number) => (GRAVITY * core) / coreRadiusOf(core, false);

export function givenIn({ core, density, hill }: Setting, heat: number): Boundary {
  const sound = (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);
  const bondi = (GRAVITY * core) / sound;
  return {
    star: SUN_MASS,
    orbit: (hill * bondi) / Real.cbrt(core / (3 * SUN_MASS)),
    core,
    coreRadius: coreRadiusOf(core, false),
    pressure: density * sound,
    heat,
    density,
    sound,
    grains: GRAINS,
    opacity: opacityTableOf(GRAINS),
    hill: true,
    isStirred: true,
  };
}

export function leastShareOf(setting: Setting, heat: number, glow: number): number | null {
  const given = { ...givenIn(setting, heat), skin: 0 };
  let share = SHARE.least;
  for (let round = 0; round < SHARE.rounds; round++) {
    const total = setting.core * (1 + share);
    const next = builtOf(total, glow, given).envelope / setting.core;
    if (!(next < SHARE.most)) {
      return null;
    }
    if (Math.abs(next / share - 1) < SHARE.close) {
      return next;
    }
    share = next;
  }
  return share;
}

export function bordersOf(setting: Setting): Borders {
  const [once, fills] = [BRIGHT, 0].map((glow) => {
    let [low, high] = [Real.log(HEATS.least), Real.log(HEATS.most)];
    if (leastShareOf(setting, HEATS.least, glow) !== null) {
      return low;
    }
    for (let round = 0; round < HEATS.rounds; round++) {
      const middle = 0.5 * (low + high);
      if (leastShareOf(setting, Real.exp(middle), glow) === null) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return 0.5 * (low + high);
  });
  return { once, fills };
}

export const runsIn = ({ once, fills }: Borders) => fills > once + HEATS.apart;

interface Solved {
  glow: number;
  weight: number;
}

export function solverOf(setting: Setting, heat: number) {
  const given = givenIn(setting, heat);
  const { core } = setting;
  const standing = (share: number, guesses: number[]) => {
    const total = core * (1 + share);
    for (const guess of guesses) {
      const held = heldOf(total, guess, given);
      if (held !== undefined) {
        return held;
      }
    }
    return undefined;
  };
  return (share: number, near: number | null): Solved | null => {
    const guesses = near === null ? GLOWS : [...NEAR.map((by) => by * Real.exp(near)), ...GLOWS];
    const held = standing(share, guesses);
    if (held === undefined) {
      return null;
    }
    const more = standing(
      NUDGED * share,
      NEAR.map((by) => by * held.luminosity),
    );
    if (more === undefined) {
      return null;
    }
    const freed = (held.built.energy - more.built.energy) / ((NUDGED - 1) * share * core);
    return { glow: Real.log(held.luminosity), weight: freed / deepOf(core) };
  };
}

export function columnOf(
  setting: Setting,
  heat: number,
  isFilling: boolean,
  count: number,
): Column | null {
  const solvedAt = solverOf(setting, heat);
  const once = leastShareOf(setting, heat, BRIGHT);
  const whole = isFilling ? leastShareOf(setting, heat, 0) : Number.POSITIVE_INFINITY;
  if (once === null || whole === null) {
    return null;
  }
  let [low, high] = [Math.max(once * COLUMN.above, RUNS.from), RUNS.most];
  if (isFilling) {
    high = whole * COLUMN.under;
    low = once * Real.pow(high / once, COLUMN.part);
  } else {
    let last: (Solved & { share: number }) | null = null;
    for (let share = low; share < RUNS.most; share *= RUNS.stride) {
      const found = solvedAt(share, last?.glow ?? null);
      const before: Solved | null = last;
      const isPast = (now: Solved | null) =>
        now === null ||
        now.weight <= RUNS.weight ||
        (before !== null &&
          now.glow > before.glow + RUNS.jump &&
          now.weight > RUNS.grown * before.weight);
      if (found !== null && !isPast(found)) {
        last = { share, ...found };
        continue;
      }
      if (last === null) {
        low = share * RUNS.stride;
        continue;
      }
      let [inside, outside] = [last.share, share];
      for (let round = 0; round < RUNS.rounds; round++) {
        const middle = Math.sqrt(inside * outside);
        const now = solvedAt(middle, last.glow);
        if (isPast(now) || (now !== null && now.glow > last.glow + RUNS.jump)) {
          outside = middle;
        } else {
          inside = middle;
        }
      }
      high = inside;
      break;
    }
    if (last === null) {
      return null;
    }
  }
  low = Math.max(low, high * COLUMN.deep);
  const nodes: (Solved | null)[] = [];
  let near: number | null = null;
  for (let index = 0; index < count; index++) {
    const share = low * Real.pow(high / low, index / (count - 1));
    const found = solvedAt(share, near);
    nodes.push(found !== null && found.weight > 0 ? found : null);
    near = found?.glow ?? near;
  }
  if (nodes.filter((node) => node !== null).length < 2) {
    return null;
  }
  const nearest = (from: number, way: number) => {
    let at = from;
    while (nodes[at] === null) {
      at += way;
    }
    return nodes[at];
  };
  const spread = nodes.map((node, index) => {
    const before = nearest(index, -1) ?? nearest(index, 1);
    const after = nearest(index, 1) ?? before;
    return (
      node ?? {
        glow: 0.5 * ((before?.glow ?? 0) + (after?.glow ?? 0)),
        weight: Math.sqrt((before?.weight ?? 0) * (after?.weight ?? 0)),
      }
    );
  });
  return {
    low: Real.log(low),
    high: Real.log(high),
    glows: spread.map(({ glow }) => glow),
    weights: spread.map(({ weight }) => Real.log(weight)),
  };
}

export const AXES = {
  core: { from: -3, step: 0.77, count: 10 },
  density: { from: -23.5, step: 2.65, count: 7 },
};
export const HILLS = [1.6, 1, 0.5, 0.25, 0.12, 0.06];
export const RUNNING = [0.03, 0.18, 0.36, 0.53, 0.68, 0.8, 0.89, 0.985];
export const FILLING = [0.02, 0.2, 0.5, 1, 1.5];
const SHARES = 6;
export const FINE = { border: 2e-3, column: 0.02 };

const nodesOf = ({ from, step, count }: Axis) =>
  Array.from({ length: count }, (_, index) => from + step * index);

function heatedOf(setting: Setting): { borders: number[]; columns: number[][] } {
  const borders = bordersOf(setting);
  const { once, fills } = borders;
  const running = RUNNING.map((part) =>
    runsIn(borders)
      ? columnOf(setting, Real.exp(once + part * (fills - once)), false, SHARES)
      : null,
  );
  const filling: (Column | null)[] = [];
  for (const over of FILLING) {
    const heat = Real.exp(Math.max(once, fills) + over);
    filling.push(columnOf(setting, heat, true, SHARES) ?? filling.at(-1) ?? null);
  }
  return {
    borders: [once, fills].map((border) => Math.round(border / FINE.border)),
    columns: [...running.map((column, index) => column ?? running[index + 1]), ...filling].map(
      (column) =>
        column === null || column === undefined
          ? []
          : [column.low, column.high, ...column.glows, ...column.weights].map((value) =>
              Math.round(value / FINE.column),
            ),
    ),
  };
}

const cores = nodesOf(AXES.core);
const densities = nodesOf(AXES.density);
export const SETTINGS = cores.length * densities.length * HILLS.length;

export function madeAt(at: number): { borders: number[]; columns: number[][] } {
  const [core, rest] = [
    Math.floor(at / (densities.length * HILLS.length)),
    at % (densities.length * HILLS.length),
  ];
  return heatedOf({
    core: EARTH_MASS * Real.exp(cores[core]),
    density: Real.exp(densities[Math.floor(rest / HILLS.length)]),
    hill: HILLS[rest % HILLS.length],
  });
}
