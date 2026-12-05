import { asLaid, laidOf } from "./laid.ts";
import { type Disk, type Host, SUN } from "./seen.ts";

export function ladderOf(seed: number, host: Host = SUN): Disk {
  return asLaid(laidOf(seed, host), seed);
}
