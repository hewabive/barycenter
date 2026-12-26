import { SYSTEM_SECONDS } from "../bin/bounds.ts";
import type { LaidFrom } from "../src/index.ts";
import { settledSheet } from "./detailed.ts";
import { digestOf } from "./digest.ts";
import { flawsSheet } from "./flaws.ts";
import { SLOW_ROWS } from "./held.ts";
import { missedSheet } from "./missed.ts";
import { pairsSheet } from "./pairs.ts";
import { countOf, ROWS, type Tally } from "./rows.ts";
import { metalsSheet } from "./targets.ts";
import { trackedSheet } from "./tracked.ts";
import { type Found, turnedSheet } from "./turned.ts";

export const SHEETS: Record<LaidFrom, string> = {
  process: "docs/generated/census.md",
  empirical: "docs/generated/census-empirical.md",
};

export const SETS = {
  first: { says: "seeds 1 and up", seedAt: (at: number) => at + 1 },
  document: {
    says: "seeds (7919 i + 13) mod 1 000 000, i from 0 up",
    seedAt: (at: number) => (7919 * at + 13) % 1_000_000,
  },
};

export type Chosen = keyof typeof SETS;

export interface Source {
  code: string;
  rows: string;
}

export function sourceNow(): Source {
  return {
    code: digestOf(new URL("../src/", import.meta.url)),
    rows: digestOf(new URL("./", import.meta.url)),
  };
}

export function seedsOf(chosen: Chosen, systems: number): number[] {
  return Array.from({ length: systems }, (_, at) => SETS[chosen].seedAt(at));
}

export function headOf(
  { code, rows }: Source,
  chosen: Chosen,
  systems: number,
  layout: LaidFrom,
): string {
  const command = layout === "process" ? "pnpm census" : `pnpm census --layout ${layout}`;
  return (
    `Made by \`${command}\` from \`packages/nature/src\` ${code}, by the rows of ` +
    `\`packages/nature/census\` ${rows}: ${systems} systems of the set ${chosen} ` +
    `(${SETS[chosen].says}) in the ${layout} layout.`
  );
}

export function sheetOf(
  head: string,
  tally: Tally,
  layout: LaidFrom,
  found: Found[],
  ended: number[] = [],
): string {
  const all = tally.systems + ended.length;
  const seeds = [...ended].sort((one, two) => one - two).join(", ");
  const without = ended.length === 0 ? "" : ` Seeds ended as over ${SYSTEM_SECONDS} s: ${seeds}.`;
  const lines = ROWS.map(({ id, of, says }) => {
    const base = of === null ? "" : `${countOf(of, tally)} \`${of}\``;
    return `| \`${id}\` | ${countOf(id, tally)} | ${base} | ${says} |`;
  });
  return [
    head,
    "",
    `Counted: ${tally.systems} of ${all} systems.${without}`,
    "",
    "| Row | Number | Of | What is counted |",
    "| --- | ---: | ---: | --- |",
    ...lines,
    `| \`${SLOW_ROWS[layout]}\` | ${ended.length} |  | Systems ended as over their time, which no other row counts. |`,
    "",
    ...metalsSheet(tally),
    ...pairsSheet(tally),
    ...trackedSheet(tally),
    ...(layout === "process"
      ? [...flawsSheet(tally), ...settledSheet(tally), ...turnedSheet(tally, found)]
      : []),
    ...missedSheet(tally, layout === "process", found),
  ].join("\n");
}
