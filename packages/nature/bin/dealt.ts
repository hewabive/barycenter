const UNKNOWN_SECONDS = 30;

export type PieceSeconds = Record<string, number>;

const kindOf = (name: string) => name.split(" ")[0];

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
  for (const name of [...names].sort((one, two) => known[two] - known[one])) {
    const lightest = shares.reduce((one, two) => (two.seconds < one.seconds ? two : one));
    lightest.names.push(name);
    lightest.seconds += known[name];
  }
  return shares.map((share) => share.names);
}
