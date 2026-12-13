import { mixedOf } from "../src/architecture.ts";
import { createRandom } from "../src/random.ts";
import type { Vector } from "../src/types.ts";

const SIGHT = 7;

export function sightOf(seed: number): Vector {
  const random = createRandom(mixedOf(seed, SIGHT));
  const up = 2 * random.next() - 1;
  const turn = 2 * Math.PI * random.next();
  const across = Math.sqrt(1 - up * up);
  return { x: across * Math.cos(turn), y: up, z: across * Math.sin(turn) };
}
