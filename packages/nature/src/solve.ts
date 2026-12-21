export const SOLVERS = [
  "rounds",
  "laying",
  "width",
  "walk-width",
  "crossing",
  "event",
  "settle",
  "sending",
  "root",
  "relax",
  "stirring",
  "sharing",
  "cold-trap",
  "rime",
  "rise",
  "reach",
  "loss-heat",
  "orbit",
  "vapor-heat",
  "frost",
  "peak",
  "ice-sending",
  "shooting",
] as const;

export type Solver = (typeof SOLVERS)[number];

export interface Found<T> {
  value: T;
  converged: boolean;
  rounds: number;
}

export interface Root extends Found<number> {
  tried: number;
  under: number;
  over: number;
}

export interface Bracketing {
  start?: number;
  known?: number;
  step?: (at: number, value: number) => number;
  most?: number;
}

const ROOT_MOST = 64;

const missed: Solver[] = [];
const marks: number[] = [];
let keeping = false;

function missedAt(solver: Solver | null): void {
  if (solver !== null && (keeping || marks.length > 0)) {
    missed.push(solver);
  }
}

export function missesOf<T>(make: () => T): { made: T; misses: Solver[] } {
  const was = keeping;
  const from = missed.length;
  keeping = true;
  try {
    const made = make();
    return { made, misses: missed.slice(from) };
  } finally {
    keeping = was;
    missed.length = from;
  }
}

export function missMark(): void {
  marks.push(missed.length);
}

export function missesSince(): Solver[] | null {
  const mark = marks.pop() ?? missed.length;
  const log = mark >= missed.length ? null : missed.slice(mark);
  if (!keeping && marks.length === 0) {
    missed.length = 0;
  }
  return log;
}

export function missesAgain(log: Solver[] | null): void {
  if (log !== null && (keeping || marks.length > 0)) {
    missed.push(...log);
  }
}

export function fixedPoint<T>(
  start: T,
  step: (now: T, round: number) => T,
  close: (now: T, before: T | null) => boolean,
  most: number,
  solver: Solver | null,
): Found<T> {
  let now = start;
  let before: T | null = null;
  let rounds = 0;
  while (!close(now, before)) {
    if (rounds >= most) {
      missedAt(solver);
      return { value: now, converged: false, rounds };
    }
    before = now;
    now = step(now, rounds);
    rounds += 1;
  }
  return { value: now, converged: true, rounds };
}

export function bracketedRoot(
  f: (at: number) => number,
  low: number,
  high: number,
  tolerance: number,
  solver: Solver | null,
  { start, known, step, most = ROOT_MOST }: Bracketing = {},
): Root {
  let under = low;
  let over = high;
  const halfway = () => (Number.isFinite(over) ? (under + over) / 2 : 2 * under);
  let at = start === undefined ? halfway() : Math.max(under, Math.min(over, start));
  let value = known ?? Number.NaN;
  let tried = at;
  let rounds = 0;
  let last = over - under;
  let before = last;
  const found = (converged: boolean, best: number): Root => {
    if (!converged) {
      missedAt(solver);
    }
    return { value: best, converged, rounds, tried, under, over };
  };
  while (over - under > tolerance) {
    if (Number.isNaN(value)) {
      if (rounds >= most) {
        return found(false, at);
      }
      value = f(at);
      tried = at;
      rounds += 1;
    }
    if (value === 0) {
      return found(true, at);
    }
    if (value > 0) {
      under = at;
    } else {
      over = at;
    }
    const proposed = step?.(at, value) ?? Number.NaN;
    const moved = Math.abs(proposed - at);
    const taken =
      proposed > under &&
      proposed < over &&
      (2 * moved <= before || !Number.isFinite(over - under));
    const next = taken ? proposed : Number.isFinite(over) ? (under + over) / 2 : 2 * at;
    before = last;
    last = Math.abs(next - at);
    if (taken && moved <= tolerance) {
      return found(true, next);
    }
    at = next;
    value = Number.NaN;
  }
  return found(true, Number.isFinite(over) ? (under + over) / 2 : at);
}
