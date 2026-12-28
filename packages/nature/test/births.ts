import assert from "node:assert/strict";
import { GIGAYEAR } from "../src/index.ts";
import { spread } from "./spread.ts";
import { sketched } from "./systems.ts";
import { GIVEN, planFor } from "./world.ts";

const AGES = [0.5, 2, 4, 6, 9, 11];
const SEEDS = [
  ...Array.from({ length: 60 }, (_, at) => at + 1),
  ...Array.from({ length: 30 }, (_, at) => GIVEN.merged + at),
];

export const FIRST = SEEDS.filter((_, at) => at % 2 === 0);
export const REST = SEEDS.filter((_, at) => at % 2 === 1);

export interface Births {
  stars: number;
  bodies: number;
  moved: string[];
}

export function birthsOf(seeds: number[]): Births {
  const found: Births = { stars: 0, bodies: 0, moved: [] };
  for (const seed of seeds) {
    const known = new Map<string, number>();
    const tell = (label: string, drawn: number): boolean => {
      const first = known.get(label);
      known.set(label, first ?? drawn);
      if (first !== undefined && first !== drawn) {
        found.moved.push(`seed ${seed}, ${label}: ${first} and ${drawn}`);
      }
      return first !== undefined;
    };
    for (const age of AGES) {
      const { bodies } = sketched(seed, { ...planFor(seed), age: age * GIGAYEAR });
      for (const { name, seed: own, skewed } of bodies) {
        found.bodies += tell(name, own) ? 1 : 0;
        found.stars += skewed !== null && tell(`axis of ${name}`, skewed.born) ? 1 : 0;
      }
    }
  }
  return found;
}

export async function heldBirths(seeds: number[]): Promise<void> {
  const told = await spread<Births>(new URL(import.meta.url), "birthsOf", seeds, 3);
  assert.deepEqual(
    told.flatMap(({ moved }) => moved),
    [],
  );
  const stars = told.reduce((sum, each) => sum + each.stars, 0);
  const bodies = told.reduce((sum, each) => sum + each.bodies, 0);
  assert.ok(stars > 150 && bodies > 1500, `${stars} stars and ${bodies} bodies read again`);
}
