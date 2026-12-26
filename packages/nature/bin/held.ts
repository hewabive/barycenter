import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { HELD_WHOLE, type Held, SLOW_ROWS } from "../census/held.ts";

const HELD = new URL("../docs/held.json", import.meta.url);

export function heldNow(): Held {
  return existsSync(HELD) ? (JSON.parse(readFileSync(HELD, "utf8")) as { held: Held }).held : {};
}

export function heldWritten(held: Held): void {
  const ordered = Object.fromEntries(
    [...HELD_WHOLE, ...Object.values(SLOW_ROWS)]
      .filter((row) => held[row] !== undefined)
      .map((row) => [row, held[row]]),
  );
  writeFileSync(HELD, `${JSON.stringify({ held: ordered }, null, 2)}\n`);
}
