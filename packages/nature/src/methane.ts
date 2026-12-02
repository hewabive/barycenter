import { EARTH_RADIUS, YEAR } from "./physics.ts";

export interface Methane {
  share: number;
  escaping: number;
  burnt: number;
  fled: number;
  freed: number;
}

const EARTH_FACE = 4 * Math.PI * EARTH_RADIUS ** 2;
const BURNING_MOST = 11.8e12 / YEAR / EARTH_FACE;
const BURNING_HALF = 5.6e-4;
const SHARE_MOST = 1;
const NONE: Methane = { share: 0, escaping: 0, burnt: 0, fled: 0, freed: 0 };

export function burningOf(share: number, face: number): number {
  return (BURNING_MOST * face * share) / (share + BURNING_HALF);
}

export function methaneHeld(flux: number, face: number, fleeing: number): Methane {
  if (!(flux > 0) || !(fleeing > 0) || !(face > 0)) {
    return NONE;
  }
  const middle = fleeing * BURNING_HALF + BURNING_MOST * face - flux;
  const root = Math.sqrt(middle ** 2 + 4 * fleeing * flux * BURNING_HALF);
  const solved =
    middle >= 0 ? (2 * flux * BURNING_HALF) / (middle + root) : (root - middle) / (2 * fleeing);
  const share = Math.min(SHARE_MOST, solved);
  const carried = fleeing * 2 * share;
  const escaping = carried / 2;
  const burnt = solved > SHARE_MOST ? burningOf(share, face) : flux - escaping;
  return { share, escaping, burnt, fled: 2 * carried, freed: 2 * burnt };
}
