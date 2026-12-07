import { EARTH_AIR, EARTH_GRAVITY, EARTH_RADIUS, YEAR } from "./physics.ts";
import * as Real from "./real.ts";

export interface Methane {
  share: number;
  escaping: number;
  burnt: number;
  fired: number;
  fled: number;
  freed: number;
  taking: number;
}

const EARTH_FACE = 4 * Math.PI * Real.pow(EARTH_RADIUS, 2);
export const EARTH_MOLES = (EARTH_AIR * EARTH_FACE) / EARTH_GRAVITY / 0.02896;
const BURNING_MOST = 11.8e12 / YEAR / EARTH_FACE;
const BURNING_HALF = 5.6e-4;
const FIRING = [3.01509e-3, -0.165902, 3.23771, -25.8957, 71.4316];
const FIRING_LEAST = 8;
const FIRING_MOST = 20;
const FIRING_POWER = 0.7;
const SHARE_MOST = 1;
const NONE: Methane = { share: 0, escaping: 0, burnt: 0, fired: 0, fled: 0, freed: 0, taking: 0 };
export const BURIED = 0.02;
const MAKING = (1 - BURIED) / 4;

export interface Eaten extends Methane {
  eaten: number;
  made: number;
  buried: number;
}

export function burningOf(share: number, face: number): number {
  return (BURNING_MOST * face * share) / (share + BURNING_HALF);
}

const fitAt = (at: number) => FIRING.reduce((sum, factor) => sum * at + factor, 0);

export function firingOf(oxygen: number): number {
  if (!(oxygen > 0)) {
    return 0;
  }
  const at = Real.log10(oxygen * EARTH_MOLES);
  const fit =
    at < FIRING_LEAST ? fitAt(FIRING_LEAST) + at - FIRING_LEAST : fitAt(Math.min(at, FIRING_MOST));
  return (Real.pow(10, fit) * Real.pow(EARTH_MOLES, FIRING_POWER)) / YEAR / EARTH_FACE;
}

function heldOf(share: number, fleeing: number, face: number, firing: number): Methane {
  const escaping = fleeing * share;
  const fired = firing * Real.pow(share, FIRING_POWER);
  const burnt = burningOf(share, face);
  return {
    share,
    escaping,
    burnt,
    fired,
    fled: 4 * escaping,
    freed: 4 * burnt,
    taking: 2 * fired + escaping,
  };
}

export function methaneHeld(
  flux: number,
  face: number,
  fleeing: number,
  oxygen = 0,
  again = 0,
): Methane {
  if (!(flux > 0) || !(fleeing > 0) || !(face > 0)) {
    return NONE;
  }
  const firing = firingOf(oxygen) * face;
  const kept = 1 - 4 * again;
  const run = firing > 0 ? fleeing : fleeing * (1 - 2 * again);
  const middle = run * BURNING_HALF + BURNING_MOST * face * kept - flux;
  const root = Math.sqrt(Real.pow(middle, 2) + 4 * run * flux * BURNING_HALF);
  const solved =
    middle >= 0 ? (2 * flux * BURNING_HALF) / (middle + root) : (root - middle) / (2 * run);
  if (!(firing > 0)) {
    const share = Math.min(SHARE_MOST, solved);
    const escaping = fleeing * share;
    const burnt =
      solved > SHARE_MOST || !(kept > 0) ? burningOf(share, face) : (flux - run * share) / kept;
    return {
      share,
      escaping,
      burnt,
      fired: 0,
      fled: 4 * escaping,
      freed: 4 * burnt + 2 * escaping,
      taking: 0,
    };
  }
  const sinkOf = (share: number) =>
    fleeing * share + burningOf(share, face) * kept + firing * Real.pow(share, FIRING_POWER);
  if (sinkOf(SHARE_MOST) <= flux) {
    return heldOf(SHARE_MOST, fleeing, face, firing);
  }
  let high = Real.log(Math.min(SHARE_MOST, solved, Real.pow(flux / firing, 1 / FIRING_POWER)));
  let low = high - 60;
  for (let halving = 0; halving < 80; halving++) {
    const between = (low + high) / 2;
    if (sinkOf(Real.exp(between)) > flux) {
      high = between;
    } else {
      low = between;
    }
  }
  return heldOf(Real.exp((low + high) / 2), fleeing, face, firing);
}

export function methaneEaten(
  flux: number,
  spare: number,
  face: number,
  fleeing: number,
  oxygen = 0,
  staying = 1,
): Eaten {
  const again = 1 - BURIED * (1 - staying);
  const making = MAKING / again;
  const held = methaneHeld(flux + making * spare, face, fleeing, oxygen, making);
  const eaten = (spare + held.freed) / again;
  return { ...held, eaten, made: MAKING * eaten, buried: BURIED * staying * eaten };
}
