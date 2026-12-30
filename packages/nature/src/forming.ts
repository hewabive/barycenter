import { mixedOf } from "./architecture.ts";
import {
  type Drawn,
  growthsOf,
  type Linked,
  steadinessOf,
  stretchesOf,
  touchingOf,
  yieldingOf,
} from "./chains.ts";
import { type Mixture, metalsOf } from "./cloud.ts";
import {
  apartOf,
  type Beside,
  bornStretchOf,
  boundaryOf,
  type Core,
  type CoreRates,
  type CoreState,
  carriedBy,
  coreOf,
  emptyPlace,
  haltOf,
  type Medium,
  type Member,
  mediumOf,
  STABLE,
  weakenedOf,
  zoneOf,
} from "./cores.ts";
import { type Dust, dustOf, type Gap, type Stop, sharesOf } from "./dust.ts";
import { besideOf, blowOf, crossingOf, giantOf, rowOf, waitingOf } from "./encounters.ts";
import { type Feeding, feedingOf } from "./feeding.ts";
import { type Gathering, type Recorder, recorderOf, thinnedOf } from "./gathering.ts";
import { heaviestOf } from "./heaviest.ts";
import type { Joined } from "./history.ts";
import { lifeIn } from "./metals.ts";
import { type GasDisk, heightOf } from "./nebula.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GRAVITY, SUN_MASS, YEAR } from "./physics.ts";
import { createRandom, RANDOM_STEP } from "./random.ts";
import * as Real from "./real.ts";
import { recycledOf } from "./recycling.ts";
import { chanceOf, coefficientsOf, orderOf, ratioOf, STEPS, type Step } from "./resonance.ts";
import { drawnTo, gasIn, type Standing, type Taker } from "./sinks.ts";
import { FREEZING, solidsOf } from "./solids.ts";
import { type Belt, bandOf, type Eater, noHours, type Pieces, swarmOf } from "./swarm.ts";
import { GONE_GAS, HORIZON, type Local } from "./viscous.ts";

export interface Formed {
  solids: number;
  gas: number;
  pebbles: number;
  pieces: number;
  orbit: number;
  born: number;
  gathered: number[];
  hours: number[][];
  seeds: number;
  isolated: number | undefined;
  crossover: number | undefined;
  outer: Step | null;
  stirred: [eccentricity: number, inclination: number];
  growth: Gathering[];
  joinings: Joined[];
}

export interface Budget extends Pieces {
  began: number;
  held: number;
  dust: number;
  laid: number;
  pebbles: number;
  drained: number;
  thrown: number;
  steamed: number;
  small: number;
}

export interface Forming {
  disk: GasDisk;
  drunk: number;
  shed: number;
  bodies: Formed[];
  small: Formed[];
  feeding: (fine?: number) => Feeding;
  belts: Belt[];
  seeds: number;
  unborn: number;
  merged: number;
  fallen: number;
  caughtBeyond: number[];
  steps: number;
  end: number;
  cut: boolean;
  budget: Budget;
}

export interface Sown {
  orbit: number;
  rarity: number;
}

export interface Given {
  start: { mass: number; orbit: number; stirred?: number }[];
  sown?: Sown[];
  dust: Dust;
  mediumOf(beside: Beside): Medium;
}

export interface FormingSetup {
  luck: number;
  gap?: Gap | undefined;
  count?: number;
  stepShare?: number;
  grinds?: boolean;
  given?: Given;
}

interface Own {
  pebbles: number[];
  boulders: number[];
  stirred: number;
  fresh: number;
  recorder: Recorder;
  joinings: Joined[];
  waiting: { entry: Gathering; taken: number[] }[];
}

interface Ahead {
  group: Entry[];
  moved: number;
}
interface Entry {
  core: Core;
  own: Own;
  id: number;
  born: number;
  ring: number;
  begun: number;
  rarity: number;
  gathered: number[];
  hours: number[][];
  fresh: number[];
  eaten: number;
  steamed: number;
  seeds: number;
  beside: Beside;
  near: number;
  far: number;
  outer: Step | null;
  loose: number;
  crossed: number;
  awaited: number;
  before: CoreState;
}

interface Stood extends Standing {
  rates: CoreRates;
  eaten: number;
}

interface Leg {
  from: Stood;
  to: Stood;
}

interface Unborn extends Sown {
  id: number;
  calm: number;
}

const SEEDS = {
  embryo: 0.01 * EARTH_MASS,
  outer: 40 * ASTRONOMICAL_UNIT,
  apart: 10,
  misses: 100,
};
const RARITY_SALT = 0x71374491;
const PAIR_SALT = 0x2f6e2b1d;
const FIRST = STEPS.filter((step) => orderOf(step) === 1);
const SYNC = {
  time: 0.25,
  first: 1e3 * YEAR,
  dust: 0.02,
  settled: 1e4 * YEAR,
  drift: 0.05,
  fed: 0.1,
  crumb: 1e-4 * EARTH_MASS,
  closing: 0.25,
  rest: 1e-10,
  last: 1e-3,
};
const SHARE_MOST = 0.99;
const LEGS = 4;
const TOUCHING = 1e-9;
const UNTOUCHED: Beside = { thinned: 1, cooled: 1, flow: Number.POSITIVE_INFINITY };
const GROWTHS = 5;
const RETURN_NUDGE = 0.01;
const FARTHEST = 2;
const PASSED = 1e-6;
export const KEPT_WITHIN = 1e-6;
const STANDS = PASSED / 2;
const BESIDE = 0.1;
const REACHED = 1 - 1e-9;
const WAITED: Step = { fast: 0, slow: 0 };
const STEPS_MOST = 4000;
const YOUNGEST = 1e4 * YEAR;

const sumOf = (masses: number[]) => masses.reduce((sum, mass) => sum + mass, 0);

function shareOut(masses: number[], share: number): void {
  for (const band of masses.keys()) {
    masses[band] *= share;
  }
}

const nowOf = (
  { state, stretch }: Core,
  { pebbles, boulders, stirred, fresh }: Pick<Own, "pebbles" | "boulders" | "stirred" | "fresh">,
): Gathering => ({
  time: state.time,
  orbit: state.orbit,
  stretch,
  pebbles: [...pebbles],
  boulders: [...boulders],
  stirred,
  fresh,
  gas: state.gas,
});

export function seedsOf(
  star: number,
  inner: number,
  luck: number,
  count = Number.POSITIVE_INFINITY,
): number[] {
  const random = createRandom(luck);
  const span = Real.log((SEEDS.outer * Real.cbrt(star / SUN_MASS)) / inner);
  if (span <= 0) {
    return [];
  }
  const reach = Real.cbrt(SEEDS.embryo / (3 * star));
  const placed: number[] = [];
  for (let missed = 0; placed.length < count && missed < SEEDS.misses; missed++) {
    const orbit = inner * Real.exp(span * random.next());
    const near = placed.some(
      (other) => Math.abs(orbit - other) < (SEEDS.apart * reach * (orbit + other)) / 2,
    );
    if (!near) {
      placed.push(orbit);
      missed = -1;
    }
  }
  return placed.sort((left, right) => left - right);
}

const raritiesOf = (luck: number, orbits: number[]): Sown[] => {
  const random = createRandom(luck ^ RARITY_SALT);
  return orbits.map((orbit) => ({ orbit, rarity: -Real.log(random.next() + RANDOM_STEP / 2) }));
};

export function pairDrawOf(luck: number, low: number, high: number, { fast, slow }: Step): number {
  return createRandom(mixedOf(luck, PAIR_SALT, low, high, fast, slow)).next();
}

export interface Mover extends Member {
  drift: number;
}

export function joinedOf(inner: Member, outer: Member): number {
  const root =
    (inner.mass * Math.sqrt(inner.orbit) + outer.mass * Math.sqrt(outer.orbit)) /
    (inner.mass + outer.mass);
  return root * root;
}

const standingOf = ({ core: { state, rates }, eaten }: Entry): Stood => ({
  time: state.time,
  orbit: state.orbit,
  solids: state.solids,
  gas: state.gas,
  rates,
  eaten,
});

export function closed(budget: Budget): Budget {
  const { began, held } = budget;
  if (!(Math.abs(held - began) <= KEPT_WITHIN * began)) {
    const [left, came] = [held, began].map((mass) => (mass / EARTH_MASS).toPrecision(9));
    throw new Error(`the disk ends with ${left} Earths of solids where ${came} came`);
  }
  return budget;
}

function stuckAt(time: number, step: number, members: Mover[]): string {
  const [hour, span] = [time, step].map((seconds) => (seconds / YEAR).toPrecision(6));
  const at = members.findIndex(
    ({ mass, orbit, drift }, index) =>
      !(mass > 0 && Number.isFinite(mass) && Number.isFinite(drift)) ||
      members[index + 1]?.orbit <= orbit,
  );
  const told = (at < 0 ? [] : members.slice(at, at + 2)).map(
    ({ mass, orbit }) =>
      `${(mass / EARTH_MASS).toPrecision(4)} Earths at ${(orbit / ASTRONOMICAL_UNIT).toPrecision(6)} AU`,
  );
  const bodies = told.length > 0 ? told.join(" before ") : "all bodies in order";
  return `the disk takes a step of ${span} years at ${hour} years: ${bodies}`;
}

export function paceOf(members: Mover[]): number {
  let [weight, pushed] = [0, 0];
  for (const { mass, orbit, drift } of members) {
    const held = mass * Math.sqrt(orbit);
    weight += held;
    pushed += (held * drift) / orbit;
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

const bareAt =
  (medium: Medium, last: number): Medium["fill"] =>
  (place, orbit) => {
    medium.fill(place, orbit, last);
    [place.surface, place.flux, place.stokes] = [0, 0, 0];
  };

export function formingOf(
  whole: GasDisk,
  star: number,
  mixture: Mixture,
  setup: FormingSetup,
): Forming {
  const disk = whole.afresh();
  const last = whole.end * (1 - 1e-9);
  const beside: Beside = { ...UNTOUCHED };
  const { given, gap } = setup;
  const dust =
    given?.dust ?? dustOf(whole.level, star, sharesOf(mixture), gap === undefined ? {} : { gap });
  const base = given?.mediumOf(beside) ?? mediumOf(whole, star, dust, beside);
  const edge = disk.inner;
  const swarm = swarmOf(dust, edge, star, mixture);
  let [zoneNear, zoneFar] = [0, Number.POSITIVE_INFINITY];
  const zoned = (lyingIn: (near: number, far: number) => number) => (near: number, far: number) => {
    const [low, high] = [Math.max(near, zoneNear), Math.min(far, zoneFar)];
    return high > low ? (lyingIn(low, high) * (far - near)) / (high - low) : 0;
  };
  const medium: Medium = {
    ...base,
    get end() {
      return disk.end;
    },
    fill: (place, orbit, at) => {
      if (beside.flow < Number.POSITIVE_INFINITY) {
        leftAt(orbit, beside);
      }
      base.fill(place, orbit, Math.min(at, last));
    },
    solidsIn: zoned(swarm.solidsIn),
    bodyIn: swarm.bodyIn,
    grinds: setup.grinds ?? true,
  };
  const places = given ? [] : seedsOf(star, edge, setup.luck, setup.count);
  const sown =
    given?.sown ??
    raritiesOf(
      setup.luck,
      places.filter((orbit) => orbit <= disk.rim),
    );
  const entries: Entry[] = [];
  const unborn: Unborn[] = sown.map((seed, id) => ({ ...seed, id, calm: 0 }));
  const place = emptyPlace();
  const begunOf = (
    { orbit, rarity }: Sown,
    id: number,
    time: number,
    gathered: number[],
    hours = noHours(),
    stirred = 0,
  ): Entry => {
    const mass = sumOf(gathered);
    const core = coreOf({ mass, orbit, time, edge, stirred }, medium, setup.stepShare);
    const kept = {
      pebbles: FREEZING.map(() => 0),
      boulders: [...gathered],
      stirred: 0,
      fresh: mass,
    };
    return {
      core,
      own: {
        ...kept,
        recorder: recorderOf(nowOf(core, kept), SEEDS.embryo),
        joinings: [],
        waiting: [],
      },
      id,
      born: orbit,
      ring: orbit,
      begun: mass,
      rarity,
      gathered,
      hours,
      fresh: FREEZING.map(() => 0),
      eaten: 0,
      steamed: 0,
      seeds: 1,
      beside: { ...beside },
      near: 0,
      far: Number.POSITIVE_INFINITY,
      outer: null,
      loose: 0,
      crossed: 0,
      awaited: 0,
      before: { ...core.state },
    };
  };
  const ringOf = (orbit: number): [near: number, far: number] => {
    const half = zoneOf(orbit, SEEDS.embryo, star);
    return [orbit - half, orbit + half];
  };
  const outgrow = (entry: Entry) => {
    const { core, id, begun, rarity } = entry;
    const { orbit, solids, gas, time, eccentricity, inclination } = core.state;
    const ring = ringOf(entry.ring);
    const [low, high] = [Math.max(ring[0], entry.near), Math.min(ring[1], entry.far)];
    if (!(orbit > ring[0] && orbit < ring[1] && high > low)) {
      return;
    }
    const { body } = dust.madeIn(...ring);
    const heaviest = heaviestOf(
      swarm.solidsIn(low, high) + swarm.shareWithin(low, high) * begun,
      body,
      rarity,
    );
    const isOutgrown = heaviest > solids + gas;
    if (!(isOutgrown && swarm.layBack(low, high, entry.gathered, entry.hours))) {
      return;
    }
    shed += gas;
    const [gathered, hours] = [FREEZING.map(() => 0), noHours()];
    const depth = -Real.log1p(-Math.min(1, heaviest / swarm.solidsIn(low, high)));
    swarm.drain(low, high, depth, gathered, { rows: hours, share: 1 });
    enter(entry);
    const { core: next, own } = begunOf({ orbit, rarity }, id, time, gathered, hours);
    Object.assign(next.state, { eccentricity, inclination });
    Object.assign(entry, {
      core: next,
      own,
      born: orbit,
      begun: next.state.solids,
      gathered,
      hours,
      before: { ...next.state },
    });
    next.refresh();
  };
  const seedOf = (waiting: Unborn, time: number): Entry | undefined => {
    const { orbit, rarity, id } = waiting;
    medium.fill(place, orbit, time);
    waiting.calm = bornStretchOf(place) || waiting.calm;
    const [near, far] = ringOf(orbit);
    const { body } = dust.madeIn(near, far);
    const lying = swarm.solidsIn(near, far);
    const heaviest = heaviestOf(lying, body, rarity);
    if (!(heaviest > 0 && heaviest >= body)) {
      return undefined;
    }
    const [gathered, hours] = [FREEZING.map(() => 0), noHours()];
    const all = { rows: hours, share: 1 };
    swarm.drain(near, far, -Real.log1p(-heaviest / lying), gathered, all);
    return begunOf(waiting, id, time, gathered, hours, waiting.calm);
  };
  const sow = (time: number) => {
    for (const entry of entries) {
      outgrow(entry);
    }
    for (const waiting of [...unborn]) {
      const { orbit, id } = waiting;
      const outer = entries.findIndex(({ core }) => core.state.orbit > orbit);
      const at = outer < 0 ? entries.length : outer;
      const near = entries[at - 1];
      if (near !== undefined && near.outer !== null) {
        continue;
      }
      Object.assign(beside, UNTOUCHED);
      [zoneNear, zoneFar] = [0, Number.POSITIVE_INFINITY];
      const seed = seedOf(waiting, time);
      if (seed === undefined) {
        continue;
      }
      if (near !== undefined) {
        near.crossed = 0;
      }
      entries.splice(at, 0, seed);
      unborn.splice(
        unborn.findIndex((other) => other.id === id),
        1,
      );
    }
  };
  let merged = 0;
  let shed = 0;
  let fallen = 0;
  let fell = 0;
  let thrown = 0;
  let took = 0;
  let steamed = 0;
  const icy = FREEZING.map((heat) => {
    const { water, ice } = solidsOf(mixture, heat);
    return water + ice;
  });
  const dryBand = icy.indexOf(0);
  const keptIn = (entry: Entry, band: number): number => {
    const { state, middle } = entry.core;
    enter(entry);
    medium.fill(place, state.orbit, state.time);
    const { surface, height, bulk, opacity } = place;
    const ice = icy[band] * dust.solidAt(state.orbit);
    if (!(surface > 0 && ice > 0) || middle === undefined) {
      return 1;
    }
    const radius = Real.cbrt((3 * state.solids) / (4 * Math.PI * bulk));
    return recycledOf({
      mass: state.solids,
      orbit: state.orbit,
      star,
      heat: middle.heat,
      density: surface / (Math.sqrt(2 * Math.PI) * height * state.orbit),
      ice: ice / surface,
      heated: { radius, power: (GRAVITY * state.solids * middle.solids) / radius, opacity },
    }).kept;
  };
  const metals = metalsOf(mixture);
  const caughtBeyond: number[] = [];
  let steps = 0;
  let next = sown.length;
  const massOf = (entry: Entry) => entry.core.state.solids + entry.core.state.gas;
  const frozen = (entry: Entry) => entry.core.state.orbit <= haltOf(edge, massOf(entry), star);
  const roundOf = (entry: Entry) => {
    const { round } = entry.core.rates;
    return frozen(entry) ? { ...round, lindblad: 0, corotation: 0 } : round;
  };
  const memberOf = (entry: Entry): Mover => ({
    mass: massOf(entry),
    orbit: entry.core.state.orbit,
    drift: weakenedOf(roundOf(entry), entry.core.stretch).drift,
  });
  const placedOf = (entry: Entry, moved: number): Drawn => {
    enter(entry);
    const { core } = entry;
    const { stretch } = core;
    const orbit = core.state.orbit * Real.exp(moved);
    const round = frozen(entry) ? roundOf(entry) : core.roundAt(orbit);
    const rounding = round.sweptAt?.(stretch).rounding ?? core.rates.rounding;
    return { mass: massOf(entry), orbit, round, stretch, rounding };
  };
  const linkedOf = (entry: Entry): Linked => {
    const { drift, slope } = weakenedOf(roundOf(entry), entry.core.stretch);
    const { orbit } = entry.core.state;
    return {
      mass: massOf(entry),
      orbit,
      pace: drift / orbit,
      slope: slope / orbit,
      rounding: entry.core.rates.rounding,
    };
  };
  const enter = (entry: Entry) => {
    Object.assign(beside, entry.beside);
    zoneNear = entry.near;
    zoneFar = entry.far;
  };
  const [now, bare] = [0, 1].map(
    (): Local => ({ heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 }),
  );
  const leftAt = (orbit: number, seen: Beside) => {
    disk.readAt(orbit, time, now);
    whole.readAt(orbit, Math.min(time, last), bare);
    seen.thinned = bare.surface > 0 ? now.surface / bare.surface : 1;
    seen.cooled = now.heat / bare.heat;
  };
  const look = ({ beside: seen, core }: Entry) => {
    const { orbit } = core.state;
    leftAt(orbit, seen);
    seen.flow = Math.max(0, disk.flowAt((1 + BESIDE) * orbit, time));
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
  const survey = () => {
    for (const entry of entries) {
      look(entry);
    }
    split();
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
  const isEmbryo = ({ core }: Entry) => core.state.solids >= SEEDS.embryo;
  const merge = (low: Entry, high: Entry): Entry => {
    const [one, two] = [low.core.state, high.core.state];
    const [heavy, light] = massOf(low) >= massOf(high) ? [low, high] : [high, low];
    const struck = [heavy, light].map(({ core: { state, stretch } }) => ({ ...state, stretch }));
    const blow = blowOf(struck[0], struck[1], star);
    const history = light.own.recorder.told();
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
      lean:
        Real.hypot(massOf(low) * one.lean, massOf(high) * two.lean) / (massOf(low) + massOf(high)),
      removed: 0,
      thinned: 0,
      ground: 0,
      pieces: one.pieces + two.pieces,
    };
    const earliest = (left: number | undefined, right: number | undefined) =>
      left === undefined ? right : right === undefined ? left : Math.min(left, right);
    core.isolated = earliest(low.core.isolated, high.core.isolated);
    core.crossover = heavy.core.crossover;
    core.feeding = low.core.feeding + high.core.feeding;
    core.fed = low.core.fed + high.core.fed;
    const joined = (growth: Gathering[]): Joined => ({
      time: one.time,
      blow,
      joined: {
        since: one.time,
        orbit: struck[1].orbit,
        solids: struck[1].solids,
        gas: struck[1].gas,
        growth: thinnedOf(growth, one.solids + two.solids),
        joinings: light.own.joinings,
      },
    });
    const own = { ...heavy.own, joinings: [...heavy.own.joinings, joined(history)] };
    own.recorder.leap(nowOf(core, own));
    const entry: Entry = {
      core,
      own,
      id: next++,
      born: heavy.born,
      ring: heavy.ring,
      begun: heavy.begun,
      rarity: heavy.rarity,
      gathered: low.gathered.map((mass, band) => mass + high.gathered[band]),
      hours: low.hours.map((row, band) => row.map((mass, hour) => mass + high.hours[band][hour])),
      fresh: FREEZING.map(() => 0),
      eaten: 0,
      steamed: 0,
      seeds: low.seeds + high.seeds,
      beside: { ...heavy.beside },
      near: low.near,
      far: high.far,
      outer: null,
      loose: 0,
      crossed: 0,
      awaited: 0,
      before: { ...core.state },
    };
    enter(entry);
    core.refresh();
    shed += massOf(heavy === low ? high : low) - (heavy === low ? high : low).core.state.solids;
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
  const restedOf = (members: Drawn[], steps: Step[]): number[] => {
    const stretches = stretchesOf(members, steps, star);
    const ovals = members.map(({ orbit }, index) => ({ orbit, stretch: stretches[index] }));
    const touches = ovals.slice(1).map((high, index) => touchingOf(ovals[index], high));
    const share = Math.min(1, ...touches);
    return stretches.map((stretch) => share * stretch);
  };
  const rest = (group: Entry[]) => {
    const members = group.map((entry) => ({
      ...linkedOf(entry),
      round: roundOf(entry),
      stretch: entry.core.stretch,
    }));
    for (const [index, stretch] of restedOf(members, linksOf(group)).entries()) {
      group[index].core.stretchTo(stretch);
    }
  };
  const opened = new Set<Entry>();
  const cut = (group: Entry[], link: number) => {
    const low = group[link];
    low.outer = null;
    low.loose = 0;
    opened.add(low);
  };
  const layFreed = () => {
    const groups = groupsOf();
    for (const [index, inner] of groups.slice(0, -1).entries()) {
      const low = inner[inner.length - 1];
      if (!opened.has(low)) {
        continue;
      }
      const outer = groups[index + 1];
      const [near, far] = [inner, outer].map((freed) => {
        rest(freed);
        return paceOf(freed.map(memberOf));
      });
      const share = near >= far ? 1 - PASSED : 1 + PASSED;
      for (const { core, before } of entries.slice(entries.indexOf(low) + 1)) {
        core.state.orbit *= share;
        before.orbit *= share;
      }
    }
    opened.clear();
  };
  const gasBefore = (group: Entry[], pace: number, from: number) => {
    const [first, last] = [group[0], group[group.length - 1]].map(({ core }) => core.state.orbit);
    const left =
      pace > 0
        ? Real.log(disk.outer / first) - from
        : from - Real.log(disk.inner / (FARTHEST * last));
    return Math.max(0, left);
  };
  const carry = (group: Entry[], span: number, from = 0) => {
    const steps = linksOf(group);
    const paceBy = (moved: number) => {
      const placed = group.map((entry) => placedOf(entry, from + moved));
      const stretches = restedOf(placed, steps);
      return paceOf(
        placed.map(({ mass, orbit, round }, index) => ({
          mass,
          orbit,
          drift: weakenedOf(round, stretches[index]).drift,
        })),
      );
    };
    const pace = paceBy(0);
    const half =
      Math.sign(pace) * Math.min((Math.abs(pace) * span) / 2, gasBefore(group, pace, from));
    return carriedBy(pace, half, paceBy(half), span, SYNC.rest, paceBy);
  };
  const follow = (ahead: Ahead[], span: number) => {
    for (const group of groupsOf()) {
      const known = ahead.find(
        (one) =>
          one.group.length === group.length && one.group.every((entry, at) => entry === group[at]),
      );
      if (known === undefined) {
        continue;
      }
      const moved = carry(group, span / 2) - known.moved;
      shift(group, group[0].core.state.orbit * Real.exp(moved));
      for (const member of group) {
        enter(member);
        member.core.refresh();
      }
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
    layFreed();
  };
  const returningOf = (entry: Entry) => {
    const [low, high] = [-1, 1].map((side) => {
      const { orbit, round, stretch } = placedOf(entry, side * RETURN_NUDGE);
      return weakenedOf(round, stretch).drift / orbit;
    });
    return (low - high) / (2 * RETURN_NUDGE);
  };
  const looseningOf = (groups: Entry[][]) => {
    const growths = new Map<Entry, number>();
    for (const group of groups) {
      const members = group.map(linkedOf);
      const steps = linksOf(group);
      const bare = growthsOf(members, steps, star);
      const isSwinging = bare.some((growth, index) => growth > 0 || group[index].loose > 0);
      const found = isSwinging
        ? growthsOf(
            members.map((member, index) => ({ ...member, returning: returningOf(group[index]) })),
            steps,
            star,
          )
        : bare;
      for (const [index, growth] of found.entries()) {
        growths.set(group[index], growth);
      }
    }
    return growths;
  };
  const loosen = (groups: Entry[][], growths: Map<Entry, number>, span: number) => {
    for (const group of groups) {
      for (const [index, low] of group.entries()) {
        low.loose = Math.max(0, low.loose + (growths.get(low) ?? 0) * span);
        if (low.loose >= GROWTHS * REACHED) {
          cut(group, index);
        }
      }
    }
    layFreed();
  };
  const ovalOf = ({ core }: Entry) => ({ orbit: core.state.orbit, stretch: core.stretch });
  const crossingsOf = () => {
    const crossings = new Map<Entry, number>();
    const still = entries.filter(frozen);
    const states = entries.map(({ core: { state } }) => ({ ...state, stretch: 0 }));
    const isGiant = (state: CoreState) => giantOf(state, star);
    const steady = new Set(
      groupsOf(still)
        .filter((chain) => steadinessOf(chain.map(linkedOf), linksOf(chain), star) >= 1)
        .flatMap((chain) => chain.slice(0, -1)),
    );
    for (const [index, high] of entries.slice(1).entries()) {
      const low = entries[index];
      if (!frozen(low) || !frozen(high)) {
        continue;
      }
      const isTouching = low.outer === null && touchingOf(ovalOf(low), ovalOf(high)) < 1 + TOUCHING;
      if (isTouching) {
        crossings.set(low, 1);
      } else if (steady.has(low)) {
        low.crossed = 0;
      } else {
        const beside = besideOf(states, index, isGiant);
        const crossing = crossingOf(states[index], states[index + 1], star, beside);
        const row = rowOf(states, index, star, isGiant, (at) => steady.has(entries[at]));
        const draw = pairDrawOf(setup.luck, low.id, high.id, WAITED);
        crossings.set(low, Math.max(1, waitingOf(row, star, crossing, draw)));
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
            if (before >= ratio * (1 - STANDS) && now < ratio * (1 + STANDS)) {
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
              if (pairDrawOf(setup.luck, low.id, high.id, step) < chance) {
                low.outer = step;
                low.loose = 0;
                const group = groupsOf().find((members) => members.includes(low)) as Entry[];
                caughtBeyond.push(group[0].core.state.orbit);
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
  const gather = (entry: Entry, from: CoreState) => {
    const { core, own } = entry;
    const now = core.state;
    const pebbles = now.pebbles - from.pebbles;
    const small = now.pieces - from.pieces;
    const big = Math.max(0, now.solids - from.solids - pebbles - small);
    const amid = (from.orbit + now.orbit) / 2;
    const half = zoneOf(amid, from.solids + from.gas, star);
    const [near, far] = [amid - half, amid + half];
    const [low, high] = [Math.max(near, entry.near), Math.min(far, entry.far)];
    const ofBig = FREEZING.map(() => 0);
    let whole = 0;
    const leaving = now.removed + now.ground;
    if (high > low && leaving > 0) {
      const milling = now.ground / leaving;
      const spread = (1 - milling) * ((far - near) / (high - low)) + milling;
      const share = now.removed > 0 ? Math.min(1, big / now.removed) : 0;
      const hours = { rows: entry.hours, share };
      const worn = { share: milling / spread };
      const off = swarm.drain(low, high, now.thinned * spread, ofBig, hours, undefined, worn);
      whole = now.removed > 0 ? Math.min(off, (big * off) / now.removed) : 0;
      shareOut(ofBig, off > 0 ? whole / off : 0);
      thrown += off - whole;
    }
    now.solids += whole - big;
    entry.awaited += small;
    [now.removed, now.thinned, now.ground] = [0, 0, 0];
    took += pebbles;
    if (core.middle !== undefined && pebbles > 0) {
      const band = bandOf(core.middle.heat);
      const bared = pebbles * (1 - keptIn(entry, band));
      const steam = bared * icy[band];
      now.solids -= steam;
      now.pebbles -= steam;
      entry.eaten += pebbles;
      entry.steamed += steam;
      for (const [into, mass] of [
        [band, pebbles - bared],
        [dryBand, bared - steam],
      ]) {
        entry.gathered[into] += mass;
        entry.fresh[into] += mass;
        own.pebbles[into] += mass;
      }
    }
    for (const band of FREEZING.keys()) {
      entry.gathered[band] += ofBig[band];
      own.boulders[band] += ofBig[band];
    }
    const square = (5 / 8) * now.eccentricity + now.inclination / 2;
    own.stirred += (0.5 * whole * square * GRAVITY * star) / now.orbit;
    own.fresh += whole;
  };
  const legsOf = (entry: Entry, path: Stood[]): Leg[] => {
    const apart = zoneOf(entry.core.state.orbit, massOf(entry), star) / LEGS;
    const last = path[path.length - 1];
    const legs: Leg[] = [];
    let [from] = path;
    for (const to of path) {
      if (Math.abs(to.orbit - from.orbit) > apart) {
        legs.push({ from, to });
        from = to;
      }
    }
    return legs.length > 0 && from !== last ? [...legs, { from, to: last }] : legs;
  };
  const eatersOf = (entry: Entry, legs: Leg[], span: number): Eater[] => {
    const { core, near, far } = entry;
    const given = FREEZING.map(() => 0);
    if (legs.length === 0) {
      const mass = massOf(entry);
      const half = zoneOf(core.state.orbit, mass, star);
      const [low, high] = reachedBy(entry);
      const isEating = !frozen(entry) && high > low;
      const pace = isEating ? (core.rates.mill.pace * 2 * half) / (high - low) : 0;
      return [{ near: low, far: high, mass, pace, stops: core.isolated !== undefined, given }];
    }
    const eaters = legs.map(({ from, to }): Eater => {
      const mass = (from.solids + from.gas + to.solids + to.gas) / 2;
      const [inner, outer] = [from.orbit, to.orbit].sort((one, other) => one - other);
      const [below, above] = [inner, outer].map((orbit) => zoneOf(orbit, mass, star));
      const [low, high] = [Math.max(near, inner - below), Math.min(far, outer + above)];
      const eats = ((from.rates.mill.pace + to.rates.mill.pace) / 2) * (below + above);
      const pace = high > low ? (eats * (to.time - from.time)) / (span * (high - low)) : 0;
      return { near: low, far: high, mass, pace, stops: false, given };
    });
    return eaters.sort((one, other) => one.near - other.near);
  };
  const stream = (span: number, ways: Map<Entry, Leg[]>) => {
    const along = entries.map((entry) => eatersOf(entry, ways.get(entry) ?? [], span));
    swarm.stream(span, along.flat(), (at, orbit) => {
      disk.readAt(orbit, Math.min(time, last), at);
      at.height = heightOf(at.heat, orbit, star);
    });
    for (const [index, entry] of entries.entries()) {
      const { core, own, gathered } = entry;
      const [{ given }] = along[index];
      const got = sumOf(given);
      core.state.solids += got - entry.awaited;
      core.state.pieces += got - entry.awaited;
      core.fed = got / span;
      entry.awaited = 0;
      for (const [band, mass] of given.entries()) {
        for (const { entry: noted } of own.waiting) {
          noted.pebbles[band] += mass * Math.max(0, 1 - (time - noted.time) / span);
        }
        gathered[band] += mass;
        own.pebbles[band] += mass;
      }
    }
  };
  const reachedBy = ({ core: { state }, near, far }: Entry): [low: number, high: number] => {
    const half = zoneOf(state.orbit, state.solids + state.gas, star);
    return [Math.max(state.orbit - half, near), Math.min(state.orbit + half, far)];
  };
  const calmed = () => {
    const zones = entries.map(reachedBy);
    const lay = () => zones.map(([low, high]) => (high > low ? swarm.solidsIn(low, high) : 0));
    const before = lay();
    swarm.takeIn();
    for (const [index, lying] of lay().entries()) {
      const { state } = entries[index].core;
      const old = lying > 0 ? before[index] / lying : 1;
      if (!(old < 1 && state.eccentricity > 0)) {
        continue;
      }
      enter(entries[index]);
      medium.fill(place, state.orbit, state.time);
      const born = Real.pow(bornStretchOf(place), 2);
      state.eccentricity = old * state.eccentricity + (1 - old) * born;
      state.inclination = old * state.inclination + ((1 - old) * born) / 4;
    }
  };
  const feed = (
    span: number,
    before: Map<Core, { flux: number; layer: number }>,
    ways: Map<Entry, Leg[]>,
  ) => {
    const taking = [...entries].reverse().filter((entry) => !frozen(entry) || entry.eaten > 0);
    const eaten = taking.map((entry) => entry.eaten);
    const stopOf = (orbit: number, mass: number, flux: number, layer: number): Stop => ({
      orbit,
      share: flux * span > 0 ? Math.min(SHARE_MOST, mass / (flux * span)) : 0,
      isolated: false,
      sweeping: layer > 0 ? mass / (layer * span) : 0,
    });
    const stops = taking.map((entry, index): Stop[] => {
      const legs = ways.get(entry) ?? [];
      if (legs.length > 0 && eaten[index] > 0) {
        return legs.map(({ from, to }) => {
          const [flux, layer] = [
            (from.rates.flux + to.rates.flux) / 2,
            (from.rates.layer + to.rates.layer) / 2,
          ];
          const swept = from.rates.layer > 0 && to.rates.layer > 0 ? layer : 0;
          return stopOf((from.orbit + to.orbit) / 2, to.eaten - from.eaten, flux, swept);
        });
      }
      const { flux = 0, layer = 0 } = before.get(entry.core) ?? {};
      const isolated = entry.core.isolated !== undefined && !(eaten[index] > 0);
      return [{ ...stopOf(entry.before.orbit, eaten[index], flux, layer), isolated }];
    });
    const gained = dust.advance(time, stops.flat());
    const got = stops.map(({ length }) => sumOf(gained.splice(0, length)));
    for (const [index, { core, own, fresh, gathered, steamed: gone }] of taking.entries()) {
      if (!(eaten[index] > 0)) {
        continue;
      }
      const share = 1 - got[index] / eaten[index];
      core.state.solids -= share * (eaten[index] - gone);
      core.state.pebbles -= share * (eaten[index] - gone);
      took -= share * eaten[index];
      steamed += (1 - share) * gone;
      for (const [band, mass] of fresh.entries()) {
        gathered[band] -= share * mass;
        own.pebbles[band] -= share * mass;
        for (const { entry: noted, taken } of own.waiting) {
          noted.pebbles[band] -= share * taken[band];
        }
      }
    }
    calmed();
    stream(span, ways);
  };
  const record = (entry: Entry) => {
    const { core, own } = entry;
    for (const { entry: noted } of own.waiting.splice(0)) {
      own.recorder.note(noted);
    }
    own.recorder.note(nowOf(core, own));
  };
  let time = 0;
  let spanLeft = Number.POSITIVE_INFINITY;
  for (const { mass, orbit, stirred } of given?.start ?? []) {
    const gathered = FREEZING.map((_, band) => (band === 0 ? mass : 0));
    const seed = { orbit, rarity: Number.POSITIVE_INFINITY };
    entries.push(begunOf(seed, next++, time, gathered, noHours(), stirred));
  }
  const most = STEPS_MOST * (sown.length + entries.length);
  while (time < disk.end && steps < most) {
    survey();
    settle();
    let sync = Math.min(
      disk.end - time,
      SYNC.time * Math.max(time, SYNC.first),
      Math.max(SYNC.last * time, spanLeft),
    );
    const groups = groupsOf();
    const growths = looseningOf(groups);
    for (const [{ loose }, growth] of growths) {
      sync = growth > 0 ? Math.min(sync, (GROWTHS - loose) / growth) : sync;
    }
    const crossings = crossingsOf();
    for (const [{ crossed }, crossing] of crossings) {
      sync = Math.min(sync, (1 - crossed) * crossing);
    }
    sync = Math.min(sync, SYNC.dust * Math.max(time, SYNC.settled));
    for (const entry of entries) {
      const { fed } = entry.core;
      sync = fed > 0 ? Math.min(sync, (SYNC.fed * (massOf(entry) + SYNC.crumb)) / fed) : sync;
    }
    const paces = new Map<Entry, number>();
    const widest = sync;
    for (const group of groups) {
      const isChain = group.length > 1;
      const shared = isChain ? carry(group, widest) / widest : 0;
      sync = Math.min(sync, SYNC.drift / Math.max(Math.abs(shared), Number.MIN_VALUE));
      for (const entry of group) {
        const { core } = entry;
        core.held = isChain;
        const own = frozen(entry) || core.standing ? 0 : core.rates.drift;
        paces.set(entry, isChain ? shared * core.state.orbit : own);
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
    if (!(time + sync > time)) {
      throw new Error(stuckAt(time, sync, entries.map(memberOf)));
    }
    const ahead: Ahead[] = [];
    for (const group of groups.filter(({ length }) => length > 1)) {
      const moved = carry(group, sync);
      ahead.push({ group, moved: carry(group, sync / 2, moved) });
      for (const entry of group) {
        paces.set(entry, (moved / sync) * entry.core.state.orbit);
      }
    }
    const fluxes = new Map(entries.map(({ core }) => [core, core.rates]));
    const began = time;
    let target = time + sync;
    const takers = new Map<Entry, Taker>();
    const ways = new Map<Entry, Leg[]>();
    for (const entry of entries) {
      const { core } = entry;
      entry.before = { ...core.state };
      entry.fresh.fill(0);
      [entry.eaten, entry.steamed] = [0, 0];
      const path = [standingOf(entry)];
      while (!frozen(entry) && core.state.time < target && steps < most) {
        steps++;
        const from = { ...core.state };
        enter(entry);
        core.settle();
        const left = target - core.state.time;
        const span = Math.min(core.spanOf(), left);
        enter(entry);
        if (core.step(span) >= left) {
          core.state.time = target;
        }
        gather(entry, from);
        if (core.state.time < target) {
          entry.own.waiting.push({ entry: nowOf(core, entry.own), taken: [...entry.fresh] });
        }
        enter(entry);
        core.refresh();
        path.push(standingOf(entry));
      }
      core.state.time = frozen(entry) ? target : core.state.time;
      if (path.length > 1) {
        const pace = core.held ? (paces.get(entry) ?? 0) / entry.before.orbit : 0;
        takers.set(entry, { gas: entry.before.gas, path, pace });
        ways.set(entry, core.held ? [] : legsOf(entry, path));
      }
    }
    const drinking = [...takers.keys()];
    const lying = disk.level.held;
    const drawn = given
      ? [...takers.values()].map(({ gas }) => ({ times: [time, target], gas: [gas, gas] }))
      : drawnTo(disk.level, target, [...takers.values()], star, dust.leftAt);
    target = Math.min(target, disk.end);
    const { held } = disk.level;
    spanLeft =
      lying > held
        ? ((target - time) * Math.max(0, held - GONE_GAS)) / (lying - held)
        : Number.POSITIVE_INFINITY;
    for (const [index, { core, before, own }] of drinking.entries()) {
      const { times, gas } = drawn[index];
      const gasAt = gasIn(drawn[index]);
      own.waiting = own.waiting.filter(({ entry: noted }) => noted.time < target);
      for (const { entry: noted } of own.waiting) {
        noted.gas = gasAt(noted.time);
      }
      core.state.gas = gas[gas.length - 1];
      if (before.gas < before.solids && !((core.crossover ?? time) < time)) {
        const crossed = gas.findIndex((mass) => mass >= core.state.solids);
        core.crossover = crossed >= 0 ? times[crossed] : undefined;
      }
    }
    for (const group of groups) {
      if (group.length > 1) {
        const pace = (paces.get(group[0]) ?? 0) / group[0].before.orbit;
        for (const { before, own } of group) {
          for (const { entry: noted } of own.waiting) {
            noted.orbit = before.orbit * Real.exp(pace * (noted.time - time));
          }
        }
        shift(group, group[0].before.orbit * Real.exp(pace * sync));
      }
    }
    loosen(groups, growths, sync);
    time = target;
    for (const { core } of entries) {
      core.state.time = time;
    }
    feed(time - began, fluxes, ways);
    for (const entry of entries) {
      record(entry);
      enter(entry);
      entry.core.refresh();
    }
    sow(time);
    cross(crossings, sync);
    survey();
    follow(ahead, time - began);
    meet(sync);
    if (entries.length > 0 && entries[0].core.state.orbit < edge) {
      const surface = lifeIn(star, metals, Math.max(time, YOUNGEST)).radius;
      while (entries.length > 0 && entries[0].core.state.orbit <= surface) {
        const lost = entries.shift()?.core.state;
        fell += lost?.solids ?? 0;
        shed += lost?.gas ?? 0;
        fallen++;
      }
    }
  }
  const small = entries.filter((entry) => !isEmbryo(entry));
  const lying = swarm.copy();
  for (const { state } of small.map(({ core }) => core)) {
    lying.giveBack(state.orbit, state.solids);
    shed += state.gas;
    state.gas = 0;
  }
  for (const [index, entry] of entries.entries()) {
    const above = entries[index + 1];
    entry.outer = above !== undefined && isEmbryo(above) ? entry.outer : null;
  }
  const formedOf = ({ core, own, born: from, gathered, hours, seeds, outer }: Entry): Formed => {
    const cold = Real.pow(core.rates.cold, 2);
    return {
      solids: core.state.solids,
      gas: core.state.gas,
      pebbles: core.state.pebbles,
      pieces: core.state.pieces,
      orbit: core.state.orbit,
      born: from,
      gathered,
      hours,
      seeds,
      isolated: core.isolated,
      crossover: core.crossover,
      outer,
      stirred: [core.state.eccentricity || cold, core.state.inclination || cold / 4],
      growth: own.recorder.told(),
      joinings: own.joinings,
    };
  };
  const bodies = entries.filter(isEmbryo).map(formedOf);
  const left = small.map(formedOf);
  const isCut = time < disk.end;
  if (isCut) {
    disk.level.advance(HORIZON);
  }
  const { landed, turned, fallen: drained, beyond, blown } = dust.books;
  const pieces = swarm.pieces();
  const budget: Budget = {
    began: landed,
    held:
      bodies.reduce((total, body) => total + body.solids, fell + thrown + drained) +
      beyond +
      blown +
      dust.held() +
      lying.left() +
      lying.vented() +
      pieces.strayed +
      pieces.boiled +
      pieces.adrift +
      steamed,
    dust: landed,
    laid: turned,
    pebbles: took,
    drained,
    ...pieces,
    thrown,
    steamed,
    small: left.reduce((total, seed) => total + seed.solids, 0),
  };
  return {
    disk,
    drunk: disk.level.taken.reduce((total, mass) => total + mass, 0),
    shed,
    bodies,
    small: left,
    feeding: (fine) =>
      feedingOf(
        {
          star,
          luck: setup.luck,
          end: disk.end,
          swarm,
          fill: bareAt(base, last),
          bodies,
          small: left,
          grinds: setup.grinds ?? true,
        },
        fine,
      ),
    belts: lying.belts(),
    seeds: sown.length,
    unborn: unborn.length + small.length,
    merged,
    fallen,
    caughtBeyond,
    steps,
    end: disk.end,
    cut: isCut,
    budget: given === undefined ? closed(budget) : budget,
  };
}
