import { FAINT_TRACKS } from "./faints.ts";
import * as Real from "./real.ts";
import { curvedAlong, smooth } from "./spans.ts";

export interface Faint {
  radius: number;
  glow: number;
}

const { fine, since, suns: SUNS, radius: RADII, glow: GLOWS } = FAINT_TRACKS;
const TIMES = Array.from({ length: since.count }, (_, index) => since.from + since.step * index);
const WEIGHTS = SUNS.map(Real.log10);
const HANDED = [0.11, 0.13];
const BROWN = [0.06, 0.07];
const SHRINKING = 1 / 3;
export const FAINT_UNTIL = Real.pow(10, TIMES[TIMES.length - 1]);

const TRACKS_KEPT = 4096;
const tracks = new Map<number, number[][]>();

function trackOf(suns: number): number[][] {
  const known = tracks.get(suns);
  if (known !== undefined) {
    return known;
  }
  const weight = Real.log10(suns);
  const track = [RADII, GLOWS].map((rows) =>
    TIMES.map((_, index) =>
      curvedAlong(
        WEIGHTS,
        rows.map((row) => row[index]),
        weight,
      ),
    ),
  );
  if (tracks.size >= TRACKS_KEPT) {
    tracks.clear();
  }
  tracks.set(suns, track);
  return track;
}

function sharing(from: number, to: number, suns: number): number {
  return smooth(Real.log10(from), Real.log10(to), Real.log10(suns));
}

export function faintShare(suns: number): number {
  const [low, high] = HANDED;
  return suns >= high ? 0 : suns <= low ? 1 : 1 - sharing(low, high, suns);
}

export function brownShare(suns: number): number {
  const [low, high] = BROWN;
  return suns <= low ? 0 : suns >= high ? 1 : sharing(low, high, suns);
}

export function faintAt(suns: number, years: number): Faint {
  const time = Real.log10(years);
  const early = Math.max(0, TIMES[0] - time);
  const place = Math.max(TIMES[0], Math.min(TIMES[TIMES.length - 1], time));
  const [radius, glow] = trackOf(suns).map((row) => fine * curvedAlong(TIMES, row, place));
  return { radius: radius + SHRINKING * early, glow: glow + 2 * SHRINKING * early };
}
