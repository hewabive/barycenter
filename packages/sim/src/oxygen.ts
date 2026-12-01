import { DEGASSING, oxygenOver } from "./heat.ts";
import { denseAt, type Layer, rockHeatAt, solidusAt } from "./interior.ts";
import { GRAVITY } from "./physics.ts";

export interface Mantle {
  above: number[];
  thaw: number[];
  lift: number;
}

export interface Melt {
  heat: number;
  mass: number;
  ferric: number;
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
const SHARE_HALVINGS = 60;
const SHARE_LEAST = 1e-15;

export function mantleOf(layers: Layer[]): Mantle | null {
  const at = layers.findIndex(({ matter }) => matter === "rock");
  if (at < 0) {
    return null;
  }
  const rock = layers[at];
  let below = layers.slice(0, at + 1).reduce((sum, { mass }) => sum + mass, 0);
  let pressure = layers[at + 1]?.pressure ?? 0;
  let radius = rock.radius;
  const lift = rockHeatAt(1, pressure);
  const above = [0];
  const thaw = [solidusAt(pressure) / lift];
  for (let level = 1; level <= LEVELS; level++) {
    const sunk = rock.mass * (level / LEVELS) ** 2;
    const mass = sunk - above[level - 1];
    const inner = Math.cbrt(
      Math.max(0, radius ** 3 - (3 * mass) / (4 * Math.PI * denseAt("rock", pressure))),
    );
    const middle = (radius + inner) / 2;
    pressure += (GRAVITY * (below - mass / 2) * mass) / (4 * Math.PI * middle ** 4);
    below -= mass;
    radius = inner;
    above.push(sunk);
    thaw.push(solidusAt(pressure) / rockHeatAt(1, pressure));
  }
  return { above, thaw, lift };
}

export function moltenIn({ above, thaw }: Mantle, heat: number): number {
  const at = thaw.findIndex((limit) => limit > heat);
  if (at < 0) {
    return above[above.length - 1];
  }
  if (at === 0) {
    return 0;
  }
  const part = (heat - thaw[at - 1]) / (thaw[at] - thaw[at - 1]);
  return above[at - 1] + part * (above[at] - above[at - 1]);
}

export function ferricOf(bars: number, heat: number): number {
  if (!(bars > 0)) {
    return 0;
  }
  const warmth = FERRIC_AT / heat;
  const ratio =
    10 **
    (FERRIC_POWER * Math.log10(bars) +
      FERRIC_STEADY +
      FERRIC_WARM / heat -
      FERRIC_BENT * (1 - warmth + Math.log(warmth)));
  return ratio / (1 + ratio);
}

export function laidFerric(redox: number): number {
  return ferricOf(oxygenOver(redox), DEGASSING);
}

export function oxygenIn({ heat, mass, ferric }: Melt, bars: number): number {
  const taken = Math.max(0, ferricOf(bars, heat) - ferric);
  return (mass * MANTLE_IRON * OXYGEN_PER_FERRIC * taken) / IRON_WEIGHT;
}

export function pressedOf(oxygen: number, { moles, weight, press }: Cover): number {
  return oxygen > 0
    ? (press * (oxygen * OXYGEN_PAIR + weight) * oxygen) / (oxygen + moles) / BAR
    : 0;
}

export function oxygenAloft(oxygen: number, cover: Cover, melt: Melt | null): number {
  if (melt === null || !(oxygen > 0)) {
    return oxygen;
  }
  let low = Math.log(SHARE_LEAST);
  let high = 0;
  for (let halving = 0; halving < SHARE_HALVINGS; halving++) {
    const middle = (low + high) / 2;
    const aloft = oxygen * Math.exp(middle);
    if (aloft + oxygenIn(melt, pressedOf(aloft, cover)) > oxygen) {
      high = middle;
    } else {
      low = middle;
    }
  }
  return oxygen * Math.exp((low + high) / 2);
}
