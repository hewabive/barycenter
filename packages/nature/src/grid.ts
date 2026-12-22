import * as Real from "./real.ts";
import type { Physics } from "./types.ts";

function cutsOf(degrees: number): Float64Array {
  const half = 90 / degrees;
  const north = Array.from({ length: half + 1 }, (_, cut) =>
    cut === half ? 1 : Real.sin((cut * degrees * Math.PI) / 180),
  );
  return Float64Array.from({ length: 2 * half + 1 }, (_, cut) =>
    cut < half ? -north[half - cut] : north[cut - half],
  );
}

const BAND_DEGREES = 5;
export const CUTS = cutsOf(BAND_DEGREES);
export const BANDS = CUTS.length - 1;
export const MEAN_WIDTH = 2 / BANDS;
export const WIDTHS = Float64Array.from(
  { length: BANDS },
  (_, band) => CUTS[band + 1] - CUTS[band],
);
export const SIZES = Float64Array.from(WIDTHS, (width) => width / MEAN_WIDTH);

export function sampleAt(band: number, part: number): number {
  return CUTS[band] + part * WIDTHS[band];
}

export const MIDDLES = Float64Array.from({ length: BANDS }, (_, band) => sampleAt(band, 0.5));
export const WEIGHTS = Float64Array.from(WIDTHS, (width) => width / 2);
export const STEPS = Float64Array.from(
  { length: BANDS + 1 },
  (_, face) => (WIDTHS[Math.max(0, face - 1)] + WIDTHS[Math.min(BANDS - 1, face)]) / 2,
);

export function faceAt(values: ArrayLike<number>, face: number): number {
  const lean = WIDTHS[face - 1] / 2 / STEPS[face];
  return (1 - lean) * values[face - 1] + lean * values[face];
}

export function lineAt(values: ArrayLike<number>, line: number): number {
  let band = 0;
  while (band < BANDS - 2 && MIDDLES[band + 1] <= line) {
    band++;
  }
  const from = MIDDLES[band];
  const part = (line - from) / (MIDDLES[band + 1] - from);
  return values[band] + part * (values[band + 1] - values[band]);
}

export function coveredShare(spans: number[], band: number): number {
  const from = CUTS[band];
  const width = WIDTHS[band];
  let share = 0;
  for (let at = 0; at + 1 < spans.length; at += 2) {
    share += Math.max(0, Math.min(from + width, spans[at + 1]) - Math.max(from, spans[at]));
  }
  return share / width;
}

export interface Profile {
  frozen: number;
  snowed: number;
  stores: number[];
}

function shareAt(values: ArrayLike<number> | undefined, line: number): number {
  return values === undefined || values.length !== BANDS
    ? 0
    : Math.min(1, Math.max(0, lineAt(values, line)));
}

export function profileAt(physics: Physics, line: number): Profile {
  const { winter, bands } = physics;
  return {
    frozen: shareAt(winter?.sea, line),
    snowed: shareAt(winter?.land, line),
    stores: (bands?.stores ?? []).map(({ spans }) =>
      shareAt(
        Array.from(SIZES, (_, band) => coveredShare(spans, band)),
        line,
      ),
    ),
  };
}

export const ROW_DEGREES = 0.5;
export const ROW_CUTS = cutsOf(ROW_DEGREES);
export const ROWS = ROW_CUTS.length - 1;
export const ROW_WEIGHTS = Float64Array.from(
  { length: ROWS },
  (_, row) => (ROW_CUTS[row + 1] - ROW_CUTS[row]) / 2,
);

export type Links = [part: number, share: number][][];

export function linksOf(from: ArrayLike<number>, to: ArrayLike<number>): Links {
  return Array.from({ length: to.length - 1 }, (_, band) => {
    const [low, high] = [to[band], to[band + 1]];
    const parts: [number, number][] = [];
    for (let part = 0; part + 1 < from.length; part++) {
      const overlap = Math.min(high, from[part + 1]) - Math.max(low, from[part]);
      if (overlap > 0) {
        parts.push([part, overlap / (high - low)]);
      }
    }
    return parts;
  });
}

export function gatheredBy(links: Links, values: ArrayLike<number>): number[] {
  return links.map((parts) => {
    let sum = 0;
    for (const [part, share] of parts) {
      sum += share * values[part];
    }
    return sum;
  });
}

export function curvesGatheredBy(links: Links, curves: readonly ArrayLike<number>[]): number[][] {
  const length = curves[0].length;
  return links.map((parts) => {
    const sums = new Array<number>(length).fill(0);
    for (const [part, share] of parts) {
      const curve = curves[part];
      for (let at = 0; at < length; at++) {
        sums[at] += share * curve[at];
      }
    }
    return sums;
  });
}

export const ROW_LINKS = linksOf(ROW_CUTS, CUTS);

if (
  BANDS % 2 !== 0 ||
  SIZES.some((size, band) => !(size > 0) || size !== SIZES[BANDS - 1 - band]) ||
  ROW_LINKS.some((parts) => parts.length !== ROWS / BANDS)
) {
  throw new RangeError(
    "The bands must be even in count, ordered, mirrored about the equator and gather whole rows.",
  );
}
