import type { Lot } from "./lots.ts";
import { EARTH_MOLES, type Methane } from "./methane.ts";
import { EARTH_LIGHT, EARTH_RADIUS, GIGAYEAR, planckShare, SUN_HEAT, YEAR } from "./physics.ts";
import { createRandom, type Random } from "./random.ts";
import type { Lived } from "./redox.ts";
import type { Bands, Biota, Ending, Lineage, Living, Planted, Surface } from "./types.ts";

export const HOTTEST_LIFE = 395;
export const RATE_LEAST = 1e-3;
export const RATE_MOST = 1e3;
export const LIGHT_LEAST = 2e-3;
export const LIGHT_MOST = 2e3;
export const MAKING_NOW = 3.75e15 / YEAR;
export const MAKING_BURIED = 1e13 / 3.75e15;
export const MAKING_SEA = 0.71;
export const PASTEUR = 1.36e19;
export const METHANOTROPHS = 2.73e17;
const LIGHT_SALT = 0x6c1f3a95;
const SEEN_FROM = 4e-7;
const SEEN_TO = 7e-7;
const SEEN_SLICES = 12;
const EARTH_FACE = 4 * Math.PI * EARTH_RADIUS ** 2;

const ANOXIC: Biota = {
  methane: 0,
  eating: true,
  making: 0,
  oxygen: 0,
  weathering: 1,
  ground: null,
};

export interface Chance {
  rate: number;
  waits: Random;
}

export function windowOf(step: Pick<Bands, "open" | "wet" | "cold">): boolean {
  return step.open + step.wet > 0 && step.cold < HOTTEST_LIFE;
}

export function endOf(step: Pick<Bands, "open" | "wet" | "flooded" | "cold">): Ending | null {
  if (step.cold >= HOTTEST_LIFE) {
    return "hot";
  }
  return step.open + step.wet > 0 || step.flooded > 0 ? null : "dry";
}

export function chanceOf(seed: number): Chance {
  const waits = createRandom(seed);
  const decades = Math.log10(RATE_MOST / RATE_LEAST) * waits.next();
  return { rate: (RATE_LEAST * 10 ** decades) / GIGAYEAR, waits };
}

const waitOf = (waits: Random) => -Math.log(1 - waits.next());

export function lightOf(seed: number): Chance {
  const waits = createRandom((seed ^ LIGHT_SALT) >>> 0);
  const decades = Math.log10(LIGHT_MOST / LIGHT_LEAST) * waits.next();
  return { rate: (LIGHT_LEAST * 10 ** decades) / GIGAYEAR, waits };
}

export function originOf(
  past: readonly Surface[],
  until: number,
  chance: Chance,
  light: Chance | null = null,
): Lineage {
  const { rate, waits } = chance;
  let need = waitOf(waits);
  let gathered = 0;
  let onset: number | null = null;
  const lineage: Lineage = {
    since: null,
    ended: null,
    cause: null,
    origins: 0,
    window: 0,
    oxygenic: null,
  };
  for (let at = 0; at < past.length && past[at].since <= until; at++) {
    const step = past[at];
    const cause = lineage.since === null ? null : endOf(step);
    if (cause !== null) {
      Object.assign(lineage, { since: null, ended: step.since, cause });
      need = waitOf(waits);
      gathered = 0;
      onset = null;
    }
    if (!windowOf(step)) {
      continue;
    }
    const span = Math.max(0, Math.min(past[at + 1]?.since ?? until, until) - step.since);
    lineage.window += span;
    if (lineage.since === null) {
      const left = (need - gathered) / rate;
      if (left <= span) {
        lineage.since = step.since + left;
        lineage.origins += 1;
        onset = light === null ? null : lineage.since + waitOf(light.waits) / light.rate;
      } else {
        gathered += rate * span;
      }
    }
  }
  lineage.oxygenic = lineage.since !== null && onset !== null && onset <= until ? onset : null;
  return lineage;
}

export function plantedOf(past: readonly Surface[], until: number, planted: Planted): Lineage {
  const lineage: Lineage = {
    since: null,
    ended: null,
    cause: null,
    origins: 0,
    window: 0,
    oxygenic: null,
  };
  for (let at = 0; at < past.length && past[at].since <= until; at++) {
    const step = past[at];
    const next = Math.min(past[at + 1]?.since ?? until, until);
    const cause = lineage.since === null ? null : endOf(step);
    if (cause !== null) {
      Object.assign(lineage, { since: null, ended: step.since, cause });
    }
    if (windowOf(step)) {
      lineage.window += Math.max(0, next - step.since);
    }
    if (lineage.origins === 0 && planted.since <= next) {
      lineage.since = Math.max(planted.since, step.since);
      lineage.origins = 1;
    }
  }
  const { since } = lineage;
  lineage.oxygenic =
    since !== null && planted.oxygenic <= until ? Math.max(planted.oxygenic, since) : null;
  return lineage;
}

export function lineageOf(
  lot: Pick<Lot, "origin" | "planted">,
  past: readonly Surface[],
  until: number,
): Lineage {
  return lot.planted === undefined
    ? originOf(past, until, chanceOf(lot.origin), lightOf(lot.origin))
    : plantedOf(past, until, lot.planted);
}

function seenOf(heat: number): number {
  let seen = 0;
  for (let slice = 0; slice < SEEN_SLICES; slice++) {
    const from = SEEN_FROM + ((SEEN_TO - SEEN_FROM) * slice) / SEEN_SLICES;
    const to = from + (SEEN_TO - SEEN_FROM) / SEEN_SLICES;
    seen += planckShare(heat, from, to) * (from + to);
  }
  return seen;
}

const SUN_SEEN = EARTH_LIGHT * seenOf(SUN_HEAT);

export function makingOf(step: Pick<Surface, "wet" | "light" | "hue">): number {
  const { light = 0, hue = 0 } = step;
  const seen = hue > 0 ? (light * seenOf(hue)) / SUN_SEEN : 0;
  return ((MAKING_NOW / EARTH_FACE) * step.wet * seen) / MAKING_SEA;
}

export function breathingOf(step: Pick<Surface, "wet" | "light" | "hue">): Biota {
  return { ...ANOXIC, making: makingOf(step) };
}

export function omegaOf(share: number): number {
  const oxygen = share * EARTH_MOLES;
  return (PASTEUR / (PASTEUR + oxygen)) * (METHANOTROPHS / (METHANOTROPHS + oxygen));
}

export function livedOf(
  making: number,
  reducing: number,
  organic: number,
  buried: number,
  omega: number,
  heldOf: (flux: number, again: number) => Pick<Methane, "freed" | "taking">,
): Lived {
  const fed = making + reducing;
  const flux = 0.5 * omega * ((1 - buried) * fed + organic);
  const again = 0.25 * omega * (1 - buried);
  const held = heldOf(flux, again);
  const decaying = (1 - buried) * (fed + 0.5 * held.freed) + organic;
  return {
    rate: making - (1 - omega) * decaying - held.taking,
    omega,
    flux,
    again,
    buried,
    fed,
    burning: held.taking,
  };
}

export function livingOf(lot: Pick<Lot, "origin" | "planted">): Living {
  return (time, past) => {
    const lineage = lineageOf(lot, past, time);
    if (lineage.since === null) {
      return null;
    }
    const last = past[past.length - 1];
    return lineage.oxygenic === null || last === undefined ? ANOXIC : breathingOf(last);
  };
}
