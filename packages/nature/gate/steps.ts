import { type Cell, compared, gapOf, type Move, type Row, TOLERANCE } from "./compare.ts";

export const FINER = 2;

export interface Parting {
  gaps: Record<string, Cell>;
  cause: string;
}

export type Partings = Record<string, Parting>;

export type Parted = Record<string, Partings>;

export interface Part extends Move {
  gap: Cell;
}

export interface Beside {
  beyond: string[];
  slack: string[];
}

export function partsOf(coarse: Row[], fine: Row[]): Part[] {
  const golden = Object.fromEntries(coarse.map(({ name, cells }) => [name, cells]));
  return compared(fine, golden).map((move) => ({ ...move, gap: gapOf(move) }));
}

function wider(of: string, gap: Cell, than: Cell | undefined): boolean {
  if (typeof gap !== "number" || typeof than !== "number") {
    return gap !== than;
  }
  return of === "heat" ? gap > than + TOLERANCE.heat : gap > than * TOLERANCE.factor;
}

export function besideOf(group: string, parts: Part[], held: Partings): Beside {
  const heldOf = ({ row, of }: Part) => held[row]?.gaps[of];
  const said = (part: Part) =>
    `${group} ${part.row}, ${part.of}: ${part.old ?? "none"} at detail 1, ` +
    `${part.now ?? "none"} at ${FINER}, gap ${part.gap}, held ${heldOf(part) ?? "none"}`;
  const beyond = parts.filter((part) => wider(part.of, part.gap, heldOf(part)));
  const narrower = parts.filter((part) => {
    const gap = heldOf(part);
    return gap !== undefined && !beyond.includes(part) && wider(part.of, gap, part.gap);
  });
  const closed = Object.entries(held).flatMap(([row, { gaps }]) =>
    Object.entries(gaps)
      .filter(([of]) => !parts.some((part) => part.row === row && part.of === of))
      .map(([of, gap]) => `${group} ${row}, ${of}: alike at details 1 and ${FINER}, held ${gap}`),
  );
  return { beyond: beyond.map(said), slack: [...narrower.map(said), ...closed] };
}

export function turnedBeyond(group: string, parts: Part[], held: Partings): string[] {
  return besideOf(
    group,
    parts.filter(({ of }) => of === "kind"),
    held,
  ).beyond;
}

export function heldAfter(parts: Part[], held: Partings, cause: string | null): Partings {
  const after: Partings = {};
  for (const { row, of, gap } of parts) {
    const was = held[row];
    const before = was?.gaps[of];
    const rises = wider(of, gap, before);
    if (rises && cause === null) {
      throw new Error(`${row}, ${of}, parts further between details 1 and ${FINER} than held.`);
    }
    const stands = before !== undefined && !rises && !wider(of, before, gap);
    after[row] ??= { gaps: {}, cause: was?.cause ?? "" };
    after[row].gaps[of] = stands ? before : gap;
    after[row].cause = rises && cause !== null ? cause : after[row].cause;
  }
  return after;
}
