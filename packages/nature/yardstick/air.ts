import { type Bound, type Golden, MEASURES } from "../gate/compare.ts";

const LAID_TWICE = "LTT 1445Ab fast";

const planetOf = (row: string) => row.slice(0, row.lastIndexOf(" "));

export function metOf(
  golden: Golden,
  bounds: ReadonlyMap<string, Bound[]>,
  guard: string,
): Map<string, boolean> {
  const met = new Map<string, boolean>();
  for (const [row, asked] of bounds) {
    const planet = planetOf(row);
    const measured = asked.filter(({ source }) => !source.startsWith(guard));
    const cells = golden[row];
    if (cells === undefined) {
      throw new Error(`The golden table of the gate lacks ${row}.`);
    }
    if (planet === LAID_TWICE || (measured.length === 0 && !met.has(planet))) {
      continue;
    }
    const holds = measured.every(({ of, least = Number.NEGATIVE_INFINITY, most = Infinity }) => {
      const value = Number(cells[MEASURES.indexOf(of) + 1]);
      return value >= least && value <= most;
    });
    met.set(planet, (met.get(planet) ?? false) || (measured.length > 0 && holds));
  }
  return met;
}
