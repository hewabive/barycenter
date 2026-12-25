import * as Real from "./real.ts";

export const TRIM_DIGITS = 5;
export const SWITCHING = 1e-4;

const POWERS: number[] = [1];
for (let at = 1; at <= 22; at++) {
  POWERS.push(POWERS[at - 1] * 10);
}

export function toDigits(value: number, digits: number): number {
  const size = Math.abs(value);
  if (size > 0 && size < Number.POSITIVE_INFINITY) {
    const shift = digits - 1 - Math.floor(Real.log10(size));
    if (shift >= -22 && shift <= 22) {
      const scaled = shift >= 0 ? size * POWERS[shift] : size / POWERS[-shift];
      const low = POWERS[digits - 1];
      const fraction = scaled - Math.floor(scaled);
      if (scaled >= low && scaled < 10 * low && Math.abs(fraction - 0.5) > 1e-6) {
        const whole = Math.round(scaled);
        const kept = shift >= 0 ? whole / POWERS[shift] : whole * POWERS[-shift];
        return value < 0 ? -kept : kept;
      }
    }
  }
  return Number(value.toPrecision(digits));
}

export function toDigitsUp(value: number, digits: number): number {
  const kept = toDigits(value, digits);
  return kept >= value ? kept : toDigits(kept + stepOf(value, digits), digits);
}

export function toDigitsDown(value: number, digits: number): number {
  const kept = toDigits(value, digits);
  return kept <= value ? kept : toDigits(kept - stepOf(value, digits), digits);
}

function stepOf(value: number, digits: number): number {
  return Real.pow(10, Math.floor(Real.log10(Math.abs(value))) - digits + 1);
}

export const trim = (value: number) => toDigits(value, TRIM_DIGITS);
