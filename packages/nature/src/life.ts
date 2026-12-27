import { CARBONATE_WEATHERING, facesOf, LAND_WEATHERING, OXIDATIVE } from "./carbon.ts";
import { spellsOf, type Turned } from "./glacials.ts";
import { boilOf, scorchOf, sterileOf } from "./impacts.ts";
import { dissolvedOf } from "./limestone.ts";
import type { Lot } from "./lots.ts";
import { EARTH_MOLES, type Methane } from "./methane.ts";
import {
  BAR,
  EARTH_FACE,
  EARTH_LIGHT,
  GIGAYEAR,
  moleShareOf,
  partialOf,
  planckShare,
  SUN_HEAT,
  YEAR,
} from "./physics.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";
import { FERRIC_OXYGEN, type Lived, PYRITE_OXYGEN, pyriteOf, SULFATE_HYDROGEN } from "./redox.ts";
import {
  type Bands,
  type Before,
  type Biota,
  type Ending,
  GASES,
  type Impacts,
  type Lineage,
  type Living,
  type Planted,
  type Setting,
  type Surface,
} from "./types.ts";
import { type Course, frozenAt } from "./water.ts";

export const HOTTEST_LIFE = 395;
export const RATE_LEAST = 1e-3;
export const RATE_MOST = 1e3;
export const LIGHT_WINDOW = 4.4 * GIGAYEAR;
export const MAKING_NOW = 3.75e15 / YEAR;
export const MAKING_SEA = 0.71;
export const PASTEUR = 1.36e19;
export const METHANOTROPHS = 2.73e17;
export const LIGHT_LEAST = 0.045;
export const COLD_PLACE = 293;
export const REDUCED_LEAST = 0.1;
export const FEEDING_LEAST = 4e20;
export const FEEDING_YEARS = 1e6 * YEAR;
export const VENT_ACIDITY = 9;
export const OXYGEN_NOW = 0.2095;
export const OXIC_LEAST = 1e-5 * OXYGEN_NOW;
export const PHOSPHORUS_NOW = 42.5e9 / YEAR;
export const SILICATE_PHOSPHORUS = 0.8;
export const CARBONATE_PHOSPHORUS = 0.14;
export const ORGANIC_PHOSPHORUS = 0.06;
export const MARINE_BURIAL = 2.5e12 / YEAR;
export const CARBON_PER_PHOSPHORUS = 250;
export const IRON_PHOSPHORUS = 10e9 / YEAR;
export const CALCIUM_PHOSPHORUS = 20e9 / YEAR;
export const OXIC_NOW = 0.997527;
export const UPTAKE = 0.5;
export const ANOXIA_SHARPNESS = 12;
export const PHOSPHATE_ADSORPTION = 0.07;
export const PHOSPHATE_NOW = 2.3;
export const IRON_OXIDIZED = 0.5;
export const IRON_INPUT = 4.9e12 / YEAR;
export const VENT_IRON = 0.17e12 / YEAR;
export const FLOOR_PHOSPHORUS = 3.99e-3;
export const FLOOR_IRON = 25;
const PRODUCTION_HALVINGS = 60;
export const DIOXIDE_LEAST = 10e-6 * BAR;
export const DIOXIDE_HALF = 210.8e-6 * BAR;
export const DIOXIDE_NOW = 320e-6 * BAR;
const METHANE = GASES.indexOf("methane");
const DIOXIDE = GASES.indexOf("carbon dioxide");
const OXYGEN = GASES.indexOf("oxygen");
const LIGHT_SALT = 0x6c1f3a95;
const SEEN_FROM = 4e-7;
const SEEN_TO = 7e-7;
const SEEN_SLICES = 12;

const ANOXIC: Biota = {
  methane: 0,
  eating: true,
  oxygenic: false,
  making: 0,
  oxygen: 0,
  weathering: 1,
  ground: null,
};

export interface Chance {
  rate: number;
  waits: Random;
}

export interface Melt {
  finished: number;
  frozen: number;
}

export interface Blows {
  finished: number | null;
  frozen: number;
  before?: Melt[];
  radius: number | null;
  speed: Speeds;
}

export type Speeds = Pick<Impacts, "speed" | "before"> | null;

export const UNSTRUCK: Blows = { finished: null, frozen: 0, radius: null, speed: null };

export function meltsOf(before: readonly Before[] = []): Melt[] {
  return before
    .filter(({ done, frozen }) => frozen > done)
    .map(({ done, frozen }) => ({ finished: done, frozen }));
}

export function blowsOf(
  course: Course,
  radius: number | null = null,
  before?: readonly Before[],
): Blows {
  return {
    finished: (course.steam ?? 0) > 0 ? course.done : null,
    frozen: frozenAt(course),
    before: meltsOf(before),
    radius,
    speed: null,
  };
}

export type Need =
  | "hot"
  | "sea"
  | "open"
  | "land"
  | "light"
  | "cold"
  | "feed"
  | "plates"
  | "alkaline"
  | "oxygen";

export interface Shut {
  surface: Need;
  vents: Need;
}

const shareIn = (step: Pick<Surface, "gases">, gas: number) => moleShareOf(step.gases ?? [], gas);

export function reducedOf(step: Pick<Surface, "gases">): boolean {
  return shareIn(step, METHANE) > REDUCED_LEAST * shareIn(step, DIOXIDE);
}

const speedAt = (speeds: Speeds, time: number): number =>
  speeds?.before !== undefined && time <= speeds.before.until
    ? speeds.before.speed
    : (speeds?.speed ?? 0);

export function fedOf(
  step: Pick<Surface, "struck" | "struckAt" | "since">,
  speeds: Speeds,
): boolean {
  const struck = step.struck ?? 0;
  const speed = speedAt(speeds, step.struckAt ?? step.since);
  return speed > 0 && (2 * struck) / Real.pow(speed, 2) >= FEEDING_LEAST;
}

export function surfaceNeed(step: Setting, fed = false): Need | null {
  if (step.cold >= HOTTEST_LIFE) {
    return "hot";
  }
  if (!(step.open + step.wet > 0)) {
    return step.flooded > 0 ? "open" : "sea";
  }
  if (!(step.flooded < 1)) {
    return "land";
  }
  if (!((step.ultraviolet?.c ?? 0) >= LIGHT_LEAST)) {
    return "light";
  }
  if (!(step.low < COLD_PLACE)) {
    return "cold";
  }
  return fed || reducedOf(step) ? null : "feed";
}

export function ventsNeed(step: Setting): Need | null {
  if (step.cold >= HOTTEST_LIFE) {
    return "hot";
  }
  if (step.through === true || !(step.open + step.wet > 0 || step.flooded > 0)) {
    return "sea";
  }
  if (!((step.serpentine ?? 0) > 0)) {
    return "plates";
  }
  const acidity = step.acidity ?? dissolvedOf(partialOf(step, DIOXIDE), 0, step.heat).read;
  if (!(acidity < VENT_ACIDITY)) {
    return "alkaline";
  }
  return shareIn(step, OXYGEN) < OXIC_LEAST ? null : "oxygen";
}

export function woundOf(
  step: Pick<Surface, "struck" | "water">,
  radius: number | null,
): "light" | "struck" | null {
  const struck = step.struck ?? 0;
  if (radius === null || !(struck > 0)) {
    return null;
  }
  if (struck >= sterileOf(radius)) {
    return "struck";
  }
  const boiled = step.water > 0 && struck >= boilOf(step.water);
  return boiled || struck >= scorchOf(radius, step.water) ? "light" : null;
}

export function litOf(step: Pick<Surface, "wet" | "light">): boolean {
  return step.wet > 0 && (step.light ?? 0) > 0;
}

export function windowOf(step: Setting & Pick<Surface, "turns">): boolean {
  return spellsOf(step).some(({ step }) => surfaceNeed(step) === null || ventsNeed(step) === null);
}

interface Reach {
  surface: number;
  vents: number;
  either: number;
}

function reachOf(
  step: Setting & Pick<Surface, "since" | "turns">,
  next: number,
  fed: number,
): Reach {
  const { since } = step;
  const reach = { surface: since, vents: since, either: since };
  for (const { share, step: spell } of spellsOf(step)) {
    const surface =
      surfaceNeed(spell) === null
        ? next
        : surfaceNeed(spell, true) === null
          ? Math.min(next, Math.max(since, fed))
          : since;
    const vents = ventsNeed(spell) === null ? next : since;
    reach.surface += share * (surface - since);
    reach.vents += share * (vents - since);
    reach.either += share * (Math.max(surface, vents) - since);
  }
  return reach;
}

function litIn(step: Surface): number {
  return spellsOf(step).reduce((sum, { share, step }) => sum + (litOf(step) ? share : 0), 0);
}

function endIn(step: Surface): Ending | null {
  const ends = spellsOf(step).map(({ step }) => endOf(step));
  return ends.find((end) => end !== null) ?? null;
}

interface Blow {
  moment: number;
  wound: "light" | "struck" | null;
  feeds: boolean;
}

function blowOf(
  ahead: Surface | undefined,
  from: number,
  to: number,
  radius: number | null,
  speed: Speeds,
): Blow | null {
  if (ahead === undefined || !((ahead.struck ?? 0) > 0)) {
    return null;
  }
  const moment = Math.min(Math.max(ahead.struckAt ?? ahead.since, from), ahead.since);
  const wound = woundOf(ahead, radius);
  const feeds = fedOf(ahead, speed);
  return moment <= to && (wound !== null || feeds) ? { moment, wound, feeds } : null;
}

function fedBefore(past: readonly Surface[], speed: Speeds): number {
  const blow = blowOf(past[0], Number.NEGATIVE_INFINITY, past[0]?.since ?? 0, null, speed);
  return blow?.feeds === true ? blow.moment + FEEDING_YEARS : Number.NEGATIVE_INFINITY;
}

export function shutOf(past: readonly Surface[], speed: Speeds = null): Shut | null {
  const tallies = { surface: new Map<Need, number>(), vents: new Map<Need, number>() };
  let fed = fedBefore(past, speed);
  for (const [at, step] of past.entries()) {
    const next = past[at + 1]?.since ?? step.since;
    const blow = blowOf(past[at + 1], step.since, next, null, speed);
    const feeding = blow?.feeds === true ? blow.moment : null;
    const fedHere = fed > step.since || (feeding !== null && feeding < next);
    if (feeding !== null) {
      fed = Math.max(fed, feeding + FEEDING_YEARS);
    }
    for (const { step: spell } of spellsOf(step)) {
      const needs = { surface: surfaceNeed(spell, fedHere), vents: ventsNeed(spell) };
      if (needs.surface === null || needs.vents === null) {
        return null;
      }
      if (!(spell.open + spell.wet > 0 || spell.flooded > 0)) {
        continue;
      }
      for (const path of ["surface", "vents"] as const) {
        const need = needs[path];
        if (need !== null) {
          tallies[path].set(need, (tallies[path].get(need) ?? 0) + 1);
        }
      }
    }
  }
  const most = (tally: Map<Need, number>): Need | null =>
    [...tally].reduce<[Need | null, number]>(
      (best, [need, count]) => (count > best[1] ? [need, count] : best),
      [null, 0],
    )[0];
  const surface = most(tallies.surface);
  const vents = most(tallies.vents);
  return surface === null || vents === null ? null : { surface, vents };
}

export function endOf(step: Pick<Bands, "open" | "wet" | "flooded" | "cold">): Ending | null {
  if (step.cold >= HOTTEST_LIFE) {
    return "hot";
  }
  return step.open + step.wet > 0 || step.flooded > 0 ? null : "dry";
}

const lineageFrom = (): Lineage => ({
  since: null,
  ended: null,
  cause: null,
  origins: 0,
  window: 0,
  surface: 0,
  vents: 0,
  oxygenic: null,
});

function counted(lineage: Lineage, from: number, to: number, reach: Reach): number {
  const surface = Math.max(0, Math.min(to, reach.surface) - from);
  const vents = Math.max(0, Math.min(to, reach.vents) - from);
  const span = Math.max(0, Math.min(to, reach.either) - from);
  lineage.window += span;
  lineage.surface += surface;
  lineage.vents += vents;
  return span;
}

export function chanceOf(seed: number): Chance {
  const waits = createRandom(seed);
  const decades = Real.log10(RATE_MOST / RATE_LEAST) * waits.next();
  return { rate: (RATE_LEAST * Real.pow(10, decades)) / GIGAYEAR, waits };
}

const waitOf = (waits: Random) => -Real.log(1 - waits.next());

export function lightOf(seed: number): Chance {
  const waits = createRandom((seed ^ LIGHT_SALT) >>> 0);
  const missed = Real.pow(Real.cos((Math.PI * waits.next()) / 2), 2);
  return { rate: Real.log(1 / missed) / LIGHT_WINDOW, waits };
}

export function originOf(
  past: readonly Surface[],
  until: number,
  chance: Chance,
  light: Chance | null = null,
  blows: Blows = UNSTRUCK,
): Lineage {
  const { rate, waits } = chance;
  let need = waitOf(waits);
  let gathered = 0;
  let dark = 0;
  let lit = 0;
  let onset: number | null = null;
  const lineage = lineageFrom();
  const end = (time: number, cause: Ending) => {
    Object.assign(lineage, { since: null, ended: time, cause });
    need = waitOf(waits);
    gathered = 0;
    onset = null;
  };
  const darken = () => {
    dark = light === null ? 0 : waitOf(light.waits);
    lit = 0;
    onset = null;
  };
  const shine = (from: number, to: number, share: number) => {
    if (light === null || lineage.since === null || onset !== null) {
      return;
    }
    const start = Math.max(from, lineage.since);
    const left = (dark - lit) / (share * light.rate);
    if (left <= to - start) {
      onset = start + left;
    } else {
      lit += share * light.rate * Math.max(0, to - start);
    }
  };
  const open = (from: number, to: number, reach: Reach, shone: number) => {
    const span = counted(lineage, from, to, reach);
    if (lineage.since === null) {
      const left = (need - gathered) / rate;
      if (left <= span) {
        lineage.since = from + left;
        lineage.origins += 1;
        darken();
      } else {
        gathered += rate * span;
      }
    }
    if (shone > 0) {
      shine(from, to, shone);
    }
  };
  const { finished, frozen, before = [], speed } = blows;
  const melts = finished === null ? before : [...before, { finished, frozen }];
  const spanOf = (from: number, to: number, reach: Reach, shone: number) => {
    let start = from;
    for (const { finished, frozen } of melts) {
      if (finished >= to) {
        break;
      }
      if (finished > start) {
        open(start, finished, reach, shone);
      }
      if (finished >= start && lineage.since !== null) {
        end(finished, "struck");
      }
      start = Math.max(start, frozen);
    }
    if (start === from || to > start) {
      open(start, to, reach, shone);
    }
  };
  let fed = fedBefore(past, speed);
  for (let at = 0; at < past.length && past[at].since <= until; at++) {
    const step = past[at];
    const next = Math.min(past[at + 1]?.since ?? until, until);
    const cause = lineage.since === null ? null : endIn(step);
    if (cause !== null) {
      end(step.since, cause);
    }
    const shone = litIn(step);
    const blow = blowOf(past[at + 1], step.since, next, blows.radius, speed);
    if (blow === null) {
      spanOf(step.since, next, reachOf(step, next, fed), shone);
      continue;
    }
    spanOf(step.since, blow.moment, reachOf(step, next, fed), shone);
    if (lineage.since !== null && blow.wound === "struck") {
      end(blow.moment, "struck");
    } else if (lineage.since !== null && blow.wound === "light" && onset !== null) {
      darken();
    }
    if (blow.feeds) {
      fed = Math.max(fed, blow.moment + FEEDING_YEARS);
    }
    spanOf(blow.moment, next, reachOf(step, next, fed), shone);
  }
  lineage.oxygenic = lineage.since !== null && onset !== null && onset <= until ? onset : null;
  return lineage;
}

export function plantedOf(past: readonly Surface[], until: number, planted: Planted): Lineage {
  const lineage = lineageFrom();
  for (let at = 0; at < past.length && past[at].since <= until; at++) {
    const step = past[at];
    const next = Math.min(past[at + 1]?.since ?? until, until);
    const cause = lineage.since === null ? null : endIn(step);
    if (cause !== null) {
      Object.assign(lineage, { since: null, ended: step.since, cause });
    }
    counted(lineage, step.since, next, reachOf(step, next, Number.NEGATIVE_INFINITY));
    if (lineage.origins === 0 && planted.since <= next) {
      lineage.since = Math.max(planted.since, step.since);
      lineage.origins = 1;
    }
  }
  const { since } = lineage;
  lineage.oxygenic =
    since !== null && planted.oxygenic <= until ? Math.max(planted.oxygenic, since) : null;
  return lineage;
}

export function lineageOf(
  lot: Pick<Lot, "origin" | "planted">,
  past: readonly Surface[],
  until: number,
  blows: Blows = UNSTRUCK,
): Lineage {
  return lot.planted === undefined
    ? originOf(past, until, chanceOf(lot.origin), lightOf(lot.origin), blows)
    : plantedOf(past, until, lot.planted);
}

function seenOf(heat: number): number {
  let seen = 0;
  for (let slice = 0; slice < SEEN_SLICES; slice++) {
    const from = SEEN_FROM + ((SEEN_TO - SEEN_FROM) * slice) / SEEN_SLICES;
    const to = from + (SEEN_TO - SEEN_FROM) / SEEN_SLICES;
    seen += planckShare(heat, from, to) * (from + to);
  }
  return seen;
}

const SUN_SEEN = EARTH_LIGHT * seenOf(SUN_HEAT);

function fixingOf(dioxide: number): number {
  const over = Math.max(0, dioxide - DIOXIDE_LEAST);
  return over / (DIOXIDE_HALF + over);
}

const FIXING_NOW = fixingOf(DIOXIDE_NOW);

function fixedOf(step: Pick<Surface, "gases" | "air">): number {
  return Math.min(1, fixingOf(partialOf(step, DIOXIDE)) / FIXING_NOW);
}

type Lit = Pick<Surface, "wet" | "light" | "hue" | "gases" | "air">;

export function makingOf(step: Lit): number {
  const { light = 0, hue = 0 } = step;
  const seen = hue > 0 ? (light * seenOf(hue)) / SUN_SEEN : 0;
  return ((MAKING_NOW / EARTH_FACE) * step.wet * seen * fixedOf(step)) / MAKING_SEA;
}

export function breathingOf(step: Lit & Turned): Biota {
  const making = spellsOf(step).reduce((sum, { share, step }) => sum + share * makingOf(step), 0);
  return { ...ANOXIC, oxygenic: true, making };
}

export function omegaOf(share: number): number {
  const oxygen = share * EARTH_MOLES;
  return (PASTEUR / (PASTEUR + oxygen)) * (METHANOTROPHS / (METHANOTROPHS + oxygen));
}

export interface Weathering {
  land: number;
  carbonate: number;
  organic: number;
  altered: number;
  ridge: number;
  face: number;
}

export function phosphorusOf({
  land,
  carbonate,
  organic,
}: Pick<Weathering, "land" | "carbonate" | "organic">): number {
  return (
    PHOSPHORUS_NOW *
    ((SILICATE_PHOSPHORUS * Math.max(0, land)) / LAND_WEATHERING +
      (CARBONATE_PHOSPHORUS * Math.max(0, carbonate)) / CARBONATE_WEATHERING +
      (ORGANIC_PHOSPHORUS * Math.max(0, organic)) / OXIDATIVE)
  );
}

export function anoxiaOf(production: number, oxygen: number): number {
  return 1 / (1 + Real.exp(-ANOXIA_SHARPNESS * (UPTAKE * production - oxygen)));
}

export function phosphateOf(production: number): number {
  return PHOSPHATE_NOW * production;
}

export function floorPhosphorusOf(altered: number): number {
  return FLOOR_PHOSPHORUS * Math.max(0, altered);
}

export function ironInputOf({
  land,
  altered,
  ridge,
}: Pick<Weathering, "land" | "altered" | "ridge">): number {
  return (
    IRON_INPUT * (Math.max(0, land) / LAND_WEATHERING) +
    VENT_IRON * Math.max(0, ridge) +
    FLOOR_IRON * floorPhosphorusOf(altered)
  );
}

export function ironPhosphorusOf(production: number, iron: number): number {
  return PHOSPHATE_ADSORPTION * phosphateOf(production) * IRON_OXIDIZED * iron;
}

const SQUARED_PHOSPHORUS = MARINE_BURIAL / CARBON_PER_PHOSPHORUS + CALCIUM_PHOSPHORUS;
const IRON_PHOSPHORUS_OXIC = IRON_PHOSPHORUS / OXIC_NOW;

function phosphorusLeftOf(production: number, oxygen: number, iron: number, floor: number): number {
  const anoxia = anoxiaOf(production, oxygen);
  return (
    SQUARED_PHOSPHORUS * production * production +
    IRON_PHOSPHORUS_OXIC * (1 - anoxia) * production +
    anoxia * (ironPhosphorusOf(production, iron) - floor)
  );
}

function rootOf(phosphorus: number, linear: number): number {
  return (
    (Math.sqrt(Real.pow(linear, 2) + 4 * SQUARED_PHOSPHORUS * phosphorus) - linear) /
    (2 * SQUARED_PHOSPHORUS)
  );
}

export function productionOf(
  phosphorus: number,
  oxygen: number,
  weathering: Pick<Weathering, "land" | "altered" | "ridge" | "face">,
): number {
  const faces = facesOf(weathering.face);
  const sent = phosphorus / faces;
  const floor = floorPhosphorusOf(weathering.altered) / faces;
  if (!(sent + floor > 0)) {
    return 0;
  }
  const iron = ironInputOf(weathering) / faces;
  const anoxic = ironPhosphorusOf(1, iron);
  let high = rootOf(sent + floor, Math.min(IRON_PHOSPHORUS_OXIC, anoxic));
  let low = rootOf(sent, Math.max(IRON_PHOSPHORUS_OXIC, anoxic));
  for (let halving = 0; halving < PRODUCTION_HALVINGS; halving++) {
    const middle = (low + high) / 2;
    if (phosphorusLeftOf(middle, oxygen, iron, floor) < sent) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
}

export function oxideOf(weathering: Weathering, oxygen: number): number {
  const production = productionOf(phosphorusOf(weathering), oxygen, weathering);
  return anoxiaOf(production, oxygen) * IRON_OXIDIZED * ironInputOf(weathering);
}

export function marineBuriedOf(weathering: Weathering, oxygen: number): number {
  const production = productionOf(phosphorusOf(weathering), oxygen, weathering);
  return MARINE_BURIAL * facesOf(weathering.face) * Real.pow(production, 2);
}

export function livedOf(
  making: number,
  reducing: number,
  organic: number,
  burial: number,
  staying: number,
  omega: number,
  heldOf: (flux: number, again: number) => Pick<Methane, "freed" | "taking">,
  sulfur = 0,
  oxide = 0,
): Lived {
  const fed = making + reducing + FERRIC_OXYGEN * oxide;
  const burying = Math.min(fed, Math.max(0, burial));
  const asked = fed + 0.5 * SULFATE_HYDROGEN * sulfur - burying;
  const pyrite = pyriteOf(sulfur, omega * asked);
  const flux = 0.5 * (omega * asked - PYRITE_OXYGEN * pyrite);
  const again = 0.25 * omega;
  const held = heldOf(flux, again);
  const sinking = asked + 0.5 * held.freed;
  return {
    rate: making - (1 - omega) * sinking - held.taking - organic - burying * (1 - staying),
    omega,
    flux,
    again,
    buried: burying * staying,
    fed,
    burning: held.taking,
    pyrite,
    oxide,
  };
}

export function livingOf(lot: Pick<Lot, "origin" | "planted">, blows: Blows = UNSTRUCK): Living {
  return (time, past) => {
    const lineage = lineageOf(lot, past, time, blows);
    if (lineage.since === null) {
      return null;
    }
    const last = past[past.length - 1];
    return lineage.oxygenic === null || last === undefined ? ANOXIC : breathingOf(last);
  };
}
