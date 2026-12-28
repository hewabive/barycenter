import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_GLOW,
} from "./physics.ts";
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

export interface Veil {
  depth: number;
  rise: number;
}

export interface Face {
  height: number;
  flare: number;
}

export const SHONE = { flat: 2 / (3 * Math.PI), down: 1 / 2, flare: 9 / 7 - 1, cloud: 10 };
const CLOUD = SHONE.cloud * SHONE.cloud * SHONE.cloud * SHONE.cloud;
const OPACITY = 1e-3;
const EVAPORATING = { opacity: 2e77, heat: -24 };
const DEPTHS = { thick: (1 / 2) * (3 / 8), thin: 2 * 2 * 2.4 };
const CLIMBS = { flared: 0.5, grains: 2, vapour: EVAPORATING.heat + 0.5 };
const WARMED = { rounds: 60, close: 1e-3 };
export const VEIL = { opacity: 130, share: 1e-3, ring: 0.4, bend: 8 / 7 };
const FACED = { rounds: 100, close: 1e-9, most: 12, first: 3 };
export const HOT = { stirring: 3e-2, heat: 900, wide: 12.5 };
const WALL = {
  glow: 1.92 * SUN_GLOW,
  power: 0.6,
  beyond: 201.28,
  heats: [
    [0.05, 1556],
    [0.069, 1506],
    [0.0719, 1470],
    [0.075, 1356],
    [0.0783, 1221],
    [0.0817, 1074],
    [0.0853, 1034],
    [0.0929, 995],
    [0.097, 972],
    [0.1012, 936],
    [0.1056, 905],
    [0.1102, 896],
    [0.1201, 884],
    [0.1253, 859],
    [0.1308, 839],
    [0.1365, 819],
    [0.1424, 777],
    [0.1487, 717],
    [0.1551, 649],
    [0.1619, 584],
    [0.169, 531],
    [0.1764, 502],
    [0.2, 465],
    [0.3, 367.5],
  ],
};
const WALLED = WALL.heats.map(([orbit, heat]) => ({
  at: Real.log(orbit * ASTRONOMICAL_UNIT),
  heat: Real.log(heat),
}));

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

export function stirredBy(stirring: number, heat: number): number {
  const more = HOT.stirring - stirring;
  return more > 0 ? stirring + more / (1 + Real.exp((HOT.heat - heat) / HOT.wide)) : stirring;
}

export function wallOf(glow: number): (logOrbit: number) => number {
  const shift = WALL.power * Real.log(WALL.glow / glow);
  const [first, last] = [WALLED[0], WALLED[WALLED.length - 1]];
  return (logOrbit) => {
    const at = logOrbit + shift;
    if (at >= last.at) {
      return 0;
    }
    const next = WALLED.findIndex((one) => one.at > at);
    const [low, high] = [WALLED[Math.max(0, next - 1)], WALLED[next]];
    const heat =
      at <= first.at
        ? first.heat - (at - first.at) / 2
        : low.heat + ((high.heat - low.heat) * (at - low.at)) / (high.at - low.at);
    const beyond = Real.log(WALL.beyond) - (at - Real.log(ASTRONOMICAL_UNIT)) / 2;
    return Math.max(0, Real.exp(4 * heat) - Real.exp(4 * beyond));
  };
}

const crestOf = (height: number) => 4 / (3 * height + Math.sqrt(height * height + 8));

export function faceOf(
  { depth, rise }: Veil,
  ring: number,
  slim: number,
  guess = FACED.first,
): Face {
  const above = depth / Math.sqrt(2 * Math.PI);
  let [low, high, height, flare] = [0, FACED.most, guess, 0];
  let last = Number.POSITIVE_INFINITY;
  for (let round = 0; round < FACED.rounds; round++) {
    const crest = crestOf(height);
    const steep = height / crest;
    flare = Math.max(0, (steep * SHONE.flare + VEIL.bend * rise) / (steep + VEIL.bend));
    const caught = ring + flare * height * slim;
    const left = above * crest * Real.exp(-(height * height) / 2);
    const miss = left > 0 ? Real.log(left / caught) : Number.NEGATIVE_INFINITY;
    if (miss > 0) {
      low = height;
    } else {
      high = height;
    }
    if (Math.abs(miss) < FACED.close || high - low < FACED.close) {
      return { height, flare };
    }
    const next = height * (1 + miss / (steep + 1));
    const isNearer = 2 * Math.abs(miss) <= Math.abs(last) && next > low && next < high;
    height = isNearer ? next : (low + high) / 2;
    last = miss;
  }
  missedAt("face");
  return { height, flare };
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

export function raisedOf(
  { flat, flared, thin, grains, vapour }: Warmth,
  { glow, grazing }: Shone,
  surface: number,
  heat: number,
): number {
  const [root, squared] = [Math.sqrt(heat), heat * heat];
  const lit = flared * glow * root;
  const eighth = squared * squared * squared * squared;
  const own = surface * surface * squared * grains;
  const bared = (vapour * surface * surface * surface * root) / (eighth * eighth * eighth);
  const rest = flat * grazing + CLOUD + thin + Math.min(own, bared);
  return lit > 0 ? Math.max(0, squared * squared - rest) / lit : 1;
}

export function midHeatOf(
  { flat, flared, thin, grains, vapour }: Warmth,
  { glow, grazing }: Shone,
  surface: number,
  guess = 100,
  wall = 0,
  raised = 1,
): number {
  const rest = flat * grazing + CLOUD + thin + wall;
  const lit = flared * glow * raised;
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
