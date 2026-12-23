import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { detailKey } from "./detailed.ts";
import type { Tally } from "./rows.ts";
import { HELD_TURNS } from "./turned.ts";

export const HELD_PATH = "packages/nature/docs/held.json";
export const HELD = new URL("../docs/held.json", import.meta.url);

export const HELD_ROWS = [
  detailKey("lone"),
  detailKey("heat"),
  detailKey("class"),
  detailKey("life"),
  detailKey("oxygen"),
  detailKey("unsettled"),
  ...HELD_TURNS,
];

const COUNTED = /^\| `([\w-]+)` \| (\d[\d ]*) \|/gm;

export interface Hold {
  most: number;
  cause: string;
}

export type Held = Record<string, Hold>;

export interface Judged {
  rose: string[];
  slack: string[];
}

export interface Accepted {
  held: Held;
  lowered: string[];
  raised: string[];
  refused: string[];
}

export function heldNow(): Held {
  return existsSync(HELD) ? (JSON.parse(readFileSync(HELD, "utf8")) as { held: Held }).held : {};
}

export function heldWritten(held: Held): void {
  const ordered = Object.fromEntries(
    HELD_ROWS.filter((row) => held[row] !== undefined).map((row) => [row, held[row]]),
  );
  writeFileSync(HELD, `${JSON.stringify({ held: ordered }, null, 2)}\n`);
}

export function countsIn(sheet: string): Tally {
  return Object.fromEntries(
    [...sheet.matchAll(COUNTED)].map(([, row, count]) => [row, Number(count.replace(/ /g, ""))]),
  );
}

function countIn(counts: Tally, row: string): number {
  const count = counts[row];
  if (count === undefined) {
    throw new Error(`The counts hold no row ${row} of ${HELD_PATH}.`);
  }
  return count;
}

export function judgedOf(counts: Tally, held: Held): Judged {
  const rose: string[] = [];
  const slack: string[] = [];
  for (const row of HELD_ROWS) {
    const count = countIn(counts, row);
    const hold = held[row];
    if (hold === undefined || count > hold.most) {
      rose.push(`rose: ${row} ${count} over ${hold?.most ?? "none"} held`);
    } else if (count < hold.most) {
      slack.push(`slack: ${row} ${count} under ${hold.most} held`);
    }
  }
  return { rose, slack };
}

export function acceptedOf(counts: Tally, held: Held, cause: string | null): Accepted {
  const next: Held = { ...held };
  const accepted: Accepted = { held: next, lowered: [], raised: [], refused: [] };
  for (const row of HELD_ROWS) {
    const count = countIn(counts, row);
    const hold = held[row];
    if (hold !== undefined && count < hold.most) {
      next[row] = { most: count, cause: hold.cause };
      accepted.lowered.push(`${row} ${count}, ${hold.most} before`);
    } else if (hold === undefined || count > hold.most) {
      if (cause === null) {
        accepted.refused.push(`${row} ${count} over ${hold?.most ?? "none"} held`);
      } else {
        next[row] = { most: count, cause };
        accepted.raised.push(`${row} ${count}, ${hold?.most ?? "none"} before: ${cause}`);
      }
    }
  }
  return accepted;
}

export function acceptedLines(accepted: Accepted, written: boolean): string[] {
  return [
    ...accepted.lowered.map((line) => `lowered: ${line}`),
    ...accepted.raised.map((line) => `raised: ${line}`),
    ...accepted.refused.map((line) => `refused: ${line}; --rise <cause> takes it`),
    written ? `${HELD_PATH} written` : `${HELD_PATH} left as it was, as a rise has no cause`,
  ];
}
