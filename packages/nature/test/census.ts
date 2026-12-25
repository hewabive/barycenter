import { surveySystem } from "../src/index.ts";

export function censusOf(seeds: number[]): number[] {
  return seeds.map((seed) => surveySystem(seed, { star: null }).bodies.length);
}
