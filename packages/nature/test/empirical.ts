import { sketchSystem, starborn, type Zoned, zonesOf } from "../src/index.ts";

export interface Made {
  seed: number;
  bodies: number;
  planets: number;
  zones: Zoned[];
}

export function madeOf(seeds: number[]): Made[] {
  return seeds.map((seed) => {
    const system = sketchSystem(seed, { star: null, layout: "empirical" });
    const planets = system.bodies.filter(({ physics }) => !starborn(physics)).length;
    return { seed, bodies: system.bodies.length, planets, zones: zonesOf(system) };
  });
}
