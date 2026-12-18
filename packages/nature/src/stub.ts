import { arranged } from "./arranged.ts";
import { SEA_SALT, zonedClimate } from "./bands.ts";
import { EARTH_DIOXIDE, EARTH_OCEAN } from "./carbon.ts";
import { SULFUR_EARTH } from "./heat.ts";
import { kindled } from "./kindling.ts";
import { reliefOf } from "./landform.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_AIR,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  gravityOf,
  lightAt,
  SUN_MASS,
  stocked,
  swingOf,
  yearOf,
} from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import { EARTH_BED } from "./skeleton.ts";
import { SYSTEM_SALT } from "./system.ts";
import { trimmed } from "./trims.ts";
import type { Body, Physics, StarSystem } from "./types.ts";

const AGE = 4.567 * GIGAYEAR;
const IRON = 0.325;
const NITROGEN = 0.78;
const OXYGEN = 0.21;
const STRETCH = 0.0167;
const LEAN = (23.44 * Math.PI) / 180;
const TURN = 0.99727 * DAY;
const VIGOR = 0.7;
const SHAPE = { frequency: 1.2, warp: 0.5, ridge: 0.45 };

function earthlike(sun: Physics): Physics {
  const distance = ASTRONOMICAL_UNIT * Real.pow(1 - Real.pow(STRETCH, 2), 0.25);
  const light = lightAt(sun.glow, distance);
  const year = yearOf(ASTRONOMICAL_UNIT, sun.mass + EARTH_MASS);
  const pull = gravityOf(EARTH_MASS, EARTH_RADIUS);
  const face = 4 * Math.PI * Real.pow(EARTH_RADIUS, 2);
  const ice = EARTH_OCEAN / EARTH_MASS;
  const { climate, bands, winter, rain } = zonedClimate(
    {
      glow: sun.glow,
      distance,
      pull,
      hue: sun.heat,
      stock: stocked({
        nitrogen: NITROGEN * EARTH_AIR,
        oxygen: OXYGEN * EARTH_AIR,
        "carbon dioxide": EARTH_DIOXIDE,
        water: (EARTH_OCEAN * pull) / face,
      }),
      pool: EARTH_AIR,
      frozen: false,
    },
    {
      sky: { lean: LEAN, stretch: STRETCH, year, day: TURN, facing: false },
      host: light,
      lent: 0,
      fall: 0,
      mass: EARTH_MASS,
      radius: EARTH_RADIUS,
      water: EARTH_OCEAN,
      salt: SEA_SALT * EARTH_OCEAN,
      bed: EARTH_BED,
    },
    null,
    true,
  );
  const calm: Physics = {
    mass: EARTH_MASS,
    radius: EARTH_RADIUS,
    iron: IRON,
    rock: 1 - IRON - ice,
    ice,
    gas: 0,
    lost: 0,
    heat: climate.heat,
    coldest: climate.heat,
    hottest: climate.heat,
    glow: 0,
    light,
    air: climate.air,
    gases: climate.gases,
    life: 1,
    vigor: VIGOR,
    age: AGE,
    orbit: ASTRONOMICAL_UNIT,
    stretch: STRETCH,
    year,
    day: TURN,
    disks: [],
    sulfur: SULFUR_EARTH,
    bands,
    winter,
    ...(rain === null ? {} : { rain }),
  };
  const [coldest, hottest] = swingOf(calm, light, STRETCH, year, climate.dark);
  return { ...calm, coldest, hottest };
}

export const LONE: Omit<Body, "id" | "name" | "seed" | "parent" | "physics" | "relief"> = {
  radius: 0,
  orbit: 0,
  year: 0,
  phase: 0,
  slant: 0,
  node: 0,
  apse: 0,
  tilt: 0,
  swing: 0,
  day: 0,
  disks: [],
  shared: null,
  gathered: null,
  drawn: null,
  swallowed: [],
  freed: null,
  lobe: 0,
  passages: [],
  shell: null,
  slanted: null,
  midplane: null,
  skewed: null,
};

export function createSystem(seed: number): StarSystem {
  const random = createRandom(seed ^ SYSTEM_SALT);
  const ground = Math.floor(random.next() * 0x7fffffff);
  const spots = Math.floor(random.next() * 0x7fffffff);
  const sun = kindled(SUN_MASS, AGE, random);
  const earth = earthlike(sun);
  const star: Body = {
    ...LONE,
    id: 0,
    name: "Sun",
    seed: spots,
    parent: null,
    physics: trimmed(sun),
    relief: reliefOf(sun, spots),
    midplane: { slant: 0, node: 0 },
    skewed: { by: "birth", of: null, lean: 0, born: 0, period: null },
  };
  const home: Body = {
    ...LONE,
    id: 1,
    name: "Home",
    seed: ground,
    parent: star.id,
    physics: trimmed(earth),
    tilt: LEAN,
    relief: reliefOf(earth, ground, SHAPE),
  };
  const { radius, orbit, year, day } = earth;
  return { home: home.id, bodies: arranged([star, home], { radius, orbit, year, day }) };
}
