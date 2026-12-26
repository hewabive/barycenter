import { bounded, watch } from "../bin/watch.ts";
import {
  classOf,
  GIGAYEAR,
  type LaidFrom,
  missesOf,
  type Sketch,
  sketchSystem,
  starborn,
  surveySystem,
  wrapped,
} from "../src/index.ts";
import { tracedSystem } from "../src/system.ts";
import { claimed } from "./claimed.ts";
import { settledCount, settledEmpty } from "./detailed.ts";
import { flawsCount, flawsEmpty, YOUNG_SYSTEMS, youngOf } from "./flaws.ts";
import { missedCount, missedEmpty, missedFound, unreadOf } from "./missed.ts";
import { countedInto, emptyTally, summed, type Tally } from "./rows.ts";
import { DETAIL_SYSTEMS, DETAILS, keyedOf, type Read, readsOf, setsOf } from "./settled.ts";
import { trackedCount, trackedEmpty } from "./tracked.ts";
import { type Found, turnedCount, turnedEmpty, turnedOf } from "./turned.ts";

export interface Detailed {
  seed: number;
  detail: number;
  reads: Read[];
  found: Found[];
}

export interface Counted {
  tally: Tally;
  flaws: string[];
  broken: string[];
  known: string[];
  found: Found[];
  detailed: Detailed[];
}

const WATCH = { classOf, starborn, wrapped, GIGAYEAR };

function apart<Made>(seed: number, what: string, run: () => Made): Made {
  const label = `seed ${seed} of pnpm census`;
  const made = bounded(`${label}, ${what}`, run);
  watch("system", `${label}, counted once ${what}`);
  return made;
}

export function countedOf(
  seed: number,
  at: number,
  layout: LaidFrom,
  seen: (system: Sketch) => void = () => {},
): Counted {
  const plan = { star: null, layout };
  const { made: system, misses } = apart(seed, "laid", () =>
    missesOf(() => tracedSystem(seed, plan)),
  );
  const survey = apart(seed, "surveyed", () => surveySystem(seed, plan));
  const detailed = layout === "process" && at < DETAIL_SYSTEMS;
  const tally = { ...emptyTally(), ...missedEmpty(layout === "process"), ...trackedEmpty() };
  const flaws = unreadOf(misses, seed, 1);
  const { broken, known } = claimed({ seed, system, survey }, layout, tally);
  const found: Found[] = missedFound(misses, seed, 1);
  const readings: Detailed[] = [];
  seen(system);
  countedInto(system, seed, tally);
  trackedCount(system, tally);
  missedCount(misses, "all", tally);
  if (layout === "process") {
    Object.assign(tally, flawsEmpty(), settledEmpty(), turnedEmpty());
    flawsCount(system, seed, "own", tally, flaws);
    if (at < YOUNG_SYSTEMS) {
      const young = apart(seed, "laid young", () => youngOf(seed));
      flawsCount(young, seed, "young", tally, flaws);
    }
    if (detailed) {
      const each = DETAILS.map((detail) => {
        const { made, misses: missed } =
          detail === 1
            ? { made: system, misses }
            : apart(seed, `laid at detail ${detail}`, () =>
                missesOf(() => sketchSystem(seed, { star: null, detail })),
              );
        missedCount(missed, `detail-${detail}`, tally);
        if (detail !== 1) {
          flaws.push(...unreadOf(missed, seed, detail));
          found.push(...missedFound(missed, seed, detail));
        }
        const turned = turnedOf(made.bodies, seed, detail, WATCH);
        turnedCount(turned, detail, tally);
        found.push(...turned);
        const reads = readsOf(made.bodies, seed, WATCH);
        readings.push({ seed, detail, reads, found: turned });
        return keyedOf(reads);
      });
      settledCount(setsOf(each), tally);
    }
  }
  return { tally, flaws, broken, known, found, detailed: readings };
}

export function countedAll(parts: Counted[]): Counted {
  return {
    tally: summed(parts.map(({ tally }) => tally)),
    flaws: parts.flatMap(({ flaws }) => flaws),
    broken: parts.flatMap(({ broken }) => broken),
    known: parts.flatMap(({ known }) => known),
    found: parts.flatMap(({ found }) => found),
    detailed: parts.flatMap(({ detailed }) => detailed),
  };
}
