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
  "heat-balance",
  "wind",
  "warmth",
  "face",
  "climate",
  "outflow",
  "envelope",
  "held-carbon",
  "held-turning",
  "deck",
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
const LAW_CLOSE = 1e-12;
const WALK_ROOM = 2;
const WALK_OVER = 1.5;
const WALK_SHARE = 0.01;

export interface Walked {
  at: number;
  met: boolean;
  asked: number;
}

export type Misses = ReadonlySet<Solver>;
export const MISSES: unique symbol = Symbol("misses");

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

export function missesBoth(one: Misses, other: Misses): Misses {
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
    missed = missesBoth(missed, aloneOf(solver));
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

export function missesWithheld<T>(make: () => T): { made: T; misses: Misses } {
  const read = missesOf(make);
  if (read.misses.has("number")) {
    missedAt("number");
  }
  return read;
}

export function missMark(): void {
  marks.push(missed);
  missed = NONE;
}

export function missesSince(): Misses {
  const since = missed;
  missed = missesBoth(marks.pop() ?? NONE, since);
  return since;
}

export function missesAgain(misses: Misses): void {
  missed = missesBoth(missed, misses);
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

export function shutAlone<T, U>(
  ring: T[],
  open: (one: T) => boolean,
  gives: (one: T) => U,
  read: (used: U, shut: T) => T,
): T | null {
  const shut = ring.findLast((one) => !open(one));
  return shut === undefined || !ring.some(open) ? null : read(gives(shut), shut);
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

function lawEdge(lawOf: (at: number) => string, law: string, near: number, far: number) {
  let [inside, outside] = [near, far];
  while (Math.abs(outside - inside) > LAW_CLOSE * Math.abs(inside)) {
    const middle = (inside + outside) / 2;
    if (lawOf(middle) === law) {
      inside = middle;
    } else {
      outside = middle;
    }
  }
  return { inside, outside };
}

export function firstZero(
  lackOf: (at: number) => number,
  lawOf: (at: number) => string,
  from: number,
  exact: number,
  most: number,
): Walked {
  let at = from;
  let lack = lackOf(at);
  let asked = 1;
  const way = Math.sign(lack);
  let law = lawOf(at);
  let step = Math.min(Math.abs(lack) / 2, WALK_SHARE * at);
  let run = step;
  let trend = 0;
  let sloped = 0;
  while (way !== 0 && asked < most && Number.isFinite(step) && step > 0) {
    const ahead = Math.max(at + way * step, at / 2);
    const edge = lawOf(ahead) === law ? null : lawEdge(lawOf, law, at, ahead);
    const to = edge?.inside ?? ahead;
    const span = Math.abs(to - at);
    const next = span > 0 ? lackOf(to) : lack;
    asked += 1;
    if (Math.sign(next) !== way) {
      let before = { at, lack };
      const [low, high] = way > 0 ? [at, to] : [to, at];
      const root = bracketedRoot(lackOf, low, high, exact * Math.abs(at), null, {
        step: (point, value) => {
          const slope = (value - before.lack) / (point - before.at);
          before = { at: point, lack: value };
          return slope < 0 ? point - value / slope : Number.NaN;
        },
      });
      return { at: root.value, met: root.converged, asked: asked + root.rounds };
    }
    const slope = span > 0 ? Math.abs(next - lack) / span : 0;
    if (Math.abs(lack) + Math.abs(next) < WALK_ROOM * Math.max(slope, sloped) * span) {
      step = span / 2;
      continue;
    }
    const turn = Math.sign(next - lack);
    run = turn === trend ? run + span : span;
    trend = turn;
    sloped = slope;
    const nearer = Math.abs(next) < Math.abs(lack);
    [at, lack] = [to, next];
    if (edge !== null) {
      const past = lackOf(edge.outside);
      asked += 1;
      if (Math.sign(past) !== way) {
        return { at, met: true, asked };
      }
      [at, lack, law] = [edge.outside, past, lawOf(edge.outside)];
      step = Math.min(Math.abs(lack) / 2, WALK_SHARE * at);
      [run, trend, sloped] = [step, 0, 0];
      continue;
    }
    const reach =
      nearer && slope > 0 ? (WALK_OVER * Math.abs(lack)) / slope : Number.POSITIVE_INFINITY;
    step = Math.min(2 * span, run, reach, WALK_SHARE * at);
  }
  return { at, met: way === 0, asked };
}

export function polynomialOf(factors: number[], value: number): number {
  return factors.reduce((sum, factor) => sum * value + factor, 0);
}
