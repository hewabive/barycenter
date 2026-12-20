import { classOf, type LaidFrom, sketchSystem, starborn, wrapped } from "../src/index.ts";
import { settledCount, settledEmpty } from "./detailed.ts";
import { flawsCount, flawsEmpty, YOUNG_SYSTEMS, youngOf } from "./flaws.ts";
import { countedInto, emptyTally, summed, type Tally } from "./rows.ts";
import { DETAIL_SYSTEMS, DETAILS, keyedOf, readsOf, setsOf } from "./settled.ts";

export interface Counted {
  tally: Tally;
  flaws: string[];
}

const LENS = { classOf, starborn, wrapped };

export function countedOf(seed: number, at: number, layout: LaidFrom): Counted {
  const system = sketchSystem(seed, { star: null, layout });
  const tally = emptyTally();
  const flaws: string[] = [];
  countedInto(system, seed, tally);
  if (layout === "process") {
    Object.assign(tally, flawsEmpty(), settledEmpty());
    flawsCount(system, seed, "own", tally, flaws);
    if (at < YOUNG_SYSTEMS) {
      flawsCount(youngOf(seed), seed, "young", tally, flaws);
    }
    if (at < DETAIL_SYSTEMS) {
      const reads = DETAILS.map((detail) =>
        keyedOf(
          readsOf(
            detail === 1 ? system.bodies : sketchSystem(seed, { star: null, detail }).bodies,
            seed,
            LENS,
          ),
        ),
      );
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
