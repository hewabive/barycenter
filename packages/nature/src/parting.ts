import { DRAINED_FROM, ROCK_HEAT, SULFUR_EARTH, thawOf } from "./heat.ts";
import { rockHeatAt } from "./interior.ts";
import {
  IRON_WARMTH,
  iceWarmth,
  type Make,
  massOf,
  mixedState,
  type Shell,
  solidusIn,
  stonyState,
  sumOf,
  THAW_SPAN,
  thawedAt,
} from "./melts.ts";
import { GRAVITY } from "./physics.ts";
import * as Real from "./real.ts";
import { ICE_LATENT } from "./shell.ts";

export interface Pool {
  mass: number;
  joules: number;
}

export interface Stirred {
  now: number;
  before: number;
}

export type Bed = "stones" | "mixes";

export interface Hot {
  time: number;
  sulfur: number;
  stones: Shell[];
  mixes: Shell[];
  core: Pool;
  sea: Pool;
  iron: number;
  ice: number;
  brought: number;
  lost: number;
  ground: number;
  flow: number;
  steps: number;
  stirred: Partial<Record<Bed, Stirred>>;
}

export interface Laid {
  shell: Shell;
  middle: number;
  outer: number;
  melts: number;
  pressure: number;
}

export interface Layout {
  stones: Laid[];
  mixes: Laid[];
  heart: number;
}

export const RUNNY = 0.4;
export const LOOSE = { iron: 7800, rock: 3300, ice: 1000 };
const SLIGHT = 1e-4;
export const DAMP = 1e-6;
const ROUNDS = 60;
const CLOSE = 1e-5;

export const volumeOf = ({ iron, rock, ice }: Make) =>
  iron / LOOSE.iron + rock / LOOSE.rock + ice / LOOSE.ice;

export const started = (time: number, sulfur = SULFUR_EARTH): Hot => ({
  time,
  sulfur,
  stones: [],
  mixes: [],
  core: { mass: 0, joules: 0 },
  sea: { mass: 0, joules: 0 },
  iron: 0,
  ice: 0,
  brought: 0,
  lost: 0,
  ground: 0,
  flow: 0,
  steps: 0,
  stirred: {},
});

const layersOf = ({ core, stones, mixes, sea }: Hot) => [
  { mass: core.mass, volume: core.mass / LOOSE.iron },
  { mass: sumOf(stones, massOf), volume: sumOf(stones, volumeOf) },
  { mass: sumOf(mixes, massOf), volume: sumOf(mixes, volumeOf) },
  { mass: sea.mass, volume: sea.mass / LOOSE.ice },
];

export const sumOver = (shells: Shell[]): Make => ({
  iron: sumOf(shells, ({ iron }) => iron),
  rock: sumOf(shells, ({ rock }) => rock),
  ice: sumOf(shells, ({ ice }) => ice),
});

function bindingOf(body: Hot, radius: number): number {
  const layers = layersOf(body);
  const room = Real.pow(radius, 3) / sumOf(layers, ({ volume }) => volume);
  let [below, inside, cube, energy] = [0, 0, 0, 0];
  for (const { mass, volume } of layers) {
    if (!(mass > 0)) {
      continue;
    }
    const next = cube + volume * room;
    const outer = Real.cbrt(next);
    const dense = mass / (volume * room);
    energy +=
      GRAVITY *
      3 *
      dense *
      (((below - dense * cube) * (outer * outer - inside * inside)) / 2 +
        (dense * (next * outer * outer - cube * inside * inside)) / 5);
    [below, inside, cube] = [below + mass, outer, next];
  }
  return energy;
}

export const wholeOf = ({ core, stones, mixes, sea }: Hot) =>
  core.mass + sumOf(stones, massOf) + sumOf(mixes, massOf) + sea.mass;

export const joulesIn = ({ core, stones, mixes, sea }: Hot) =>
  core.joules +
  sea.joules +
  sumOf(stones, ({ joules }) => joules) +
  sumOf(mixes, ({ joules }) => joules);

export function joinInto(low: Shell, high: Shell): void {
  const iron = low.iron + high.iron;
  low.spent =
    iron > 0
      ? (low.spent * low.iron + high.spent * high.iron) / iron
      : Math.max(low.spent, high.spent);
  low.rock += high.rock;
  low.iron += high.iron;
  low.ice += high.ice;
  low.joules += high.joules;
}

export function thin(shells: Shell[], most: number): void {
  const slight = sumOf(shells, massOf) * SLIGHT;
  while (shells.length > 1) {
    let [least, lightest] = [0, Number.POSITIVE_INFINITY];
    for (let at = 0; at + 1 < shells.length; at++) {
      const both = massOf(shells[at]) + massOf(shells[at + 1]);
      if (both < lightest) {
        [least, lightest] = [at, both];
      }
    }
    const slim = Math.min(massOf(shells[least]), massOf(shells[least + 1])) < slight;
    if (shells.length <= most && !slim) {
      return;
    }
    joinInto(shells[least], shells[least + 1]);
    shells.splice(least + 1, 1);
  }
}

export function heated(body: Hot, joules: number, shells: Shell[], core?: Pool): void {
  const whole = sumOf(shells, massOf) + (core?.mass ?? 0);
  for (const shell of shells) {
    shell.joules += (joules * massOf(shell)) / whole;
  }
  if (core !== undefined) {
    core.joules += (joules * core.mass) / whole;
  }
  body.brought += joules;
}

export function joinTo(body: Hot, other: Hot): void {
  body.stones.push(...other.stones);
  body.mixes.push(...other.mixes);
  for (const pool of ["core", "sea"] as const) {
    body[pool].mass += other[pool].mass;
    body[pool].joules += other[pool].joules;
  }
  body.iron += other.iron;
  body.ice += other.ice;
  body.brought += joulesIn(other);
}

export function laidOut(body: Hot, radius: number): Layout {
  const mass = wholeOf(body);
  const centre = (3 * GRAVITY * mass * mass) / (8 * Math.PI * Real.pow(radius, 4));
  const room = Real.pow(radius, 3) / sumOf(layersOf(body), ({ volume }) => volume);
  let cube = (body.core.mass / LOOSE.iron) * room;
  const heart = Real.cbrt(cube);
  const laid = (shell: Shell, meltsAt: (pressure: number) => number): Laid => {
    const wide = volumeOf(shell) * room;
    const middle = Real.cbrt(cube + wide / 2);
    cube += wide;
    const pressure = centre * Math.max(0, 1 - Real.pow(middle / radius, 2));
    return {
      shell,
      middle,
      outer: Real.cbrt(cube),
      melts: meltsAt(pressure),
      pressure,
    };
  };
  const stones = body.stones.map((shell) => laid(shell, solidusIn));
  return { heart, stones, mixes: body.mixes.map((shell) => laid(shell, thawedAt)) };
}

const isLeft = (shell: Shell) => massOf(shell) > 0;

function rockFallen(body: Hot, mixes: Laid[], radius: number): number {
  const states = mixes.map(({ shell, melts }) => mixedState(shell, melts, shell.joules));
  if (!states.some(({ melt }) => melt > 0)) {
    return 0;
  }
  const before = bindingOf(body, radius);
  const fallen: Shell = { rock: 0, iron: 0, ice: 0, joules: 0, spent: 0 };
  let [through, within, clear, firm, under] = [0, 0, 0, 0, 0];
  for (const [at, { shell, middle }] of mixes.entries()) {
    const { heat, melt } = states[at];
    const deep = middle * middle - under;
    const open = Math.min(1, melt);
    clear += at === 0 ? 0 : open * deep;
    firm += at === 0 ? deep / 2 : (1 - open) * deep;
    under = middle * middle;
    if (!(melt > 0)) {
      continue;
    }
    const [rock, iron, ice] = [shell.rock * melt, shell.iron * melt, shell.ice * melt];
    const stony = (rock * ROCK_HEAT + iron * IRON_WARMTH) * heat;
    const watery =
      melt < 1 ? ice * (iceWarmth(heat - THAW_SPAN * melt) + ICE_LATENT) : shell.joules - stony;
    fallen.rock += rock;
    fallen.iron += iron;
    fallen.joules += stony;
    body.sea.mass += ice;
    body.sea.joules += watery;
    shell.rock -= rock;
    shell.iron -= iron;
    shell.ice -= ice;
    shell.joules -= stony + watery;
    through += (rock + iron) * clear;
    within += (rock + iron) * firm;
  }
  body.mixes = body.mixes.filter(isLeft);
  const moved = fallen.rock + fallen.iron;
  if (moved > 0) {
    body.stones.push(fallen);
    const freed = bindingOf(body, radius) - before;
    const wet = through + within > 0 ? through / (through + within) : 0;
    body.sea.joules += wet * freed;
    body.brought += wet * freed;
    heated(body, (1 - wet) * freed, body.mixes.length > 0 ? body.mixes : body.stones);
  }
  return moved;
}

function metalSunk(body: Hot, stones: Laid[], radius: number): number {
  const drainsAt = (pressure: number) =>
    body.sulfur > SULFUR_EARTH
      ? thawOf({ sulfur: body.sulfur, silicon: 0 }, pressure, pressure, 1 - DRAINED_FROM) /
        rockHeatAt(1, pressure)
      : Number.POSITIVE_INFINITY;
  const melted = stones
    .filter(({ shell }) => shell.iron > 0)
    .map(({ shell, melts, pressure }) => {
      const { heat, melt } = stonyState(shell, melts, shell.joules);
      return { shell, heat, melt, drained: heat >= drainsAt(pressure) };
    })
    .filter(({ shell, melt, drained }) => drained || melt > shell.spent);
  if (melted.length === 0) {
    return 0;
  }
  const before = bindingOf(body, radius);
  let sunk = 0;
  for (const { shell, heat, melt, drained } of melted) {
    const [had, has] = [Math.min(1, shell.spent / RUNNY), drained ? 1 : Math.min(1, melt / RUNNY)];
    const iron = has < 1 ? (shell.iron * (has - had)) / (1 - had) : shell.iron;
    shell.iron -= iron;
    shell.joules -= iron * IRON_WARMTH * heat;
    shell.spent = Math.max(shell.spent, melt);
    body.core.mass += iron;
    body.core.joules += iron * IRON_WARMTH * heat;
    sunk += iron;
  }
  body.stones = body.stones.filter(isLeft);
  if (sunk > 0) {
    heated(body, bindingOf(body, radius) - before, body.stones, body.core);
  }
  return sunk;
}

export function part(body: Hot, radius: number, most: number, first = laidOut(body, radius)): void {
  const mass = wholeOf(body);
  let layout = first;
  for (let round = 0; round < ROUNDS; round++) {
    const moved = rockFallen(body, layout.mixes, radius) + metalSunk(body, layout.stones, radius);
    if (moved > 0) {
      thin(body.stones, most);
    }
    if (moved <= CLOSE * mass) {
      return;
    }
    layout = laidOut(body, radius);
  }
}
