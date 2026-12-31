import { FEW, unsureEmpty, unsureOf, whereEmpty } from "../forming/sure.ts";

export interface Whole {
  value: number;
  low: number;
  high: number;
}

export interface Ours {
  value: number;
  scatter: number;
  few?: number;
}

export interface Share {
  share: number;
  error: number;
  up?: number;
  second?: [number, number];
}

export interface Found {
  age: number;
  hits: number;
  count: number;
}

export type Where = "within" | "near" | "out";

const FACTOR = 2;
const SIGMAS = 2;
const RANK: Where[] = ["within", "near", "out"];

const lower = (one: Where, two: Where) => RANK[Math.min(RANK.indexOf(one), RANK.indexOf(two))];

export const boundOf = ({ value, low, high }: Whole): [number, number] => [
  Math.min(value / FACTOR, low),
  Math.max(FACTOR * value, high),
];

export function whereIs({ value: ours, scatter, few = 0 }: Ours, theirs: Whole): Where {
  const [least, most] = boundOf(theirs);
  if (ours >= least && ours <= most) {
    return "within";
  }
  if (ours <= 0) {
    return whereEmpty(few, least);
  }
  const { value, low, high } = theirs;
  const above = ours > most;
  if (above && value <= 0) {
    return Math.log(ours / most) > SIGMAS * scatter ? "out" : "near";
  }
  const miss = above ? Math.log(ours / most) : Math.log(least / ours);
  const known = above ? Math.log(high / value) : low > 0 ? Math.log(value / low) : Infinity;
  return miss > SIGMAS * Math.hypot(scatter, known) ? "out" : "near";
}

export function unsureAgainst(ours: Ours, theirs: Whole): string | null {
  return ours.value <= 0
    ? unsureEmpty(ours.few ?? 0, boundOf(theirs))
    : unsureOf({ value: ours.value, sigma: ours.value * ours.scatter }, ({ value, sigma }) =>
        whereIs({ ...ours, value, scatter: value > 0 ? sigma / value : 0 }, theirs),
      );
}

const wholeOf = ({ share, error, up = error }: Share): Whole => ({
  value: share,
  low: share - error,
  high: share + up,
});

const oursOf = ({ hits, count }: Found): Ours => ({
  value: hits / count,
  scatter: hits > 0 ? Math.sqrt((1 - hits / count) / hits) : 0,
  few: FEW / count,
});

const formsOf = ({ second, ...first }: Share): Whole[] =>
  [first, ...(second === undefined ? [] : [{ share: second[0], error: second[1] }])].map(wholeOf);

export function whereAt(found: Found, theirs: Share): Where {
  return formsOf(theirs)
    .map((form) => whereIs(oursOf(found), form))
    .reduce(lower);
}

export function whereAmong(span: Ours[], theirs: Whole): Where {
  const values = span.map(({ value }) => value);
  const [least, most] = boundOf(theirs);
  return Math.min(...values) <= most && Math.max(...values) >= least
    ? "within"
    : span.map((ours) => whereIs(ours, theirs)).reduce(lower);
}

export function whereOver(span: Found[], theirs: Share): Where {
  return formsOf(theirs)
    .map((form) => whereAmong(span.map(oursOf), form))
    .reduce(lower);
}

export function factorOf({ hits, count }: Found, { share }: Share): number {
  return hits / count / share;
}
