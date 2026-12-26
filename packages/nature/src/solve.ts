export const SOLVERS = [
  "rounds",
  "laying",
  "leaving",
  "width",
  "walk-width",
  "crossing",
  "event",
  "sending",
  "root",
  "relax",
  "stirring",
  "sharing",
  "cold-trap",
  "rime",
  "rise",
  "rise-jump",
  "reach",
  "loss-heat",
  "orbit",
  "vapor-heat",
  "peak",
  "ice-sending",
  "vapor-flow",
  "filling",
  "escape",
  "fled-share",
  "fled-nitrogen",
  "nights",
  "number",
  "mantle-oxygen",
  "sea-heat",
  "steps",
  "wind",
  "warmth",
  "face",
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
const SECANT_FLATTEST = -0.5;

export type Misses = ReadonlySet<Solver>;

const NONE: Misses = new Set();
const ALONE = new Map<Solver, Misses>();

let missed: Misses = NONE;
const marks: Misses[] = [];

function holds(many: Misses, few: Misses): boolean {
  for (const solver of few) {
    if (!many.has(solver)) {
      return false;
    }
  }
  return true;
}

function joined(one: Misses, other: Misses): Misses {
  if (other === NONE || holds(one, other)) {
    return one;
  }
  return holds(other, one) ? other : new Set([...one, ...other]);
}

function aloneOf(solver: Solver): Misses {
  const known = ALONE.get(solver) ?? new Set([solver]);
  ALONE.set(solver, known);
  return known;
}

export function missedAt(solver: Solver | null): void {
  if (solver !== null) {
    missed = joined(missed, aloneOf(solver));
  }
}

export function missesOf<T>(make: () => T): { made: T; misses: Misses } {
  const outside = missed;
  missed = NONE;
  try {
    const made = make();
    return { made, misses: new Set(SOLVERS.filter((solver) => missed.has(solver))) };
  } finally {
    missed = outside;
  }
}

export function missMark(): void {
  marks.push(missed);
  missed = NONE;
}

export function missesSince(): Misses {
  const since = missed;
  missed = joined(marks.pop() ?? NONE, since);
  return since;
}

export function missesAgain(misses: Misses): void {
  missed = joined(missed, misses);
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

export function ringOf<T>(seen: T[], alike: (one: T, other: T) => boolean): T[] | null {
  const now = seen[seen.length - 1];
  let parted = false;
  for (let at = seen.length - 2; at >= 0; at--) {
    if (!alike(seen[at], now)) {
      parted = true;
    } else if (parted) {
      return seen.slice(at);
    }
  }
  return null;
}

export function secantPoint<T>(
  start: number,
  lay: (at: number) => T,
  leadsTo: (laid: T) => number,
  tolerance: number,
  most: number,
  solver: Solver | null,
): Found<T> {
  let laid = lay(start);
  let last = { at: start, miss: leadsTo(laid) - start };
  if (Math.abs(last.miss) <= tolerance) {
    return { value: laid, converged: true, rounds: 0 };
  }
  const { converged, rounds } = bracketedRoot(
    (at) => {
      laid = lay(at);
      const miss = leadsTo(laid) - at;
      return Math.abs(miss) <= tolerance ? 0 : miss;
    },
    Number.NEGATIVE_INFINITY,
    Number.POSITIVE_INFINITY,
    tolerance,
    solver,
    {
      start,
      known: last.miss,
      most,
      step: (at, miss) => {
        const slope = at === last.at ? -1 : (miss - last.miss) / (at - last.at);
        last = { at, miss };
        return at - miss / Math.min(SECANT_FLATTEST, slope);
      },
    },
  );
  return { value: laid, converged, rounds };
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
