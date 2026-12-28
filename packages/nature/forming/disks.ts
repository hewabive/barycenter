import type { Settled } from "../src/history.ts";
import { moduledOf } from "./module.ts";
import { type Disk, type Host, SUN, seenOf, unseen } from "./seen.ts";

export interface Made {
  disk: Disk;
  settled: Settled[];
}

export function madeOf(seed: number, host: Host = SUN): Made {
  const { disk, after, settled } = moduledOf(seed, host);
  const seen = host.looked ? seenOf(after.bodies, seed) : unseen();
  return { disk: { ...disk, seen }, settled };
}

export const diskOf = (seed: number, host: Host = SUN): Disk => madeOf(seed, host).disk;
