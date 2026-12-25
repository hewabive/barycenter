const TEXELS = [2, 3];
export const FINEST = TEXELS[0];
export const RESTED = 1;
const LATE_GAP = 22;
const COUNTED = 12;
const PAUSE = 250;

export interface Gauge {
  texel(area: number): number;
  note(gap: number, area: number): void;
}

export function createGauge(): Gauge {
  let most = Number.POSITIVE_INFINITY;
  let gaps: number[] = [];
  const texel = (area: number) =>
    TEXELS.find((side) => area / side ** 2 <= most) ?? TEXELS[TEXELS.length - 1];
  return {
    texel,
    note(gap, area) {
      if (gap > PAUSE) {
        gaps = [];
        return;
      }
      gaps.push(gap);
      if (gaps.length < COUNTED) {
        return;
      }
      const mean = gaps.reduce((sum, one) => sum + one, 0) / gaps.length;
      const coarser = TEXELS[TEXELS.indexOf(texel(area)) + 1];
      if (mean > LATE_GAP && coarser !== undefined) {
        most = area / coarser ** 2;
      }
      gaps = [];
    },
  };
}
