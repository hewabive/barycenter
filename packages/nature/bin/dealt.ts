const UNKNOWN_SECONDS = 30;
const POST_SECONDS = 60;

export type PieceSeconds = Record<string, number>;

const kindOf = (name: string) => name.split(" ")[0];
const longestFirst = (names: string[], known: PieceSeconds) =>
  [...names].sort((one, two) => known[two] - known[one]);

export function pricedOf(names: string[], measured: PieceSeconds): PieceSeconds {
  const kinds = new Map<string, number[]>();
  for (const [name, seconds] of Object.entries(measured)) {
    kinds.set(kindOf(name), [...(kinds.get(kindOf(name)) ?? []), seconds]);
  }
  const meanOf = (name: string) => {
    const kept = kinds.get(kindOf(name));
    return kept === undefined
      ? UNKNOWN_SECONDS
      : kept.reduce((sum, seconds) => sum + seconds, 0) / kept.length;
  };
  return Object.fromEntries(names.map((name) => [name, measured[name] ?? meanOf(name)]));
}

export function dealtTo(names: string[], known: PieceSeconds, count: number): string[][] {
  const shares = Array.from({ length: count }, () => ({ seconds: 0, names: [] as string[] }));
  for (const name of longestFirst(names, known)) {
    const lightest = shares.reduce((one, two) => (two.seconds < one.seconds ? two : one));
    lightest.names.push(name);
    lightest.seconds += known[name];
  }
  return shares.map((share) => share.names);
}

export function postsIn(names: string[], known: PieceSeconds): string[][] {
  const posts: string[][] = [];
  let left = 0;
  for (const name of longestFirst(names, known)) {
    if (left < known[name]) {
      posts.push([]);
      left = POST_SECONDS;
    }
    posts[posts.length - 1].push(name);
    left -= known[name];
  }
  return posts;
}
