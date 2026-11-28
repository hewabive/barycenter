import {
  type Body,
  createWorld,
  type Physics,
  type Plan,
  type Sketch,
  sketchSystem,
  starborn,
} from "../src/index.ts";
import { densityOf } from "../src/physics.ts";

export const SEEDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const LATE_SEEDS = [21, 24, 26, 68, 75, 204, 264];

export function sketches(): { label: string; system: Sketch }[] {
  const wild = (seed: number) => ({
    label: `wild seed ${seed}`,
    system: sketchSystem(seed, { settled: false, star: null }),
  });
  return [
    ...SEEDS.flatMap((seed) => [
      { label: `seed ${seed}`, system: createWorld({ seed }).map.system },
      wild(seed),
    ]),
    ...LATE_SEEDS.map(wild),
  ];
}

export function spent(physics: Physics): boolean {
  return starborn(physics) && densityOf(physics.mass, physics.radius) > 1e7;
}

export function sharing(system: Sketch, body: Body): boolean {
  return body.shared !== null || system.bodies.some((other) => other.shared?.with === body.id);
}

const sketchesKept = new Map<string, Sketch>();

export function sketched(seed: number, plan: Plan): Sketch {
  const key = `${seed} ${plan.settled} ${plan.star} ${plan.age}`;
  const known = sketchesKept.get(key);
  if (known !== undefined) {
    return known;
  }
  const made = sketchSystem(seed, plan);
  sketchesKept.set(key, made);
  return made;
}
