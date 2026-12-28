import { readFileSync } from "node:fs";
import type { Body, Sketch } from "../src/index.ts";
import { GIGAYEAR } from "../src/physics.ts";
import { tracedSystem } from "../src/system.ts";
import { PICKS, type Pick, type Picked } from "./picks.ts";
import { keyOf, sketched } from "./systems.ts";

export const EXAMPLES = new URL("examples.json", import.meta.url);

export type Entry = [seed: number, name: string] | [seed: number, name: string, moments: number[]];

export type Listed = Entry[];

export interface Kept {
  head: string;
  picks: Record<string, Listed>;
}

export interface Example {
  seed: number;
  name: string;
  body: Body;
  system: Sketch;
  label: string;
  moments: number[];
}

export type Told = [name: string, rung: number, moments: number[] | null];

export type Found = Record<string, Told[]>;

export interface Taker {
  listed: Listed;
  offer: (seed: number, found: Told[]) => void;
  full: () => boolean;
  lacking: () => number[];
}

export const PICKED = Object.keys(PICKS) as Picked[];

function rungIn(pick: Pick, body: Body, system: Sketch, seed: number): number | null {
  if (!pick.where(body, system, seed)) {
    return null;
  }
  const rung = pick.rungOf?.(body) ?? 0;
  return Number.isInteger(rung) && rung >= 0 && rung < (pick.rungs ?? 1) ? rung : null;
}

function toldOf(pick: Pick, body: Body, system: Sketch, seed: number): Told | null {
  const rung = rungIn(pick, body, system, seed);
  if (rung === null) {
    return null;
  }
  const moments = pick.momentsOf?.(body, system, seed).map((moment) => moment / GIGAYEAR) ?? null;
  return [body.name, rung, moments];
}

export function foundIn(key: string, seed: number): Found {
  const picks = PICKED.filter((picked) => keyOf(PICKS[picked].plan) === key);
  const system = tracedSystem(seed, PICKS[picks[0]].plan);
  return Object.fromEntries(
    picks
      .filter((picked) => seed <= PICKS[picked].most)
      .map((picked) => [picked, toldIn(PICKS[picked], system, seed)]),
  );
}

export function toldIn(pick: Pick, system: Sketch, seed: number): Told[] {
  const { offer, full } = takerOf(pick);
  const found: Told[] = [];
  for (const body of system.bodies) {
    if (full()) {
      break;
    }
    const told = toldOf(pick, body, system, seed);
    if (told !== null) {
      found.push(told);
      offer(seed, [told]);
    }
  }
  return found;
}

export function takerOf(pick: Pick): Taker {
  const listed: Listed = [];
  const taken = new Array<number>(pick.rungs ?? 1).fill(0);
  return {
    listed,
    offer: (seed, found) => {
      for (const [name, rung, moments] of found) {
        if (taken[rung] < pick.count) {
          taken[rung] += 1;
          listed.push(moments === null ? [seed, name] : [seed, name, moments]);
        }
      }
    },
    full: () => taken.every((count) => count === pick.count),
    lacking: () => taken.map((count) => pick.count - count),
  };
}

let kept: Kept | null = null;

export function keptNow(): Kept {
  kept ??= JSON.parse(readFileSync(EXAMPLES, "utf8")) as Kept;
  return kept;
}

export function examplesOf(picked: Picked): Example[] {
  const pick: Pick = PICKS[picked];
  const listed = keptNow().picks[picked];
  const told = "run pnpm examples --write";
  if (listed === undefined) {
    throw new Error(`${picked} has no examples: ${told}`);
  }
  const taker = takerOf(pick);
  const examples = listed.map(([seed, name, kept]) => {
    const system = sketched(seed, pick.plan);
    const body = system.bodies.find((each) => each.name === name);
    const label = `seed ${seed}, ${name}`;
    const found = body === undefined ? null : toldOf(pick, body, system, seed);
    if (body === undefined || found === null) {
      throw new Error(`${label} is no longer one that ${picked} picks: ${told}`);
    }
    if (JSON.stringify(found[2] ?? undefined) !== JSON.stringify(kept)) {
      throw new Error(`${label} is no longer at the moments of ${picked}: ${told}`);
    }
    taker.offer(seed, [found]);
    const moments = pick.momentsOf?.(body, system, seed) ?? [];
    return { seed, name, body, system, label, moments };
  });
  if (!taker.full() || taker.listed.length !== listed.length) {
    throw new Error(`${picked} lists ${listed.length}, not ${pick.count} of each rung: ${told}`);
  }
  return examples;
}

export function todosOn(labels: string[], todos: Record<string, string>) {
  const lost = Object.keys(todos).filter((label) => !labels.includes(label));
  if (lost.length > 0) {
    throw new Error(`${lost.join("; ")} has a todo and is no entry: look for its fault, verify.md`);
  }
  return (label: string): string | undefined => todos[label];
}
