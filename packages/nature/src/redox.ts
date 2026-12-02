import { EARTH_MELT, EARTH_SEA } from "./carbon.ts";
import { ERUPTED, type Flows, type Warmth } from "./heat.ts";
import { type Cover, type Melt, oxygenShared, type Sea } from "./oxygen.ts";
import { EARTH_AIR, EARTH_GRAVITY, gravityOf, YEAR } from "./physics.ts";
import type { Physics } from "./types.ts";

export interface Reductants {
  volcanic: number;
  serpentine: number;
  metamorphic: number;
  sulfur: number;
  organic: number;
}

export interface Ledger {
  time: number;
  freed: number;
  oxygen: number;
  dissolved: number;
  magma: number;
  rock: number;
  pool: number;
  ferric: number;
  flows: Flows;
}

export interface Breathing {
  time: number;
  flows: Flows;
  freed: number;
  volcanic: number;
  plates: boolean;
  sea: number;
  floor: number;
  air: number;
  mantle: number;
  oxygen: number;
  melt: Melt | null;
  ocean: Sea | null;
  cover: Cover;
  burning?: ((oxygen: number) => number) | null;
  organic?: number;
}

export interface Breath {
  ledger: Ledger;
  given: Reductants;
  freeing: number;
  taking: number;
  sink: number;
  spare: number;
  burning: number;
  methane: number;
}

const OXYGEN_WEIGHT = 0.016;
const IRON_WEIGHT = 0.055845;
const FERROUS_WEIGHT = 0.071844;
const ESCAPING = 2.5e17 / 6.02214076e23;
const AIR_WEIGHT = 28.96;
const SPARE_MOST = 1;
const SERPENTINE = 1.2e12 / YEAR / (EARTH_MELT * EARTH_SEA);
const METAMORPHIC = (2 * 0.6e12) / YEAR / EARTH_MELT;
const METAMORPHIC_RATIO = 0.25;
const SERPENTINE_METHANE = 1 / 16;
const METHANE_HYDROGEN = 4;
const METAMORPHIC_POWER = 1.7;
export const CRUST_FERRIC = 0.1;
const CRUST_IRON = 0.07;
const DRY_OXIDISED = 10 ** -2.5;
const MELT_SULFUR = 800e-6 / 0.032065;
const SULFUR_PRESSURES = [1, 20, 100, 400, 2000].map((bar) => Math.log(bar * EARTH_AIR));
const SULFUR_LEFT = [0.9, 0.69, 0.38, 0.15, 0];
const SULFUR_SHARES = [
  [0.01, 0.07, 0.02],
  [0.06, 0.03, 0.03],
  [0.06, 0.02, 0.03],
  [0.03, 0.02, 0.02],
  [0.03, 0.02, 0.02],
];
const SULFUR_REDUCING = SULFUR_SHARES.map(
  ([sulfide, dioxide, pair]) => (3 * sulfide + 4 * pair) / (sulfide + dioxide + 2 * pair),
);
const NO_FLOWS: Flows = {
  swept: 0,
  renewed: 0,
  buried: 0,
  sunk: 0,
  melted: 0,
  vented: 0,
  crust: 0,
};

export const EMPTY_LEDGER: Ledger = {
  time: 0,
  freed: 0,
  oxygen: 0,
  dissolved: 0,
  magma: 0,
  rock: 0,
  pool: 0,
  ferric: CRUST_FERRIC,
  flows: NO_FLOWS,
};

function sulfurIndex(at: number): number {
  let index = SULFUR_PRESSURES.length - 1;
  while (index >= 0 && !(at >= SULFUR_PRESSURES[index])) {
    index -= 1;
  }
  return index;
}

function sulfurAlong(at: number, index: number, list: number[]): number {
  if (index >= SULFUR_PRESSURES.length - 1) {
    return list[list.length - 1];
  }
  const part =
    (at - SULFUR_PRESSURES[index]) / (SULFUR_PRESSURES[index + 1] - SULFUR_PRESSURES[index]);
  return list[index] + (list[index + 1] - list[index]) * part;
}

export function degassedSulfurOf(pressure: number): number {
  const at = Math.log(Math.max(pressure, EARTH_AIR));
  return MELT_SULFUR * sulfurAlong(at, sulfurIndex(at), SULFUR_LEFT);
}

export function sulfurOf(pressure: number): number {
  const at = Math.log(Math.max(pressure, EARTH_AIR));
  const index = sulfurIndex(at);
  return (
    MELT_SULFUR * sulfurAlong(at, index, SULFUR_LEFT) * sulfurAlong(at, index, SULFUR_REDUCING)
  );
}

export function reductantsOf(
  volcanic: number,
  melt: number,
  plates: boolean,
  sea: number,
  ferric: number,
  floor = 0,
  air = 0,
): Reductants {
  const ratio = ferric / Math.max(1e-9, 1 - ferric);
  return {
    volcanic,
    serpentine: plates ? SERPENTINE * melt * sea : 0,
    metamorphic: METAMORPHIC * melt * (ratio / METAMORPHIC_RATIO) ** -METAMORPHIC_POWER,
    sulfur: ERUPTED * melt * (sea * sulfurOf(floor) + (1 - sea) * sulfurOf(air)),
    organic: 0,
  };
}

export function methaneOf(given: Reductants): number {
  return SERPENTINE_METHANE * given.serpentine + given.metamorphic / METHANE_HYDROGEN;
}

export function reducingOf(given: Reductants): number {
  return given.volcanic + given.serpentine + given.metamorphic + given.sulfur + given.organic;
}

function pooledOf(
  { magma, rock, pool }: Ledger,
  mass: number,
  mantle: number,
): Pick<Ledger, "magma" | "rock"> {
  const melting =
    mass > pool && mantle > pool ? rock * Math.min(1, (mass - pool) / (mantle - pool)) : 0;
  const freezing = mass < pool ? magma * (1 - mass / pool) : 0;
  return { magma: magma + melting - freezing, rock: rock - melting + freezing };
}

function burntOf(free: number, span: number, burning: ((oxygen: number) => number) | null): number {
  if (burning === null || !(span > 0) || !(free > 0) || !(span * burning(free) > 0)) {
    return 0;
  }
  let [low, high] = [0, free];
  for (let halving = 0; halving < 60; halving++) {
    const middle = (low + high) / 2;
    if (middle < span * burning(free - middle)) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
}

export function breathOf(ledger: Ledger, step: Breathing): Breath {
  const span = Math.max(0, step.time - ledger.time);
  const was = ledger.flows;
  const now = step.flows;
  const melted = Math.max(0, now.melted - was.melted);
  const melt = span > 0 ? melted / span : 0;
  const lost = -Math.expm1(
    -Math.max(0, now.renewed - was.renewed + now.buried - was.buried + now.sunk - was.sunk),
  );
  const kept = Math.max(0, was.crust) * (1 - lost);
  const passed = kept + melted;
  const mixed =
    passed > 0 ? (ledger.ferric * kept + CRUST_FERRIC * melted) / passed : ledger.ferric;
  const iron = (passed * CRUST_IRON) / IRON_WEIGHT;
  const pool = Math.min(step.mantle, step.melt?.mass ?? 0);
  const bath = step.melt === null ? 0 : Math.min(step.mantle, pool + melted);
  const { magma, rock } = pooledOf(ledger, bath, step.mantle);
  const freeing = Math.max(0, step.freed - ledger.freed) / (2 * OXYGEN_WEIGHT);
  const held = ledger.oxygen + ledger.dissolved + magma + freeing + step.oxygen * span;
  const ferrous = (1 - mixed) * CRUST_IRON * (FERROUS_WEIGHT / IRON_WEIGHT);
  const drying =
    step.melt === null
      ? ((1 - step.sea) * DRY_OXIDISED * ferrous * melt * 0.5) / FERROUS_WEIGHT / 2
      : 0;
  const settle = (taking: number) => {
    const rise = (share: number) =>
      iron > 0
        ? (2 * reductantsOf(0, melt, false, 0, share).metamorphic * span + 4 * taking) / iron
        : 0;
    if (!(iron > 0)) {
      return mixed;
    }
    if (mixed + rise(1 - 1e-9) >= 1) {
      return 1 - 1e-9;
    }
    let [low, high] = [mixed, 1 - 1e-9];
    for (let halving = 0; halving < 40; halving++) {
      const middle = (low + high) / 2;
      if (mixed + rise(middle) > middle) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return (low + high) / 2;
  };
  const first = settle(0);
  const given = {
    ...reductantsOf(step.volcanic, melt, step.plates, step.sea, first, step.floor, step.air),
    organic: step.organic ?? 0,
  };
  const reducing = reducingOf(given);
  const wanted = 0.5 * reducing * span;
  const paid = step.melt === null ? Math.min(held, wanted) : 0;
  const left = held - paid;
  const taking = Math.min(left, drying * span);
  const ferric = taking > 0 ? settle(taking) : first;
  const burnt = burntOf(left - taking, span, step.burning ?? null);
  const shared = oxygenShared(
    left - taking - burnt,
    step.cover,
    step.melt === null ? null : { ...step.melt, mass: bath },
    step.melt === null ? step.ocean : null,
    wanted,
  );
  const unpaid = wanted - paid - shared.paid;
  const unburnt = wanted > 0 ? Math.max(0, unpaid) / wanted : 0;
  const methane = unburnt * methaneOf(given);
  const below = Math.max(0, left - taking - burnt - shared.paid - shared.aloft);
  const taken = step.melt === null ? 0 : below;
  const staying = bath > 0 ? pool / bath : 1;
  return {
    ledger: {
      time: step.time,
      freed: Math.max(ledger.freed, step.freed),
      oxygen: shared.aloft,
      dissolved: below - taken,
      magma: staying * taken,
      rock: rock + (1 - staying) * taken,
      pool,
      ferric,
      flows: now,
    },
    given,
    freeing: span > 0 ? freeing / span : 0,
    taking: span > 0 ? taking / span : 0,
    sink: 0.5 * reducing + drying - step.oxygen + (span > 0 ? burnt / span : 0),
    spare:
      span > 0 ? Math.max(0, (2 * Math.max(0, unpaid)) / span - METHANE_HYDROGEN * methane) : 0,
    burning: span > 0 ? burnt / span : 0,
    methane,
  };
}

export interface Escape {
  moles: number;
  escaping: number;
}

export function escapeOf(face: number, pull: number, heavy: number[], weights: number[]): Escape {
  let moles = 0;
  let mass = 0;
  for (let index = 0; index < heavy.length; index++) {
    moles += heavy[index] / weights[index];
    mass += heavy[index];
  }
  return {
    moles,
    escaping:
      moles > 0 ? ESCAPING * face * (pull / EARTH_GRAVITY) * (mass / moles / AIR_WEIGHT) : 0,
  };
}

export function hydrogenOf(
  spare: number,
  face: number,
  pull: number,
  heavy: number[],
  weights: number[],
): number {
  const { moles, escaping } = escapeOf(face, pull, heavy, weights);
  if (!(moles > 0) || !(spare > 0)) {
    return 0;
  }
  return 2 * Math.min(SPARE_MOST, spare / escaping) * moles;
}

export function givingOf(physics: Physics, warmth: Warmth): Reductants | null {
  const { vent } = physics;
  if (vent === undefined || warmth.given === null || warmth.mantle === null) {
    return null;
  }
  const sea = physics.bands?.flooded ?? 0;
  const face = 4 * Math.PI * physics.radius ** 2;
  const water = Math.max(0, physics.ice * physics.mass - vent.held);
  const floor = sea > 0 ? (gravityOf(physics.mass, physics.radius) * water) / (sea * face) : 0;
  return reductantsOf(
    warmth.given.reducing,
    warmth.magma,
    warmth.plates,
    sea,
    vent.ferric,
    floor,
    physics.air,
  );
}
