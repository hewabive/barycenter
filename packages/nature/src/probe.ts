import { CARBON_PER_WATER } from "./carbon.ts";
import { hardOf, shiningGlare } from "./glare.ts";
import { SULFUR_EARTH } from "./heat.ts";
import { kindled } from "./kindling.ts";
import { coredOf, type Lot, lotOf } from "./lots.ts";
import { NITROGEN_PER_CARBON } from "./nitrogen.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  lifeOf,
  SUN_MASS,
  starDawn,
  starHeat,
  YEAR,
  yearOf,
} from "./physics.ts";
import { createRandom } from "./random.ts";
import { recordOf, type Shine } from "./record.ts";
import { shaped } from "./shaped.ts";
import { type Site, STEAM_YEARS } from "./sites.ts";
import type { Physics } from "./types.ts";
import { type Course, detailOf } from "./water.ts";

export interface Probe {
  suns: number;
  age: number;
  light: number;
  earths: number;
  water?: number;
  carbon?: number;
  nitrogen?: number;
  redox?: number;
  iron?: number;
  vigor?: number;
  beyond?: boolean;
  tied?: boolean;
  turn?: number;
  orbit?: number;
  seed?: number;
  detail?: number;
}

const EARTH_LIGHT = 1361;
const EARTH_REDOX = 3.5;
const EARTH_IRON = 0.325;
const WATER = 3e-4;
const STRETCH = 0.01;
const LEAN = 0.4;
const WHOLE_AGE = 3e7 * YEAR;
const WHOLE_LATEST = 1e8 * YEAR;
const CLEAR_AGE = 4e6 * YEAR;
const STAR_SEED = 7;
const LOT_SEED = 11;

function shining(mass: number): (time: number) => Shine {
  const known = new Map<number, Shine>();
  return (time) => {
    const kept = known.get(time);
    if (kept !== undefined) {
      return kept;
    }
    const life = lifeOf(mass, time);
    const heat = starHeat(life.glow, life.radius);
    const made: Shine = {
      glow: life.glow,
      mass: life.mass,
      heat,
      hue: heat,
      hard: hardOf(mass, time, life.glow),
      ultraviolet: () => shiningGlare(mass, time, life.glow),
    };
    known.set(time, made);
    return made;
  };
}

export function probeOf(probe: Probe): Physics {
  const mass = probe.suns * SUN_MASS;
  const born = probe.earths * EARTH_MASS;
  const tied = probe.tied ?? false;
  const beyond = probe.beyond ?? false;
  const turn = tied ? null : (probe.turn ?? DAY);
  const shine = shining(mass);
  const { glow } = shine(probe.age);
  const star = { ...kindled(mass, probe.age, createRandom(probe.seed ?? STAR_SEED)), glow };
  const orbit =
    probe.orbit === undefined
      ? Math.sqrt(glow / (4 * Math.PI * probe.light * EARTH_LIGHT))
      : probe.orbit * ASTRONOMICAL_UNIT;
  const grown = WHOLE_AGE * probe.earths * Math.sqrt(yearOf(orbit, mass + born) / YEAR);
  const year = yearOf(orbit, mass);
  const course: Course = {
    done: Math.min(WHOLE_LATEST, grown),
    airborne: false,
    dawn: starDawn(mass),
    steam: STEAM_YEARS * YEAR,
    clear: CLEAR_AGE * (mass / SUN_MASS) ** -0.5,
  };
  const record = recordOf(shine, [course.dawn], {
    distance: () => orbit,
    stretch: () => STRETCH,
    year: () => year,
    month: null,
    spin: turn === null ? null : () => turn,
    lean: () => LEAN,
    lock: tied ? () => 1 : null,
    kept: false,
    beacons: [],
    swing: null,
  });
  const site: Site = {
    star,
    distance: orbit,
    around: star,
    orbit,
    lent: 0,
    stretch: STRETCH,
    tied,
    detail: detailOf(probe),
    past: null,
    course,
    lean: LEAN,
    record,
  };
  const drawn = lotOf(born, site, createRandom(probe.seed ?? LOT_SEED), tied);
  const delivered = probe.water ?? WATER;
  const cored = beyond ? 0 : coredOf(delivered, born);
  const damp = delivered - cored;
  const lot: Lot = {
    ...drawn,
    gas: 0,
    damp,
    metal: ((probe.iron ?? EARTH_IRON) + cored) / (1 - damp),
    beyond,
    sulfur: SULFUR_EARTH,
    vigor: probe.vigor ?? drawn.vigor,
    blend: { "carbon dioxide": 1 },
    nitrogen: NITROGEN_PER_CARBON * (probe.nitrogen ?? 1),
    carbon: CARBON_PER_WATER * (probe.carbon ?? 1),
    redox: probe.redox ?? EARTH_REDOX,
    free: turn,
    ring: [],
    rim: [],
    breaks: [],
  };
  return shaped(lot, site, 1, 0, null);
}
