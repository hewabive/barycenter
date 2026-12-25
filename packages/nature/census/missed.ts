import { SOLVERS, type Solver } from "../src/index.ts";
import { countOf, type Tally } from "./rows.ts";
import { DETAIL_SYSTEMS, DETAILS } from "./settled.ts";

export type Missed = "all" | `detail-${number}`;

export const missedKey = (read: Missed, solver: Solver | "systems") => `missed-${read}-${solver}`;

function readsOf(detailed: boolean): Missed[] {
  return ["all", ...(detailed ? DETAILS.map((detail) => `detail-${detail}` as Missed) : [])];
}

export function missedEmpty(detailed: boolean): Tally {
  return Object.fromEntries(
    readsOf(detailed).flatMap((read) =>
      [...SOLVERS, "systems" as const].map((solver) => [missedKey(read, solver), 0]),
    ),
  );
}

export function missedCount(misses: ReadonlySet<Solver>, read: Missed, tally: Tally): void {
  tally[missedKey(read, "systems")] += 1;
  for (const solver of misses) {
    tally[missedKey(read, solver)] += 1;
  }
}

export function unreadOf(misses: ReadonlySet<Solver>, seed: number, detail: number): string[] {
  return misses.has("number")
    ? [`seed ${seed} at detail ${detail}: a value that is not a number was read`]
    : [];
}

export function missedSheet(tally: Tally, detailed: boolean): string[] {
  const reads = readsOf(detailed);
  const said = (read: Missed) =>
    read === "all"
      ? `detail 1, ${countOf(missedKey(read, "systems"), tally)} systems`
      : `detail ${read.slice("detail-".length)}, first ${countOf(missedKey(read, "systems"), tally)}`;
  return [
    "Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, " +
      (detailed
        ? `at detail 1 for every system and at details ${DETAILS.join(", ")} for the first ${DETAIL_SYSTEMS}. `
        : "at detail 1. ") +
      "The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. " +
      "`rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it.",
    "",
    `| Solver | ${reads.map(said).join(" | ")} |`,
    `| --- | ${reads.map(() => "---:").join(" | ")} |`,
    ...SOLVERS.map(
      (solver) =>
        `| \`${solver}\` | ${reads.map((read) => countOf(missedKey(read, solver), tally)).join(" | ")} |`,
    ),
    "",
  ];
}
