import { ALUMINIUM, aliveAt } from "./aluminium.ts";
import { SWITCHING, trim } from "./digits.ts";
import {
  denseAt,
  groundedShares,
  type Interior,
  interiorOf,
  interiorUnder,
  type Layer,
  POROUS_UNDER,
  ROCK_DEEP_FROM,
  rockHeatAt,
  solidUnder,
  weightOf,
  wrapped,
} from "./interior.ts";
import {
  type Bed,
  bedBeyond,
  coldestOf,
  copiedLid,
  crownOf,
  crustGiven,
  crustGives,
  heatOf,
  holdingUnder,
  type Inside,
  LID_THINNEST,
  type Lid,
  ledAtFoot,
  lidAfter,
  lidOver,
  lidThrough,
  meltedAway,
  metIn,
  pressLid,
  restLead,
  rockOnceIn,
  rockWith,
  shareUnder,
  warmedTo,
  warmingOf,
} from "./lid.ts";
import { MELT_SPAN, solidusIn } from "./melts.ts";
import { RUNNY } from "./parting.ts";
import {
  airlessGround,
  aloftOf,
  BAR,
  EARTH_MASS,
  GIGAYEAR,
  GRAVITY,
  gravityOf,
  heldOf,
  ICE_DENSE,
  READ_MOST,
  seaCover,
  smooth,
  starborn,
  steamedGround,
  steamTipping,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import { CRUST_DENSE, SEAFLOOR, SOAKED_DENSE, serpentinizedOf, soakedTo } from "./seabed.ts";
import {
  type Above,
  advanced,
  type Column,
  type Cover,
  columnOver,
  coverOf,
  depthUnder,
  pressedUnder,
  roofAtRest,
  type Shell,
  storedAt,
  THAW,
  thawAt,
  walkedThrough,
  warmedBy,
  yieldingIn,
} from "./shell.ts";
import { missedAt, polynomialOf } from "./solve.ts";
import { type Beneath, hotUnder, passedAt } from "./steam.ts";
import { afloatOn, easedIn, type Locked, lockedOn, type Strained, WATER_DENSE } from "./strains.ts";
import { type Damping, ICE_STIFF, PULL_FIRST, PULL_NODES, ROCK_STIFF, yieldOf } from "./tides.ts";
import {
  GASES,
  type Grew,
  type Inner,
  type Lit,
  type Molten,
  type Physics,
  type Pull,
  type Surface,
  type Vent,
  type Warmed,
} from "./types.ts";
import { detailOf, IMPACT_KEPT, nodeAfter, nodesTo, ROCK_WATER_MOST } from "./water.ts";

export interface Sea {
  roof: number;
  depth: number;
  heat: number;
  hydrogen: number;
  core: number;
  shell: number;
}

export interface Core {
  sulfur: number;
  heat: number;
  flux: number;
  steep: number;
  frozen: number;
  stirring: number;
}

export interface Given {
  carbon: number;
  water: number;
  reducing: number;
}

export interface Era {
  time: number;
  degassed: number;
  rate: number;
  magma: number;
  flow: number;
  plates: boolean;
  air: number;
  held: number;
  venting: number;
  tide: number;
  stretch: number;
  given: Given | null;
}

export interface Flows {
  swept: number;
  renewed: number;
  buried: number;
  sunk: number;
  melted: number;
  drawn: number;
  vented: number;
  crust: number;
  metamorphosed: number;
  serpentinized: number;
}

export interface Ground {
  plates: boolean;
  piped: number;
}

export type Reckoning = (
  time: number,
  degassed: number,
  held: number,
  flows: Flows,
  rise: number,
  power: number,
  beneath: Beneath,
  ground: Ground,
) => Surface;

export interface Warmth {
  inner: Inner | null;
  degassed: number;
  rate: number;
  decay: number;
  tide: number;
  kneaded: number;
  stretch: number;
  flow: number;
  melt: number;
  piped: number;
  magma: number;
  plates: boolean;
  turned: number | null;
  mantle: number | null;
  held: number;
  venting: number;
  lid: number;
  crust: number;
  enriched: number;
  core: Core | null;
  sea: Sea | null;
  given: Given | null;
  flows: Flows;
  sweeping: number;
  metamorphosing: number;
  serpentinizing: number;
  beneath: Beneath | null;
  past: Era[];
}

const BIRTH = 4.567 * GIGAYEAR;
export interface Radiants {
  uranium: number;
  thorium: number;
  potassium: number;
}
const EARTH_RADIANTS: Radiants = { uranium: 20.3e-9, thorium: 79.5e-9, potassium: 240e-6 };
const DECAYS: [power: number, half: number, of: keyof Radiants][] = [
  [95.13e-6 * 0.992796 * EARTH_RADIANTS.uranium, 4.468, "uranium"],
  [568.47e-6 * 0.007204 * EARTH_RADIANTS.uranium, 0.7038, "uranium"],
  [26.28e-6 * EARTH_RADIANTS.thorium, 14.05, "thorium"],
  [28.47e-6 * 1.17e-4 * EARTH_RADIANTS.potassium, 1.277, "potassium"],
];
export const TIDE = 21 / 2;
const TIDE_MOLTEN = 0.015;
export const MELT_CARRIED = 3000;
const SEA_DENSE = 1100;
const SEAFLOOR_HYDROGEN = 4e10 / YEAR / (4 * Math.PI * Real.pow(1.461e6, 2));
const PORES = 0.25;
const CORE_STIFF = 1.6e7;
const CORE_LOSS = 0.7;
const CORE_FIT = 0.38;
export const UNDER_ICE = 270;
export const GAS_CONSTANT = 8.314;
export const ROCK_CONDUCT = 4.2;
const ROCK_CONDUCT_DEEP = 10;
export const ROCK_SPREAD = 1e-6;
export const ROCK_SWELL = 3e-5;
export const ROCK_HEAT = 1265;
const ROCK_CRIT = 660;
const ROCK_VISCOUS = 6e7;
export const ROCK_BARRIER = 3e5;
const ROCK_VISCOUS_DEEP = 5e18;
export const LID_VISCOUS = 1e6;
const LID_DRIED = 100;
export const ROCK_MOLTEN = 2000;
export const ROCK_START = 1620;
const CRUST_THICKEST = 1.73e9;
export const LID = 0.53;
export const IRON_HEAT = 840;
const IRON_GRIP = 1.5;
const IRON_SWELL = 1e-5;
const IRON_LIGHTER = 700 / 11900;
const IRON_CONDUCT = 70;
const IRON_FREEZING = 1.05e6;
const LIQUIDUS = [1809, 31e9, 0.512];
const ALLOYED = [0.12, 135.8e9];
const SILICON_TAKEN = [0.065, 252, 290];
const SILICON_LOWERS = 0.8;
export const SULFUR_MOST = 0.213;
const SULFUR_KEPT = [0.12, 278.6, 31];
export const SULFUR_EARTH = SULFUR_MOST * SULFUR_KEPT[0];
const EUTECTIC = [1263, 21e9, 50.4e9, 0.598];
const EUTECTIC_SULFUR = [0.235, 0.5];
const SULFIDE_LIQUIDUS = [
  [-2.4724, 28.025, 9.1404, 581.71, 3394.8],
  [1.7978, -6.7881, -197.69, -271.69, -8219.5],
  [-0.1702, -9.3959, 163.53, -319.35, 5698.6],
  [-0.2308, 7.1, -64.118, 105.98, -1621.9],
  [0.2302, -5.3688, 38.124, -46.681, 1813.8],
];
const LIQUIDUS_BENT = [10e9, 14e9];
const SULFIDE_MOST = 0.87;
const SULFIDE_WEIGHTS = [55.845, 32.06];
export const DRAINED_FROM = 0.5;
const SULFIDE_CONDUCT = [40, 0.16];
const WARMED_BY = 2.5e9;
const CORE_STEP = 2600;
const CORE_STEP_GROWTH = 3 / 4;
const CORE_STEP_LEAST = 400;
const SHELLS = 32;
const GROUND_CLOSE = 0.02;
const GROUND_SHORTEST = 1e-3;
const LINE_CLOSE = 0.005;
const STEPS = 150;
const SPAN_SHARE = 0.05;
const SPAN_FROM = 1e5 * YEAR;
const FROZEN_SPAN = 3;
const NODE_MET = 1e-14;
const PACE = 0.02;
const STEPS_MOST = 4000;
const STRIDE_GROWN = 2;
const HEAT_CLOSE = 1e-9;
const DRY_SOLIDUS = [1423, 1.2e-7 - 1.54e-8];
const MELTED_RISING = 1.2e-10;
const UPWELLING = 1.16;
const STILL_SPEED = 0.38;
const STILL_RHEOLOGY = 2.23;
const LID_DROP = 1;
const LID_FORGOTTEN_TURNS = 3;
export const MELT_LATENT = 6e5;
export const ERUPTED = 0.2;
const DRAINING = 0.2;
const PARTITION = 0.002;
const DEPLETED = 150;
const DEPLETING = 0.2;
const ROUNDED = 1e-4;
export const DEGASSING = 1473;
const STEAM_GIBBS = [-483095, 25.3687, 21.9563];
const DIOXIDE_GIBBS = [-392647, 4.5855, -16.9762];
const MONOXIDE_GIBBS = [-214104, 25.2183, -262.1545];
const IRON_WUSTITE = [6.844864, 5.791364e-4, -7.971469e-5, -27690.02];
const WATER_HELD = [1e4, 1e6];
const VENT_BARS = [1, 20, 100, 400, 2000];
const VENT_MONOXIDE = [486, 338, 280, 226, 226];
const VENT_DIOXIDE = [2455, 2684, 2755, 2735, 2735];
const WATER_PARTITION = 0.01;
const RIDGE_VENTING = 0.9;
const HYDRATED = 0.05 * SOAKED_DENSE;
const SUBDUCTED = [0.264, 0.00079];
const EARTH_MANTLE = 1623;
const SEA_RISING = 6;
const CRUST_SOAKED = HYDRATED * 3e3;
const CRUST_SOAKING = 1250 / (1e6 * YEAR);
export const PLATES_HOTTEST = 550;
const STEAM_WEIGHT = 0.018015;
const DIOXIDE_WEIGHT = 0.04401;
const CARBON_PARTITION = 1e-4;
const DECARBONATION = [3.125e-3, 835.5];
const DECARBONATED_LEAST = 1e3;

function gibbsOf([steady, warming, rising]: number[], heat: number): number {
  return steady + warming * heat * Real.log10(heat) + rising * heat;
}

function decadesOf(gibbs: number): number {
  return -gibbs / (GAS_CONSTANT * DEGASSING * Math.LN10);
}

const BUFFER = (() => {
  const [steady, warming, rising, falling] = IRON_WUSTITE;
  return (
    steady + warming * DEGASSING + rising * DEGASSING * Real.log(DEGASSING) + falling / DEGASSING
  );
})();
const STEAM_OVER_HYDROGEN = 0.5 * (decadesOf(gibbsOf(STEAM_GIBBS, DEGASSING)) + BUFFER);
const DIOXIDE_OVER_MONOXIDE =
  decadesOf(gibbsOf(DIOXIDE_GIBBS, DEGASSING) - gibbsOf(MONOXIDE_GIBBS, DEGASSING) / 2) +
  0.5 * BUFFER;

const [WATER_FREE_LOG, WATER_HELD_LOG] = WATER_HELD.map(Real.log10);
const VENT_AT = VENT_BARS.map((bar) => Real.log(bar * BAR));
const VENT_DEEPEST =
  VENT_MONOXIDE[VENT_MONOXIDE.length - 1] / VENT_DIOXIDE[VENT_DIOXIDE.length - 1];
const VENT_OXYGEN = VENT_MONOXIDE.map(
  (monoxide, index) => -2 * Real.log10(monoxide / VENT_DIOXIDE[index] / VENT_DEEPEST),
);

export function ventedAlong(pressure: number, list: number[]): number {
  const at = Math.max(VENT_AT[0], Real.log(pressure));
  let index = 0;
  while (index < VENT_AT.length - 2 && at > VENT_AT[index + 1]) {
    index += 1;
  }
  const part = Math.min(1, (at - VENT_AT[index]) / (VENT_AT[index + 1] - VENT_AT[index]));
  return list[index] + (list[index + 1] - list[index]) * part;
}

export function ventedOxygenOf(pressure: number): number {
  return ventedAlong(pressure, VENT_OXYGEN);
}

export function oxygenOver(redox: number): number {
  return Real.pow(10, BUFFER + redox);
}

export function redoxUnder(bars: number): number {
  return Real.log10(bars) - BUFFER;
}

export function keptInMelt(air: number): number {
  return smooth(WATER_FREE_LOG, WATER_HELD_LOG, Real.log10(air));
}

export function riseOf(mantle: number, plates: boolean): number {
  return plates ? SEA_RISING * Math.max(0, mantle - EARTH_MANTLE) : 0;
}

export function subductedOf(mantle: number): number {
  return Math.min(1, Math.max(0, SUBDUCTED[0] + SUBDUCTED[1] * (EARTH_MANTLE - mantle)));
}

function wetsGround(surface: Pick<Surface, "flooded" | "through" | "freezes">): boolean {
  return surface.flooded > 0 && surface.through !== true && surface.freezes !== true;
}

export function beneathGiving(own: number, rock = ROCK_MOLTEN): Beneath {
  return { rock, own, still: 0, stir: 0, lid: 0 };
}

export function overturnOf(beneath: Beneath, ground: number, air: number): number {
  const { own, still, stir } = beneath;
  const drop = Math.max(hotUnder(beneath, air) - ground, 1e-3);
  const lid = ROCK_CONDUCT / (Math.max(still, stir * Real.cbrt(drop)) || own / drop);
  return Real.pow(lid, 2) / (UPWELLING * ROCK_SPREAD);
}

export function platesOf(
  surface: Pick<Surface, "flooded" | "heat" | "through" | "freezes">,
): boolean {
  return wetsGround(surface) && surface.heat < PLATES_HOTTEST;
}

export function givenOf(
  vent: Pick<Vent, "carbon" | "redox">,
  venting: number,
  pressure = Number.POSITIVE_INFINITY,
): Given {
  const carbon = vent.carbon / DIOXIDE_WEIGHT;
  const water = venting / STEAM_WEIGHT;
  const redox = vent.redox + ventedOxygenOf(pressure);
  const monoxide = carbon / (1 + Real.pow(10, DIOXIDE_OVER_MONOXIDE + 0.5 * redox));
  const hydrogen = water / (1 + Real.pow(10, STEAM_OVER_HYDROGEN + 0.5 * redox));
  return {
    carbon: (carbon - monoxide) * DIOXIDE_WEIGHT,
    water: (water - hydrogen) * STEAM_WEIGHT,
    reducing: hydrogen + monoxide,
  };
}

export function reducingVentedOf(
  vent: Pick<Vent, "carbon" | "redox">,
  venting: number,
  sea: number,
  floor: number,
  air: number,
): number {
  const under = sea > 0 ? sea * givenOf(vent, venting, floor).reducing : 0;
  const over = sea < 1 ? (1 - sea) * givenOf(vent, venting, air).reducing : 0;
  return under + over;
}

export function sulfurOf(formed: number): number {
  const [kept, earth, scale] = SULFUR_KEPT;
  return SULFUR_MOST * Math.min(1, kept * Real.exp((earth - formed) / scale));
}

export function siliconOf(formed: number): number {
  const [most, rusted, reduced] = SILICON_TAKEN;
  return most * Math.min(1, Math.max(0, (formed - rusted) / (reduced - rusted)));
}

export interface Alloy {
  sulfur: number;
  silicon: number;
}

export const alloyOf = ({
  sulfur = SULFUR_EARTH,
  silicon = 0,
}: Pick<Physics, "sulfur" | "silicon">): Alloy => ({ sulfur, silicon });

export function thawOf(
  { sulfur, silicon }: Alloy,
  pressure: number,
  edge: number,
  solid = 0,
): number {
  const [lowered, earthly] = ALLOYED;
  const taken = Math.min(1, edge / earthly);
  const alloy =
    LIQUIDUS[0] *
    Real.pow(1 + pressure / LIQUIDUS[1], LIQUIDUS[2]) *
    (1 - lowered * taken - SILICON_LOWERS * silicon * (1 - taken));
  const counted = SULFUR_EARTH * taken;
  if (sulfur <= counted) {
    return alloy;
  }
  const [least, flat, scale, power] = EUTECTIC;
  const eutectic = Math.min(
    alloy,
    least * Real.pow(1 + Math.max(0, pressure - flat) / scale, power),
  );
  return alloy - (alloy - eutectic) * fallenBy((sulfur - counted) / (1 - solid), pressure);
}

function fallenBy(sulfur: number, pressure: number): number {
  const [bent, straight] = LIQUIDUS_BENT;
  const [share, falling] = EUTECTIC_SULFUR;
  const way = (sulfur / share) * Real.pow(Math.max(1, pressure / bent), falling);
  if (pressure >= straight) {
    return Math.min(1, way);
  }
  const [iron, sulfide] = SULFIDE_WEIGHTS;
  const mixed = Math.min(share * way, 0.5);
  const moles = Math.min(SULFIDE_MOST, (mixed * iron) / (sulfide * (1 - mixed)));
  const levels = SULFIDE_LIQUIDUS.map((row) => polynomialOf(row, Math.min(pressure, bent) / 1e9));
  const pure = levels[levels.length - 1];
  const fallen = Math.min(1, (pure - polynomialOf(levels, moles)) / (pure - EUTECTIC[0]));
  const unbent = Math.max(0, pressure - bent) / (straight - bent);
  return fallen + (Math.min(1, way) - fallen) * unbent;
}

function conductOf(sulfur: number): number {
  const [low, at] = SULFIDE_CONDUCT;
  const share = Math.min(1, Math.max(0, (sulfur - SULFUR_EARTH) / (at - SULFUR_EARTH)));
  return IRON_CONDUCT - (IRON_CONDUCT - low) * share;
}

const DECAY_NOW = DECAYS.map(([now]) => now);
const DECAY_HALF = DECAYS.map(([, half]) => half * GIGAYEAR);
const DECAY_OF = DECAYS.map(([, , of]) => of);
let decayAge = Number.NaN;
let decayThorium = Number.NaN;
let decayPotassium = Number.NaN;
let decayFound = 0;

function radiantOf(physics: Physics): number {
  return physics.mass * physics.rock * (physics.decay ?? 1);
}

export function decayGiven({ uranium, thorium, potassium }: Radiants): {
  decay: number;
  thorium: number;
  potassium: number;
} {
  const decay = uranium / EARTH_RADIANTS.uranium;
  return {
    decay,
    thorium: thorium / EARTH_RADIANTS.thorium / decay,
    potassium: potassium / EARTH_RADIANTS.potassium / decay,
  };
}

export function decayOf(age: number, thorium = 1, potassium = 1): number {
  if (age === decayAge && thorium === decayThorium && potassium === decayPotassium) {
    return decayFound;
  }
  let sum = 0;
  for (let index = 0; index < DECAY_NOW.length; index++) {
    const of = DECAY_OF[index];
    const share = of === "thorium" ? thorium : of === "potassium" ? potassium : 1;
    sum = sum + share * DECAY_NOW[index] * Real.pow(2, (BIRTH - age) / DECAY_HALF[index]);
  }
  decayAge = age;
  decayThorium = thorium;
  decayPotassium = potassium;
  decayFound = sum;
  return sum;
}

export function crustHeldOf(
  crust: number,
  making: number,
  renewal: number,
  length: number,
): number {
  if (!(renewal > 0)) {
    return crust + making * length;
  }
  return crust - (crust - making / renewal) * -Real.expm1(-renewal * length);
}

export function softenedOf(cold: number, warmed: number, carried: number): number {
  const molten = warmed > 0 ? smooth(0, 1, Real.log10(warmed / carried)) : 0;
  return cold + Math.max(0, TIDE_MOLTEN - cold) * molten;
}

interface Kneaded {
  rock: number;
  core: number;
  shell: number;
  stretch: number;
}

type Shedding = (time: number, share: number) => void;

interface Tidal {
  within: (time: number, span: number, surface: Surface, most: number) => number;
  step: (time: number, flow: number, surface: Surface, span: number) => number;
  over: (time: number, span: number) => number;
  now: () => Kneaded;
  mark: () => () => void;
}

const UNKNEADED: Kneaded = { rock: 0, core: 0, shell: 0, stretch: 0 };

const NO_SOURCES: number[] = [];

function kneadedOf(tidal: Tidal | null): number {
  const state = tidal?.now();
  return state === undefined ? 0 : state.core + state.shell;
}

function wholeOf(tidal: Tidal | null): number {
  const state = tidal?.now();
  return state === undefined ? 0 : state.rock + state.core + state.shell;
}

function pullingOf(pulls: Pull[]): (time: number) => Pull | null {
  let at = 0;
  return (time) => {
    if (pulls.length === 0 || time < pulls[0].since) {
      return null;
    }
    while (at > 0 && pulls[at].since > time) {
      at -= 1;
    }
    while (at + 1 < pulls.length && pulls[at + 1].since <= time) {
      at += 1;
    }
    const here = pulls[at];
    const next = pulls[at + 1];
    if (next === undefined || !(next.since > here.since)) {
      return here;
    }
    const share = (time - here.since) / (next.since - here.since);
    const between = (from: number, to: number) => from + (to - from) * share;
    return {
      since: time,
      orbit: between(here.orbit, next.orbit),
      around: between(here.around, next.around),
      heat: between(here.heat, next.heat),
      rest: between(here.rest ?? 0, next.rest ?? 0),
      ...(here.most === undefined || next.most === undefined
        ? {}
        : { most: between(here.most, next.most) }),
      ...(here.airless === undefined || next.airless === undefined
        ? {}
        : { airless: between(here.airless, next.airless) }),
      ...(here.night === undefined || next.night === undefined
        ? {}
        : { night: between(here.night, next.night) }),
      ...(here.water === undefined ? {} : { water: here.water, held: here.held ?? 0 }),
      ...(here.steamed === undefined
        ? {}
        : {
            steamed: {
              light: between(here.steamed.light, (next.steamed ?? here.steamed).light),
              hue: here.steamed.hue,
            },
          }),
      ...(here.stretch === undefined || next.stretch === undefined
        ? {}
        : {
            stretch: Math.sqrt(between(Real.pow(here.stretch, 2), Real.pow(next.stretch, 2))),
          }),
      ...(here.rounding === undefined ? {} : { rounding: here.rounding }),
    };
  };
}

interface Rounding {
  over: (time: number, span: number) => number;
  within: (time: number, span: number, most: number) => number;
}

function roundingBy(pulls: Pull[]): Rounding {
  let at = 0;
  const seek = (time: number) => {
    while (at > 0 && pulls[at].since > time) {
      at -= 1;
    }
    while (at + 1 < pulls.length && pulls[at + 1].since <= time) {
      at += 1;
    }
  };
  const powerOf = (row: number) => pulls[row].rounding ?? 0;
  const endOf = (row: number) => pulls[row + 1]?.since ?? Number.POSITIVE_INFINITY;
  return {
    over(time, span) {
      seek(time);
      if (!(span > 0)) {
        return time < pulls[0].since ? 0 : powerOf(at);
      }
      let given = 0;
      for (let row = at; row < pulls.length && pulls[row].since < time + span; row++) {
        const lasting = Math.min(time + span, endOf(row)) - Math.max(time, pulls[row].since);
        given += powerOf(row) * Math.max(0, lasting);
      }
      return given / span;
    },
    within(time, span, most) {
      seek(time);
      let left = most;
      for (let row = at; row < pulls.length && pulls[row].since < time + span; row++) {
        const from = Math.max(time, pulls[row].since);
        const given = powerOf(row) * Math.max(0, Math.min(time + span, endOf(row)) - from);
        if (given > left) {
          return from + left / powerOf(row) - time;
        }
        left -= given;
      }
      return span;
    },
  };
}

function sharedOut(kneaded: Kneaded, given: number): Kneaded {
  const { rock, core, shell } = kneaded;
  const whole = rock + core + shell;
  const part = whole > 0 ? given / whole : 0;
  return { ...kneaded, rock: rock * part, core: core * part, shell: shell * part };
}

function strewnTo(age: number): number[] {
  const times: number[] = [];
  for (let step = 0, end = 0; end < age && end < READ_MOST; step++) {
    end = Math.min(READ_MOST, PULL_FIRST * Real.pow(10, step / PULL_NODES));
    times.push(end);
  }
  return times;
}

export function strewnOver(
  pulls: Pull[],
  age: number,
  trim: (value: number) => number,
  turned: number[] = [],
): Pull[] {
  const pullAt = pullingOf(pulls);
  const kept = new Set(pulls.map(({ since }) => since));
  const added: Pull[] = [];
  for (const end of [...strewnTo(age), ...turned].sort((left, right) => left - right)) {
    const since = end;
    const then = kept.has(since) ? null : pullAt(since);
    if (then !== null) {
      const { orbit, around, heat, rest = 0, most, stretch, rounding } = then;
      kept.add(since);
      added.push({
        since,
        orbit: trim(orbit),
        around: trim(around),
        heat: trim(heat),
        ...(rest > 0 ? { rest: trim(rest) } : {}),
        ...(most === undefined ? {} : { most: trim(most) }),
        ...(stretch === undefined ? {} : { stretch: trim(stretch) }),
        ...(rounding === undefined ? {} : { rounding }),
      });
    }
  }
  return added.length === 0
    ? pulls
    : [...pulls, ...added].sort((left, right) => left.since - right.since);
}

function litBetween(here: Lit, next: Lit | undefined, time: number): Lit {
  const share =
    next === undefined || !(next.since > here.since)
      ? 0
      : Math.max(0, time - here.since) / (next.since - here.since);
  const between = (from: number, to = from) => from + (to - from) * share;
  const { airless, night, steamed } = here;
  return {
    ...here,
    since: time,
    ...(airless === undefined ? {} : { airless: between(airless, next?.airless) }),
    ...(night === undefined ? {} : { night: between(night, next?.night) }),
    ...(steamed === undefined
      ? {}
      : {
          steamed: {
            light: between(steamed.light, next?.steamed?.light),
            hue: between(steamed.hue, next?.steamed?.hue),
          },
        }),
  };
}

function strays(row: Lit, told: Lit): boolean {
  const { airless = 0, night, steamed, water, held } = row;
  const off = (here = 0, there = 0, width = LINE_CLOSE, whole = Math.min(here, there)) =>
    Math.abs(here - there) > width * whole;
  return (
    (night === undefined) !== (told.night === undefined) ||
    (steamed === undefined) !== (told.steamed === undefined) ||
    off(airless, told.airless) ||
    off(night, told.night, LINE_CLOSE, airless) ||
    off(steamed?.light, told.steamed?.light, 4 * LINE_CLOSE) ||
    off(water, told.water, GROUND_CLOSE) ||
    off(held, told.held, GROUND_CLOSE)
  );
}

function groundParts(from: number, to: number): number {
  const most = Math.max(from, to);
  return most > 0 ? Math.abs(to - from) / (GROUND_CLOSE * most) : 0;
}

function turnsOf({ pulls, grounds = [] }: Physics): number[] {
  const rows: Lit[] = pulls ?? grounds;
  let last: number | null = null;
  return rows.flatMap(({ since, airless = 0 }, at) => {
    const next = rows[at + 1] ?? { since, airless };
    const { airless: ahead = airless } = next;
    const span = next.since - since;
    const parts = Math.min(
      groundParts(airless, ahead),
      next.since > 0 ? span / (GROUND_SHORTEST * next.since) : 0,
    );
    const steps = Math.max(1, Math.ceil(parts));
    const stops = Array.from({ length: steps }, (_, step) => since + (span * step) / steps);
    const kept = pulls === undefined || last === null || groundParts(last, airless) > 1;
    if (kept || steps > 1) {
      last = airless + ((ahead - airless) * (steps - 1)) / steps;
    }
    return kept ? stops : stops.slice(1);
  });
}

export function litThrough(
  age: number,
  facedAt: (time: number) => Omit<Lit, "since">,
  turned: number[] = [],
): Lit[] {
  const rowAt = (time: number): Lit => ({ since: time, ...facedAt(time) });
  const told: Lit[] = [];
  let before: number | null = null;
  const tell = (row: Lit) => {
    const last = told.at(-1);
    if (last !== undefined && !strays(row, last)) {
      before = row.since;
      return;
    }
    if (last !== undefined && before !== null && before > last.since) {
      told.push({ ...last, since: before });
    }
    told.push(row);
    before = null;
  };
  const between = (from: Lit, to: Lit) => {
    if (!(to.since - from.since > GROUND_SHORTEST * to.since) || !strays(to, from)) {
      return;
    }
    const rows = [1, 2, 3].map((part) => rowAt(from.since + ((to.since - from.since) * part) / 4));
    if (rows.some((row) => strays(row, litBetween(from, to, row.since)))) {
      between(from, rows[1]);
      tell(rows[1]);
      between(rows[1], to);
    }
  };
  const strewn = strewnTo(age);
  const last = strewn.at(-1) ?? age;
  const times = [...strewn, ...turned.filter((time) => time > PULL_FIRST && time < last)];
  let from: Lit | null = null;
  for (const time of times.sort((left, right) => left - right)) {
    const to = rowAt(time);
    if (from !== null) {
      between(from, to);
    }
    tell(to);
    from = to;
  }
  const past = told.findIndex(({ since }) => since >= age);
  return past < 0 ? told : told.slice(0, past + 1);
}

const STEAM_ALONE = GASES.map((gas) => (gas === "water" ? 1 : 0));
const UNOPENED = { sea: false, open: 0, wet: 0, flooded: 0 };
const UNVENTED: Vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0, past: [] };

function bodyAt(physics: Physics, then: Surface, lying: boolean): Physics {
  const water = then.water + then.held;
  const mass = physics.mass * (1 - physics.ice) + water;
  const rest = physics.mass / mass;
  return {
    ...physics,
    mass,
    iron: physics.iron * rest,
    rock: physics.rock * rest,
    ice: water / mass,
    gas: physics.gas * rest,
    heat: lying && !(then.air > 0) ? Math.min(then.heat, THAW[0][1]) : then.heat,
    air: then.air,
    gases: then.gases ?? [],
    bands: then,
    vent: { ...(physics.vent ?? UNVENTED), held: then.held },
  };
}

type Grounded = ReturnType<typeof groundedShares>;

function widenedBy(body: Physics, first: Grounded): Physics {
  const once = { ...body, radius: solidUnder(first.mass, first.shares).radius };
  const { mass, shares } = groundedShares(once);
  return { ...body, radius: solidUnder(mass, shares).radius };
}

function alike(one: Grounded, other: Grounded): boolean {
  return (
    one.mass === other.mass &&
    one.shares.iron === other.shares.iron &&
    one.shares.rock === other.shares.rock &&
    one.shares.ice === other.shares.ice &&
    one.shares.gas === other.shares.gas
  );
}

interface Mould {
  mass: number;
  radius: number;
  cold: number;
  reach: number;
  face: number;
  column: Column | null;
  locked: () => Locked;
  afloat: (roof: number) => Strained;
  loose: number;
}

const UNLOCKED: Locked = { core: 0, deep: 0, layers: [], held: 0, whole: 0 };

function mouldOf(physics: Physics, layers: Layer[]): Mould {
  const { mass, radius } = physics;
  const at = layers.findIndex(({ matter }) => matter === "ice");
  const under = at > 0 ? layers[at - 1].radius : 0;
  const stone = layers
    .filter(({ matter }) => matter === "iron" || matter === "rock")
    .reduce((sum, layer) => sum + layer.mass, 0);
  const column = columnIn(layers, mass, radius);
  const ice = layers[at];
  const ball = { radius: ice?.radius ?? radius, under, stone, ice: ice?.mass ?? 0 };
  let locked: Locked | null = null;
  return {
    mass,
    radius,
    cold: yieldOf({ ...physics, tide: null }),
    reach: 8 * Math.PI * MELT_CARRIED * (at > 0 ? under : radius),
    face: 4 * Math.PI * Real.pow(radius, 2),
    column,
    locked: () => {
      locked ??= column === null ? UNLOCKED : lockedOn(ball, column);
      return locked;
    },
    afloat: column === null ? () => UNLOCKED : afloatOn(ball, column),
    loose: coreOf(stone, under),
  };
}

function columnIn(layers: Layer[], mass: number, radius: number): Column | null {
  const at = layers.findIndex(({ matter }) => matter === "ice");
  const under = layers[at - 1]?.radius ?? 0;
  const thick = at < 0 ? 0 : layers[at].radius - under;
  if (!(thick > 0)) {
    return null;
  }
  const share = layers[at].mass / mass / (1 - Real.pow(under / layers[at].radius, 3));
  const icy = under > 0 ? Math.min(1, share) : 1;
  return columnOver(thick, (GRAVITY * mass) / Real.pow(radius, 2), 1 / radius, icy);
}

function mouldsOf(
  physics: Physics,
  layers: Layer[],
  now: Surface,
  lying: boolean,
): (then: Surface) => Mould {
  const listed = mouldOf(physics, layers);
  let last: { mass: number; grounded: Grounded; mould: Mould } | null = null;
  return (then) => {
    if (then === now) {
      return listed;
    }
    const body = bodyAt(physics, then, lying);
    const grounded = groundedShares(body);
    if (last === null || last.mass !== body.mass || !alike(last.grounded, grounded)) {
      const whole = widenedBy(body, grounded);
      last = { mass: body.mass, grounded, mould: mouldOf(whole, interiorUnder(whole).layers) };
    }
    return last.mould;
  };
}

function tidalOf(
  physics: Physics,
  host: Physics | null,
  layers: Layer[],
  now: Surface,
  steady: boolean,
  cover: Cover,
  told?: Shedding,
): Tidal | null {
  const laid = physics.laid ?? physics.stretch;
  const kept = physics.pulls === undefined && physics.laid !== undefined ? physics.stretch : 0;
  const pulls =
    physics.pulls ??
    (host === null ? [] : [{ since: 0, orbit: physics.orbit, around: host.mass, heat: 0 }]);
  const forcing = pulls.some(({ heat, rounding = 0 }) => heat > 0 || rounding > 0);
  if (host === null || physics.lock === undefined || !(laid > 0 || kept > 0 || forcing)) {
    return null;
  }
  const pullAt = pullingOf(pulls);
  const mouldAt = mouldsOf(physics, layers, now, steady);
  const radiant = radiantOf(physics);
  const prior = new Float64Array([Real.pow(laid, 2), Number.NaN]);
  let kneadedMass = physics.mass;
  const rounding = pulls[0]?.rounding === undefined ? null : roundingBy(pulls);
  let state: Kneaded = { ...UNKNEADED, stretch: rounding === null ? laid : 0 };
  const ovalAt = (time: number) =>
    rounding === null || time >= physics.age ? physics.stretch : (pullAt(time) ?? pulls[0]).stretch;
  let oval = ovalAt(0);
  const aboveAt = (time: number, surface: Surface, rising: number): Above => {
    const then = pullAt(time) ?? pulls.at(0);
    if (!steady || time >= physics.age || surface.air > 0 || then?.airless === undefined) {
      return { ground: surface.heat, lit: null };
    }
    const lit = warmedBy(bareGround(then.airless, then.night, rising), -rising);
    return { ground: lit, lit };
  };
  return {
    mark: () => {
      const kept = { squared: [...prior], kneadedMass, state, oval };
      return () => {
        prior.set(kept.squared);
        ({ kneadedMass, state, oval } = kept);
      };
    },
    now: () => (rounding === null || oval === undefined ? state : { ...state, stretch: oval }),
    within: (time, span, surface, most) =>
      rounding === null ? span : rounding.within(time, span, most / mouldAt(surface).mass),
    over: (time, span) => {
      if (rounding !== null) {
        state = sharedOut(state, kneadedMass * rounding.over(time, span));
        oval = ovalAt(time + span);
      }
      return state.rock;
    },
    step: (time, flow, surface, ahead) => {
      const paid = rounding?.over(time, ahead) ?? null;
      oval = ovalAt(time);
      const then = pullAt(time) ?? (paid === null || paid === 0 ? null : pulls[0]);
      const mould = mouldAt(surface);
      const { mass, cold, reach, face, column, loose, locked } = mould;
      const rising = flow / face;
      if (then === null) {
        cooledTo(cover, time, column, rising, aboveAt(time, surface, rising));
        return 0;
      }
      const given = paid === null ? null : paid * mass;
      kneadedMass = mass;
      const span = Math.max(0, time - (Number.isNaN(prior[1]) ? pulls[0].since : prior[1]));
      cooledTo(cover, time - span, column, rising, aboveAt(time - span, surface, rising));
      const above = aboveAt(time, surface, rising);
      const shell = cover.at(time, column, above.ground);
      prior[1] = time;
      const turn = Math.sqrt((GRAVITY * (then.around + mass)) / Real.pow(then.orbit, 3));
      const work = workOn(mould, then.orbit, then.around);
      const carried = Math.max(radiant * decayOf(time, physics.thorium, physics.potassium), reach);
      const core = loose * Real.pow(turn, 5);
      const inertia = mass * Real.pow(turn, 2) * Real.pow(then.orbit, 2);
      const room =
        given === null ? Real.pow(Math.min(then.most ?? 1, 1), 2) : Number.POSITIVE_INFINITY;
      const sole = cold * work;
      const least = Real.pow(kept, 2);
      const relaxed = (own: number, tick: number) => {
        if (given !== null) {
          return { end: given / own, mean: given / own };
        }
        const damping = own + (then.heat > 0 ? (then.rest ?? 0) : 0);
        if (!(damping > 0)) {
          const gained = (2 * then.heat * tick) / inertia;
          return { end: prior[0] + gained, mean: prior[0] + gained / 2 };
        }
        const settled = then.heat / damping;
        const faded = (2 * damping * tick) / inertia;
        const left = Real.exp(-faded);
        const mean = faded > 0 ? -Real.expm1(-faded) / faded : 1;
        return {
          end: settled + (prior[0] - settled) * left,
          mean: settled + (prior[0] - settled) * mean,
        };
      };
      const rigid = column === null ? 1 : (ROCK_STIFF * locked().core) / locked().whole;
      const icy = (1 - rigid) * sole;
      const balance = (kneading: number, tick: number) => {
        const warmed = rigid * sole * Math.max(relaxed(sole + kneading, tick).end, least);
        const rocky = rigid * work * softenedOf(cold, warmed, carried);
        const { end, mean } = relaxed(rocky + icy + kneading, tick);
        return {
          rocky,
          stretch: Math.sqrt(Math.max(Math.min(end, room), least)),
          mean: Math.max(Math.min(mean, room), least),
        };
      };
      const kneading = () => kneadingOf(mould, shell, { core, work, turn, sole }, above);
      let kneads = kneading();
      let found = balance(kneads.damping, shell === null ? span : 0);
      if (shell !== null) {
        walkedThrough(shell, span, (left) => {
          const given = kneads;
          const heating = (tick: number) => {
            found = balance(given.damping, tick);
            const [bed, ice] =
              paid === null
                ? [found.mean, found.mean]
                : [state.core / (given.core || 1), state.shell / (given.shell || 1)];
            const foot = given.core * bed + (given.shell - given.spread) * ice;
            return { below: rising + foot / face, within: given.spread > 0 ? ice / face : 0 };
          };
          const tick = advanced(shell, heating, given.sources, above, left);
          prior[0] = Real.pow(found.stretch, 2);
          kneads = kneading();
          return tick;
        });
      }
      const { rocky, stretch } = found;
      const giving = kneads === UNMOVED ? icy : kneads.core + kneads.shell;
      told?.(time, (rocky + giving) / work);
      const squared = Real.pow(stretch, 2);
      prior[0] = squared;
      const kneaded = {
        rock: (rocky + (kneads === UNMOVED ? icy : 0)) * squared,
        core: kneads.core * squared,
        shell: kneads.shell * squared,
        stretch,
      };
      state = given === null ? kneaded : sharedOut(kneaded, given);
      return state.rock;
    },
  };
}

interface Kneading {
  core: number;
  shell: number;
  spread: number;
  damping: number;
  sources: ArrayLike<number>;
}

const UNMOVED: Kneading = { core: 0, shell: 0, spread: 0, damping: 0, sources: NO_SOURCES };

function kneadingOf(
  { locked, afloat }: Mould,
  shell: Shell | null,
  tide: { core: number; work: number; turn: number; sole: number },
  above: Above,
): Kneading {
  if (shell === null || shell.roof === 0) {
    return UNMOVED;
  }
  const { core, work, turn, sole } = tide;
  const { roof, wet, rising } = shell;
  const top = above.lit === null ? above.ground : warmedBy(above.lit, rising);
  const { layers, deep, whole } = locked();
  const share = (sole * ICE_STIFF) / whole;
  const yielding = yieldingIn(shell, turn, top);
  const { losses: sources } = yielding;
  const strained = wet ? afloat(roof) : locked();
  const flexed = work * easedIn(strained, yielding);
  let spread = 0;
  let cold = share * deep;
  for (let at = 0; at < layers.length; at++) {
    const still = share * layers[at];
    sources[at] = sources[at] * flexed * strained.layers[at] + still;
    spread += sources[at];
    cold += still;
  }
  const bed = wet ? core : 0;
  const kneaded = spread + share * deep;
  return {
    core: bed,
    shell: kneaded,
    spread,
    damping: bed + kneaded - cold,
    sources,
  };
}

function cooledTo(
  cover: Cover,
  time: number,
  column: Column | null,
  rising: number,
  above: Above,
): void {
  const span = time - cover.since();
  const shell = cover.at(time, column, above.ground);
  const heating = () => ({ below: rising, within: 0 });
  if (shell !== null) {
    walkedThrough(shell, span, (left) => advanced(shell, heating, NO_SOURCES, above, left));
  }
}

function workOn({ mass, radius }: Pick<Physics, "mass" | "radius">, orbit: number, host: number) {
  const turn = Math.sqrt((GRAVITY * (host + mass)) / Real.pow(orbit, 3));
  return (TIDE * GRAVITY * Real.pow(host, 2) * Real.pow(radius, 5) * turn) / Real.pow(orbit, 6);
}

interface Strode {
  span: number;
  cooled: number;
}

function strideOf(most: number, warming: number, gained: number, last: Strode | null): number {
  const stirred = most / Math.abs(warming || 1e-30);
  if (last === null || warming >= 0) {
    return stirred;
  }
  const lidded = most / Math.max(1e-30, Math.abs(gained - last.cooled));
  return Math.max(stirred, Math.min(lidded, STRIDE_GROWN * last.span));
}

const settledOf = ({ parting, heats, ...physics }: Physics): Physics => physics;

export function walkedDamping(physics: Physics, pulls: Pull[]): Damping | null {
  const last = pulls.at(-1);
  if (last === undefined) {
    return null;
  }
  const { vent, bands, detail, ...rest } = physics;
  const walked = {
    ...rest,
    age: last.since,
    pulls,
    laid: physics.laid ?? physics.stretch,
    lock: physics.lock ?? 1,
  };
  const rows: { time: number; share: number }[] = [];
  const told = (time: number, share: number) => {
    while (rows.length > 0 && rows[rows.length - 1].time >= time) {
      rows.pop();
    }
    rows.push({ time, share });
  };
  warmthOf(walked, physics, undefined, undefined, undefined, told);
  if (rows.length === 0) {
    return null;
  }
  let at = 0;
  return (orbit, host, _, time) => {
    while (at > 0 && rows[at].time > time) {
      at -= 1;
    }
    while (at + 1 < rows.length && rows[at + 1].time <= time) {
      at += 1;
    }
    const here = rows[at];
    const next = rows[at + 1];
    const along =
      next === undefined || time <= here.time
        ? 0
        : ((time - here.time) / (next.time - here.time)) * (next.share - here.share);
    return workOn(physics, orbit, host) * (here.share + along);
  };
}

export function dampingOf(physics: Physics, ground?: (time: number) => number): Damping {
  if (physics.parting !== undefined) {
    return dampingOf(settledOf(physics), ground);
  }
  const cold = yieldOf({ ...physics, tide: null });
  const radiant = radiantOf(physics);
  const reach = 8 * Math.PI * MELT_CARRIED * physics.radius;
  const face = 4 * Math.PI * Real.pow(physics.radius, 2);
  const inside = starborn(physics) || wrapped(physics) ? null : interiorOf(physics);
  const layers = inside?.layers ?? [];
  const at = layers.findIndex(({ matter }) => matter === "ice");
  const under = at > 0 ? layers[at - 1].radius : 0;
  const column = columnIn(layers, physics.mass, physics.radius);
  const stone = layers
    .filter(({ matter }) => matter === "iron" || matter === "rock")
    .reduce((sum, layer) => sum + layer.mass, 0);
  const knead = at > 0 ? coreOf(stone, under) : 0;
  const seaUnder = (flow: number, surface: number) =>
    column !== null &&
    flow > 0 &&
    surface < THAW[0][1] &&
    roofAtRest(column, surface, flow) < column.lid;
  return (orbit, host, heat, time) => {
    const turn = Math.sqrt((GRAVITY * (host + physics.mass)) / Real.pow(orbit, 3));
    const work = workOn(physics, orbit, host);
    const decay = radiant * decayOf(time, physics.thorium, physics.potassium);
    const rising = (decay + heat) / face;
    const loose = ground === undefined || seaUnder(rising, warmedBy(ground(time), rising));
    const core = loose ? knead * Real.pow(turn, 5) : 0;
    const carried = Math.max(decay, reach);
    const warmed = heat > 0 ? (cold * work * heat) / (cold * work + core) : 0;
    return work * softenedOf(cold, warmed, carried) + core;
  };
}

function coreOf(stone: number, under: number): number {
  if (!(stone > 0 && stone < POROUS_UNDER && under > 0)) {
    return 0;
  }
  const wide = under / Real.cbrt(1 - PORES);
  const bulk = (4 / 3) * Math.PI * Real.pow(wide, 3);
  const mass = stone + PORES * WATER_DENSE * bulk;
  const ratio = (19 * CORE_STIFF * wide) / (2 * (mass / bulk) * GRAVITY * mass);
  const real = ratio * Math.sqrt(1 - Real.pow(CORE_LOSS, 2));
  const lost = ratio * CORE_LOSS;
  const love = (1.5 * lost) / (Real.pow(1 + real, 2) + Real.pow(lost, 2));
  return (CORE_FIT * TIDE * love * Real.pow(wide, 5)) / GRAVITY;
}

function seaOf(shell: Shell | null, under: number, kneaded: Kneaded | null): Sea | null {
  if (shell === null || !shell.wet || !(shell.roof > 0 && shell.roof < shell.column.lid)) {
    return null;
  }
  const { roof, foot: heat, column } = shell;
  const { thick } = column;
  const heavier = SEA_DENSE / ICE_DENSE;
  const press = pressedUnder(column, roof);
  const most = press + heavier * (pressedUnder(column, thick) - press);
  let floor = THAW[1][0];
  while (floor < most && thawAt(floor, 1) < heat) {
    floor *= 1.02;
  }
  const depth =
    floor < most ? depthUnder(column, press + (floor - press) / heavier) - roof : thick - roof;
  const touching = under > 0 && depth >= (1 - ROUNDED) * (thick - roof);
  return {
    roof,
    depth,
    heat,
    hydrogen: touching ? SEAFLOOR_HYDROGEN * 4 * Math.PI * Real.pow(under, 2) : 0,
    core: kneaded?.core ?? 0,
    shell: kneaded?.shell ?? 0,
  };
}

function onsetOf(rock: number): number {
  return Math.max(0, rock - DRY_SOLIDUS[0]) / DRY_SOLIDUS[1];
}

function meltShareOf(rock: number, from: number): number {
  return Math.min(1, 0.5 * MELTED_RISING * Math.max(0, onsetOf(rock) - from));
}

interface Stone {
  mass: number;
  radius: number;
  mantle: number;
  core: number;
  heart: number;
  load: number;
  joint: number;
  centre: number;
  alloy: Alloy;
  decay: number;
  thorium: number;
  potassium: number;
  column: Column | null;
  ground: number;
}

interface Cooked {
  inner: Inner;
  kneaded: number;
  flows: Flows;
  sweeping: number;
  metamorphosing: number;
  serpentinizing: number;
  degassed: number;
  rate: number;
  magma: number;
  plates: boolean;
  turned: number | null;
  past: Omit<Era, "given">[];
  mantle: number;
  held: number;
  venting: number;
  lid: number;
  lost: number;
  melt: number;
  piped: number;
  crust: number;
  enriched: number;
  core: Core | null;
  beneath: Beneath;
}

function beneathOf(
  { rock, under }: Pick<Beneath, "rock" | "under">,
  deep: number,
  stir: number,
  own: number,
): Beneath {
  return {
    rock,
    ...(under === undefined ? {} : { under }),
    own,
    still: ROCK_CONDUCT / deep,
    stir: (ROCK_CONDUCT * stir) / Real.pow(ROCK_CRIT, 1 / 3),
    lid: LID * ROCK_CONDUCT * stir * Real.pow((GAS_CONSTANT * rock * rock) / ROCK_BARRIER, 4 / 3),
  };
}

function brinkAt(heat: number): number {
  return heat - (STILL_RHEOLOGY * GAS_CONSTANT * heat * heat) / ROCK_BARRIER;
}

function brinkLeanAt(heat: number): number {
  return 1 - (2 * STILL_RHEOLOGY * GAS_CONSTANT * heat) / ROCK_BARRIER;
}

interface Plate {
  shell: number;
  young: boolean;
  cold: number;
  lean: number;
}

function plateAfter(
  shell: number,
  steady: { shell: number; lean: number },
  drop: number,
  cold: number,
  span: number,
): Plate {
  if (cold <= 0) {
    return { shell, young: false, cold: 0, lean: 0 };
  }
  const grown = Math.sqrt(shell * shell + (2 * ROCK_CONDUCT * drop * span) / cold);
  return grown < steady.shell
    ? { shell: grown, young: true, cold, lean: 0 }
    : { ...steady, young: false, cold };
}

function grewAt(grew: Grew[], time: number): Grew | null {
  const next = grew.findIndex((each) => each.time >= time);
  if (next <= 0) {
    return grew.at(next) ?? null;
  }
  const [from, to] = [grew[next - 1], grew[next]];
  const part = (time - from.time) / (to.time - from.time);
  const between = (one: number, other: number) => one + (other - one) * part;
  return {
    time,
    open: to.open,
    rock: between(from.rock, to.rock),
    iron: between(from.iron, to.iron),
    loose: between(from.loose, to.loose),
    flow: between(from.flow, to.flow),
  };
}

function thickAt(heat: number, viscous: number): number {
  return viscous * Real.exp(ROCK_BARRIER / (GAS_CONSTANT * heat));
}

function stillSpeedOf(rock: number, viscous: number, pull: number, tall: number): number {
  const vigor = (ROCK_SWELL * pull * Real.pow(tall, 3)) / (ROCK_SPREAD * thickAt(rock, viscous));
  const share = (vigor * GAS_CONSTANT * rock * rock) / ROCK_BARRIER;
  return ((STILL_SPEED * ROCK_SPREAD) / tall) * Math.sqrt(share);
}

function sparedIn(
  layers: Layer[],
  stone: Stone | null,
  warmed: Warmed | undefined,
): (ground: number) => number {
  const iced = layers.filter(({ matter }) => matter === "ice");
  const ice = iced.reduce((sum, { mass }) => sum + mass, 0);
  if (!(ice > 0)) {
    return () => 0;
  }
  if (warmed !== undefined) {
    return (ground) => Math.max(0, warmed.ice - storedAt(ground));
  }
  const width = Math.max(...iced.map(({ radius }) => radius));
  const whole = (stone?.mass ?? 0) + ice;
  const kept = (IMPACT_KEPT * 0.6 * GRAVITY * whole * whole) / width;
  if (stone === null) {
    return () => kept / ice;
  }
  const { held, lift } = castOf(stone);
  const taken = (ground: number) =>
    stone.mantle * ROCK_HEAT * 0.5 * (1 + lift) * Math.max(0, ROCK_START - ground) +
    stone.core * held * Math.max(0, ROCK_START * lift - ground);
  return (ground) => Math.max(0, kept - taken(ground)) / ice;
}

function lyingOn(stone: Stone, { air, gases = [], water }: Surface): number {
  const mass = stone.mass + water;
  const aloft = mass * aloftOf({ mass, radius: stone.radius, ice: water / mass, air, gases });
  return weightOf(water - aloft, stone.mass, stone.core / stone.mass);
}

const SINKING = 12;

function sinkingOf({ radius, heart, core, mantle }: Stone): number {
  const [wide, inner] = [Real.pow(radius, 3), Real.pow(heart, 3)];
  const dense = mantle / (wide - inner);
  const lying =
    ((core - dense * inner) * (radius * radius - heart * heart)) / 2 +
    (dense * (wide * radius * radius - inner * heart * heart)) / 5;
  const parted = (0.6 * core * core) / heart + 3 * dense * lying;
  return GRAVITY * (parted - (0.6 * Real.pow(core + mantle, 2)) / radius);
}

function castOf(stone: Stone) {
  const { radius, heart, core, load, joint, centre, alloy } = stone;
  const cored = heart > 0;
  const deep = radius - heart;
  const pull = (GRAVITY * stone.mass) / Real.pow(radius, 2);
  const sunk = cored ? (GRAVITY * core) / Real.pow(heart, 2) : 0;
  const face = 4 * Math.PI * Real.pow(radius, 2);
  const seam = 4 * Math.PI * Real.pow(heart, 2);
  const lift = rockHeatAt(1, joint);
  const eased = rockHeatAt(1, load);
  const inside: Inside = {
    heart,
    deeper: 0.5 * (eased + lift),
    warming: warmingOf(radius, heart, {
      top: eased,
      foot: lift,
      rising: ((rockHeatAt(1, WARMED_BY) - 1) / WARMED_BY) * denseAt("rock", 0) * pull,
    }),
  };
  const deepened = smooth(0, 1, joint / ROCK_DEEP_FROM - 1);
  const dense = cored ? denseAt("iron", joint) : 1;
  const shells = Array.from({ length: SHELLS + 1 }, (_, index) => {
    const share = index / SHELLS;
    const pressure = centre - (centre - joint) * share * share;
    const rise = Real.pow(denseAt("iron", pressure) / dense, IRON_GRIP);
    return {
      share,
      rise,
      thaw: thawOf(alloy, pressure, joint, share * share * share) / rise,
    };
  });
  const snowed = shells.map(
    ({ share, thaw }) => thawOf(alloy, joint, joint, share * share * share) - thaw,
  );
  const first = snowed.findIndex((over) => over > 0);
  const back = first > 0 ? snowed[first] / (snowed[first] - snowed[first - 1]) : 0;
  const snowsFrom = first < 0 ? Number.POSITIVE_INFINITY : (first - back) / SHELLS;
  for (let index = SHELLS - 1; index >= 0; index--) {
    shells[index].thaw = Math.max(shells[index].thaw, shells[index + 1].thaw);
  }
  const held =
    IRON_HEAT *
    (shells.reduce((sum, { share, rise }) => sum + share * share * rise, 0) /
      shells.reduce((sum, { share }) => sum + share * share, 0));
  const storedAt = (index: number) =>
    held * shells[index].thaw - IRON_FREEZING * Real.pow(shells[index].share, 3);
  const coreAt = (stored: number) => {
    if (stored >= storedAt(0)) {
      return { top: stored / held, frozen: 0, growing: 0 };
    }
    if (stored <= storedAt(SHELLS)) {
      return { top: (stored + IRON_FREEZING) / held, frozen: 1, growing: 0 };
    }
    let outer = 0;
    while (outer < shells.length && !(storedAt(outer) <= stored)) {
      outer += 1;
    }
    const inner = shells[outer - 1];
    const wide = shells[outer].share - shells[outer - 1].share;
    const cooled = shells[outer].thaw - inner.thaw;
    const spare = (part: number) =>
      held * (inner.thaw + cooled * part) -
      IRON_FREEZING * Real.pow(inner.share + wide * part, 3) -
      stored;
    let low = 0;
    let high = 1;
    for (let halving = 0; halving < 30; halving++) {
      const middle = (low + high) / 2;
      if (spare(middle) > 0) {
        low = middle;
      } else {
        high = middle;
      }
    }
    const part = (low + high) / 2;
    const frozen = inner.share + wide * part;
    return {
      top: inner.thaw + cooled * part,
      frozen,
      growing: wide / (3 * IRON_FREEZING * frozen * frozen * wide - held * cooled),
    };
  };
  const [wide, inner] = [Real.pow(radius, 3), Real.pow(heart, 3)];
  const beds = Array.from({ length: SINKING }, (_, index) => {
    const middle = Real.cbrt(inner + ((index + 0.5) / SINKING) * (wide - inner));
    const pressure =
      (joint * (radius * radius - middle * middle)) / (radius * radius - heart * heart);
    return {
      softens: solidusIn(pressure),
      drains: thawOf(alloy, pressure, joint, 1 - DRAINED_FROM) / rockHeatAt(1, pressure),
    };
  });
  const sunkAt = (rock: number, under: number) =>
    beds.reduce((sum, { softens, drains }, index) => {
      const melted = Math.max(0, Math.min(1, (rock - softens) / (RUNNY * MELT_SPAN)));
      const sinking = rock < drains ? melted : 1;
      return sum + sinking * Math.max(0, Math.min(1, under * SINKING - index));
    }, 0) / SINKING;
  const freed = cored ? Math.max(0, sinkingOf(stone)) / stone.mass : 0;
  const storedBy = (top: number) => {
    let [low, high] = [held * top - IRON_FREEZING, held * top];
    for (let halving = 0; halving < 50; halving++) {
      const middle = (low + high) / 2;
      [low, high] = coreAt(middle).top < top ? [middle, high] : [low, middle];
    }
    return high;
  };
  const steepness = cored ? (IRON_GRIP * sunk * dense) / stiffAt(joint) : 0;
  const silicate = (4 / 3) * Math.PI * (Real.pow(radius, 3) - Real.pow(heart, 3));
  const shellOf = (depth: number) => {
    const layer = Math.min(depth, radius);
    return (
      CRUST_DENSE * (4 / 3) * Math.PI * layer * (3 * radius * (radius - layer) + layer * layer)
    );
  };
  const depthOf = (mass: number) => {
    const volume = (3 * mass) / (4 * Math.PI * CRUST_DENSE);
    const inner = Real.cbrt(Real.pow(radius, 3) - volume);
    return volume / (radius * radius + radius * inner + inner * inner);
  };
  const sinks = Math.min(
    CRUST_THICKEST / (CRUST_DENSE * pull),
    depthOf(CRUST_DENSE * DEPLETING * silicate),
  );
  const stirAt = (heat: number, viscous: number) =>
    Real.pow((ROCK_SWELL * pull) / (ROCK_SPREAD * thickAt(heat, viscous)), 1 / 3);
  return {
    stone,
    deep,
    pull,
    sunk,
    face,
    seam,
    lift,
    inside,
    deepened,
    dense,
    warmest: shells[0].thaw,
    snowsFrom,
    held,
    coreAt,
    storedBy,
    sunkAt,
    freed,
    steepness,
    silicate,
    shellOf,
    depthOf,
    sinks,
    stirAt,
  };
}

function heatIn(
  { mantle, core }: Stone,
  { inside, silicate }: ReturnType<typeof castOf>,
  hull: Lid | null,
  { rock, stored, loose }: { rock: number; stored: number; loose: number },
): number {
  const store = ROCK_HEAT + (loose * core * IRON_HEAT) / mantle;
  const within =
    hull === null
      ? mantle * store * inside.deeper * rock
      : heatOf({ ...hull, rock }, { dense: mantle / silicate, store, ...inside });
  return within + core * ((1 - loose) * stored - loose * IRON_FREEZING);
}

function cooked(
  stone: Stone,
  stoneAt: (then: Surface) => Stone,
  age: number,
  tide: Tidal | null,
  cover: Cover,
  reckon: Reckoning,
  stops: (time: number) => number,
  walking: boolean,
  { from: struck, to: froze, share: melted = 1, left, warmed, grew = [], fresh }: Molten,
  detail: number,
  cutAt: () => number | null,
  farthest: () => number | null,
  outset: number,
): Cooked {
  const { mantle, core, alloy } = stone;
  const { sulfur } = alloy;
  const cored = stone.heart > 0;
  let cast = castOf(stone);
  const step = Math.max(
    CORE_STEP_LEAST,
    CORE_STEP * Real.pow(Math.min(1, stone.mass / EARTH_MASS), CORE_STEP_GROWTH),
  );
  const heldBy = (
    { lift, storedBy }: typeof cast,
    { rock, iron, loose }: Omit<Warmed, "ice">,
  ): Inner => ({ rock, iron: storedBy(iron * lift), dried: 0, loose: cored ? loose : 0 });
  const begunBy = (made: typeof cast): Inner => {
    if (warmed !== undefined) {
      return heldBy(made, warmed);
    }
    const { held, lift, warmest } = made;
    const hot = held * Math.max(ROCK_START * lift + step, warmest);
    const mixed = (molten: number, solid: number) => melted * molten + (1 - melted) * solid;
    return left === undefined
      ? { rock: ROCK_START, iron: hot, dried: 0 }
      : {
          rock: mixed(ROCK_START, left.rock),
          iron: mixed(hot, left.iron),
          dried: mixed(0, left.dried),
          loose: mixed(0, left.loose ?? 0),
        };
  };
  let { rock, iron: stored, dried, loose = 0 } = begunBy(cast);
  let state = cast.coreAt(stored);
  let time = grew[0]?.time ?? outset;
  let lost =
    passedAt(beneathOf({ rock }, cast.deep, cast.stirAt(rock, LID_VISCOUS), 0), rock, 0) *
    cast.face;
  let shed = 0;
  let melt = 0;
  let raised = 0;
  let crust = 0;
  let enriched = 0;
  let kindled = 0;
  let surfaced = 0;
  let made = 0;
  let passed = 0;
  let drop = 0;
  let processed = 0;
  let rate = 0;
  let magma = 0;
  let moving = false;
  let turned: number | null = null;
  let air = 0;
  let damp = 0;
  let venting = 0;
  let kneaded = 0;
  let stirred = true;
  let climbed = 0;
  let bound = 0;
  let since = Number.NaN;
  let bearing: Surface | null = null;
  let lying = 0;
  let dampThen = 0;
  let waterThen = 0;
  let sweeping = 0;
  let metamorphosing = 0;
  let serpentinizing = 0;
  let shell = Math.min(cast.deep, LID_THINNEST);
  let hull: Lid | null = null;
  let owned: number | null = null;
  let sealed = false;
  let ocean = false;
  let clocked = froze === 0;
  let shown = lost;
  const flows: Flows = {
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
  const room = ROCK_WATER_MOST * mantle;
  const top = denseAt("rock", 0);
  const nodes = nodesTo(age, detail);
  const after = nodeAfter(age, detail);
  let end = 0;
  const past: Omit<Era, "given">[] = [];
  const spanShare = SPAN_SHARE / detail;
  const pace = PACE / detail;
  const stepsMost = STEPS_MOST * detail;
  const longest = age / (STEPS * detail);
  let strode: Strode | null = null;
  const marked = () => {
    const kept = {
      cast,
      owned,
      sealed,
      stirred,
      rock,
      stored,
      state,
      time,
      lost,
      shed,
      melt,
      raised,
      crust,
      enriched,
      kindled,
      surfaced,
      made,
      passed,
      processed,
      rate,
      magma,
      moving,
      turned,
      air,
      damp,
      venting,
      kneaded,
      bound,
      since,
      bearing,
      lying,
      dampThen,
      waterThen,
      shell,
      shown,
      dried,
      loose,
      ocean,
      clocked,
      hull: hull === null ? null : copiedLid(hull),
      end,
      strode,
    };
    const [ran, lived, kneadedBack] = [{ ...flows }, past.length, tide?.mark()];
    const coverBack = cover.mark();
    const back = () => {
      ({ cast, rock, stored, state, time, lost, melt, raised, crust, enriched, kindled, passed } =
        kept);
      ({ processed, rate, magma, moving, turned, air, damp, venting, kneaded, bound } = kept);
      ({ since, bearing, lying, dampThen, waterThen, shell, end, shed, shown, dried } = kept);
      ({ surfaced, made, ocean, clocked, loose } = kept);
      ({ strode, owned, sealed, stirred } = kept);
      hull = kept.hull === null ? null : copiedLid(kept.hull);
      Object.assign(flows, ran);
      past.length = lived;
      kneadedBack?.();
      coverBack();
    };
    return { time, back };
  };
  const viscousNow = () =>
    moving ? ROCK_VISCOUS : LID_VISCOUS * Real.pow(LID_DRIED, -Real.expm1(-dried));
  const footNow = (thick: number) => {
    const { inside, stone: solid } = cast;
    return rock * warmedTo(inside.warming, solid.radius, solid.radius - thick);
  };
  const storeNow = () => ROCK_HEAT + (loose * core * IRON_HEAT) / mantle;
  const meltsNow = ({ thick }: Lid) => ({
    dense: mantle / cast.silicate,
    store: storeNow(),
    latent: MELT_LATENT,
    foot: brinkAt(footNow(thick)),
  });
  const beneathNow = (ahead = 0): Beneath => {
    const { deep, face, stirAt, silicate } = cast;
    const foot = moving ? footNow(shell) : hull === null ? undefined : footNow(hull.thick);
    const own = (melt + surfaced + kneadedOf(tide)) / face;
    const then = rock + ahead;
    const under = foot === undefined ? {} : { under: foot + ahead };
    const plain = beneathOf({ rock: then, ...under }, deep, stirAt(then, viscousNow()), own);
    if (hull === null) {
      return plain;
    }
    const bed = {
      dense: mantle / silicate,
      conduct: ROCK_CONDUCT,
      store: ROCK_HEAT,
      foot: brinkAt(footNow(hull.thick)),
      made: made / mantle,
      baked: kindled,
    };
    const crown = crownOf(hull, bed, time - since);
    const melts = meltsNow(hull);
    if (!(time > since && crustGives(hull, melts, 0) > 0)) {
      return { ...plain, crown };
    }
    const lid = copiedLid(hull);
    const spread = face * (time - since);
    const gives = (ground: number) => crustGives(lid, melts, ground) / spread;
    return { ...plain, crown, crust: { gives } };
  };
  let marks: ReturnType<typeof marked>[] = [];
  let walked = 0;
  let stood = shell;
  const growing = () => (time <= struck ? grewAt(grew, time) : null);
  const givenNow = () => {
    const grown = growing();
    return grown === null ? shown + melt + surfaced : grown.flow * stone.ground;
  };
  for (; walked < stepsMost && (walking || time < age); walked++) {
    const grown = growing();
    if (grown !== null) {
      ({ rock, iron: stored, loose = 0 } = heldBy(cast, grown));
      state = cast.coreAt(stored);
      shed = givenNow();
    }
    const power = givenNow() + (grown === null ? kneadedOf(tide) : 0);
    const surface = reckon(
      time,
      1 - Real.exp(-processed / mantle),
      damp,
      { ...flows, crust },
      riseOf(rock, moving),
      power,
      grown === null
        ? beneathNow(walking ? 0 : climbed / 2)
        : beneathGiving(grown.flow, grown.rock),
      { plates: moving, piped: power > 0 ? Math.min(1, Math.max(0, melt - raised) / power) : 0 },
    );
    const cut = cutAt();
    const before = cut === null ? undefined : marks.findLast((mark) => mark.time <= cut);
    if (before !== undefined) {
      before.back();
      marks = marks.slice(0, marks.indexOf(before));
      continue;
    }
    if (time >= (farthest() ?? age)) {
      break;
    }
    if (walking) {
      marks = surface === bearing ? marks : [];
      marks.push(marked());
    }
    const under = stoneAt(surface);
    let pressed = 0;
    if (time === outset) {
      owned = null;
    }
    if (under !== cast.stone) {
      const before = heatIn(stone, cast, hull, { rock, stored, loose });
      const was = cast;
      cast = castOf(under);
      stored =
        time === outset
          ? begunBy(cast).iron
          : cast.held * ironHeatAt(state.top, was.stone.joint, under.joint) -
            IRON_FREEZING * Real.pow(state.frozen, 3);
      state = cast.coreAt(stored);
      if (hull !== null) {
        pressLid(hull, under.radius, was.inside, cast.inside);
      }
      pressed = heatIn(stone, cast, hull, { rock, stored, loose }) - before;
    }
    const {
      deep,
      pull,
      sunk,
      face,
      seam,
      lift,
      inside,
      deepened,
      held,
      coreAt,
      storedBy,
      sunkAt,
      freed,
      silicate,
      shellOf,
      depthOf,
      sinks,
      stirAt,
    } = cast;
    if (!walking || surface.since !== since) {
      since = surface.since;
      damp = walking && trim(damp) === surface.held ? damp : surface.held;
      dampThen = damp;
      waterThen = surface.water;
    }
    const rode = moving;
    if (walked === 0 || surface.since < age) {
      const plated = platesOf(surface);
      turned = walked > 0 && plated !== moving ? surface.since : turned;
      bound = plated ? 0 : bound;
      moving = plated;
      air = surface.air;
    }
    if (surface !== bearing) {
      bearing = surface;
      lying = lyingOn(cast.stone, surface);
    }
    const floor = surface.flooded > 0 ? lying / surface.flooded : lying;
    const borne = surface.air + (moving ? floor : lying);
    const ground = Math.max(surface.heat, surface.water > 0 ? UNDER_ICE : 0);
    if (hull !== null) {
      const given = crustGiven(hull, meltsNow(hull), ground);
      owned = owned === null ? null : owned - given;
    }
    while (end + 1 < nodes.length && nodes[end] <= time) {
      end += 1;
    }
    const horizon = farthest();
    const node = nodes[end] ?? age;
    const regular = node === age && after > time ? after : Number.POSITIVE_INFINITY;
    const molten = time >= struck && time < froze;
    const freezing = !clocked && time >= froze;
    const early = time < struck ? grown : null;
    if (early !== null || molten || freezing) {
      const hanging = early === null && time > struck ? loose : Number.POSITIVE_INFINITY;
      ({
        rock,
        iron: stored,
        dried,
        loose = 0,
      } = early === null ? begunBy(cast) : heldBy(cast, early));
      loose = Math.min(loose, hanging);
      state = coreAt(stored);
      owned = null;
      hull = null;
      shell = Math.min(deep, LID_THINNEST);
      const flow = early === null ? (freezing ? (warmed?.flow ?? 0) : 0) : early.flow;
      if (flow > 0) {
        const led = (flow * stone.ground) / face;
        const thickBy = (thick: number) =>
          (ROCK_CONDUCT * Math.max(0, footNow(thick) - ground)) / led;
        const passing = (thick: number) => Math.min(deep, Math.max(LID_THINNEST, thickBy(thick)));
        shell = passing(passing(shell));
      }
      stood = shell;
      [crust, enriched] = [0, 0];
    }
    ocean = molten || early?.open === true;
    if (ocean) {
      rock = Math.min(ROCK_MOLTEN, Math.max(ROCK_START, ground));
    }
    if ((early !== null || freezing) && warmed !== undefined) {
      cover.renew(time);
    }
    clocked ||= freezing;
    const edge = [struck, froze].find((at) => at > time) ?? Number.POSITIVE_INFINITY;
    const until =
      horizon === null
        ? Math.min(node, stops(time), edge, age)
        : Math.min(node === age ? regular : node, stops(time), edge, horizon);
    const { radius, heart } = cast.stone;
    if (hull !== null) {
      hull.radius = radius;
      hull.rock = rock;
    }
    if (moving) {
      for (let turn = 0; hull !== null && turn < LID_FORGOTTEN_TURNS; turn++) {
        const fall = Math.max(footNow(shell) - ground, 1e-3);
        const steady = Real.pow(ROCK_CRIT / fall, 1 / 3) / stirAt(rock, ROCK_VISCOUS);
        shell = Math.min(deep, hull.thick, steady);
        const plate = lidOver(radius, heart, shell, brinkAt(footNow(shell)), ground, ROCK_CONDUCT);
        rock = rockOnceIn(hull, plate, inside);
      }
      hull = null;
    } else if (hull !== null && ground >= brinkAt(footNow(hull.thick)) && meltedAway(hull)) {
      rock = Math.min(Math.max(ROCK_MOLTEN, rock), rockWith(hull, inside));
      hull = null;
    } else if (
      hull === null &&
      !ocean &&
      early === null &&
      brinkAt(footNow(shell)) >= ground + LID_DROP
    ) {
      const hot = footNow(shell);
      const brink = brinkAt(hot);
      const over = (thick: number) => lidOver(radius, heart, thick, brink, ground, ROCK_CONDUCT);
      const plate = over(shell);
      plate.rock = rock;
      hull = over(Math.max(LID_THINNEST, (shell * (brink - ground)) / (hot - ground)));
      rock = rode ? rockOnceIn(plate, hull, inside) : rock;
      hull.rock = rock;
      shell = hull.thick;
    }
    if (hull !== null) {
      hull.iron = state.top;
    }
    const heatHeld = () => heatIn(stone, cast, hull, { rock, stored, loose });
    const begunWith = owned !== null && sealed === (hull !== null) ? owned + pressed : heatHeld();
    const start = { rock, stored, state, shell, crust, enriched, dried };
    let halfway: Lid | null = hull;
    const gone = time - outset;
    const young = time < froze ? gone : Math.min(gone, FROZEN_SPAN * (time - froze));
    const store = storeNow();
    const roomed = holdingUnder(radius, radius - (hull?.thick ?? 0), inside) / silicate;
    const holding = mantle * store * roomed;
    const sunken = core * (1 - loose);
    const seated = seam * Real.pow(1 - loose, 2 / 3);
    const widest = Math.min(
      until - time,
      Math.max(young, SPAN_FROM) * spanShare,
      horizon === null && until === age ? longest : until,
    );
    const cap = Math.max(ROCK_MOLTEN, rock);
    let hold = ocean || moving || stirred ? cap : Number.POSITIVE_INFINITY;
    const ahead =
      tide === null || ocean || hold - rock < pace * rock
        ? widest
        : tide.within(time, widest, surface, pace * rock * holding);
    let span = 0;
    let kneading = 0;
    let left = 0;
    let remelted = 0;
    let sudden = 0;
    let begun: Bed | null = null;
    let chilled = 0;
    for (const midway of [true, false]) {
      const viscous = viscousNow();
      const deepest = halfway?.thick ?? (moving ? shell : null);
      const hot = deepest === null ? rockHeatAt(rock, surface.air) : footNow(deepest);
      const stir = stirAt(rock, viscous);
      drop = Math.max(hot - ground, 1e-3);
      const brink = brinkAt(hot);
      const under = halfway === null ? 1 : shareUnder(halfway, heart);
      const outer = halfway === null ? radius : radius - halfway.thick;
      const rim = halfway === null ? face : 4 * Math.PI * outer * outer;
      const still =
        halfway === null
          ? (ROCK_CONDUCT * drop) / deep
          : ROCK_CONDUCT * restLead(outer, heart) * (hot - brink);
      const coldest = halfway === null ? ground : Math.min(ground, coldestOf(halfway));
      const fall = Math.max(hot - coldest, 1e-3);
      const free = (ROCK_CONDUCT * stir * Real.pow(fall, 4 / 3)) / Real.pow(ROCK_CRIT, 1 / 3);
      const lidded =
        LID * ROCK_CONDUCT * stir * Real.pow((GAS_CONSTANT * rock * rock) / ROCK_BARRIER, 4 / 3);
      const turning = moving ? free : Math.min(free, lidded);
      lost = Math.max(still, turning) * rim;
      const base = rock * lift;
      const gap = state.top - base;
      const cooling =
        stored === start.stored
          ? 1 / held
          : (state.top - start.state.top) / (stored - start.stored);
      const foot =
        Real.pow(thickAt((state.top + base) / 2, viscous), 1 - deepened) *
        Real.pow(ROCK_VISCOUS_DEEP, deepened);
      const led = (ROCK_CONDUCT * gap) / (outer - heart);
      const risen =
        ROCK_CONDUCT_DEEP *
        Math.max(gap, 0) *
        Real.pow((ROCK_SWELL * sunk * Math.max(gap, 0)) / (ROCK_SPREAD * foot * ROCK_CRIT), 1 / 3);
      passed = sunken > 0 && !ocean ? (gap > 0 ? Math.max(led, risen) : led) * seated : 0;
      const decay =
        mantle *
        stone.decay *
        decayOf(midway ? time : time + span / 2, stone.thorium, stone.potassium);
      const alive = fresh === undefined || time < froze ? 0 : aliveAt(time + span / 2);
      kindled = decay * enriched;
      sudden = (mantle * ALUMINIUM.heat * alive) / ALUMINIUM.life;
      made = decay - kindled + sudden;
      surfaced = hull === null ? kindled : 0;
      if (midway && tide === null) {
        const { column, ground } = cast.stone;
        cooledTo(cover, time, column, shed / ground, { ground: surface.heat, lit: null });
      }
      kneading = (midway ? tide?.step(time, shed, surface, ahead) : tide?.over(time, span)) ?? 0;
      hold = kneading + sudden > decay ? cap : hold;
      const gained = made * under + kneading + passed;
      lost = ocean ? gained : lost;
      const balanced = Math.min(deep, (ROCK_CONDUCT * drop * face) / lost);
      const thinning =
        balanced < deep && free > still
          ? ROCK_BARRIER / (3 * GAS_CONSTANT * rock * rock) + 1 / (3 * drop)
          : 0;
      const plate =
        moving && !ocean
          ? plateAfter(
              start.shell,
              { shell: balanced, lean: balanced * thinning },
              drop,
              (mantle / silicate) * ROCK_HEAT * (hot - (brink + ground) / 2),
              midway ? ahead / 2 : span,
            )
          : null;
      const spared = plate === null ? 0 : plate.cold * face;
      lost = plate?.young ? 0 : lost;
      const lid = moving ? balanced : Math.min(deep, shell);
      const renewal = moving ? (UPWELLING * ROCK_SPREAD) / Real.pow(lid, 2) : 0;
      const stiffening = (STILL_RHEOLOGY * GAS_CONSTANT * hot * hot) / ROCK_BARRIER;
      const depleted = Math.min(
        DEPLETED,
        (DEPLETED * crust) / (CRUST_DENSE * DEPLETING * silicate),
      );
      const from = borne + (moving ? 0 : top * pull * lid);
      const share = meltShareOf(rock - depleted, from);
      const tall = outer - heart;
      const speed = stillSpeedOf(rock, viscous, pull, tall);
      const zone = Math.max(0, onsetOf(rock - depleted) - from) / (top * pull);
      const crusted = depthOf(crust);
      const wide = 4 * Math.PI * Real.pow(radius - crusted, 2);
      const upwelling = ocean
        ? 0
        : moving
          ? (UPWELLING * ROCK_SPREAD * face * top) / lid
          : (CRUST_DENSE * 2 * zone * speed * wide) / tall;
      magma = upwelling * share;
      const carried = ROCK_HEAT * (hull === null ? drop : stiffening) + MELT_LATENT;
      const piped = moving ? 0 : magma * carried;
      const eased =
        plate === null || plate.young || thinning === 0
          ? 0
          : ((mantle / silicate) *
              ROCK_HEAT *
              plate.shell *
              face *
              hot *
              (1 - brinkLeanAt(hot) / 2)) /
            rock;
      const asked = rock;
      const thicker =
        plate === null || plate.young
          ? 0
          : plate.shell - start.shell + plate.lean * (asked - start.rock);
      const warming =
        early === null
          ? (gained - lost - piped + (spared * thicker) / (midway ? ahead / 2 : span)) /
            (holding + spared * (plate?.lean ?? 0) - eased)
          : 0;
      span = midway
        ? early !== null
          ? ahead
          : Math.min(
              ahead,
              warming > 0 && hold - rock < pace * rock
                ? age
                : strideOf(pace * rock, warming, gained / holding, hull === null ? null : strode),
              sunken > 0 ? pace * Math.abs((sunken * held * state.top) / (passed || 1e-30)) : age,
            )
        : span;
      const short = until - time - span;
      span = short > NODE_MET * until && short < SWITCHING * (until - outset) ? until - time : span;
      const capping = ((hold - start.rock) / span) * holding;
      const spare = gained - lost - piped - capping;
      const overflow = early === null && !moving && share > 0 && spare > 0 ? spare / carried : 0;
      magma += overflow;
      const melting = upwelling + (overflow > 0 ? overflow / share : 0);
      if (!midway) {
        const rising = ERUPTED * Math.min(melting, magma / DRAINING);
        const flooded = wetsGround(surface) ? surface.flooded : 0;
        const drawn = share > 0 ? share / (WATER_PARTITION + share * (1 - WATER_PARTITION)) : 0;
        const deepest = (onsetOf(rock - depleted) - borne) / (top * pull);
        const column = Math.max(0, deepest - (moving ? 0 : lid));
        const reached = moving ? melting * (column / lid) : melting;
        const vented = moving
          ? Math.min(1, (RIDGE_VENTING * SEAFLOOR) / Math.max(floor, 1))
          : ERUPTED * (1 - keptInMelt(air));
        const draining = (reached * drawn * vented) / mantle;
        const opened = renewal * face;
        const soaking = moving
          ? opened * flooded * HYDRATED * subductedOf(rock) * soakedTo(floor)
          : flooded > 0 && bound < CRUST_SOAKED * face
            ? CRUST_SOAKING * face * flooded
            : 0;
        venting = draining * damp;
        const freed = share > 0 ? share / (CARBON_PARTITION + share * (1 - CARBON_PARTITION)) : 0;
        sweeping = (reached * freed) / mantle;
        const decarbonated =
          moving || crust <= 0 ? Number.POSITIVE_INFINITY : decarbonatedIn(halfway, ground, brink);
        const burying = crusted > decarbonated ? (magma + remelted) / shellOf(decarbonated) : 0;
        const sinking =
          !moving &&
          burying === 0 &&
          crust > 0 &&
          crust >= (1 - ROUNDED) * shellOf(Math.min(lid, sinks))
            ? magma / crust
            : 0;
        ({ rock, stored, state, shell, crust, enriched, dried } = start);
        metamorphosing = moving ? renewal * crust : burying > 0 ? magma : 0;
        serpentinizing = moving ? serpentinizedOf(magma, opened, floor, pull) : 0;
        flows.swept += sweeping * span;
        flows.renewed += renewal * span;
        flows.buried += burying * span;
        flows.sunk += sinking * span;
        flows.melted += magma * span;
        flows.drawn += ((reached * drawn) / mantle) * damp * span;
        flows.vented += draining * damp * span;
        flows.metamorphosed += moving ? 0 : metamorphosing * span;
        flows.serpentinized += serpentinizing * span;
        if (walking && dampThen > 0) {
          const settled = draining > 0 ? soaking / draining : 0;
          const next =
            draining > 0
              ? settled + (damp - settled) * Real.exp(-draining * span)
              : damp + soaking * span;
          const most = Math.min(room, Math.max(damp, dampThen + Math.max(0, waterThen)));
          const gained = Math.min(most, Math.max(0, next)) - damp;
          bound = moving ? 0 : Math.min(CRUST_SOAKED * face, bound + Math.max(0, gained));
          damp += gained;
        }
        rate = (Real.exp(-processed / mantle) * rising) / mantle;
        processed += rising * span;
        kneaded += (kneading + kneadedOf(tide)) * span;
      }
      const length = midway ? span / 2 : span;
      dried = moving ? 0 : dried + (melting * length) / mantle;
      if (magma > 0 || renewal > 0) {
        const taken = magma > 0 ? -Real.expm1(Real.log1p(-share) / PARTITION) / share : 0;
        const ceiling = moving ? Number.POSITIVE_INFINITY : shellOf(Math.min(deep, shell, sinks));
        const grown = crust + magma * length;
        const gaining = (magma * taken) / (mantle - crust);
        const cut = grown > ceiling ? (grown - ceiling) / (length * Math.max(ceiling, 1)) : 0;
        const leaving = cut + renewal;
        const settled = gaining / (gaining + leaving);
        enriched = settled + (enriched - settled) * Real.exp(-(gaining + leaving) * length);
        const kept = moving ? crustHeldOf(crust, magma, renewal, length) : Math.min(ceiling, grown);
        flows.metamorphosed += moving && !midway ? grown - kept : 0;
        crust = kept;
      }
      let warmer = warming;
      let poured = piped;
      raised = 0;
      const filling = ((hold - rock) * holding) / length;
      let spilled = early === null ? Math.max(0, gained - lost - piped - filling) : 0;
      left = lost;
      if (moving) {
        const risen = Math.min(hold, rock + warming * length);
        const grown = plate === null ? balanced : plate.shell - plate.lean * (risen - asked);
        chilled = (spared * (grown - start.shell) + eased * (risen - rock)) / length;
        const paid = plate?.young ? 0 : chilled;
        spilled = risen < hold || early !== null ? 0 : Math.max(0, gained - lost + paid - filling);
        left = lost - paid;
        chilled = plate?.young ? chilled : 0;
        shell = Math.min(deep, grown);
      } else if (hull !== null) {
        halfway = midway ? copiedLid(hull) : hull;
        const bed: Bed = {
          ...inside,
          dense: mantle / silicate,
          conduct: ROCK_CONDUCT,
          store,
          lift,
          made: made / mantle,
          crust: crusted,
          baked: kindled,
          fed: kneading,
          under: hot,
          foot: brink,
          lean: brinkLeanAt(hot),
          turning,
          melt: magma,
          lava: ERUPTED * magma,
          latent: MELT_LATENT,
          ground,
          seam: seated,
          risen: gap > 0 ? risen / gap : 0,
          core: sunken > 0 && cooling > 0 ? sunken / cooling : Number.POSITIVE_INFINITY,
          molten: hold,
        };
        begun ??= bed;
        ({ lost, poured, passed, spilled, left, remelted, raised } = midway
          ? lidAfter(halfway, bed, length)
          : lidThrough(halfway, begun, bedBeyond(begun, bed), length));
        const sinking = (ROCK_HEAT * magma) / rim;
        const ledUp = ledAtFoot(halfway, brink, ROCK_CONDUCT);
        const climbing = (hot - brink) / Math.max(turning, still, ledUp);
        shell =
          halfway.thick +
          ROCK_CONDUCT * (sinking > 0 ? Real.log1p(sinking * climbing) / sinking : climbing);
        warmer = (halfway.rock - rock) / length;
      } else {
        const sensible = top * ROCK_HEAT * stiffening;
        const reach = sensible * shell - (lost / face) * length;
        shell = Math.min(
          deep,
          (reach + Math.sqrt(reach * reach + 4 * sensible * ROCK_CONDUCT * drop * length)) /
            (2 * sensible),
        );
      }
      const most = shellOf(Math.min(deep, shell, sinks));
      if (crust > most) {
        enriched *= most / crust;
        crust = most;
      }
      const next = rock + warmer * length;
      rock = Math.min(hold, next);
      if (sunken > 0 && early === null) {
        stored -= (passed * length) / sunken;
        state = coreAt(stored);
      }
      if (!midway) {
        const falling = Math.min(
          loose,
          sunkAt(rock, hull === null ? 1 : shareUnder(hull, heart)) - 1 + loose,
        );
        let pulled = 0;
        if (falling > 0) {
          const had = heatHeld();
          const whole = sunken + falling * core;
          pulled = freed * stone.mass * falling;
          stored =
            (sunken * stored + falling * core * storedBy(rock * lift)) / whole +
            pulled / (mantle + whole);
          state = coreAt(stored);
          loose -= falling;
          const room = holdingUnder(radius, radius - (hull?.thick ?? 0), inside) / silicate;
          const each = (mantle * ROCK_HEAT + loose * core * IRON_HEAT) * room;
          const warmest = rock + (had + pulled - heatHeld()) / each;
          rock = Math.min(hold, warmest);
          spilled += ((warmest - rock) * each) / span;
        }
        strode =
          hull === null ? null : { span, cooled: gained / holding - (rock - start.rock) / span };
        melt = poured + spilled;
        stirred = kneading + sudden > made + kindled - sudden;
        const put = (made + (hull === null ? 0 : kindled) + kneading) * span + pulled;
        const gone = (left + melt) * span;
        const most = Math.abs(begunWith) + Math.abs(put) + Math.abs(gone) + core * IRON_FREEZING;
        owned = heatHeld();
        sealed = hull !== null;
        if (early === null && !(Math.abs(owned - begunWith - put + gone) <= HEAT_CLOSE * most)) {
          missedAt("heat-balance");
        }
        shown = hull === null ? lost + chilled : Math.max(0, hull.top);
        shed = shown + melt + surfaced;
        climbed = rock - start.rock;
        time = until - time - span < SWITCHING * (until - outset) ? until : time + span;
        if (past.length < nodes.length && nodes[past.length] <= time) {
          recorded(
            past,
            nodes,
            time,
            processed,
            mantle,
            rate,
            magma,
            givenNow(),
            face,
            moving,
            air,
            damp,
            venting,
            tide,
          );
        }
      }
    }
  }
  if (walked === stepsMost) {
    missedAt("steps");
  }
  const { deep, sunk, face, seam, dense, snowsFrom, steepness, depthOf } = cast;
  const { heart } = cast.stone;
  const grown = growing();
  if (grown?.open === false) {
    ({ rock, iron: stored, loose = 0 } = heldBy(cast, grown));
    state = cast.coreAt(stored);
    shell = stood;
  }
  const seated = 1 - loose;
  const pulled = sunk * Real.cbrt(seated);
  const flux = cored && seated > 0 ? passed / (seam * Real.pow(seated, 2 / 3)) : 0;
  const steep = conductOf(sulfur) * steepness * state.top;
  const growth =
    state.frozen >= snowsFrom || !(seated > 0)
      ? 0
      : (heart * Real.cbrt(seated) * state.growing * Math.max(0, passed)) / (core * seated);
  const stirring =
    state.frozen >= 1
      ? 0
      : (IRON_SWELL * pulled * (flux - steep)) / (dense * IRON_HEAT) +
        pulled * IRON_LIGHTER * Real.pow(state.frozen, 3) * growth;
  recorded(
    past,
    nodes,
    Number.POSITIVE_INFINITY,
    processed,
    mantle,
    rate,
    magma,
    givenNow(),
    face,
    moving,
    air,
    damp,
    venting,
    tide,
  );
  return {
    inner: { rock, iron: seated > 0 ? stored : cast.storedBy(rock * cast.lift), dried, loose },
    flows: { ...flows, crust },
    metamorphosing,
    serpentinizing,
    beneath: grown === null ? beneathNow() : beneathGiving(grown.flow, rock),
    sweeping,
    degassed: 1 - Real.exp(-processed / mantle),
    rate,
    magma,
    plates: moving,
    turned,
    kneaded,
    past,
    mantle: rock,
    held: damp,
    venting,
    lid: moving
      ? lost > 0
        ? Math.min(deep, (ROCK_CONDUCT * drop * face) / lost)
        : deep
      : Math.min(deep, shell),
    lost: givenNow(),
    melt,
    piped: melt - raised,
    crust: depthOf(crust),
    enriched,
    core:
      cored && seated > 0
        ? { sulfur, heat: state.top, flux, steep, frozen: state.frozen, stirring }
        : null,
  };
}

function recorded(
  past: Omit<Era, "given">[],
  nodes: number[],
  upTo: number,
  processed: number,
  mantle: number,
  rate: number,
  magma: number,
  given: number,
  face: number,
  moving: boolean,
  air: number,
  damp: number,
  venting: number,
  tide: Tidal | null,
): void {
  while (past.length < nodes.length && nodes[past.length] <= upTo) {
    past.push({
      time: nodes[past.length],
      degassed: 1 - Real.exp(-processed / mantle),
      rate,
      magma,
      flow: (given + kneadedOf(tide)) / face,
      plates: moving,
      air,
      held: damp,
      venting,
      tide: wholeOf(tide),
      stretch: tide?.now().stretch ?? 0,
    });
  }
}

function decarbonatedIn(lid: Lid | null, ground: number, foot: number): number {
  const [steep, base] = DECARBONATION;
  if (lid === null) {
    return ground >= base ? DECARBONATED_LEAST : Number.POSITIVE_INFINITY;
  }
  return Math.max(
    DECARBONATED_LEAST,
    metIn(lid, ground, foot, (depth) => base + steep * depth),
  );
}

function stiffAt(pressure: number): number {
  const nudge = 1e-3 * pressure;
  return (
    (denseAt("iron", pressure) * 2 * nudge) /
    (denseAt("iron", pressure + nudge) - denseAt("iron", pressure - nudge))
  );
}

export function ironHeatAt(top: number, joint: number, pressure: number): number {
  return top * Real.pow(denseAt("iron", pressure) / denseAt("iron", joint), IRON_GRIP);
}

export function aheadOf(stops: number[]): (time: number) => number {
  let at = 0;
  return (time) => {
    while (at < stops.length && stops[at] <= time) {
      at += 1;
    }
    return stops[at] ?? Number.POSITIVE_INFINITY;
  };
}

function bareOver({ mass, iron, rock, ice, gas }: Physics): (held: number) => number {
  let last: { held: number; radius: number } | null = null;
  return (held) => {
    if (last?.held !== held) {
      const left = mass * (1 - ice) + held;
      const share = mass / left;
      const shares = {
        iron: iron * share,
        rock: rock * share + held / left,
        ice: 0,
        gas: gas * share,
      };
      last = { held, radius: solidUnder(left, shares).radius };
    }
    return last.radius;
  };
}

export interface Unaired {
  light: number;
  hue: number;
  lent: number;
  turned: number | null;
  frozen: boolean;
  risen: number;
}

export interface Bared {
  airless: number;
  night?: number;
}

export function airlessHeat({ light, hue, lent, turned, frozen, risen }: Unaired): Bared {
  const even = airlessGround(light, hue, frozen, risen);
  if (turned !== null) {
    return { airless: turned * even };
  }
  const night = Real.pow(lent, 0.25);
  const day =
    lent < 1 ? (Real.pow(4 - 3 * lent, 1.25) - Real.pow(lent, 1.25)) / (5 * (1 - lent)) : night;
  return { airless: ((day + night) / 2) * even, night: night * even };
}

function bareGround(airless: number, night: number | undefined, risen: number): number {
  return night === undefined
    ? warmedBy(airless, risen)
    : (warmedBy(2 * airless - night, risen) + warmedBy(night, risen)) / 2;
}

export function calmOf(
  physics: Physics,
  steady: Surface,
): (time: number, beneath?: Beneath, power?: number) => Surface {
  const { mass, age } = physics;
  const pulls: Lit[] = physics.pulls ?? physics.grounds ?? [];
  const bareOf = bareOver(physics);
  const face = 4 * Math.PI * Real.pow(physics.radius, 2);
  const openIn = ({ water = steady.water + steady.held, held = 0 }: Lit) => water - held;
  const last = pulls.findLast(({ since }) => since <= age);
  const steaming = last?.steamed !== undefined && openIn(last) > 0;
  const aired = steady.air > 0 && !steaming;
  let at = 0;
  return (time, beneath, power = 0) => {
    while (at > 0 && pulls[at].since > time) {
      at -= 1;
    }
    while (at + 1 < pulls.length && pulls[at + 1].since <= time) {
      at += 1;
    }
    const pull = pulls.at(at);
    if (time >= age || pull?.airless === undefined) {
      return steady;
    }
    const { airless = 0, night, held = 0, steamed } = litBetween(pull, pulls[at + 1], time);
    const open = openIn(pull);
    const then = { ...steady, water: open, held };
    if (steamed !== undefined && open > 0) {
      const radius = bareOf(held);
      const whole = mass * (1 - physics.ice) + open + held;
      const steam = (gravityOf(whole, radius) * open) / (4 * Math.PI * Real.pow(radius, 2));
      const tipping = steamTipping(whole, radius, steamed.hue);
      const heat = steamedGround(steamed.light, tipping, steam, beneath);
      return { ...then, ...UNOPENED, heat, air: steam, gases: STEAM_ALONE };
    }
    if (aired) {
      return then;
    }
    const heat = bareGround(airless, night, power / face);
    return { ...then, ...UNOPENED, heat, air: 0, gases: [] };
  };
}

function readOf(past: Surface[]): Reckoning {
  let at = 0;
  return (time) => {
    while (at + 1 < past.length && past[at + 1].since <= time) {
      at += 1;
    }
    return past[at];
  };
}

function stoneOf(physics: Physics, { layers, centre }: Interior): Stone | null {
  const iron = layers.find(({ matter }) => matter === "iron");
  const rock = layers.find(({ matter }) => matter === "rock");
  const outside = rock === undefined ? undefined : layers[layers.indexOf(rock) + 1];
  return rock === undefined
    ? null
    : {
        mass: (iron?.mass ?? 0) + rock.mass,
        radius: rock.radius,
        mantle: rock.mass,
        core: iron?.mass ?? 0,
        heart: iron?.radius ?? 0,
        load: outside?.pressure ?? 0,
        joint: rock.pressure,
        centre,
        alloy: alloyOf(physics),
        decay: physics.decay ?? 1,
        thorium: physics.thorium ?? 1,
        potassium: physics.potassium ?? 1,
        column: columnIn(layers, physics.mass, physics.radius),
        ground: 4 * Math.PI * Real.pow(physics.radius, 2),
      };
}

function stonesOf(physics: Physics, listed: Stone, now: Surface): (then: Surface) => Stone {
  let last: { water: number; stone: Stone } | null = null;
  return (then) => {
    if (then === now) {
      return listed;
    }
    const water = then.water + then.held;
    if (last === null || last.water !== water) {
      const body = bodyAt(physics, { ...then, water, held: 0, air: 0, gases: [] }, true);
      const whole = { ...body, radius: solidUnder(body.mass, body).radius };
      last = { water, stone: stoneOf(whole, interiorUnder(whole)) ?? listed };
    }
    return last.stone;
  };
}

export function warmthOf(
  physics: Physics,
  host: Physics | null,
  reckon?: Reckoning,
  stops?: (time: number) => number,
  cutAt: () => number | null = () => null,
  told?: Shedding,
  farthest: () => number | null = () => null,
  molten?: Molten,
): Warmth | null {
  if (physics.parting !== undefined) {
    return warmthOf(settledOf(physics), host, reckon, stops, cutAt, told, farthest, molten);
  }
  const inside = starborn(physics) || wrapped(physics) ? null : interiorOf(physics);
  if (inside === null) {
    return null;
  }
  const decay = radiantOf(physics) * decayOf(physics.age, physics.thorium, physics.potassium);
  const face = 4 * Math.PI * Real.pow(physics.radius, 2);
  const { layers } = inside;
  const past = physics.vent?.past ?? [];
  const bare = reckon === undefined && past.length === 0;
  const bands = physics.bands ?? null;
  const held = heldOf(physics) * physics.mass;
  const cover = bands === null ? seaCover(physics) : 0;
  const steady: Surface = {
    since: 0,
    heat: physics.heat,
    sea: bands === null ? cover > 0 : bands.open > 0,
    air: physics.air,
    water: physics.ice * physics.mass - held,
    held,
    ...(bands ?? {
      open: cover,
      wet: cover,
      flooded: cover,
      ice: 0,
      cold: physics.heat,
      warm: physics.heat,
      low: physics.heat,
      high: physics.heat,
      edges: [],
      snow: [],
      bare: [],
      salt: 0,
      facing: false,
      stores: [],
    }),
  };
  const calm = calmOf(physics, steady);
  const calmed: Reckoning = (...[time, , , , , power, beneath]) => calm(time, beneath, power);
  const listed = stoneOf(physics, inside);
  const begun = molten ?? physics.vent?.molten ?? physics.molten ?? { from: 0, to: 0 };
  const frost = coverOf(sparedIn(layers, listed, begun.warmed));
  const tidal = tidalOf(physics, host, layers, steady, bare, frost, told);
  const stoneAt = listed === null ? null : stonesOf(physics, listed, steady);
  const first = bare ? calm(physics.remade ?? 0) : (past[0] ?? steady);
  const at = layers.findIndex(({ matter }) => matter === "ice");
  const stone =
    stoneAt === null
      ? null
      : cooked(
          stoneAt(reckon === undefined ? first : steady),
          stoneAt,
          physics.age,
          tidal,
          frost,
          reckon ?? (bare ? calmed : readOf(past)),
          stops ?? aheadOf(bare ? turnsOf(physics) : past.map(({ since }) => since)),
          reckon !== undefined,
          begun,
          detailOf(physics),
          cutAt,
          farthest,
          physics.remade ?? 0,
        );
  const shed = stone?.lost ?? decay;
  if (tidal === null) {
    const column = columnIn(layers, physics.mass, physics.radius);
    cooledTo(frost, physics.age, column, shed / face, { ground: physics.heat, lit: null });
  }
  const rocky = tidal?.step(physics.age, shed, steady, 0) ?? 0;
  const now = tidal?.now() ?? null;
  const lost = (stone?.lost ?? decay + rocky) / face;
  const { vent } = physics;
  const sea = seaOf(frost.now(), layers[at - 1]?.radius ?? 0, now);
  const kneaded = kneadedOf(tidal);
  return {
    inner: stone?.inner ?? null,
    degassed: stone?.degassed ?? 1,
    rate: stone?.rate ?? 0,
    decay,
    tide: rocky + kneaded,
    kneaded: stone?.kneaded ?? 0,
    stretch: now?.stretch ?? physics.stretch,
    flow: lost + kneaded / face,
    melt: stone?.melt ?? 0,
    piped: stone?.piped ?? 0,
    magma: stone?.magma ?? 0,
    plates: stone?.plates ?? false,
    turned: stone?.turned ?? null,
    mantle: stone?.mantle ?? null,
    held: stone?.held ?? held,
    venting: stone?.venting ?? 0,
    lid: stone?.lid ?? 0,
    crust: stone?.crust ?? 0,
    enriched: stone?.enriched ?? 0,
    core: stone?.core ?? null,
    sea,
    flows: stone?.flows ?? {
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
    },
    sweeping: stone?.sweeping ?? 0,
    metamorphosing: stone?.metamorphosing ?? 0,
    serpentinizing: stone?.serpentinizing ?? 0,
    beneath: stone?.beneath ?? null,
    given:
      vent === undefined || stone === null
        ? null
        : givenOf({ carbon: vent.carbon, redox: vent.redoxNow }, stone.venting),
    past: (stone?.past ?? []).map((era) => ({
      ...era,
      given: vent === undefined ? null : givenOf(vent, era.venting),
    })),
  };
}
