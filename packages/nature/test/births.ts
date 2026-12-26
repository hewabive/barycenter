import { GIGAYEAR } from "../src/index.ts";
import { sketched } from "./systems.ts";
import { planFor } from "./world.ts";

const AGES = [0.5, 2, 4, 6, 9, 11];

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
