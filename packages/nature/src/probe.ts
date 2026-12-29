import { CARBON_PER_WATER } from "./carbon.ts";
import { hardOf, ionizingOf, shiningGlare, starSent, windOf } from "./glare.ts";
import { SULFUR_EARTH } from "./heat.ts";
import { bornMarks, kindled } from "./kindling.ts";
import { GAS_BEARING } from "./layout.ts";
import { coredOf, type Lot, lotOf } from "./lots.ts";
import { NITROGEN_PER_CARBON } from "./nitrogen.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  lifeOf,
  litReach,
  SUN_MASS,
  starDawn,
  starHeat,
  YEAR,
  yearOf,
} from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import { recordOf, type Shine } from "./record.ts";
import { shaped } from "./shaped.ts";
import type { Site } from "./sites.ts";
import type { Gas, Living, Physics, Planted, Pull } from "./types.ts";
import { warmedOf } from "./warmed.ts";
import { type Course, detailOf, sentOf } from "./water.ts";

export interface Hoard {
  carbon: number;
  nitrogen: number;
}

export interface Dimmed {
  from: number;
  to: number;
  share: number | ((time: number) => number);
}

export interface Probe {
  suns: number;
  age: number;
  light?: number;
  lent?: number;
  dimmed?: Dimmed;
  ended?: number;
  earths: number;
  water?: number;
  kept?: number;
  carbon?: number;
  nitrogen?: number;
  hoard?: Hoard;
  redox?: number;
  iron?: number;
  vigor?: number;
  decay?: number;
  thorium?: number;
  potassium?: number;
  parted?: number;
  gas?: number;
  beyond?: boolean;
  blend?: Partial<Record<Gas, number>>;
  vent?: number;
  keeps?: number;
  tied?: boolean;
  turn?: number | ((time: number) => number);
  stretch?: number;
  lean?: number;
  orbit?: number;
  born?: number;
  whole?: number;
  clear?: number;
  marked?: boolean;
  luck?: number;
  sulfur?: number;
  silicon?: number;
  origin?: number;
  seed?: number;
  detail?: number;
  pulls?: Pull[];
  laid?: number;
  living?: Living;
  planted?: Planted;
}

const EARTH_LIGHT = 1361;
export const EARTH_REDOX = 3.5;
const EARTH_IRON = 0.325;
const WATER = 3e-4;
const STRETCH = 0.01;
const LEAN = 0.4;
const WHOLE_AGE = 3e7 * YEAR;
const WHOLE_LATEST = 1e8 * YEAR;
const CLEAR_AGE = 4e6 * YEAR;
const STAR_SEED = 7;
const LOT_SEED = 11;

function shining(
  mass: number,
  luck: number | undefined,
  clear: number,
  dimmed: Dimmed | undefined,
  ended: number,
): (time: number) => Shine {
  const known = new Map<number, Shine>();
  return (time) => {
    const kept = known.get(time);
    if (kept !== undefined) {
      return kept;
    }
    const lived = lifeOf(mass, time);
    const gone = time >= ended;
    const dim = dimmed !== undefined && time >= dimmed.from && time < dimmed.to;
    const told = dim ? dimmed.share : 1;
    const share = gone ? 0 : typeof told === "number" ? told : told(time);
    const life = { ...lived, glow: share * lived.glow };
    const heat = starHeat(life.glow, life.radius);
    const made: Shine = {
      glow: life.glow,
      mass: gone ? 0 : life.mass,
      heat,
      hue: heat,
      hard: hardOf(mass, time, life.glow, luck, null, 0, undefined, time < clear),
      ionizing: ionizingOf(mass, time, life.glow, luck, null, 0, undefined, time < clear),
      wind: windOf(mass, time, life.glow, luck, null, 0, undefined, time < clear),
      ultraviolet: () =>
        shiningGlare(mass, time, life.glow, luck, null, 0, undefined, time < clear),
    };
    known.set(time, made);
    return made;
  };
}

function heldOf(probe: Make, water: number): Pick<Lot, "carbon" | "nitrogen" | "uncapped"> {
  const { hoard } = probe;
  if (hoard === undefined) {
    return {
      carbon: CARBON_PER_WATER * (probe.carbon ?? 1),
      nitrogen: NITROGEN_PER_CARBON * (probe.nitrogen ?? 1),
    };
  }
  return {
    carbon: water > 0 ? hoard.carbon / water : 0,
    nitrogen: hoard.carbon > 0 ? hoard.nitrogen / hoard.carbon : 0,
    uncapped: true,
  };
}

function sitedOf(probe: Probe) {
  const mass = probe.suns * SUN_MASS;
  const heft = probe.earths * EARTH_MASS;
  const tied = probe.tied ?? false;
  const gas = probe.gas ?? 0;
  const stretch = probe.stretch ?? STRETCH;
  const lean = probe.lean ?? LEAN;
  const told = probe.turn ?? DAY;
  const turn = tied ? null : typeof told === "number" ? () => told : told;
  const clear = probe.clear ?? CLEAR_AGE * Real.pow(mass / SUN_MASS, -0.5);
  const { dimmed, ended = Number.POSITIVE_INFINITY } = probe;
  const shine = shining(mass, probe.luck, clear, dimmed, ended);
  const { glow } = shine(probe.age);
  const star = { ...kindled(mass, probe.age, createRandom(probe.seed ?? STAR_SEED)), glow };
  const orbit =
    probe.orbit === undefined
      ? Math.sqrt(glow / (4 * Math.PI * (probe.light ?? 1) * EARTH_LIGHT)) / litReach(1, stretch)
      : probe.orbit * ASTRONOMICAL_UNIT;
  const distance = litReach(orbit, stretch);
  const grown = WHOLE_AGE * probe.earths * Math.sqrt(yearOf(orbit, mass + heft) / YEAR);
  const year = yearOf(orbit, mass);
  const lent = probe.lent ?? 0;
  const course: Course = {
    done: probe.born ?? probe.whole ?? Math.min(WHOLE_LATEST, grown),
    ...(probe.born === undefined ? {} : { born: probe.born }),
    airborne: gas >= GAS_BEARING,
    cubed: gas > 0,
    dawn: starDawn(mass),
    melts: true,
    clear,
  };
  const marks = [
    ...(probe.marked === true ? bornMarks(mass) : [course.dawn]),
    ...(dimmed === undefined ? [] : [dimmed.from, dimmed.to]),
  ];
  const record = recordOf(shine, marks, {
    distance: (time) => (time < ended ? distance : Number.POSITIVE_INFINITY),
    stretch: () => stretch,
    year: () => year,
    month: null,
    spin: turn,
    lean: () => lean,
    lock: tied ? () => 1 : null,
    kept: false,
    beacons:
      lent > 0
        ? [{ glow: () => 4 * Math.PI * lent, far: (time) => (time < ended ? 1 : 0), slant: 0 }]
        : [],
    swing: null,
  });
  const site: Site = {
    star,
    distance,
    around: star,
    orbit,
    lent,
    stretch,
    tied,
    detail: detailOf(probe),
    past: null,
    course,
    lean,
    record,
    ...(probe.clear !== undefined
      ? { hard: sentOf(shine, probe.clear) }
      : probe.luck === undefined
        ? {}
        : { hard: starSent(star.mass, probe.luck) }),
  };
  return { site, record, heft, tied, turn };
}

export type Make = Pick<
  Probe,
  | "water"
  | "kept"
  | "carbon"
  | "nitrogen"
  | "hoard"
  | "redox"
  | "iron"
  | "vigor"
  | "decay"
  | "thorium"
  | "potassium"
  | "parted"
  | "gas"
  | "beyond"
  | "blend"
  | "vent"
  | "keeps"
  | "sulfur"
  | "silicon"
  | "origin"
  | "planted"
>;

export function madeOf(heft: number, make: Make): Partial<Lot> {
  const { gas = 0, beyond = false, kept, vigor, vent, keeps, origin, planted } = make;
  const { decay, thorium, potassium, parted } = make;
  const delivered = make.water ?? WATER;
  const cored = beyond || kept !== undefined ? 0 : coredOf(delivered, heft);
  const damp = kept ?? delivered - cored;
  return {
    gas,
    damp,
    metal: damp < 1 ? ((make.iron ?? EARTH_IRON) + cored) / (1 - damp) : 0,
    beyond,
    sulfur: make.sulfur ?? SULFUR_EARTH,
    silicon: make.silicon ?? 0,
    blend: make.blend ?? { "carbon dioxide": 1 },
    ...heldOf(make, (1 - gas) * damp * heft),
    redox: make.redox ?? EARTH_REDOX,
    ...(vigor === undefined ? {} : { vigor }),
    ...(origin === undefined ? {} : { origin }),
    ...(keeps === undefined ? {} : { luck: keeps }),
    ...(vent === undefined ? {} : { vent }),
    ...(decay === undefined ? {} : { decay }),
    ...(thorium === undefined ? {} : { thorium }),
    ...(potassium === undefined ? {} : { potassium }),
    ...(parted === undefined ? {} : { parted }),
    ...(planted === undefined ? {} : { planted }),
  };
}

export function probeOf(probe: Probe): Physics {
  const { site, heft, tied, turn } = sitedOf(probe);
  const { iron: metal = EARTH_IRON, sulfur = SULFUR_EARTH, silicon = 0 } = probe;
  const drawn = lotOf(
    heft,
    site,
    createRandom(probe.seed ?? LOT_SEED),
    tied,
    false,
    undefined,
    undefined,
    { metal, sulfur, silicon },
  );
  const lot: Lot = {
    ...drawn,
    ...madeOf(heft, probe),
    free: turn === null ? null : turn(probe.age),
    ring: [],
    rim: [],
    breaks: [],
  };
  const { pulls } = probe;
  const kneaded =
    pulls === undefined ? site : { ...site, pulls, stretch: probe.laid ?? site.stretch };
  const laid = shaped(lot, kneaded, 1, 0, probe.living ?? null);
  return warmedOf(laid, site.around, undefined, true).physics;
}
