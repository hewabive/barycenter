import { CARBON_KEPT } from "./carbon.ts";
import * as Real from "./real.ts";

export interface Mix {
  damp: number;
  metal: number;
  carbon: number;
  nitrogen: number;
}

export type Laid = "whole" | "ice" | "rock";
export type Birth = Laid | "debris";

export const MOON_KEPT = { water: 0.025, carbon: 9e-4, nitrogen: 0.05, metal: 0.015 };
export const WHOLE_LEAST = 0.01;

interface Parts {
  water: number;
  metal: number;
  rock: number;
}

export function partsOf({ damp, metal }: Pick<Mix, "damp" | "metal">): Parts {
  return { water: damp, metal: (1 - damp) * metal, rock: (1 - damp) * (1 - metal) };
}

function mixOf({ water, metal, rock }: Parts): Pick<Mix, "damp" | "metal"> {
  return { damp: water, metal: metal / (metal + rock) };
}

export function heldBy({ damp, carbon, nitrogen }: Mix): { carbon: number; nitrogen: number } {
  const held = Math.min(CARBON_KEPT, carbon * damp);
  return { carbon: held, nitrogen: nitrogen * held };
}

export function birthOf(beyond: boolean, whole: boolean, share: number): Laid {
  if (whole && share >= WHOLE_LEAST) {
    return "whole";
  }
  return beyond ? "ice" : "rock";
}

export function debrisOf(beyond: boolean): Birth {
  return beyond ? "whole" : "debris";
}

function rockOf(wet: number): number {
  return (1 - MOON_KEPT.metal) / (1 + MOON_KEPT.water * wet);
}

export function moonMix(planet: Mix, birth: Birth): Mix {
  const { damp, metal, carbon, nitrogen } = planet;
  if (birth === "whole") {
    return { damp, metal, carbon, nitrogen };
  }
  if (birth === "ice") {
    return { damp: 1, metal: 0, carbon, nitrogen };
  }
  const parts = partsOf(planet);
  const wet = parts.water / parts.rock;
  const rock =
    birth === "rock" ? rockOf(wet) : (1 - metal) / (1 + (1 - metal) * MOON_KEPT.water * wet);
  const water = MOON_KEPT.water * wet * rock;
  const held = heldBy(planet);
  const part = rock / parts.rock;
  const kept = MOON_KEPT.carbon * held.carbon * part;
  return {
    ...mixOf({ water, metal: 1 - water - rock, rock }),
    carbon: water > 0 ? kept / water : carbon,
    nitrogen: kept > 0 ? (MOON_KEPT.nitrogen * held.nitrogen * part) / kept : nitrogen,
  };
}

export function planetMix(delivered: Mix, share: number, birth: Laid): Mix {
  const { carbon, nitrogen } = delivered;
  const { water, metal, rock } = partsOf(delivered);
  const whole = 1 + share;
  if (birth === "whole") {
    return delivered;
  }
  if (birth === "ice") {
    const left = { water: whole * water - share, metal: whole * metal, rock: whole * rock };
    return { ...mixOf(left), carbon, nitrogen };
  }
  const { water: kept } = MOON_KEPT;
  const linear = whole * (rock - kept * water) - (1 - kept) * share * (1 - MOON_KEPT.metal);
  const root = Math.sqrt(Real.pow(linear, 2) + 4 * kept * Real.pow(whole, 2) * rock * water);
  const wet = (2 * whole * water) / (linear + root);
  const lost = share * rockOf(wet);
  const left = whole * rock - lost;
  const part = lost / left;
  const ample = heldBy(delivered);
  const given = whole * carbon * water;
  const held = Math.min(CARBON_KEPT, given / (1 + MOON_KEPT.carbon * part));
  return {
    ...mixOf({ water: wet * left, metal: whole * metal - share * MOON_KEPT.metal, rock: left }),
    carbon: wet > 0 ? (given - MOON_KEPT.carbon * part * held) / (wet * left) : carbon,
    nitrogen:
      held > 0 ? (whole * ample.nitrogen) / (1 + MOON_KEPT.nitrogen * part) / held : nitrogen,
  };
}
