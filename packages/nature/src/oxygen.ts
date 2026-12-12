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
const MAGMA_HEAT = 1200;
const MAGMA_LATENT = 4e5;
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

export interface Stored {
  heat: number;
  melt: number;
}

export type Held = (store: number, press: number, steam: number) => Stored;

const NOTHING_STORED: Stored = { heat: 0, melt: 0 };

function heatTable(mantle: Mantle, press: number, steam: number): (store: number) => Stored {
  const { above, depth } = mantle;
  const whole = above[above.length - 1];
  const limits = depth.map((deep) => meltingAt(press + deep, steam) / rockHeatAt(1, press + deep));
  const reach: number[] = [];
  for (const limit of limits) {
    reach.push(Math.max(limit, reach[reach.length - 1] ?? limit));
  }
  const kinks = [...limits].sort((left, right) => left - right);
  const molten = (heat: number) => {
    let [low, high] = [0, limits.length];
    while (low < high) {
      const middle = (low + high) >> 1;
      [low, high] = reach[middle] > heat ? [low, middle] : [middle + 1, high];
    }
    if (low === limits.length) {
      return whole;
    }
    if (low === 0) {
      return 0;
    }
    const [thaw, limit] = [limits[low - 1], limits[low]];
    return above[low - 1] + ((heat - thaw) / (limit - thaw)) * (above[low] - above[low - 1]);
  };
  const parts = kinks.slice(1).map((to, at) => {
    const from = kinks[at];
    const wide = to - from;
    const first = molten(from + wide / 4);
    const last = molten(from + (3 * wide) / 4);
    const slope = wide > 0 ? (2 * (last - first)) / wide : 0;
    return { from, wide, start: first - (slope * wide) / 4, slope };
  });
  const warmths = [0];
  for (const { wide, start, slope } of parts) {
    warmths.push(warmths[warmths.length - 1] + wide * (start + (slope * wide) / 2));
  }
  const top = kinks[kinks.length - 1];
  const full = MAGMA_LATENT * whole + MAGMA_HEAT * warmths[warmths.length - 1];
  return (store: number) => {
    if (!(store > 0)) {
      return NOTHING_STORED;
    }
    if (store >= full) {
      return { heat: top + (store - full) / (MAGMA_HEAT * whole), melt: whole };
    }
    let below = 0;
    for (const [at, { from, wide, start, slope }] of parts.entries()) {
      const end = start + slope * wide;
      const warm = MAGMA_HEAT * warmths[at];
      if (store <= MAGMA_LATENT * start + warm) {
        const melt = Math.min(start, Math.max(below, (store - warm) / MAGMA_LATENT));
        return { heat: from, melt };
      }
      if (store <= MAGMA_LATENT * end + MAGMA_HEAT * warmths[at + 1]) {
        const [a, b, c] = [
          (MAGMA_HEAT * slope) / 2,
          MAGMA_LATENT * slope + MAGMA_HEAT * start,
          MAGMA_LATENT * start + warm - store,
        ];
        const into = Math.min(
          wide,
          Math.max(0, a > 0 ? (2 * -c) / (b + Math.sqrt(b * b - 4 * a * c)) : -c / b),
        );
        return { heat: from + into, melt: start + slope * into };
      }
      below = end;
    }
    return { heat: top, melt: whole };
  };
}

export function storedIn(mantle: Mantle, store: number, press: number, steam: number): Stored {
  return heatTable(mantle, press, steam)(store);
}

export function heldBy(mantle: Mantle): Held {
  let kept = { press: Number.NaN, steam: Number.NaN, table: (_: number) => NOTHING_STORED };
  return (store, press, steam) => {
    if (press !== kept.press || steam !== kept.steam) {
      kept = { press, steam, table: heatTable(mantle, press, steam) };
    }
    return kept.table(store);
  };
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
  if (!(Math.abs(oxygen) > 0 && mass > 0)) {
    return redox;
  }
  const iron = (mass * MANTLE_IRON) / IRON_WEIGHT;
  const ferric = laidFerric(redox) + oxygen / (OXYGEN_PER_FERRIC * iron);
  return redoxUnder(ferricBars(Math.min(1 - 1e-9, Math.max(1e-9, ferric)), DEGASSING));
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
