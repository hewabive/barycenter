import { type LaidFrom, sketchSystem } from "../src/index.ts";
import { flawsCount, flawsEmpty, YOUNG_SYSTEMS, youngOf } from "./flaws.ts";
import { countedInto, emptyTally, summed, type Tally } from "./rows.ts";

export interface Counted {
  tally: Tally;
  flaws: string[];
}

export function countedOf(seed: number, at: number, layout: LaidFrom): Counted {
  const system = sketchSystem(seed, { star: null, layout });
  const tally = emptyTally();
  const flaws: string[] = [];
  countedInto(system, seed, tally);
  if (layout === "process") {
    Object.assign(tally, flawsEmpty());
    flawsCount(system, seed, "own", tally, flaws);
    if (at < YOUNG_SYSTEMS) {
      flawsCount(youngOf(seed), seed, "young", tally, flaws);
    }
  }
  return { tally, flaws };
}

export function countedAll(parts: Counted[]): Counted {
  return {
    tally: summed(parts.map(({ tally }) => tally)),
    flaws: parts.flatMap(({ flaws }) => flaws),
  };
}
