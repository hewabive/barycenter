import type { LaidFrom, Sketch, Survey } from "../src/index.ts";
import { type Bound, boundText, nearOf, spareOf } from "./bounds.ts";
import {
  CENTRES,
  CLEARED,
  CYCLES,
  LEANS,
  NEIGHBORS,
  OVALS,
  PLACED,
  STIRRED,
} from "./claims/centres.ts";
import { APART, LAMPS, LAVA, LIT, RARE, SWUNG, VARIED } from "./claims/drawn.ts";
import { COINS, MADE } from "./claims/empirical.ts";
import { MIXED } from "./claims/mixes.ts";
import { MOONED, MOONED_LEAST } from "./claims/moons.ts";
import { PRESSED, ROOM, SHRUNK } from "./claims/room.ts";
import { SHARED } from "./claims/shared.ts";
import { SPINS } from "./claims/spins.ts";
import { STARS, WITHIN } from "./claims/stars.ts";
import { ROUNDED } from "./claims/tides.ts";
import type { Tally } from "./rows.ts";

export interface Asked {
  seed: number;
  system: Sketch;
  survey: Survey;
}

export type Tell = (name: string, times?: number) => void;

export interface Told {
  (name: string): number;
  named: (start: string) => [name: string, times: number][];
}

export interface Known {
  beyond: (seed: number) => boolean;
  most: number;
  cause: string;
}

export interface Claim {
  id: string;
  says: string;
  layout: LaidFrom;
  seeds?: [first: number, last: number];
  names?: number[];
  known?: Known;
  todo?: string;
  asks: (asked: Asked, tell: Tell) => void;
  bounds: (told: Told, systems: number) => Bound[];
}

export interface Answered {
  broken: string[];
  known: string[];
}

export interface Unheld {
  told: string[];
  near: string[];
  broken: string[];
  slack: string[];
}

export const CLAIMS: Claim[] = [
  STARS,
  CENTRES,
  LEANS,
  CYCLES,
  ROUNDED,
  SPINS,
  MOONED,
  MOONED_LEAST,
  ROOM,
  PRESSED,
  SHRUNK,
  SHARED,
  NEIGHBORS,
  CLEARED,
  STIRRED,
  PLACED,
  OVALS,
  MIXED,
  VARIED,
  LIT,
  SWUNG,
  LAMPS,
  RARE,
  LAVA,
  APART,
  WITHIN,
  MADE,
  COINS,
];

const KNOWN = "known";

export const CLAIMED = 1500;

const startOf = ({ id }: Claim) => `claim-${id}-`;

function failed(run: () => void): string[] {
  try {
    run();
    return [];
  } catch (error) {
    return [error instanceof Error ? error.message : String(error)];
  }
}

function askedOf({ seeds }: Claim, seed: number): boolean {
  const [first, last] = seeds ?? [1, CLAIMED];
  return seed >= first && seed <= last;
}

export function claimed(
  asked: Asked,
  layout: LaidFrom,
  tally: Tally,
  claims: Claim[] = CLAIMS,
): Answered {
  const answered: Answered = { broken: [], known: [] };
  const { seed } = asked;
  for (const claim of claims.filter((one) => one.layout === layout && askedOf(one, seed))) {
    const start = startOf(claim);
    const tell: Tell = (name, times = 1) => {
      tally[`${start}${name}`] = (tally[`${start}${name}`] ?? 0) + times;
    };
    for (const said of failed(() => claim.asks(asked, tell))) {
      const beyond = claim.known?.beyond(seed) === true;
      tell(KNOWN, beyond ? 1 : 0);
      (beyond ? answered.known : answered.broken).push(`${claim.says}: ${said}`);
    }
  }
  return answered;
}

function toldOf(claim: Claim, tally: Tally): Told {
  const start = startOf(claim);
  const named = (after: string): [string, number][] =>
    Object.entries(tally)
      .filter(([key]) => key.startsWith(`${start}${after}`))
      .map(([key, times]) => [key.slice(start.length + after.length), times]);
  return Object.assign((name: string) => tally[`${start}${name}`] ?? 0, { named });
}

export function countsTold(tally: Tally, layout: LaidFrom, claims: Claim[] = CLAIMS): string[] {
  return claims
    .filter((one) => one.layout === layout)
    .flatMap((claim) =>
      claim
        .bounds(toldOf(claim, tally), CLAIMED)
        .map((bound) => `${claim.says}: ${boundText(bound)}`),
    );
}

export function claimsUnheld(
  tally: Tally,
  layout: LaidFrom,
  claims: Claim[] = CLAIMS,
  ended: number[] = [],
): Unheld {
  const unheld: Unheld = { told: [], near: [], broken: [], slack: [] };
  for (const claim of claims.filter((one) => one.layout === layout)) {
    const { says, known, todo, names = [] } = claim;
    const told = toldOf(claim, tally);
    const bounds = claim.bounds(told, CLAIMED - ended.length);
    const out = bounds.filter((bound) => spareOf(bound) < 0);
    const farthest = Math.min(...bounds.map(spareOf));
    for (const bound of bounds) {
      const turns = todo === undefined || out.length === 0 || spareOf(bound) === farthest;
      const near = turns && nearOf(bound) ? unheld.near : unheld.told;
      const kept = todo === undefined && out.includes(bound) ? unheld.broken : near;
      kept.push(`${says}: ${boundText(bound)}`);
    }
    for (const seed of names.filter((one) => ended.includes(one))) {
      unheld.broken.push(`${says}: it names seed ${seed}, which was ended as over its time`);
    }
    if (todo !== undefined && out.length === 0) {
      unheld.broken.push(`${says}: it holds, so its todo has to go: ${todo}`);
    }
    const [count, most] = [told(KNOWN), known?.most ?? 0];
    if (count > most) {
      unheld.broken.push(`${says}: ${count} systems beyond its seeds break it, ${most} held`);
    } else if (count < most) {
      unheld.slack.push(`${says}: ${count} systems beyond its seeds break it, ${most} held`);
    }
  }
  return unheld;
}
