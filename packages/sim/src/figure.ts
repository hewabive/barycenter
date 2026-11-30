import { GRAVITY } from "./physics.ts";

const EVEN = 0.4;
const EVEN_LIMIT = 0.53;
const LAYERED = 2.2;
const SHED_LIMIT = 0.69;
const SLOWED = [0.306, 1.6];
const FLATTER = 0.19;
const BULGIER = 0.37;
const HALVINGS = 48;

type Turned = { mass: number; radius: number; day: number };

export function breakOf(mass: number, radius: number): number {
  return Math.sqrt((GRAVITY * mass) / radius ** 3);
}

export function paceOf({ mass, radius, day }: Turned): number {
  return (2 * Math.PI) / day / breakOf(mass, radius);
}

export function limitOf(turning: number): number {
  const layered = EVEN - turning;
  return Math.min(SHED_LIMIT, EVEN_LIMIT + layered + LAYERED * layered ** 2);
}

export function fullOf(turning: number): number {
  return (limitOf(turning) * turning) / (1 - SLOWED[0]);
}

export function rateOf(store: number, turning: number): number {
  const held = Math.min(Math.max(0, store), fullOf(turning));
  const [most, power] = SLOWED;
  return (held / turning) * (1 - most * (held / fullOf(turning)) ** power);
}

export function storeOf(rate: number, turning: number): number {
  let low = 0;
  let high = fullOf(turning);
  if (rate >= rateOf(high, turning)) {
    return high;
  }
  for (let halving = 0; halving < HALVINGS; halving++) {
    const middle = (low + high) / 2;
    if (rateOf(middle, turning) < rate) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
}

function pressedOf(rate: number, turning: number): number {
  return (rate / limitOf(turning)) ** 4;
}

export function flattenedOf(rate: number, turning: number, love: number): number {
  const held = Math.min(rate, limitOf(turning));
  return ((1 + love) / 2) * held ** 2 * (1 + FLATTER * pressedOf(held, turning));
}

export function bulgedOf(rate: number, turning: number, love: number): number {
  const held = Math.min(rate, limitOf(turning));
  return (love / 3) * held ** 2 * (1 + BULGIER * pressedOf(held, turning));
}
