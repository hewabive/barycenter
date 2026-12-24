import { brewAt, EARTH_CHARGE, SOLUBLE } from "./limestone.ts";
import * as Real from "./real.ts";
import { FREEZING } from "./vapor.ts";

export interface Pool {
  water: number;
  scale: number;
  weight: number;
  lean: number;
  gas: number;
  first: number;
  second: number;
  parted: number;
  charge: number;
  rest: number;
  least: Pooled;
  kept: number;
}

export interface Pooled {
  aloft: number;
  under: number;
}

interface Spread extends Pooled {
  lighter: number;
  sweeter: number;
}

export interface Beside {
  weight: number;
  lean: number;
}

export interface Stuck {
  bound: number;
  power: number;
}

export interface Echo {
  read: number;
  gave: number;
}

export interface Sought {
  near: Echo;
  far: Echo | null;
  last: Echo;
  stood: number;
  reopened?: boolean;
}

const LOOSE: Stuck = { bound: 0, power: 1 };
const SOUREST = 1;
const SWEETEST = Real.pow(10, -10.5);
const POOLED_ROUNDS = 60;
const POOLED_EXACT = 1e-13;
const STRIDE_MOST = 1.6;
const HEADING_MOST = 5;
const HEADING_FLAT = 0.05;

const missOf = ({ read, gave }: Echo): number => gave - read;

function steepOf({ read, gave }: Echo, sought: Sought | null): number {
  return sought === null || read === sought.last.read
    ? 1
    : 1 - (gave - sought.last.gave) / (read - sought.last.read);
}

export function soughtBy(now: Echo, sought: Sought | null): Sought {
  if (sought === null) {
    return { near: now, far: null, last: now, stood: 0 };
  }
  const nearer = (echo: Echo) => missOf(echo) * missOf(sought.near) > 0;
  const stood = nearer(now) === nearer(sought.last) ? sought.stood + 1 : 0;
  return { ...sought, [nearer(now) ? "near" : "far"]: now, last: now, stood };
}

export function headedFrom(now: Echo, sought: Sought | null): number {
  const { near, far, stood } = soughtBy(now, sought);
  const steep = steepOf(now, sought);
  const miss = missOf(now);
  if (far === null) {
    const most = Math.max(Math.abs(miss), HEADING_MOST);
    return now.read + Math.sign(miss) * (steep > 0 ? Math.min(most, Math.abs(miss) / steep) : most);
  }
  const aimed = now.read + miss / steep;
  const [low, high] = near.read < far.read ? [near.read, far.read] : [far.read, near.read];
  if (aimed > low && aimed < high) {
    return aimed;
  }
  const weighed = (echo: Echo) => missOf(echo) * (echo === now ? 1 : Real.pow(0.5, stood));
  return (near.read * weighed(far) - far.read * weighed(near)) / (weighed(far) - weighed(near));
}

export function closedIn(sought: Sought | null, agree: number): boolean {
  return (
    sought !== null && sought.far !== null && Math.abs(sought.near.read - sought.far.read) <= agree
  );
}

export function reopenedBy(now: Echo, sought: Sought | null, agree: number): Sought | null {
  return sought?.reopened !== true && closedIn(sought, agree) && Math.abs(missOf(now)) > agree
    ? { near: now, far: null, last: now, stood: 0, reopened: true }
    : sought;
}

export function agreedWithin(now: Echo, sought: Sought | null, agree: number): boolean {
  const steep = sought === null ? 0 : Math.min(1, steepOf(now, sought));
  return Math.abs(missOf(now)) <= agree * Math.max(HEADING_FLAT, steep);
}

export function pooledOver(
  water: number,
  scale: number,
  heat: number,
  over: number,
  { weight, lean }: Beside,
  charge = EARTH_CHARGE,
): Pool {
  const { water: parted, ...brew } = brewAt(Math.max(FREEZING, heat), charge);
  const stuff = { water, scale, weight, lean, ...brew, parted };
  const { aloft, under } = spreadAt(SWEETEST, { ...stuff, rest: 2 * over * SOLUBLE });
  return {
    ...stuff,
    rest: 2 * over * SOLUBLE,
    least: { aloft, under },
    kept: spreadAt(SWEETEST, { ...stuff, rest: 2 * SOLUBLE }).under,
  };
}

function ownUnder(
  pressure: number,
  { weight, lean }: Pick<Pool, "weight" | "lean">,
): { own: number; reach: number } {
  const less = pressure - weight;
  const reach = Math.sqrt(less * less + 4 * pressure * lean);
  const own = less > 0 ? (less + reach) / 2 : (2 * pressure * lean) / (reach - less);
  return { own, reach };
}

function pressureUnder(aloft: number, { weight, lean, scale }: Pool): number {
  const own = aloft * scale;
  return own > 0 ? (own * (own + weight)) / (own + lean) : 0;
}

function spreadAt(protons: number, pool: Omit<Pool, "least" | "kept">): Spread {
  const { water, scale, weight, lean, gas, first, second, parted, charge, rest } = pool;
  const one = first / protons;
  const two = (one * second) / protons;
  const steep = two * (one + 2 * two);
  const free = parted / protons;
  const met = free - protons - charge;
  const slope = two * met;
  const root = Math.sqrt(slope * slope + 4 * steep * rest);
  const held = slope > 0 ? (2 * rest) / (slope + root) : (root - slope) / (2 * steep);
  if (!(held > 0)) {
    return { aloft: 0, under: 0, lighter: 0, sweeter: 0 };
  }
  const heldTurn =
    (held * (two * (3 * one + 8 * two) * held + two * (2 * met + free + protons))) / root;
  const { own, reach } = ownUnder(held / gas, { weight, lean });
  const ions = 1 + one + two;
  return {
    aloft: own / scale,
    under: water * held * ions,
    lighter: ((own + lean) * heldTurn) / (gas * reach * scale),
    sweeter: water * (heldTurn * ions - held * (one + 2 * two)),
  };
}

function strideOf(protons: number, miss: number, turn: number): number {
  const stride = Math.max(-STRIDE_MOST, Math.min(STRIDE_MOST, miss / turn));
  return Math.max(SWEETEST, Math.min(SOUREST, (protons * (2 - stride)) / (2 + stride)));
}

function unlimedUnder(held: number, { first, second, parted, charge }: Pool): number {
  const once = first * held + parted;
  let protons =
    charge > 0
      ? (once + Math.sqrt(once * once + 8 * charge * first * second * held)) / (2 * charge)
      : (Math.sqrt(charge * charge + 4 * once) - charge) / 2;
  for (let round = 0; round < POOLED_ROUNDS; round++) {
    const one = once / protons;
    const two = (2 * first * second * held) / (protons * protons);
    const met = one + two - protons - charge;
    const size = one + 2 * two + protons;
    if (Math.abs(met) <= POOLED_EXACT * size || (protons <= SWEETEST && met < 0)) {
      break;
    }
    protons = strideOf(protons, -met, size);
  }
  return Math.max(SWEETEST, protons);
}

function unlimedWith(whole: number, pool: Pool, passing: number, { bound, power }: Stuck): Pooled {
  const { water, scale, gas, lean, first, second, parted } = pool;
  let low = 0;
  let high = whole / water;
  let held = high;
  let found: Pooled = pool.least;
  for (let round = 0; round < POOLED_ROUNDS; round++) {
    const protons = unlimedUnder(held, pool);
    const one = first / protons;
    const two = (one * second) / protons;
    const ions = 1 + one + two;
    const met = held * (one + 2 * two);
    const sourer = met / (held * (one + 4 * two) + parted / protons + protons);
    const pressure = held / gas;
    const { own, reach } = ownUnder(pressure, pool);
    const aloft = own / scale;
    const under = water * held * ions;
    const sticking = bound > 0 ? bound * Real.pow(aloft, power) : 0;
    const told = passing * aloft + under + sticking;
    found = { aloft, under };
    if (Math.abs(told / whole - 1) <= POOLED_EXACT) {
      break;
    }
    if (told > whole) {
      high = held;
    } else {
      low = held;
    }
    const lighter = ((own + lean) * pressure) / reach / scale;
    const turn =
      (passing + (power * sticking) / aloft) * lighter +
      under * (1 - (sourer * (one + 2 * two)) / ions);
    const next = held * Real.exp((Real.log(whole / told) * told) / turn);
    held = next > low && next < high ? next : low > 0 ? Math.sqrt(low * high) : high / 16;
  }
  return found;
}

export function pooledWith(
  whole: number,
  pool: Pool,
  passing: number,
  stuck: Stuck = LOOSE,
): Pooled {
  if (!(whole > 0)) {
    return { aloft: 0, under: 0 };
  }
  const { least } = pool;
  const lying = passing * least.aloft + least.under;
  if (whole <= lying) {
    return { aloft: (least.aloft * whole) / lying, under: (least.under * whole) / lying };
  }
  if (!(pool.rest > 0)) {
    return unlimedWith(whole, pool, passing, stuck);
  }
  const { bound, power } = stuck;
  const stuckOf = (aloft: number) => (bound > 0 ? bound * Real.pow(aloft, power) : 0);
  const { water, second, charge, rest } = pool;
  const soaked = whole / water;
  let protons = Math.max(SWEETEST, Math.min(SOUREST, (second * soaked * (soaked - charge)) / rest));
  let found: Pooled = least;
  for (let round = 0; round < POOLED_ROUNDS; round++) {
    const { aloft, under, lighter, sweeter } = spreadAt(protons, pool);
    const sticking = stuckOf(aloft);
    const told = passing * aloft + under + sticking;
    found = { aloft, under };
    if (Math.abs(told / whole - 1) <= POOLED_EXACT) {
      break;
    }
    const miss = (2 * (told - whole)) / (told + whole);
    protons = strideOf(
      protons,
      miss,
      ((passing + (power * sticking) / aloft) * lighter + sweeter) / told,
    );
  }
  return found;
}

export function metBy({ aloft, under }: Pooled, pool: Pool): number {
  const { water, gas, first, second, parted, rest } = pool;
  const held = pressureUnder(aloft, pool) * gas;
  const ions = under / water - held;
  if (!(held > 0) || !(ions > 0)) {
    const bare = rest > 0 ? SWEETEST : unlimedUnder(0, pool);
    return water * (parted / bare - bare);
  }
  const once = first * held;
  const protons = (once + Math.sqrt(once * once + 4 * ions * once * second)) / (2 * ions);
  return water * (ions + (once * second) / (protons * protons) + parted / protons - protons);
}

export function soakedUnder(aloft: number, pool: Pool): number {
  const { water, gas, first, second, parted, charge, rest } = pool;
  const held = pressureUnder(aloft, pool) * gas;
  if (!(held > 0)) {
    return 0;
  }
  if (!(rest > 0)) {
    const protons = unlimedUnder(held, pool);
    return water * held * (1 + first / protons + (first * second) / (protons * protons));
  }
  let protons = Math.sqrt((first * second * held * (first * held - charge)) / rest);
  protons = Math.max(SWEETEST, Math.min(SOUREST, protons));
  let under = 0;
  for (let round = 0; round < POOLED_ROUNDS; round++) {
    const one = first / protons;
    const two = (one * second) / protons;
    const free = parted / protons;
    const met = held * (one + 2 * two) + free - protons - charge;
    const told = two * held * met;
    under = water * held * (1 + one + two);
    if (Math.abs(told / rest - 1) <= POOLED_EXACT || (protons <= SWEETEST && told < rest)) {
      break;
    }
    const turn = 2 + (held * (one + 4 * two) + free + protons) / met;
    protons = strideOf(protons, (-2 * (told - rest)) / (told + rest), turn);
  }
  return under;
}

export function pressedPool(pool: Pool, weight: number): Pool {
  const { water, scale, least, kept } = pool;
  return {
    ...pool,
    water: water * weight,
    scale: scale / weight,
    least: { aloft: least.aloft * weight, under: least.under * weight },
    kept: kept * weight,
  };
}
