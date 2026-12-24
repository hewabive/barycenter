import { type Misses, missedAt, missesAgain, missesSince, missMark } from "./solve.ts";

let scratch = new Float64Array(1024);
let words = new Uint32Array(scratch.buffer);
let filled = 0;

const MOMENTS = 64;

export interface Key {
  values: Float64Array;
  hash: number;
}

export interface Recall<T> {
  find: (key: Key) => T | undefined;
  keep: (key: Key, value: T) => T;
}

export function startKey(): void {
  filled = 0;
}

export function putKey(value: number): void {
  if (Number.isNaN(value)) {
    missedAt("number");
  }
  if (filled === scratch.length) {
    const wider = new Float64Array(2 * scratch.length);
    wider.set(scratch);
    scratch = wider;
    words = new Uint32Array(scratch.buffer);
  }
  scratch[filled] = value;
  filled += 1;
}

export function putKeyFlag(value: boolean): void {
  putKey(value ? 1 : 0);
}

export function putKeyMaybe(value: number | undefined): void {
  if (value === undefined) {
    putKey(0);
  } else {
    putKey(1);
    putKey(value);
  }
}

export function putKeys(values: ArrayLike<number>): void {
  putKey(values.length);
  for (let index = 0; index < values.length; index++) {
    putKey(values[index]);
  }
}

const madeKeys = new WeakMap<object, number>();
let madeCount = 0;

export function putKeyMade(value: object): void {
  const known = madeKeys.get(value);
  if (known !== undefined) {
    putKey(known);
    return;
  }
  madeCount += 1;
  madeKeys.set(value, madeCount);
  putKey(madeCount);
}

export type Keying<T> = { [K in keyof T]-?: (value: T[K]) => void };

export function keyingOf<T extends object>(keying: Keying<T>): (given: T) => void {
  const names = Object.keys(keying) as (keyof T)[];
  return (given) => {
    for (const name of names) {
      keying[name](given[name]);
    }
  };
}

export function maybeKeyed<T>(put: (given: T) => void): (given: T | undefined) => void {
  return (given) => {
    putKeyFlag(given !== undefined);
    if (given !== undefined) {
      put(given);
    }
  };
}

export function sealKey(): Key {
  let hash = 0x811c9dc5;
  for (let index = 0; index < 2 * filled; index++) {
    hash = Math.imul(hash ^ words[index], 0x01000193);
  }
  return { values: scratch.slice(0, filled), hash };
}

function same(left: Float64Array, right: Float64Array): boolean {
  if (left.length !== right.length) {
    return false;
  }
  for (let index = 0; index < left.length; index++) {
    if (!Object.is(left[index], right[index])) {
      return false;
    }
  }
  return true;
}

export function recallOf<T>(most: number): Recall<T> {
  const kept = new Map<number, { values: Float64Array; value: T; misses: Misses }[]>();
  let size = 0;
  return {
    find: (key) => {
      const bucket = kept.get(key.hash);
      if (bucket !== undefined) {
        for (const entry of bucket) {
          if (same(entry.values, key.values)) {
            missesAgain(entry.misses);
            return entry.value;
          }
        }
      }
      missMark();
      return undefined;
    },
    keep: (key, value) => {
      const misses = missesSince();
      if (size >= most) {
        kept.clear();
        size = 0;
      }
      const bucket = kept.get(key.hash);
      if (bucket === undefined) {
        kept.set(key.hash, [{ values: key.values, value, misses }]);
      } else {
        bucket.push({ values: key.values, value, misses });
      }
      size += 1;
      return value;
    },
  };
}

export function sharedMoments(most: number): <T>(of: (time: number) => T) => (time: number) => T {
  let held: { clear: () => void }[] = [];
  let size = 0;
  return <T>(of: (time: number) => T) => {
    const kept = new Map<number, T>();
    return (time) => {
      const known = kept.get(time);
      if (known !== undefined) {
        return known;
      }
      const value = of(time);
      if (size >= most) {
        for (const times of held) {
          times.clear();
        }
        held = [];
        size = 0;
      }
      if (kept.size === 0) {
        held.push(kept);
      }
      kept.set(time, value);
      size += 1;
      return value;
    };
  };
}

export function momentsOf<T>(of: (time: number) => T): (time: number) => T {
  const times = new Float64Array(MOMENTS).fill(Number.NaN);
  const values: T[] = [];
  let next = 0;
  let last = 0;
  return (time) => {
    if (time === times[last]) {
      return values[last];
    }
    const found = times.indexOf(time);
    if (found >= 0) {
      last = found;
      return values[found];
    }
    const value = of(time);
    times[next] = time;
    values[next] = value;
    last = next;
    next = (next + 1) % MOMENTS;
    return value;
  };
}
