import { DEGASSING, oxygenOver, redoxUnder } from "./heat.ts";
import { denseAt, type Layer, meltSpanAt, rockHeatAt } from "./interior.ts";
import { GRAVITY, meltingAt } from "./physics.ts";
import * as Real from "./real.ts";
import { henryIn, WATER_TRIPLE, waterVapor } from "./vapor.ts";

export interface Mantle {
  above: number[];
  depth: number[];
}

export interface Melt {
  heat: number;
  mass: number;
  through?: number;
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

interface MeltCurve {
  heats: number[];
  melts: number[];
}

function meltCurveOf({ above, depth }: Mantle, press: number, steam: number): MeltCurve {
  const bends = depth
    .flatMap((deep, at) => {
      const pressure = press + deep;
      const rise = rockHeatAt(1, pressure);
      const thaws = meltingAt(pressure, steam);
      const flows = (thaws + meltSpanAt(pressure)) / rise;
      const over = above[Math.max(0, at - 1)];
      const under = above[Math.min(above.length - 1, at + 1)];
      const pace = (under - over) / 2 / (flows - thaws / rise);
      return [
        { heat: thaws / rise, turn: pace },
        { heat: flows, turn: -pace },
      ];
    })
    .sort((left, right) => left.heat - right.heat);
  const heats = bends.map(({ heat }) => heat);
  const melts = [0];
  let pace = 0;
  for (let at = 1; at < bends.length - 1; at++) {
    pace += bends[at - 1].turn;
    melts.push(melts[at - 1] + pace * (heats[at] - heats[at - 1]));
  }
  melts.push(above[above.length - 1]);
  return { heats, melts };
}

function spanWith(from: number[], value: number): number {
  let [low, high] = [0, from.length - 1];
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    [low, high] = from[middle] > value ? [low, middle] : [middle, high];
  }
  return low;
}

export function moltenIn(
  mantle: Mantle,
  rock: number,
  ground: number,
  press: number,
  steam: number,
): number {
  const { heats, melts } = meltCurveOf(mantle, press, steam);
  const heat = Math.max(rock, ground / rockHeatAt(1, press));
  const last = heats.length - 1;
  if (heat <= heats[0] || heat >= heats[last]) {
    return heat <= heats[0] ? 0 : melts[last];
  }
  const at = spanWith(heats, heat);
  const along = (heat - heats[at]) / (heats[at + 1] - heats[at]);
  return melts[at] + along * (melts[at + 1] - melts[at]);
}

export interface Stored {
  heat: number;
  melt: number;
}

export type Held = (store: number, press: number, steam: number) => Stored;

const NOTHING_STORED: Stored = { heat: 0, melt: 0 };

function heatTable(mantle: Mantle, press: number, steam: number): (store: number) => Stored {
  const { heats, melts } = meltCurveOf(mantle, press, steam);
  const stores = [0];
  for (let at = 1; at < heats.length; at++) {
    const warmed = ((heats[at] - heats[at - 1]) * (melts[at] + melts[at - 1])) / 2;
    stores.push(stores[at - 1] + MAGMA_HEAT * warmed + MAGMA_LATENT * (melts[at] - melts[at - 1]));
  }
  const last = heats.length - 1;
  return (store: number) => {
    if (!(store > 0)) {
      return NOTHING_STORED;
    }
    if (store >= stores[last]) {
      const over = (store - stores[last]) / (MAGMA_HEAT * melts[last]);
      return { heat: heats[last] + over, melt: melts[last] };
    }
    const at = spanWith(stores, store);
    const wide = heats[at + 1] - heats[at];
    const slope = wide > 0 ? (melts[at + 1] - melts[at]) / wide : 0;
    const [a, b, c] = [
      (MAGMA_HEAT * slope) / 2,
      MAGMA_LATENT * slope + MAGMA_HEAT * melts[at],
      stores[at] - store,
    ];
    const into = Math.min(wide, Math.max(0, (2 * -c) / (b + Math.sqrt(b * b - 4 * a * c)) || 0));
    return { heat: heats[at] + into, melt: melts[at] + slope * into };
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
  return henryIn(heat, HENRY);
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
