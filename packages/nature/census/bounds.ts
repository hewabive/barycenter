export interface Bound {
  what: string;
  count: number;
  over?: number;
  least?: number;
  under?: number;
  most?: number;
}

const NEAR = 2;

export function spareOf({ count, over, least, under, most }: Bound): number {
  const from = Math.max(
    over === undefined ? Number.NEGATIVE_INFINITY : Math.floor(over) + 1,
    least === undefined ? Number.NEGATIVE_INFINITY : Math.ceil(least),
  );
  const to = Math.min(
    under === undefined ? Number.POSITIVE_INFINITY : Math.ceil(under) - 1,
    most === undefined ? Number.POSITIVE_INFINITY : Math.floor(most),
  );
  return Math.min(count - from, to - count);
}

export function nearOf(bound: Bound): boolean {
  const spare = spareOf(bound);
  return (spare < 0 ? -spare : spare + 1) <= NEAR * Math.sqrt(bound.count);
}

const shown = (value: number) => String(Number(value.toPrecision(4)));

export function boundText(bound: Bound): string {
  const { what, count, over, least, under, most } = bound;
  const asked = [
    over === undefined ? "" : `over ${shown(over)}`,
    least === undefined ? "" : `at least ${shown(least)}`,
    under === undefined ? "" : `under ${shown(under)}`,
    most === undefined ? "" : `at most ${shown(most)}`,
  ].filter(Boolean);
  if (asked.length === 0) {
    return `${what} ${count}, asked of given worlds alone`;
  }
  const spare = spareOf(bound);
  const told = spare < 0 ? `${-spare} past it` : `${spare} to spare`;
  return `${what} ${count}, asked ${asked.join(" and ")}, ${told}`;
}
