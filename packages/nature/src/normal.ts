import * as Real from "./real.ts";

const ACKLAM = {
  low: [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269],
  lowTail: [-30.66479806614716, 2.506628277459239],
  high: [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972],
  highTail: [-13.28068155288572, 1],
  edge: [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734],
  edgeTail: [4.374664141464968, 2.938163982698783],
  edgeLow: [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416],
};

function series(factors: number[], value: number): number {
  return factors.reduce((sum, factor) => sum * value + factor, 0);
}

export function deviateOf(share: number): number {
  const part = 0.02425;
  if (share < part || share > 1 - part) {
    const tail = Math.sqrt(-2 * Real.log(Math.min(share, 1 - share)));
    const found =
      series([...ACKLAM.edge, ...ACKLAM.edgeTail], tail) / series([...ACKLAM.edgeLow, 1], tail);
    return share < part ? found : -found;
  }
  const middle = share - 0.5;
  const square = middle * middle;
  return (
    (series([...ACKLAM.low, ...ACKLAM.lowTail], square) * middle) /
    series([...ACKLAM.high, ...ACKLAM.highTail], square)
  );
}

export function cumulativeOf(deviate: number): number {
  const part = 1 / (1 + (0.3275911 * Math.abs(deviate)) / Math.SQRT2);
  const sum = series([1.061405429, -1.453152027, 1.421413741, -0.284496736, 0.254829592, 0], part);
  const error = 1 - sum * Real.exp(-Real.pow(deviate, 2) / 2);
  return deviate < 0 ? (1 - error) / 2 : (1 + error) / 2;
}
