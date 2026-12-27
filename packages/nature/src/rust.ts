import { spellsOf } from "./glacials.ts";
import { diffusedWater } from "./outflow.ts";
import { EARTH_OXYGEN, gravityOf, ROCK_MELT, THICK_AIR } from "./physics.ts";
import * as Real from "./real.ts";
import { upperAir } from "./trap.ts";
import { GASES, type Physics, type Surface } from "./types.ts";

const DUST_GRAIN = 1.5e-6;
const DUST_DENSE = 2900;
const DUST_OXIDE = 0.185;
const DUST_SCATTERS = 0.877;
const OXIDE_WEIGHT = 0.159688;
const STEAM_WEIGHT = 0.018015;
const RUST_FROM = 1e-6;
const RUST_FULL = 3e-3;
const GROUND_TAKES = 1.8e-12;
const TAKEN_AIR: [least: number, most: number] = [100, 5000];
const STEADY_DIOXIDE = [
  { heat: 185.7, air: 170 },
  { heat: 195.7, air: 770 },
  { heat: 210.7, air: 4800 },
  { heat: 240, air: 70_000 },
];

export const COAT_OXYGEN = ((4 / 3) * DUST_GRAIN * DUST_DENSE * DUST_OXIDE) / OXIDE_WEIGHT / 2;

const HIDING = 4 * Math.sqrt(1 - DUST_SCATTERS);
const RUST_DECADES = Real.log10(RUST_FULL / RUST_FROM);
const OXYGEN = GASES.indexOf("oxygen");
const WATER = GASES.indexOf("water");
const DIOXIDE = GASES.indexOf("carbon dioxide");

export function rustedUnder(oxygen: number): number {
  if (!(oxygen > RUST_FROM * EARTH_OXYGEN)) {
    return 0;
  }
  return Math.min(1, Real.log10(oxygen / EARTH_OXYGEN / RUST_FROM) / RUST_DECADES);
}

function steadyDioxide(heat: number): number {
  const at = STEADY_DIOXIDE.findIndex((knot) => heat <= knot.heat);
  if (at < 1) {
    return 0;
  }
  const [cold, warm] = [STEADY_DIOXIDE[at - 1], STEADY_DIOXIDE[at]];
  const along = (heat - cold.heat) / (warm.heat - cold.heat);
  return cold.air * Real.pow(warm.air / cold.air, along);
}

function takenOxygen({ air, gases, heat }: Surface): number {
  const [least, most] = TAKEN_AIR;
  const tried = air >= least && air <= Math.min(most, steadyDioxide(heat));
  const broken = gases !== undefined && gases[DIOXIDE] > 0.5 && gases[WATER] > 0;
  return tried && broken ? GROUND_TAKES : 0;
}

function steamedOxygen({ air, gases, heat }: Surface, pull: number): number {
  if (gases === undefined || !(air > 0) || air >= THICK_AIR || !(gases[WATER] < 1)) {
    return 0;
  }
  const partials = gases.map((share) => share * air);
  const upper = upperAir({ ground: heat, gases: partials, wet: false });
  return diffusedWater(pull, upper) / STEAM_WEIGHT / 2;
}

export function leftOxygen(surface: Surface, pull: number): number {
  return Math.max(takenOxygen(surface), steamedOxygen(surface, pull));
}

export function rustOf({ air, mass, radius, vent }: Physics): number {
  if (!(air > 0) || vent === undefined) {
    return 0;
  }
  const pull = gravityOf(mass, radius);
  const face = 4 * Math.PI * radius * radius;
  let gained = 0;
  let aired = 0;
  vent.past.forEach((step, at) => {
    if (step.heat >= ROCK_MELT) {
      gained = 0;
      aired = 0;
      return;
    }
    const span = at === 0 ? 0 : step.since - vent.past[at - 1].since;
    const paid = (step.reducing ?? 0) / 2 / face;
    const left = spellsOf(step).reduce(
      (sum, { share, step }) => sum + share * Math.max(0, leftOxygen(step, pull) - paid),
      0,
    );
    gained += left * span;
    aired = Math.max(aired, rustedUnder((step.gases?.[OXYGEN] ?? 0) * step.air));
  });
  return 1 - (1 - aired) * Real.exp((-HIDING * gained) / COAT_OXYGEN);
}
