import { letGoOf, startOf, walkedDay, walkedShare } from "./braking.ts";
import { ballHeat, coredHeat } from "./burnt.ts";
import { brownShare, FAINT_UNTIL, faintAt, faintShare } from "./faint.ts";
import { vaporHeat, vaporSent, vaporSlope } from "./iceball.ts";
import { solidusFall, solidusRise, wrapped } from "./interior.ts";
import { lifeIn, mainIn, settledIn, stagesIn } from "./metals.ts";
import { HYDRATE_HELD, hydrateVapor, vaporAt, vaporOf } from "./phases.ts";
import { type Pool, type Pooled, soakedUnder } from "./pool.ts";
import { coverOf, rockBedOf } from "./pour.ts";
import * as Real from "./real.ts";
import {
  keyingOf,
  maybeKeyed,
  putKey,
  putKeyFlag,
  putKeyMade,
  putKeyMaybe,
  putKeys,
  recallOf,
  sealKey,
  startKey,
} from "./recall.ts";
import { bracketedRoot, firstZero, missedAt } from "./solve.ts";
import { amid } from "./spans.ts";
import { dawnShape, mainShape, type Shape, type Star, settlingOf, withinOf } from "./stars.ts";
import {
  type Beneath,
  type Crown,
  type Crusted,
  companyOf,
  deepGround,
  type Floor,
  type Lag,
  letThrough,
  narrowOf,
  reachedUnder,
  swollenSteam,
  warmedGround,
} from "./steam.ts";
import { type Sea, seaAt, seaTakes, swellOf, swollenSea, wetLevel } from "./swell.ts";
import { GASES, type Gas, type Physics } from "./types.ts";
import { activityOf, freezingOf, WATER_CRITICAL, WATER_TRIPLE, waterVapor } from "./vapor.ts";
import { brightWith, iceAlbedo } from "./whiteness.ts";

export const SUN_MASS = 1.989e30;
export const SUN_RADIUS = 6.957e8;
export const SUN_GLOW = 3.828e26;
export const SUN_HEAT = 5772;
export const EARTH_MASS = 5.972e24;
export const EARTH_RADIUS = 6.371e6;
export const EARTH_FACE = 4 * Math.PI * Real.pow(EARTH_RADIUS, 2);
export const EARTH_AIR = 101325;
export const EARTH_GRAVITY = 9.81;
export const JUPITER_MASS = 1.898e27;
export const ASTRONOMICAL_UNIT = 1.496e11;
export const HOUR = 3600;
export const DAY = 86400;
export const YEAR = 3.156e7;
export const EARTH_SEA = 0.7134;
export const EARTH_MELT = 8.9e13 / YEAR;
export const GIGAYEAR = 1e9 * YEAR;
export const READ_MOST = 13 * GIGAYEAR;
export const STAR_LEAST = 0.075 * SUN_MASS;
export const BROWN_LEAST = 13 * JUPITER_MASS;
export const BURST_LEAST = 8 * SUN_MASS;
export const HOLE_LEAST = 20 * SUN_MASS;
export const ROCK_MELT = 1400;

export const GRAVITY = 6.674e-11;
export const LIGHT_SPEED = 2.998e8;
const FROST_LINE = 2.7 * ASTRONOMICAL_UNIT;
export const RADIATION = 5.67e-8;
export const SKY_HEAT = 2.72548;
const SKY_FOURTH = Real.pow(SKY_HEAT, 4);
const HOLD_LEAST = 0.02;
export const STAR_SPIN = 8 / 27;
export const BOLTZMANN = 1.381e-23;
export const DALTON = 1.661e-27;
export const GAS_WEIGHT = 2.34;
const GAS_FROM = 3;
const GAS_FULL = 300;
const GAS_MOST = 0.95;
export const ROUND_ROCK = 3e5;
export const ROUND_ICE = 2e5;
const SPAN_FIT = [1315, 2498.6, 160.75, 0.035266, 0.34263];
const SPAN_HOOK = [19.118, 4.9038, 0.047358, 1.3631, 0.8074];
const SPAN_SHARE = 0.95;
const DAWN = [4e7 * YEAR, 1.4, 2.5];
const DAWN_TRACKED = 1.4;
const DAWN_LEAST = 1e5 * YEAR;
const DAWN_SWELL = 0.55;
const DAWN_HEAT = [4300, 0.16];
const DAWN_WARMING = 1.175;
const DAWN_HEAVY = 1.5;
const HERBIG_HEAT = 7000;
const GLOW_LIGHT = [
  [2.028, -0.976],
  [4.572, -0.102],
  [5.743, 0],
];
const GLOW_HEAVY = [
  [5.743, 0],
  [4.329, 0.01],
  [3.967, 0.093],
  [2.865, 1.105],
];
const SUBDWARF_MASS = 2;
const BRIGHT_MASS = 20;
const BRIGHT_POWER = 2.3;
const DWARF_RADIUS = [0.438, 0.479, 0.075];
const RED_RADIUS = [-0.1297, 1.0718, 0.0135];
const DWARF_HEAT = [-0.17, 0.888, 3.671];
const TURN_SHARE = [0.08, 1.5, 0.005];
const CLIMB_SHARE = [0.06, 2];
const CORE_SPAN = [0.13 * GIGAYEAR, 0.15];
const LAST_SHARE = 0.15;
const TURN_GLOW = [95.11033, 4.597479, 31.13458, 9.301992, 10.07963, 39.10862, 4.637345, 6.682518];
const FLASH_MASS = [1.995, 15];
const FLASH_GLOW = [2751.631, -0.03820831];
const QUIET_GLOW = [11486.22, 734.8793, 84.99536];
const QUIET_MASS = [2, 2.5];
const CLIMB_MOST = [12.5, 13.5];
const CLUMP_GLOW = [54.96045, 1.832694, 121.1104, 1.6479];
const CLUMP_BARE = [15262, 29.54, 31.18, 0.0469];
const CLUMP_PACE = 2;
const CORE_GLOW = [48.70031, 3.629118, 323.6427, 0.4837614];
const LAST_FROM = [162.6062, 0.3336833];
const LAST_QUIET = [42547.4, 926.8325, 2.474401, 400.7733];
const LAST_GLOW = [4000, 1.2];
const CLIMB_PACE = 3;
const GIANT_RADIUS = [0.9960283, 0.2561062, 1.157338, 0.4022765, 0.397, 0.3827, 0.755];
const GIANT_HEAT = [2800, 0.08];
const GIANT_CORE = [3e4, 500, 1.75e4, 0.6];
const GIANT_STEEP = [6, 3];
const LOOP_MASS = [1.8, 4];
const LOOP_WARM = [1.06, 0.4, 1.5, 20];
const HEAVY_MASS = [8, 12];
const BLUE_MASS = [22, 40];
const RED_MASS = [25, 45];
const RED_LEAST = 0.25;
const BARED_MASS = [25, 35];
const BARED_SHARE = 0.55;
const BARED_RADIUS = [2, 10, 0.6];
const SETTLING = 0.3;
const EMBER_MASS = [0.394, 0.109];
const CORE_LIGHT = [5.37, 0.975, 0.18, 0.5, 0.06, -1];
const CORE_HEAVY = [0.098, 1.35];
const EMBER_RADIUS = [0.0127, 1.44];
const EMBER_COOLING = [8.8e6 * YEAR, 1.4, 3e5 * YEAR];
const EMBER_DAY = [0.25, 2];
const PULSAR_MASS = [1.17, 0.0692];
const PULSAR_RADIUS = 11500;
const PULSAR_HEAT = [1.6e6, 100 * YEAR, 1 / 12, 6e5 * YEAR];
const PULSAR_DAY = [0.04, 0.52];
const HOLE_SHARE = 0.3;
const HOLE_HEAT = 6.17e-8;
const HOLE_SPIN = [0.1, 0.88];
export const DENSE_STAR = [1e7, 1e13];
const STAR_SIZES = [0.7, 1.3, 3];
const SUN_AGE = 4.57 * GIGAYEAR;
const HELD_SHELL = 0.02;
const SUN_ROSSBY = 2;
const SPIN_PACE = [0.5, 0.62];
const SPIN_TURN = 0.67 * GIGAYEAR;
const SPIN_LATE = 0.8;
const SPIN_STALL = 0.36;
const SPIN_COOL = 2.85;
const SPIN_DOWN = [5.9, 15.4, 0.1, 4.4];
const SPIN_FAST = [0.12, 1.5, 0.1];
const SPIN_SLOW = [1, 0.25, 0.383];
const HOT_FROM = [1.7, 2];
const HOT_SPEEDS = [
  {
    suns: 1.8,
    tenths: [0.176, 0.281, 0.331, 0.371, 0.408, 0.444, 0.481, 0.523, 0.573, 0.646, 0.874],
  },
  {
    suns: 2.1,
    tenths: [0.17, 0.284, 0.339, 0.383, 0.423, 0.463, 0.504, 0.55, 0.605, 0.685, 0.935],
  },
  {
    suns: 3,
    tenths: [0.045, 0.283, 0.381, 0.454, 0.516, 0.573, 0.628, 0.683, 0.742, 0.809, 0.911],
  },
  { suns: 5.7, tenths: [0.01, 0.146, 0.248, 0.332, 0.407, 0.478, 0.548, 0.621, 0.7, 0.796, 0.955] },
  { suns: 9, tenths: [0.004, 0.055, 0.11, 0.166, 0.222, 0.28, 0.339, 0.402, 0.469, 0.546, 0.656] },
];
const SPIN_YOUNGEST = 1e4 * YEAR;
const SPIN_OLDEST = 1e11 * YEAR;
const SPIN_ROUNDS = 48;
const STAR_TURNING = 0.07;
const COOLING_HEAT = 107;
export const CONTRACTING_HEAT = 2618;
export const COOLING_AGE = 4.5 * GIGAYEAR;
const COOLING_PACE = 0.3;
const RAINY_PACE = 0.267;
export const RAINY_MASS = [0.1, 0.3, 1];
const CONVECTIVE_BINDING = 3 / 7;
const FORMED_LIGHT = [1.2e-5 * SUN_GLOW, 1.3];
const FORMED_SMALL = [42 * 3.35e17, 10 * EARTH_MASS, 2.1];
const TRACKED_MASS = [1, 2.5];
const BURNT_MASS = [20, 23];
const COOLING_LIGHT = 0.25;
const COOLING_HEAVY = 0.468;
const DUST_HEAT = [1300, 2200];
const SEEN_WAVES = [0.38e-6, 0.78e-6];
const SEEN_STEPS = 80;
const SEEN_PEAK = [1.019, 0.559e-6, 285.4e12];
const FIRST_RADIATION = 3.7418e-16;
export const LUMENS = 683;
const SEEN_ALBEDO = 0.3;
export const SECOND_RADIATION = 0.014388;
const LIGHT_POWER = 0.1;
const GLARE_POWER = 0.3;
const LIGHT_MOST = 1.35;
const FILL_LIGHT = 0.025;
const DUST_POWER = 0.2;
const DUST_MOST = 3;
const GLOW_FROM = [650, 900];
export const SKY_LIGHT = 3e-7;
const GAS_STORE = 14300;
const AIR_STORE = 1000;
export const WATER_STORE = 4.2e6;
export const SEA_DEPTH = 50;
export const ROCK_STORE = 2e6;
export const ROCK_CREEP = 1e-6;
const OPEN_WAVES = [0.7e-6, 1.5e-6];
const OPEN_CLOSED = [4.5e5, 2];
const OPEN_TURNS = 40;
const OPEN_CLOSE = 1e-10;
const ESCAPE_MARGIN = 6;
export const LOOSE_GRIP = 0.8;
const EXOBASE = 1000;
const WIND_SPAN = 1e9 * YEAR;
const WIND_UNBOUND = 2;
const VAPOR_THINNED = 0.01;
export const MELTING = 273;
export const ICE_DENSE = 930;
export const ICE_CONDUCT = 651;
export const THICK_AIR = 1000;
export const TRACE_AIR = 1;
export const ADSORBED_POWER = 0.275;
const SEA_ROUNDING = 1e-4;
const LIGHT_TAKEN = 3e-21;
const FLED_AIR_PART = 0.1;
const FLED_GAS_PART = 0.2;
const LIT_SOON = 1 / 16;
const LIT_LONGER = 1.5;
const LIT_HOURS = 8;
const FLED_GAS_LEAST = 1e-3;
const FLED_TRACE = 1e-9;
const FLED_REST_LEAST = 1e-9;
const FLED_EDGE_NEAR = 1e-6;
const FLED_PARTS_MOST = 400;
export const DAMP_LEAST = 1e-5;
export const ICY_SHARE = 0.1;
export const ICE_HEAT = 160;
const EARTH_OCEAN = 1.4e21;
const HELD_ROUNDED = 1e-3;
const EARTH_BASINS = 1.335e18;
export const POURED_DENSE = EARTH_OCEAN / EARTH_BASINS;
export const HYPSOMETRY = [
  [-10804, 1],
  [-7616, 0.99957],
  [-6346, 0.99794],
  [-6162, 0.99646],
  [-6026, 0.99341],
  [-5898, 0.98776],
  [-5768, 0.97901],
  [-5652, 0.96827],
  [-5526, 0.95285],
  [-5422, 0.93685],
  [-5292, 0.91322],
  [-5178, 0.8903],
  [-4682, 0.78134],
  [-4512, 0.74274],
  [-4222, 0.67331],
  [-3974, 0.62023],
  [-3744, 0.57472],
  [-3566, 0.54266],
  [-3388, 0.51452],
  [-3198, 0.48851],
  [-2996, 0.46643],
  [-2758, 0.44579],
  [-2576, 0.43337],
  [-2336, 0.42028],
  [-1994, 0.4052],
  [-1686, 0.39403],
  [-552, 0.3617],
  [-344, 0.35278],
  [-200, 0.34357],
  [-114, 0.33333],
  [-54, 0.3188],
  [-6, 0.29583],
  [6, 0.28654],
  [18, 0.28084],
  [156, 0.22428],
  [184, 0.21408],
  [348, 0.16423],
  [424, 0.14465],
  [488, 0.13081],
  [616, 0.11043],
  [768, 0.094],
  [1118, 0.06605],
  [1308, 0.05398],
  [1646, 0.04044],
  [2178, 0.02792],
  [3138, 0.01258],
  [3768, 0.00629],
  [5402, 0.00035],
  [8334, 0],
];
export const EARTH_LAYER = EARTH_BASINS / EARTH_FACE;
export const HALF_BASINS = EARTH_LAYER / 2;
const WHOLE_ICE = 0.999;
const MOSTLY_ICE = 0.5;
const HUMIDITY: Partial<Record<Gas, number>> = { water: 0.6, methane: 0.515 };
const SEA_VAPOR: [boiling: number, latent: number] = [373.15, 4890];
const CLIMATE_ROUNDS = 400;
const CLIMATE_EXACT = 1e-8;
const CLIMATE_LEAP = 2;
const XUV_END = 1e10 * YEAR;
const STEP_INSIDE = 1 - 1e-6;
const POUR_CLOSE = 1e-4;
const POUR_HALVINGS = 8;
const XUV_STEPS = 8;
export const XUV_SHARE = 0.1;
const SHORE = 0.0215;
const SHORE_POWER = 4;
const SHORE_SLOW_POWER = 2.4;
const SHORE_COOLED = 5.5;
const SHORE_COOLED_POWER = 0.6;
const WORN_ESCAPE = 5.03e3;
const SHORE_UNCOOLED: [slow: number, fast: number] = [WORN_ESCAPE, 24.1e3];
const RECOMBINED = 4.3e25;
const RECOMBINED_CARBON = 0.02;
const RECOMBINING: [energy: number, share: number][] = [
  [6.96, 0.22],
  [5.0, 0.42],
  [3.02, 0.31],
  [0.8, 0.05],
];
const ELECTRON_VOLT = 1.602e-19;
const MARS_RADIUS = 3.3895e6;
const MARS_ORBIT = 1.524 * ASTRONOMICAL_UNIT;
const RUNAWAY_AIR = 1e5;
const RUNAWAY_LIGHT = 4 * 400;
const RUNAWAY_DECADE = 4 * 50;
const RUNAWAY_STEAM = 4 * 350 * (275.5 / 287.8);
const RUNAWAY_EARTH: [light: number, carbon: number] = [4 * 375, 37.6];
const RUNAWAY_HUMP: [scale: number, fall: number] = [0.27, 0.114];
const RUNAWAY_HEATS = [2600, 10000];
const RUNAWAY_FROM = 5780;
const RUNAWAY_HUE = [1.1105, 1.1921e-4, 9.5932e-9, -2.6189e-12, 1.371e-16];
const ROCKY_PULL = 0.7;
const CONDENSING_FROM = 2300;
const CONDENSING_STEP = 100;
const CONDENSING = [
  0.772, 0.774, 0.777, 0.779, 0.782, 0.784, 0.787, 0.79, 0.793, 0.796, 0.799, 0.803, 0.806, 0.81,
  0.814, 0.817, 0.82, 0.824, 0.828, 0.832, 0.838, 0.843, 0.849, 0.856, 0.863, 0.871, 0.879, 0.888,
  0.896, 0.904, 0.911, 0.919, 0.927, 0.935, 0.943, 0.951, 0.959, 0.968, 0.976, 0.984, 0.992, 1,
  1.008,
];
export const CRITICAL = 647;
const STEAMY_AIR = 300;
export const BRIGHT_AIR = 0.3;
const BRIGHT_MOST = 0.95;
const SLOPE_STEP = 0.5;
const LIGHT_STEP = 0.01;
const NONE = new Float64Array(0);
const SENT_AT = [
  0.05, 0.1, 0.2, 0.35, 0.5, 0.6, 0.68, 0.76, 0.83, 0.89, 0.95, 1, 1.05, 1.11, 1.18, 1.27, 1.4,
];
const BRIGHT_DECK = 0.76;
const ICED_ROUNDS = 4;
export const BRIGHT_ROCK = 0.12;
const BRIGHT_DUST = 0.25;
const BRIGHT_GAS = [0.32, 0.5];
const BRIGHT_GAS_MASS = [16 * EARTH_MASS, JUPITER_MASS];
const SUN_HYDROGEN = 0.86;
const RICH_JUPITER = 2.4;
const RICH_POWER = -1.11;
const RICH_MOST = 200;

export const WEIGHTS: Record<Gas, number> = {
  hydrogen: 2,
  helium: 4,
  methane: 16,
  ammonia: 17,
  water: 18,
  nitrogen: 28,
  oxygen: 32,
  "carbon dioxide": 44,
};

const LINES: Partial<Record<Gas, [gain: number, power: number]>> = {
  methane: [0.96, 0.3],
  ammonia: [3, 0.3],
  water: [2.31, 0.3],
};
const HYDROGEN_PAIRED: [gain: number, power: number] = [6.56, 1.16];

const SCATTERING: Record<Gas, number> = {
  hydrogen: 2.8e-5,
  helium: 9.1e-7,
  methane: 4.82e-5,
  ammonia: 2.9e-5,
  water: 1.02e-5,
  nitrogen: 9.96e-6,
  oxygen: 7.6e-6,
  "carbon dioxide": 1.593e-5,
};
const SCATTERED_EARTH = 0.097;
const SCATTER_CURVE = [1.2434, 0.9323, 9.0752, 0.3871];
const SCATTER_HUE: [heat: number, power: number, most: number] = [5800, 6.41, 7200];
const SCATTER_KEPT = 0.969;
const SCATTER_SOAKED: [heat: number, power: number] = [3147, 5.91];
const STEAM_SOAKED = 3.62;
const CARBON_SOAKED: [gain: number, heat: number, most: number, power: number] = [
  0.04, 273, 730, 2.8,
];
const WIDENED = 8;
const STEAM_VEIL = [7e3, 0.58];
const DECK_AIR = [5.5, 6.5];
const DECK_TOP = 1e5;
const DECK_HEAT = [450, 550];

const CARBON = GASES.indexOf("carbon dioxide");
const WATER = GASES.indexOf("water");
const NITROGEN = GASES.indexOf("nitrogen");
const HYDROGEN = GASES.indexOf("hydrogen");
const OXYGEN = GASES.indexOf("oxygen");
const GAS_COUNT = GASES.length;
export const HEAVY = GASES.map((gas) => gas !== "hydrogen" && gas !== "helium" && gas !== "water");
export const WEIGHT_LIST = GASES.map((gas) => WEIGHTS[gas]);
const CLIMATES_KEPT = 4096;
const climates = recallOf<Climate>(CLIMATES_KEPT);
const HUMIDITIES = GASES.map((gas) => HUMIDITY[gas] ?? 1);
const THAWING_VAPOR = HUMIDITIES[WATER] * vaporAt(WATER, WATER_TRIPLE[0]);
const LINED = GASES.map((gas) => LINES[gas] ?? null);
const LINED_GAIN = LINED.map((lines) => (lines === null ? 0 : lines[0]));
const LINED_POWER = LINED.map((lines) => (lines === null ? 0 : lines[1]));
const SCATTERS = GASES.map((gas) => SCATTERING[gas]);
export const SENT_BACK = 0.5;
const CARBON_ONSET = 8.6e-6;
const CARBON_LOG = 0.0536;
const CARBON_THICK: [gain: number, power: number] = [1.38, 0.5501];
const CARBON_FROST = 180;
const CARBON_WET: [gain: number, power: number, highest: number] = [80, 0.7, 265];
const CROWDED = 3;
const NITROGEN_PAIRED = [0.0362, 2.087, 1.438, 5.405, 0.954];
const OXYGEN_HELD = [5.13e-6, 8.7e-6, 9];
const OXYGEN_HIDDEN = [0.05, 0.6];
const OXYGEN_TAKEN = [0.34e-6, 1.4e-6, 0.456, 3.6, 1.4];
export const EARTH_OXYGEN = 21230;
export const BAR = 1e5;

export type Trace = "methane" | "ammonia" | "sulfide" | "water";

const SUN_TRACES: Record<Trace, number> = {
  methane: 5e-4,
  ammonia: 1.4e-4,
  sulfide: 2.5e-5,
  water: 1e-3,
};
const SULFIDE_VAPOR = [12.98, 2707];
const SALT_VAPOR = [14.82, 4705];

export interface Climate {
  air: number;
  gases: number[];
  heat: number;
  dark: number;
  bright?: number;
  slope?: number;
  sent?: Sent;
  passed: number;
  radiant?: number;
  swollen?: true;
  trace?: number[];
}

export interface Sent {
  light: (heat: number) => number;
  slope: (heat: number) => number;
}

export interface Shown {
  lamps: number[];
  sky: number;
  glow: number;
}

export interface Volatiles {
  glow: number;
  distance: number;
  pull: number;
  hue: number;
  stock: number[];
  pool: number;
  frozen: boolean;
  risen?: number;
  iced?: number;
  flow?: number;
  hint?: number;
  cold?: number;
  wet?: number | null | undefined;
  sunk?: number;
  rise?: number;
  rimed?: number;
  shine?: number;
  shift?: number;
  brine?: Brine;
  salt?: number;
  exact?: number;
  deck?: number;
  slow?: number;
  boil?: number;
  well?: number;
  beneath?: Beneath;
  lag?: Lag;
  laid?: boolean;
  leaving?: boolean;
  left?: number;
  open?: boolean;
}

export interface Brine {
  pool?: Pool;
  total: number;
  bound: number;
}

export interface Tipping {
  air: number;
  carbon: number;
  moles: number;
  pull: number;
  well: number;
  hue: number;
  deck: number;
  slow: number;
  water?: number;
}
const ROCHE = 2.44;

export function smooth(from: number, to: number, value: number): number {
  const share = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return share * share * (3 - 2 * share);
}

type Lit = Pick<Life, "radius" | "glow">;

function handed(from: number, to: number, share: number): number {
  return share === 1 ? to : from * Real.pow(to / from, share);
}

function trackedAt(mass: number, age: number): Lit {
  const { radius, glow } = faintAt(mass / SUN_MASS, Math.max(age, DAWN_LEAST) / YEAR);
  return { radius: SUN_RADIUS * Real.pow(10, radius), glow: SUN_GLOW * Real.pow(10, glow) };
}

function faintOr(mass: number, age: number, fitted: Lit): Lit {
  const share = faintShare(mass / SUN_MASS);
  if (share === 0) {
    return fitted;
  }
  const { radius, glow } = trackedAt(mass, age);
  return {
    radius: handed(fitted.radius, radius, share),
    glow: handed(fitted.glow, glow, share),
  };
}

function starLit(mass: number): Lit {
  return faintOr(mass, SUN_AGE, { radius: fittedRadius(mass), glow: fittedGlow(mass) });
}

export function starGlow(mass: number): number {
  return starLit(mass).glow;
}

export function starRadius(mass: number): number {
  return starLit(mass).radius;
}

function fittedGlow(mass: number): number {
  const suns = mass / SUN_MASS;
  const heavy = Math.min(suns, BRIGHT_MASS);
  const fit = ([slope, base]: number[]) => slope * Real.log10(heavy) + base;
  const power = suns < 1 ? Math.max(...GLOW_LIGHT.map(fit)) : Math.min(...GLOW_HEAVY.map(fit));
  return SUN_GLOW * Real.pow(10, power) * Real.pow(suns / heavy, BRIGHT_POWER);
}

function fittedRadius(mass: number): number {
  const suns = mass / SUN_MASS;
  const [square, plain, rest] = DWARF_RADIUS;
  const fitted = (square * Real.pow(suns, 2) + plain * suns + rest) / (square + plain + rest);
  if (suns <= 1) {
    const [bend, slope, base] = RED_RADIUS;
    return SUN_RADIUS * Math.max(fitted, bend * Real.pow(suns, 2) + slope * suns + base);
  }
  const [curve, slope, base] = DWARF_HEAT;
  const log = Real.log10(suns);
  const heat = Real.pow(10, curve * Real.pow(log, 2) + slope * log + base);
  const hot = Math.sqrt(fittedGlow(mass) / SUN_GLOW) * Real.pow(SUN_HEAT / heat, 2);
  return SUN_RADIUS * Math.min(fitted, hot);
}

export function starHeat(glow: number, radius: number): number {
  return (SUN_HEAT * Real.pow(glow / SUN_GLOW, 0.25)) / Math.sqrt(radius / SUN_RADIUS);
}

const SPANS_KEPT = 4096;
const spans = new Map<number, number>();

export function starSpan(mass: number): number {
  if (!(mass > 0)) {
    return spanOf(mass);
  }
  const known = spans.get(mass);
  if (known !== undefined) {
    return known;
  }
  const span = spanOf(mass);
  if (spans.size >= SPANS_KEPT) {
    spans.clear();
  }
  spans.set(mass, span);
  return span;
}

function spanOf(mass: number): number {
  const suns = mass / SUN_MASS;
  const [base, quartic, steep, low, high] = SPAN_FIT;
  const giant =
    (base + quartic * Real.pow(suns, 4) + steep * Real.pow(suns, 5.5) + Real.pow(suns, 7)) /
    (low * Real.pow(suns, 2) + high * Real.pow(suns, 7));
  const [early, fall, floor, lean, bend] = SPAN_HOOK;
  const hook =
    1 - 0.01 * Math.max(early / Real.pow(suns, fall), floor + lean / Real.pow(suns, bend));
  return 1e6 * YEAR * giant * Math.max(SPAN_SHARE, hook);
}

export function starDawn(mass: number): number {
  const suns = mass / SUN_MASS;
  return suns > DAWN_TRACKED
    ? settlingOf(mass)
    : DAWN[0] * Real.pow(suns, -(suns < 1 ? DAWN[1] : DAWN[2]));
}

export interface Life {
  mass: number;
  radius: number;
  glow: number;
  swell: number;
  peak: number;
  spent: number;
}

export interface Settled {
  dawn: number;
  span: number;
  main: number;
  at: number;
  radius: number;
  glow: number;
  heat: number;
  fitted: Lit;
  shape: Shape;
}

const SETTLED_KEPT = 4096;
const settleds = new Map<number, Settled>();
let sunShare = Number.NaN;

export function settledOf(born: number): Settled {
  const known = settleds.get(born);
  if (known !== undefined) {
    return known;
  }
  const dawn = starDawn(born);
  const span = starSpan(born) - dawn;
  if (Number.isNaN(sunShare)) {
    const sunDawn = starDawn(SUN_MASS);
    sunShare = (SUN_AGE - sunDawn) / (starSpan(SUN_MASS) - sunDawn);
  }
  const share = Math.min(sunShare, (SUN_AGE - dawn) / span);
  const fitted = { radius: fittedRadius(born), glow: fittedGlow(born) };
  const { radius, glow } = faintOr(born, SUN_AGE, fitted);
  const settled = {
    dawn,
    span,
    main: starSpan(born),
    at: dawn + share * span,
    radius,
    glow,
    heat: starHeat(glow, radius),
    fitted,
    shape: mainShape(born, share),
  };
  if (settleds.size >= SETTLED_KEPT) {
    settleds.clear();
  }
  settleds.set(born, settled);
  return settled;
}

type Grown = Pick<Life, "radius" | "glow" | "swell" | "peak">;

function fittedMain(born: number, age: number): Grown {
  const { dawn, span, fitted, shape } = settledOf(born);
  const { radius, glow } = fitted;
  const now = mainShape(born, (age - dawn) / span);
  return {
    radius: radius * Real.pow(10, now.radius - shape.radius),
    glow: glow * Real.pow(10, now.glow - shape.glow),
    swell: radius * Real.pow(10, now.widest - shape.radius),
    peak: glow * Real.pow(10, now.brightest - shape.glow),
  };
}

export function mainOf(born: number, age: number): Grown {
  const fitted = fittedMain(born, age);
  const share = faintShare(born / SUN_MASS);
  if (share === 0) {
    return fitted;
  }
  const { dawn, span } = settledOf(born);
  const last = FAINT_UNTIL * YEAR;
  const [ended, now] = [Math.min(age, last), age].map((time) =>
    mainShape(born, (time - dawn) / span),
  );
  const first = faintOr(born, dawn, fittedMain(born, dawn));
  const own = faintOr(born, Math.max(age, dawn), fitted);
  const radius = own.radius * Real.pow(10, share * (now.radius - ended.radius));
  const glow = own.glow * Real.pow(10, share * (now.glow - ended.glow));
  return {
    radius,
    glow,
    swell: Math.max(first.radius, (radius * fitted.swell) / fitted.radius),
    peak: Math.max(first.glow, (glow * fitted.peak) / fitted.glow),
  };
}

const STAGES_KEPT = 4096;
const stagings = new Map<number, number[]>();

function stagesOf(mass: number): number[] {
  if (!(mass > 0)) {
    return stagingOf(mass);
  }
  const known = stagings.get(mass);
  if (known !== undefined) {
    return known;
  }
  const stages = stagingOf(mass);
  if (stagings.size >= STAGES_KEPT) {
    stagings.clear();
  }
  stagings.set(mass, stages);
  return stages;
}

function stagingOf(mass: number): number[] {
  const suns = mass / SUN_MASS;
  const main = starSpan(mass);
  const turn =
    main * Math.max(TURN_SHARE[2], Math.min(1, Real.pow(suns, -TURN_SHARE[1])) * TURN_SHARE[0]);
  const climb = main * CLIMB_SHARE[0] * Math.min(1, Real.pow(suns, -CLIMB_SHARE[1]));
  const core = Math.min(CORE_SPAN[0], CORE_SPAN[1] * main);
  return [main, turn, climb, core, LAST_SHARE * core];
}

export function starLife(mass: number): number {
  return stagesOf(mass).reduce((sum, stage) => sum + stage, 0);
}

export function starStages(mass: number): number[] {
  let end = 0;
  return stagesOf(mass).map((stage) => {
    end += stage;
    return end;
  });
}

export function holeRadius(mass: number): number {
  return (2 * GRAVITY * mass) / Real.pow(LIGHT_SPEED, 2);
}

export type Ending = "dwarf" | "pulsar" | "hole" | "core";

type Left = Pick<Life, "mass" | "radius" | "glow">;

export function emberRadius(mass: number): number {
  const left = Math.min(mass / SUN_MASS, 0.999 * EMBER_RADIUS[1]);
  const squeezed = Math.sqrt(1 - Real.pow(left / EMBER_RADIUS[1], 4 / 3));
  return SUN_RADIUS * EMBER_RADIUS[0] * squeezed * Real.pow(left, -1 / 3);
}

export function dwarfOf(mass: number, spent: number): Left {
  const left = Math.min(mass / SUN_MASS, 0.999 * EMBER_RADIUS[1]);
  const cooled = Real.pow(EMBER_COOLING[0] / (spent + EMBER_COOLING[2]), EMBER_COOLING[1]);
  return { mass, radius: emberRadius(mass), glow: SUN_GLOW * left * cooled };
}

export function dwarfSpent(mass: number, glow: number): number {
  const left = Math.min(mass / SUN_MASS, 0.999 * EMBER_RADIUS[1]);
  const [pace, power, first] = EMBER_COOLING;
  return Math.max(0, pace / Real.pow(glow / (SUN_GLOW * left), 1 / power) - first);
}

export const PULSAR_SLOWING = 1.95e-14;

export function pulsarOf(mass: number, spent: number): Left {
  const [warm, early, slope, late] = PULSAR_HEAT;
  const heat = (warm * Real.pow(1 + spent / early, -slope)) / (1 + spent / late);
  return { mass, radius: PULSAR_RADIUS, glow: glowOf(PULSAR_RADIUS, heat) };
}

export function holeOf(mass: number): Left {
  const radius = holeRadius(mass);
  return { mass, radius, glow: glowOf(radius, (HOLE_HEAT * SUN_MASS) / mass) };
}

export function endingOf(born: number): Ending {
  return born >= HOLE_LEAST ? "hole" : born >= BURST_LEAST ? "pulsar" : "dwarf";
}

export function relicOf(born: number): number {
  const suns = born / SUN_MASS;
  if (born >= HOLE_LEAST) {
    return HOLE_SHARE * born;
  }
  if (born >= BURST_LEAST) {
    return SUN_MASS * (PULSAR_MASS[0] + PULSAR_MASS[1] * (suns - BURST_LEAST / SUN_MASS));
  }
  return Math.min(born, SUN_MASS * (EMBER_MASS[0] + EMBER_MASS[1] * suns));
}

export function emberOf(ending: Ending, mass: number, spent: number): Left {
  return ending === "hole"
    ? holeOf(mass)
    : ending === "pulsar"
      ? pulsarOf(mass, spent)
      : dwarfOf(mass, spent);
}

export function bareRadius(mass: number): number {
  return (
    SUN_RADIUS * BARED_RADIUS[0] * Real.pow(mass / (BARED_RADIUS[1] * SUN_MASS), BARED_RADIUS[2])
  );
}

function acrossFlash(
  suns: number,
  [scale, lean]: number[],
  quiet: (suns: number) => number,
): number {
  const [edge, steep] = FLASH_MASS;
  if (suns >= edge) {
    return quiet(suns);
  }
  const meet = quiet(edge);
  const bend = (scale * Real.pow(edge, lean) - meet) / meet;
  return (scale * Real.pow(suns, lean)) / (1 + bend * Real.exp(steep * (suns - edge)));
}

function baseGlow(suns: number): number {
  const [first, firstPower, second, secondPower, floor, third, thirdPower, lastPower] = TURN_GLOW;
  return (
    (first * Real.pow(suns, firstPower) + second * Real.pow(suns, secondPower)) /
    (floor + third * Real.pow(suns, thirdPower) + Real.pow(suns, lastPower))
  );
}

function quietHelium(suns: number): number {
  const [floor, gain, wide] = QUIET_GLOW;
  return (floor + gain * Real.pow(suns, 3.8)) / (wide + Real.pow(suns, 2));
}

function heliumGlow(suns: number): number {
  return acrossFlash(suns, FLASH_GLOW, quietHelium);
}

function dropOf(suns: number): number {
  const [floor, power, wide, gain] = CORE_GLOW;
  return (floor + gain * Real.pow(suns, power + 0.1)) / (wide + Real.pow(suns, power));
}

function bareHelium(core: number): number {
  const [scale, first, second, floor] = CLUMP_BARE;
  return (
    (scale * Real.pow(core, 10.25)) /
    (Real.pow(core, 9) + first * Real.pow(core, 7.5) + second * Real.pow(core, 6) + floor)
  );
}

function restGlow(suns: number): number {
  const [edge, steep] = FLASH_MASS;
  const helium = heliumGlow(suns);
  if (suns >= edge) {
    return helium * dropOf(suns);
  }
  const core = coreByGlow(suns, helium);
  const bare = bareHelium(core);
  const meet = heliumGlow(edge) * dropOf(edge);
  const [scale, power, crowd, crowdPower] = CLUMP_GLOW;
  const envelope = Math.max((suns - core) / (edge - core), 1e-12);
  const bend = (scale + bare - meet) / (meet - bare);
  return (
    bare +
    ((1 + crowd) * scale * Real.pow(envelope, power)) /
      ((1 + crowd * Real.pow(envelope, crowdPower)) * (1 + bend * Real.exp(steep * (suns - edge))))
  );
}

function quietLast(suns: number): number {
  const [floor, gain, power, wide] = LAST_QUIET;
  return (floor + gain * Real.pow(suns, power + 1.8)) / (wide + Real.pow(suns, power));
}

function coreByGlow(suns: number, glow: number): number {
  const [low, high] = QUIET_MASS;
  const quiet = Math.max(0, Math.min(1, (suns - low) / (high - low)));
  const [faint, lean, slope, half, gentle, least] = CORE_LIGHT;
  const settled = Math.max(least, half * faint - gentle * suns, lean * faint - slope * suns);
  const dim = Real.pow(
    10,
    quiet < 1 ? faint - (faint - lean * faint + slope * high) * quiet : settled,
  );
  const [floor, base, gain, power] = GIANT_CORE;
  const bright = Math.max(floor, base + gain * Real.pow(suns, power));
  const [steep, gentler] = GIANT_STEEP;
  return Math.max(
    Real.pow(glow / dim, 1 / (steep - quiet)),
    Real.pow(glow / bright, 1 / (gentler - quiet)),
  );
}

export interface LateStages {
  first: Pick<Life, "radius" | "glow" | "swell" | "peak">;
  spans: number[];
  stages: ((share: number) => Pick<Life, "mass" | "radius" | "glow">)[];
}

export function lateStagesOf(born: number): LateStages {
  const suns = born / SUN_MASS;
  const [main, turn, climb, core, last] = stagesOf(born);
  const first = mainOf(born, main);
  const dwarf = first.radius / SUN_RADIUS;
  const bright = first.glow / SUN_GLOW;
  const blend = (from: number, to: number, share: number) => from * Real.pow(to / from, share);
  const helium = heliumGlow(suns);
  const early = smooth(CLIMB_MOST[0], CLIMB_MOST[1], suns);
  const turned = Math.max(bright, blend(Math.min(baseGlow(suns), helium), helium, early));
  const tip = Math.max(turned, helium);
  const steady = Math.min(tip, blend(restGlow(suns), tip, early));
  const based = Math.max(steady, acrossFlash(suns, LAST_FROM, quietLast));
  const ending = Math.max(LAST_GLOW[0] * Real.pow(suns, LAST_GLOW[1]), based);
  const reddest = 1 - (1 - RED_LEAST) * smooth(RED_MASS[0], RED_MASS[1], suns);
  const looping = smooth(LOOP_MASS[0], LOOP_MASS[1], suns);
  const warm =
    LOOP_WARM[0] +
    LOOP_WARM[1] * looping +
    LOOP_WARM[2] * smooth(HEAVY_MASS[0], HEAVY_MASS[1], suns) +
    LOOP_WARM[3] * smooth(BLUE_MASS[0], BLUE_MASS[1], suns);
  const bared = smooth(BARED_MASS[0], BARED_MASS[1], suns);
  const [light, lightPower, heavy, heavyPower, low, part, high] = GIANT_RADIUS;
  const scale = Math.min(light * Real.pow(suns, -lightPower), heavy * Real.pow(suns, -heavyPower));
  const girths = (glow: number) => {
    const hot = dwarf * Math.sqrt(glow / bright);
    const coolest =
      Real.pow(SUN_HEAT / (GIANT_HEAT[0] * Real.pow(suns, GIANT_HEAT[1])), 2) * Math.sqrt(glow);
    const cool = Math.min(coolest, scale * (Real.pow(glow, low) + part * Real.pow(glow, high)));
    return [hot, Math.max(hot, cool)];
  };
  const wide = (glow: number, red: number) => {
    const [hot, cool] = girths(glow);
    return blend(hot, cool, red);
  };
  const bluest = (glow: number) => {
    const [hot, cool] = girths(glow);
    const room = Real.log(cool / hot);
    return room <= 0
      ? reddest
      : Math.max(0, Math.min(reddest, 1 - Real.log(Real.pow(warm, 2)) / room));
  };
  const shape = (glow: number, red: number, shed = 0) => {
    const mass = born * (1 - BARED_SHARE * shed);
    const bare = bareRadius(mass) / SUN_RADIUS;
    return { mass, glow: SUN_GLOW * glow, radius: SUN_RADIUS * blend(wide(glow, red), bare, shed) };
  };
  const stages = [
    (share: number) => shape(blend(bright, turned, share), reddest * smooth(0, 1, share)),
    (share: number) => shape(blend(turned, tip, Real.pow(share, CLIMB_PACE)), reddest),
    (share: number) => {
      const glow = blend(steady, based, Real.pow(share, CLUMP_PACE));
      const loop = 1 - looping * (1 - Real.pow(Real.sin(Math.PI * share), 2));
      return shape(glow, reddest - (reddest - bluest(glow)) * loop);
    },
    (share: number) => {
      const settled = smooth(0, SETTLING, share);
      const glow = blend(based, ending, share);
      const from = reddest - (reddest - bluest(glow)) * (1 - looping);
      return shape(glow, from + (reddest - from) * settled, bared * settled);
    },
  ];
  return { first, spans: [turn, climb, core, last], stages };
}

function dawningOf(born: number, age: number, dawn: number, first: Lit): Lit {
  const suns = born / SUN_MASS;
  if (suns > DAWN_TRACKED) {
    const { radius, glow } = dawnShape(born, Math.max(0, age) / dawn);
    return {
      radius: first.radius * Real.pow(10, radius),
      glow: first.glow * Real.pow(10, glow),
    };
  }
  const early = Math.max(0, dawn / Math.max(age, DAWN_LEAST) - 1);
  const wide = Real.cbrt(1 + DAWN_SWELL * early);
  const settled = starHeat(first.glow, first.radius);
  const track = (DAWN_HEAT[0] * Real.pow(suns, DAWN_HEAT[1])) / settled;
  const cool = Math.min(1, Math.max(track, Real.pow(wide, -DAWN_WARMING)));
  return {
    radius: first.radius * wide,
    glow: first.glow * (Real.pow(wide, 2) * Real.pow(cool, 4)),
  };
}

export function lifeOf(born: number, age: number): Life {
  const main = stagesOf(born)[0];
  const dawn = starDawn(born);
  if (age < dawn) {
    const first = mainOf(born, dawn);
    const now = dawningOf(born, age, dawn, fittedMain(born, dawn));
    return {
      mass: born,
      ...faintOr(born, age, now),
      swell: first.radius,
      peak: first.glow,
      spent: 0,
    };
  }
  if (age <= main) {
    return { mass: born, ...mainOf(born, age), spent: 0 };
  }
  const { first, spans, stages } = lateStagesOf(born);
  let since = age - main;
  let swell = first.swell;
  let peak = first.peak;
  for (const [index, stage] of stages.entries()) {
    const from = stage(0);
    const upTo = stage(Math.min(1, since / spans[index]));
    swell = Math.max(swell, from.radius, upTo.radius);
    peak = Math.max(peak, from.glow, upTo.glow);
    if (since < spans[index]) {
      return { ...upTo, swell, peak, spent: 0 };
    }
    since -= spans[index];
  }
  return { ...emberOf(endingOf(born), relicOf(born), since), swell, peak, spent: since };
}

export function coreOf(born: number, age: number): number {
  const suns = born / SUN_MASS;
  const heavy = SUN_MASS * CORE_HEAVY[0] * Real.pow(suns, CORE_HEAVY[1]);
  if (born >= BURST_LEAST) {
    return heavy;
  }
  const whole = relicOf(born);
  const lit = (peak: number) =>
    Math.min(whole, Math.max(heavy, SUN_MASS * coreByGlow(suns, peak / SUN_GLOW)));
  const stages = starStages(born);
  const [from, to] = [stages[3], stages[4]];
  if (age >= to) {
    return whole;
  }
  if (age <= from) {
    return lit(lifeOf(born, age).peak);
  }
  const first = lit(lifeOf(born, from).peak);
  return first + ((whole - first) * (age - from)) / (to - from);
}

export interface Gain {
  at: number;
  spin: number;
}

export function starTurn(
  born: number,
  age: number,
  life: Life,
  luck: number,
  gains: Gain[] = [],
  ending: Ending = endingOf(born),
  metals = 0,
  freed = letGoOf(luck),
): number {
  if (life.spent <= 0) {
    const turner = { born, luck, metals, freed };
    return age <= settledIn(born, metals).main
      ? mainDay(turner, age, life, gains)
      : lateDay(turner, age, life, gains);
  }
  if (ending === "hole") {
    const spin = HOLE_SPIN[0] + HOLE_SPIN[1] * luck;
    const beat = (4 * Math.PI * GRAVITY * life.mass) / Real.pow(LIGHT_SPEED, 3);
    return (beat * (1 + Math.sqrt(1 - Real.pow(spin, 2)))) / spin;
  }
  if (ending === "pulsar") {
    const newborn = PULSAR_DAY[0] + PULSAR_DAY[1] * luck;
    return Math.sqrt(Real.pow(newborn, 2) + 2 * PULSAR_SLOWING * life.spent);
  }
  return DAY * (EMBER_DAY[0] + EMBER_DAY[1] * luck);
}

interface Turner {
  born: number;
  luck: number;
  metals: number;
  freed: number;
}

function mainDay(turner: Turner, age: number, life: Outside, gains: Gain[]): number {
  const { born, luck, metals, freed } = turner;
  const shortest = (2 * Math.PI) / fastestOf(life.mass, life.radius);
  const share = walkedShare(born);
  if (age <= freed && (share > 0 || shellOf(turner, age, life) > HELD_SHELL)) {
    return Math.max(shortest, (2 * Math.PI) / startOf(luck));
  }
  const walked = share > 0 ? walkedDay(born, metals, luck, freed, gains, age) : 0;
  const fitted = share < 1 ? fittedDay(born, age, life, luck, gains, metals) : 0;
  return Math.max(shortest, blended(fitted, walked, share));
}

function shellOf({ born, metals }: Turner, age: number, { radius, glow }: Outside): number {
  return withinOf({ mass: born, radius, glow, age, metals })?.wrap ?? 1;
}

function blended(fitted: number, walked: number, share: number): number {
  return share <= 0 ? fitted : share >= 1 ? walked : fitted * Real.pow(walked / fitted, share);
}

function fittedDay(
  born: number,
  age: number,
  life: Outside,
  luck: number,
  gains: Gain[],
  metals: number,
): number {
  const { radius: dwarf, heat, dawn } = settledIn(born, metals);
  const taken = gains.filter((gain) => gain.at <= age);
  const aged = brakedFor(born, heat, luck, taken, age, metals);
  if (age < dawn) {
    const steady = starDay(born, heat, aged, luck, metals);
    return (steady * life.radius) / mainIn(born, metals, age).radius;
  }
  const now = starHeat(life.glow, life.radius);
  const steady = widened(brakedDay(born, heat, aged, luck), life.radius, dwarf);
  const cooled = now < heat ? brakedDay(born, now, aged, luck) : 0;
  return Math.max(freeDay(born, age, life, luck, taken, metals), steady, cooled);
}

function lateDay(turner: Turner, age: number, life: Outside, gains: Gain[]): number {
  const { born, luck, metals } = turner;
  const { main } = settledIn(born, metals);
  const taken = gains.filter((gain) => gain.at <= age);
  const last = { ...mainIn(born, metals, main), mass: born };
  const now = inertiaOf(born, metals, age, { ...life, mass: born });
  const held = (mainDay(turner, main, last, []) * now) / inertiaOf(born, metals, main, last);
  const braked = Math.max(SUN_ROSSBY * turnover(starHeat(life.glow, life.radius)), held);
  const extra = extraOf(turner, life.mass, taken);
  const spun = extra > 0 ? spunUp(braked, extra, inertiaOf(born, metals, age, life)) : braked;
  const shortest = (2 * Math.PI) / fastestOf(life.mass, life.radius);
  return Math.max(shortest, freeDay(born, age, life, luck, taken, metals), spun);
}

function extraOf(turner: Turner, mass: number, gains: Gain[]): number {
  if (gains.length === 0) {
    return 0;
  }
  const { born, metals } = turner;
  const { main } = settledIn(born, metals);
  const whole = Math.max(born, mass);
  const early = gains.filter((gain) => gain.at <= main);
  const late = gains.filter((gain) => gain.at > main).sort((left, right) => left.at - right.at);
  const last = { ...mainIn(born, metals, main), mass: whole };
  const pace = (each: Gain[]) => (2 * Math.PI) / mainDay(turner, main, last, each);
  const kept =
    early.length > 0 ? (pace(early) - pace([])) * inertiaOf(born, metals, main, last) : 0;
  return late.reduce((extra, { at, spin }) => {
    const then = { ...lifeIn(born, metals, at), mass: whole };
    const own = (2 * Math.PI) / lateDay(turner, at, then, []);
    const room = fastestOf(whole, then.radius) - own;
    return Math.min(extra + spin, room * inertiaOf(born, metals, at, then));
  }, kept);
}

function turningAt(star: Star): number {
  return withinOf(star)?.turning ?? STAR_TURNING;
}

export function fastestOf(mass: number, radius: number): number {
  return Math.sqrt((STAR_SPIN * GRAVITY * mass) / Real.pow(radius, 3));
}

function spunUp(day: number, spin: number, inertia: number): number {
  return (2 * Math.PI) / ((2 * Math.PI) / day + spin / inertia);
}

function widened(day: number, radius: number, dwarf: number): number {
  return radius <= dwarf ? day : (day * radius) / dwarf;
}

type Outside = Pick<Life, "mass" | "radius" | "glow">;

function inertiaOf(born: number, metals: number, age: number, life: Outside): number {
  const { main } = settledIn(born, metals);
  const { radius, glow } = life;
  const own = turningAt({ mass: born, radius, glow, age, metals });
  const share = age <= main ? own : Math.max(own, holdsOf(born, metals).ended);
  return share * life.mass * Real.pow(radius, 2);
}

interface Holds {
  settled: number;
  first: number;
  ended: number;
  lows: { at: number; most: number }[];
}

const HOLD_STEPS = [64, 32];
const HOLD_CLOSE = 24;
const HOLDS_KEPT = 4096;
const holds = new Map<string, Holds>();

function holdsOf(born: number, metals: number): Holds {
  const key = `${born} ${metals}`;
  const known = holds.get(key);
  if (known !== undefined) {
    return known;
  }
  const { main, dawn } = settledIn(born, metals);
  const shareAt = (age: number, { radius, glow }: Pick<Life, "radius" | "glow">) =>
    turningAt({ mass: born, radius, glow, age, metals });
  const ended = shareAt(main, mainIn(born, metals, main));
  const mostAt = (age: number) => {
    const life = age <= main ? mainIn(born, metals, age) : lifeIn(born, metals, age);
    const share = age <= main ? shareAt(age, life) : Math.max(ended, shareAt(age, life));
    return share * Real.pow(life.radius, 2) * fastestOf(1, life.radius);
  };
  const early = mainIn(born, metals, dawn);
  const settled = shareAt(dawn, early) * Real.pow(early.radius, 2);
  const seen = [{ at: dawn, most: mostAt(dawn) }];
  const edges = [dawn, main, ...stagesIn(born, metals).slice(1)];
  for (let stage = 1; stage < edges.length; stage++) {
    const steps = stage === 1 ? HOLD_STEPS[0] : HOLD_STEPS[1];
    for (let step = 1; step <= steps; step++) {
      const left = 1 - step / steps;
      const at = edges[stage] - (edges[stage] - edges[stage - 1]) * Real.pow(left, 3);
      seen.push({ at, most: mostAt(at) });
    }
  }
  const lows = seen.flatMap((each, at) => {
    const [before, after] = [seen[at - 1], seen[at + 1]];
    return before !== undefined &&
      after !== undefined &&
      each.most < before.most &&
      each.most <= after.most
      ? [lowestOf(mostAt, before.at, each, after.at)]
      : [];
  });
  const made: Holds = { settled, first: settled * fastestOf(1, early.radius), ended, lows };
  if (holds.size >= HOLDS_KEPT) {
    holds.clear();
  }
  holds.set(key, made);
  return made;
}

function lowestOf(
  mostAt: (age: number) => number,
  from: number,
  seen: { at: number; most: number },
  to: number,
): { at: number; most: number } {
  let [left, low, right] = [from, seen, to];
  for (let round = 0; round < HOLD_CLOSE; round++) {
    const later = right - low.at > low.at - left;
    const at = later ? low.at + 0.382 * (right - low.at) : low.at - 0.382 * (low.at - left);
    const most = mostAt(at);
    const lower = most < low.most;
    if (lower) {
      [left, right] = later ? [low.at, right] : [left, low.at];
      low = { at, most };
    } else {
      [left, right] = later ? [left, at] : [at, right];
    }
  }
  return low;
}

function freeDay(
  born: number,
  age: number,
  life: Outside,
  luck: number,
  gains: Gain[],
  metals: number,
): number {
  const { main, dawn } = settledIn(born, metals);
  const { settled, first, lows } = holdsOf(born, metals);
  const whole = Math.max(born, life.mass);
  const mostAt = (at: number) => {
    const seen = at <= main ? mainIn(born, metals, at) : lifeIn(born, metals, at);
    return inertiaOf(born, metals, at, { ...seen, mass: whole }) * fastestOf(whole, seen.radius);
  };
  let held = Math.min(
    (2 * Math.PI * settled * whole) / settledDay(born, metals, luck),
    first * Real.pow(whole, 1.5),
  );
  let from = dawn;
  const pass = (until: number) => {
    for (const { at, most } of lows) {
      if (at > from && at <= until) {
        held = Math.min(held, most * Real.pow(whole, 1.5));
      }
    }
    from = until;
  };
  const taken = gains.filter(({ at }) => at <= age).sort((left, right) => left.at - right.at);
  for (const { at, spin } of taken) {
    const when = Math.max(at, dawn);
    pass(when);
    held = Math.min(mostAt(when), held + spin);
  }
  pass(age);
  const day = (2 * Math.PI * inertiaOf(born, metals, age, { ...life, mass: whole })) / held;
  const bared = Math.max(0, Math.min(1, (1 - life.mass / born) / BARED_SHARE));
  return bared > 0 ? day * Real.pow(settledDay(born, metals, luck) / day, bared) : day;
}

export function turnover(heat: number): number {
  return DAY * (314.24 * Real.exp(-heat / 1952.5 - Real.pow(heat / 6250, 18)) + 0.002);
}

function coolOf(mass: number, heat: number): number {
  return Real.pow(heat / SUN_HEAT, SPIN_COOL * smooth(0.2, 0.6, mass / SUN_MASS));
}

function steadyRossby(mass: number, heat: number, age: number): number {
  const late = SPIN_LATE * (1 - smooth(0.2, 0.6, mass / SUN_MASS));
  const [young, old] = SPIN_PACE;
  const since = Math.max(0, age);
  const pace =
    since < SPIN_TURN
      ? Real.pow(SPIN_TURN / SUN_AGE, old + late) * Real.pow(since / SPIN_TURN, young + late)
      : Real.pow(since / SUN_AGE, old + late);
  const steady = SUN_ROSSBY * pace;
  const stalled = Math.max(Math.min(steady, SPIN_STALL), steady * coolOf(mass, heat));
  return Math.min(SUN_ROSSBY, stalled);
}

export function spunDown(mass: number): number {
  const [base, slope, least, most] = SPIN_DOWN;
  const suns = Math.max(least, mass / SUN_MASS);
  return Math.min(most, base - slope * suns) * GIGAYEAR;
}

export function rossbyOf(mass: number, heat: number, age: number): number {
  const down = spunDown(mass);
  const [floor, from, to] = SPIN_SLOW;
  const steady = steadyRossby(mass, heat, age);
  const partly = smooth(from, to, mass / SUN_MASS);
  const slow =
    down > 0 && age > down
      ? Real.pow(Math.min(SUN_ROSSBY, floor * Math.sqrt(age / down)), 1 - partly) *
        Real.pow(steady, partly)
      : steady;
  const [top, pace, span] = SPIN_FAST;
  if (down <= 0 || age >= down * (1 + span)) {
    return slow;
  }
  const fast = (at: number) =>
    Math.min(steadyRossby(mass, heat, at), top * Real.pow(at / down, pace));
  if (age <= down) {
    return fast(age);
  }
  const left = fast(down);
  return left * Real.pow(slow / left, smooth(0, 1, (age / down - 1) / span));
}

export function starDay(mass: number, heat: number, age: number, luck: number, metals = 0): number {
  return Math.max(brakedDay(mass, heat, age, luck), settledDay(mass, metals, luck));
}

function brakedDay(mass: number, heat: number, age: number, luck: number): number {
  return rossbyOf(mass, heat, age) * turnover(heat) * (0.75 + 0.5 * luck);
}

function hotSpeed(suns: number, luck: number): number {
  const place = 10 * (1 - luck);
  const tenth = Math.min(9, Math.floor(place));
  const speeds = HOT_SPEEDS.map(({ tenths }) =>
    amid(tenths[tenth], tenths[tenth + 1], place - tenth),
  );
  const next = HOT_SPEEDS.findIndex((group) => suns <= group.suns);
  if (next <= 0) {
    return speeds[next < 0 ? speeds.length - 1 : 0];
  }
  const [light, heavy] = [HOT_SPEEDS[next - 1].suns, HOT_SPEEDS[next].suns];
  return amid(speeds[next - 1], speeds[next], Real.log(suns / light) / Real.log(heavy / light));
}

function settledDay(born: number, metals: number, luck: number): number {
  const suns = born / SUN_MASS;
  const [from, to] = HOT_FROM;
  const plain = DAY * (0.4 + 1.1 * luck);
  if (suns <= from) {
    return plain;
  }
  const speed = hotSpeed(suns, luck);
  const { radius } = mainIn(born, metals, settledIn(born, metals).dawn);
  const turning = (speed * (3 - Real.pow(speed, 2))) / 2;
  const seen = (2 * Math.PI) / (turning * fastestOf(born, radius));
  return blended(plain, seen, (suns - from) / (to - from));
}

function slowedBy(mass: number, pace: number): number {
  const late = SPIN_LATE * (1 - smooth(0.2, 0.6, mass / SUN_MASS));
  const [young, old] = SPIN_PACE;
  const turned = Real.pow(SPIN_TURN / SUN_AGE, old + late);
  return pace >= turned
    ? SUN_AGE * Real.pow(pace, 1 / (old + late))
    : SPIN_TURN * Real.pow(pace / turned, 1 / (young + late));
}

function youthOf(mass: number, heat: number, day: number, luck: number): number {
  const rossby = Math.min(day / (turnover(heat) * (0.75 + 0.5 * luck)), SUN_ROSSBY);
  if (spunDown(mass) > 0) {
    let [low, high] = [Real.log(SPIN_YOUNGEST), Real.log(SPIN_OLDEST)];
    for (let round = 0; round < SPIN_ROUNDS; round++) {
      const middle = (low + high) / 2;
      [low, high] =
        rossbyOf(mass, heat, Real.exp(middle)) < rossby ? [middle, high] : [low, middle];
    }
    return Real.exp(high);
  }
  const cool = coolOf(mass, heat);
  const steady = cool < 1 && rossby < SPIN_STALL ? rossby : rossby / cool;
  return slowedBy(mass, steady / SUN_ROSSBY);
}

interface Lull {
  from: number;
  until: number;
}

function lullsOf(mass: number, heat: number): Lull[] {
  const last = {
    from: youthOf(mass, heat, Number.POSITIVE_INFINITY, 0),
    until: Number.POSITIVE_INFINITY,
  };
  const cool = coolOf(mass, heat);
  if (spunDown(mass) > 0 || cool >= 1) {
    return [last];
  }
  const stalled = SPIN_STALL / SUN_ROSSBY;
  return [{ from: slowedBy(mass, stalled), until: slowedBy(mass, stalled / cool) }, last];
}

function brakedFor(
  born: number,
  heat: number,
  luck: number,
  gains: Gain[],
  until: number,
  metals: number,
): number {
  if (gains.length === 0) {
    return until;
  }
  const lulls = lullsOf(born, heat).map((lull) => ({ ...lull, passed: 0 }));
  let clock = 0;
  let since = 0;
  const brake = (to: number) => {
    clock += to - since;
    since = to;
    for (const lull of lulls) {
      if (clock >= lull.from) {
        clock += lull.passed;
        lull.passed = 0;
      }
    }
  };
  for (const gain of [...gains].sort((left, right) => left.at - right.at)) {
    brake(gain.at);
    const dwarf = { mass: born, ...mainIn(born, metals, gain.at) };
    const turning =
      turningAt({ ...dwarf, age: gain.at, metals }) * born * Real.pow(dwarf.radius, 2);
    const day = starDay(born, heat, clock, luck, metals);
    const shortest = (2 * Math.PI) / fastestOf(born, dwarf.radius);
    const spun = Math.max(shortest, spunUp(day, gain.spin, turning));
    const youth = youthOf(born, heat, spun, luck);
    if (youth >= clock) {
      continue;
    }
    for (const lull of lulls.filter(({ from }) => youth <= from)) {
      const passed = Math.max(0, Math.min(clock, lull.until) - lull.from) + lull.passed;
      lull.passed = passed * (youth / Math.min(clock, lull.from));
    }
    clock = youth;
  }
  brake(until);
  return clock;
}

export function glowOf(radius: number, heat: number): number {
  return 4 * Math.PI * Real.pow(radius, 2) * RADIATION * Real.pow(heat, 4);
}

export function glowFrom({ radius, heat, radiant }: Physics): number {
  return glowOf(radius, radiant ?? heat);
}

export function litReach(orbit: number, stretch: number): number {
  return orbit * Real.pow(1 - Real.pow(stretch, 2), 0.25);
}

export function lightAt(glow: number, distance: number): number {
  return glow / (4 * Math.PI * Real.pow(distance, 2));
}

export function seenGlow(heat: number): number {
  if (heat <= 0) {
    return 0;
  }
  const [from, to] = SEEN_WAVES;
  const step = (to - from) / SEEN_STEPS;
  let sum = 0;
  for (let index = 0; index < SEEN_STEPS; index++) {
    const wave = from + (index + 0.5) * step;
    const depth = SECOND_RADIATION / (wave * heat);
    const eye = SEEN_PEAK[0] * Real.exp(-SEEN_PEAK[2] * Real.pow(wave - SEEN_PEAK[1], 2));
    sum += depth > 500 ? 0 : (eye * step) / (Real.pow(wave, 5) * (Real.exp(depth) - 1));
  }
  return FIRST_RADIATION * sum;
}

export function seenShare(heat: number): number {
  return heat <= 0 ? 0 : seenGlow(heat) / (RADIATION * Real.pow(heat, 4));
}

export function shownLight(lamps: number[], heat: number, spare = 0): Shown {
  const own = seenGlow(heat);
  const lent = lamps.map((seen) => SEEN_ALBEDO * seen);
  const sky = SEEN_ALBEDO * (SKY_LIGHT + spare);
  const most = Math.max(own, sky, ...lent);
  const whole = Real.pow(most / (SEEN_ALBEDO * EARTH_SEEN), LIGHT_POWER);
  const part = (given: number) => Math.min(LIGHT_MOST, whole) * Real.pow(given / most, GLARE_POWER);
  const shown = lent.map(part);
  return {
    lamps: shown,
    sky: Math.max(part(sky), FILL_LIGHT * Math.max(0, ...shown)),
    glow: part(own) * smooth(GLOW_FROM[0], GLOW_FROM[1], heat),
  };
}

export function dustLight(seen: number): number {
  return Math.min(DUST_MOST, Real.pow(seen / EARTH_SEEN, DUST_POWER));
}

export function moodOf(mass: number, vigor: number): number {
  return 1 + (0.75 * vigor - 0.45) * (1 - smooth(-1, 0.5, Real.log10(mass / JUPITER_MASS)));
}

function coolingOf(mass: number, vigor: number): { heat: number; pace: number } {
  const jupiters = mass / JUPITER_MASS;
  const grown = Real.pow(jupiters, jupiters < 1 ? COOLING_LIGHT : COOLING_HEAVY);
  const [dry, rainiest, wet] = RAINY_MASS.map(Real.log10);
  const scale = Real.log10(jupiters);
  const rain = smooth(dry, rainiest, scale) * (1 - smooth(rainiest, wet, scale));
  return {
    heat: COOLING_HEAT * grown * moodOf(mass, vigor),
    pace: COOLING_PACE - (COOLING_PACE - RAINY_PACE) * rain,
  };
}

export function formedLight(mass: number): number {
  const [light, power] = FORMED_LIGHT;
  const [small, earths, steep] = FORMED_SMALL;
  return Math.min(
    light * Real.pow(mass / JUPITER_MASS, power),
    small * Real.pow(mass / earths, steep),
  );
}

function sharedOver(span: number[], mass: number): number {
  const [from, to] = span.map(Real.log10);
  return smooth(from, to, Real.log10(mass / JUPITER_MASS));
}

export function trackedShare(mass: number): number {
  return sharedOver(TRACKED_MASS, mass);
}

export function burntShare(mass: number): number {
  return sharedOver(BURNT_MASS, mass);
}

export function formedAge(mass: number, radius: number, vigor: number): number {
  const { heat, pace } = coolingOf(mass, vigor);
  const shone = Real.pow(formedLight(mass) / (4 * Math.PI * Real.pow(radius, 2) * RADIATION), 0.25);
  return COOLING_AGE * Real.pow(heat / Math.min(shone, CONTRACTING_HEAT), 1 / pace);
}

function shiningAt(mass: number, age: number): Lit {
  return mass < STAR_LEAST ? trackedAt(mass, age) : lifeOf(mass, age);
}

export function innerHeat(mass: number, age: number, vigor: number): number {
  const { heat, pace } = coolingOf(mass, vigor);
  return Math.min(CONTRACTING_HEAT, heat * Real.pow(COOLING_AGE / age, pace));
}

export function passedHeat(share: number, before: () => number, after: () => number): number {
  if (share === 0 || share === 1) {
    return share === 0 ? before() : after();
  }
  return Real.pow((1 - share) * Real.pow(before(), 4) + share * Real.pow(after(), 4), 0.25);
}

export function dwarfHeat(mass: number, age: number): number {
  return passedHeat(
    brownShare(mass / SUN_MASS),
    () => ballHeat(mass / JUPITER_MASS, age / (1e6 * YEAR)),
    () => {
      const { radius, glow } = shiningAt(mass, age);
      return starHeat(glow, radius);
    },
  );
}

export function giantHeat(mass: number, solids: number, since: number, age: number): number {
  return passedHeat(
    burntShare(mass),
    () => coredHeat(mass / JUPITER_MASS, solids / EARTH_MASS, since / (1e6 * YEAR)),
    () => dwarfHeat(mass, age),
  );
}

export function youngRadius(mass: number, age: number): number {
  const shining =
    12 * Math.PI * RADIATION * Real.pow(CONTRACTING_HEAT, 4) * Math.max(age, DAWN_LEAST);
  const law = Real.cbrt((CONVECTIVE_BINDING * GRAVITY * Real.pow(mass, 2)) / shining);
  const share = brownShare(mass / SUN_MASS);
  return share === 0 ? law : handed(law, shiningAt(mass, age).radius, share);
}

export function frostOf(glow: number): number {
  return FROST_LINE * Math.sqrt(glow / SUN_GLOW);
}

export function gravityOf(mass: number, radius: number): number {
  return (GRAVITY * mass) / Real.pow(radius, 2);
}

export function scaleHeight(physics: Pick<Physics, "mass" | "radius" | "heat">): number {
  return (
    (BOLTZMANN * physics.heat) / (GAS_WEIGHT * DALTON * gravityOf(physics.mass, physics.radius))
  );
}

export function escapeOf(mass: number, radius: number): number {
  return Math.sqrt((2 * GRAVITY * mass) / radius);
}

function recombiningOf(speed: number): number {
  const leaving = (WEIGHTS.oxygen / 4) * DALTON * Real.pow(speed, 2);
  let atoms = 0;
  for (const [energy, share] of RECOMBINING) {
    atoms += energy * ELECTRON_VOLT > 2 * leaving ? 2 * share : 0;
  }
  return atoms;
}

const MARS_RECOMBINING = recombiningOf(WORN_ESCAPE);

export function gasShare(mass: number): number {
  const earths = mass / EARTH_MASS;
  return GAS_MOST * Real.pow(smooth(Real.log(GAS_FROM), Real.log(GAS_FULL), Real.log(earths)), 2);
}

export function densityOf(mass: number, radius: number): number {
  return mass / ((4 / 3) * Math.PI * Real.pow(radius, 3));
}

export function yearOf(orbit: number, around: number): number {
  return 2 * Math.PI * Math.sqrt(Real.pow(orbit, 3) / (GRAVITY * around));
}

export function circledMassOf({
  mass,
  orbit,
  year,
}: Pick<Physics, "mass" | "orbit" | "year">): number {
  return (Real.pow(2 * Math.PI, 2) * Real.pow(orbit, 3)) / (GRAVITY * Real.pow(year, 2)) - mass;
}

export function hillOf(orbit: number, mass: number, around: number): number {
  return orbit * Real.cbrt(mass / (3 * around));
}

export function laplaceOf(
  bulge: number,
  orbit: number,
  stretch: number,
  mass: number,
  around: number,
): number {
  return Real.pow(
    (bulge * Real.pow(orbit, 3) * Real.pow(1 - Real.pow(stretch, 2), 1.5) * mass) / around,
    0.2,
  );
}

export function holdOf(share: number, stretch: number): number {
  const held =
    0.464 -
    0.38 * share -
    0.631 * stretch +
    0.586 * share * stretch +
    0.15 * Real.pow(stretch, 2) -
    0.198 * share * Real.pow(stretch, 2);
  return Math.max(HOLD_LEAST, held);
}

export function clearOf(share: number, stretch: number): number {
  const light = Math.min(share, 1 - share);
  return (
    1.6 +
    5.1 * stretch -
    2.22 * Real.pow(stretch, 2) +
    4.12 * light -
    4.27 * stretch * light -
    5.09 * Real.pow(light, 2) +
    4.61 * Real.pow(stretch, 2) * Real.pow(light, 2)
  );
}

export function nestOf(ratio: number, stretch: number): number {
  return 2.8 * Real.pow(((1 + ratio) * (1 + stretch)) / Math.sqrt(1 - stretch), 0.4);
}

export function starborn(physics: Pick<Physics, "iron" | "rock" | "ice">): boolean {
  return physics.iron === 0 && physics.rock === 0 && physics.ice === 0;
}

export function rocheOf(radius: number, density: number, grain: number): number {
  return ROCHE * radius * Real.cbrt(density / grain);
}

export function heldHeat(sent: number): number {
  return Real.pow(sent / RADIATION + SKY_FOURTH, 0.25);
}

export function givenOff(heat: number): number {
  return RADIATION * (Real.pow(heat, 4) - SKY_FOURTH);
}

export function frozenHeat(light: number, hue: number, risen = 1): number {
  return heldHeat((light * (1 - brightWith(iceAlbedo(hue)[0], risen))) / 4);
}

export function icedOver(ice: number, bare: number): boolean {
  return ice > ICY_SHARE && bare < 1.3 * ICE_HEAT;
}

export function airlessGround(light: number, hue: number, iced: boolean, risen = 1): number {
  return iced ? frozenHeat(light, hue, risen) : heldHeat((light * (1 - BRIGHT_ROCK)) / 4);
}

export function balanceHeat(glow: number, distance: number, albedo: number): number {
  return Real.pow((glow * (1 - albedo)) / (16 * Math.PI * RADIATION * Real.pow(distance, 2)), 0.25);
}

function exobaseOf(heat: number): number {
  return Math.max(heat, EXOBASE * Real.pow(heat / balanceHeat(SUN_GLOW, ASTRONOMICAL_UNIT, 0), 2));
}

export function gripOf(mass: number, radius: number, heat: number, gas: Gas): number {
  const thermal = Math.sqrt((3 * BOLTZMANN * exobaseOf(heat)) / (WEIGHTS[gas] * DALTON));
  return escapeOf(mass, radius) / (ESCAPE_MARGIN * thermal);
}

export function shoreOf(mass: number, radius: number, cooled: number): number {
  const speed = escapeOf(mass, radius);
  const earth = escapeOf(EARTH_MASS, EARTH_RADIUS);
  const [slow, fast] = SHORE_UNCOOLED;
  const edge = speed < earth ? slow : fast;
  const part = Math.max(0, Real.log(speed / edge) / Real.log(earth / edge));
  const cooling = 1 + SHORE_COOLED * Real.pow(cooled, SHORE_COOLED_POWER);
  const power = speed < WORN_ESCAPE ? SHORE_SLOW_POWER : SHORE_POWER;
  return SHORE * Real.pow(speed / WORN_ESCAPE, power) * Real.pow(cooling, part);
}

export function liftable(mass: number, radius: number, dose: number): number {
  return (XUV_SHARE * Math.PI * Real.pow(radius, 3) * dose) / (GRAVITY * mass);
}

function pouredBetween(rate: (time: number) => number, from: number, to: number): number {
  if (!(to > from) || !(from > 0)) {
    return 0;
  }
  const driven = (time: number) => rate(time) * time;
  const summed = (
    start: number,
    end: number,
    [first, middle, last]: [first: number, middle: number, last: number],
    halvings: number,
  ): number => {
    const width = Real.log(end / start) / 6;
    const whole = width * (first + 4 * middle + last);
    const half = Math.sqrt(start * end);
    const early = driven(Math.sqrt(start * half));
    const late = driven(Math.sqrt(half * end));
    const parted = (width / 2) * (first + 4 * early + 2 * middle + 4 * late + last);
    return halvings === 0 || Math.abs(parted - whole) <= POUR_CLOSE * Math.abs(parted)
      ? parted
      : summed(start, half, [first, early, middle], halvings - 1) +
          summed(half, end, [middle, late, last], halvings - 1);
  };
  const middle = Math.sqrt(from * to);
  const inside = Math.max(middle, to * STEP_INSIDE);
  return summed(from, to, [driven(from), driven(middle), rate(inside) * to], POUR_HALVINGS);
}

export function fledBetween(
  hard: (time: number) => number,
  from: number,
  to: number,
  distance: number,
  body: { mass: number; radius: number; cooled: number },
): number {
  const shore = shoreOf(body.mass, body.radius, body.cooled);
  const face = 4 * Math.PI * Real.pow(distance, 2);
  const driven = (time: number) => Math.max(0, hard(time) / face - shore);
  return liftable(body.mass, body.radius, pouredBetween(driven, from, to));
}

export interface Shone {
  from: number;
  to: number;
  distance: number;
  mass: number;
  radius: number;
  spare: (driven: number) => number;
}

export interface Lifting {
  whole: (cooled: number) => number;
  between: (cooled: number, from: number, to: number) => number;
}

function overShore(first: number, last: number, part: number): number {
  const met = first + (last - first) * part;
  if (first <= 0 && met <= 0) {
    return 0;
  }
  if (first >= 0 && met >= 0) {
    return ((first + met) / 2) * part;
  }
  return first > 0 ? (first * first) / (2 * (first - last)) : (met * met) / (2 * (last - first));
}

export function liftingOf(
  hard: (time: number) => number,
  begins: number,
  spans: readonly Shone[],
): Lifting {
  const lasts = (spans.at(-1)?.to ?? begins) - begins;
  const lit = spans.map(({ from, to, distance }) =>
    Array.from({ length: LIT_HOURS + 1 }, (_, hour) => {
      const time = from + ((to - from) * hour) / LIT_HOURS;
      return hard(time) / (4 * Math.PI * Real.pow(distance, 2));
    }),
  );
  const readFor = (cooled: number) => {
    const parts = spans.map(({ from, to, distance, mass, radius, spare }, at) => {
      const shore = shoreOf(mass, radius, cooled);
      const lost = spare(fledBetween(hard, from, to, distance, { mass, radius, cooled }));
      const met = lit[at].map((light) => light - shore);
      const over = lost > 0 && !met.some((light) => light > 0) ? met.map(() => 1) : met;
      const sums = [0];
      for (let hour = 1; hour <= LIT_HOURS; hour++) {
        sums.push(sums[hour - 1] + overShore(over[hour - 1], over[hour], 1));
      }
      return { from, to, over, sums, lost, worth: lost > 0 ? lost / sums[LIT_HOURS] : 0 };
    });
    return { cooled, parts, whole: parts.reduce((sum, { lost }) => sum + lost, 0) };
  };
  let read = readFor(0);
  const readAt = (cooled: number) => {
    if (cooled !== read.cooled) {
      read = readFor(cooled);
    }
    return read;
  };
  return {
    whole: (cooled) => readAt(cooled).whole,
    between: (cooled, from, to) => {
      let lifted = 0;
      for (const part of readAt(cooled).parts) {
        const until = (time: number) => {
          const passed = Math.min(1, Math.max(0, (time - part.from) / (part.to - part.from)));
          const hour = Math.min(LIT_HOURS - 1, Math.floor(passed * LIT_HOURS));
          const over = overShore(part.over[hour], part.over[hour + 1], passed * LIT_HOURS - hour);
          return part.sums[hour] + over;
        };
        if (part.worth > 0) {
          lifted += part.worth * (until(begins + to * lasts) - until(begins + from * lasts));
        }
      }
      return lifted;
    },
  };
}

export function recombinedBetween(
  ionized: (time: number) => number,
  from: number,
  to: number,
  distance: number,
  body: { mass: number; radius: number },
): number[] {
  const lost = new Array<number>(GAS_COUNT).fill(0);
  const share = recombiningOf(escapeOf(body.mass, body.radius)) / MARS_RECOMBINING;
  const met = Real.pow(body.radius / MARS_RADIUS, 2) * Real.pow(MARS_ORBIT / distance, 2);
  const atoms = RECOMBINED * share * met * pouredBetween(ionized, from, to);
  lost[OXYGEN] = (atoms * WEIGHTS.oxygen * DALTON) / 2;
  lost[CARBON] = atoms * RECOMBINED_CARBON * WEIGHTS["carbon dioxide"] * DALTON;
  return lost;
}

export function wornBetween(
  wind: (time: number) => number,
  from: number,
  to: number,
  distance: number,
  body: { mass: number; radius: number },
): number {
  const met = Real.pow(body.radius, 2) / (4 * Real.pow(distance, 2));
  const share = Math.min(1, Real.pow(WORN_ESCAPE / escapeOf(body.mass, body.radius), SHORE_POWER));
  return met * share * pouredBetween(wind, from, to);
}

export function cooledOf(stock: number[]): number {
  let moles = 0;
  for (let index = 0; index < GAS_COUNT; index++) {
    moles += HEAVY[index] ? stock[index] / WEIGHT_LIST[index] : 0;
  }
  return moles > 0 ? stock[CARBON] / WEIGHTS["carbon dioxide"] / moles : 0;
}

export function hiddenShare({
  air,
  gases,
  mass,
  radius,
}: Pick<Physics, "air" | "gases" | "mass" | "radius">): number {
  const partials = gases.map((share) => share * air);
  return -Real.expm1(-SENT_BACK * scatterDepth(partials, gravityOf(mass, radius)));
}

export function transitRadius({ radius, limb }: Pick<Physics, "radius" | "limb">): number {
  return limb?.radius ?? radius;
}

export function seenRadius(
  physics: Pick<Physics, "radius" | "limb" | "air" | "gases" | "mass">,
): number {
  const { radius, limb } = physics;
  return limb === undefined ? radius : radius + (limb.radius - radius) * hiddenShare(physics);
}

export function heavyOf(stock: number[]): number {
  let sum = 0;
  for (let index = 0; index < GAS_COUNT; index++) {
    sum += HEAVY[index] ? stock[index] : 0;
  }
  return sum;
}

export const EMPTY_SHARE = 1 / Math.sqrt(2 * Math.PI);

export function windShare(bound: number): number {
  return bound > WIND_UNBOUND
    ? Math.min(EMPTY_SHARE, Real.pow(bound / 2, 2) * Real.exp(1.5 - bound))
    : EMPTY_SHARE;
}

export function holdsGas(mass: number, radius: number, heat: number, gas: Gas): boolean {
  const speed = Math.sqrt((BOLTZMANN * heat) / (WEIGHTS[gas] * DALTON));
  const bound = Real.pow(escapeOf(mass, radius), 2) / (2 * Real.pow(speed, 2));
  const pace = (gravityOf(mass, radius) * windShare(bound)) / speed;
  return bound > WIND_UNBOUND && pace * WIND_SPAN <= 1;
}

export function vaporStands(mass: number, radius: number, heat: number): boolean {
  const well = Real.pow(escapeOf(mass, radius), 2) / 2;
  const bound = (well * WEIGHTS.water * DALTON) / (BOLTZMANN * heat);
  return windShare(bound) <= VAPOR_THINNED * EMPTY_SHARE;
}

export function stocked(parts: Partial<Record<Gas, number>>): number[] {
  return GASES.map((gas) => parts[gas] ?? 0);
}

export function shareOf(physics: Pick<Physics, "gases">, gas: Gas): number {
  return physics.gases[GASES.indexOf(gas)] ?? 0;
}

export function leadOf(gases: readonly number[]): Gas | null {
  const most = Math.max(0, ...gases);
  return most > 0 ? GASES[gases.indexOf(most)] : null;
}

function molesIn(gases: readonly number[]): number {
  let moles = 0;
  for (let index = 0; index < gases.length; index++) {
    moles += gases[index] / WEIGHT_LIST[index];
  }
  return moles;
}

export function moleShareOf(gases: readonly number[], index: number): number {
  const moles = molesIn(gases);
  return moles > 0 ? (gases[index] ?? 0) / WEIGHT_LIST[index] / moles : 0;
}

export function partialOf(
  { gases = [], air }: { gases?: readonly number[] | undefined; air: number },
  index: number,
): number {
  return moleShareOf(gases, index) * air;
}

export function partialWith(
  { gases = [], air }: { gases?: readonly number[] | undefined; air: number },
  index: number,
  weight: number,
): number {
  const weights = WEIGHT_LIST.map((_, at) => (at === index ? weight : (gases[at] ?? 0) * air));
  return partialOf({ gases: weights, air: sumOf(weights) }, index);
}

export function dryMolesOf(weights: readonly number[]): number {
  let moles = 0;
  for (let index = 0; index < weights.length; index++) {
    moles += index === WATER ? 0 : weights[index] / WEIGHT_LIST[index];
  }
  return moles;
}

export type Beside = Pick<Tipping, "air" | "moles">;

export const NO_BESIDE: Beside = { air: 0, moles: 0 };

export interface Load {
  press: number;
  wet: number;
}

export function loadOf(steam: number, { air, moles }: Beside): Load {
  const press = steam + air;
  const water = steam / WEIGHT_LIST[WATER];
  return { press, wet: moles > 0 ? (press * water) / (water + moles) : press };
}

export function molarOf(gases: readonly number[]): number {
  const moles = molesIn(gases);
  return moles > 0 ? gases.reduce((sum, share) => sum + share, 0) / moles : 0;
}

function dryOf(partials: number[]): number {
  let sum = 0;
  for (let index = 0; index < GAS_COUNT; index++) {
    if (index !== WATER) {
      sum += partials[index];
    }
  }
  return sum;
}

const [SEA_BOILING, SEA_LATENT] = SEA_VAPOR;

function seaVapor(heat: number): number {
  return heat >= WATER_CRITICAL[0]
    ? Number.POSITIVE_INFINITY
    : EARTH_AIR * Real.exp(-SEA_LATENT * (1 / heat - 1 / SEA_BOILING));
}

const [CARBON_WET_GAIN, CARBON_WET_POWER, CARBON_WET_MOST] = CARBON_WET;
const [CARBON_THICK_GAIN, CARBON_THICK_POWER] = CARBON_THICK;
const [PAIRED_GAIN, PAIRED_COLD, PAIRED_POWER, PAIRED_BEND, PAIRED_EASE] = NITROGEN_PAIRED;
const [HYDROGEN_PAIRED_GAIN, HYDROGEN_PAIRED_POWER] = HYDROGEN_PAIRED;

const CROWDED_LONE = Real.tanh(1 / CROWDED);

function crowded(airs: number): number {
  return Real.tanh(airs / CROWDED) / CROWDED_LONE;
}

function carbonAmount(partials: number[], dry: number, pull: number): number {
  const carbon = partials[CARBON] / EARTH_AIR;
  return (carbon * (carbon + crowded(dry / EARTH_AIR - carbon)) * EARTH_GRAVITY) / pull;
}

function carbonDepth(partials: number[], dry: number, heat: number, pull: number): number {
  if (!(partials[CARBON] > 0)) {
    return 0;
  }
  const floor = Math.min(
    CARBON_WET_MOST,
    CARBON_FROST + CARBON_WET_GAIN * Real.pow(partials[WATER] / EARTH_AIR, CARBON_WET_POWER),
  );
  const most = (Real.pow(heat / floor, 4) - 1) / 0.75;
  if (most <= 0) {
    return 0;
  }
  const amount = carbonAmount(partials, dry, pull);
  const plain =
    CARBON_LOG * Real.log1p(amount / CARBON_ONSET) +
    CARBON_THICK_GAIN * Real.pow(amount, CARBON_THICK_POWER);
  return plain / (1 + plain / most);
}

const PLANCK_TERMS = 3;
const PLANCK_GAIN = 15 / Real.pow(Math.PI, 4);

function planckUnder(heat: number, wave: number): number {
  const x = SECOND_RADIATION / (wave * heat);
  let sum = 0;
  for (let n = 1; n <= PLANCK_TERMS; n++) {
    sum +=
      Real.exp(-n * x) *
      (Real.pow(x, 3) / n +
        (3 * Real.pow(x, 2)) / Real.pow(n, 2) +
        (6 * x) / Real.pow(n, 3) +
        6 / Real.pow(n, 4));
  }
  return PLANCK_GAIN * sum;
}

export function planckShare(heat: number, from: number, to: number): number {
  return planckUnder(heat, to) - planckUnder(heat, from);
}

function shining(heat: number, wave: number): number {
  const x = SECOND_RADIATION / (wave * heat);
  return (PLANCK_GAIN * Real.pow(x, 4)) / Real.expm1(x);
}

function shoneGround(lit: number, held: number, passing: number): number {
  const [short, long] = OPEN_WAVES;
  if (!(Real.pow(held, 4) * planckUnder(held, long) > lit)) {
    return held;
  }
  let heat = held;
  for (let turn = 0; turn < OPEN_TURNS; turn++) {
    const share = (1 - passing) * planckUnder(heat, short) + passing * planckUnder(heat, long);
    if (!(share > 0)) {
      return 0;
    }
    const rise = (1 - passing) * shining(heat, short) + passing * shining(heat, long);
    const moved = Real.log((Real.pow(heat, 4) * share) / lit) / (4 + rise / share);
    if (turn === 0 && moved <= 0) {
      break;
    }
    heat *= Real.exp(-moved);
    if (Math.abs(moved) < OPEN_CLOSE) {
      break;
    }
  }
  return heat;
}

const [OXYGEN_FROM, OXYGEN_TO, OXYGEN_HALF] = OXYGEN_HELD;
const [HIDDEN_HALF, HIDDEN_POWER] = OXYGEN_HIDDEN;

function oxygenDepth(partials: number[], heat: number, pull: number): number {
  if (!(partials[OXYGEN] > 0)) {
    return 0;
  }
  const bars = (partials[OXYGEN] / BAR) * Math.sqrt(EARTH_GRAVITY / pull);
  const shown = 1 / (1 + Real.pow(partials[WATER] / pull / HIDDEN_HALF, HIDDEN_POWER));
  const band = planckShare(heat, OXYGEN_FROM, OXYGEN_TO);
  const blocked = (shown * band * bars) / (bars + OXYGEN_HALF);
  return blocked / (1 - blocked) / 0.75;
}

function pairedDepth(partials: number[], heat: number, pull: number): number {
  const lifted = Math.sqrt(EARTH_GRAVITY / pull);
  const nitrogen = (partials[NITROGEN] / EARTH_AIR) * lifted;
  const hydrogen = (partials[HYDROGEN] / EARTH_AIR) * lifted;
  return (
    (PAIRED_GAIN * Real.pow(200 / heat, PAIRED_COLD) * Real.pow(nitrogen, PAIRED_POWER)) /
      Real.pow(1 + nitrogen / PAIRED_BEND, PAIRED_EASE) +
    HYDROGEN_PAIRED_GAIN * Real.pow(hydrogen, HYDROGEN_PAIRED_POWER) +
    oxygenDepth(partials, heat, pull)
  );
}

function wideOf(air: number): number {
  return air > 1 ? (air * (Math.sqrt(1 + WIDENED / air) - 1)) / (Math.sqrt(1 + WIDENED) - 1) : 1;
}

function warmed(partials: number[], heat: number, pull: number, wet: boolean): number {
  const steam = partials[WATER] / EARTH_AIR;
  const dry = dryOf(partials);
  const carbon = partials[CARBON] / EARTH_AIR;
  const lone = Math.max(1, steam);
  const airy = Math.max(1, dry / EARTH_AIR - carbon + steam) / lone;
  const widened = Math.max(1, dry / EARTH_AIR + steam) / lone / airy;
  const lifted = EARTH_GRAVITY / pull;
  let depth = carbonDepth(partials, dry, heat, pull) + pairedDepth(partials, heat, pull);
  for (let index = 0; index < GAS_COUNT; index++) {
    if (LINED[index] === null || (index === WATER && !wet)) {
      continue;
    }
    const path = (partials[index] / EARTH_AIR) * lifted;
    const held =
      LINED_GAIN[index] * Real.pow(index === WATER ? path * widened : path, LINED_POWER[index]);
    depth += index === WATER ? held * wideOf(airy) * narrowOf(dry + partials[WATER]) : held;
  }
  return Real.pow(1 + 0.75 * depth, 0.25);
}

const [SCATTER_GAIN, SCATTER_POWER, SCATTER_BEND, SCATTER_EASE] = SCATTER_CURVE;

function scatteredOf(depth: number): number {
  const lift =
    (SCATTER_GAIN * Real.pow(depth, SCATTER_POWER)) /
    Real.pow(1 + SCATTER_BEND * depth, SCATTER_EASE);
  return lift / (1 + lift);
}

function passingThrough(partials: number[], pull: number, wet: boolean): number {
  const [half, steep] = OPEN_CLOSED;
  const hydrogen = partials[HYDROGEN] * Math.sqrt(EARTH_GRAVITY / pull);
  const left = wet ? reachedUnder(partials[WATER], pull) : 1;
  return left / (1 + Real.pow(hydrogen / half, steep));
}

interface Tint {
  soaked: number;
  tint: number;
  earth: number;
  paired: number;
  open: number[];
}

function overOf(scattered: number, tint: number, under = BRIGHT_AIR): number {
  const layer = SCATTER_KEPT * scatteredOf(scattered * tint);
  return layer + (Real.pow(1 - layer, 2) * under) / (1 - layer * under);
}

function tintOf(hue: number): Tint {
  const tint = Real.pow(Math.min(hue, SCATTER_HUE[2]) / SCATTER_HUE[0], SCATTER_HUE[1]);
  return {
    soaked: Math.min(1, Real.pow(SCATTER_SOAKED[0] / hue, SCATTER_SOAKED[1])),
    tint,
    earth: overOf(SCATTERED_EARTH, tint),
    paired: OXYGEN_MOST * planckShare(hue, OXYGEN_LEAST, OXYGEN_LONGEST),
    open: OPEN_WAVES.map((wave) => planckUnder(hue, wave)),
  };
}

const [OXYGEN_LEAST, OXYGEN_LONGEST, OXYGEN_MOST, OXYGEN_MIDDLE, OXYGEN_STEEP] = OXYGEN_TAKEN;

function pairsTaking(partial: number, pull: number): number {
  const taking = Real.pow(
    (partial / BAR / OXYGEN_MIDDLE) * Math.sqrt(EARTH_GRAVITY / pull),
    OXYGEN_STEEP,
  );
  return taking / (1 + taking);
}

const EARTH_TAKING = pairsTaking(EARTH_OXYGEN, EARTH_GRAVITY);

function oxygenTaken(partials: number[], pull: number, { paired }: Tint): number {
  return paired * Math.max(0, pairsTaking(partials[OXYGEN], pull) - EARTH_TAKING);
}

function throughSteam(steam: number): number {
  return 1 / (1 + Real.pow(steam / STEAM_VEIL[0], STEAM_VEIL[1]));
}

export function scatterDepth(partials: number[], pull: number): number {
  let depth = 0;
  for (let index = 0; index < GAS_COUNT; index++) {
    depth += (partials[index] / pull) * SCATTERS[index];
  }
  return depth;
}

export function acidShare(partials: number[], air: number, heat: number): number {
  const veiled = (smooth(DECK_HEAT[0], DECK_HEAT[1], heat) * partials[CARBON]) / Math.max(air, 1);
  const shone = throughSteam((DECK_TOP * partials[WATER]) / Math.max(air, 1));
  return smooth(DECK_AIR[0], DECK_AIR[1], Real.log10(Math.max(air, 1))) * veiled * shone;
}

function brightOf(
  partials: number[],
  air: number,
  pull: number,
  hue: Tint,
  heat: number,
  boiled: boolean,
): number {
  const depth = scatterDepth(partials, pull);
  const water = (partials[WATER] / pull) * SCATTERS[WATER];
  const carbon = (partials[CARBON] / pull) * SCATTERS[CARBON];
  const warm = Real.pow(Math.min(heat, CARBON_SOAKED[2]) / CARBON_SOAKED[1], CARBON_SOAKED[3]);
  const taken = depth / (1 + STEAM_SOAKED * water + CARBON_SOAKED[0] * warm * carbon);
  const reached = boiled ? throughSteam((partials[WATER] * EARTH_GRAVITY) / pull) : 1;
  const under = BRIGHT_AIR * reached;
  const lifted = overOf(taken, hue.tint, under) - under - (hue.earth - BRIGHT_AIR) * reached;
  const clear = under + Math.max(0, lifted) * (1 - (carbon * hue.soaked) / depth);
  return clear + Math.max(0, BRIGHT_DECK - clear) * acidShare(partials, air, heat);
}

export function sumOf(parts: number[]): number {
  let sum = 0;
  for (let index = 0; index < parts.length; index++) {
    sum += parts[index];
  }
  return sum;
}

const putPooled = keyingOf<Pooled>({ aloft: putKey, under: putKey });

const putPool = keyingOf<Pool>({
  water: putKey,
  scale: putKey,
  weight: putKey,
  lean: putKey,
  gas: putKey,
  first: putKey,
  second: putKey,
  parted: putKey,
  charge: putKey,
  rest: putKey,
  least: putPooled,
  kept: putKey,
});

const putBrine = keyingOf<Brine>({ pool: maybeKeyed(putPool), total: putKey, bound: putKey });

const putFloor = keyingOf<Floor>({ store: putKey, under: putKeyMade });

const putCrown = keyingOf<Crown>({ heat: putKey, leads: putKey });

const putCrusted = keyingOf<Crusted>({ gives: putKeyMade });

const putBeneath = keyingOf<Beneath>({
  rock: putKey,
  under: maybeKeyed(putKey),
  own: putKey,
  still: putKey,
  stir: putKey,
  lid: putKey,
  crown: maybeKeyed(putCrown),
  crust: maybeKeyed(putCrusted),
  least: maybeKeyed(putFloor),
});

const putLag = keyingOf<Lag>({ ground: putKey, span: putKey, limit: putKey, mass: putKey });

const putReckoned = keyingOf<Omit<Volatiles, "shift">>({
  glow: putKey,
  distance: putKey,
  pull: putKey,
  hue: putKey,
  stock: putKeys,
  pool: putKey,
  frozen: putKeyFlag,
  risen: putKeyMaybe,
  iced: putKeyMaybe,
  flow: putKeyMaybe,
  hint: putKeyMaybe,
  cold: putKeyMaybe,
  wet: (wet) => {
    putKeyFlag(wet === null);
    putKeyMaybe(wet ?? undefined);
  },
  sunk: putKeyMaybe,
  rise: putKeyMaybe,
  rimed: putKeyMaybe,
  shine: putKeyMaybe,
  brine: maybeKeyed(putBrine),
  salt: putKeyMaybe,
  exact: putKeyMaybe,
  deck: putKeyMaybe,
  slow: putKeyMaybe,
  boil: putKeyMaybe,
  well: putKeyMaybe,
  beneath: maybeKeyed(putBeneath),
  lag: maybeKeyed(putLag),
  laid: (laid) => {
    putKeyFlag(laid !== undefined);
    putKeyFlag(laid === true);
  },
  leaving: (leaving) => putKeyFlag(leaving === true),
  left: putKeyMaybe,
  open: (open) => putKeyFlag(open === true),
});

export function putVolatiles(given: Volatiles): void {
  putReckoned(given);
  putKeyMaybe(given.shift);
}

export function climateOf(given: Volatiles): Climate {
  startKey();
  putReckoned(given);
  const key = sealKey();
  const found = climates.find(key) ?? climates.keep(key, reckonedClimate(given));
  return given.shift === undefined ? found : { ...found, heat: found.heat + given.shift };
}

function humpOf(carbon: number): number {
  return Math.max(0, 1 - RUNAWAY_HUMP[1] * Real.log1p(carbon / RUNAWAY_HUMP[0]));
}

const HUMP_KEPT = 1 - (1 - RUNAWAY_EARTH[0] / RUNAWAY_LIGHT) / (1 - humpOf(RUNAWAY_EARTH[1]));

function hueRunaway(hue: number): number {
  const shift = Math.min(RUNAWAY_HEATS[1], Math.max(RUNAWAY_HEATS[0], hue)) - RUNAWAY_FROM;
  let sum = 0;
  for (let power = RUNAWAY_HUE.length - 1; power >= 0; power--) {
    sum = sum * shift + RUNAWAY_HUE[power];
  }
  return sum;
}

const SUN_RUNAWAY = hueRunaway(SUN_HEAT);

function runawayHue(hue: number): number {
  return hueRunaway(hue) / SUN_RUNAWAY;
}

export function steamTipping(mass: number, radius: number, hue: number): Tipping {
  const pull = gravityOf(mass, radius);
  return { air: 0, carbon: 0, moles: 0, pull, well: pull * radius, hue, deck: 0, slow: 0 };
}

function rockyWell(pull: number): number {
  return pull * EARTH_RADIUS * Real.pow(pull / EARTH_GRAVITY, 1 / ROCKY_PULL);
}

export function pullRunaway(pull: number, well: number, water = Number.POSITIVE_INFINITY): number {
  return wetLevel(pull).rise * swellOf(water, pull, well);
}

export function runawayLight(tipping: Omit<Tipping, "moles">): number {
  const { air, carbon, pull, well, hue, deck, slow, water } = tipping;
  const thick = RUNAWAY_LIGHT + RUNAWAY_DECADE * Real.log10(Math.max(air, 1) / RUNAWAY_AIR);
  const humid = Math.max(RUNAWAY_STEAM, thick * (HUMP_KEPT + (1 - HUMP_KEPT) * humpOf(carbon)));
  const fast = 1 / runawayHue(hue);
  const pulled = pullRunaway(pull, well, water);
  return (
    (pulled * ((1 - slow) * humid + slow * RUNAWAY_EARTH[0])) /
    ((1 - slow) * fast + slow - deck / (1 - BRIGHT_AIR))
  );
}

export function condensesUnder(pull: number, well: number, hue: number, water?: number): number {
  const last = CONDENSING.length - 1;
  const along = Math.max(0, Math.min(last, (hue - CONDENSING_FROM) / CONDENSING_STEP));
  const at = Math.min(last - 1, Math.floor(along));
  const share = CONDENSING[at] + (CONDENSING[at + 1] - CONDENSING[at]) * (along - at);
  return EARTH_LIGHT * share * pullRunaway(pull, well, water);
}

export function condensesAt(mass: number, radius: number, hue: number, water?: number): number {
  const pull = gravityOf(mass, radius);
  return condensesUnder(pull, pull * radius, hue, water);
}

export function boilsAt(given: Volatiles): number {
  return given.boil ?? airBoils(given);
}

function seaBoils(given: Volatiles, light: number): number {
  const boil = boilsAt(given);
  const own = airBoils(given);
  return light < own ? Math.min(boil, own) : boil;
}

function airBoils(given: Volatiles): number {
  let air = 0;
  for (let index = 0; index < GAS_COUNT; index++) {
    air += index === WATER ? 0 : given.stock[index];
  }
  return runawayLight({
    air,
    carbon: given.stock[CARBON],
    pull: given.pull,
    well: given.well ?? rockyWell(given.pull),
    hue: given.hue,
    deck: given.deck ?? 0,
    slow: given.slow ?? 0,
    water: given.stock[WATER],
  });
}

export function steamedGround(
  light: number,
  tipping: Tipping,
  steam: number,
  beneath?: Beneath,
  lag?: Lag,
): number {
  const { air, carbon, pull, well, hue } = tipping;
  return climateOf({
    glow: 4 * Math.PI * light,
    distance: 1,
    pull,
    hue,
    stock: stocked({ nitrogen: Math.max(0, air - carbon), "carbon dioxide": carbon, water: steam }),
    pool: 0,
    frozen: false,
    boil: 0,
    well,
    ...(beneath === undefined ? {} : { beneath }),
    ...(lag === undefined ? {} : { lag }),
  }).heat;
}

function evenly(given: Volatiles): boolean {
  return given.laid === true && given.stock[WATER] >= given.pool;
}

function mixedOf(given: Pick<Volatiles, "stock" | "wet">, cold: number): number[] {
  const partials = new Array<number>(GAS_COUNT).fill(0);
  for (let index = 0; index < GAS_COUNT; index++) {
    const stock = given.stock[index];
    if (stock > 0) {
      partials[index] = Math.min(stock, HUMIDITIES[index] * vaporAt(index, cold));
    }
  }
  if (typeof given.wet === "number" && partials[CARBON] > 0) {
    const caged = given.stock[CARBON] - HYDRATE_HELD * given.stock[WATER];
    partials[CARBON] = Math.min(partials[CARBON], Math.max(hydrateVapor(given.wet), caged));
  }
  return partials;
}

export function aloftIn(stock: number[], cold: number, wet?: number | null): number[] {
  return mixedOf({ stock, wet }, cold);
}

export interface Dissolved {
  total: number;
  aloftOf: (total: number, gone: number, passed: number) => number;
  fleeableOf?: (total: number, gone: number, passed: number) => number;
  leftAt?: (passed: number) => number;
  renewed?: boolean;
  edge?: number;
  airOf?: (total: number, gone: number, passed: number) => number;
}

export interface Fleeing {
  aloftOf: (stock: number[], under?: boolean) => number[];
  lostAt: (cooled: number) => number;
  lostOver?: (cooled: number, from: number, to: number) => number;
  dragged: number[];
  recombined: number[];
  pull: number;
}

function takenIn(aloft: number[], pull: number): number {
  let molecules = 0;
  for (let index = 0; index < GAS_COUNT; index++) {
    molecules += HEAVY[index] ? aloft[index] / (WEIGHT_LIST[index] * DALTON * pull) : 0;
  }
  return -Real.expm1(-LIGHT_TAKEN * molecules);
}

export function wantedOf(
  now: number[],
  { aloftOf, lostAt, dragged, recombined, pull }: Fleeing,
  rest = 1,
  under = false,
  lostBy: (cooled: number) => number = (cooled) => rest * lostAt(cooled),
): number[] {
  const aloft = aloftOf(now, under);
  const heavy = heavyOf(aloft);
  const cooled = cooledOf(aloft);
  const taken = takenIn(aloft, pull);
  const lost = heavy > 0 ? (taken * lostBy(cooled)) / heavy : 0;
  const lit = rest * taken * cooled;
  const freed = (index: number, amount: number) =>
    index === CARBON ? lit * recombined[index] : Math.min(amount, lit * recombined[index]);
  return now.map((amount, index) =>
    HEAVY[index] && amount > 0
      ? lost * aloft[index] + rest * dragged[index] + freed(index, amount)
      : 0,
  );
}

function partOf(
  now: number[],
  want: number[],
  carbon: number | null,
  kept: number,
  air: number,
  trace: number,
): number {
  const least = Math.max(FLED_GAS_LEAST * air, trace);
  let part = Math.min(1, (FLED_AIR_PART * kept) / sumOf(want));
  for (let index = 0; index < GAS_COUNT; index++) {
    const amount = index === CARBON && carbon !== null ? carbon : now[index];
    if (want[index] > 0 && amount > least) {
      part = Math.min(part, (FLED_GAS_PART * amount) / want[index]);
    }
  }
  return part;
}

function steadyPart(
  leftAt: (passed: number) => number,
  passed: number,
  longest: number,
  body: number,
  highestOf: () => number,
  trace: number,
): number {
  const here = leftAt(passed);
  const fallen = Math.max(FLED_GAS_PART * here, FLED_GAS_LEAST * body, trace);
  const steadyOver = (part: number) => {
    const change = leftAt(passed + part) - here;
    return change > 0
      ? change <= FLED_AIR_PART * highestOf()
      : -change <= Math.max(fallen, FLED_TRACE * highestOf());
  };
  const steadyWithin = (part: number) => steadyOver(part) && steadyOver(part / 2);
  let part = longest;
  while (part > FLED_REST_LEAST && !steadyWithin(part)) {
    part /= 2;
  }
  return part;
}

function fleeableIn({ fleeableOf }: Dissolved, total: number, gone: number, passed: number) {
  return fleeableOf?.(total, gone, passed) ?? total;
}

function takenToEdge(
  airAfter: (took: number) => number,
  standing: number,
  edge: number,
  most: number,
): number {
  const overOf = (took: number) => airAfter(took) - edge;
  if (overOf(most) > 0) {
    return most;
  }
  let before = { took: 0, over: standing - edge };
  return bracketedRoot(overOf, 0, most, FLED_EDGE_NEAR * edge, "root", {
    start: standing - edge,
    step: (took, over) => {
      const next = took - (over * (took - before.took)) / (over - before.over);
      before = { took, over };
      return next;
    },
  }).value;
}

export function fledApart(
  stock: number[],
  fleeing: Fleeing,
  dissolved: Dissolved | null = null,
): number[] {
  return fledWithin(stock, fleeing, dissolved).gone;
}

export interface Fled {
  gone: number[];
  fallen: number;
}

export function fledWithin(
  stock: number[],
  fleeing: Fleeing,
  dissolved: Dissolved | null = null,
  least = 0,
  below: number[] | null = null,
): Fled {
  let fallen = 1;
  const now = [...stock];
  const gone = stock.map(() => 0);
  const whole = stock.map((amount, index) => amount + (below?.[index] ?? 0));
  const pooled = [...whole];
  const aloftShare = stock.map((amount, index) => (whole[index] > 0 ? amount / whole[index] : 1));
  const trace = FLED_TRACE * heavyOf(stock);
  const leftAt = dissolved?.leftAt;
  const renewed = dissolved?.renewed === true;
  let highest = 0;
  const highestOf = () => Math.max(highest, gone[CARBON]);
  const openAt =
    dissolved === null || leftAt === undefined
      ? undefined
      : (passed: number) => {
          const left = Math.max(0, leftAt(passed) - gone[CARBON]);
          const open = fleeableIn(dissolved, left, gone[CARBON], passed);
          highest = Math.max(highest, open);
          return open;
        };
  const edge = dissolved?.edge ?? 0;
  let total = dissolved?.total ?? null;
  let read = 1;
  let rest = 1;
  let steady = 1;
  let fresh = false;
  let parts = 0;
  while (rest > FLED_REST_LEAST) {
    if (parts >= FLED_PARTS_MOST) {
      missedAt("escape");
      break;
    }
    parts += 1;
    if (dissolved !== null && leftAt !== undefined && openAt !== undefined) {
      const start = 1 - rest;
      steady = steadyPart(
        openAt,
        start,
        Math.min(rest, 2 * steady),
        heavyOf(now),
        highestOf,
        trace,
      );
      const rising = openAt(start + steady) > openAt(start);
      read = start + (rising ? steady : steady / 2);
      total = Math.max(0, leftAt(read) - gone[CARBON]);
      const before = Math.max(0, leftAt(start) - gone[CARBON]);
      fresh =
        fleeableIn(dissolved, total, gone[CARBON], read) >
        2 * fleeableIn(dissolved, before, gone[CARBON], start);
      now[CARBON] = dissolved.aloftOf(total, gone[CARBON], read);
    }
    const carbon =
      dissolved === null || total === null
        ? null
        : fleeableIn(dissolved, total, gone[CARBON], read);
    const body = heavyOf(now);
    if (Number.isNaN(body)) {
      missedAt("number");
    }
    if (!(body > 0)) {
      if (leftAt === undefined) {
        break;
      }
      rest -= steady;
      continue;
    }
    const airAfter = (took: number) => {
      const left = Math.max(0, (total ?? 0) - took);
      return dissolved?.airOf?.(left, gone[CARBON] + took, read) ?? left;
    };
    const standing = total === null || !(edge > 0) ? 0 : airAfter(0);
    const under = edge > 0 && standing <= edge * (1 + FLED_EDGE_NEAR);
    const begun = 1 - rest;
    const { lostOver } = fleeing;
    const soon = LIT_SOON * Math.min(rest, steady);
    const want =
      lostOver === undefined
        ? wantedOf(now, fleeing, rest, under)
        : wantedOf(now, fleeing, rest, under, (cooled) =>
            Math.max(
              lostOver(cooled, begun, 1),
              (rest / soon) * lostOver(cooled, begun, begun + soon),
            ),
          );
    if (!(sumOf(want) > 0)) {
      if (leftAt === undefined) {
        break;
      }
      rest -= steady;
      continue;
    }
    const held = carbon === null ? 0 : Math.max(0, carbon - now[CARBON]);
    const kept = body + held;
    const cutting =
      fresh || renewed ? want.map((amount, index) => (index === CARBON ? 0 : amount)) : want;
    const small = kept < trace ? 1 : partOf(now, cutting, carbon, kept, body, trace) || 1;
    const longest = leftAt === undefined ? 1 : Math.min(1, steady / rest);
    const leavingIn = (part: number) =>
      lostOver === undefined
        ? want.map((amount) => part * amount)
        : wantedOf(now, fleeing, part * rest, under, (cooled) =>
            lostOver(cooled, begun, begun + part * rest),
          );
    let even = Math.min(small, longest);
    while (lostOver !== undefined && even < longest) {
      const longer = Math.min(longest, LIT_LONGER * even);
      const taking = leavingIn(longer).map((amount, index) => (cutting[index] > 0 ? amount : 0));
      if (partOf(now, taking, carbon, kept, body, trace) < 1) {
        break;
      }
      even = longer;
    }
    const edged = edge > 0 && !under && want[CARBON] > 0;
    const stays = lostOver !== undefined && edged && airAfter(leavingIn(even)[CARBON]) > edge;
    const part =
      edged && !stays
        ? takenToEdge(airAfter, standing, edge, even * want[CARBON]) / want[CARBON]
        : even;
    const leaving = leavingIn(part);
    for (let index = 0; index < GAS_COUNT; index++) {
      if (!(want[index] > 0)) {
        continue;
      }
      if (index === CARBON && renewed) {
        gone[index] += leaving[index];
      } else if (index === CARBON && carbon !== null && total !== null && dissolved !== null) {
        const took = Math.min(carbon, leaving[index]);
        total -= took;
        gone[index] += took;
        now[index] = dissolved.aloftOf(total, gone[index], read);
      } else {
        const took = Math.min(pooled[index], leaving[index]);
        gone[index] += took;
        pooled[index] -= took;
        now[index] = pooled[index] * aloftShare[index];
      }
    }
    rest *= 1 - part;
    if (fallen === 1 && now[NITROGEN] < least) {
      fallen = 1 - rest;
    }
  }
  return { gone: whole.map((amount, index) => (amount > 0 ? gone[index] / amount : 0)), fallen };
}

export function groundOf({ stock, brine }: Volatiles, index: number, partial: number): number {
  if (index !== CARBON || brine === undefined) {
    return stock[index] - partial;
  }
  const { total, bound, pool } = brine;
  const both = pool === undefined ? partial : partial + soakedUnder(partial, pool);
  const adsorbed = bound > 0 && partial > 0 ? bound * Real.pow(partial, ADSORBED_POWER) : 0;
  return Math.max(0, total - both - adsorbed);
}

export function staysAloft({ stock }: Volatiles, cold: number): boolean {
  return stock.every((amount, index) => amount <= HUMIDITIES[index] * vaporAt(index, cold));
}

export function holdsAny(given: Volatiles, climate: Climate, from: number, to: number): boolean {
  if (climate.air === 0) {
    return sumOf(mixedOf(given, Math.max(from, to))) >= TRACE_AIR;
  }
  const even = evenly(given);
  const cold = Math.min(from, to);
  for (let index = 0; index < GAS_COUNT; index++) {
    const stock = given.stock[index];
    if (
      stock > 0 &&
      !(even && index === WATER) &&
      stock > HUMIDITIES[index] * vaporAt(index, cold)
    ) {
      return true;
    }
  }
  return false;
}

export function sentAround(mean: number, sent: (heat: number) => number): Sent {
  const last = SENT_AT.length - 1;
  let heats = NONE;
  let lights = NONE;
  let slopes = NONE;
  const fill = () => {
    heats = new Float64Array(SENT_AT.length);
    lights = new Float64Array(SENT_AT.length);
    slopes = new Float64Array(SENT_AT.length);
    for (let at = 0; at <= last; at++) {
      heats[at] = SENT_AT[at] * mean;
      lights[at] = sent(heats[at]);
    }
    const steep = (at: number) => (lights[at + 1] - lights[at]) / (heats[at + 1] - heats[at]);
    for (let at = 1; at < last; at++) {
      const below = heats[at] - heats[at - 1];
      const above = heats[at + 1] - heats[at];
      slopes[at] = (above * steep(at - 1) + below * steep(at)) / (below + above);
    }
    slopes[0] = steep(0);
    slopes[last] = steep(last - 1);
  };
  const read = (heat: number, along: boolean) => {
    if (heats === NONE) {
      fill();
    }
    let low = 0;
    while (low < last - 1 && heats[low + 1] <= heat) {
      low += 1;
    }
    const width = heats[low + 1] - heats[low];
    const part = (heat - heats[low]) / width;
    if (part < 0 || part > 1) {
      const end = part < 0 ? 0 : last;
      return along ? slopes[end] : lights[end] + slopes[end] * (heat - heats[end]);
    }
    const bend = slopes[low] * width;
    const turn = slopes[low + 1] * width;
    const rise = lights[low + 1] - lights[low];
    const third = bend + turn - 2 * rise;
    const second = 3 * rise - 2 * bend - turn;
    return along
      ? (3 * third * part * part + 2 * second * part + bend) / width
      : lights[low] + part * (bend + part * (second + part * third));
  };
  return { light: (heat) => read(heat, false), slope: (heat) => read(heat, true) };
}

export function seaLit({ laid, frozen }: Volatiles): boolean {
  return laid === true && !frozen;
}

function tracedOf(partials: number[]): { trace?: number[] } {
  return sumOf(partials) > 0 ? { trace: partials } : {};
}

const frozenBright = ({ hue, risen }: Volatiles): number => brightWith(iceAlbedo(hue)[0], risen);

function bareClimate(given: Volatiles, partials: number[]): Climate {
  const flow = given.flow ?? 0;
  const lying = seaLit(given);
  const bright = given.frozen ? frozenBright(given) : lying ? BRIGHT_AIR : BRIGHT_ROCK;
  const lifted = (lying ? given.rise : given.rimed) ?? 0;
  const shine = given.shine ?? 1;
  const lit = (lightAt(given.glow, given.distance) * (1 - bright - lifted)) / (4 * shine);
  const heat = heldHeat(lit + flow / shine);
  const dark = heldHeat(Math.max(0, flow) / shine);
  const slopeAt = (at: number) => 4 * RADIATION * Real.pow(at, 3);
  const sent = { light: (at: number) => RADIATION * Real.pow(at, 4), slope: slopeAt };
  return {
    air: 0,
    gases: [],
    heat,
    dark,
    bright,
    slope: slopeAt(heat),
    sent,
    passed: 1,
    ...tracedOf(partials),
  };
}

function passedOf(taken: number, heat: number): number {
  const given = Real.pow(heat, 4) - SKY_FOURTH;
  return given > taken ? taken / given : 1;
}

function icedClimate(given: Volatiles, iced: number): Climate {
  const { pull, flow = 0, rimed = 0, cold = Number.POSITIVE_INFINITY } = given;
  const bright = Math.min(BRIGHT_MOST, iced + rimed);
  const lit = (lightAt(given.glow, given.distance) * (1 - bright)) / 4;
  const bare = vaporHeat(lit + flow);
  const partials = mixedOf(given, Number.isFinite(cold) ? cold : bare);
  partials[WATER] = Math.min(partials[WATER], THAWING_VAPOR);
  let heat = bare;
  for (let round = 0; round < ICED_ROUNDS; round++) {
    heat = bare * warmed(partials, heat, pull, false);
  }
  const air = sumOf(partials);
  const aired = air >= TRACE_AIR;
  return {
    air: aired ? air : 0,
    gases: aired ? partials.map((part) => part / air) : [],
    heat,
    dark: heldHeat(Math.max(0, flow)),
    bright: iced,
    slope: 4 * RADIATION * Real.pow(heat, 3),
    passed: passedOf((lit + flow) / RADIATION, heat),
    sent: {
      light: (at) => vaporSent((at * bare) / heat),
      slope: (at) => (vaporSlope((at * bare) / heat) * bare) / heat,
    },
    ...(aired ? { radiant: heldHeat(lit + flow) } : tracedOf(partials)),
  };
}

function reckonedClimate(given: Volatiles): Climate {
  if (given.iced !== undefined) {
    return icedClimate(given, given.iced);
  }
  if (sumOf(given.stock) < TRACE_AIR) {
    return bareClimate(given, mixedOf(given, given.cold ?? Number.POSITIVE_INFINITY));
  }
  const runaway = lightAt(given.glow, given.distance) >= boilsAt(given);
  const hue = tintOf(given.hue);
  const spread = 16 * Math.PI * RADIATION * Real.pow(given.distance, 2);
  const flow = given.flow ?? 0;
  const own = flow / RADIATION;
  const cold = given.cold ?? Number.POSITIVE_INFINITY;
  const mixed = given.cold === undefined ? null : mixedOf(given, cold);
  const lying = seaLit(given);
  const light = lightAt(given.glow, given.distance);
  const well = given.well ?? rockyWell(given.pull);
  const settle = (pooled: boolean, boiled = false, swollen: Sea | null = null) => {
    const limit = boiled ? condensesUnder(given.pull, well, given.hue, given.stock[WATER]) : 0;
    const veilOf = (partials: number[]) =>
      boiled ? throughSteam((partials[WATER] * EARTH_GRAVITY) / given.pull) : 1;
    const groundOver = (
      lit: number,
      inner: number,
      aloft: number,
      partials: number[],
      heat: number,
      brink: number,
    ) => {
      const bare = Real.pow(lit + inner, 0.25);
      const held = bare * warmed(partials, heat, given.pull, !boiled);
      const passing = passingThrough(partials, given.pull, !boiled);
      const shone = lit * (hue.open[0] + passing * (hue.open[1] - hue.open[0])) + inner;
      const grown = Math.max(bare, shoneGround(shone, held, passing));
      const gain = grown / bare;
      const above = aloft * lit;
      if (boiled) {
        const wet = partials[WATER];
        const company = companyOf(partials);
        const shining = RADIATION * lit;
        const { ground, sent } = swollenSteam(
          shining,
          lit / brink,
          wet,
          given.pull,
          well,
          given.hue,
          company,
        );
        const left = shining > 0 ? sent / shining : 1;
        const reached = reachedUnder(wet, given.pull) * (lit - above) * left + inner;
        const spent = (veilOf(partials) * above) / 2;
        return Real.pow(Real.pow(ground, 4) + (Real.pow(gain, 4) - 1) * reached - spent, 0.25);
      }
      return above > 0
        ? Real.pow(Real.pow(grown, 4) - above * (Real.pow(gain, 4) - 0.5), 0.25)
        : grown;
    };
    const skied = (ground: number) => Real.pow(Real.pow(ground, 4) + SKY_FOURTH, 0.25);
    const clouded = pooled ? BRIGHT_AIR : 0;
    const dimmed = (bright: number, taken: number) =>
      bright - taken * Math.max(0, bright - clouded);
    const partialsAt = (heat: number, held?: number[]) => {
      const partials = (held ?? mixed)?.slice() ?? mixedOf(given, heat);
      const dry = dryOf(partials);
      const wet = given.stock[WATER];
      if (boiled) {
        partials[WATER] = wet;
      } else if (pooled || evenly(given)) {
        partials[WATER] = Math.min(wet, HUMIDITIES[WATER] * seaVapor(heat));
      } else if (held === undefined && cold > heat && wet > 0) {
        partials[WATER] = Math.min(wet, HUMIDITIES[WATER] * vaporAt(WATER, heat));
      }
      if (pooled && partials[WATER] > dry) {
        partials[WATER] = Math.max(partials[WATER], Math.min(wet, waterVapor(heat) - dry));
      }
      return partials;
    };
    const roundAt = (heat: number) => {
      const partials = partialsAt(heat);
      const air = sumOf(partials);
      const thick = air > THICK_AIR;
      const taken = oxygenTaken(partials, given.pull, hue);
      const bright = thick
        ? dimmed(brightOf(partials, air, given.pull, hue, heat, boiled), taken * veilOf(partials))
        : given.frozen
          ? frozenBright(given)
          : lying
            ? BRIGHT_AIR
            : BRIGHT_DUST;
      const lifted = (thick || lying ? given.rise : given.rimed) ?? 0;
      const albedo = Math.min(BRIGHT_MOST, bright + lifted);
      const shine = thick ? 1 : (given.shine ?? 1);
      const inner = own / shine;
      const lit = (given.glow * (1 - albedo)) / (spread * shine);
      const aloft = pooled ? 0 : Math.min(1, taken / (1 - albedo));
      const brink = (lit * limit) / light;
      const next = Math.max(
        swollen?.heat ?? 0,
        skied(groundOver(lit, inner, aloft, partials, heat, brink)),
      );
      return { air, partials, next, inner, lit, aloft, bright, brink };
    };
    const start = (lightAt(given.glow, given.distance) * (1 - BRIGHT_AIR)) / 4;
    let heat = given.hint ?? heldHeat(start + flow);
    const from = heat;
    const exact = given.exact ?? CLIMATE_EXACT;
    const lawOf = (at: number) => {
      const held = partialsAt(at);
      const wet = given.stock[WATER];
      const marks = [
        sumOf(held) > THICK_AIR,
        at >= WATER_CRITICAL[0],
        at >= WATER_TRIPLE[0],
        cold > at,
        pooled && Math.min(wet, HUMIDITIES[WATER] * seaVapor(at)) > dryOf(held),
      ];
      for (const [index, part] of held.entries()) {
        marks.push(part < given.stock[index]);
      }
      return marks.map((mark) => (mark ? 1 : 0)).join("");
    };
    let air = sumOf(given.stock);
    let partials = given.stock;
    let bright = BRIGHT_AIR;
    let lit = 0;
    let inner = own;
    let aloft = 0;
    let brink = 0;
    let trailed = 0;
    let first = 0;
    let second = 0;
    let met = false;
    for (let round = 0; round < CLIMATE_ROUNDS; round++) {
      const found = roundAt(heat);
      const moved = found.next - heat;
      const settled =
        Math.abs(moved) <= exact * heat &&
        Math.abs(found.air - air) <= exact * Math.max(found.air, 1);
      ({ air, partials, bright, lit, inner, aloft, brink } = found);
      if (settled) {
        met = true;
        break;
      }
      heat += 0.5 * moved;
      if (trailed === 0) {
        first = heat;
        trailed = 1;
      } else if (trailed === 1) {
        second = heat;
        trailed = 2;
      } else {
        const third = heat;
        const bend = third - 2 * second + first;
        const leap = bend === 0 ? 0 : -Real.pow(third - second, 2) / bend;
        heat =
          Math.abs(leap) <= CLIMATE_LEAP * Math.abs(third - second) && third + leap > 0
            ? third + leap
            : third;
        trailed = 0;
      }
    }
    if (!met) {
      const walked = firstZero((at) => roundAt(at).next - at, lawOf, from, exact, CLIMATE_ROUNDS);
      if (walked.met) {
        heat = walked.at;
        ({ air, partials, bright, lit, inner, aloft, brink } = roundAt(heat));
      } else {
        missedAt("climate");
      }
    }
    const salt = given.salt ?? 0;
    const sea =
      !boiled &&
      given.stock[WATER] - partials[WATER] >= given.pool &&
      given.laid !== false &&
      liquidAt(heat, air, salt);
    const settledAir = air;
    const settledHeat = heat;
    const spareOf = (limit: number) =>
      RADIATION * lit * (1 - limit / lightAt(given.glow, given.distance));
    const warmedFrom = (ground: number) => {
      if (!boiled) {
        return ground;
      }
      const { beneath, lag, pull } = given;
      if (beneath === undefined) {
        return Real.pow(Real.pow(ground, 4) + own, 0.25);
      }
      const load = { press: air, wet: moleShareOf(partials, WATER) * air };
      if (lag === undefined) {
        return deepGround(ground, beneath, partials[WATER], pull, load);
      }
      return warmedGround(ground, beneath, partials[WATER], pull, lag, spareOf(lag.limit), load);
    };
    let settled: ReturnType<typeof roundAt> | null = null;
    const sent = (at: number) => {
      settled ??= roundAt(settledHeat);
      const { lit, inner, aloft, brink } = settled;
      if (swollen !== null && settled.next <= swollen.heat) {
        const share = seaTakes(seaAt(at, given.pull, well)) / seaTakes(swollen);
        return RADIATION * (lit + inner) * share;
      }
      const lying = partialsAt(Math.min(at, CRITICAL), partials);
      const ground = groundOver(lit, inner, aloft, lying, at, brink);
      return (givenOff(at) * (lit + inner)) / Real.pow(ground, 4);
    };
    const steepness = () => {
      const { lit, inner, aloft, partials: held, brink } = roundAt(settledHeat);
      const bare = Real.pow(lit + inner, 0.25);
      const near = Math.max(bare * (1 - LIGHT_STEP), Real.pow(Math.max(0, inner), 0.25));
      const far = bare * (1 + LIGHT_STEP);
      const groundAt = (heat: number) =>
        warmedFrom(
          skied(groundOver(Real.pow(heat, 4) - inner, inner, aloft, held, settledHeat, brink)),
        );
      return (
        (RADIATION * (Real.pow(far, 4) - Real.pow(near, 4))) / (groundAt(far) - groundAt(near))
      );
    };
    const ground = warmedFrom(settledHeat);
    const shine = settledAir > THICK_AIR ? 1 : (given.shine ?? 1);
    const { beneath, lag } = given;
    const steamed = boiled && beneath !== undefined;
    const through = steamed
      ? letThrough(settledHeat, ground, partials[WATER], given.pull)
      : RADIATION * inner * shine;
    const kept = lag?.limit ?? (beneath?.least === undefined ? 0 : limit);
    const passing = steamed ? Math.max(through, -spareOf(kept)) : through;
    const shaded =
      aloft > 0
        ? warmedFrom(skied(groundOver(lit, inner, 0, partials, settledHeat, brink)))
        : ground;
    const unlit = boiled
      ? Real.pow(ground, 4) -
        Real.pow(groundOver(lit, 0, aloft, partials, settledHeat, brink), 4) -
        SKY_FOURTH
      : inner > 0
        ? (Real.pow(shaded, 4) - SKY_FOURTH) * (inner / (lit + inner))
        : 0;
    return {
      air: settledAir,
      heat: ground,
      sea,
      thawed: heat >= freezingOf(salt),
      bright,
      slope: () =>
        boiled
          ? steepness()
          : (sent(settledHeat + SLOPE_STEP) - sent(settledHeat - SLOPE_STEP)) / (2 * SLOPE_STEP),
      sent: boiled ? undefined : sentAround(settledHeat, sent),
      dark: Real.pow(Math.max(0, unlit) + SKY_FOURTH, 0.25),
      passed: passedOf(lit + inner, shaded),
      gases: partials.map((part) => part / Math.max(settledAir, 1e-12)),
      radiant: heldHeat(RADIATION * lit * shine + passing),
    };
  };
  const calm = runaway ? null : settle(true);
  const swelling =
    calm === null || given.open !== true || given.rise === undefined || given.boil === Infinity
      ? null
      : swollenSea(
          Math.min(
            1,
            (Math.max(0, 1 - given.rise / (1 - BRIGHT_AIR)) * light) / seaBoils(given, light),
          ),
          given.pull,
          well,
          given.stock[WATER],
        );
  const swollen =
    calm === null || swelling === null || swelling.heat <= calm.heat
      ? null
      : settle(true, false, swelling);
  const mild = swollen?.thawed ? swollen : calm?.sea ? calm : null;
  const dry = mild ?? settle(false, calm === null);
  const leavesSea =
    given.stock[WATER] - (dry.gases[WATER] ?? 0) * dry.air >= given.pool &&
    liquidAt(dry.heat, dry.air, given.salt ?? 0);
  const found = mild === null && calm !== null && calm.heat >= CRITICAL && leavesSea ? calm : dry;
  if (found.air < TRACE_AIR) {
    return bareClimate(
      given,
      found.gases.map((share) => share * found.air),
    );
  }
  return {
    air: found.air,
    gases: found.gases,
    heat: found.heat,
    dark: found.dark,
    bright: found.bright,
    slope: found.slope(),
    passed: found.passed,
    radiant: found.radiant,
    ...(found === swollen ? { swollen: true } : {}),
    ...(found.sent === undefined ? {} : { sent: found.sent }),
  };
}

export function tracesOf(mass: number): Record<Trace, number> {
  const rich = Math.min(RICH_MOST, RICH_JUPITER * Real.pow(mass / JUPITER_MASS, RICH_POWER));
  return {
    methane: SUN_TRACES.methane * rich,
    ammonia: SUN_TRACES.ammonia * Math.min(RICH_JUPITER, rich),
    sulfide: SUN_TRACES.sulfide * rich,
    water: SUN_TRACES.water * rich,
  };
}

export function sulfideVapor(heat: number): number {
  const [most, steep] = SULFIDE_VAPOR;
  return BAR * Real.exp(most - steep / heat);
}

export function saltedShare(
  ammonia: number,
  sulfide: number,
  heat: number,
  pressure: number,
): number {
  const [most, steep] = SALT_VAPOR;
  const free = Real.pow(EARTH_AIR / pressure, 2) * Real.pow(10, most - steep / heat);
  const over = Math.abs(ammonia - sulfide);
  const left = (2 * free) / (over + Math.sqrt(over * over + 4 * free));
  return Math.max(0, Math.min(ammonia, sulfide) - left);
}

export function gasAlbedo(mass: number): number {
  const [light, heavy] = BRIGHT_GAS_MASS;
  const [dim, bright] = BRIGHT_GAS;
  const share = Real.log(mass / light) / Real.log(heavy / light);
  return dim + (bright - dim) * Math.max(0, Math.min(1, share));
}

export function envelopeOf(mass: number, glow: number, distance: number, inner: number): Climate {
  const heat = Real.pow(
    Real.pow(balanceHeat(glow, distance, gasAlbedo(mass)), 4) + Real.pow(inner, 4),
    0.25,
  );
  const { sulfide, ...deep } = tracesOf(mass);
  const salted = saltedShare(deep.ammonia, sulfide, heat, EARTH_AIR);
  const traces: Partial<Record<Gas, number>> = { ...deep, ammonia: deep.ammonia - salted };
  const broken: Partial<Record<Gas, number>> = {
    methane: smooth(900, 1300, heat),
    ammonia: smooth(500, 800, heat),
  };
  const kept = GASES.map((gas) =>
    Math.min((traces[gas] ?? 0) * (1 - (broken[gas] ?? 0)), vaporOf(gas, heat) / EARTH_AIR),
  );
  const light = 1 - kept.reduce((sum, share) => sum + share, 0);
  const gases = GASES.map((gas, index) =>
    gas === "hydrogen"
      ? SUN_HYDROGEN * light
      : gas === "helium"
        ? (1 - SUN_HYDROGEN) * light
        : kept[index],
  );
  return { air: 0, gases, heat, dark: inner, passed: 1 };
}

export function cloudsOf(physics: Physics): string {
  if (!wrapped(physics) || physics.mass >= STAR_LEAST) {
    return openOf(physics) > 0 ? "water" : "none";
  }
  const { heat, mass } = physics;
  const { methane, ammonia, sulfide, water } = tracesOf(mass);
  const salted = saltedShare(ammonia, sulfide, heat, EARTH_AIR);
  const decks: [name: string, share: number, held: number][] = [
    ["methane", methane, vaporOf("methane", heat)],
    ["hydrogen sulfide", sulfide - salted, sulfideVapor(heat)],
    ["ammonia", ammonia - salted, vaporOf("ammonia", heat)],
    ["ammonium hydrosulfide", salted, 0],
    ["water", water, vaporOf("water", heat)],
  ];
  const deck = decks.find(([, share, held]) => share > held / EARTH_AIR);
  const dusty = heat > DUST_HEAT[0] && heat < DUST_HEAT[1];
  return deck?.[0] ?? (dusty ? "rock and iron" : "none");
}

export function roughOf(physics: Physics): number {
  const solid = physics.iron + physics.rock + physics.ice;
  if (solid <= 0 || wrapped(physics)) {
    return 0;
  }
  const round = ROUND_ROCK - (ROUND_ROCK - ROUND_ICE) * (physics.ice / solid);
  const stiff = 1 - Math.min(1, 2 * moltenOf(physics));
  return stiff * (1 - smooth(0.5, 1.5, physics.radius / round));
}

export function meltingAt(pressure: number, steam: number): number {
  return ROCK_MELT + solidusRise(pressure) - solidusFall(steam);
}

export function moltenOf(physics: Physics): number {
  if (wrapped(physics)) {
    return 0;
  }
  const even = smooth(4, 6, Real.log10(Math.max(physics.air, 1)));
  const noon = Math.SQRT2 * physics.heat;
  const melts = meltingAt(physics.air, partialOf(physics, WATER));
  const lit = noon <= melts ? 0 : 0.5 * (1 - Real.pow(melts / noon, 4));
  const whole = smooth(melts - 100, melts + 100, physics.heat);
  return lit + (whole - lit) * even;
}

export function columnOf(mass: number, radius: number): number {
  return (gravityOf(mass, radius) * mass) / (4 * Math.PI * Real.pow(radius, 2));
}

export function aloftOf(
  physics: Pick<Physics, "mass" | "radius" | "ice"> & Partial<Pick<Physics, "air" | "gases">>,
): number {
  const steam = (physics.gases?.[GASES.indexOf("water")] ?? 0) * (physics.air ?? 0);
  return steam > 0 ? Math.min(physics.ice, steam / columnOf(physics.mass, physics.radius)) : 0;
}

export function sentBetween(hard: (time: number) => number, from: number, to: number): number {
  return pouredBetween(hard, from, to);
}

export function sentAfter(hard: (time: number) => number, from: number): number {
  const steps = Math.max(1, Math.ceil(XUV_STEPS * Real.log10(XUV_END / from)));
  let sum = 0;
  for (let step = 0; step < steps; step++) {
    sum += sentBetween(
      hard,
      from * Real.pow(XUV_END / from, step / steps),
      from * Real.pow(XUV_END / from, (step + 1) / steps),
    );
  }
  return sum;
}

export function strippedShare(
  mass: number,
  radius: number,
  sent: number,
  distance: number,
): number {
  const dose = sent / (4 * Math.PI * Real.pow(distance, 2));
  return (XUV_SHARE * Math.PI * Real.pow(radius, 3) * dose) / (GRAVITY * Real.pow(mass, 2));
}

export function heldOf(
  physics: Pick<Physics, "mass" | "ice"> & Partial<Pick<Physics, "vent">>,
): number {
  const held = (physics.vent?.held ?? 0) / physics.mass;
  return held >= (1 - HELD_ROUNDED) * physics.ice ? physics.ice : held;
}

export function liquidAt(heat: number, air: number, salt: number): boolean {
  return (
    heat >= freezingOf(salt) &&
    heat < CRITICAL &&
    activityOf(salt) * waterVapor(heat) * (1 - SEA_ROUNDING) <= air
  );
}

export function seaCover(
  physics: Pick<
    Physics,
    "mass" | "radius" | "iron" | "rock" | "ice" | "gas" | "heat" | "air" | "gases"
  > &
    Partial<Pick<Physics, "vent" | "bands">>,
): number {
  if (wrapped(physics)) {
    return 0;
  }
  const { bands } = physics;
  if (bands !== undefined) {
    return bands.open > 0 ? bands.flooded : 0;
  }
  const vapor = (shareOf(physics, "water") * physics.air) / columnOf(physics.mass, physics.radius);
  const liquid = physics.ice - vapor - heldOf(physics);
  if (!liquidAt(physics.heat, physics.air, 0)) {
    return 0;
  }
  return coverOf(
    liquid * physics.mass,
    physics.mass,
    physics.radius,
    rockBedOf(physics.mass, physics.radius, false, 0),
  );
}

export function openOf(physics: Physics): number {
  return physics.bands === undefined || wrapped(physics) ? seaCover(physics) : physics.bands.open;
}

export function floodedOf(physics: Physics): number {
  const { bands } = physics;
  if (bands === undefined || wrapped(physics)) {
    return seaCover(physics);
  }
  return bands.wet > 0 || physics.ice < ICY_SHARE ? bands.flooded : 0;
}

export function iceOf(physics: Physics): number {
  return physics.bands === undefined || wrapped(physics) ? 0 : physics.bands.ice;
}

export function heatStore(physics: Physics, season: number): number {
  const pull = gravityOf(physics.mass, physics.radius);
  if (wrapped(physics)) {
    return (GAS_STORE * EARTH_AIR) / pull;
  }
  const air = (AIR_STORE * physics.air) / pull;
  const sea = seaCover(physics) * WATER_STORE * SEA_DEPTH;
  const ground = ROCK_STORE * Math.sqrt((ROCK_CREEP * season) / Math.PI);
  return air + sea + ground;
}

function easeUnder(lit: number, black: number, star: number): number {
  if (!(lit > black) || !Number.isFinite(star)) {
    return 1;
  }
  return lit < star ? Real.log(star / lit) / Real.log(star / black) : 0;
}

export function easeOf(climate: Climate, light: number): number {
  const { air, heat, dark, bright, slope, sent } = climate;
  if (!(air > 0) || sent !== undefined || bright === undefined || slope === undefined) {
    return 1;
  }
  return (light * (1 - bright)) / (slope * heat * (1 - Math.min(1, Real.pow(dark / heat, 4))));
}

export function swingOf(
  physics: Physics,
  sun: number,
  sweep: number,
  season: number,
  dark = starHeat(physics.glow, physics.radius),
  star = Number.POSITIVE_INFINITY,
  ease = 1,
): [coldest: number, hottest: number] {
  if (sweep <= 0 || season <= 0 || physics.light <= 0) {
    return [physics.heat, physics.heat];
  }
  const part = Math.min(1, sun / physics.light);
  const own = Math.min(1, Real.pow(dark / physics.heat, 4));
  const slack = heatStore(physics, season) / (4 * RADIATION * Real.pow(physics.heat, 3));
  const follow = 1 / Real.hypot(1, (2 * Math.PI * slack) / season);
  const even = litReach(1, sweep);
  const most = easeUnder(physics.heat * Real.pow(1 - own, 0.25), heldHeat(physics.light / 4), star);
  const at = (reach: number) => {
    const lit = 1 + part * (Real.pow(even / reach, 2) - 1);
    const bare = Real.pow(1 + (1 - own) * (lit - 1), (lit > 1 ? Math.min(ease, most) : ease) / 4);
    return physics.heat * (1 + follow * (bare - 1));
  };
  return [at(1 + sweep), at(1 - sweep)];
}

export function starSize(star: Star): number {
  return withinOf(star)?.stage === "prime"
    ? 1
    : star.radius / settledIn(star.mass, star.metals ?? 0).radius;
}

export const EARTH_LIGHT = 1361;
export const EARTH_SEEN = EARTH_LIGHT * seenShare(SUN_HEAT);

export function aliveOf(physics: Physics): boolean {
  return physics.biota === undefined ? physics.life > 0 : physics.biota.since !== null;
}

export function classOf(physics: Physics): string {
  const earths = physics.mass / EARTH_MASS;
  if (physics.mass >= STAR_LEAST) {
    const dense = densityOf(physics.mass, physics.radius);
    if (physics.radius < 1.5 * holeRadius(physics.mass)) {
      return "black hole";
    }
    if (dense > DENSE_STAR[0]) {
      return dense > DENSE_STAR[1] ? "neutron star" : "white dwarf";
    }
    const shades: [number, string][] = [
      [3900, "red"],
      [5300, "orange"],
      [6100, "yellow"],
      [7400, "yellow-white"],
      [11000, "white"],
      [30000, "blue-white"],
    ];
    const shade = shades.find(([heat]) => physics.heat < heat)?.[1] ?? "blue";
    const size = starSize(physics);
    if (size < STAR_SIZES[0]) {
      return physics.mass < SUBDWARF_MASS * SUN_MASS ? "hot subdwarf" : "Wolf-Rayet star";
    }
    const gassy = physics.disks.some((disk) => disk.gas > 0);
    const settled = mainIn(physics.mass, physics.metals ?? 0, physics.age).radius;
    const swollen = physics.radius >= STAR_SIZES[1] * settled;
    if (physics.age < starDawn(physics.mass) && (swollen || gassy)) {
      const suns = physics.mass / SUN_MASS;
      if (suns < DAWN_HEAVY) {
        return "T Tauri star";
      }
      return physics.heat > HERBIG_HEAT ? "Herbig star" : "intermediate-mass T Tauri star";
    }
    if (size < STAR_SIZES[1]) {
      return shade === "red" ? "red dwarf" : `${shade} star`;
    }
    if (physics.mass >= BURST_LEAST) {
      return `${shade} supergiant`;
    }
    return `${shade} ${size < STAR_SIZES[2] ? "subgiant" : "giant"}`;
  }
  if (wrapped(physics)) {
    if (physics.mass >= BROWN_LEAST) {
      const types: [number, string][] = [
        [500, "Y"],
        [DUST_HEAT[0], "T"],
        [DUST_HEAT[1], "L"],
      ];
      return `brown dwarf ${types.find(([heat]) => physics.heat < heat)?.[1] ?? "M"}`;
    }
    const frozen = earths >= 10 || physics.ice > physics.rock + physics.iron;
    const giant = physics.gas > 0.5 ? "gas giant" : frozen ? "ice giant" : "gas dwarf";
    return physics.heat > 800 ? `hot ${giant}` : giant;
  }
  const size = roughOf(physics) > 0.5 ? "lump" : earths < 1e-3 ? "body" : "world";
  const cover = floodedOf(physics);
  const ice = iceOf(physics);
  if (openOf(physics) > 0) {
    if (aliveOf(physics)) {
      return "living world";
    }
    if (physics.bands?.facing === true && ice > 0) {
      return "eyeball world";
    }
    return cover > 0.9 ? "ocean world" : "sea world";
  }
  if (cover > 0) {
    return ice >= WHOLE_ICE ? "snowball world" : "frozen sea world";
  }
  if (physics.air > STEAMY_AIR && shareOf(physics, "water") >= 0.5 && physics.heat >= MELTING) {
    return `steam ${size}`;
  }
  if (physics.air > 10 * EARTH_AIR) {
    const lead = leadOf(physics.gases);
    return lead === null || lead === "water" ? "veiled world" : `${lead} world`;
  }
  if (physics.heat > 1000) {
    return `lava ${size}`;
  }
  if ((physics.ice >= ICY_SHARE && physics.heat < MELTING) || ice >= MOSTLY_ICE) {
    return `ice ${size}`;
  }
  if (physics.air > 300) {
    return `desert ${size}`;
  }
  return `barren ${size}`;
}
