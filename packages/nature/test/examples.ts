import { readFileSync } from "node:fs";
import { type Body, type Plan, type Sketch, sketchSystem } from "../src/index.ts";
import { PICKS, type Pick, type Picked } from "./picks.ts";
import { sketched } from "./systems.ts";

export const EXAMPLES = new URL("examples.json", import.meta.url);

export type Listed = [seed: number, name: string][];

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
}

export type Found = Record<string, [name: string, rung: number][]>;

export interface Taker {
  listed: Listed;
  offer: (seed: number, found: [name: string, rung: number][]) => void;
  full: () => boolean;
  lacking: () => number[];
}

export const PICKED = Object.keys(PICKS) as Picked[];

export function keyOf(plan: Plan): string {
  return `${plan.star} ${plan.age} ${plan.detail ?? 1} ${plan.layout ?? "process"}`;
}

function rungIn(pick: Pick, body: Body, system: Sketch): number | null {
  if (!pick.where(body, system)) {
    return null;
  }
  const rung = pick.rungOf?.(body) ?? 0;
  return Number.isInteger(rung) && rung >= 0 && rung < (pick.rungs ?? 1) ? rung : null;
}

export function foundIn(key: string, seed: number): Found {
  const picks = PICKED.filter((picked) => keyOf(PICKS[picked].plan) === key);
  const system = sketchSystem(seed, PICKS[picks[0]].plan);
  return Object.fromEntries(
    picks
      .filter((picked) => seed <= PICKS[picked].most)
      .map((picked) => [
        picked,
        system.bodies.flatMap((body): [string, number][] => {
          const rung = rungIn(PICKS[picked], body, system);
          return rung === null ? [] : [[body.name, rung]];
        }),
      ]),
  );
}

export function takerOf(pick: Pick): Taker {
  const listed: Listed = [];
  const taken = new Array<number>(pick.rungs ?? 1).fill(0);
  return {
    listed,
    offer: (seed, found) => {
      for (const [name, rung] of found) {
        if (taken[rung] < pick.count) {
          taken[rung] += 1;
          listed.push([seed, name]);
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
  const examples = listed.map(([seed, name]) => {
    const system = sketched(seed, pick.plan);
    const body = system.bodies.find((each) => each.name === name);
    const label = `seed ${seed}, ${name}`;
    const rung = body === undefined ? null : rungIn(pick, body, system);
    if (body === undefined || rung === null) {
      throw new Error(`${label} is no longer one that ${picked} picks: ${told}`);
    }
    taker.offer(seed, [[name, rung]]);
    return { seed, name, body, system, label };
  });
  if (!taker.full() || taker.listed.length !== listed.length) {
    throw new Error(`${picked} lists ${listed.length}, not ${pick.count} of each rung: ${told}`);
  }
  return examples;
}
