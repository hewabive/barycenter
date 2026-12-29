export const STANDING = [
  "heat",
  "air",
  "nitrogen",
  "dioxide",
  "oxygen",
  "steam",
  "open",
  "ice",
  "methane",
] as const;
export const TURNING = ["period", "warm", "froze", "thawed"] as const;
export const MEASURES = [...STANDING, ...TURNING] as const;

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
  missed?: `#${number}`;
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
export const WARM_NEAR = 0.05;
const TIMES_PLAIN = [1e-3, 1e4];
const FLOORS: Record<Exclude<Measure, "heat" | "warm">, number> = {
  air: 1e-5,
  nitrogen: 1e-5,
  dioxide: 1e-5,
  oxygen: 1e-5,
  steam: 1e-5,
  open: 0.02,
  ice: 0.02,
  methane: 1e-6,
  period: 1,
  froze: 1e-5,
  thawed: 1e-5,
};

function spanOf(of: Exclude<Measure, "heat" | "warm">, old: number, now: number): number[] {
  return [old, now].map((value) => Math.max(value, FLOORS[of])).sort((left, right) => left - right);
}

function within(of: Measure, old: number, now: number, tolerance: Tolerance): boolean {
  if (of === "heat") {
    return Math.abs(now - old) <= tolerance.heat * Math.abs(old);
  }
  if (of === "warm") {
    return Math.abs(now - old) <= WARM_NEAR;
  }
  const [low, high] = spanOf(of, old, now);
  return high <= tolerance.factor * low;
}

export function gapOf({ of, old, now }: Move): Cell {
  const measure = MEASURES.find((one) => one === of);
  if (measure === undefined || typeof old !== "number" || typeof now !== "number") {
    return `${old ?? "none"} to ${now ?? "none"}`;
  }
  if (measure === "heat") {
    return Number(Math.abs(now / old - 1).toPrecision(2));
  }
  if (measure === "warm") {
    return Number(Math.abs(now - old).toPrecision(2));
  }
  const [low, high] = spanOf(measure, old, now);
  return Number((high / low).toPrecision(3));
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

export function changeOf(of: Measure, old: Cell, now: Cell): string {
  if (typeof old !== "number" || typeof now !== "number") {
    return old === now ? "=" : "other";
  }
  if (of === "heat") {
    const percent = old === 0 ? 0 : 100 * (now / old - 1);
    return Math.abs(percent) < 0.05 ? "=" : `${percent > 0 ? "+" : ""}${percent.toFixed(1)}%`;
  }
  if (of === "warm") {
    const apart = now - old;
    return Math.abs(apart) < 0.0005 ? "=" : `${apart > 0 ? "+" : ""}${apart.toFixed(3)}`;
  }
  const [was, is] = [old, now].map((value) => Math.max(value, FLOORS[of]));
  const times = is / was;
  const plain = times >= TIMES_PLAIN[0] && times < TIMES_PLAIN[1];
  const said = plain ? Number(times.toPrecision(3)) : times.toExponential(0);
  return Math.abs(times - 1) < 0.005 ? "=" : `x${said}`;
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

export function meets({ of, least, most }: Bound, cells: Cell[]): boolean {
  const now = cells[1 + MEASURES.indexOf(of)];
  return (
    typeof now === "number" &&
    now >= (least ?? Number.NEGATIVE_INFINITY) &&
    now <= (most ?? Number.POSITIVE_INFINITY)
  );
}

function judgedBy(rows: Row[], failed: (bound: Bound, cells: Cell[]) => boolean): Break[] {
  return rows.flatMap(({ name, cells, bounds = [] }) =>
    bounds
      .filter((bound) => failed(bound, cells))
      .map((bound) => {
        const now = cells[1 + MEASURES.indexOf(bound.of)];
        return { row: name, bound, now: typeof now === "number" ? now : null };
      }),
  );
}

function missedIn(bound: Bound, cells: Cell[]): boolean {
  const bodied = typeof cells[1 + MEASURES.indexOf(bound.of)] === "number";
  return bound.missed !== undefined && bodied && !meets(bound, cells);
}

export function missedBy(rows: Row[]): Break[] {
  return judgedBy(rows, missedIn);
}

export function brokenBy(rows: Row[]): Break[] {
  return judgedBy(rows, (bound, cells) =>
    bound.missed === undefined ? !meets(bound, cells) : !missedIn(bound, cells),
  );
}

export function acceptedOf(rows: Row[], golden: Golden): Golden {
  const moved = new Set(compared(rows, golden).map(({ row }) => row));
  return Object.fromEntries(
    rows.map(({ name, cells }) => [name, moved.has(name) ? cells : golden[name]]),
  );
}
