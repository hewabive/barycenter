import type { Settled } from "../src/history.ts";
import { type Grown, grownOf, moduledOf } from "./module.ts";
import { type Disk, type Host, SUN, seenOf, unseen } from "./seen.ts";

export interface Made {
  disk: Disk;
  settled: Settled[];
}

export function madeOf(seed: number, host: Host = SUN, grown?: Grown): Made {
  const { disk, after, settled } = moduledOf(seed, host, grown);
  const seen = host.looked ? seenOf(after.bodies, seed) : unseen();
  return { disk: { ...disk, seen }, settled };
}

export function growthOnce(seed: number, host: Host): () => Grown {
  let grown: Grown | undefined;
  return () => {
    grown ??= grownOf(seed, host);
    return grown;
  };
}

export const diskOf = (seed: number, host: Host = SUN): Disk => madeOf(seed, host).disk;
