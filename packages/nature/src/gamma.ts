import * as Real from "./real.ts";

const LANCZOS = {
  shift: 7,
  first: 0.99999999999980993,
  terms: [
    676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
    12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ],
};
const FRACTION_TERMS = 60;
const SERIES = { terms: 200, close: 1e-16 };

export function gammaOf(power: number): number {
  if (power < 0.5) {
    return Math.PI / (Real.sin(Math.PI * power) * gammaOf(1 - power));
  }
  const at = power - 1;
  const sum = LANCZOS.terms.reduce(
    (total, term, index) => total + term / (at + index + 1),
    LANCZOS.first,
  );
  const reach = at + LANCZOS.shift + 0.5;
  return Math.sqrt(2 * Math.PI) * Real.pow(reach, at + 0.5) * Real.exp(-reach) * sum;
}

function belowOf(power: number, value: number): number {
  let [term, sum] = [1 / power, 1 / power];
  for (let index = 1; index <= SERIES.terms; index++) {
    term *= value / (power + index);
    sum += term;
    if (Math.abs(term) <= SERIES.close * Math.abs(sum)) {
      break;
    }
  }
  return Real.pow(value, power) * sum;
}

export function aboveOf(power: number, value: number): number {
  if (value < Math.max(1, power + 1)) {
    return Real.exp(value) * gammaOf(power) - belowOf(power, value);
  }
  let fraction = value + 2 * FRACTION_TERMS + 1 - power;
  for (let index = FRACTION_TERMS; index >= 1; index--) {
    fraction = value + 2 * index - 1 - power - (index * (index - power)) / fraction;
  }
  return Real.pow(value, power) / fraction;
}

export const shareBelow = (power: number, value: number): number =>
  value < Math.max(1, power + 1)
    ? value > 0
      ? (Real.exp(-value) * belowOf(power, value)) / gammaOf(power)
      : 0
    : 1 - (Real.exp(-value) * aboveOf(power, value)) / gammaOf(power);
