import type { Detailed } from "../census/counted.ts";
import { summed, type Tally } from "../census/rows.ts";
import type { Found } from "../census/turned.ts";
import type { Life } from "./lives.ts";

export interface Share {
  at: number;
  of: number;
}

export interface Laid {
  tally: Tally;
  found: Found[];
  lives: Life[];
  detailed: Detailed[];
  ended: number[];
  red: string[];
}

export interface Shared extends Share, Laid {
  head: string;
}

export interface Gathered extends Laid {
  whole: boolean;
}

export function gatheredOf(shares: Shared[], head: string): Gathered {
  const of = shares[0]?.of ?? 0;
  if (shares.some((share) => share.head !== head)) {
    throw new Error("A share was counted by other code or for another sheet.");
  }
  const held = new Set(shares.map(({ at }) => at));
  if (of === 0 || held.size !== shares.length || shares.some((share) => share.of !== of)) {
    throw new Error("The shares are not those of 0 to n - 1 of one n, each once.");
  }
  const missing = Array.from({ length: of }, (_, at) => at).filter((at) => !held.has(at));
  const placed = [...shares].sort((one, two) => one.at - two.at);
  return {
    tally: summed(placed.map(({ tally }) => tally)),
    found: placed.flatMap(({ found }) => found),
    lives: placed.flatMap(({ lives }) => lives),
    detailed: placed.flatMap(({ detailed }) => detailed),
    ended: placed.flatMap(({ ended }) => ended),
    red: [
      ...(missing.length === 0 ? [] : [`Of ${of} shares ${missing.join(", ")} are missing.`]),
      ...placed.flatMap(({ at, red }) => red.map((why) => `Share ${at} of ${of} is red: ${why}`)),
    ],
    whole: missing.length === 0,
  };
}
