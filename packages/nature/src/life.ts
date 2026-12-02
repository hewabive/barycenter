import type { Lot } from "./lots.ts";
import type { Living } from "./types.ts";

export function livingOf(_lot: Pick<Lot, "origin">): Living {
  return () => null;
}
