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

export function remapped(values: readonly number[]): number[] {
  const count = values.length;
  const placeOf = (at: number) => at * (BANDS / count);
  return Array.from({ length: BANDS }, (_, band) => {
    let sum = 0;
    for (let at = 0; at < count; at++) {
      const overlap =
        Math.min(PLACES[band + 1], placeOf(at + 1)) - Math.max(PLACES[band], placeOf(at));
      sum += overlap > 0 ? overlap * values[at] : 0;
    }
    return sum / SIZES[band];
  });
}

if (
  BANDS % 2 !== 0 ||
  SIZES.some((size, band) => !(size > 0) || size !== SIZES[BANDS - 1 - band])
) {
  throw new RangeError("The bands must be even in count, ordered and mirrored about the equator.");
}
