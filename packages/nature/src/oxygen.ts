import { DEGASSING, oxygenOver, redoxUnder } from "./heat.ts";
import { denseAt, type Layer, rockHeatAt } from "./interior.ts";
import { GRAVITY, meltingAt } from "./physics.ts";
import * as Real from "./real.ts";
import { WATER_CRITICAL, WATER_TRIPLE, waterVapor } from "./vapor.ts";

export interface Mantle {
  above: number[];
  depth: number[];
}

export interface Melt {
  heat: number;
  mass: number;
  ferric: number;
}

export interface Sea {
  heat: number;
  mass: number;
}

export interface Cover {
  moles: number;
  weight: number;
  press: number;
}

export const OXYGEN_PAIR = 0.031998;
const LEVELS = 48;
const IRON_WEIGHT = 0.055845;
const MANTLE_IRON = 0.0626;
const OXYGEN_PER_FERRIC = 0.25;
const FERRIC_POWER = 0.1917;
const FERRIC_STEADY = -1.961;
const FERRIC_WARM = 4158.1 - 116.3;
const FERRIC_BENT = 33.25 / (8.314 * Math.LN10);
const FERRIC_AT = 1673.15;
const BAR = 1e5;
const HENRY = [-9.44833, 4.43822, 11.42005];
const HENRY_MOST = 616.52;
const OXYGEN_SWELL = 31.7e-6;
const WATER_WEIGHT = 0.018015;
const GAS_CONSTANT = 8.314;
const ICE_SIX = [273.31, 632.4e6, 1.07476, 4.6];
const ICE_SEVEN = [355, 2216e6, 1.73683, 0.0544606, 0.806106e-7];
const SHARE_HALVINGS = 60;
const SHARE_LEAST = 1e-15;

export function mantleOf(layers: Layer[]): Mantle | null {
  const at = layers.findIndex(({ matter }) => matter === "rock");
  if (at < 0) {
    return null;
  }
  const rock = layers[at];
  let below = layers.slice(0, at + 1).reduce((sum, { mass }) => sum + mass, 0);
  let pressure = 0;
  let radius = rock.radius;
  const above = [0];
  const depth = [0];
  for (let level = 1; level <= LEVELS; level++) {
    const sunk = rock.mass * Real.pow(level / LEVELS, 2);
    const mass = sunk - above[level - 1];
    const inner = Real.cbrt(
      Math.max(0, Real.pow(radius, 3) - (3 * mass) / (4 * Math.PI * denseAt("rock", pressure))),
    );
    const middle = (radius + inner) / 2;
    pressure += (GRAVITY * (below - mass / 2) * mass) / (4 * Math.PI * Real.pow(middle, 4));
    below -= mass;
    radius = inner;
    above.push(sunk);
    depth.push(pressure);
  }
  return { above, depth };
}

export function moltenIn(
  { above, depth }: Mantle,
  rock: number,
  ground: number,
  press: number,
  steam: number,
): number {
  const heat = Math.max(rock, ground / rockHeatAt(1, press));
  let thaw = 0;
  for (let level = 0; level < depth.length; level++) {
    const pressure = press + depth[level];
    const limit = meltingAt(pressure, steam) / rockHeatAt(1, pressure);
    if (limit > heat) {
      return level === 0
        ? 0
        : above[level - 1] + ((heat - thaw) / (limit - thaw)) * (above[level] - above[level - 1]);
    }
    thaw = limit;
  }
  return above[above.length - 1];
}

function ferricWarmth(heat: number): number {
  const warmth = FERRIC_AT / heat;
  return FERRIC_STEADY + FERRIC_WARM / heat - FERRIC_BENT * (1 - warmth + Real.log(warmth));
}

export function ferricOf(bars: number, heat: number): number {
  if (!(bars > 0)) {
    return 0;
  }
  const ratio = Real.pow(10, FERRIC_POWER * Real.log10(bars) + ferricWarmth(heat));
  return ratio / (1 + ratio);
}

export function ferricBars(ferric: number, heat: number): number {
  return Real.pow(10, (Real.log10(ferric / (1 - ferric)) - ferricWarmth(heat)) / FERRIC_POWER);
}

export function laidFerric(redox: number): number {
  return ferricOf(oxygenOver(redox), DEGASSING);
}

export function redoxHeld(redox: number, mass: number, oxygen: number): number {
  if (!(oxygen > 0 && mass > 0)) {
    return redox;
  }
  const iron = (mass * MANTLE_IRON) / IRON_WEIGHT;
  const ferric = laidFerric(redox) + oxygen / (OXYGEN_PER_FERRIC * iron);
  return redoxUnder(ferricBars(Math.min(1 - 1e-9, ferric), DEGASSING));
}

export function oxygenIn({ heat, mass, ferric }: Melt, bars: number): number {
  const taken = Math.max(0, ferricOf(bars, heat) - ferric);
  return (mass * MANTLE_IRON * OXYGEN_PER_FERRIC * taken) / IRON_WEIGHT;
}

export function waterFrozen(heat: number): number {
  const [middle, cold, steep, power] = ICE_SIX;
  const [from, start, first, second, third] = ICE_SEVEN;
  if (heat <= from) {
    return cold * (1 - steep * (1 - Real.pow(heat / middle, power)));
  }
  const warm = heat / from;
  return (
    start *
    Real.exp(
      first * (1 - 1 / warm) - second * (1 - Real.pow(warm, 5)) + third * (1 - Real.pow(warm, 22)),
    )
  );
}

export function henryOf(heat: number): number {
  const [base, bend, rise] = HENRY;
  const warm = heat / WATER_CRITICAL[0];
  const cold = 1 - warm;
  const log =
    (base + bend * Real.pow(cold, 0.355)) / warm + rise * Real.pow(warm, -0.41) * Real.exp(cold);
  return waterVapor(heat) * Real.exp(log);
}

export function oxygenInSea({ heat, mass }: Sea, bars: number, pressure: number): number {
  const held = Math.min(HENRY_MOST, Math.max(WATER_TRIPLE[0], heat));
  const over = Math.max(0, pressure - waterVapor(held));
  const pressed = Real.exp((-OXYGEN_SWELL * over) / (GAS_CONSTANT * held));
  return (mass * bars * BAR * pressed) / (henryOf(held) * WATER_WEIGHT);
}

export function pressedOf(oxygen: number, { moles, weight, press }: Cover): number {
  return oxygen > 0
    ? (press * (oxygen * OXYGEN_PAIR + weight) * oxygen) / (oxygen + moles) / BAR
    : 0;
}

export interface Shared {
  aloft: number;
  paid: number;
}

export function oxygenShared(
  oxygen: number,
  cover: Cover,
  melt: Melt | null,
  sea: Sea | null,
  wanted: number,
): Shared {
  if ((melt === null && sea === null) || !(oxygen > 0)) {
    return { aloft: Math.max(0, oxygen), paid: 0 };
  }
  const own = melt === null ? 0 : ferricBars(melt.ferric, melt.heat);
  const paidAt = (bars: number) =>
    melt !== null && bars > own ? wanted * (1 - Math.sqrt(own / bars)) : 0;
  const heldBelow = (aloft: number) => {
    const bars = pressedOf(aloft, cover);
    const pressure = cover.press * (aloft * OXYGEN_PAIR + cover.weight);
    return (
      paidAt(bars) +
      (melt === null ? 0 : oxygenIn(melt, bars)) +
      (sea === null ? 0 : oxygenInSea(sea, bars, pressure))
    );
  };
  let low = Real.log(SHARE_LEAST);
  let high = 0;
  for (let halving = 0; halving < SHARE_HALVINGS; halving++) {
    const middle = (low + high) / 2;
    const aloft = oxygen * Real.exp(middle);
    if (aloft + heldBelow(aloft) > oxygen) {
      high = middle;
    } else {
      low = middle;
    }
  }
  const aloft = oxygen * Real.exp((low + high) / 2);
  return { aloft, paid: paidAt(pressedOf(aloft, cover)) };
}
