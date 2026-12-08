import type { LaidFrom } from "../src/index.ts";
import { digestOf } from "./digest.ts";
import { pairsSheet } from "./pairs.ts";
import { ROWS, type Tally } from "./rows.ts";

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

function spaced(count: number): string {
  return String(count).replace(/\B(?=(\d{3})+$)/g, " ");
}

export function sheetOf(head: string, tally: Tally): string {
  const lines = ROWS.map(({ id, of, says }) => {
    const base = of === null ? "" : `${spaced(tally[of])} \`${of}\``;
    return `| \`${id}\` | ${spaced(tally[id])} | ${base} | ${says} |`;
  });
  return [
    head,
    "",
    "| Row | Number | Of | What is counted |",
    "| --- | ---: | ---: | --- |",
    ...lines,
    "",
    ...pairsSheet(tally),
  ].join("\n");
}
