import type { Radiants } from "./heat.ts";
import type { Hoard } from "./probe.ts";
import type { Gas } from "./types.ts";

export type Earths = number;
export type Kilograms = number;
export type Degrees = number;
export type Hours = number;
export type Megayears = number;
export type AstronomicalUnits = number;
export type Kilometres = number;
export type Radii = number;

export type Planet =
  | "Mercury"
  | "Venus"
  | "Earth"
  | "Mars"
  | "Jupiter"
  | "Saturn"
  | "Uranus"
  | "Neptune"
  | "Pluto";
export type Moon =
  | "Moon"
  | "Io"
  | "Europa"
  | "Ganymede"
  | "Callisto"
  | "Titan"
  | "Enceladus"
  | "Triton"
  | "Charon";
export type Named = Planet | Moon;
export type SunClass = "slow" | "middle" | "fast";
export type RunName = "R0" | "R1" | "R2" | "R3" | "R4" | "R5" | "R6" | "R7" | "tuned";

export interface Heading {
  around: "Sun";
  reach: AstronomicalUnits;
  stretch: number;
  slant: Degrees;
  node: Degrees;
  perihelion: Degrees;
  longitude: Degrees;
}

export interface Riding {
  around: Planet;
  reach: Kilometres;
  stretch: number;
  slant: Degrees;
  ecliptic?: boolean;
  resonant?: Moon;
  start?: Kilometres;
}

export interface Led {
  around: Planet;
  first: Radii;
  stretch: number;
  slant: Degrees;
  ecliptic?: boolean;
}

export interface Tided {
  first: Hours;
}

export interface Slowed {
  first: Hours;
  by: "Sun";
}

export interface Given {
  earths: Earths;
  iron: number;
  kept?: number;
  parted?: number;
  delivered?: number;
  hoard?: Hoard;
  redox: number;
  vigor: number;
  decay: number;
  radiants?: Radiants;
  gas?: number;
  beyond?: boolean;
  blend?: Partial<Record<Gas, number>>;
  vent?: number;
  keeps?: number;
  lean: Degrees;
  day: Hours | "held" | Tided | Slowed;
  born: Megayears;
  tide?: number;
  path: Heading | Riding | Led;
}

export interface SaturnRing {
  mimases: number;
  at: Megayears;
}

export interface Run {
  sun: SunClass;
  seed: number;
  lockSeed: number;
  spike: boolean;
  resonant: boolean;
  ring: SaturnRing | null;
  bodies: Record<Named, Given>;
}

export const SUN = { suns: 1, age: 4567 };
export const SUN_BIRTH = {
  turn: 4.7e-4,
  cluster: { suns: 2000, density: 0.27, light: 460, passing: 0.5, passer: 0.5 },
};
export const SUN_LUCK: Record<SunClass, number> = { slow: 0.9, middle: 0.5, fast: 0.1 };

const EARTH: Kilograms = 5.97217e24;
const MARS: Kilograms = 0.641691e24;
const VENUS: Kilograms = 4.86731e24;
const OCEAN: Kilograms = 1.4e21;
const VENUS_BAR_CARBON: Kilograms = 1.416e18;
const IMPACT: Megayears = 60;
const WHOLE: Megayears = 4;
const SOLID: Megayears = 10;
const SHRUNK: Megayears = 10;
const REDOX = 3.5;
const VIGOR = 0.7;
const EARTH_WATER: Kilograms = 3.1 * OCEAN;
const EARTH_CARBON: Kilograms = 1.73e20;
const EARTH_NITROGEN: Kilograms = 5.37e18;
const MARS_IRON = 0.24;
const MARS_ROCK = { water: 140, carbon: 32, nitrogen: 1.6 };
const MERCURY_FIRST: Hours = 15;
const NEPTUNE_LOVE = 0.41;
const NEPTUNE_QUALITY = 18000;
const BEYOND_AIR = {
  beyond: true,
  blend: { nitrogen: 1, methane: 0.0447, "carbon dioxide": 0.316, ammonia: 0.00316 },
  vent: 0.562,
  keeps: 0.5,
};

function heldByMars(water: number): Pick<Given, "kept" | "hoard"> {
  const kept = water * (1 - MARS_IRON);
  const share = (kept * MARS) / MARS_ROCK.water;
  return {
    kept,
    hoard: { carbon: share * MARS_ROCK.carbon, nitrogen: share * MARS_ROCK.nitrogen },
  };
}

const MERCURY_SURFACE: Radiants = { uranium: 90e-9, thorium: 155e-9, potassium: 1288e-6 };
const MERCURY_ENRICHED = 3;
const MOON_URANIUM = 25.1e-9;
export const MERCURY_RADIANTS: Radiants = {
  uranium: MERCURY_SURFACE.uranium / MERCURY_ENRICHED,
  thorium: MERCURY_SURFACE.thorium / MERCURY_ENRICHED,
  potassium: MERCURY_SURFACE.potassium / MERCURY_ENRICHED,
};
export const MOON_RADIANTS: Radiants = {
  uranium: MOON_URANIUM,
  thorium: 3.7 * MOON_URANIUM,
  potassium: 2500 * MOON_URANIUM,
};
export const MARS_RADIANTS: Radiants = { uranium: 18e-9, thorium: 68e-9, potassium: 360e-6 };
export const MARS_LEAN_RADIANTS: Radiants = { uranium: 16e-9, thorium: 56e-9, potassium: 305e-6 };

const ROCKY = { redox: REDOX, vigor: VIGOR, decay: 1 };
const ICY = { ...ROCKY, ...BEYOND_AIR, iron: 0.2, lean: 0, day: "held" as const, born: WHOLE };

const R0_BODIES: Record<Named, Given> = {
  Mercury: {
    ...ROCKY,
    radiants: MERCURY_RADIANTS,
    earths: 0.055274,
    iron: 0.7,
    kept: 1e-5,
    lean: 0.034,
    day: { first: MERCURY_FIRST, by: "Sun" },
    born: SOLID,
    path: {
      around: "Sun",
      reach: 0.38709927,
      stretch: 0.20563593,
      slant: 7.00497902,
      node: 48.33076593,
      perihelion: 77.45779628,
      longitude: 252.2503235,
    },
  },
  Venus: {
    ...ROCKY,
    earths: 0.815,
    iron: 0.31,
    kept: EARTH_WATER / EARTH,
    hoard: { carbon: 0.815 * EARTH_CARBON, nitrogen: 0.815 * EARTH_NITROGEN },
    lean: 2.6,
    day: 1843.93,
    born: IMPACT,
    path: {
      around: "Sun",
      reach: 0.72333566,
      stretch: 0.00677672,
      slant: 3.39467605,
      node: 76.67984255,
      perihelion: 131.60246718,
      longitude: 181.9790995,
    },
  },
  Earth: {
    ...ROCKY,
    earths: 1,
    iron: 0.325,
    kept: EARTH_WATER / EARTH,
    hoard: { carbon: EARTH_CARBON, nitrogen: EARTH_NITROGEN },
    lean: 23.44,
    day: { first: 5.2 },
    born: IMPACT,
    path: {
      around: "Sun",
      reach: 1.00000261,
      stretch: 0.01671123,
      slant: 0,
      node: 0,
      perihelion: 102.93768193,
      longitude: 100.46457166,
    },
  },
  Moon: {
    ...ROCKY,
    radiants: MOON_RADIANTS,
    earths: 0.0123,
    iron: 0.015,
    kept: 30e-6 * (1 - 0.015),
    lean: 6.7,
    day: "held",
    born: IMPACT,
    path: { around: "Earth", first: 5, stretch: 0.0554, slant: 5.16, ecliptic: true },
  },
  Mars: {
    ...ROCKY,
    radiants: MARS_RADIANTS,
    earths: 0.10745,
    iron: MARS_IRON,
    ...heldByMars(137e-6),
    redox: 0.5,
    lean: 25.19,
    day: 24.623,
    born: SOLID,
    path: {
      around: "Sun",
      reach: 1.52371034,
      stretch: 0.0933941,
      slant: 1.84969142,
      node: 49.55953891,
      perihelion: -23.94362959,
      longitude: -4.55343205,
    },
  },
  Jupiter: {
    ...ROCKY,
    earths: 317.83,
    iron: 0.25,
    kept: 0.375,
    gas: 0.96,
    beyond: true,
    vigor: 0.6,
    lean: 3.13,
    day: 9.925,
    born: WHOLE,
    path: {
      around: "Sun",
      reach: 5.202887,
      stretch: 0.04838624,
      slant: 1.30439695,
      node: 100.47390909,
      perihelion: 14.72847983,
      longitude: 34.39644051,
    },
  },
  Io: {
    ...ICY,
    earths: 0.014952,
    kept: 0,
    path: {
      around: "Jupiter",
      reach: 421800,
      stretch: 0.004,
      slant: 0,
      resonant: "Europa",
    },
  },
  Europa: {
    ...ICY,
    earths: 0.0080349,
    kept: 0.08,
    path: {
      around: "Jupiter",
      reach: 671100,
      stretch: 0.009,
      slant: 0.5,
      resonant: "Ganymede",
    },
  },
  Ganymede: {
    ...ICY,
    earths: 0.024806,
    kept: 0.45,
    path: { around: "Jupiter", reach: 1070400, stretch: 0.001, slant: 0.2 },
  },
  Callisto: {
    ...ICY,
    earths: 0.018011,
    kept: 0.5,
    parted: 0.18,
    path: { around: "Jupiter", reach: 1882700, stretch: 0.007, slant: 0.3 },
  },
  Saturn: {
    ...ROCKY,
    earths: 95.161,
    iron: 3 / 18,
    kept: 9 / 18,
    gas: 0.82,
    beyond: true,
    vigor: 0.6,
    lean: 26.73,
    day: 10.656,
    born: WHOLE,
    path: {
      around: "Sun",
      reach: 9.53667594,
      stretch: 0.05386179,
      slant: 2.48599187,
      node: 113.66242448,
      perihelion: 92.59887831,
      longitude: 49.95424423,
    },
  },
  Titan: {
    ...ICY,
    earths: 0.022524,
    kept: 0.45,
    path: { around: "Saturn", reach: 1221900, stretch: 0.029, slant: 0.3 },
  },
  Enceladus: {
    ...ICY,
    earths: 1.8089e-5,
    kept: 0.42,
    born: SHRUNK,
    path: { around: "Saturn", reach: 238400, stretch: 0.005, slant: 0 },
  },
  Uranus: {
    ...ROCKY,
    earths: 14.536,
    iron: 0.09,
    kept: 0.65 / 0.9,
    gas: 0.1,
    beyond: true,
    vigor: 0,
    lean: 97.77,
    day: 17.24,
    born: WHOLE,
    path: {
      around: "Sun",
      reach: 19.18916464,
      stretch: 0.04725744,
      slant: 0.77263783,
      node: 74.01692503,
      perihelion: 170.9542763,
      longitude: 313.23810451,
    },
  },
  Neptune: {
    ...ROCKY,
    earths: 17.148,
    iron: 0.09,
    kept: 0.65 / 0.9,
    gas: 0.1,
    beyond: true,
    vigor: 1,
    lean: 28.32,
    day: 16.11,
    tide: NEPTUNE_LOVE / NEPTUNE_QUALITY,
    born: WHOLE,
    path: {
      around: "Sun",
      reach: 30.06992276,
      stretch: 0.00859048,
      slant: 1.77004347,
      node: 131.78422574,
      perihelion: 44.96476227,
      longitude: -55.12002969,
    },
  },
  Triton: {
    ...ICY,
    earths: 0.0035838,
    kept: 0.35,
    path: { around: "Neptune", reach: 354800, stretch: 0, slant: 157.3 },
  },
  Pluto: {
    ...ICY,
    earths: 0.0021809,
    kept: 0.33,
    lean: 119.51,
    path: {
      around: "Sun",
      reach: 39.482,
      stretch: 0.2444,
      slant: 17.16,
      node: 110.30347,
      perihelion: 224.06676,
      longitude: 238.92881,
    },
  },
  Charon: {
    ...ICY,
    earths: 0.00026618,
    kept: 0.33,
    path: { around: "Pluto", reach: 19600, stretch: 0, slant: 0 },
  },
};

const R0: Run = {
  sun: "middle",
  seed: 1,
  lockSeed: 1,
  spike: false,
  resonant: true,
  ring: null,
  bodies: R0_BODIES,
};

const { Mercury, Venus, Earth, Moon, Mars } = R0_BODIES;

const UNCAUGHT_STARTS: Partial<Record<Named, Kilometres>> = {
  Io: 210900,
  Europa: 664273,
  Ganymede: 1068821,
  Callisto: 1882700,
  Titan: 1216830,
  Enceladus: 172544,
};

function startedAt(
  bodies: Record<Named, Given>,
  starts: Partial<Record<Named, Kilometres>>,
): Record<Named, Given> {
  const told = Object.entries(starts).map(([name, start]) => {
    const given = bodies[name as Named];
    return [name, { ...given, path: { ...given.path, start } }];
  });
  return { ...bodies, ...Object.fromEntries(told) };
}

export const RUNS: Record<RunName, Run> = {
  R0,
  R1: {
    ...R0,
    lockSeed: 2,
    sun: "fast",
    bodies: {
      ...R0_BODIES,
      Earth: {
        ...Earth,
        kept: (1.6 * OCEAN) / EARTH,
        hoard: { carbon: 1.2e20, nitrogen: 5.2e18 },
      },
      Venus: {
        ...Venus,
        kept: (0.1 * OCEAN) / VENUS,
        hoard: { carbon: 40 * VENUS_BAR_CARBON, nitrogen: 0.815 * EARTH_NITROGEN },
      },
      Mars: { ...Mars, ...heldByMars(83e-6) },
    },
  },
  R2: {
    ...R0,
    lockSeed: 3,
    bodies: {
      ...R0_BODIES,
      Earth: { ...Earth, kept: (8 * OCEAN) / EARTH, hoard: { carbon: 3.1e20, nitrogen: 8.2e18 } },
      Venus: {
        ...Venus,
        kept: (8 * OCEAN) / EARTH,
        hoard: { carbon: 0.815 * 3.1e20, nitrogen: 0.815 * 8.2e18 },
      },
      Mars: { ...Mars, ...heldByMars(320e-6) },
    },
  },
  R3: {
    ...R0,
    lockSeed: 4,
    sun: "slow",
    seed: 2,
    bodies: {
      ...R0_BODIES,
      Earth: { ...Earth, born: 35 },
      Moon: { ...Moon, born: 35 },
      Venus: { ...Venus, born: 35 },
    },
  },
  R4: {
    ...R0,
    lockSeed: 5,
    sun: "fast",
    seed: 3,
    bodies: {
      ...R0_BODIES,
      Earth: { ...Earth, born: 120 },
      Moon: { ...Moon, born: 120 },
      Venus: {
        ...Venus,
        born: 120,
        kept: (0.5 * OCEAN) / VENUS,
        hoard: { carbon: 130 * VENUS_BAR_CARBON, nitrogen: 0.815 * EARTH_NITROGEN },
      },
    },
  },
  R5: {
    ...R0,
    lockSeed: 6,
    sun: "slow",
    bodies: {
      ...R0_BODIES,
      Venus: {
        ...Venus,
        day: 120,
        kept: (0.1 * OCEAN) / VENUS,
        hoard: { carbon: 90 * VENUS_BAR_CARBON, nitrogen: 0.815 * EARTH_NITROGEN },
      },
    },
  },
  R6: {
    ...R0,
    lockSeed: 7,
    seed: 4,
    bodies: {
      ...R0_BODIES,
      Mercury: { ...Mercury, redox: 1.5 },
      Venus: { ...Venus, redox: 1.5, decay: 0.7 },
      Earth: { ...Earth, redox: 1.5 },
      Moon: { ...Moon, redox: 1.5 },
      Mars: { ...Mars, radiants: MARS_LEAN_RADIANTS, redox: 1.5 },
    },
  },
  R7: {
    ...R0,
    lockSeed: 8,
    seed: 5,
    spike: true,
    resonant: false,
    ring: { mimases: 0.41, at: 4400 },
    bodies: startedAt(R0_BODIES, UNCAUGHT_STARTS),
  },
  tuned: {
    ...R0,
    bodies: {
      ...R0_BODIES,
      Earth: {
        ...ROCKY,
        earths: Earth.earths,
        iron: Earth.iron,
        delivered: (4.12 * OCEAN) / EARTH,
        lean: Earth.lean,
        day: Earth.day,
        born: Earth.born,
        path: Earth.path,
      },
    },
  },
};
