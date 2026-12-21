import * as Real from "./real.ts";
import { bracketedRoot } from "./solve.ts";

export const CROSSING_STEPS = 8;
export const CROSSING_HALVINGS = 8;

export interface Tried<State, Read> {
  state: State;
  read: Read;
}

export interface Settled<State, Read> extends Tried<State, Read> {
  held: boolean;
}

export interface Settling<State, Read> {
  toward: (start: Tried<State, Read>) => State | null;
  solve: (state: State) => Read;
  holds: (other: Tried<State, Read>) => boolean;
  between?: (start: Tried<State, Read>, other: Tried<State, Read>) => Tried<State, Read> | null;
  standing?: (start: Tried<State, Read>, other: Tried<State, Read>) => Tried<State, Read>;
}

export function settledOf<State, Read>(
  start: Tried<State, Read>,
  { toward, solve, holds, between, standing }: Settling<State, Read>,
): Settled<State, Read> {
  const next = toward(start);
  if (next === null) {
    return { ...start, held: true };
  }
  const other = { state: next, read: solve(next) };
  if (holds(other)) {
    return { ...other, held: true };
  }
  const shared = between?.(start, other) ?? null;
  if (shared !== null) {
    return { ...shared, held: true };
  }
  return { ...(standing?.(start, other) ?? start), held: false };
}

export interface Crossing<Read> {
  before: Tried<number, Read>;
  after: Tried<number, Read>;
}

export function crossingOf<Read>(
  start: Tried<number, Read>,
  to: number,
  read: (at: number) => Read,
  turned: (read: Read) => boolean,
  end: Tried<number, Read> | null = null,
): Crossing<Read> | null {
  const from = start.state;
  const triedAt = (at: number): Tried<number, Read> => ({ state: at, read: read(at) });
  let before = start;
  let found: Tried<number, Read> | null = null;
  for (let step = 1; step <= CROSSING_STEPS && found === null; step++) {
    const last = step === CROSSING_STEPS;
    const tried =
      last && end !== null
        ? end
        : triedAt(last ? to : from + ((to - from) * step) / CROSSING_STEPS);
    if (turned(tried.read)) {
      found = tried;
    } else {
      before = tried;
    }
  }
  if (found === null) {
    return null;
  }
  let after: Tried<number, Read> = found;
  const toward = Math.sign(after.state - before.state);
  bracketedRoot(
    (at) => {
      const tried = triedAt(at);
      if (turned(tried.read)) {
        after = tried;
        return -toward;
      }
      before = tried;
      return toward;
    },
    Math.min(before.state, after.state),
    Math.max(before.state, after.state),
    Math.abs(after.state - before.state) / (Real.pow(2, CROSSING_HALVINGS) - 1),
    "crossing",
    { most: CROSSING_HALVINGS },
  );
  return { before, after };
}
