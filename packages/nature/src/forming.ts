import { growthsOf, type Linked, steadinessOf, stretchesOf, yieldingOf } from "./chains.ts";
import { type Mixture, metalsOf } from "./cloud.ts";
import { type Core, type CoreState, coreOf, type Medium, mediumOf, zoneOf } from "./cores.ts";
import { crossingOf } from "./encounters.ts";
import { lifeIn } from "./metals.ts";
import { type GasDisk, heatOf } from "./nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_MASS,
  YEAR,
} from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import {
  chanceOf,
  coefficientsOf,
  drawOf,
  orderOf,
  ratioOf,
  STEPS,
  type Step,
} from "./resonance.ts";
import { FREEZING } from "./solids.ts";

export interface Formed {
  solids: number;
  gas: number;
  pebbles: number;
  orbit: number;
  born: number;
  gathered: number[];
  seeds: number;
  isolated: number | undefined;
  crossover: number | undefined;
  outer: Step | null;
}

export interface Fragment {
  orbit: number;
  mass: number;
}

export interface Belt {
  inner: number;
  outer: number;
  mass: number;
  gathered: number[];
}

export interface Budget {
  began: number;
  held: number;
  dust: number;
  laid: number;
  made: number;
  passed: number;
  unreached: number;
  refused: number;
  vapour: number;
}

export interface Forming {
  bodies: Formed[];
  fragments: Fragment[];
  belts: Belt[];
  seeds: number;
  merged: number;
  fallen: number;
  caught: number;
  steps: number;
  end: number;
  cut: boolean;
  budget: Budget;
}

export interface FormingSetup {
  luck: number;
  count?: number;
  stepShare?: number;
}

interface Entry {
  core: Core;
  id: number;
  born: number;
  gathered: number[];
  fresh: number[];
  seeds: number;
  passing: number;
  fed: number;
  near: number;
  far: number;
  outer: Step | null;
  loose: number;
  crossed: number;
  before: CoreState;
}

const SEEDS = {
  mass: 0.01 * EARTH_MASS,
  outer: 40 * ASTRONOMICAL_UNIT,
  apart: 10,
  count: 100,
  tries: 1000,
};
const STABLE = 2 * Math.sqrt(3);
const FIRST = STEPS.filter((step) => orderOf(step) === 1);
const GRID = { from: 0.5, to: 2, cells: 512 };
const SYNC = { time: 0.25, first: 1e3 * YEAR, drift: 0.05, closing: 0.25 };
const STILL = { lindblad: 0, corotation: 0, height: 1 };
const GROWTHS = 5;
const PASSED = 1e-6;
const REACHED = 1 - 1e-9;
const STEPS_MOST = 4000;
const YOUNGEST = 1e4 * YEAR;
const FRAGMENTS = { toomre: 1, cooling: 3, opacity: 5e-5, adiabatic: 7 / 5, step: 1.02 };
const BELT = 0.5;

export const bandOf = (heat: number) =>
  Math.max(
    0,
    FREEZING.findIndex((freezing) => heat <= freezing),
  );

export function seedsOf(star: number, inner: number, luck: number, count = SEEDS.count): number[] {
  const random = createRandom(luck);
  const span = Real.log((SEEDS.outer * Real.cbrt(star / SUN_MASS)) / inner);
  const reach = Real.cbrt(SEEDS.mass / (3 * star));
  const placed: number[] = [];
  for (let tries = 0; placed.length < count && tries < SEEDS.tries * count; tries++) {
    const orbit = inner * Real.exp(span * random.next());
    const near = placed.some(
      (other) => Math.abs(orbit - other) < (SEEDS.apart * reach * (orbit + other)) / 2,
    );
    if (!near) {
      placed.push(orbit);
    }
  }
  return placed.sort((left, right) => left - right);
}

export interface Member {
  mass: number;
  orbit: number;
  drift: number;
  frozen: boolean;
}

export function apartOf(inner: Member, outer: Member, star: number): number {
  const middle = (inner.orbit + outer.orbit) / 2;
  return (outer.orbit - inner.orbit) / (middle * Real.cbrt((inner.mass + outer.mass) / (3 * star)));
}

export function joinedOf(inner: Member, outer: Member): number {
  const root =
    (inner.mass * Math.sqrt(inner.orbit) + outer.mass * Math.sqrt(outer.orbit)) /
    (inner.mass + outer.mass);
  return root * root;
}

export function boundaryOf(inner: Member, outer: Member): number {
  const [near, far] = [Math.sqrt(inner.mass), Math.sqrt(outer.mass)];
  return (outer.orbit * near + inner.orbit * far) / (near + far);
}

export function throughOf(takes: { share: number; isolated: boolean }[]): number[] {
  let through = 1;
  return takes.map(({ share, isolated }) => {
    const reaching = through;
    through = isolated ? 0 : through * Math.max(0, 1 - share);
    return reaching;
  });
}

export function paceOf(members: Member[]): number {
  let [weight, pushed] = [0, 0];
  for (const { mass, orbit, drift, frozen } of members) {
    const held = mass * Math.sqrt(orbit);
    weight += held;
    pushed += frozen ? 0 : (held * drift) / orbit;
  }
  return pushed / weight;
}

export function adiabaticOf(
  step: Step,
  masses: number,
  star: number,
  orbit: number,
  closing: number,
): number {
  const turn = Math.sqrt((GRAVITY * star) / Real.pow(orbit, 3));
  return (
    ((Math.PI / (2 * turn)) *
      closing *
      Real.pow(star / masses, 4 / 3) *
      Real.pow(step.slow, -2 / 9)) /
    Real.pow(Math.sqrt(3) * Math.abs(coefficientsOf(step.fast)[0]), 4 / 3)
  );
}

export interface Ring {
  orbit: number;
  surface: number;
  heat: number;
}

export function fragmentOf(ring: Ring, star: number): Fragment | undefined {
  const { orbit, surface, heat } = ring;
  const turn = Math.sqrt((GRAVITY * star) / Real.pow(orbit, 3));
  const sound = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON));
  const toomre = (sound * turn) / (Math.PI * GRAVITY * surface);
  const depth = (FRAGMENTS.opacity * heat * heat * surface) / 2;
  const { adiabatic } = FRAGMENTS;
  const cooling =
    ((3 * adiabatic * surface * sound * sound) / (32 * (adiabatic - 1))) *
    ((1 / depth + depth) / (RADIATION * Real.pow(heat, 4)));
  if (toomre > FRAGMENTS.toomre || turn * cooling > FRAGMENTS.cooling) {
    return undefined;
  }
  return { orbit, mass: surface * Real.pow((2 * Math.PI * sound) / turn, 2) };
}

export function fragmentsOf(rings: Ring[], star: number): Fragment[] {
  const found = rings.map((ring) => fragmentOf(ring, star));
  return found.flatMap((fragment, index) =>
    fragment !== undefined && found[index - 1] === undefined ? [fragment] : [],
  );
}

export function beltsOf(
  bounds: ArrayLike<number>,
  laid: ArrayLike<number>,
  left: ArrayLike<number>,
  bandAt: (orbit: number) => number,
): Belt[] {
  const belts: Belt[] = [];
  let open: Belt | undefined;
  for (let cell = 0; cell < laid.length; cell++) {
    const kept = laid[cell] > 0 && left[cell] >= BELT * laid[cell];
    if (!kept) {
      open = undefined;
      continue;
    }
    if (open === undefined) {
      open = { inner: bounds[cell], outer: bounds[cell], mass: 0, gathered: FREEZING.map(() => 0) };
      belts.push(open);
    }
    open.outer = bounds[cell + 1];
    open.mass += left[cell];
    open.gathered[bandAt(Math.sqrt(bounds[cell] * bounds[cell + 1]))] += left[cell];
  }
  return belts;
}

export function formingOf(
  disk: GasDisk,
  star: number,
  mixture: Mixture,
  setup: FormingSetup,
): Forming {
  const base = mediumOf(disk, star, mixture);
  const baseSolidsIn = base.solidsIn ?? (() => 0);
  const edge = disk.inner;
  const born = disk.heatsAt(0);
  const { from, to, cells } = GRID;
  const reach = Math.max(disk.radius, base.laid ?? disk.radius);
  const [inner, width] = [Real.log(from * edge), Real.log((to * reach) / (from * edge)) / cells];
  const bounds = Float64Array.from({ length: cells + 1 }, (_, cell) =>
    Real.exp(inner + cell * width),
  );
  const laid = Float64Array.from({ length: cells }, (_, cell) =>
    baseSolidsIn(bounds[cell], bounds[cell + 1]),
  );
  const kept = new Float64Array(cells).fill(1);
  const cellOf = (orbit: number) =>
    Math.min(cells - 1, Math.max(0, Math.floor((Real.log(orbit) - inner) / width)));
  const partOf = (cell: number, low: number, high: number) => {
    const [near, far] = [Math.max(low, bounds[cell]), Math.min(high, bounds[cell + 1])];
    return far > near ? baseSolidsIn(near, far) : 0;
  };
  const keptIn = (low: number, high: number) => {
    const last = cellOf(high);
    let sum = 0;
    for (let cell = cellOf(low); cell <= last; cell++) {
      sum += kept[cell] * partOf(cell, low, high);
    }
    return sum;
  };
  const drain = (low: number, high: number, depth: number) => {
    const last = cellOf(high);
    const [lost, staying] = [-Real.expm1(-depth), Real.exp(-depth)];
    let taken = 0;
    for (let cell = cellOf(low); cell <= last; cell++) {
      const part = partOf(cell, low, high);
      if (part > 0) {
        const share = Math.min(1, part / laid[cell]);
        taken += kept[cell] * part * lost;
        kept[cell] *= 1 - share + share * staying;
      }
    }
    return taken;
  };
  let passing = 1;
  let fed = 1;
  let [zoneNear, zoneFar] = [0, Number.POSITIVE_INFINITY];
  const medium: Medium = {
    ...base,
    fill: (place, orbit, time) => {
      base.fill(place, orbit, time);
      place.flux *= passing;
      place.surface *= fed;
    },
    solidsIn: (near, far) => {
      const [low, high] = [Math.max(near, zoneNear), Math.min(far, zoneFar)];
      if (!(high > low)) {
        return 0;
      }
      return (keptIn(low, high) * (far - near)) / (high - low);
    },
  };
  const orbits = seedsOf(star, edge, setup.luck, setup.count).filter((orbit) => orbit <= disk.rim);
  const entries: Entry[] = orbits.map((orbit, id) => {
    const gathered = FREEZING.map(() => 0);
    gathered[bandOf(heatOf(born, orbit))] = SEEDS.mass;
    const core = coreOf({ mass: SEEDS.mass, orbit, time: 0, edge }, medium, setup.stepShare);
    return {
      core,
      id,
      born: orbit,
      gathered,
      fresh: FREEZING.map(() => 0),
      seeds: 1,
      passing: 1,
      fed: 1,
      near: 0,
      far: Number.POSITIVE_INFINITY,
      outer: null,
      loose: 0,
      crossed: 0,
      before: { ...core.state },
    };
  });
  let merged = 0;
  let fallen = 0;
  let fell = 0;
  let thrown = 0;
  let took = 0;
  let made = 0;
  let swept = 0;
  let refused = 0;
  let vapour = 0;
  const metals = metalsOf(mixture);
  let caught = 0;
  let steps = 0;
  let next = entries.length;
  const frozen = (entry: Entry) => entry.core.ended === "edge" || entry.core.state.orbit <= edge;
  const massOf = (entry: Entry) => entry.core.state.solids + entry.core.state.gas;
  const memberOf = (entry: Entry): Member => ({
    mass: massOf(entry),
    orbit: entry.core.state.orbit,
    drift: entry.core.rates.drift,
    frozen: frozen(entry),
  });
  const linkedOf = (entry: Entry): Linked => {
    const { drift, slope, rounding } = entry.core.rates;
    const { orbit } = entry.core.state;
    const still = frozen(entry);
    return {
      mass: massOf(entry),
      orbit,
      pace: still ? 0 : drift / orbit,
      slope: still ? 0 : slope / orbit,
      rounding: still ? 0 : rounding,
    };
  };
  const enter = (entry: Entry) => {
    passing = entry.passing;
    fed = entry.fed;
    zoneNear = entry.near;
    zoneFar = entry.far;
  };
  const split = () => {
    for (const [index, entry] of entries.entries()) {
      entry.near = 0;
      entry.far = Number.POSITIVE_INFINITY;
      const outer = entries[index + 1];
      if (outer === undefined) {
        continue;
      }
      const [low, high] = [entry.core.state, outer.core.state];
      const reaches = [low, high].map(({ orbit, solids, gas }) =>
        zoneOf(orbit, solids + gas, star),
      );
      if (low.orbit + reaches[0] > high.orbit - reaches[1]) {
        const middle = boundaryOf(memberOf(entry), memberOf(outer));
        entry.far = middle;
        outer.near = middle;
      }
    }
  };
  const groupsOf = (among = entries) => {
    const groups: Entry[][] = [];
    for (const entry of among) {
      const last = groups[groups.length - 1];
      if (last !== undefined && last[last.length - 1].outer !== null) {
        last.push(entry);
      } else {
        groups.push([entry]);
      }
    }
    return groups;
  };
  const linksOf = (group: Entry[]) => group.slice(0, -1).map(({ outer }) => outer as Step);
  const shift = (group: Entry[], anchor: number) => {
    let orbit = anchor;
    for (const [index, entry] of group.entries()) {
      if (index > 0) {
        orbit *= Real.pow(ratioOf(group[index - 1].outer as Step), 2 / 3);
      }
      entry.core.state.orbit = orbit;
    }
  };
  const merge = (low: Entry, high: Entry): Entry => {
    const [one, two] = [low.core.state, high.core.state];
    const heavy = massOf(low) >= massOf(high) ? low : high;
    const orbit = joinedOf(memberOf(low), memberOf(high));
    const core = coreOf(
      { mass: one.solids + two.solids, orbit, time: one.time, edge },
      medium,
      setup.stepShare,
    );
    core.state = {
      time: one.time,
      orbit,
      solids: one.solids + two.solids,
      pebbles: one.pebbles + two.pebbles,
      gas: heavy.core.state.gas,
      eccentricity: heavy.core.state.eccentricity,
      inclination: heavy.core.state.inclination,
      removed: 0,
      thinned: 0,
    };
    const earliest = (left: number | undefined, right: number | undefined) =>
      left === undefined ? right : right === undefined ? left : Math.min(left, right);
    core.isolated = earliest(low.core.isolated, high.core.isolated);
    core.crossover = heavy.core.crossover;
    core.feeding = low.core.feeding + high.core.feeding;
    const entry: Entry = {
      core,
      id: next++,
      born: heavy.born,
      gathered: low.gathered.map((mass, band) => mass + high.gathered[band]),
      fresh: FREEZING.map(() => 0),
      seeds: low.seeds + high.seeds,
      passing: high.passing,
      fed: high.fed,
      near: low.near,
      far: high.far,
      outer: null,
      loose: 0,
      crossed: 0,
      before: { ...core.state },
    };
    enter(entry);
    core.refresh();
    merged++;
    return entry;
  };
  const join = (index: number) => {
    const joined = merge(entries[index], entries[index + 1]);
    if (index > 0) {
      entries[index - 1].outer = null;
      entries[index - 1].crossed = 0;
    }
    entries.splice(index, 2, joined);
  };
  const rest = (group: Entry[]) => {
    const stretches = stretchesOf(
      group.map((entry) => ({
        ...linkedOf(entry),
        round: frozen(entry) ? STILL : entry.core.rates.round,
        stretch: entry.core.stretch,
      })),
      linksOf(group),
      star,
    );
    for (const [index, { core }] of group.entries()) {
      core.stretchTo(stretches[index]);
    }
  };
  const cut = (group: Entry[], link: number) => {
    const low = group[link];
    const [inner, outer] = [group.slice(0, link + 1), group.slice(link + 1)].map((part) =>
      paceOf(part.map(memberOf)),
    );
    const share = inner >= outer ? 1 - PASSED : 1 + PASSED;
    low.outer = null;
    low.loose = 0;
    for (const { core, before } of entries.slice(entries.indexOf(low) + 1)) {
      core.state.orbit *= share;
      before.orbit *= share;
    }
  };
  const settle = () => {
    const waiting = groupsOf();
    for (let group = waiting.pop(); group !== undefined; group = waiting.pop()) {
      rest(group);
      const link = yieldingOf(group.map(linkedOf), linksOf(group), star);
      if (link !== undefined) {
        cut(group, link);
        waiting.push(group.slice(0, link + 1), group.slice(link + 1));
      }
    }
  };
  const looseningOf = (groups: Entry[][]) => {
    const growths = new Map<Entry, number>();
    for (const group of groups) {
      const found = growthsOf(group.map(linkedOf), linksOf(group), star);
      const calm = found.every((growth) => growth === 0);
      for (const [index, growth] of found.entries()) {
        if (growth > 0) {
          growths.set(group[index], growth);
        } else if (calm) {
          group[index].loose = 0;
        }
      }
    }
    return growths;
  };
  const loosen = (groups: Entry[][], growths: Map<Entry, number>, span: number) => {
    for (const group of groups) {
      for (const [index, low] of group.entries()) {
        low.loose += (growths.get(low) ?? 0) * span;
        if (low.loose >= GROWTHS * REACHED) {
          cut(group, index);
        }
      }
    }
  };
  const crossingsOf = () => {
    const crossings = new Map<Entry, number>();
    const still = entries.filter(frozen);
    const steady = new Set(
      groupsOf(still)
        .filter((chain) => steadinessOf(chain.map(linkedOf), linksOf(chain), star) >= 1)
        .flatMap((chain) => chain.slice(0, -1)),
    );
    for (const [index, high] of still.slice(1).entries()) {
      const low = still[index];
      if (steady.has(low)) {
        low.crossed = 0;
      } else {
        const [one, two] = [low, high].map(({ core: { state } }) => ({ ...state, stretch: 0 }));
        crossings.set(low, Math.max(1, crossingOf(one, two, star)));
      }
    }
    return crossings;
  };
  const cross = (crossings: Map<Entry, number>, span: number) => {
    for (let index = entries.length - 2; index >= 0; index--) {
      const low = entries[index];
      low.crossed += span / (crossings.get(low) ?? Number.POSITIVE_INFINITY);
      if (low.crossed >= REACHED) {
        join(index);
      }
    }
  };
  const meet = (span: number) => {
    let index = 0;
    while (index < entries.length - 1) {
      const [low, high] = [entries[index], entries[index + 1]];
      if (low.outer === null) {
        const before = Real.pow(high.before.orbit / low.before.orbit, 1.5);
        const now = Real.pow(high.core.state.orbit / low.core.state.orbit, 1.5);
        if (now < before) {
          for (const step of FIRST) {
            const ratio = ratioOf(step);
            if (before >= ratio && now < ratio) {
              const partner = (entry: Entry) => ({
                mass: massOf(entry),
                stretch: entry.core.stretch,
                orbit: entry.core.state.orbit,
                pace: 0,
              });
              const slow = adiabaticOf(
                step,
                massOf(low) + massOf(high),
                star,
                high.core.state.orbit,
                Real.log(before / now) / (1.5 * span),
              );
              const chance = slow <= 1 ? chanceOf(step, partner(low), partner(high), star, 0) : 0;
              if (drawOf(low.id, high.id, step) < chance) {
                low.outer = step;
                low.loose = 0;
                caught++;
                const group = groupsOf().find((members) => members.includes(low)) as Entry[];
                shift(group, group[0].core.state.orbit);
                for (const member of group) {
                  enter(member);
                  member.core.refresh();
                }
                break;
              }
            }
          }
        }
      }
      if (apartOf(memberOf(low), memberOf(high), star) < STABLE) {
        join(index);
        index = Math.max(0, index - 1);
        continue;
      }
      index++;
    }
  };
  const refuse = (making: number) => {
    const taking = entries.reduce(
      (total, entry) => entry.fresh.reduce((sum, mass) => sum + mass, total),
      0,
    );
    if (!(taking > making)) {
      return 0;
    }
    const share = 1 - making / taking;
    for (const entry of entries) {
      const { state } = entry.core;
      const cut = share * entry.fresh.reduce((sum, mass) => sum + mass, 0);
      state.solids -= cut;
      state.pebbles -= cut;
      for (const [band, mass] of entry.fresh.entries()) {
        entry.gathered[band] -= share * mass;
      }
    }
    took -= taking - making;
    return taking - making;
  };
  const gather = (entry: Entry, from: CoreState) => {
    const { core } = entry;
    const now = core.state;
    const pebbles = now.pebbles - from.pebbles;
    const eaten = Math.max(0, now.solids - from.solids - pebbles);
    let given = eaten;
    if (now.removed > 0) {
      const half = zoneOf(from.orbit, from.solids + from.gas, star);
      const [near, far] = [from.orbit - half, from.orbit + half];
      const [low, high] = [Math.max(near, entry.near), Math.min(far, entry.far)];
      const taken = high > low ? drain(low, high, (now.thinned * (far - near)) / (high - low)) : 0;
      given = (eaten * taken) / now.removed;
      now.solids += given - eaten;
      thrown += Math.max(0, taken - given);
      now.removed = 0;
      now.thinned = 0;
    }
    took += pebbles;
    if (core.middle !== undefined && pebbles > 0) {
      entry.gathered[bandOf(core.middle.heat)] += pebbles;
      entry.fresh[bandOf(core.middle.heat)] += pebbles;
    }
    if (given > 0) {
      entry.gathered[bandOf(heatOf(born, (from.orbit + now.orbit) / 2))] += given;
    }
  };
  let time = 0;
  const most = STEPS_MOST * orbits.length;
  while (time < disk.end && steps < most) {
    const outward = [...entries].reverse();
    const reaching = throughOf(
      outward.map((entry) => {
        const { rates, isolated } = entry.core;
        const working = !frozen(entry);
        return {
          share: working && rates.flux > 0 ? rates.pebbles / rates.flux : 0,
          isolated: working && isolated !== undefined,
        };
      }),
    );
    const flowing = throughOf(
      outward.map(({ core }) => ({
        share: core.rates.inflow > 0 ? Math.max(0, core.rates.gas) / core.rates.inflow : 0,
        isolated: false,
      })),
    );
    for (const [index, entry] of outward.entries()) {
      entry.passing = reaching[index];
      entry.fed = flowing[index];
    }
    split();
    settle();
    let sync = Math.min(disk.end - time, SYNC.time * Math.max(time, SYNC.first));
    const paces = new Map<Entry, number>();
    const groups = groupsOf();
    for (const group of groups) {
      const pace = paceOf(group.map(memberOf));
      for (const entry of group) {
        entry.core.held = group.length > 1;
        paces.set(
          entry,
          frozen(entry) && group.length === 1
            ? 0
            : group.length > 1
              ? pace * entry.core.state.orbit
              : entry.core.rates.drift,
        );
      }
      if (group.length > 1 && pace !== 0) {
        sync = Math.min(sync, SYNC.drift / Math.abs(pace));
      }
    }
    for (let index = 0; index < entries.length - 1; index++) {
      const [low, high] = [entries[index], entries[index + 1]];
      const closing = (paces.get(low) ?? 0) - (paces.get(high) ?? 0);
      if (closing > 0) {
        sync = Math.min(
          sync,
          (SYNC.closing * (high.core.state.orbit - low.core.state.orbit)) / closing,
        );
      }
    }
    const growths = looseningOf(groups);
    for (const [{ loose }, growth] of growths) {
      sync = Math.min(sync, (GROWTHS - loose) / growth);
    }
    const crossings = crossingsOf();
    for (const [{ crossed }, crossing] of crossings) {
      sync = Math.min(sync, (1 - crossed) * crossing);
    }
    const turn = base.turnAfter?.(time, time + sync) ?? Number.POSITIVE_INFINITY;
    if (turn > time) {
      sync = Math.min(sync, turn - time);
    }
    const target = time + sync;
    for (const entry of entries) {
      const { core } = entry;
      entry.before = { ...core.state };
      entry.fresh.fill(0);
      if (frozen(entry)) {
        core.state.time = target;
      }
      while (core.state.time < target && steps < most) {
        steps++;
        const from = { ...core.state };
        enter(entry);
        core.settle();
        const left = target - core.state.time;
        const span = Math.min(core.spanOf(), left);
        enter(entry);
        core.step(span);
        if (span >= left) {
          core.state.time = target;
        }
        gather(entry, from);
        enter(entry);
        core.refresh();
      }
    }
    for (const group of groups) {
      if (group.length > 1) {
        const pace = (paces.get(group[0]) ?? 0) / group[0].before.orbit;
        shift(group, group[0].before.orbit * Real.exp(pace * sync));
      }
    }
    loosen(groups, growths, sync);
    time = target;
    const front = base.frontAt?.(time);
    let making = 0;
    if (front !== undefined && front.orbit > swept) {
      making = base.madeIn?.(swept, front.orbit, front.share) ?? 0;
      vapour += base.vapourIn?.(swept, front.orbit, front.share) ?? 0;
      swept = front.orbit;
    }
    made += making;
    refused += refuse(making);
    for (const entry of entries) {
      enter(entry);
      entry.core.refresh();
    }
    cross(crossings, sync);
    meet(sync);
    if (entries.length > 0 && entries[0].core.state.orbit < edge) {
      const surface = lifeIn(star, metals, Math.max(time, YOUNGEST)).radius;
      while (entries.length > 0 && entries[0].core.state.orbit <= surface) {
        fell += entries.shift()?.core.state.solids ?? 0;
        fallen++;
      }
    }
  }
  const bodies = entries.map(
    ({ core, born: from, gathered, seeds, outer }): Formed => ({
      solids: core.state.solids,
      gas: core.state.gas,
      pebbles: core.state.pebbles,
      orbit: core.state.orbit,
      born: from,
      gathered,
      seeds,
      isolated: core.isolated,
      crossover: core.crossover,
      outer,
    }),
  );
  const rings: Ring[] = [];
  for (let orbit = edge; orbit < 2 * disk.radius; orbit *= FRAGMENTS.step) {
    rings.push({ orbit, surface: disk.surfaceAt(orbit, 0), heat: disk.heatAt(orbit, 0) });
  }
  const left = laid.map((mass, cell) => mass * kept[cell]);
  const passed = Math.max(0, made - took);
  const unreached = base.leftBeyond?.(swept) ?? 0;
  return {
    bodies,
    fragments: fragmentsOf(rings, star),
    belts: beltsOf(bounds, laid, left, (orbit) => bandOf(heatOf(born, orbit))),
    seeds: orbits.length,
    merged,
    fallen,
    caught,
    steps,
    end: disk.end,
    cut: time < disk.end,
    budget: {
      began: orbits.length * SEEDS.mass + (base.dust ?? 0),
      held: bodies.reduce(
        (total, body) => total + body.solids,
        left.reduce((total, mass) => total + mass, fell + thrown + passed + unreached),
      ),
      dust: base.dust ?? 0,
      laid: laid.reduce((total, mass) => total + mass, 0),
      made,
      passed,
      unreached,
      refused,
      vapour,
    },
  };
}
