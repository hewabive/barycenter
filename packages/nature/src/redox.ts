import { ERUPTED, type Flows, reducingVentedOf, ventedAlong, type Warmth } from "./heat.ts";
import { weightOf } from "./interior.ts";
import { type Cover, laidFerric, type Melt, oxygenShared, type Sea } from "./oxygen.ts";
import { EARTH_GRAVITY, EARTH_MELT, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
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
  mantle: number;
  flows: Flows;
}

export interface Breathing {
  time: number;
  flows: Flows;
  freed: number;
  volcanic: number;
  redox: number;
  sea: number;
  floor: number;
  air: number;
  mantle: number;
  oxygen: number;
  melt: Melt | null;
  ocean: Sea | null;
  cover: Cover;
  burning?: ((oxygen: number) => number) | null;
  dissolving?: number;
  silicate?: number;
  altered?: number;
  ridge?: number;
  coming?: number;
  heated?: number;
  weathering?: ((oxygen: number) => number) | null;
  oxygenic?:
    | ((oxygen: number, reducing: number, organic: number, sulfur: number, oxide: number) => Lived)
    | null;
  oxide?: ((oxygen: number, organic: number) => number) | null;
}

export interface Lived {
  rate: number;
  omega: number;
  flux: number;
  again: number;
  buried: number;
  fed: number;
  burning: number;
  pyrite: number;
  oxide: number;
}

export interface Breath {
  ledger: Ledger;
  sea: number;
  given: Reductants;
  freeing: number;
  taking: number;
  sink: number;
  spare: number;
  burning: number;
  methane: number;
  dissolving: number;
  silicate: number;
  altered: number;
  ridge: number;
  coming: number;
  heated: number;
  weathered: number;
  sulfur: number;
  pyrite: number;
  sinking: number;
  redox: number;
  fresh: number;
  lived: Lived | null;
}

const OXYGEN_WEIGHT = 0.016;
const IRON_WEIGHT = 0.055845;
const FERROUS_WEIGHT = 0.071844;
const ESCAPING = 2.5e17 / 6.02214076e23;
const AIR_WEIGHT = 28.96;
const SPARE_MOST = 1;
const METAMORPHIC = (2 * 0.6e12) / YEAR / EARTH_MELT;
const METAMORPHIC_RATIO = 0.25;
const SERPENTINE_METHANE = 1 / 16;
const METHANE_HYDROGEN = 4;
const ORGANIC_HYDROGEN = 2;
const METAMORPHIC_POWER = 1.7;
export const CRUST_FERRIC = 0.1;
export const CRUST_IRON = 0.07;
const DRY_OXIDISED = Real.pow(10, -2.5);
const MELT_SULFUR = 800e-6 / 0.032065;
const VENT_SULFUR = 1500e-6 / 0.032065;
const VENT_SULFIDE = [264, 463, 268, 80, 0].map((ppm) => (ppm * 1e-6) / 0.03408 / VENT_SULFUR);
const VENT_DIOXIDE = [1230, 473, 192, 84, 0].map((ppm) => (ppm * 1e-6) / 0.06406 / VENT_SULFUR);
const VENT_PAIR = [490, 359, 227, 109, 0].map((ppm) => (ppm * 1e-6) / 0.06413 / VENT_SULFUR);
export const PYRITE_HYDROGEN = 2.5;
export const SULFATE_HYDROGEN = 1;
export const PYRITE_OXYGEN = (PYRITE_HYDROGEN + SULFATE_HYDROGEN) / 2;
export const FERRIC_OXYGEN = 0.25;
export const SETTLE_HALVINGS = 40;
const NO_FLOWS: Flows = {
  swept: 0,
  renewed: 0,
  buried: 0,
  sunk: 0,
  melted: 0,
  drawn: 0,
  vented: 0,
  crust: 0,
  metamorphosed: 0,
  serpentinized: 0,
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
  mantle: 0,
  flows: NO_FLOWS,
};

export function degassedSulfurOf(pressure: number): number {
  return (
    MELT_SULFUR *
    (ventedAlong(pressure, VENT_SULFIDE) +
      ventedAlong(pressure, VENT_DIOXIDE) +
      2 * ventedAlong(pressure, VENT_PAIR))
  );
}

export function sulfurOf(pressure: number): number {
  return (
    MELT_SULFUR * (3 * ventedAlong(pressure, VENT_SULFIDE) + 4 * ventedAlong(pressure, VENT_PAIR))
  );
}

export function laidSulfurOf(melt: number, sea: number, floor: number, air: number): number {
  return ERUPTED * melt * (sea * degassedSulfurOf(floor) + (1 - sea) * degassedSulfurOf(air));
}

export function pyriteOf(sulfur: number, unpaid: number): number {
  return Math.min(sulfur, Math.max(0, unpaid) / PYRITE_OXYGEN);
}

export function sulfurRatioOf(pressure: number): number {
  return ventedAlong(pressure, VENT_DIOXIDE) / ventedAlong(pressure, VENT_SULFIDE);
}

export function reductantsOf(
  volcanic: number,
  melt: number,
  metamorphosed: number,
  serpentinized: number,
  sea: number,
  ferric: number,
  floor = 0,
  air = 0,
): Reductants {
  return {
    volcanic,
    serpentine: serpentinized * sea,
    metamorphic: metamorphicOf(metamorphosed, ferric),
    sulfur: ERUPTED * melt * (sea * sulfurOf(floor) + (1 - sea) * sulfurOf(air)),
    organic: 0,
  };
}

export function metamorphicOf(metamorphosed: number, ferric: number): number {
  const ratio = ferric / Math.max(1e-9, 1 - ferric);
  return METAMORPHIC * metamorphosed * Real.pow(ratio / METAMORPHIC_RATIO, -METAMORPHIC_POWER);
}

export function methaneOf(given: Reductants): number {
  return (
    SERPENTINE_METHANE * given.serpentine + (given.metamorphic + given.organic) / METHANE_HYDROGEN
  );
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

const LIVED_STRIDE = Real.pow(10, 0.1);
const LIVED_DEPTH = 1e-30;
const LIVED_HALVINGS = 50;

function oxygenLivedOf(
  given: number,
  span: number,
  was: number,
  rateOf: (oxygen: number) => Lived,
): number {
  const most = given + span * rateOf(0).rate;
  if (!(span > 0) || !(most > 0)) {
    return Math.max(0, given);
  }
  const gap = (oxygen: number) => given + span * rateOf(oxygen).rate - oxygen;
  const least = most * LIVED_DEPTH;
  let low = Math.min(most, Math.max(least, was));
  let high = low;
  if (gap(low) >= 0) {
    while (high < most && gap(high) >= 0) {
      low = high;
      high = Math.min(most, high * LIVED_STRIDE);
    }
    if (gap(high) >= 0) {
      return high;
    }
  } else {
    while (low > least && gap(low) < 0) {
      high = low;
      low = Math.max(least, low / LIVED_STRIDE);
    }
    if (gap(low) < 0) {
      return low;
    }
  }
  for (let halving = 0; halving < LIVED_HALVINGS; halving++) {
    const middle = Math.sqrt(low * high);
    if (gap(middle) >= 0) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return Math.sqrt(low * high);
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
  const fresh = laidFerric(step.redox);
  const span = Math.max(0, step.time - ledger.time);
  const was = ledger.flows;
  const now = step.flows;
  const melted = Math.max(0, now.melted - was.melted);
  const melt = span > 0 ? melted / span : 0;
  const standing = Math.max(0, was.crust);
  const crust = Math.max(0, now.crust);
  const passed = Math.max(standing + melted, crust);
  const gone = passed - crust;
  const metamorphosed =
    span > 0 && step.melt === null ? Math.max(0, now.metamorphosed - was.metamorphosed) / span : 0;
  const serpentinized = span > 0 ? Math.max(0, now.serpentinized - was.serpentinized) / span : 0;
  const mixed =
    passed > 0 ? (ledger.ferric * standing + fresh * (passed - standing)) / passed : ledger.ferric;
  const iron = (passed * CRUST_IRON) / IRON_WEIGHT;
  const pool = Math.min(step.mantle, step.melt?.mass ?? 0);
  const through = Math.max(pool, step.melt?.through ?? 0);
  const bath = step.melt === null ? 0 : Math.min(step.mantle, through + melted);
  const { magma, rock } = pooledOf(ledger, bath, step.mantle);
  const freeing = Math.max(0, step.freed - ledger.freed) / (2 * OXYGEN_WEIGHT);
  const brought = ledger.oxygen + ledger.dissolved + magma + freeing + step.oxygen * span;
  const held = Math.max(0, brought);
  const owed = held - brought;
  const ferrous = (1 - fresh) * CRUST_IRON * (FERROUS_WEIGHT / IRON_WEIGHT);
  const drying =
    step.melt === null
      ? ((1 - step.sea) * DRY_OXIDISED * ferrous * melt * 0.5) / FERROUS_WEIGHT / 2
      : 0;
  const heated = step.heated ?? 0;
  const sulfur =
    step.melt === null && step.sea > 0 ? laidSulfurOf(melt, step.sea, step.floor, step.air) : 0;
  const breathing = step.oxygenic ?? null;
  const weathering = step.weathering ?? null;
  const weatheredAt = (oxygen: number) => (weathering === null ? 0 : weathering(oxygen));
  const starting = ledger.oxygen + ledger.dissolved;
  const laying = breathing === null || !(iron > 0) ? null : (step.oxide ?? null);
  const oxide = laying === null ? 0 : Math.max(0, laying(starting, weatheredAt(starting)));
  const unheated = {
    ...reductantsOf(step.volcanic, melt, 0, serpentinized, step.sea, fresh, step.floor, step.air),
    organic: ORGANIC_HYDROGEN * heated,
  };
  const givenAt = (share: number): Reductants => ({
    ...unheated,
    metamorphic: metamorphicOf(metamorphosed, share),
  });
  const wantedAt = (share: number) =>
    breathing === null
      ? 0.5 * reducingOf(givenAt(share)) * span + 0.5 * SULFATE_HYDROGEN * sulfur * span
      : 0;
  const takingAt = (share: number) => {
    const paid = step.melt === null ? Math.min(held, wantedAt(share)) : 0;
    return Math.min(held - paid, drying * span);
  };
  const settle = () => {
    const rise = (share: number) =>
      (2 * metamorphicOf(metamorphosed, share) * span + 4 * takingAt(share) + oxide * span) / iron;
    if (!(iron > 0)) {
      return mixed;
    }
    if (mixed + rise(1 - 1e-9) >= 1) {
      return 1 - 1e-9;
    }
    let [low, high] = [mixed, 1 - 1e-9];
    for (let halving = 0; halving < SETTLE_HALVINGS; halving++) {
      const middle = (low + high) / 2;
      if (mixed + rise(middle) > middle) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return (low + high) / 2;
  };
  const ferric = settle();
  const given = givenAt(ferric);
  const reducing = reducingOf(given);
  const gas = breathing === null ? 0.5 * reducing * span : 0;
  const wanted = wantedAt(ferric);
  const paid = step.melt === null ? Math.min(held, wanted) : 0;
  const left = held - paid;
  const taking = Math.min(left, drying * span);
  const sunk = (gone * CRUST_IRON * ferric) / IRON_WEIGHT / 4;
  const drawn = ((passed - standing) * CRUST_IRON * fresh) / IRON_WEIGHT / 4;
  const fed = reducing / 2;
  const free =
    breathing === null
      ? null
      : oxygenLivedOf(left - taking, span, ledger.oxygen + ledger.dissolved, (oxygen) =>
          breathing(oxygen, fed, weatheredAt(oxygen), sulfur, oxide),
        );
  const lived =
    breathing === null || free === null
      ? null
      : breathing(free, fed, weatheredAt(free), sulfur, oxide);
  const burning = step.burning ?? null;
  const used =
    free === null
      ? burntOf(
          left - taking,
          span,
          burning === null && weathering === null
            ? null
            : (oxygen) => (burning === null ? 0 : burning(oxygen)) + weatheredAt(oxygen),
        )
      : 0;
  const after = free ?? left - taking - used;
  const weathered = weatheredAt(after);
  const burnt = free === null ? Math.max(0, used - span * weathered) : 0;
  const shared = oxygenShared(
    after,
    step.cover,
    step.melt === null ? null : { ...step.melt, mass: bath },
    step.melt === null ? step.ocean : null,
    wanted,
  );
  const unpaid = wanted - paid - shared.paid;
  const laid = lived === null ? pyriteOf(sulfur * span, unpaid) : 0;
  const unspent = Math.max(0, unpaid) - PYRITE_OXYGEN * laid;
  const unburnt = gas > 0 ? Math.min(1, Math.max(0, unpaid) / gas) : 0;
  const methane = Math.min(unburnt * methaneOf(given), span > 0 ? unspent / (2 * span) : 0);
  const below = Math.max(0, after - shared.paid - shared.aloft);
  const taken = step.melt === null ? 0 : below;
  const staying = bath > 0 ? pool / bath : 1;
  const vented = 0.5 * given.volcanic * span;
  const paying = vented - owed;
  const bathed = taken + (step.melt === null ? 0 : paying);
  const kept = (step.melt === null ? paying : 0) + 0.5 * given.serpentine * span;
  return {
    ledger: {
      time: step.time,
      freed: Math.max(ledger.freed, step.freed),
      oxygen: shared.aloft,
      dissolved: below - taken,
      magma: staying * bathed,
      rock: rock + (1 - staying) * bathed + kept + sunk - drawn,
      pool,
      ferric,
      mantle: step.mantle,
      flows: now,
    },
    sea: step.sea,
    given,
    freeing: span > 0 ? freeing / span : 0,
    taking: span > 0 ? taking / span : 0,
    sink:
      lived === null
        ? (span > 0 ? (wanted - PYRITE_OXYGEN * laid + used) / span : 0.5 * reducing) +
          drying -
          step.oxygen
        : drying - step.oxygen - lived.rate,
    spare: span > 0 ? Math.max(0, (2 * unspent) / span - METHANE_HYDROGEN * methane) : 0,
    burning: lived === null ? (span > 0 ? burnt / span : 0) : lived.burning,
    methane,
    dissolving: step.dissolving ?? 0,
    silicate: step.silicate ?? 0,
    altered: step.altered ?? 0,
    ridge: step.ridge ?? 0,
    coming: step.coming ?? 0,
    heated,
    weathered,
    sulfur,
    pyrite: lived === null ? (span > 0 ? laid / span : 0) : lived.pyrite,
    sinking: span > 0 ? gone / span : 0,
    redox: step.redox,
    fresh,
    lived,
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
  const water = Math.max(0, physics.ice * physics.mass - vent.held);
  const core = physics.iron > 0 ? physics.iron / (physics.iron + physics.rock) : 0;
  const floor = sea > 0 ? weightOf(water, physics.mass - water, core) / sea : 0;
  return reductantsOf(
    reducingVentedOf(
      { carbon: vent.carbon, redox: vent.redoxNow },
      warmth.venting,
      sea,
      floor,
      physics.air,
    ),
    warmth.magma,
    warmth.metamorphosing,
    warmth.serpentinizing,
    sea,
    vent.ferric,
    floor,
    physics.air,
  );
}
