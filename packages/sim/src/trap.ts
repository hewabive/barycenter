import { MOLAR_GRAMS, MOLAR_HEAT } from "./bands.ts";
import { EARTH_AIR } from "./physics.ts";
import { GASES } from "./types.ts";
import { latentOf, vaporLog, WATER_CRITICAL, waterVapor } from "./vapor.ts";

export interface Drier {
  ground: number;
  gases: number[];
  wet: boolean;
  pull: number;
}

export interface Seep {
  air: number;
  held: number;
  taken: () => number;
  molten: boolean;
  lost: (oxygen: number) => number;
}

export interface Seeped {
  water: number;
  left: number;
}

const TRAP_HEAT = 145;
const OZONE_HEAT = 210;
const OZONE_FROM = 3e-3;
const LIT_FROM = 10;
const TRAP_STEPS = 16;
const HOMOPAUSE = 300;
const DIFFUSED = [1.87e-10, 2.072];
const CARBON_DIFFUSED = [9.24e-9, 1.5, 307.9];
const STEAM_WEIGHT = 0.018015;
const GAS_CONSTANT = 8.314;
const AVOGADRO = 6.02214e23;
const BOLTZMANN = 1.380649e-23;
const OXYGEN_IN_WATER = 8 / 9;
const CONDENSED_TURNS = 30;
const SEEP_TURNS = 40;
const SEEP_CLOSE = 1e-6;
const SEEP_LEAST = 1e-6;

const WATER = GASES.indexOf("water");
const OXYGEN = GASES.indexOf("oxygen");
const CARBON = GASES.indexOf("carbon dioxide");

const [AIR_GAIN, AIR_POWER] = DIFFUSED;
const [CARBON_GAIN, CARBON_POWER, CARBON_FALL] = CARBON_DIFFUSED;
const PER_AREA = EARTH_AIR / (BOLTZMANN * HOMOPAUSE);
const AIR_MIXED = AIR_GAIN * HOMOPAUSE ** AIR_POWER * PER_AREA;
const CARBON_MIXED =
  CARBON_GAIN * HOMOPAUSE ** CARBON_POWER * Math.exp(-CARBON_FALL / HOMOPAUSE) * PER_AREA;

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
    vaporLog(heat) + Math.log1p(ratio / Math.exp(log));
  const slope = (heat: number, log: number) => {
    const dense = Math.exp(log);
    const latent = latentOf(heat);
    return ((dense + ratio) / heat - warmth / latent) / (dense + (constant * heat) / latent);
  };
  const lit = Math.log(LIT_FROM);
  let heat = ground;
  let log = Math.log((ratio * waterVapor(ground)) / air);
  let pressed = pressedAt(heat, log);
  if (ground <= trap || pressed <= lit) {
    return shareOf(Math.exp(log));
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
  return shareOf(Math.exp(log));
}

function condensedAt(ground: number, trap: number, vapor: number, power: number): number {
  let high = Math.min(ground, WATER_CRITICAL[0]);
  let low = trap;
  const over = (heat: number) => vaporLog(heat) - vapor - power * Math.log(heat / ground);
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

export function diffusedWater({ ground, gases, wet, pull }: Drier): number {
  let air = 0;
  let moles = 0;
  let heat = 0;
  for (let index = 0; index < gases.length; index++) {
    if (index !== WATER && gases[index] > 0) {
      const molar = gases[index] / MOLAR_GRAMS[index];
      air += gases[index];
      moles += molar;
      heat += molar * MOLAR_HEAT[index];
    }
  }
  if (!(air > 0)) {
    return Number.POSITIVE_INFINITY;
  }
  const weight = air / moles / 1000;
  const heavier = weight - STEAM_WEIGHT;
  if (heavier <= 0) {
    return 0;
  }
  const shareOf = (index: number) => gases[index] / MOLAR_GRAMS[index] / moles;
  const trap = shareOf(OXYGEN) >= OZONE_FROM ? OZONE_HEAT : TRAP_HEAT;
  const warmth = (heat / moles) * (GAS_CONSTANT / weight);
  const carbon = shareOf(CARBON);
  const mixed = carbon * CARBON_MIXED + (1 - carbon) * AIR_MIXED;
  const apart = (heavier * pull) / (GAS_CONSTANT * HOMOPAUSE);
  const led = (share: number) => (mixed * share * apart * STEAM_WEIGHT) / AVOGADRO;
  if (wet) {
    return led(upperVapor(ground, trap, air, weight, warmth));
  }
  const steam = shareOf(WATER);
  if (!(steam > 0)) {
    return 0;
  }
  const power = (heat / moles + steam * MOLAR_HEAT[WATER]) / (1 + steam);
  const partial = (air + gases[WATER]) / (1 + steam);
  const cloud = condensedAt(ground, trap, Math.log(steam * partial), power);
  return led(
    cloud <= trap
      ? steam / (1 + steam)
      : upperVapor(cloud, trap, partial * (cloud / ground) ** power, weight, warmth),
  );
}

export function seepedOf(seep: Seep, most: number, dragged: number, span: number): Seeped {
  const gainOf = (oxygen: number): Seeped => {
    const water = seep.lost(oxygen) * span;
    return water < most ? { water, left: OXYGEN_IN_WATER } : { water: most, left: dragged };
  };
  let found = gainOf(seep.held);
  if (found.water <= SEEP_LEAST * seep.air) {
    return found;
  }
  const rest = seep.held - seep.taken() * span;
  let low = Math.max(seep.held, rest);
  let high = rest + found.left * found.water;
  if (high <= low) {
    return found;
  }
  for (let turn = 0; turn < SEEP_TURNS && high - low > SEEP_CLOSE * (high + seep.air); turn++) {
    const middle = (low + high) / 2;
    const tried = gainOf(middle);
    if (middle > rest + tried.left * tried.water) {
      high = middle;
    } else {
      low = middle;
      found = tried;
    }
  }
  return found;
}
