import { BOLTZMANN, DALTON, GAS_WEIGHT, GRAVITY, RADIATION } from "./physics.ts";
import * as Real from "./real.ts";
import { missedAt } from "./solve.ts";

export interface Shone {
  glow: number;
  grazing: number;
}

export interface Warmth {
  flat: number;
  flared: number;
  thin: number;
  grains: number;
  vapour: number;
}

export const SHONE = { flat: 2 / (3 * Math.PI), down: 1 / 2, flare: 9 / 7 - 1, cloud: 10 };
const CLOUD = SHONE.cloud * SHONE.cloud * SHONE.cloud * SHONE.cloud;
const OPACITY = 1e-3;
const EVAPORATING = { opacity: 2e77, heat: -24 };
const DEPTHS = { thick: (1 / 2) * (3 / 8), thin: 2 * 2 * 2.4 };
const CLIMBS = { flared: 0.5, grains: 2, vapour: EVAPORATING.heat + 0.5 };
const WARMED = { rounds: 60, close: 1e-3 };

export const gasSoundOf = (heat: number) => (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);

export function opacityOf(heat: number, metals: number): number {
  return OPACITY * heat * Real.pow(10, metals);
}

export function gasOpacityOf(heat: number, density: number, metals: number): number {
  return Math.min(
    opacityOf(heat, metals),
    EVAPORATING.opacity * density * Real.pow(heat, EVAPORATING.heat),
  );
}

export function warmthOf(mass: number, metals: number, viscosity: number, orbit: number): Warmth {
  const cubed = orbit * orbit * orbit;
  const turn = Math.sqrt((GRAVITY * mass) / cubed);
  const sound = gasSoundOf(1);
  const opaque = opacityOf(1, metals);
  const spread = 4 * Math.PI * RADIATION * cubed;
  const freed = ((9 / 4) * viscosity * sound * turn) / RADIATION;
  const thick = DEPTHS.thick * freed;
  return {
    flat: SHONE.flat / spread,
    flared: (SHONE.down * SHONE.flare * Math.sqrt(sound)) / (turn * spread),
    thin: freed / (DEPTHS.thin * opaque),
    grains: thick * opaque,
    vapour: (thick * EVAPORATING.opacity * turn) / (Math.sqrt(2 * Math.PI) * Math.sqrt(sound)),
  };
}

export function midHeatOf(
  { flat, flared, thin, grains, vapour }: Warmth,
  { glow, grazing }: Shone,
  surface: number,
  guess = 100,
): number {
  const rest = flat * grazing + CLOUD + thin;
  const lit = flared * glow;
  const own = grains * surface * surface;
  const bared = vapour * surface * surface * surface;
  let heat = guess;
  let [low, high] = [0, Number.POSITIVE_INFINITY];
  for (let round = 0; round < WARMED.rounds; round++) {
    const root = Math.sqrt(heat);
    const squared = heat * heat;
    const fourth = squared * squared;
    const eighth = fourth * fourth;
    const [grained, bare] = [own * squared, (bared * root) / (eighth * eighth * eighth)];
    const shone = lit * root;
    const sum = rest + shone + Math.min(grained, bare);
    const climbing = bare < grained ? CLIMBS.vapour * bare : CLIMBS.grains * grained;
    const climb = 4 - (CLIMBS.flared * shone + climbing) / sum;
    const move = (2 * (sum - fourth)) / (sum + fourth) / climb;
    if (sum > fourth) {
      low = heat;
    } else {
      high = heat;
    }
    heat *= 1 + move + 0.5 * move * move;
    if (Math.abs(move) < WARMED.close) {
      return heat;
    }
    if (heat <= low || heat >= high) {
      heat = (low + high) / 2;
    }
  }
  missedAt("warmth");
  return heat;
}
