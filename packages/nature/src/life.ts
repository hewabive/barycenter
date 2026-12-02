import type { Lot } from "./lots.ts";
import { GIGAYEAR } from "./physics.ts";
import { createRandom, type Random } from "./random.ts";
import type { Bands, Biota, Ending, Lineage, Living, Surface } from "./types.ts";

export const HOTTEST_LIFE = 395;
export const RATE_LEAST = 1e-3;
export const RATE_MOST = 1e3;

const ANOXIC: Biota = { methane: 0, eating: true, oxygen: 0, weathering: 1, ground: null };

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

export function originOf(past: readonly Surface[], until: number, chance: Chance): Lineage {
  const { rate, waits } = chance;
  let need = waitOf(waits);
  let gathered = 0;
  const lineage: Lineage = { since: null, ended: null, cause: null, origins: 0, window: 0 };
  for (let at = 0; at < past.length && past[at].since <= until; at++) {
    const step = past[at];
    const cause = lineage.since === null ? null : endOf(step);
    if (cause !== null) {
      Object.assign(lineage, { since: null, ended: step.since, cause });
      need = waitOf(waits);
      gathered = 0;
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
      } else {
        gathered += rate * span;
      }
    }
  }
  return lineage;
}

export function lineageOf(
  lot: Pick<Lot, "origin">,
  past: readonly Surface[],
  until: number,
): Lineage {
  return originOf(past, until, chanceOf(lot.origin));
}

export function livingOf(lot: Pick<Lot, "origin">): Living {
  return (time, past) => (lineageOf(lot, past, time).since === null ? null : ANOXIC);
}
