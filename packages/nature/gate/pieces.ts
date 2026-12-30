import { FINER } from "./steps.ts";

export interface Lay {
  name: string;
  of: "sketch" | "aged" | "starred";
  seed: number;
  read: number;
}

export interface Piece {
  name: string;
  seconds: number;
  told: Uint8Array;
}

export interface Held {
  key: string;
  node: string;
  seconds: number;
  pieces: Piece[];
}

const SKETCHED = 400;
const SURVEYED = 60;
const READ_AT = [0.005, 0.3, 9];
const STARS = [0.2, 1, 1.8];
const NAMED_MOST = 5;
export const TIMED = 100;
export const BODIED = ["measured", "solar", "venus", "twins", "made"] as const;

function laysOf(of: Lay["of"], last: number, reads: number[], at = ""): Lay[] {
  return Array.from({ length: last }, (_, index) => index + 1).flatMap((seed) =>
    reads.map((read) => ({ name: `${of} ${seed}${at && `${at}${read}`}`, of, seed, read })),
  );
}

export const SKETCHES = laysOf("sketch", SKETCHED, [0]);
export const AGED = laysOf("aged", SURVEYED, READ_AT, " at ");
export const STARRED = laysOf("starred", SURVEYED, STARS, " of ");
export const SURVEYS = [...AGED, ...STARRED];
export const TIMED_LAYS = SKETCHES.slice(0, TIMED);

export function bodiedPiece(group: string, detail = 1): string {
  return detail === 1 ? group : `${group} at detail ${detail}`;
}

export const WHOLE = [
  ...[...SKETCHES, ...SURVEYS].map(({ name }) => name),
  ...[1, FINER].flatMap((detail) => BODIED.map((group) => bodiedPiece(group, detail))),
];

export function lackOf(parts: Held[], key: string, node: string): string | null {
  const others = parts.filter((part) => part.key !== key || part.node !== node);
  if (others.length > 0) {
    return `parts laid by another tree or Node: ${others.length} of ${parts.length}`;
  }
  const held = parts.flatMap(({ pieces }) => pieces.map(({ name }) => name));
  const names = new Set(held);
  if (names.size < held.length) {
    return `pieces held twice: ${held.length - names.size}`;
  }
  const missing = WHOLE.filter((name) => !names.has(name));
  const rest = missing.length - NAMED_MOST;
  return missing.length === 0
    ? null
    : `pieces missing: ${missing.length} of ${WHOLE.length}, ${missing.slice(0, NAMED_MOST).join(", ")}${rest > 0 ? ` and ${rest} more` : ""}`;
}
