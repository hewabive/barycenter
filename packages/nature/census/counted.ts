import { classOf, type LaidFrom, missesOf, sketchSystem, starborn, wrapped } from "../src/index.ts";
import { settledCount, settledEmpty } from "./detailed.ts";
import { flawsCount, flawsEmpty, YOUNG_SYSTEMS, youngOf } from "./flaws.ts";
import { missedCount, missedEmpty } from "./missed.ts";
import { countedInto, emptyTally, summed, type Tally } from "./rows.ts";
import { DETAIL_SYSTEMS, DETAILS, keyedOf, readsOf, setsOf } from "./settled.ts";

export interface Counted {
  tally: Tally;
  flaws: string[];
}

const LENS = { classOf, starborn, wrapped };

export function countedOf(seed: number, at: number, layout: LaidFrom): Counted {
  const { made: system, misses } = missesOf(() => sketchSystem(seed, { star: null, layout }));
  const detailed = layout === "process" && at < DETAIL_SYSTEMS;
  const tally = { ...emptyTally(), ...missedEmpty(layout === "process") };
  const flaws: string[] = [];
  countedInto(system, seed, tally);
  missedCount(misses, "all", tally);
  if (layout === "process") {
    Object.assign(tally, flawsEmpty(), settledEmpty());
    flawsCount(system, seed, "own", tally, flaws);
    if (at < YOUNG_SYSTEMS) {
      flawsCount(youngOf(seed), seed, "young", tally, flaws);
    }
    if (detailed) {
      const reads = DETAILS.map((detail) => {
        const { made, misses: missed } =
          detail === 1
            ? { made: system, misses }
            : missesOf(() => sketchSystem(seed, { star: null, detail }));
        missedCount(missed, `detail-${detail}`, tally);
        return keyedOf(readsOf(made.bodies, seed, LENS));
      });
      settledCount(setsOf(reads), tally);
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
