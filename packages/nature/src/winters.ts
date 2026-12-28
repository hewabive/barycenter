import { BANDS } from "./grid.ts";
import type { Winter } from "./types.ts";

const CLOSINGS = 3;

export const NO_SPELLS: number[] = [];

function crossingOf(before: number, from: number, to: number, after: number): number {
  const lead = (to - before) / 2;
  const trail = (after - from) / 2;
  const bend = 3 * (to - from) - 2 * lead - trail;
  const twist = lead + trail - 2 * (to - from);
  let part = from / (from - to);
  for (let closing = 0; closing < CLOSINGS; closing++) {
    const value = from + part * (lead + part * (bend + part * twist));
    const slope = lead + part * (2 * bend + 3 * part * twist);
    if (!(slope * (to - from) > 0)) {
      return part;
    }
    part = Math.min(1, Math.max(0, part - value / slope));
  }
  return part;
}

export function spellsUnder(
  series: ArrayLike<number>,
  band: number,
  count: number,
  level: number,
): number[] {
  const over = (sample: number) => series[((sample + count) % count) * BANDS + band] - level;
  const spells: number[] = [];
  let ends: number | null = null;
  for (let sample = 0; sample < count; sample++) {
    const [from, to] = [over(sample), over(sample + 1)];
    if (from < 0 === to < 0) {
      continue;
    }
    const at = (sample + crossingOf(over(sample - 1), from, to, over(sample + 2))) / count;
    if (to < 0) {
      spells.push(at);
    } else if (spells.length === 0) {
      ends = at + 1;
    } else {
      spells.push(at);
    }
  }
  if (ends !== null) {
    spells.push(ends);
  }
  return spells;
}

export function spanOf(spells: number[]): number {
  return spells.reduce((sum, edge, at) => sum + (at % 2 === 0 ? -edge : edge), 0);
}

export function spelled(sea: number[][], land: number[][]): Pick<Winter, "spells"> {
  const any = (spells: number[][]) => spells.some((ends) => ends.length > 0);
  return any(sea) || any(land)
    ? { spells: { sea: any(sea) ? sea : [], land: any(land) ? land : [] } }
    : {};
}

export function longerOf(one: Winter, other: Winter): Pick<Winter, "spells"> {
  const longer = (ground: "sea" | "land") =>
    Array.from({ length: BANDS }, (_, band) => {
      const [first, second] = [one, other].map((winter) => winter[ground][band] ?? 0);
      return (first >= second ? one : other).spells?.[ground][band] ?? NO_SPELLS;
    });
  return spelled(longer("sea"), longer("land"));
}
