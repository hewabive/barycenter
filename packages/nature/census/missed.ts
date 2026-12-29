import { SOLVERS, type Solver } from "../src/index.ts";
import { countOf, type Tally } from "./rows.ts";
import { DETAIL_SYSTEMS, DETAILS } from "./settled.ts";
import type { Found } from "./turned.ts";

const OFTEN: ReadonlySet<Solver> = new Set([
  "rounds",
  "width",
  "event",
  "cold-trap",
  "rime",
  "rise",
  "rise-jump",
] as const);

export const SELDOM: readonly Solver[] = SOLVERS.filter(
  (solver) => !OFTEN.has(solver) && solver !== "number",
);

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

export function missedFound(misses: ReadonlySet<Solver>, seed: number, detail: number): Found[] {
  return SELDOM.filter((solver) => misses.has(solver)).map((row) => ({
    row,
    seed,
    name: "",
    line: `seed ${seed} at detail ${detail}`,
  }));
}

export function missedSheet(tally: Tally, detailed: boolean, found: Found[]): string[] {
  const reads = readsOf(detailed);
  const said = (read: Missed) =>
    read === "all"
      ? `detail 1, ${countOf(missedKey(read, "systems"), tally)} systems`
      : `detail ${read.slice("detail-".length)}, first ${countOf(missedKey(read, "systems"), tally)}`;
  const listed = SELDOM.flatMap((solver) =>
    found.filter(({ row }) => row === solver).sort((one, two) => one.seed - two.seed),
  );
  return [
    "Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, " +
      (detailed
        ? `at detail 1 for every system and at details ${DETAILS.join(", ")} for the first ${DETAIL_SYSTEMS}. `
        : "at detail 1. ") +
      "The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. " +
      "`rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. " +
      `A solver that seldom misses, any but ${[...OFTEN].map((solver) => `\`${solver}\``).join(", ")}, is named below with the systems it missed in.`,
    "",
    `| Solver | ${reads.map(said).join(" | ")} |`,
    `| --- | ${reads.map(() => "---:").join(" | ")} |`,
    ...SOLVERS.map(
      (solver) =>
        `| \`${solver}\` | ${reads.map((read) => countOf(missedKey(read, solver), tally)).join(" | ")} |`,
    ),
    "",
    ...(listed.length === 0 ? [] : [...listed.map(({ row, line }) => `- \`${row}\`: ${line}`), ""]),
  ];
}
