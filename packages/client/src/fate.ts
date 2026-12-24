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
