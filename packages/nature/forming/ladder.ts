import { asLaid, laidOf } from "./laid.ts";
import type { Disk } from "./seen.ts";

export function ladderOf(seed: number): Disk {
  return asLaid(laidOf(seed), seed);
}
