import { ROCK_HEAT } from "./heat.ts";
import { rockHeatAt, solidusAt } from "./interior.ts";
import { ICE_HEAT, ICE_LATENT, THAW } from "./shell.ts";

export interface Make {
  iron: number;
  rock: number;
  ice: number;
}

export interface Shell extends Make {
  joules: number;
  spent: number;
}

export interface State {
  heat: number;
  melt: number;
  holds: number;
}

export const IRON_WARMTH = 840;
export const MELT_WARMTH = 4e5;
export const MELT_SPAN = 694.3;
export const SEA_WARMTH = 4200;
export const THAWED = THAW[0][1];
export const THAW_SPAN = 1;

export const sumOf = <Item>(items: Item[], of: (item: Item) => number) => {
  let sum = 0;
  for (const item of items) {
    sum += of(item);
  }
  return sum;
};

export const massOf = ({ rock, iron, ice }: Make) => rock + iron + ice;

export const plainOf = ({ rock, iron }: Make) => rock * ROCK_HEAT + iron * IRON_WARMTH;

export const iceWarmth = (heat: number) => ICE_HEAT[0] * heat + (ICE_HEAT[1] * heat * heat) / 2;

export const solidusIn = (pressure: number) => solidusAt(pressure) / rockHeatAt(1, pressure);

const SOLIDUS = solidusIn(0);

export function thawedAt(pressure: number): number {
  for (let at = 1; at < THAW.length; at++) {
    if (THAW[at][0] >= pressure) {
      const [low, high] = [THAW[at - 1], THAW[at]];
      return low[1] + ((high[1] - low[1]) * (pressure - low[0])) / (high[0] - low[0]);
    }
  }
  return THAW[THAW.length - 1][1];
}

function cooled(ice: number, plain: number, joules: number): State {
  const [bend, slope] = [(ice * ICE_HEAT[1]) / 2, plain + ice * ICE_HEAT[0]];
  const heat = (2 * joules) / (slope + Math.sqrt(slope * slope + 4 * bend * joules));
  return { heat, melt: 0, holds: slope + 2 * bend * heat };
}

export function contentAt(make: Make, heat: number): number {
  const { rock, ice } = make;
  const melt = Math.max(0, Math.min(1, (heat - SOLIDUS) / MELT_SPAN));
  const wet =
    heat > THAWED ? iceWarmth(THAWED) + ICE_LATENT + SEA_WARMTH * (heat - THAWED) : iceWarmth(heat);
  return plainOf(make) * heat + rock * MELT_WARMTH * melt + ice * wet;
}

export function mixedState(shell: Shell, thaw: number, joules: number): State {
  const plain = plainOf(shell);
  const cold = plain * thaw + shell.ice * iceWarmth(thaw);
  if (joules < cold) {
    return cooled(shell.ice, plain, joules);
  }
  const melting = shell.ice * ICE_LATENT + plain * THAW_SPAN;
  const melt = (joules - cold) / melting;
  return melt < 1
    ? { heat: thaw + THAW_SPAN * melt, melt, holds: melting / THAW_SPAN }
    : {
        heat: thaw + THAW_SPAN + (joules - cold - melting) / (plain + shell.ice * SEA_WARMTH),
        melt: 1,
        holds: plain + shell.ice * SEA_WARMTH,
      };
}

export function mixedJoules(make: Make, thaw: number, heat: number): number {
  const frozen = Math.min(heat, thaw);
  const melt = Math.max(0, Math.min(1, (heat - thaw) / THAW_SPAN));
  const over = Math.max(0, heat - thaw - THAW_SPAN);
  const wet = iceWarmth(frozen) + ICE_LATENT * melt + SEA_WARMTH * over;
  return plainOf(make) * heat + make.ice * wet;
}

export function stonyJoules(make: Make, start: number, heat: number): number {
  const melt = Math.max(0, Math.min(1, (heat - start) / MELT_SPAN));
  return plainOf(make) * heat + make.rock * MELT_WARMTH * melt;
}

export function stonyState(shell: Shell, start: number, joules: number): State {
  const plain = plainOf(shell);
  const over = joules - plain * start;
  if (over <= 0) {
    return { heat: joules / plain, melt: 0, holds: plain };
  }
  const melting = shell.rock * MELT_WARMTH + plain * MELT_SPAN;
  return over < melting
    ? {
        heat: start + (MELT_SPAN * over) / melting,
        melt: over / melting,
        holds: melting / MELT_SPAN,
      }
    : { heat: start + MELT_SPAN + (over - melting) / plain, melt: 1, holds: plain };
}

export function seaState(mass: number, joules: number): State {
  const cold = mass * iceWarmth(THAWED);
  if (joules < cold) {
    return cooled(mass, 0, joules);
  }
  const melt = (joules - cold) / (mass * ICE_LATENT);
  return melt < 1
    ? { heat: THAWED + THAW_SPAN * melt, melt, holds: (mass * ICE_LATENT) / THAW_SPAN }
    : {
        heat: THAWED + THAW_SPAN + (joules - cold - mass * ICE_LATENT) / (mass * SEA_WARMTH),
        melt: 1,
        holds: mass * SEA_WARMTH,
      };
}
