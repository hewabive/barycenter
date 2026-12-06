import { moduledOf } from "./module.ts";
import { type Disk, type Host, SUN, seenOf, unseen } from "./seen.ts";

export function diskOf(seed: number, host: Host = SUN): Disk {
  const { disk, after } = moduledOf(seed, host);
  return { ...disk, seen: host.looked ? seenOf(after.bodies, seed) : unseen() };
}
