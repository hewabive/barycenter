import type { Warmth } from "./heat.ts";
import { interiorOf, wrapped } from "./interior.ts";
import {
  columnOf,
  EARTH_MASS,
  EARTH_RADIUS,
  floodedOf,
  gravityOf,
  HYPSOMETRY,
  heldOf,
  ICE_DENSE,
  POURED_DENSE,
  shareOf,
} from "./physics.ts";
import * as Real from "./real.ts";
import type { Physics } from "./types.ts";

export const HEIGHT_SHARES = [
  0, 0.0005, 0.001, 0.0025, 0.005, 0.01, 0.025, 0.05, 0.075, 0.1, 0.125, 0.15, 0.175, 0.2, 0.225,
  0.25, 0.275, 0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6,
  0.625, 0.65, 0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85, 0.875, 0.9, 0.925, 0.95, 0.975,
  0.99, 0.995, 0.9975, 0.999, 0.9995, 1,
];

export const EARTH_CONTINENTS = 0.425;
const ROCK_STRENGTH = 1e8;
const CRUST_DENSE = 2700;
const ROCK_HELD = 0.159;
const ICE_STRENGTH = 1e6;
const ICE_HELD = 0.71;
const SPREAD_ENDS = 4.5;
const WATER_DENSE = 1000;
const NORMAL_STEP = 1e-3;
const NORMAL_SPAN = 8;

export type Top = "plates" | "lid" | "ice" | "shell" | "sea";

export interface Laid {
  mass: number;
  radius: number;
  water: number;
  flooded: number;
  blended: boolean;
  plates: boolean;
  continents: number;
  piped: number;
  roof: number | null;
}

export interface Heights {
  top: Top;
  heights: number[];
}

export interface Spread {
  deviation: number;
  middle: number;
}

const NORMAL_ABOVE = (() => {
  const above = [0.5];
  const density = (at: number) => Real.exp(-0.5 * at * at) / Math.sqrt(2 * Math.PI);
  for (let step = 1; step * NORMAL_STEP <= NORMAL_SPAN; step++) {
    const low = density((step - 1) * NORMAL_STEP);
    const high = density(step * NORMAL_STEP);
    above.push(above[step - 1] - (NORMAL_STEP * (low + high)) / 2);
  }
  return above;
})();

function normalAbove(share: number): number {
  if (share > 0.5) {
    return -normalAbove(1 - share);
  }
  const at = NORMAL_ABOVE.findIndex((above) => above <= share);
  if (at < 0) {
    return SPREAD_ENDS;
  }
  if (at === 0) {
    return 0;
  }
  const over = NORMAL_ABOVE[at - 1];
  const under = NORMAL_ABOVE[at];
  return Math.min(SPREAD_ENDS, (at - (share - under) / (over - under)) * NORMAL_STEP);
}

const ONE_LEVEL = HEIGHT_SHARES.map(normalAbove);

function earthAt(share: number): number {
  const at = HYPSOMETRY.findIndex(([, above]) => above <= share);
  if (at <= 0) {
    return HYPSOMETRY[Math.max(0, at)][0];
  }
  const [low, above] = HYPSOMETRY[at - 1];
  const [high, below] = HYPSOMETRY[at];
  return above === below ? high : low + ((high - low) * (above - share)) / (above - below);
}

function centred(heights: number[]): number[] {
  let mean = 0;
  for (let at = 1; at < HEIGHT_SHARES.length; at++) {
    mean += ((HEIGHT_SHARES[at] - HEIGHT_SHARES[at - 1]) * (heights[at] + heights[at - 1])) / 2;
  }
  return heights.map((height) => height - mean);
}

export function platedOf(pull: number, continents: number): number[] {
  const land = Math.min(1, Math.max(0, continents));
  const earthly = HEIGHT_SHARES.map((share) =>
    earthAt(
      share <= land
        ? (share * EARTH_CONTINENTS) / (land || 1)
        : EARTH_CONTINENTS + ((share - land) * (1 - EARTH_CONTINENTS)) / (1 - land),
    ),
  );
  const earth = gravityOf(EARTH_MASS, EARTH_RADIUS);
  return centred(earthly).map((height) => (height * earth) / pull);
}

function levelOf(deviation: number): number[] {
  return ONE_LEVEL.map((z) => z * deviation);
}

export function lidOf(pull: number, piped: number): number[] {
  const melted = Math.min(1, Math.max(0, piped));
  return levelOf(((ROCK_HELD * ROCK_STRENGTH) / (CRUST_DENSE * pull)) * (1 - melted));
}

export function icyOf(pull: number, roof: number | null): number[] {
  const held = (ICE_HELD * ICE_STRENGTH) / (ICE_DENSE * pull);
  const floating = 1 - ICE_DENSE / WATER_DENSE;
  return levelOf(roof === null ? held : Math.min(held, (floating * roof) / SPREAD_ENDS));
}

export function topOf(laid: Laid, rock: number[]): Top {
  const dense = laid.flooded > 0 ? POURED_DENSE : ICE_DENSE;
  const layer = laid.water / (dense * 4 * Math.PI * laid.radius * laid.radius);
  if (!laid.blended && layer < rock[0]) {
    return laid.plates ? "plates" : "lid";
  }
  if (laid.flooded > 0) {
    return "sea";
  }
  return laid.roof === null ? "ice" : "shell";
}

export function heightsOf(laid: Laid): Heights {
  const pull = gravityOf(laid.mass, laid.radius);
  const rock = laid.plates ? platedOf(pull, laid.continents) : lidOf(pull, laid.piped);
  const top = topOf(laid, rock);
  if (top === "plates" || top === "lid") {
    return { top, heights: rock };
  }
  if (top === "sea") {
    return { top, heights: HEIGHT_SHARES.map(() => 0) };
  }
  return { top, heights: icyOf(pull, top === "shell" ? laid.roof : null) };
}

export function spreadOf(heights: number[]): Spread {
  let square = 0;
  for (let at = 1; at < HEIGHT_SHARES.length; at++) {
    const low = heights[at - 1];
    const high = heights[at];
    const width = HEIGHT_SHARES[at] - HEIGHT_SHARES[at - 1];
    square += (width * (low * low + low * high + high * high)) / 3;
  }
  const upper = heights[HEIGHT_SHARES.indexOf(0.025)];
  const lower = heights[HEIGHT_SHARES.indexOf(0.975)];
  return { deviation: Math.sqrt(square), middle: upper - lower };
}

export function laidOf(physics: Physics, warmth: Warmth | null): Laid | null {
  if (wrapped(physics)) {
    return null;
  }
  const vapor = (shareOf(physics, "water") * physics.air) / columnOf(physics.mass, physics.radius);
  const water = Math.max(0, physics.ice - vapor - heldOf(physics)) * physics.mass;
  const flow = (warmth?.flow ?? 0) * 4 * Math.PI * physics.radius * physics.radius;
  const solid = interiorOf(physics)?.layers.findLast(({ matter }) => matter !== "ice");
  return {
    mass: physics.mass,
    radius: physics.radius,
    water,
    flooded: floodedOf(physics),
    blended: solid?.matter === "blend",
    plates: warmth?.plates ?? false,
    continents: EARTH_CONTINENTS,
    piped: flow > 0 ? Math.min(1, (warmth?.piped ?? 0) / flow) : 0,
    roof: warmth?.sea?.roof ?? null,
  };
}
