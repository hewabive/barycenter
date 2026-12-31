export const FEW = 3;
export const SURE = 0.95;
const REACH = 4;
const STEPS = 400;
const NONE_COUNTED = "none counted";

export interface Drawn {
  value: number;
  sigma: number;
}

export const whereEmpty = (few: number, least: number): "near" | "out" =>
  few < least ? "out" : "near";

export function againOf({ value, sigma }: Drawn, whereAt: (drawn: Drawn) => string): number {
  const here = whereAt({ value, sigma });
  let [same, whole] = [0, 0];
  for (let step = -STEPS; step <= STEPS; step++) {
    const away = (REACH * step) / STEPS;
    const weight = Math.exp(-(away ** 2) / 2);
    const other = value + away * sigma;
    const spread = value > 0 && other > 0 ? sigma * Math.sqrt(other / value) : sigma;
    whole += weight;
    same += whereAt({ value: other, sigma: spread }) === here ? weight : 0;
  }
  return same / whole;
}

export function unsureOf(drawn: Drawn, whereAt: (drawn: Drawn) => string): string | null {
  const again = drawn.sigma > 0 ? againOf(drawn, whereAt) : 1;
  return again < SURE ? `${Math.floor(100 * again)} %` : null;
}

export function againAmong(hits: number): string | null {
  const again = 1 - Math.exp(-hits);
  return hits === 0 ? NONE_COUNTED : again < SURE ? `${Math.floor(100 * again)} %` : null;
}

export const unsureEmpty = (few: number, [least, most]: [number, number]): string | null =>
  few < least || (least <= 0 && few <= most) ? null : NONE_COUNTED;
