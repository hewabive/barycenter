import { dryOf, MOLAR_GRAMS, MOLAR_HEAT } from "./bands.ts";
import { type Outflow, type Upper, upperOf } from "./outflow.ts";
import { sumOf } from "./physics.ts";
import * as Real from "./real.ts";
import { GASES } from "./types.ts";
import { latentOf, vaporLog, vaporRiseOf, WATER_CRITICAL, waterVapor } from "./vapor.ts";

export interface Lower {
  ground: number;
  gases: number[];
  wet: boolean;
}

export interface Seep {
  air: number;
  held: number;
  taken: (given: number) => number;
  above: (oxygen: number) => Upper;
}

export interface Spell {
  share: number;
  seep: Seep;
}

export const TRAP_HEAT = 145;
const OZONE_TRAP = [
  { oxygen: 6e-8, heat: TRAP_HEAT },
  { oxygen: 7.5e-5, heat: 160.9 },
  { oxygen: 2.1e-4, heat: 179.6 },
  { oxygen: 8.5e-4, heat: 190.9 },
];
const LIT_FROM = 10;
const TRAP_STEPS = 16;
const STEAM_WEIGHT = 0.018015;
const GAS_CONSTANT = 8.314;
const CONDENSED_TURNS = 30;
const SEEP_TURNS = 40;
const SEEP_CLOSE = 1e-6;
const SEEP_ROUNDS = 6;
const SINK_CLOSE = 1e-3;
const SEEP_LEAST = 1e-6;

const WATER = GASES.indexOf("water");
const OXYGEN = GASES.indexOf("oxygen");
const CARBON = GASES.indexOf("carbon dioxide");

export function trapOf(oxygen: number): number {
  const at = OZONE_TRAP.findIndex((knot) => oxygen <= knot.oxygen);
  if (at <= 0) {
    return OZONE_TRAP[at < 0 ? OZONE_TRAP.length - 1 : 0].heat;
  }
  const [less, more] = [OZONE_TRAP[at - 1], OZONE_TRAP[at]];
  const along = Real.log(oxygen / less.oxygen) / Real.log(more.oxygen / less.oxygen);
  return less.heat + along * (more.heat - less.heat);
}

export function upperVapor(
  ground: number,
  trap: number,
  air: number,
  weight: number,
  warmth: number,
): number {
  const ratio = STEAM_WEIGHT / weight;
  const constant = GAS_CONSTANT / weight;
  const shareOf = (dense: number) => dense / (dense + ratio);
  const pressedAt = (heat: number, log: number) =>
    vaporLog(heat) + Real.log1p(ratio / Real.exp(log));
  const slope = (heat: number, log: number) => {
    const dense = Real.exp(log);
    const latent = latentOf(heat);
    const climb = constant * vaporRiseOf(heat) + (dense * latent) / heat - warmth;
    return climb / (dense * latent + constant * heat);
  };
  const lit = Real.log(LIT_FROM);
  let heat = ground;
  let log = Real.log((ratio * waterVapor(ground)) / air);
  let pressed = pressedAt(heat, log);
  if (ground <= trap || pressed <= lit) {
    return shareOf(Real.exp(log));
  }
  const step = (trap - ground) / TRAP_STEPS;
  for (let turn = 0; turn < TRAP_STEPS; turn++) {
    const first = slope(heat, log);
    const second = slope(heat + step / 2, log + (step / 2) * first);
    const third = slope(heat + step / 2, log + (step / 2) * second);
    const fourth = slope(heat + step, log + step * third);
    const next = log + (step / 6) * (first + 2 * second + 2 * third + fourth);
    heat += step;
    const lower = pressedAt(heat, next);
    if (lower < lit) {
      log += ((next - log) * (pressed - lit)) / (pressed - lower);
      break;
    }
    log = next;
    pressed = lower;
  }
  return shareOf(Real.exp(log));
}

function condensedAt(ground: number, trap: number, vapor: number, power: number): number {
  let high = Math.min(ground, WATER_CRITICAL[0]);
  let low = trap;
  const over = (heat: number) => vaporLog(heat) - vapor - power * Real.log(heat / ground);
  if (over(low) > 0) {
    return low;
  }
  if (over(high) <= 0) {
    return high;
  }
  for (let turn = 0; turn < CONDENSED_TURNS; turn++) {
    const middle = (low + high) / 2;
    if (over(middle) > 0) {
      high = middle;
    } else {
      low = middle;
    }
  }
  return (low + high) / 2;
}

export function upperAir({ ground, gases, wet }: Lower): Upper {
  const air = sumOf(gases) - gases[WATER];
  if (!(air > 0)) {
    return upperOf(1, 0, 0, 0);
  }
  const { weight, warmth } = dryOf(gases);
  if (weight <= STEAM_WEIGHT) {
    return upperOf(0, 0, 0, 0);
  }
  const moles = air / weight / 1000;
  const shareOf = (index: number) => gases[index] / MOLAR_GRAMS[index] / moles;
  const oxygen = shareOf(OXYGEN);
  const carbon = shareOf(CARBON);
  const trap = trapOf(oxygen);
  const led = (share: number) => {
    const dry = 1 - share;
    return upperOf(share, dry * oxygen, dry * Math.max(0, 1 - oxygen - carbon), dry * carbon);
  };
  if (wet && ground < WATER_CRITICAL[0]) {
    return led(upperVapor(ground, trap, air, weight, warmth));
  }
  const steam = shareOf(WATER);
  if (!(steam > 0)) {
    return led(0);
  }
  const power = ((warmth * weight) / GAS_CONSTANT + steam * MOLAR_HEAT[WATER]) / (1 + steam);
  const partial = (air + gases[WATER]) / (1 + steam);
  const cloud = condensedAt(ground, trap, Real.log(steam * partial), power);
  return led(
    cloud <= trap
      ? steam / (1 + steam)
      : upperVapor(cloud, trap, partial * Real.pow(cloud / ground, power), weight, warmth),
  );
}

export function seepedOf(seep: Seep, flowing: (upper: Upper) => Outflow, span: number): Outflow {
  const { held } = seep;
  const gainOf = (oxygen: number) => flowing(seep.above(oxygen));
  const givenBy = ({ left, water }: Outflow) => left * water;
  const begun = gainOf(held);
  if (!(held > 0) && begun.water <= SEEP_LEAST * seep.air) {
    return begun;
  }
  const settledFor = (taken: number): Outflow => {
    const rest = held - taken * span;
    const led = rest + givenBy(begun);
    let low = led < held ? Math.max(0, rest) : Math.max(held, rest);
    let high = Math.max(held, led);
    let found = low < held ? gainOf(low) : begun;
    if (low < held && rest + givenBy(found) <= low) {
      return found;
    }
    for (let turn = 0; turn < SEEP_TURNS && high - low > SEEP_CLOSE * (high + seep.air); turn++) {
      const middle = (low + high) / 2;
      const tried = gainOf(middle);
      if (middle > rest + givenBy(tried)) {
        high = middle;
      } else {
        low = middle;
        found = tried;
      }
    }
    return found;
  };
  let found = begun;
  let taken = Number.NaN;
  for (let round = 0; round < SEEP_ROUNDS; round++) {
    const now = seep.taken(givenBy(found));
    if (now === taken || Math.abs(now - taken) <= SINK_CLOSE * now) {
      break;
    }
    taken = now;
    found = settledFor(taken);
  }
  return found;
}

export function seepedThrough(
  spells: Spell[],
  flowing: (upper: Upper) => Outflow,
  span: number,
): Outflow {
  const flows = spells.map(({ share, seep }) => ({ share, flow: seepedOf(seep, flowing, span) }));
  const meanOf = (told: (flow: Outflow) => number) =>
    flows.reduce((sum, { share, flow }) => sum + share * told(flow), 0);
  const water = meanOf((flow) => flow.water);
  return {
    water,
    left: water > 0 ? meanOf((flow) => flow.left * flow.water) / water : 0,
    lifted: meanOf((flow) => flow.lifted),
    carried: {
      oxygen: meanOf(({ carried }) => carried.oxygen),
      nitrogen: meanOf(({ carried }) => carried.nitrogen),
      carbon: meanOf(({ carried }) => carried.carbon),
    },
  };
}
