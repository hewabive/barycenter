import * as Real from "./real.ts";
import type { Physics } from "./types.ts";

export const BANDS = 18;
export const MEAN_WIDTH = 2 / BANDS;
export const PLACES = Float64Array.from({ length: BANDS + 1 }, (_, cut) => cut);
export const SIZES = Float64Array.from(
  { length: BANDS },
  (_, band) => PLACES[band + 1] - PLACES[band],
);

export function placeAt(band: number, part: number): number {
  return PLACES[band] + part * SIZES[band];
}

export function sampleAt(band: number, part: number): number {
  return -1 + placeAt(band, part) * MEAN_WIDTH;
}

export const CUTS = Float64Array.from(PLACES, (place) => -1 + place * MEAN_WIDTH);
export const MIDDLES = Float64Array.from({ length: BANDS }, (_, band) => sampleAt(band, 0.5));
export const WIDTHS = Float64Array.from(SIZES, (size) => size * MEAN_WIDTH);
export const WEIGHTS = Float64Array.from(SIZES, (size) => size / BANDS);
export const STEPS = Float64Array.from(
  { length: BANDS + 1 },
  (_, face) => (WIDTHS[Math.max(0, face - 1)] + WIDTHS[Math.min(BANDS - 1, face)]) / 2,
);

export function faceAt(values: ArrayLike<number>, face: number): number {
  const lean = WIDTHS[face - 1] / 2 / STEPS[face];
  return (1 - lean) * values[face - 1] + lean * values[face];
}

export function lineAt(values: ArrayLike<number>, line: number): number {
  const place = (line + 1) / MEAN_WIDTH;
  let band = 0;
  while (band < BANDS - 2 && placeAt(band + 1, 0.5) <= place) {
    band++;
  }
  const from = placeAt(band, 0.5);
  const part = (place - from) / (placeAt(band + 1, 0.5) - from);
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
export const ROWS = 180 / ROW_DEGREES;
const NORTH_CUTS = Array.from({ length: ROWS / 2 + 1 }, (_, cut) =>
  cut === ROWS / 2 ? 1 : Real.sin((cut * ROW_DEGREES * Math.PI) / 180),
);
export const ROW_CUTS = Float64Array.from({ length: ROWS + 1 }, (_, cut) =>
  cut < ROWS / 2 ? -NORTH_CUTS[ROWS / 2 - cut] : NORTH_CUTS[cut - ROWS / 2],
);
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
  SIZES.some((size, band) => !(size > 0) || size !== SIZES[BANDS - 1 - band])
) {
  throw new RangeError("The bands must be even in count, ordered and mirrored about the equator.");
}
