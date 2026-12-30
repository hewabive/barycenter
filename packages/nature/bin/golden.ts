import type { Cell, Golden, Move } from "../gate/compare.ts";

export interface Judged {
  group: string;
  rows: { name: string; cells: Cell[] }[];
  moves: Move[];
  out: number;
}

export interface GateFound {
  groups: string[];
  judged: Judged[];
  apart: number;
  printed: string[];
  seconds: number;
  pieces: Record<string, number>;
}

export function goldenText(golden: Record<string, Golden>, groups: readonly string[]): string {
  const cells = (row: Cell[]) => `[${row.map((cell) => JSON.stringify(cell)).join(", ")}]`;
  const written = groups.flatMap((group) => {
    const rows = Object.entries(golden[group] ?? {});
    const lines = rows.map(([name, row]) => `    ${JSON.stringify(name)}: ${cells(row)}`);
    return lines.length === 0 ? [] : [`  ${JSON.stringify(group)}: {\n${lines.join(",\n")}\n  }`];
  });
  return `{\n${written.join(",\n")}\n}\n`;
}
