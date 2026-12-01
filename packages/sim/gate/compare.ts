export const MEASURES = [
  "heat",
  "air",
  "nitrogen",
  "dioxide",
  "oxygen",
  "steam",
  "open",
  "ice",
] as const;

export type Measure = (typeof MEASURES)[number];

export type Cell = string | number;

export interface Tolerance {
  heat: number;
  factor: number;
}

export interface Bound {
  of: Measure;
  least?: number;
  most?: number;
  source: string;
  issue?: string;
}

export interface Row {
  name: string;
  cells: Cell[];
  bounds?: Bound[];
  tolerance?: Partial<Tolerance>;
}

export interface Move {
  row: string;
  of: string;
  old: Cell | null;
  now: Cell | null;
}

export interface Break {
  row: string;
  bound: Bound;
  now: number | null;
}

export type Golden = Record<string, Cell[]>;

export const TOLERANCE: Tolerance = { heat: 0.02, factor: 1.2 };
const FLOORS: Record<Exclude<Measure, "heat">, number> = {
  air: 1e-5,
  nitrogen: 1e-5,
  dioxide: 1e-5,
  oxygen: 1e-5,
  steam: 1e-5,
  open: 0.02,
  ice: 0.02,
};

function within(of: Measure, old: number, now: number, tolerance: Tolerance): boolean {
  if (of === "heat") {
    return Math.abs(now - old) <= tolerance.heat * Math.abs(old);
  }
  const [low, high] = [old, now]
    .map((value) => Math.max(value, FLOORS[of]))
    .sort((left, right) => left - right);
  return high <= tolerance.factor * low;
}

function movesOf(row: Row, old: Cell[]): Move[] {
  const tolerance = { ...TOLERANCE, ...row.tolerance };
  return Array.from({ length: Math.max(old.length, row.cells.length) }, (_, at): Move[] => {
    const [was, now] = [old[at] ?? null, row.cells[at] ?? null];
    const of = at === 0 ? "kind" : MEASURES[at - 1];
    const held =
      at > 0 && typeof was === "number" && typeof now === "number"
        ? within(MEASURES[at - 1], was, now, tolerance)
        : was === now;
    return held ? [] : [{ row: row.name, of, old: was, now }];
  }).flat();
}

export function compared(rows: Row[], golden: Golden): Move[] {
  const named = new Set(rows.map(({ name }) => name));
  const moved = rows.flatMap((row) =>
    row.name in golden
      ? movesOf(row, golden[row.name])
      : [{ row: row.name, of: "row", old: null, now: row.cells[0] }],
  );
  const gone = Object.keys(golden)
    .filter((name) => !named.has(name))
    .map((name) => ({ row: name, of: "row", old: golden[name][0], now: null }));
  return [...moved, ...gone];
}

export function brokenBy(rows: Row[]): Break[] {
  return rows.flatMap(({ name, cells, bounds = [] }) =>
    bounds.flatMap((bound) => {
      const now = cells[1 + MEASURES.indexOf(bound.of)];
      const met =
        typeof now === "number" &&
        now >= (bound.least ?? Number.NEGATIVE_INFINITY) &&
        now <= (bound.most ?? Number.POSITIVE_INFINITY);
      return met ? [] : [{ row: name, bound, now: typeof now === "number" ? now : null }];
    }),
  );
}

export function acceptedOf(rows: Row[], golden: Golden): Golden {
  const moved = new Set(compared(rows, golden).map(({ row }) => row));
  return Object.fromEntries(
    rows.map(({ name, cells }) => [name, moved.has(name) ? cells : golden[name]]),
  );
}
