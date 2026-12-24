export interface Fate<Found> {
  found: Found | null;
  gone: boolean;
  sure: boolean;
}

const CLOSE = 1.01;

export function* fatesOf<Found>(
  read: (age: number) => Found | null,
  from: number,
  until: number,
): Generator<Fate<Found>> {
  const last = read(until);
  if (last !== null) {
    yield { found: last, gone: false, sure: true };
    return;
  }
  let [low, high] = [from, until];
  let found: Found | null = null;
  do {
    const age = Math.sqrt(low * high);
    const here = read(age);
    if (here === null) {
      high = age;
    } else {
      low = age;
      found = here;
    }
    yield { found, gone: true, sure: high / low <= CLOSE };
  } while (high / low > CLOSE);
}

export interface Seen<Read> {
  age: number;
  seen: Read;
}

const NARROW = 1e-5;

export function* sampledOf<Read>(
  read: (age: number) => Read,
  apart: (left: Read, right: Read) => number,
  grid: number[],
  most: number,
): Generator<number, Seen<Read>[]> {
  const samples: Seen<Read>[] = [];
  for (const age of grid) {
    samples.push({ age, seen: read(age) });
    yield samples.length;
  }
  const gapOf = (at: number) => {
    const [left, right] = [samples[at], samples[at + 1]];
    return right.age / left.age - 1 < NARROW ? 0 : apart(left.seen, right.seen);
  };
  const gaps = samples.slice(1).map((_, at) => gapOf(at));
  while (samples.length < most) {
    const widest = gaps.reduce((worst, gap, at) => (gap > gaps[worst] ? at : worst), 0);
    if (!(gaps[widest] > 1)) {
      break;
    }
    const age = Math.sqrt(samples[widest].age * samples[widest + 1].age);
    samples.splice(widest + 1, 0, { age, seen: read(age) });
    gaps.splice(widest, 1, gapOf(widest), gapOf(widest + 1));
    yield samples.length;
  }
  return samples;
}
