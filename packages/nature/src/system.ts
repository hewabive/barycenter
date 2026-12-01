import {
  BANDS,
  type Deck,
  deckingOf,
  FROZEN_OVER,
  type Frost,
  frostedRise,
  type Lifted,
  loneCold,
  NO_DECK,
  type Place,
  SEA_SALT,
  type Sky,
  thawedOf,
  VAPOR_STILL,
  vaporOpening,
  type Zoned,
  zonedClimate,
} from "./bands.ts";
import {
  aloftOf,
  balancedOf,
  CARBON_KEPT,
  CARBON_PER_WATER,
  CARBON_SPREAD,
  CARBON_WEIGHT,
  CLOSED_FLOOR,
  carriedOf,
  closedPartitionOf,
  DIOXIDE_WEIGHT,
  earthlyWash,
  freedOf,
  type Hoard,
  type Hoarding,
  laidOf,
  lastingOf,
  partitionOf,
  shiftedFlows,
  sinksOf,
  type Wash,
  type Weathered,
  washedOf,
  weatheredOf,
} from "./carbon.ts";
import { toDigits } from "./digits.ts";
import {
  diskOf,
  GROWN_MOST,
  ICE_GRAIN,
  leftOf,
  nebulaOf,
  ROCK_GRAIN,
  rimOf,
  SOLID_YEARS,
  type Station,
  spreadOf,
  stirredHeight,
  wearOf,
} from "./disks.ts";
import { fallOf, fieldOf, VACUUM } from "./field.ts";
import { breakOf, paceOf, rateOf, storeOf } from "./figure.ts";
import { DARK, hardOf, joined, shiningGlare, starSent } from "./glare.ts";
import {
  dampingOf,
  decayOf,
  type Flows,
  givenOf,
  ROCK_MOLTEN,
  riseOf,
  sulfurOf,
  type Warmth,
  warmthOf,
} from "./heat.ts";
import { approachOf, aroundOf, type Flux, fluxOf, spikeOf, struckOf } from "./impacts.ts";
import {
  type Drift,
  type Mark,
  type Sinker,
  type Sun,
  sinkerOf,
  type Track,
  trackOf,
} from "./infall.ts";
import {
  bulgeOf,
  bulgingOf,
  interiorOf,
  quickestOf,
  radiusOf,
  turningOf,
  wrapped,
} from "./interior.ts";
import { type Birth, birthOf, debrisOf, moonMix, planetMix } from "./mix.ts";
import { breaksOf, type Spin, stageAt } from "./momentum.ts";
import { frozenNitrogen, NITROGEN_PER_CARBON, NITROGEN_SPREAD, nitrogenGiven } from "./nitrogen.ts";
import { type Mixed, UNMIXED } from "./outflow.ts";
import {
  type Cover,
  laidFerric,
  type Mantle,
  type Melt,
  mantleOf,
  moltenIn,
  OXYGEN_PAIR,
  oxygenShared,
  type Sea,
  waterFrozen,
} from "./oxygen.ts";
import { lobeOf, loneOf, type Pairing, type Phase, pairOf, type Turn } from "./pairs.ts";
import { HYDRATE_HELD } from "./phases.ts";
import {
  ASTRONOMICAL_UNIT,
  aloftIn,
  BRIGHT_AIR,
  BROWN_LEAST,
  balanceHeat,
  boilsAt,
  type Climate,
  COOLING_AGE,
  CRITICAL,
  clearOf,
  climateOf,
  columnOf,
  cooledOf,
  coverOf,
  DAMP_LEAST,
  DAY,
  densityOf,
  EARTH_AIR,
  EARTH_MASS,
  EARTH_RADIUS,
  easeOf,
  envelopeOf,
  fledBetween,
  fledShares,
  floodedOf,
  formedAge,
  frostOf,
  frozenHeat,
  type Gain,
  GIGAYEAR,
  GRAVITY,
  gasAlbedo,
  gasShare,
  givenOff,
  glowOf,
  gravityOf,
  gripOf,
  HEAVY,
  HOUR,
  heavyOf,
  hillOf,
  holdOf,
  holdsGas,
  holdsSteam,
  ICE_DENSE,
  ICY_SHARE,
  innerHeat,
  JUPITER_MASS,
  LIGHT_SPEED,
  type Life,
  LOOSE_GRIP,
  laplaceOf,
  lifeOf,
  lightAt,
  meltingAt,
  nestOf,
  READ_MOST,
  rocheOf,
  SKY_LIGHT,
  STAR_LEAST,
  SUN_GLOW,
  SUN_MASS,
  seenGlow,
  seenRadius,
  starborn,
  starDawn,
  starGlow,
  starHeat,
  starLife,
  starRadius,
  starSpan,
  starStages,
  starTurn,
  steamedGround,
  steamTipping,
  strippedShare,
  sumOf,
  swingOf,
  type Tipping,
  TRIPLE_AIR,
  type Volatiles,
  WEIGHT_LIST,
  YEAR,
  yearOf,
  youngRadius,
} from "./physics.ts";
import { createRandom, type Random } from "./random.ts";
import {
  type Beacon,
  type Chronicle,
  changedAt,
  distanceAt,
  type Ends,
  eventful,
  gainOf,
  type Leg,
  leaned,
  legAt,
  recordOf,
  type Shine,
  skyAt,
  spunAs,
  starlightAt,
  steadyShine,
  widening,
} from "./record.ts";
import {
  type Breath,
  breathOf,
  EMPTY_LEDGER,
  hydrogenOf,
  type Ledger,
  reducingOf,
} from "./redox.ts";
import { cratersOf, elevationAt, heightOf } from "./relief.ts";
import type { Step } from "./resonance.ts";
import { scatter } from "./sphere.ts";
import { type Braking, brakingOf, fluidLock, kneadsOf, LOCK_DRAWS } from "./spin.ts";
import { type Beneath, footOf, type Lag, limbOf, owedBy } from "./steam.ts";
import { sealedUnder } from "./stores.ts";
import { anyhow, drawStruck, INTACT_MOST, isolationOf, stirredSpin, unitOf } from "./strike.ts";
import {
  aloneOf,
  type Bearer,
  bulgeAt,
  chainOf,
  chains,
  cycleOf,
  dayOf,
  type Fate,
  type Feed,
  fateOf,
  GATHERED,
  type Link,
  type Lock,
  lockOf,
  MOON_STRETCH,
  MOONS_APART,
  type Path,
  PLUNGE,
  pathOf,
  pullsOf,
  type Rider,
  roundingOf,
  type Sprung,
  type Stage,
  spaceOf,
  type Train,
  tidedBy,
  tidedStages,
  tideOf,
  tornAt,
  trainOf,
  yieldOf,
} from "./tides.ts";
import { diffusedWater } from "./trap.ts";
import {
  type Bands,
  type Bend,
  type Biota,
  type Body,
  type Disk,
  GASES,
  type Gas,
  type Impacts,
  type Lane,
  type Limb,
  type Living,
  type Passage,
  type Physics,
  type Plane,
  type Pull,
  type Rain,
  type Relief,
  type Sketch,
  type Skewed,
  type Surface,
  type Survey,
  type Ultraviolet,
  type Vector,
  type Vent,
  type Winter,
} from "./types.ts";
import { angleBetween, cross, dot, lengthOf, normalize, slerp } from "./vector.ts";
import {
  BARE_ICE,
  bornAt,
  type Course,
  frozenAt,
  type Grown,
  grownShare,
  type Lasting,
  type Moment,
  type Opening,
  pastOf,
  ROCK_WATER_MOST,
  type Seeping,
  sentOf,
  spareOf,
  type Then,
  type Tipped,
  WHOLE,
  WIDTH_POWER,
  walkOf,
} from "./water.ts";

export interface Past {
  star: Pick<Physics, "mass" | "glow">;
  distance: number;
  peak: number;
  lent: number;
  young: boolean;
}

export interface Site {
  star: Physics;
  distance: number;
  around: Physics;
  orbit: number;
  lent: number;
  stretch: number;
  tied: boolean;
  lean?: number;
  past: Past | null;
  course?: Course | undefined;
  record?: Chronicle | undefined;
  hard?: number | undefined;
  pulls?: Pull[] | undefined;
}

interface Posted extends Site {
  record: Chronicle;
}

export interface Lamp {
  source: number;
  seen: number;
  reach: number;
}

export interface Plan {
  star: number | null;
  age?: number | null;
}

interface Beat {
  sun: number;
  heat: number;
  sweep: number;
  season: number;
}

interface Share {
  ahead: number;
  sway: number;
  lane: number;
  chase: number;
}

interface Draft {
  physics: Physics;
  tide: number | null;
  parent: number | null;
  tilt: number | null;
  slant: number | null;
  plane: number | null;
  lean: number | null;
  beat: Beat | null;
  shared: (Share & { with: number }) | null;
  apart: boolean;
  sprung: boolean;
  stream: Random | null;
  gone: boolean;
  absent: boolean;
  share: number;
  held: number | null;
  upright: number;
  sprout: Sprung | null;
  setting: Setting | null;
  aged: ((age: number) => void) | null;
  swings: ((age: number, now: number, spells: Spell[]) => void) | null;
  strew: ((age: number) => void) | null;
  sinking: Sinking | null;
  fell: number | null;
  loose: ((age: number) => void) | null;
  freed: { from: number; at: number } | null;
  aboard: ((time: number) => boolean) | null;
  pitch: number | null;
  berth?: number;
  trace?: (time: number) => number | null;
  rider?: Rider;
  pulls?: (age: number) => Pull[];
}

interface Spell {
  from: number;
  swept: Swept | null;
  unit: number;
}

interface Bent {
  lean: number;
  turn: number;
  base: Zone["plane"];
  by: Bend;
  of: number | null;
}

interface Sinking {
  sinker: Sinker;
  orbit: number;
  stretch: number;
  own?: Braking | null;
}

interface Star {
  physics: Physics;
  kin: Star[];
  slant: number;
  tilt: number | null;
  weight: number;
  glow: number;
  vigor: number;
  luck: number;
}

interface Now {
  physics: Physics;
  phase: Phase | null;
  young: boolean;
  weight: number;
  glow: number;
  swell: number;
  peak: number;
  alone: boolean;
  gone: boolean;
  fell: { at: number; mass: number } | null;
  kin: Now[];
}

interface Career {
  mate: Star | null;
  phase(age: number): Phase;
  turns: Turn[];
  marks: number[];
  edges: number[];
  seat: 0 | 1;
  plain: boolean;
}

interface Span {
  centre: Physics;
  inner: number;
  outer: number;
  before: Star | null;
  next: Star | null;
}

interface Zone {
  scattered: boolean;
  centre: Physics;
  around: number;
  inner: number;
  floor: number;
  outer: number;
  lent: number;
  beacons: Beacon[];
  dawn: number;
  plane: "system" | "equator" | number;
  last: boolean;
  sun: Star | null;
  airy: number;
  shine: (time: number) => Shine;
  marks: number[];
}

interface Ground {
  centre: Physics;
  young: boolean;
  widened: number;
  swallowed: number;
  inner: number;
  outer: number;
  lent: number;
  peak: number;
}

interface Row {
  draft: Draft;
  orbit: number;
  now: number;
  mass: number;
  dwarf: boolean;
  whole: number;
  rocky: boolean;
}

interface Post {
  id: number;
  zones: Zone[];
  belts: Disk[][];
  rows: Row[][];
}

interface Setting {
  star: Physics;
  distance: number;
  lent: number;
  past: Past | null;
  course?: Course | undefined;
  record: Chronicle;
}

interface Holder {
  mass: number;
  radius: number;
  bare: number;
  worst: number;
}

interface Airing {
  oxygen: number;
  spare: number;
  face: number;
  pull: number;
}

export interface Lot {
  mass: number;
  vigor: number;
  gas: number;
  damp: number;
  metal: number;
  beyond: boolean;
  sulfur: number;
  luck: number;
  vent: number;
  blend: Partial<Record<Gas, number>>;
  nitrogen: number;
  carbon: number;
  redox: number;
  free: number | null;
  before: number | null;
  moon: Laying | null;
  ring: Disk[];
  rim: Disk[];
  wear: number;
  breaks: number[];
  shed: number;
  inflow: number;
}

interface Laying {
  share: number;
  reach: number;
  whole: boolean;
}

interface Finish {
  day: number;
  before: number | null;
  moon: Laying | null;
}

interface Dice {
  random: Random;
  turns: Random;
  rare: Random;
}

interface Kin {
  locking: number;
  slant: number | null;
  lean: number | null;
  tip: number | null;
  level: (bulge: number) => number;
  physics: Physics;
  lot: Lot;
  site: Posted;
  moons: Kin[];
  shared: (Share & { lead: Kin }) | null;
  apart: boolean;
  stray: boolean;
}

interface Seat {
  orbit: number;
  far: number;
  mass: number;
}

interface Room {
  most: number;
  eased: number;
}

interface Braced {
  far: () => number;
  roomy: number;
  ease: (room: Room) => void;
}

interface Sway {
  lead: Kin | null;
  since: number;
  born: number;
  bearer: Bearer;
  riders: Kin[];
  paths: Path[];
  spin: Spin;
  bulge: (time: number) => number;
  crowd: Path[];
  locks: Lock[];
  seats: Map<Kin, Rider>;
  at(age: number): Map<Kin, Fate>;
  orbit(moon: Kin, time: number): number;
  month(moon: Kin, time: number): number;
  torn(age: number): Feed[];
  freed(moon: Kin): number | null;
}

interface Anchor {
  radius: number;
  orbit: number;
  year: number;
  day: number;
}

const INNER_EDGE = 0.02 * ASTRONOMICAL_UNIT;
const OUTER_EDGE = 40 * ASTRONOMICAL_UNIT;
const STAR_CLEARANCE = 4;
const DIM_REACH = 0.02;
const FIRST_SPAN = 1.3;
const FIRST_LEAN = 0.36;
const FIRST_ROOM = 0.5;
const STEPS = 12;
export const SYSTEM_SALT = 0x5bd1e995;
const MARK_SALT = 0x27d4eb2f;
const TURN_SALT = 0x165667b1;
const STIRRED_SHARE = 0.06;
const STIRRED_STRETCH = [0.2, 0.6];
const CALM_STRETCH = 0.15;
const GIANT_STRETCH = [0.867, 3.03];
const STRETCH_STEPS = 256;
const SCATTERED_SHARE = 0.75;
const SCATTERED_KEPT = 0.5;
const SCATTERED_STIRRED = 0.6;
const ROOM_SHARE = 0.8;
const PLANE_SALT = 0x9b05688c;
const PLANE_BUDGET = 2;
const DEFICIT_STEPS = 60;
const BLOCK_SPREAD = 0.206;
const SCATTERED_SLANT = [0.087, 1.08];
const NEAR_REACH = 12;
const NEAR_SPREAD = [0.382, -1.28];
const SPIN_HOT = [1.1 * SUN_MASS, 1.3 * SUN_MASS];
const SPIN_ALIGNED = 2 / 3;
const SPIN_SPREAD = 0.07;
const SPIN_TAIL = [0.175, 1.05, 3];
const SPIN_TURNED = 0.1;
const CYCLE_SALT = 0xa54ff53a;
const CYCLE_WINDOW = 0.6;
const CYCLE_STEP = 0.02;
const CYCLE_LEAST = 1e-3;
const CYCLE_MOST = 1000;
const CYCLE_PEAK = 0.95;
const SWEEP_PARTS = 64;
const SWEEP_WIDE = 10 ** (1 / 16);
const RIGID_GAP = 1.5;
const FED_ROUNDS = 4;
const ROUNDED_LEAST = 1e-12;
const CAUGHT_SHARE = 0.3;
const CAUGHT_STRETCH = 0.2;
const CAUGHT_LEAN = [0.96, 2.269];
const CAUGHT_GIANT = 4;
const TIED_REACH = 0.5 * ASTRONOMICAL_UNIT;
const TIED_HEAVY = [10 * EARTH_MASS, 0.3];
const TIED_LAID = 0.1;
const KEPLER_STEPS = 5;
const LAMP_LEAST = 1e-3;
const CHASE_SHARP = 0.97;
const ALONE = { ahead: 0, sway: 0, lane: 0, year: 1, phase: 0 };
const KIN_SALT = 0x2545f491;
const KIN_SHARE = [
  [0.1, 0.22],
  [0.3, 0.26],
  [1, 0.46],
];
const KIN_RISE = [0.25, 0.8];
const KIN_NEXT = 0.3;
const KIN_RATIO = 0.15;
const KIN_NEAR = 4;
const KIN_WIDE = [
  [0.1, 4.5, 0.5],
  [0.3, 5.3, 1.3],
  [0.5, 5.3, 1.3],
  [1, 45, 2.3],
];
const KIN_POWER = 0.8;
const KIN_SLACK = 0.08;
const KIN_EDGE = 20000 * ASTRONOMICAL_UNIT;
const KIN_STRETCH = 0.6;
const KIN_ROUND = [10 * DAY, 15 * DAY];
const KIN_TIED = 20 * DAY;
const KIN_HELD = 20;
const KIN_LOOSE = [ASTRONOMICAL_UNIT, 50 * ASTRONOMICAL_UNIT];
const KIN_SLANT = 0.7;
const KIN_TRIPLE = 0.68;
const KIN_RANDOM = [500 * ASTRONOMICAL_UNIT, 1000 * ASTRONOMICAL_UNIT];
const BLINDING = 2000 * SUN_GLOW;
const NEST_ROOM = 1.3;
const HOLD_ROOM = 0.8;
const CLEAR_ROOM = 1.15;
const ANCHOR_IN = 1.6;
const ANCHOR_OUT = 2.5;
const BELT_REACH = 1.3;
const ZONE_LEAST = 10;
const SHARE_SALT = 0x3c6ef372;
const SPROUT_SALT = 0x2f0b4d19;
const RIM_CLEAR = 1.05;
const RING_DENSE = 0.55;
const CHASE_SHARE = 1 / 30;
const CHASE_WIDE = [1.6, 4];
const CHASE_APART = 5.5;
const CHASE_HORN = 2.5;
const TROJAN_MOONS = 0.2;
const TROJAN_BOTH = 0.3;
const TROJAN_LIGHT = [-6, -4];
const TROJAN_SWAY = [0.05, 0.35];
const TROJAN_PLANETS = 0.013;
const TROJAN_HOST = 10 * EARTH_MASS;
const TROJAN_LEAST = 0.01 * EARTH_MASS;
const TROJAN_MASS = [-3, -1];
const TROJAN_SLOW = 10 * DAY;
const CHASE_CLEAR = 1.5;
const DOUBLE_LEAST = 0.04;
const DOUBLE_ICE = [-4, 0];
const DOUBLE_ICE_SHARE = 0.45;
const ICY_MOONS = 0.8;
const ICY_MOONS_MOST = 0.2;
const PASSED = {
  moons: [0.3, 0.05],
  doubles: [0.08, 6],
  twin: [0.05, 0.45],
  share: [-3.2, -1.8],
  reach: [25, 65],
};
const STARS = [0.08, 2.5];
const BROWN_STARS = [0.013, 0.074];
const BROWN_SHARE = 0.07;
const AGES = [0.1, 10];
const FATE_SALT = 0x6a09e667;
const HEAVY_SHARE = 0.04;
const HEAVY_STARS = [2.5, 60];
const HEAVY_AGES = [0.05, 1.6];
const SWOLLEN_SHARE = 0.03;
const SPENT_SHARE = 0.07;
const LATE_STARS = [1, 2.5, 8];
const LATE_AGE = 12;
const SWALLOWED = 1.5;
const SHELL_SPEED = 42000;
const SHELL_YEARS = 2.1e4;
const SNUG = [0.5, 0.9];
const SHED_AFTER = 1.001;
const NODE_REACH = 1.34;
const COMPANION_SHARE = 0.06;
const COMPANION_MOST = 0.08;
const PLANET_MOST = 0.01;
const MIGRATED_SHARE = 0.05;
const MIGRATED_HEAT = 800;
const GIANT_PEAK = 0.07;
const GIANT_BEND = 3.6 * ASTRONOMICAL_UNIT;
const GIANT_POWERS = [-0.86, 1.59];
const GIANT_SPAN = [1.7, 1.8, 1.5];
const GIANT_LEAST = EARTH_MASS * 10 ** GIANT_SPAN[0];
const PLANET_SHARE = 0.85;
const DAMP_DRY = [-5.3, -4.7];
const DAMP_WET = [-4, -2];
const DAMP_OCEAN = [-2, -0.5];
const DISK_ICE = [
  [JUPITER_MASS, 4.5 * ASTRONOMICAL_UNIT],
  [12 * JUPITER_MASS, 3.1 * ASTRONOMICAL_UNIT],
];
const OCEAN_SHARE = 0.2;
const CORE_TAKEN = 0.6;
const CORE_GROWTH = 0.35;
const CORE_TAKEN_MOST = 0.95;
const CORE_HELD = 0.036;
const CORE_BEND = 1.5;
const CORE_LATE = 0.1;
const DRY_STARS = [
  [0.4, 0.95],
  [0.6, 0.5],
  [0.8, 0.5],
  [1, 0.3],
];
const DAMP_SALT = 0x6c8e9cf5;
const ICE_HEAT = 160;
const ICE_LOST = 200;
const HELIUM_SHARE = 0.14;
const WIDTH_LOST = 1e-3;
const WIDTH_STEP = 0.25;
const LYING_HEAT = 273.16;
const WARM_ROUNDS = 8;
const WARM_CLOSE = 1e-3;
const SWITCHING = 1e-4;
const RESIDUE = 1e-12;
const LAGGING = 0.01;
const DECK_HALVINGS = 5;
const OPENING_HALVINGS = 8;
const THAWING = 0.25;
const WASHING = 0.25;
const BALANCE_CLIMATE = 1e-5;
const DIOXIDE = GASES.indexOf("carbon dioxide");
const STEAM = GASES.indexOf("water");
const OXYGEN = GASES.indexOf("oxygen");
const HYDROGEN = GASES.indexOf("hydrogen");
const METHANE = GASES.indexOf("methane");
const NITROGEN = GASES.indexOf("nitrogen");
const HELIUM = GASES.indexOf("helium");
const GAS_COUNT = GASES.length;
const STAYING = GASES.map(() => 0);
const HEAVY_WEIGHTS = WEIGHT_LIST.filter((_, index) => HEAVY[index]);
const EARTH_DEGASSED = 0.25;
const REDOX = [-2, 4];
const REDOX_SALT = 0x9e3779b9;
const RING_SHARE_FLUID = 0.45;
const RING_SHARE_SOLID = 0.05;
const RING_NEAR = 1.15;
const RING_HEAT = 1200;
const RING_ICY = 0.5;
const RING_CLEAR = 1.05;
const RING_SALT = 0x51ed270b;
const CHAIN_SALT = 0x7f4a7c15;
const CHAIN_APART = 8;
const RING_WEAR = [8, 9];
const RING_LEAST = 2e-3;
const BREAK_YEARS = 1e9;
const BREAK_SPAN = 14 * GIGAYEAR;
const SHED_SHARE = 0.5;
const SHED_MASS = [Math.log10(5e-6), Math.log10(5e-5)];
const INFLOW = [Math.log10(0.02 / (1e6 * YEAR)), Math.log10(0.2 / (1e6 * YEAR))];
const CRADLE_NEAR = 2;
const CRADLE_REACH = 0.4;
const CRADLE_HIGH = 0.1;
const ICE_WARM = 0.05;
const MOON_LARGE = 3;
const MOON_FROM = 0.6;
const MOON_CLEAR = 1.45;
const MOON_HOLD = 0.4;
const BORN_SHARE = 0.05;
const TIGHT = 0.15;
const YOUTH_SALT = 0x3c6ef35f;
const PAIR_SALT = 0x1f83d9ab;
const DWARF_SALT = 0x5be0cd19;
const SPIKE_SALT = 0x6b43a9b5;
const LOCK_SALT = 0x7137449b;
const STRIKE_SALT = 0x4f1bbcdd;
const FINISH_SALT = 0x428a2f98;
const LAYING_SALT = 0x3956c25b;
const TIDE_SALT = 0x1b873593;
const SPIKE_SHARE = 0.5;
const SPIKE_FROM = [0.3, 0.8];
const BELT_ICY = 0.25;
const WIDTHS_KEPT = 1e5;
const FLASH_SHARE = 0.01;
const FLASH_WIDE = 0.1;
const FLASH_LEAST = 0.1;
const FLASH_FAINT = 1e-6;
export const STEAM_YEARS = 2e6;
const CLEARING = [1.9e-4, 2 * Math.sqrt(3)];
const PAIR_CLOSE = 40 * ASTRONOMICAL_UNIT;
const PAIR_QUICK = 2 / 3;
const PAIR_QUICK_YEARS = [3e5, 1e6];
const PAIR_LIGHTER = 100 * ASTRONOMICAL_UNIT;
const PAIR_LIGHTER_SHARE = 0.6;
const GAS_YEARS = [2e6, 6e6, 0.5];
const ICY_YEARS = [1.45e8, 80, 2];
const GAS_BEARING = 0.01;
const DISK_REACH = 1.5;
const YOUNG_SHARE = 0.03;
const YOUNG_AGES = [3e5, 1e8];
const MOON_GRAIN = 2000;
const DRIFT_LEAST = 1e-3;
const BELT_SHARE = 0.6;
const MOON_REST = 0.36;
const STAGE_LEAST = 1e-6;
const SUBMOON_REST = 0.33;
const SHARE_REST = 0.05;
const APART = 6;
const ROOMY = [8, 10];
const WEDGE_MOST = 0.75;
const SPREAD_MOST = 3;
const STEEP_TILT = 1.2021;
const STEEP_BAND = [0.9, 1.25];
const PLANET_LEAST = 1e-3 * EARTH_MASS;
const HOLD_STEPS = 24;
const SUBMOON_SHARE = 0.02;
const MOON_DEPTH = 3;
const STRAY_SHARE = 0.1;
const STRAY_NEAR = 1.9;
const STRAY_FLUID = [17, 20];
const STRAY_SOLID = [15.3, 18.5];
const STRAY_MOST = 1e-4;

const SIZE_POWER = 0.45;
export const ORBIT_POWER = 0.37;
export const TIME_POWER = 0.6;
const ANCHOR_ORBIT = 34;
const ANCHOR_YEAR = 9600;
const ANCHOR_DAY = 1200;
const MOON_REACH = 1.16;
const CLEARANCE = 1.35;
const STAR_ROOM = 1.7;
const PLANET_GAP = 3;
const MOON_GAP = 0.8;
const MAX_TILT = 0.45;

const SHORE_POINTS = 240;
const HIGH_SHARE = 0.82;
const FLUID_RELIEF: Relief = {
  frequency: 2,
  warp: 0.7,
  ridge: 0,
  sea: null,
  peak: 0.5,
  height: 0,
  craters: 0,
};

const OPENINGS = ["Ta", "Ke", "Mo", "Vi", "Su", "Ar", "El", "No", "Ri", "Ze", "Ha", "Ol"];
const MIDDLES = ["ra", "li", "no", "ve", "tu", "sha", "mi", "do", ""];
const ENDINGS = ["n", "s", "r", "th", "x", "l", "m", "a", "is", "on"];

const trim = (value: number) => toDigits(value, 5);
const LIGHT_DIGITS = 3;
const trimHeld = (held: number, water: number) =>
  held >= (1 - SWITCHING) * water ? water : trim(held);

function cagedIn(bands: Bands): number {
  return bands.stores.find(({ phase }) => phase === "clathrate")?.column ?? 0;
}

function trimmedBands(bands: Bands): Bands {
  return {
    open: trim(bands.open),
    wet: trim(bands.wet),
    flooded: trim(bands.flooded),
    ice: trim(bands.ice),
    cold: trim(bands.cold),
    warm: trim(bands.warm),
    low: trim(bands.low),
    high: trim(bands.high),
    edges: bands.edges.map(trim),
    snow: bands.snow.map(trim),
    salt: trim(bands.salt),
    facing: bands.facing,
    stores: bands.stores.map((store) => ({
      ...store,
      column: trim(store.column),
      cover: trim(store.cover),
      spans: store.spans.map(trim),
    })),
  };
}

interface Tally {
  gases: number[];
  light: number;
  hue: number;
  weathered: Weathered | null;
  breath: Breath | null;
  flow: number;
  melt: number;
  cycling: boolean;
}

function talliedOf(record: Tally): Partial<Surface> {
  return {
    gases: record.gases.map(trim),
    light: trim(record.light),
    hue: trim(record.hue),
    weathered: trim(record.weathered?.land ?? 0),
    altered: trim(record.weathered?.sea ?? 0),
    reducing: trim(record.breath === null ? 0 : reducingOf(record.breath.given)),
    freeing: trim(record.breath?.freeing ?? 0),
    flow: trim(record.flow),
    melt: trim(record.melt),
    cycling: record.cycling,
  };
}

function stopsOf(times: number[]): (time: number) => number {
  let at = 0;
  return (time) => {
    while (at < times.length && trim(times[at]) <= time) {
      at += 1;
    }
    return at < times.length ? trim(times[at]) : Number.POSITIVE_INFINITY;
  };
}

function trimmedLimb({ radius, heat }: Limb): Limb {
  return { radius: trim(radius), heat: trim(heat) };
}

function trimmedRain(rain: Rain): Rain {
  const kept = (values: number[]) => values.map(trim);
  return {
    fall: kept(rain.fall),
    runoff: kept(rain.runoff),
    aridity: kept(rain.aridity),
    heat: kept(rain.heat),
    hottest: kept(rain.hottest),
    coldest: kept(rain.coldest),
    iced: kept(rain.iced),
  };
}

function trimmedLight(sent: Ultraviolet, distance: number): Ultraviolet {
  const spread = 4 * Math.PI * distance ** 2;
  const kept = (power: number) => toDigits(power / spread, LIGHT_DIGITS);
  return {
    hard: kept(sent.hard),
    far: kept(sent.far),
    c: kept(sent.c),
    b: kept(sent.b),
    a: kept(sent.a),
    flares: sent.flares.map((rate) => toDigits(rate, LIGHT_DIGITS)),
  };
}

function trimmedImpacts(impacts: Impacts): Impacts {
  const kept = (time: number | null) => (time === null ? null : trim(time));
  return {
    since: trim(impacts.since),
    speed: trim(impacts.speed),
    boiled: kept(impacts.boiled),
    scorched: kept(impacts.scorched),
    sterile: kept(impacts.sterile),
    craters: trim(impacts.craters),
    thrown: trim(impacts.thrown),
  };
}

function trimmedWinter(winter: Winter): Winter {
  const kept = (shares: number[]) =>
    shares.some((share) => share > 0) ? shares.map((share) => Math.round(100 * share) / 100) : [];
  return { sea: kept(winter.sea), land: kept(winter.land) };
}

function calmBands(heat: number): Bands {
  return {
    open: 0,
    wet: 0,
    flooded: 0,
    ice: 0,
    cold: heat,
    warm: heat,
    low: heat,
    high: heat,
    edges: [],
    snow: [],
    salt: 0,
    facing: false,
    stores: [],
  };
}
const amid = (from: number, to: number, share: number) => from + (to - from) * share;
const between = (random: Random, from: number, to: number) => amid(from, to, random.next());
const decades = (random: Random, from: number, to: number) => 10 ** between(random, from, to);

function smooth(from: number, to: number, value: number): number {
  const share = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return share * share * (3 - 2 * share);
}

function drifted(
  drift: Pick<Drift, "orbit" | "stretch">,
  from: Pick<Sinking, "orbit" | "stretch">,
): boolean {
  return (
    Math.abs(drift.orbit / from.orbit - 1) > DRIFT_LEAST ||
    Math.abs(drift.stretch - from.stretch) > DRIFT_LEAST
  );
}

function starAt(mass: number, age: number, vigor: number, luck: number): Physics {
  const shares = { iron: 0, rock: 0, ice: 0, gas: 1, lost: 0 };
  const rest = { life: 0, vigor, age, orbit: 0, stretch: 0, year: 0, disks: [] };
  if (mass < STAR_LEAST) {
    const inner = innerHeat(mass, age, vigor);
    const radius = Math.max(radiusOf(mass, shares, inner), youngRadius(mass, age));
    const climate = envelopeOf(mass, 0, 1, inner);
    return {
      mass,
      radius,
      ...shares,
      heat: climate.heat,
      coldest: climate.heat,
      hottest: climate.heat,
      glow: glowOf(radius, inner),
      light: 0,
      air: 0,
      gases: climate.gases,
      ...rest,
      day: HOUR * amid(2, 10, luck),
    };
  }
  const life = lifeOf(mass, age);
  return shining(life, age, vigor, starTurn(mass, age, life, luck));
}

type Lit = Pick<Life, "glow" | "mass" | "radius">;

function shineOf(
  stars: Star[],
  litOf: (star: Star, time: number) => Lit | null = () => null,
): (time: number) => Shine {
  const kept = new Map<number, Shine>();
  return (time) => {
    const known = kept.get(time);
    if (known !== undefined) {
      return known;
    }
    const sum = { glow: 0, mass: 0, heat: 0, hue: 0, hard: 0 };
    const parts: (() => Ultraviolet)[] = [];
    for (const star of stars) {
      const born = star.physics.mass;
      if (born < STAR_LEAST) {
        if (litOf(star, time)?.mass === 0) {
          continue;
        }
        const then = innerHeat(born, time, star.vigor);
        const now = innerHeat(born, star.physics.age, star.vigor);
        const glow = glowOf(Math.max(star.physics.radius, youngRadius(born, time)), then);
        const heat = (star.physics.heat * then) / now;
        sum.glow += glow;
        sum.mass += born;
        sum.heat = Math.max(sum.heat, heat);
        sum.hue += glow * heat;
        sum.hard += hardOf(born, time, glow, star.luck);
        parts.push(() => shiningGlare(born, time, glow, star.luck));
        continue;
      }
      const own = lifeOf(born, time);
      const life = litOf(star, time) ?? own;
      const heat = starHeat(life.glow, life.radius);
      const { lock, year } = star.physics;
      const tied = lock === undefined ? null : year;
      sum.glow += life.glow;
      sum.mass += life.mass;
      sum.heat = Math.max(sum.heat, heat);
      sum.hue += life.glow * heat;
      sum.hard += hardOf(born, time, life.glow, star.luck, tied, own);
      parts.push(() => shiningGlare(born, time, life.glow, star.luck, tied, own));
    }
    let light: Ultraviolet | null = null;
    const ultraviolet = () => {
      light ??= parts.reduce((total, part) => joined(total, part()), DARK);
      return light;
    };
    const found = { ...sum, hue: sum.glow > 0 ? sum.hue / sum.glow : sum.heat, ultraviolet };
    kept.set(time, found);
    return found;
  };
}

function starsOf(star: Star): Star[] {
  return [star, ...star.kin.flatMap(starsOf)];
}

const MARKS = [0.5, 0.9, 0.99, 1];

function marksOf(stars: Star[], first = 0): number[] {
  return stars.flatMap((star) => {
    const born = star.physics.mass;
    if (born < STAR_LEAST) {
      return [];
    }
    const ends = starStages(born);
    return [
      ...(first === 0 ? [starDawn(born)] : []),
      ...ends.slice(first).flatMap((end, index) => {
        const start = ends[first + index - 1] ?? 0;
        return MARKS.map((share) => start + (end - start) * share);
      }),
    ];
  });
}

function shining(life: Life, age: number, vigor: number, day: number): Physics {
  const heat = starHeat(life.glow, life.radius);
  return {
    mass: life.mass,
    radius: life.radius,
    iron: 0,
    rock: 0,
    ice: 0,
    gas: 1,
    lost: 0,
    heat,
    coldest: heat,
    hottest: heat,
    glow: life.glow,
    light: 0,
    air: 0,
    gases: [],
    life: 0,
    vigor,
    age,
    orbit: 0,
    stretch: 0,
    year: 0,
    day,
    disks: [],
  };
}

export function kindled(mass: number, age: number, random: Random): Physics {
  return starAt(mass, age, random.next(), random.next());
}

function laidAt(mass: number, age: number, vigor: number, luck: number): Physics {
  if (mass < STAR_LEAST) {
    return starAt(mass, age, vigor, luck);
  }
  const life = lifeOf(mass, age);
  const laid = { ...life, radius: starRadius(mass), glow: starGlow(mass) };
  return shining(laid, age, vigor, starTurn(mass, age, life, luck));
}

function starOf(mass: number, age: number, random: Random): Star {
  const vigor = random.next();
  const luck = random.next();
  const settled = mass < STAR_LEAST ? age : Math.max(age, starDawn(mass));
  const physics = { ...laidAt(mass, settled, vigor, luck), age };
  return {
    physics,
    kin: [],
    slant: 0,
    tilt: null,
    weight: physics.mass,
    glow: physics.glow,
    vigor,
    luck,
  };
}

function ringOf(
  mass: number,
  radius: number,
  fluid: boolean,
  bare: number,
  hold: number,
  random: Random,
  sure = false,
): Disk[] {
  const share = fluid ? RING_SHARE_FLUID : RING_SHARE_SOLID;
  if ((!sure && random.next() >= share) || bare > RING_HEAT) {
    return [];
  }
  const ice = bare < ICE_HEAT ? between(random, 0.6, 1) : between(random, 0, 0.1);
  const grain = ROCK_GRAIN - (ROCK_GRAIN - ICE_GRAIN) * ice;
  const density = densityOf(mass, radius);
  const limit = Math.min(0.95 * rocheOf(radius, density, grain), hold);
  const dense = fluid && random.next() < 0.4;
  const inner = radius * between(random, RING_NEAR, 1.5);
  const gathers = tornAt(radius, density, grain);
  const outer = Math.min(limit, Math.max(gathers, radius * between(random, 1.8, 2.4)));
  if (outer < inner * RING_NEAR) {
    return [];
  }
  const depth = dense ? between(random, 0.55, 0.95) : between(random, 0.2, 0.5);
  return [diskOf(inner, outer, ice, { depth })];
}

function clearingOf(orbit: number, centre: number): number {
  const [scale, reach] = CLEARING;
  return (
    scale *
    reach ** 1.5 *
    EARTH_MASS *
    (centre / SUN_MASS) ** 2.5 *
    (orbit / ASTRONOMICAL_UNIT) ** (9 / 8)
  );
}

function beltOf(orbit: number, star: Physics, random: Random): Disk {
  const beyond = orbit > frostOf(star.glow);
  const mass = EARTH_MASS * (beyond ? decades(random, -2.5, -0.5) : decades(random, -4.5, -2.5));
  const ice = beyond ? between(random, 0.4, 0.8) : between(random, 0, 0.1);
  const inner = orbit * between(random, 0.8, 0.92);
  return diskOf(inner, orbit * between(random, 1.08, 1.25), ice, { mass });
}

function sharesOf(gas: number, damp: number, metal: number) {
  const ice = (1 - gas) * damp;
  const iron = (1 - gas) * (1 - damp) * metal;
  return { iron, rock: 1 - gas - ice - iron, ice, gas };
}

type Aging = Pick<Physics, "mass" | "vigor" | "iron" | "rock" | "ice" | "gas">;

const FORMED_KEPT = 4096;
const formedAges = new Map<string, number>();

function agingOf(body: Aging, whole: number): (age: number) => number {
  return (age) => {
    if (age < whole) {
      return age;
    }
    const key = `${body.mass} ${body.vigor} ${whole}`;
    let formed = formedAges.get(key);
    if (formed === undefined) {
      const width = radiusOf(body.mass, body, innerHeat(body.mass, COOLING_AGE, body.vigor));
      formed = formedAge(body.mass, width, body.vigor, whole);
      if (formedAges.size >= FORMED_KEPT) {
        formedAges.clear();
      }
      formedAges.set(key, formed);
    }
    return age - whole + formed;
  };
}

function framed(
  lot: Pick<Lot, "mass" | "vigor" | "gas" | "damp" | "metal" | "beyond">,
  site: Site,
  fed = 0,
) {
  const { mass, gas } = lot;
  const light = lightAt(site.star.glow, site.distance) + site.lent;
  const lit = 4 * Math.PI * site.distance ** 2 * light;
  const bare = balanceHeat(lit, site.distance, 0);
  const then = site.past ?? {
    distance: site.distance,
    peak: site.star.glow,
    lent: site.lent,
    young: false,
  };
  const brightest =
    4 * Math.PI * then.distance ** 2 * (lightAt(then.peak, then.distance) + then.lent);
  const once = balanceHeat(brightest, then.distance, 0);
  const worst = then.young ? once : Math.max(bare, once);
  const soaked = sharesOf(gas, lot.damp, lot.metal);
  const cold = fed > 0 ? radiusOf(mass, soaked) : 1;
  const falling = fed > 0 ? (gravityOf(mass, cold) * fed) / (Math.PI * cold) : 0;
  const glow = fed > 0 ? 4 * Math.PI * site.distance ** 2 * (light + falling) : lit;
  const { iron, rock, ice } = soaked;
  const fluid = wrapped({ mass, iron, rock, ice, gas });
  const whole = site.course?.done;
  const aged =
    fluid && whole !== undefined
      ? agingOf({ mass, vigor: lot.vigor, ...soaked }, whole)(site.star.age)
      : site.star.age;
  const inner = innerHeat(mass, aged, lot.vigor);
  const shone = balanceHeat(lit, site.distance, gasAlbedo(mass));
  const sized = radiusOf(mass, { iron, rock, ice, gas }, inner, shone);
  const radius = fluid ? Math.max(sized, youngRadius(mass, aged)) : sized;
  return { light, glow, bare, worst, inner, iron, rock, ice, radius, fluid };
}

function dryShare(sun: number): number {
  const suns = sun / SUN_MASS;
  const [first] = DRY_STARS;
  const last = DRY_STARS[DRY_STARS.length - 1];
  if (suns <= first[0]) {
    return first[1];
  }
  if (suns >= last[0]) {
    return last[1];
  }
  const at = DRY_STARS.findIndex(([most]) => most >= suns);
  const [low, from] = DRY_STARS[at - 1];
  const [high, to] = DRY_STARS[at];
  return amid(from, to, (suns - low) / (high - low));
}

export function coredOf(damp: number, mass: number): number {
  const earths = mass / EARTH_MASS;
  const taken = Math.min(CORE_TAKEN_MOST, CORE_TAKEN * earths ** CORE_GROWTH) * damp;
  const held = CORE_HELD * earths;
  const balanced = (taken ** -CORE_BEND + held ** -CORE_BEND) ** (-1 / CORE_BEND);
  return damp >= 10 ** DAMP_OCEAN[0] ? balanced : (1 - CORE_LATE) * balanced;
}

function dampOf(sun: number, around: Physics, spot: number, chance: Random): number {
  const pick = chance.next();
  const moon = !starborn(around);
  const span =
    moon && wrapped(around)
      ? DAMP_DRY
      : !moon && pick < OCEAN_SHARE
        ? DAMP_OCEAN
        : chance.next() < dryShare(sun)
          ? DAMP_DRY
          : DAMP_WET;
  return 10 ** amid(span[0], span[1], spot);
}

function iceReachOf(around: Physics): number {
  if (starborn(around) || !wrapped(around)) {
    return 1;
  }
  const [[light, near], [heavy, far]] = DISK_ICE;
  const share = Math.min(1, Math.max(0, Math.log(around.mass / light) / Math.log(heavy / light)));
  return (near + (far - near) * share) / frostOf(SUN_GLOW);
}

function doubleOdds(earths: number): number {
  const [least, most] = DOUBLE_ICE;
  const left = Math.min(1, Math.max(0, (most - Math.log10(earths)) / (most - least)));
  return (DOUBLE_ICE_SHARE * left) / ICY_MOONS;
}

function finishOf(
  body: Pick<Physics, "mass" | "radius" | "iron" | "rock" | "ice" | "gas">,
  orbit: number,
  day: number,
  vigor: number,
): Finish {
  const { mass, radius } = body;
  const earths = mass / EARTH_MASS;
  const icy = body.ice >= ICY_SHARE;
  const calm = mass < isolationOf(orbit);
  const chance = createRandom(Math.floor(vigor * 0x7fffffff) ^ FINISH_SALT);
  if (calm && !(icy && earths < ICY_MOONS_MOST && chance.next() < ICY_MOONS)) {
    return { day, before: null, moon: null };
  }
  const turning = turningOf(body);
  const held = (spin: Vector, left: number) =>
    rateOf(lengthOf(spin) / unitOf({ mass: left, radius }), turning) * breakOf(mass, radius);
  const double = calm && mass < INTACT_MOST && chance.next() < doubleOdds(earths);
  const spin = calm
    ? anyhow(chance, unitOf(body) * storeOf(paceOf({ mass, radius, day }), turning))
    : stirredSpin(chance, { mass, radius, turning });
  const struck = drawStruck(
    chance,
    { mass, radius, turning, icy, calm, spin },
    ({ mass, moon }) => !calm || (moon !== null && moon.mass >= DOUBLE_LEAST * mass === double),
  );
  return {
    day: (2 * Math.PI) / held(struck.spin, struck.mass),
    before: (2 * Math.PI) / held(spin, mass),
    moon: struck.moon && {
      share: struck.moon.mass / struck.mass,
      reach: struck.moon.orbit / radius,
      whole: struck.moon.whole,
    },
  };
}

export function lotOf(
  mass: number,
  site: Site,
  random: Random,
  locked: boolean,
  caught = false,
): Lot {
  const then = site.past ?? { star: site.star, distance: site.distance, lent: site.lent };
  const lit =
    4 * Math.PI * then.distance ** 2 * (lightAt(then.star.glow, then.distance) + then.lent);
  const young = balanceHeat(lit, then.distance, 0);
  const vigor = random.next();
  const inner = innerHeat(mass, site.star.age, vigor);
  const typical = gasShare(mass);
  const odds = (typical / (1 - typical)) * decades(random, -0.3, 0.3);
  const gathered = odds / (1 + odds);
  const beyond = then.distance > frostOf(lit) * (caught ? 1 : iceReachOf(site.around));
  const spot = random.next();
  const delivered = beyond
    ? amid(0.3, 0.65, spot)
    : dampOf(
        then.star.mass,
        site.around,
        spot,
        createRandom(Math.floor(vigor * 0x7fffffff) ^ DAMP_SALT),
      );
  const alloy = random.next() < 0.06 ? between(random, 0.45, 0.7) : between(random, 0.15, 0.38);
  const cored = beyond ? 0 : coredOf(delivered, mass);
  const damp = delivered - cored;
  const metal = ((1 - delivered) * alloy + cored) / (1 - damp);
  const puffed = radiusOf(mass, sharesOf(gathered, damp, metal), inner, young);
  const sent = site.hard ?? starSent(then.star.mass);
  const gas = Math.max(0, gathered - strippedShare(mass, puffed, sent, then.distance));
  const core = { mass, vigor, gas, damp, metal, beyond, sulfur: sulfurOf(young) };
  const frame = framed(core, site);
  const luck = random.next();
  const vent = decades(random, -2.5, 2);
  const blend: Partial<Record<Gas, number>> = beyond
    ? {
        nitrogen: 1,
        methane: decades(random, -2, -0.7),
        "carbon dioxide": decades(random, -1, 0),
        ammonia: decades(random, -3, -2),
      }
    : { "carbon dioxide": 1 };
  const nitrogen = beyond
    ? 0
    : NITROGEN_PER_CARBON * decades(random, -NITROGEN_SPREAD, NITROGEN_SPREAD);
  const carbon = CARBON_PER_WATER * decades(random, -CARBON_SPREAD, CARBON_SPREAD);
  const slow = random.next() < 0.12;
  const spun = () =>
    frame.fluid
      ? HOUR * (mass < BROWN_LEAST ? between(random, 8, 20) : between(random, 2, 10))
      : slow
        ? DAY * decades(random, 1.3, 2.4)
        : HOUR * decades(random, 0.9, 1.8);
  const turns = locked ? null : spun();
  const finish =
    turns === null || frame.fluid || !starborn(site.around)
      ? { day: turns, before: null, moon: null }
      : finishOf({ mass, gas, ...frame }, site.orbit, turns, vigor);
  const { day: free, before, moon } = finish;
  const hold = SUBMOON_REST * hillOf(site.orbit * (1 - site.stretch), mass, site.around.mass);
  const ring = ringOf(mass, frame.radius, frame.fluid, frame.bare, hold, random);
  const chance = createRandom(Math.floor(vigor * 0x7fffffff) ^ RING_SALT);
  const wear = YEAR * decades(chance, RING_WEAR[0], RING_WEAR[1]);
  const rim =
    ring.length > 0
      ? ring
      : ringOf(mass, frame.radius, frame.fluid, frame.bare, hold, chance, true);
  const breaks: number[] = [];
  for (let at = 0; ring.length > 0 && at < BREAK_SPAN; ) {
    at -= BREAK_YEARS * YEAR * Math.log(1 - chance.next());
    breaks.push(at);
  }
  const shed = chance.next() < SHED_SHARE ? decades(chance, SHED_MASS[0], SHED_MASS[1]) : 0;
  const inflow = decades(chance, INFLOW[0], INFLOW[1]);
  return {
    ...core,
    luck,
    vent,
    blend,
    nitrogen,
    carbon,
    redox: redoxOf(vigor),
    free,
    before,
    moon,
    ring,
    rim,
    wear,
    breaks,
    shed,
    inflow,
  };
}

function leftBy(lot: Lot): Lot {
  const { moon, gas, beyond } = lot;
  if (moon === null) {
    return lot;
  }
  const birth = birthOf(beyond, moon.whole, moon.share);
  return { ...lot, ...planetMix(lot, moon.share / (1 - gas), birth) };
}

function remains({ mass, radius }: Physics): boolean {
  return mass > 0 && radius > 0;
}

function brokenOff(drawn: Lot, host: Lot, birth: Birth, site: Site): Lot {
  const { beyond, sulfur, vent, blend, redox } = host;
  const lot = { ...drawn, ...moonMix(host, birth), beyond, sulfur, vent, blend, redox };
  if (lot.ring.length === 0) {
    return lot;
  }
  const { radius } = framed(lot, site);
  const ring = lot.ring
    .map((disk) => ({ ...disk, inner: Math.max(disk.inner, RING_NEAR * radius) }))
    .filter(({ inner, outer }) => outer >= inner * RING_NEAR);
  return { ...lot, ring };
}

function steamIn({ gases, air }: Pick<Climate, "gases" | "air">): number {
  return (gases[STEAM] ?? 0) * air;
}

function bareOf({ mass, gas, damp, metal }: Lot) {
  const shares = sharesOf(gas, damp, metal);
  return { mass, radius: radiusOf(mass, shares), ...shares };
}

function washOf(zoned: Zoned): Wash | null {
  const { rain, frost } = zoned;
  return rain === null
    ? null
    : {
        land: 1 - zoned.bands.flooded,
        runoff: rain.runoff,
        bare: frost.snow.map((snow) => Math.max(0, 1 - snow)),
        heat: zoned.climate.heat,
        taken: zoned.taken,
      };
}

function walledOf(planet: Physics, lot: Lot, site: Site, done: number, moon: Physics): boolean {
  const young = framed(lot, { ...site, star: { ...site.star, age: done } });
  const width = young.radius;
  const whole = { ...planet, radius: width, heat: young.inner, glow: glowOf(width, young.inner) };
  const field = fieldOf(whole, site.star)?.surface ?? 0;
  const fed = lot.inflow * planet.mass;
  const edge =
    ((4 * Math.PI ** 2 * field ** 4 * width ** 12) /
      (VACUUM ** 2 * GRAVITY * planet.mass * fed ** 2)) **
    (1 / 7);
  const dense = densityOf(planet.mass, width);
  return edge > tornAt(width, dense, densityOf(moon.mass, moon.radius), true);
}

const hottest = new WeakMap<Physics, number>();
const widths = new Map<number, number>();
const warmings = new WeakMap<Bands, Warming>();
const unspent = new WeakMap<Physics, Physics>();
const pasts = new WeakMap<Physics, { nodes: Then[]; later: () => Then[] }>();

type Warmed = Pick<
  Physics,
  "radius" | "heat" | "air" | "gases" | "bands" | "winter" | "rain" | "limb"
>;

interface Warming {
  dark: number;
  ease: number;
  again: ((flow: number, beneath: Beneath | null) => Warmed) | null;
}

interface Reading {
  given: Volatiles;
  place: Place;
  frost: Frost;
}

function atEnd(
  { given, place }: Pick<Reading, "given" | "place">,
  stretch: number,
  frost: Frost | null,
): Zoned {
  const gain = gainOf(place.sky.stretch, stretch);
  return zonedClimate(
    { ...given, glow: given.glow + (gain - 1) * 4 * Math.PI * given.distance ** 2 * place.host },
    { ...place, host: place.host * gain, sky: { ...place.sky, stretch } },
    frost,
  );
}

function litBy(
  { given, place }: Pick<Reading, "given" | "place">,
  gain: number,
  frost: Frost | null,
): Zoned {
  const { host, lent, fall } = place;
  const shone = { host: gain * host, lent: gain * lent, fall: gain * fall };
  const closed = { ...given, glow: gain * given.glow, boil: Number.POSITIVE_INFINITY };
  return zonedClimate(closed, { ...place, ...shone }, frost);
}

function coolingOf(nodes: Then[], freezing: number): number | null {
  const steamed = nodes.findLastIndex(({ light, boil }) => light >= boil);
  if (steamed < 0 || nodes[steamed].time <= freezing) {
    return nodes.length > 0 ? Number.NEGATIVE_INFINITY : null;
  }
  return nodes
    .slice(steamed + 1)
    .reduce((least, { light }) => Math.min(least, light), Number.POSITIVE_INFINITY);
}

interface Swung {
  bands: Bands;
  winter: Winter;
  frost: Frost;
}

function swungBands(reading: Reading, { least, most }: Ends): Swung {
  const high = atEnd(reading, most, reading.frost);
  const low = atEnd(reading, least, high.frost);
  const [strong, weak] = [high.bands, low.bands];
  const melted = strong.ice <= weak.ice;
  const either = (one: number[], other: number[]) =>
    one.length === 0
      ? other
      : other.length === 0
        ? one
        : one.map((share, at) => Math.max(share, other[at]));
  return {
    bands: {
      open: Math.min(weak.open, strong.open),
      wet: Math.max(weak.wet, strong.wet),
      flooded: melted ? strong.flooded : weak.flooded,
      ice: Math.min(weak.ice, strong.ice),
      cold: Math.min(weak.cold, strong.cold),
      warm: Math.max(weak.warm, strong.warm),
      low: Math.min(weak.low, strong.low),
      high: Math.max(weak.high, strong.high),
      edges: melted ? strong.edges : weak.edges,
      snow: melted ? strong.snow : weak.snow,
      salt: weak.salt,
      facing: weak.facing,
      stores: weak.stores,
    },
    winter: {
      sea: either(low.winter.sea, high.winter.sea),
      land: either(low.winter.land, high.winter.land),
    },
    frost: low.frost,
  };
}

function bornOf(physics: Physics): Physics {
  return unspent.get(physics) ?? physics;
}

function stagesOf(made: Physics, from: number, laid: number, lasting: boolean): Stage[] {
  const whole = bornOf(made);
  const still: Stage = { from, mass: made.mass, radius: made.radius, ice: made.ice };
  const known = pasts.get(made);
  if (known === undefined || whole.ice === 0) {
    return [still];
  }
  const after = lasting ? known.later().filter((node) => node.time > laid) : [];
  const nodes = [...known.nodes, ...after];
  const opening = nodes.find((node) => node.time >= from)?.time ?? from;
  const massAt = (time: number) =>
    nodes.findLast((node) => node.time <= Math.max(time, opening))?.mass ?? whole.mass;
  const kept = massAt(laid);
  const dry = whole.mass * (1 - whole.ice);
  const weightAt = (time: number) =>
    Math.max(dry, Math.min(whole.mass, made.mass + massAt(time) - kept));
  const stageOf = (time: number, mass: number): Stage => {
    if (mass === made.mass) {
      return { ...still, from: time };
    }
    const ice = Math.max(0, whole.ice * whole.mass - (whole.mass - mass)) / mass;
    const radius = made.radius * (mass / made.mass) ** WIDTH_POWER;
    return { from: time, mass, radius, ice };
  };
  const stages = [stageOf(from, weightAt(from))];
  for (const node of nodes) {
    const mass = weightAt(node.time);
    const last = stages[stages.length - 1].mass;
    if (node.time > opening && mass < last * (1 - STAGE_LEAST)) {
      stages.push(stageOf(node.time, mass));
    }
  }
  return stages;
}

function driftedTo(laid: number, fate: Fate | undefined): number {
  return fate === undefined || Math.abs(fate.orbit / laid - 1) < DRIFT_LEAST ? laid : fate.orbit;
}

function bornAs(next: Physics, from: Physics): Physics {
  const whole = unspent.get(from);
  if (whole !== undefined) {
    unspent.set(next, { ...whole, day: next.day, year: next.year });
  }
  const known = pasts.get(from);
  if (known !== undefined) {
    pasts.set(next, known);
  }
  return next;
}

function worn(physics: Physics, lot: Lot, share: number, age: number, torn: Feed[]): Physics {
  const [rim] = lot.rim;
  const whole = smooth(MOON_FROM, 1, share);
  const worst = hottest.get(physics) ?? physics.heat;
  const lasting =
    rim !== undefined &&
    whole > 0 &&
    rim.inner >= RING_CLEAR * physics.radius &&
    worst <= (rim.ice > RING_ICY ? ICE_LOST : RING_HEAT);
  if (!lasting) {
    return physics.disks.length === 0 ? physics : { ...physics, disks: [] };
  }
  const year = yearOf(rim.outer, physics.mass);
  const broken = lot.breaks.map((at): Feed => ({ at, mass: rim.mass, wreck: "break" }));
  const fed = [...broken, ...torn].filter(({ at }) => at <= age);
  const mass = fed.reduce(
    (sum, { at, mass }) => sum + leftOf(mass, physics.mass, year, lot.wear, age - at),
    0,
  );
  const last = fed.reduce<Feed | null>(
    (latest, feed) => (latest === null || feed.at > latest.at ? feed : latest),
    null,
  );
  const disk = diskOf(rim.inner, rim.outer, rim.ice, {
    mass: mass * whole,
    since: age - (last?.at ?? 0),
    lasts: lot.wear,
    wreck: last?.wreck ?? null,
  });
  return { ...physics, disks: disk.depth >= RING_LEAST ? [disk] : [] };
}

function turningAs(free: number | null): Leg["spin"] {
  const day = free === null ? null : trim(free);
  return day === null ? null : () => day;
}

function stillOf(
  { star, distance, lent, stretch, tied, lean }: Omit<Site, "record">,
  year: number,
  free: number | null = null,
  beacons: Beacon[] = [{ glow: () => 4 * Math.PI * lent, far: () => 1, slant: 0 }],
): Chronicle {
  const shine = steadyShine(star.glow, star.mass, star.heat);
  return recordOf(shine, [], {
    distance: widening(distance, shine, star.age),
    stretch: () => stretch,
    year: () => year,
    month: null,
    spin: turningAs(free),
    lean: () => lean ?? 0,
    lock: tied ? () => 1 : null,
    kept: false,
    beacons,
    swing: null,
  });
}

export function shaped(
  lot: Lot,
  site: Site,
  share = 1,
  fed = 0,
  living: Living | null = null,
  followed = true,
): Physics {
  const born = lot.mass * share;
  const part = share === 1 || lot.gas === 0 ? 1 : Math.min(1, gasShare(born) / gasShare(lot.mass));
  const drawn = lot.gas * part;
  const framing = framed({ ...lot, mass: born, gas: drawn }, site, fed);
  if (share === 1 && fed === 0) {
    if (widths.size >= WIDTHS_KEPT) {
      widths.clear();
    }
    widths.set(lot.vigor, framing.radius);
  }
  const { light, glow, bare, worst, inner, fluid } = framing;
  const grown = smooth(MOON_FROM, 1, share);
  const holdingAt = ({ mass, radius, bare, worst }: Holder): boolean[] => {
    const gripping = (kind: Gas) => gripOf(mass, radius, worst, kind);
    const held = gripping("nitrogen");
    const keeping = held > 1 && (!lot.beyond || lot.luck < held - 0.6);
    return GASES.map((kind, index) =>
      HEAVY[index] && !lot.beyond
        ? holdsGas(mass, radius, bare, kind)
        : keeping && gripping(kind) >= LOOSE_GRIP,
    );
  };
  const course = site.course ?? WHOLE;
  const whole = sharesOf(lot.gas, lot.damp, lot.metal);
  const circling = yearOf(site.orbit, site.around.mass + born);
  const record = site.record ?? stillOf(site, circling, lot.free);
  const skyThen = (time: number) => skyAt(record, time, circling);
  const swingThen = (time: number) => legAt(record, time).swing;
  const swinging = swingThen(site.star.age);
  const sky =
    swinging === null
      ? skyThen(site.star.age)
      : { ...skyThen(site.star.age), stretch: swinging.oval(site.star.age) };
  let frost: Frost | null = null;
  let cold: number | undefined;
  let wet: number | null | undefined;
  let sunk = 0;
  let coldAt = 0;
  let washing: Wash | null = null;
  const grownAs: Grown = {
    whole: lot.mass,
    mass: lot.mass,
    radius: radiusOf(lot.mass, whole),
    ice: whole.ice,
    room: lot.beyond ? 0 : ROCK_WATER_MOST * whole.rock * lot.mass,
    age: site.star.age,
  };
  const fled = GASES.map(() => 0);
  let escaped = 0;
  let walked = false;
  const clearing = Math.max(course.clear ?? 0, frozenAt(course));
  const hard = (time: number) => record.shine(time).hard;
  const litAt = (time: number, distance: number): Ultraviolet =>
    trimmedLight(record.shine(time).ultraviolet(), distance);
  const opening = lot.beyond ? vaporOpening : null;
  const past = fluid ? null : pastOf(grownAs, course, record, opening);
  const cooled = lot.beyond ? coolingOf(past?.nodes ?? [], frozenAt(course)) : null;
  const bornFrost = cooled === Number.NEGATIVE_INFINITY ? FROZEN_OVER : null;
  frost = bornFrost;
  const airy =
    !lot.beyond &&
    (past?.nodes ?? []).some((node) =>
      holdsGas(node.mass, node.radius, node.worst, "carbon dioxide"),
    );
  const holding = holdingAt({ mass: born, radius: framing.radius, bare, worst }).map(
    (held, index) => held && (lot.beyond || airy || !HEAVY[index]),
  );
  const water = framing.ice * born;
  const frozenHeld = Math.min(water, past?.nodes.at(-1)?.held ?? 0);
  const parts = Object.values(lot.blend).reduce((sum, part) => sum + part, 0);
  const fromBlend = GASES.map((kind) => Object.hasOwn(lot.blend, kind));
  const decay = whole.rock * lot.mass * decayOf(site.star.age);
  const passing = (own: number): Beneath => ({ rock: ROCK_MOLTEN, own, still: 0, stir: 0, lid: 0 });
  const hue = record.shine(site.star.age).hue;
  const stockOf = (
    column: number,
    ice: number,
    gas: number,
    outgassed: number,
    dioxide: number | null,
    nitrogen: number,
    held = holding,
    taken: number[] | null = null,
    leaving: number[] | null = null,
    airing: Airing | null = null,
    biota: Biota | null = null,
  ) => {
    const stock: number[] = [];
    for (let index = 0; index < GAS_COUNT; index++) {
      const kind = GASES[index];
      let amount = fromBlend[index] ? (outgassed * (lot.blend[kind] as number)) / parts : undefined;
      amount = index === OXYGEN && airing !== null ? airing.oxygen : amount;
      amount = index === DIOXIDE && dioxide !== null ? dioxide : amount;
      amount = index === NITROGEN && nitrogen > 0 ? nitrogen : amount;
      amount = index === STEAM ? column * ice : amount;
      amount = index === HYDROGEN ? column * gas * (1 - HELIUM_SHARE) : amount;
      amount = index === HELIUM ? column * gas * HELIUM_SHARE : amount;
      stock.push(index === STEAM || held[index] ? (amount ?? 0) : 0);
    }
    const kept = stock.map((amount, index) =>
      HEAVY[index] && !(index === DIOXIDE && dioxide !== null)
        ? Math.max(0, amount - (taken?.[index] ?? 0)) * (1 - (leaving?.[index] ?? 0))
        : amount,
    );
    if (airing !== null && airing.spare > 0) {
      const aloft = cold === undefined ? kept : aloftIn(kept, cold, wet);
      kept[HYDROGEN] += hydrogenOf(
        airing.spare,
        airing.face,
        airing.pull,
        aloft.filter((_, index) => HEAVY[index]),
        HEAVY_WEIGHTS,
      );
    }
    if (biota !== null && held[METHANE]) {
      kept[METHANE] += biota.methane;
    }
    return kept;
  };
  const surfaces: Surface[] = [];
  let reading: { given: Volatiles; place: Place; light: number } | null = null;
  const biotaAt = (time: number): Biota | null =>
    living === null ? null : living(time, surfaces[surfaces.length - 1] ?? null);
  let ledger: Ledger = EMPTY_LEDGER;
  let sinkAhead = () => 0;
  let closing: Breath | null = null;
  const standingOn = (mass: number, radius: number) => ({
    mass,
    radius,
    press: columnOf(mass, radius) / mass,
  });
  let stood = standingOn(born, framing.radius);
  const stony = lot.mass * (whole.iron + whole.rock);
  const widthOf = (grown: number, lying: number) => {
    const { iron, rock } = whole;
    const dry = iron + rock;
    const ice = WIDTH_LOST * Math.round(lying / (WIDTH_LOST * stony * grown)) * dry;
    const solid = { iron, rock, ice, gas: 0 };
    const wideAt = (share: number) => Math.log(radiusOf(lot.mass * share * (dry + ice), solid));
    if (grown === 1) {
      return Math.exp(wideAt(1));
    }
    const place = -Math.log10(grown) / WIDTH_STEP;
    const at = Math.max(1, Math.round(place));
    const [larger, middle, smaller] = [at - 1, at, at + 1].map((step) =>
      wideAt(10 ** (-WIDTH_STEP * step)),
    );
    const off = place - at;
    const bend = (smaller + larger) / 2 - middle;
    return Math.exp(middle + off * ((smaller - larger) / 2 + off * bend));
  };
  const widthUnder = ({ grown, water }: Pick<Then, "grown" | "water">, aloft: number) => {
    const lying = Math.max(0, water - aloft);
    const gone = whole.ice * lot.mass * grown - lying;
    return grown === 1 && gone <= WIDTH_LOST * lot.mass ? grownAs.radius : widthOf(grown, lying);
  };
  const coverOver = (mass: number, radius: number, steam: number | null): Cover => {
    const before = surfaces[surfaces.length - 1];
    const press = columnOf(mass, radius) / mass;
    let moles = 0;
    let weight = 0;
    for (let index = 0; index < GAS_COUNT; index++) {
      const laid = ((before?.gases?.[index] ?? 0) * (before?.air ?? 0)) / stood.press;
      const kilograms = index === STEAM && steam !== null ? steam : laid;
      if (index !== OXYGEN) {
        moles += kilograms / WEIGHT_LIST[index];
        weight += kilograms;
      }
    }
    return { moles: 1000 * moles, weight, press };
  };
  const lagOver = (node: Then | undefined, radius: number, open: number): Lag | undefined => {
    const { arose, time, limit } = node ?? { arose: null, time: 0, limit: 0 };
    if (node === undefined || arose === null || time <= freezing) {
      return undefined;
    }
    const mass = open / (4 * Math.PI * radius ** 2);
    const steam = mass * gravityOf(node.mass, radius);
    const before = surfaces[surfaces.length - 1];
    if (before === undefined) {
      return arose > freezing
        ? { ground: footOf(steam, LYING_HEAT), span: time - arose, limit, mass }
        : undefined;
    }
    const { since, heat, air, gases, water } = before;
    const ground =
      arose <= since
        ? footOf(steam, heat, (gases?.[STEAM] ?? 0) * air)
        : water > 0
          ? footOf(steam, Math.max(heat, LYING_HEAT))
          : heat;
    return {
      ground,
      span: time - Math.max(since, arose),
      limit,
      mass,
    };
  };
  const lastingOver: Lasting = (lacked, mass, radius) => {
    const before = surfaces[surfaces.length - 1];
    const steam = (before?.gases?.[STEAM] ?? 0) * (before?.air ?? 0);
    const given = (lacked * (1 - BRIGHT_AIR)) / 4;
    return steam > 0 && given < owedBy(steam, before.heat, gravityOf(mass, radius));
  };
  const meltUnder = (node: Then, beneath: Beneath, radius: number, open: number): Melt | null => {
    const ferric = laidFerric(lot.redox);
    if (node.time <= freezing) {
      return { heat: beneath.rock, mass: whole.rock * lot.mass * node.grown, ferric };
    }
    const before = surfaces[surfaces.length - 1];
    const dry = node.light < node.boil;
    const { heat: lit, air, gases } = before ?? { heat: 0, air: 0, gases: [] };
    const vapor = (gases?.[STEAM] ?? 0) * air;
    const inside = node.molten || (dry && lit >= meltingAt(air, vapor)) ? mantleHere() : null;
    if (inside === null) {
      return null;
    }
    const steam = (columnOf(node.mass, radius) * open) / node.mass;
    const still = node.molten ? 0 : lit;
    const ground = dry
      ? still
      : steamedGround(
          node.light,
          tippingAt({ ...node, radius }),
          steam,
          beneath,
          lagOver(node, radius, open),
        );
    const melts = dry ? meltingAt(air, vapor) : meltingAt(steam, steam);
    const heat = Math.max(ground, melts);
    return { heat, mass: moltenIn(inside, Math.max(beneath.rock, heat / inside.lift)), ferric };
  };
  const seaHeld = (mass: number, radius: number, open: number): Sea | null => {
    const before = surfaces[surfaces.length - 1];
    if (before === undefined || !(before.open > 0)) {
      return null;
    }
    const under = Math.max(0, waterFrozen(before.heat) - before.air);
    const room = (before.flooded * 4 * Math.PI * radius ** 2 * under) / gravityOf(mass, radius);
    return { heat: before.heat, mass: Math.min(open, room) };
  };
  const steamOver = (node: Then, open: number): number | null =>
    node.time <= freezing || node.light >= node.boil ? open : null;
  const breathAt = (
    time: number,
    node: Pick<Then, "freed">,
    flows: Flows,
    mass: number,
    radius: number,
    open: number,
    rise: number,
    oxygen = 0,
    melt: Melt | null = null,
    steam: number | null = null,
  ): Breath => {
    const ocean = steam === null ? seaHeld(mass, radius, open) : null;
    const step = shiftedFlows(flows, ledger.flows);
    const span = time - ledger.time;
    const carbon =
      span > 0 ? (-hoard.mantle * Math.expm1(-Math.max(0, step.swept)) * DIOXIDE_WEIGHT) / span : 0;
    const water = span > 0 ? Math.max(0, step.vented) / span : 0;
    const sea = coverOf(open, mass, radius, rise);
    return breathOf(ledger, {
      time,
      flows,
      freed: node.freed,
      volcanic: givenOf({ carbon, redox: lot.redox }, water).reducing,
      plates: step.renewed > 0,
      sea,
      floor: sea > 0 ? (gravityOf(mass, radius) * open) / (sea * 4 * Math.PI * radius ** 2) : 0,
      air: surfaces[surfaces.length - 1]?.air ?? 0,
      mantle: whole.rock * lot.mass,
      oxygen,
      melt,
      ocean,
      cover: coverOver(mass, radius, steam),
    });
  };
  const airingOf = (breath: Breath | null, mass: number, radius: number): Airing | null => {
    if (breath === null) {
      return null;
    }
    const face = 4 * Math.PI * radius ** 2;
    return {
      oxygen: (breath.ledger.oxygen * OXYGEN_PAIR * columnOf(mass, radius)) / mass,
      spare: breath.spare,
      face,
      pull: gravityOf(mass, radius),
    };
  };
  const takenOf = (column: number, mass: number) =>
    fled.map((kilograms) => (kilograms * column) / mass);
  const fleeOf = (stock: number[], mass: number, column: number) => {
    const steps = walk.nodes.slice(escaped);
    if (lot.beyond || steps.length === 0 || !(heavyOf(stock) > 0)) {
      return STAYING;
    }
    const aloft = cold === undefined ? stock : aloftIn(stock, cold, wet);
    const cooled = cooledOf(aloft);
    const pressed = column / mass;
    let lost = 0;
    const dragged = [0, 0, 0];
    for (const { escape: step } of steps) {
      const { mass: whole, radius, distance, carried } = step;
      const from = Math.max(step.from, clearing);
      const body = { mass: whole, radius, cooled };
      lost += spareOf(step, fledBetween(hard, from, step.to, distance, body));
      dragged[0] += carried.oxygen;
      dragged[1] += carried.nitrogen;
      dragged[2] += carried.carbon;
    }
    const shares = fledShares(stock, aloft, lost * pressed);
    [OXYGEN, NITROGEN, DIOXIDE].forEach((index, at) => {
      if (dragged[at] > 0 && stock[index] > 0) {
        shares[index] = Math.min(1, shares[index] + (dragged[at] * pressed) / stock[index]);
      }
    });
    return shares;
  };
  const ventedOf = (given: number, mass: number) =>
    (given * EARTH_AIR * mass * lot.vent) / EARTH_MASS;
  const hoarded =
    lot.beyond || fluid ? 0 : Math.min(lot.carbon * water, CARBON_KEPT * born) / CARBON_WEIGHT;
  const parted = frozenNitrogen(
    hoarded * CARBON_WEIGHT * lot.nitrogen,
    whole.rock * lot.mass,
    4 * Math.PI * grownAs.radius ** 2,
    gravityOf(lot.mass, grownAs.radius),
    lot.redox,
  );
  const freedShare = freedOf(
    whole.rock * lot.mass,
    4 * Math.PI * grownAs.radius ** 2,
    gravityOf(lot.mass, grownAs.radius),
  );
  const freezing = frozenAt(course);
  const releaseBy = (time: number) => {
    if (coldAt < freezing && time >= freezing) {
      cold = undefined;
      wet = undefined;
      sunk = 0;
    }
  };
  const nitrogenOf = (degassed: number, grown: number, column: number, mass: number) =>
    (nitrogenGiven(parted, degassed) * grown * column) / mass;
  const deckOver = (
    sky: () => Sky,
    light: number,
    radius: number,
    hue: number,
    air: number,
  ): Deck => (surfaces.length === 0 ? NO_DECK : deckingOf({ sky: sky(), light, hue, radius, air }));
  const deckFrom = (sky: () => Sky, light: number, radius: number, hue: number): Deck => {
    const before = surfaces[surfaces.length - 1];
    return before === undefined || before.open <= 0
      ? NO_DECK
      : deckOver(sky, light, radius, hue, before.air);
  };
  let degassing = EARTH_DEGASSED;
  const bornAir = (moment: Moment): Pick<Tipping, "air" | "carbon"> => {
    const { time, mass, radius } = moment;
    const column = columnOf(mass, radius);
    const grown = grownShare(course, time);
    const stock = stockOf(
      column,
      0,
      lot.gas === 0 ? 0 : lot.gas * Math.min(1, gasShare(mass) / gasShare(lot.mass)),
      ventedOf(degassing / EARTH_DEGASSED, mass),
      lot.beyond ? null : (hoard.surface * DIOXIDE_WEIGHT * column) / mass,
      nitrogenOf(degassing, grown, column, mass),
      holdingAt(moment),
      takenOf(column, mass),
    );
    return { air: sumOf(stock), carbon: stock[DIOXIDE] };
  };
  const tippingAt: Tipped = (moment) => {
    const { time, light, mass, radius, hue } = moment;
    const before = surfaces[surfaces.length - 1];
    const gases = before?.gases ?? [];
    const aired =
      before === undefined || before.air < TRIPLE_AIR
        ? bornAir(moment)
        : {
            air: before.air * (1 - (gases[STEAM] ?? 0)),
            carbon: before.air * (gases[DIOXIDE] ?? 0),
          };
    return {
      ...steamTipping(mass, radius, hue),
      ...aired,
      ...deckFrom(() => skyThen(time), light, radius, hue),
    };
  };
  const openedAt = (light: number): boolean => {
    if (reading === null) {
      return true;
    }
    return !litBy(reading, light / reading.light, frost).frozen;
  };
  const openingAt: Opening = (light, boil) => {
    if (reading === null || openedAt(boil)) {
      return boil;
    }
    if (!openedAt(light)) {
      return Number.POSITIVE_INFINITY;
    }
    let low = boil;
    let high = light;
    for (let halving = 0; halving < OPENING_HALVINGS; halving++) {
      const middle = (low + high) / 2;
      if (openedAt(middle)) {
        high = middle;
      } else {
        low = middle;
      }
    }
    return high;
  };
  const seepAt: Seeping = () => {
    const before = surfaces[surfaces.length - 1];
    const { mass, radius } = stood;
    if (before === undefined || before.gases === undefined || before.air < TRIPLE_AIR) {
      return null;
    }
    const { air, heat } = before;
    const pull = gravityOf(mass, radius);
    const face = 4 * Math.PI * radius ** 2;
    const column = columnOf(mass, radius);
    const gases = before.gases.map((share) => share * air);
    const cover = coverOver(mass, radius, null);
    const melt =
      ledger.pool > 0 && heat >= meltingAt(air, gases[STEAM])
        ? { heat, mass: ledger.pool, ferric: laidFerric(lot.redox) }
        : null;
    const sea = melt === null ? seaHeld(mass, radius, before.water) : null;
    const rest = Math.max(0, gases[OXYGEN] - (ledger.oxygen * OXYGEN_PAIR * column) / mass);
    return {
      air: ((air - gases[STEAM]) * mass) / column,
      held: (ledger.oxygen + ledger.dissolved + ledger.magma) * OXYGEN_PAIR,
      taken: () => sinkAhead() * OXYGEN_PAIR,
      lost: (oxygen) => {
        const { aloft } = oxygenShared(oxygen / OXYGEN_PAIR, cover, melt, sea, 0);
        gases[OXYGEN] = rest + (aloft * OXYGEN_PAIR * column) / mass;
        return face * diffusedWater({ ground: heat, gases, wet: before.flooded > 0, pull });
      },
    };
  };
  const climateFrom = (
    volatilesOf: (dioxide: number) => Volatiles,
    place: Place,
    before: Frost | null,
    coldest: number | undefined,
    wettest: number | null | undefined,
  ) => {
    let hint = surfaces[surfaces.length - 1]?.heat;
    let lifted: Lifted | null = null;
    return (dioxide: number) => {
      const given = volatilesOf(dioxide);
      lifted ??= frostedRise(given, place, before);
      const climate = climateOf({
        ...given,
        ...(place.flow === undefined ? {} : { flow: place.flow }),
        ...(coldest === undefined ? {} : { cold: coldest }),
        wet: wettest,
        ...lifted,
        exact: BALANCE_CLIMATE,
        ...(hint === undefined ? {} : { hint }),
      });
      hint = climate.heat;
      return climate;
    };
  };
  let hoard: Hoard = {
    time: 0,
    gathered: 0,
    mantle: 0,
    crust: 0,
    store: 0,
    surface: 0,
    flows: { swept: 0, renewed: 0, buried: 0, sunk: 0, melted: 0, vented: 0, crust: 0 },
  };
  const carbonAt = (
    at: Pick<Then, "time" | "grown" | "mass" | "radius" | "light" | "boil">,
    open: number,
    flows: Flows,
    holding: boolean,
    climateFor: (dioxide: number) => Climate,
    washFor: (land: number) => Wash,
    fleeing: (dioxide: number) => number[],
    rise: number,
    biotic: number,
    buried: number,
  ): Hoarding => {
    const last = surfaces[surfaces.length - 1];
    const face = 4 * Math.PI * at.radius ** 2;
    const column = columnOf(at.mass, at.radius);
    const sea = coverOf(open, at.mass, at.radius, rise);
    const floor = sea > 0 ? (gravityOf(at.mass, at.radius) * open) / (sea * face) : 0;
    const closed = floor > CLOSED_FLOOR;
    const boiling = at.light >= at.boil;
    const pressed = (amount: number) => (amount * DIOXIDE_WEIGHT * column) / at.mass;
    const free = (amount: number) => Math.max(0, amount - (buried * at.mass) / DIOXIDE_WEIGHT);
    const ground = boiling ? climateFor(pressed(hoard.surface)).heat : (last?.heat ?? 0);
    const carried = carriedOf(hoard, {
      time: at.time,
      gathered: hoarded * at.grown,
      freed: hoard.time < freezing && at.time >= freezing ? freedShare : 0,
      flows,
      closed,
      baked: ground >= CRITICAL,
    });
    const liquid = !boiling && open >= DAMP_LEAST * at.mass ? open : 0;
    const wettable = !closed && liquid > 0;
    const partition = closed
      ? closedPartitionOf(liquid, flows.crust)
      : partitionOf(liquid, last !== undefined && last.flooded > 0 && last.open <= 0);
    const step = shiftedFlows(flows, hoard.flows);
    const abiotic = sinksOf(
      washFor(1 - sea),
      sea,
      carried.span > 0 ? step.melted / carried.span : 0,
      face,
      !(step.renewed > 0),
    );
    const sinks = biotic === 1 ? abiotic : { ...abiotic, land: abiotic.land * biotic };
    let weathered: Weathered = { land: 0, sea: 0 };
    const lasting = (amount: number) => {
      const climate = climateFor(pressed(aloftOf(free(amount), partition)));
      weathered =
        climate.heat < CRITICAL && climate.air >= TRIPLE_AIR
          ? weatheredOf(sinks, (climate.gases[DIOXIDE] ?? 0) * climate.air, climate.heat)
          : { land: 0, sea: 0 };
      return lastingOf(weathered, carried, sinks.lidded);
    };
    const kept = holding
      ? closed || !wettable
        ? hoard.surface + carried.given
        : balancedOf(hoard.surface, carried.given, carried.span, lasting)
      : 0;
    const laid = laidOf(
      holding ? hoard.surface + carried.given - kept : 0,
      weathered,
      carried,
      sinks.lidded,
    );
    const aloft = aloftOf(free(kept), partition);
    const leaving = fleeing(pressed(aloft));
    const left = Math.max(0, kept - leaving[DIOXIDE] * aloft);
    return {
      hoard: {
        time: at.time,
        gathered: Math.max(hoard.gathered, hoarded * at.grown),
        mantle: carried.mantle + laid.mantle,
        crust: carried.crust + laid.crust,
        store: carried.store + laid.store,
        surface: left,
        flows,
      },
      dioxide: pressed(aloftOf(free(left), partition)),
      brine: {
        total: pressed(free(left)),
        most: partition.most,
        held: pressed(partition.held),
      },
      giving: carried.span > 0 ? (carried.given + laid.back) / carried.span : 0,
      fled: leaving,
      weathered,
    };
  };
  const zonedFor = (
    at: Pick<Then, "time" | "grown" | "mass" | "radius" | "light" | "boil">,
    open: number,
    flows: Flows | null,
    holding: boolean,
    volatilesOf: (dioxide: number | null, leaving?: number[]) => Volatiles,
    place: Place,
    fleeing: (dioxide: number | null) => number[],
    rained = false,
    biotic = 1,
  ): {
    zoned: Zoned;
    given: Volatiles;
    carbon: Hoarding | null;
    fled: number[];
    cycling: boolean;
  } => {
    const weathering = flows !== null && !lot.beyond;
    const washFrom =
      (before: Frost | null, wash: Wash | null) =>
      (land: number): Wash =>
        wash === null ? earthlyWash(land, thawedOf(before), BANDS) : { ...wash, land };
    const column = columnOf(at.mass, at.radius);
    const pull = gravityOf(at.mass, at.radius);
    const layer = open / (ICE_DENSE * 4 * Math.PI * at.radius ** 2);
    const roundOf = (
      before: Frost | null,
      wash: Wash | null,
      coldest: number | undefined,
      wettest: number | null | undefined,
    ) => {
      const ground = Math.min(surfaces[surfaces.length - 1]?.heat ?? 0, coldest ?? 0);
      const kept =
        sunk > 0 &&
        wettest === null &&
        at.light < at.boil &&
        sealedUnder(layer, ground, place.flow ?? 0, pull);
      const buried = kept ? Math.min(sunk, (HYDRATE_HELD * open) / at.mass) : 0;
      const carbon =
        flows === null || lot.beyond
          ? null
          : carbonAt(
              at,
              open,
              flows,
              holding,
              climateFrom(volatilesOf, place, before, coldest, wettest),
              washFrom(before, wash),
              fleeing,
              place.rise ?? 0,
              biotic,
              buried,
            );
      const leaving = carbon?.fled ?? fleeing(null);
      const volatiles = volatilesOf(carbon?.dioxide ?? null, leaving);
      const given = {
        ...volatiles,
        stock:
          carbon === null && buried > 0
            ? volatiles.stock.map((amount, index) =>
                index === DIOXIDE ? Math.max(0, amount - column * buried) : amount,
              )
            : volatiles.stock,
        wet: wettest,
        ...(buried > 0 ? { sunk: column * buried } : {}),
        ...(coldest === undefined ? {} : { cold: coldest }),
        ...(carbon === null ? {} : { brine: carbon.brine }),
      };
      const zoned = zonedClimate(given, place, before, rained || weathering);
      return { zoned, given, carbon, fled: leaving, wash: washOf(zoned) };
    };
    const found = roundOf(frost, washing, cold, wet);
    if (found.carbon === null) {
      return { ...found, cycling: false };
    }
    const heat = found.zoned.climate.heat;
    const land = 1 - found.zoned.bands.flooded;
    const used = washedOf(washFrom(frost, washing)(land), heat);
    const now = found.wash === null ? 0 : washedOf({ ...found.wash, land }, heat);
    const thawing = thawedOf(found.zoned.frost) > thawedOf(frost) + THAWING;
    const washed = found.wash !== null && Math.abs(now - used) > WASHING * Math.max(now, used);
    const again = thawing || washed;
    const settled = again
      ? roundOf(found.zoned.frost, found.wash, found.zoned.cold, found.zoned.wet)
      : found;
    const { open: unfrozen, flooded } = settled.zoned.bands;
    const assumed = thawedOf(again ? found.zoned.frost : frost);
    return { ...settled, cycling: unfrozen <= 0 && flooded > 0 && assumed > THAWING };
  };
  type Balance = ReturnType<typeof zonedFor>;
  type Solved = Balance & { swung: Swung };
  const swungFor = (ends: Ends | null, solve: () => Balance, place: Place): Solved => {
    const met = (found: Balance) =>
      ends === null
        ? found.zoned
        : swungBands({ given: found.given, place, frost: found.zoned.frost }, ends);
    const found = solve();
    const swung = met(found);
    if (ends === null || thawedOf(swung.frost) <= thawedOf(found.zoned.frost) + THAWING) {
      return { ...found, swung };
    }
    frost = swung.frost;
    const melted = solve();
    return { ...melted, swung: met(melted) };
  };
  const deckedFor = (
    before: Deck,
    full: (air: number) => Deck,
    solve: (deck: Deck) => Solved,
    standing: boolean,
  ): Solved => {
    const kept = frost;
    const held = ({ swung }: Solved) => swung.bands.open > 0;
    const again = (deck: Deck) => {
      frost = kept;
      return solve(deck);
    };
    const found = solve(before);
    const had = before.deck > 0;
    if (!standing || held(found) === had) {
      return found;
    }
    const whole = had ? before : full(found.zoned.climate.air);
    if (!(whole.deck > 0)) {
      return found;
    }
    const other = again(had ? NO_DECK : whole);
    if (held(other) !== had) {
      return other;
    }
    let last = had ? other : found;
    let low = 0;
    let high = 1;
    for (let halving = 0; halving < DECK_HALVINGS; halving++) {
      const middle = (low + high) / 2;
      const tried = again({ ...whole, deck: middle * whole.deck });
      if (held(tried)) {
        low = middle;
        last = tried;
      } else {
        high = middle;
      }
    }
    return last;
  };
  const keptFrom = (
    lost: number,
    given = 1,
    zoning = true,
    held = frozenHeld,
    flows: Flows | null = null,
    rise = 0,
    sent: number | null = null,
    under: Beneath | null = null,
  ) => {
    const mass = born - lost;
    const after = (share: number) => (share * born) / mass;
    const iron = after(framing.iron);
    const rock = after(framing.rock);
    const gas = after(drawn);
    const ice = water - lost > WIDTH_LOST * 1e-9 * born ? (water - lost) / mass : 0;
    const open = Math.max(0, ice - held / mass);
    const wide =
      lost > WIDTH_LOST * born ? radiusOf(mass, { iron, rock, ice, gas }) : framing.radius;
    const steaming = holdsSteam(mass, wide, bare) ? open : 0;
    const over = (aloft: number) =>
      aloft > WIDTH_LOST
        ? radiusOf(mass * (1 - aloft), {
            iron: iron / (1 - aloft),
            rock: rock / (1 - aloft),
            ice: Math.max(0, ice - aloft) / (1 - aloft),
            gas: gas / (1 - aloft),
          })
        : wide;
    const outgassed = ventedOf(given, mass);
    const grownNow = zoning ? (walk.nodes[walk.nodes.length - 1]?.grown ?? 1) : 1;
    const nodeNow = zoning ? (walk.nodes.at(-1) ?? past?.nodes.at(-1)) : undefined;
    const boilNow = nodeNow?.boil;
    const steamy = boilNow !== undefined && lightAt(glow, site.distance) >= boilNow;
    const degassedNow = given * EARTH_DEGASSED;
    const frozen = ice > ICY_SHARE && bare < 1.3 * ICE_HEAT;
    const biota = zoning ? biotaAt(site.star.age) : null;
    const airOf = (
      radius: number,
    ): {
      climate: Climate;
      bands: Bands | null;
      winter?: Winter;
      rain?: Rain;
      giving: number;
      weathered?: Weathered;
      cycling?: boolean;
    } => {
      const column = columnOf(mass, radius);
      if (fluid) {
        return { climate: envelopeOf(mass, glow, site.distance, inner), bands: null, giving: 0 };
      }
      const flow = (sent ?? decay) / (4 * Math.PI * radius ** 2);
      const beneath = under ?? passing(flow);
      const lag = zoning ? lagOver(nodeNow, radius, steaming * mass) : undefined;
      const lagged = lag === undefined ? {} : { lag };
      let deck = NO_DECK;
      if (zoning) {
        releaseBy(site.star.age);
      }
      const taken = walked ? takenOf(column, mass) : null;
      closing =
        flows === null || lot.beyond || walk.nodes.length === 0
          ? null
          : breathAt(
              site.star.age,
              walk.nodes[walk.nodes.length - 1],
              flows,
              mass,
              radius,
              open * mass,
              rise,
              biota?.oxygen ?? 0,
              meltUnder(walk.nodes[walk.nodes.length - 1], beneath, radius, open * mass),
              steamOver(walk.nodes[walk.nodes.length - 1], open * mass),
            );
      const airing = airingOf(closing, mass, radius);
      const stockAt = (dioxide: number | null, leaving: number[] | null = null) =>
        stockOf(
          column,
          steaming,
          gas,
          outgassed,
          dioxide,
          nitrogenOf(degassedNow, grownNow, column, mass),
          holding,
          taken,
          leaving,
          airing,
          biota,
        );
      const fleeing = (dioxide: number | null) =>
        walked ? fleeOf(stockAt(dioxide), mass, column) : STAYING;
      const volatilesOf = (dioxide: number | null, leaving?: number[]): Volatiles => ({
        glow,
        distance: site.distance,
        pull: gravityOf(mass, radius),
        hue,
        stock: stockAt(dioxide, leaving),
        pool: column * DAMP_LEAST,
        frozen,
        ...(deck.deck > 0 ? deck : {}),
        ...(boilNow === undefined ? {} : { boil: boilNow }),
        well: gravityOf(mass, radius) * radius,
        ...(steamy ? { beneath, ...lagged } : {}),
      });
      if (!zoning) {
        const given = { ...volatilesOf(null, fleeing(null)), flow };
        const trap = loneCold(sky) * climateOf(given).heat;
        return { climate: climateOf({ ...given, cold: trap }), bands: null, giving: 0 };
      }
      const place: Place = {
        sky,
        host: framing.light - site.lent,
        lent: site.lent,
        fall: Math.max(0, glow / (4 * Math.PI * site.distance ** 2) - framing.light),
        mass,
        radius,
        steady: steaming > 0,
        water: open * mass,
        salt: ice > 0 ? (SEA_SALT * water * open) / ice : 0,
        rise,
        flow,
        ...(biota === null || biota.ground === null ? {} : { ground: biota.ground }),
      };
      const shone = place.host + place.lent + place.fall;
      const lit = lightAt(glow, site.distance);
      if (cooled !== null && cooled < lit && frost === null) {
        const dim = litBy({ given: volatilesOf(null), place }, cooled / lit, null);
        frost = dim.frozen ? FROZEN_OVER : null;
      }
      const solve = (over: Deck) => {
        deck = over;
        return swungFor(
          swinging?.ends(site.star.age) ?? null,
          () =>
            zonedFor(
              {
                time: site.star.age,
                grown: grownNow,
                mass,
                radius,
                light: lit,
                boil: boilNow ?? boilsAt(volatilesOf(null)),
              },
              open * mass,
              flows,
              holding[DIOXIDE],
              volatilesOf,
              place,
              fleeing,
              true,
              biota?.weathering ?? 1,
            ),
          place,
        );
      };
      const { zoned, carbon, cycling, swung } = deckedFor(
        deckFrom(() => sky, shone, radius, hue),
        (air) => deckOver(() => sky, shone, radius, hue, air),
        solve,
        boilNow === undefined || lit < boilNow,
      );
      const { bands, winter } = swung;
      return {
        climate: zoned.climate,
        bands,
        winter,
        ...(zoned.rain === null ? {} : { rain: zoned.rain }),
        giving: carbon?.giving ?? 0,
        ...(carbon === null ? {} : { weathered: carbon.weathered }),
        cycling,
      };
    };
    const steamed = steamy ? steaming : 0;
    let radius = over(steamed);
    let aired = airOf(radius);
    const aloft = fluid ? 0 : steamIn(aired.climate) / columnOf(mass, radius);
    if (Math.abs(aloft - steamed) > WIDTH_LOST) {
      radius = over(aloft);
      aired = airOf(radius);
    }
    const { climate, bands, winter, rain, giving, weathered, cycling } = aired;
    const { bright } = climate;
    const lag = lagOver(nodeNow, radius, steaming * mass);
    const limb =
      steamy && bright !== undefined
        ? limbOf({
            ...climate,
            mass,
            radius,
            sent: (lightAt(glow, site.distance) * (1 - bright)) / 4,
            hue,
            beneath: under ?? passing((sent ?? decay) / (4 * Math.PI * radius ** 2)),
            ...(lag === undefined ? {} : { lag }),
          })
        : null;
    return {
      mass,
      iron,
      rock,
      ice,
      gas,
      held,
      radius,
      climate,
      bands,
      winter,
      rain,
      limb,
      giving,
      weathered: weathered ?? null,
      cycling: cycling ?? false,
      steady: steaming > 0,
    };
  };
  const surfaceAt = (
    node: Then,
    degassed: number,
    flows: Flows,
    rise: number,
    power: number,
    beneath: Beneath,
  ): Surface => {
    releaseBy(node.time);
    const biota = biotaAt(node.time);
    const ice = node.water / node.mass;
    const left = node.water - node.held;
    const open = left > RESIDUE * node.water ? left : 0;
    const lit = 4 * Math.PI * node.distance ** 2 * node.light;
    const gas = lot.gas === 0 ? 0 : lot.gas * Math.min(1, gasShare(node.mass) / gasShare(lot.mass));
    const held = holdingAt(node);
    const overhead = skyThen(node.time);
    const host = Math.max(0, node.light - node.lent - node.fall);
    const span = node.time - ledger.time;
    const melted = shiftedFlows(flows, ledger.flows).melted;
    const readOn = (radius: number) => {
      const at = { ...node, radius };
      const column = columnOf(node.mass, radius);
      const flow = (power * node.grown) / (4 * Math.PI * radius ** 2);
      const lag = lagOver(node, radius, node.steady ? open : 0);
      const lagged = lag === undefined ? {} : { lag };
      let deck = NO_DECK;
      const taken = takenOf(column, node.mass);
      const breath = lot.beyond
        ? null
        : breathAt(
            node.time,
            node,
            flows,
            node.mass,
            radius,
            open,
            rise,
            biota?.oxygen ?? 0,
            meltUnder(node, beneath, radius, open),
            steamOver(node, open),
          );
      const airing = airingOf(breath, node.mass, radius);
      const stockAt = (dioxide: number | null, leaving: number[] | null = null) =>
        stockOf(
          column,
          node.steady ? open / node.mass : 0,
          gas,
          ventedOf(degassed / EARTH_DEGASSED, node.mass),
          dioxide,
          nitrogenOf(degassed, node.grown, column, node.mass),
          held,
          taken,
          leaving,
          airing,
          biota,
        );
      const fleeing = (dioxide: number | null) => fleeOf(stockAt(dioxide), node.mass, column);
      const volatilesOf = (dioxide: number | null, leaving?: number[]): Volatiles => ({
        glow: lit,
        distance: node.distance,
        pull: gravityOf(node.mass, radius),
        hue: node.hue,
        stock: stockAt(dioxide, leaving),
        pool: column * DAMP_LEAST,
        frozen: ice > ICY_SHARE && balanceHeat(lit, node.distance, 0) < 1.3 * ICE_HEAT,
        ...(deck.deck > 0 ? deck : {}),
        boil: node.boil,
        well: gravityOf(node.mass, radius) * radius,
        ...(node.light >= node.boil ? { beneath, ...lagged } : {}),
      });
      const place: Place = {
        sky: overhead,
        host,
        lent: node.lent,
        fall: node.fall,
        mass: node.mass,
        radius,
        steady: node.steady,
        water: open,
        salt: node.water > 0 ? (node.salt * open) / node.water : 0,
        rise,
        flow,
        ...(biota === null || biota.ground === null ? {} : { ground: biota.ground }),
      };
      const solved = deckedFor(
        deckFrom(() => overhead, node.light, radius, node.hue),
        (air) => deckOver(() => overhead, node.light, radius, node.hue, air),
        (over) => {
          deck = over;
          return swungFor(
            swingThen(node.time)?.ends(node.time) ?? null,
            () =>
              zonedFor(
                at,
                open,
                flows,
                held[DIOXIDE],
                volatilesOf,
                place,
                fleeing,
                false,
                biota?.weathering ?? 1,
              ),
            place,
          );
        },
        node.light < node.boil,
      );
      return { ...solved, place, column, flow, lag, breath, stockAt };
    };
    const kept = frost;
    const steamed = node.light >= node.boil && node.steady ? open : 0;
    const airless = !node.steady && !held.includes(true);
    let read = readOn(airless ? node.radius : widthUnder(node, steamed));
    const aloft = (steamIn(read.zoned.climate) * node.mass) / read.column;
    if (Math.abs(aloft - steamed) > WIDTH_LOST * node.mass) {
      frost = kept;
      read = readOn(widthUnder(node, aloft));
    }
    const { zoned, given, carbon, fled: leaving, cycling, swung } = read;
    const { place, column, flow, lag, breath, stockAt } = read;
    const { radius } = place;
    if (carbon !== null) {
      hoard = carbon.hoard;
    }
    if (breath !== null) {
      ledger = {
        ...breath.ledger,
        oxygen: held[OXYGEN] ? breath.ledger.oxygen * (1 - leaving[OXYGEN]) : 0,
      };
    }
    stockAt(null).forEach((amount, index) => {
      const own = index === OXYGEN || index === METHANE || (index === DIOXIDE && carbon !== null);
      if (HEAVY[index] && !own) {
        fled[index] += (leaving[index] * amount * node.mass) / column;
      }
    });
    if (!held[NITROGEN] && node.time >= freezing) {
      const given = nitrogenOf(degassed, node.grown, column, node.mass);
      fled[NITROGEN] = (given * node.mass) / column;
    }
    escaped = walk.nodes.length;
    frost = swung.frost;
    cold = zoned.cold;
    wet = zoned.wet;
    sunk = (cagedIn(swung.bands) * 4 * Math.PI * radius ** 2) / node.mass;
    coldAt = node.time;
    washing = washOf(zoned);
    stood = standingOn(node.mass, radius);
    reading = zoned.frozen ? { given, place, light: node.light } : null;
    if (swung.bands.flooded > 0) {
      walk.wet();
    }
    const { climate } = zoned;
    if (lag !== undefined && node.arose !== null && node.arose > freezing) {
      const { lag: _, ...settling } = given;
      const { heat } = climateOf(settling);
      if (Math.abs(heat - climate.heat) > LAGGING * heat) {
        walk.warming();
      }
    }
    return {
      since: trim(node.time),
      heat: trim(climate.heat),
      sea: swung.bands.open > 0,
      air: trim(climate.air),
      water: trim(open),
      held: trim(node.held),
      ...talliedOf({
        gases: climate.gases,
        light: host,
        hue: node.hue,
        weathered: carbon?.weathered ?? null,
        breath,
        flow,
        melt: span > 0 ? Math.max(0, melted) / span : 0,
        cycling,
      }),
      ultraviolet: litAt(node.time, node.distance),
      ...trimmedBands(swung.bands),
    };
  };
  const first = keptFrom(Math.min(water, past?.lost ?? 0), 1, false);
  const bared =
    past !== null &&
    first.ice * first.mass > first.held &&
    bare > BARE_ICE &&
    !holdsSteam(first.mass, first.radius, bare);
  const lostFirst = bared ? water - frozenHeld : Math.min(water, past?.lost ?? 0);
  const settledOnce = bared ? keptFrom(lostFirst, 1, false) : first;
  const hardened = frozenAt(course);
  const hardNode = past?.nodes.findLast((node) => node.time <= hardened);
  const lostHard =
    hardNode === undefined || site.star.age <= hardened
      ? lostFirst
      : Math.min(lostFirst, water - hardNode.water);
  const innerOf = (): Physics => {
    const once = bodyOf(settledOnce, null);
    if (bared) {
      return once;
    }
    const mass = born - lostHard;
    const after = (share: number) => (share * born) / mass;
    const shares = {
      iron: after(framing.iron),
      rock: after(framing.rock),
      ice: Math.max(0, water - lostHard) / mass,
      gas: after(drawn),
    };
    const radius = lostHard > WIDTH_LOST * born ? radiusOf(mass, shares) : framing.radius;
    return { ...once, mass, ...shares, radius, heat: LYING_HEAT, air: 0, gases: [] };
  };
  const mixedNow = (): Mixed => {
    const before = surfaces[surfaces.length - 1];
    const node = walk.nodes[walk.nodes.length - 1];
    if (before?.gases === undefined || node === undefined) {
      return UNMIXED;
    }
    const weight = before.air / stood.press;
    const weighed = (index: number) => (before.gases?.[index] ?? 0) * weight;
    return {
      oxygen: weighed(OXYGEN),
      nitrogen: weighed(NITROGEN),
      carbon: weighed(DIOXIDE),
    };
  };
  const walk = walkOf(
    grownAs,
    course,
    record,
    tippingAt,
    seepAt,
    mixedNow,
    lastingOver,
    openingAt,
    widthOf,
  );
  const walkTo = (
    time: number,
    held: number,
    flows: Flows,
    rise: number,
    beneath: Beneath | undefined,
  ) => {
    const node = walk.nodes[walk.nodes.length - 1];
    const next = walk.times[walk.nodes.length];
    sinkAhead =
      node === undefined || next === undefined
        ? () => 0
        : () => {
            const open = Math.max(0, node.water - held);
            return breathAt(next, node, flows, node.mass, stood.radius, open, rise).sink;
          };
    walk.to(time, held, beneath);
  };
  const reckon = (
    time: number,
    degassed: number,
    held: number,
    flows: Flows,
    rise: number,
    power: number,
    beneath: Beneath,
  ): Surface => {
    const lived = walk.times[Math.max(0, walk.times.length - 2)];
    degassing = degassed;
    walkTo(
      Math.max(Math.min(time * (1 + SWITCHING), lived), walk.times[0]),
      held,
      flows,
      rise,
      beneath,
    );
    const node = walk.nodes[walk.nodes.length - 1];
    if (surfaces[surfaces.length - 1]?.since !== trim(node.time)) {
      surfaces.push(surfaceAt(node, degassed, flows, rise, power, beneath));
    }
    return surfaces[surfaces.length - 1];
  };
  let mantle: Mantle | null | undefined;
  const mantleHere = (): Mantle | null => {
    mantle = mantle === undefined ? mantleOf(interiorOf(innerOf())?.layers ?? []) : mantle;
    return mantle;
  };
  type Kept = ReturnType<typeof keptFrom>;
  const bodyOf = (made: Kept, vent: Vent | null): Physics => {
    const year = yearOf(site.orbit, site.around.mass + made.mass);
    const leg = legAt(record, site.star.age);
    const lock = site.tied
      ? trim(leg.lock?.(site.star.age) ?? 1)
      : leg.kept || lot.free === null
        ? 1
        : undefined;
    return {
      ...(vent === null ? {} : { vent }),
      ...(site.pulls === undefined ? {} : { pulls: site.pulls }),
      ...(site.pulls === undefined || site.tied ? {} : { laid: site.stretch }),
      ...(lock === undefined ? {} : { lock }),
      ...(made.bands === null ? {} : { bands: trimmedBands(made.bands) }),
      ...(made.winter === undefined ? {} : { winter: trimmedWinter(made.winter) }),
      ...(made.rain === undefined ? {} : { rain: trimmedRain(made.rain) }),
      ...(made.limb === null ? {} : { limb: trimmedLimb(made.limb) }),
      sulfur: lot.sulfur,
      mass: made.mass,
      radius: made.radius,
      iron: made.iron,
      rock: made.rock,
      ice: made.ice,
      gas: made.gas,
      lost: born - made.mass,
      heat: made.climate.heat,
      coldest: made.climate.heat,
      hottest: made.climate.heat,
      glow: fluid ? glowOf(made.radius, inner) : 0,
      light,
      air: made.climate.air,
      gases: made.climate.gases,
      life: 0,
      vigor: lot.vigor,
      age: site.star.age,
      orbit: site.orbit,
      stretch: site.stretch,
      year,
      day: lock === undefined ? Math.max(sky.day, fluid ? quickestOf(made) : 0) : year / lock,
      disks: lot.ring
        .filter((disk) => worst <= (disk.ice > RING_ICY ? ICE_LOST : RING_HEAT))
        .filter((disk) => grown > 0 && disk.inner >= RING_CLEAR * made.radius)
        .map((disk) =>
          grown === 1 ? disk : { ...disk, mass: disk.mass * grown, depth: disk.depth * grown },
        ),
    };
  };
  const known = (physics: Physics): Physics => {
    hottest.set(physics, worst);
    if (past !== null && share === 1 && fed === 0) {
      const lasting = { ...grownAs, age: Math.max(READ_MOST, grownAs.age) };
      pasts.set(physics, {
        nodes: past.nodes,
        later: () => pastOf(lasting, course, record, opening).nodes,
      });
    }
    if (physics.mass < born) {
      unspent.set(physics, {
        ...physics,
        mass: born,
        radius: framing.radius,
        iron: framing.iron,
        rock: framing.rock,
        ice: framing.ice,
        gas: drawn,
      });
    }
    return physics;
  };
  const laid = past === null || !airy || !followed ? null : innerOf();
  const marched =
    laid === null
      ? null
      : warmthOf(
          laid,
          site.around,
          walk.times.length === 0 ? undefined : reckon,
          stopsOf(walk.times),
        );
  if (marched !== null) {
    walkTo(
      site.star.age,
      marched.held,
      marched.flows,
      marched.mantle === null ? 0 : riseOf(marched.mantle, marched.plates),
      marched.beneath ?? undefined,
    );
    walked = true;
  }
  const lostNow = marched === null ? lostFirst : Math.min(water, walk.lost);
  const heldNow = Math.min(water - lostNow, marched === null ? frozenHeld : marched.held);
  const ventOf = (made: Kept): Vent | null => {
    if (fluid || lot.beyond) {
      return null;
    }
    const bands = trimmedBands(made.bands ?? calmBands(made.climate.heat));
    const gathered = made.ice * made.mass;
    const open = gathered - made.held;
    const held = trimHeld(made.held, gathered);
    const span = site.star.age - ledger.time;
    const melted =
      marched === null ? 0 : Math.max(0, shiftedFlows(marched.flows, ledger.flows).melted);
    const now: Surface = {
      since: trim(site.star.age),
      heat: trim(made.climate.heat),
      sea: bands.open > 0,
      air: trim(made.climate.air),
      water: open > RESIDUE * gathered ? trim(open) : 0,
      held,
      ...talliedOf({
        gases: made.climate.gases,
        light: framing.light - site.lent,
        hue,
        weathered: made.weathered,
        breath: closing,
        flow: (power ?? 0) / (4 * Math.PI * made.radius ** 2),
        melt: span > 0 ? melted / span : 0,
        cycling: made.cycling,
      }),
      ultraviolet: litAt(site.star.age, site.distance),
      ...bands,
    };
    return {
      carbon: trim(made.giving * DIOXIDE_WEIGHT),
      held,
      redox: trim(lot.redox),
      ferric: trim((closing ?? { ledger }).ledger.ferric),
      past: marched === null ? [] : [...surfaces, now],
    };
  };
  const riseNow = marched?.mantle == null ? 0 : riseOf(marched.mantle, marched.plates);
  const settling = (degassed: number, power: number | null, beneath: Beneath | null) =>
    keptFrom(
      lostNow,
      degassed / EARTH_DEGASSED,
      true,
      heldNow,
      marched?.flows ?? null,
      riseNow,
      power,
      beneath,
    );
  const under = marched?.beneath ?? null;
  const powerOf = ({ flow }: Pick<Warmth, "flow">, radius: number) =>
    flow * 4 * Math.PI * radius ** 2;
  const power = marched === null || laid === null ? null : powerOf(marched, laid.radius);
  const airless =
    marched === null &&
    !fluid &&
    settledOnce.climate.air === 0 &&
    !(settledOnce.steady && settledOnce.climate.heat > VAPOR_STILL) &&
    !(settledOnce.ice >= DAMP_LEAST && settledOnce.ice < ICY_SHARE);
  let made = airless
    ? { ...settledOnce, held: heldNow }
    : settling(marched?.degassed ?? EARTH_DEGASSED, power, under);
  const again = marched === null ? null : warmthOf(bodyOf(made, ventOf(made)), site.around);
  const flowing = (power ?? 0) / (4 * Math.PI * made.radius ** 2);
  if (
    again !== null &&
    marched !== null &&
    (again.degassed !== marched.degassed ||
      Math.abs(again.flow - flowing) > 4 * WARM_CLOSE * givenOff(made.climate.heat))
  ) {
    made = settling(again.degassed, powerOf(again, made.radius), under);
  }
  const formed = {
    ...bodyOf(made, ventOf(made)),
    ...(airless ? { bands: calmBands(made.climate.heat) } : {}),
  };
  const warmable = (from: Kept, { bands }: Physics) => {
    if (bands !== undefined) {
      const again = (flow: number, beneath: Beneath | null): Warmed => {
        frost = bornFrost;
        const next = settling(EARTH_DEGASSED, powerOf({ flow }, from.radius), beneath);
        const body = bodyOf(next, null);
        warmable(next, body);
        return body;
      };
      warmings.set(bands, {
        dark: from.climate.dark,
        ease: easeOf(from.climate, light),
        again: marched === null ? again : null,
      });
    }
  };
  warmable(made, formed);
  const physics =
    site.pulls === undefined || marched !== null
      ? formed
      : {
          ...formed,
          pulls: site.pulls.map((pull) => ({
            ...pull,
            ground: trim(frozenHeat(starlightAt(record, pull.since))),
          })),
        };
  return known(physics);
}

export function formed(
  mass: number,
  site: Site,
  random: Random,
  locked = false,
  living: Living | null = null,
): Physics {
  const lot = lotOf(mass, site, random, locked);
  const told = site.record?.legs.some(({ spin }) => spin !== null);
  const record = told ? site.record : site.record && spunAs(site.record, turningAs(lot.free));
  const made = shaped(lot, { ...site, record }, 1, 0, living);
  const { physics } = warmedOf(made, site.around, undefined, false);
  const disks = physics.disks.map((disk) => ({
    ...disk,
    lasts: lot.wear,
    wreck: "break" as const,
  }));
  return { ...physics, disks };
}

function tideFor(physics: Physics): number | null {
  if (starborn(physics) || !wrapped(physics)) {
    return null;
  }
  return tideOf(physics, createRandom(Math.floor(physics.vigor * 0x7fffffff) ^ TIDE_SALT).next());
}

function redoxOf(vigor: number): number {
  const [least, most] = REDOX;
  return least + (most - least) * createRandom(Math.floor(vigor * 0x7fffffff) ^ REDOX_SALT).next();
}

const stretchSums = (() => {
  const [early, late] = GIANT_STRETCH;
  const sums = [0];
  for (let step = 0; step < STRETCH_STEPS; step++) {
    const level = (step + 0.5) / STRETCH_STEPS;
    sums.push(sums[step] + (1 - level ** (1 / early)) ** (late - 1));
  }
  return sums.map((sum) => sum / sums[STRETCH_STEPS]);
})();

function giantStretch(chance: number): number {
  const step = Math.max(
    1,
    stretchSums.findIndex((sum) => sum >= chance),
  );
  const low = stretchSums[step - 1];
  const level = (step - 1 + (chance - low) / (stretchSums[step] - low)) / STRETCH_STEPS;
  return Math.min(STIRRED_STRETCH[1], level ** (1 / GIANT_STRETCH[0]));
}

function giantShare(distance: number, star: Physics): number {
  if (balanceHeat(star.glow, distance, 0) > MIGRATED_HEAT) {
    return MIGRATED_SHARE;
  }
  const [falling, rising] = GIANT_POWERS;
  const bent = (distance * Math.sqrt(SUN_GLOW / star.glow)) / GIANT_BEND;
  return (GIANT_PEAK * bent ** falling * (1 - Math.exp(-(bent ** rising)))) / (1 - Math.exp(-1));
}

function massAt(distance: number, star: Physics, random: Random): number {
  const place = distance / frostOf(star.glow);
  const pick = random.next();
  const giants = (star.mass / SUN_MASS) * giantShare(distance, star);
  const drawn =
    pick < giants
      ? GIANT_SPAN[0] + GIANT_SPAN[1] * random.next() ** GIANT_SPAN[2]
      : place < 0.8
        ? pick < giants + 0.14
          ? between(random, 0.5, 1)
          : between(random, -1.4, 0.45)
        : place < 3.5
          ? pick < giants + 0.25
            ? between(random, 0.9, 1.5)
            : between(random, -1.5, 0.3)
          : pick < giants + 0.45
            ? between(random, 0.9, 1.5)
            : between(random, -3, -0.7);
  const share = PLANET_MOST * Math.sqrt(star.mass / SUN_MASS);
  const most = Math.log10((share * star.mass) / EARTH_MASS);
  return EARTH_MASS * 10 ** (drawn > most ? most - random.next() : drawn);
}

export function glowingOf(
  host: Physics,
  done: number,
  record: Chronicle | null = null,
  laid = record,
): (time: number) => number {
  const fluid = wrapped(host);
  const sunned = laid === null ? 1 : starlightAt(laid, host.age);
  const aging = agingOf(host, done);
  const agedAt = (time: number) => (fluid ? aging(time) : time);
  const own = innerHeat(host.mass, agedAt(host.age), host.vigor);
  const lit = fluid ? Math.max(0, host.heat ** 4 - own ** 4) : host.heat ** 4;
  const known = new Map<number, number>();
  return (time) => {
    const found = known.get(time);
    if (found !== undefined) {
      return found;
    }
    const since = agedAt(Math.max(time, done));
    const width = Math.max(host.radius, youngRadius(host.mass, since));
    const kept = fluid ? glowOf(width, innerHeat(host.mass, since, host.vigor)) : 0;
    const sun = record === null ? 1 : starlightAt(record, time) / sunned;
    const glow = sun * glowOf(host.radius, lit ** 0.25) + kept;
    known.set(time, glow);
    return glow;
  };
}

function moonsOf(
  host: Physics,
  around: Physics,
  star: Physics,
  distance: number,
  lent: number,
  record: Chronicle,
  depth: number,
  lying: boolean,
  age: number,
  dice: Dice,
  course: Course,
  bearing: Lot | null = null,
): Kin[] {
  const { random, turns, rare } = dice;
  const fluid = wrapped(host);
  const earths = host.mass / EARTH_MASS;
  const glowAt = glowingOf(host, course.done, record);
  const siteAt = (mass: number, orbit: number, stretch: number): Posted => {
    const warmed = lent + lightAt(glowOf(host.radius, host.heat), orbit);
    const month = yearOf(orbit, host.mass + mass);
    const far = beyond(orbit);
    return {
      star,
      distance,
      around: host,
      orbit,
      lent: warmed,
      stretch,
      tied: false,
      past: null,
      course,
      record: ridden(record, {
        month: () => month,
        flat: () => far,
        beacon: { glow: glowAt, far: () => orbit, slant: null },
      }),
      hard: sentOf(record.shine, course.clear ?? 0),
    };
  };
  let bulging: number | null = null;
  const natal = () => {
    bulging ??= bulgeOf(host);
    return bulging;
  };
  let girth = 0;
  const seats: Seat[] = [];
  const levelWithin = (inner: number) => (bulge: number) =>
    laplaceOf(bulge + inner, host.orbit, host.stretch, host.mass, around.mass);
  const levelOf = () => levelWithin(girth)(natal());
  const beyond = (orbit: number) => orbit > levelOf();
  const unsteady = (orbit: number) =>
    lying && orbit > STEEP_BAND[0] * levelOf() && orbit < STEEP_BAND[1] * levelOf();
  const settle = (moon: Kin, stretch = moon.physics.stretch) => {
    const { mass, orbit } = bornOf(moon.physics);
    girth += (0.5 * mass * orbit ** 2) / host.mass;
    seats.push({ orbit, far: orbit * (1 + stretch), mass });
  };
  const wedgeOf = (seat: Seat, mass: number) =>
    (MOONS_APART / 2) * Math.cbrt((seat.mass + mass) / (3 * host.mass));
  const kin = (
    mass: number,
    orbit: number,
    caught: boolean,
    birth: Birth | null,
    by = dice,
  ): Kin => {
    const stretch = (caught ? CAUGHT_STRETCH : MOON_STRETCH) * by.turns.next();
    const tip = caught ? Math.PI * by.turns.next() : null;
    const level = levelWithin(girth);
    const far = orbit > level(natal());
    const laid = siteAt(mass, orbit, stretch);
    const drawn = lotOf(mass, laid, by.random, false, caught);
    const lot = bearing === null || birth === null ? drawn : brokenOff(drawn, bearing, birth, laid);
    const site = { ...laid, record: spunAs(laid.record, turningAs(lot.free)) };
    const loose = shaped(lot, site);
    const spun = { ...loose, tide: tideFor(loose), turning: turningOf(loose) };
    const locking = lockOf(spun, host.mass, orbit);
    const physics = locking > age ? loose : bornAs({ ...loose, day: loose.year, lock: 1 }, loose);
    const moons = moonsOf(
      physics,
      host,
      star,
      distance,
      site.lent,
      site.record,
      depth + 1,
      false,
      age,
      by,
      course,
      lot,
    );
    return {
      locking,
      physics,
      lot,
      site,
      slant: far ? null : tip,
      lean: far ? gentle(tip ?? 0) : null,
      tip,
      level,
      moons,
      shared: null,
      apart: false,
      stray: false,
    };
  };
  const sharing = (lead: Kin, mass: number, share: Share): Kin => {
    const site = siteAt(mass, lead.physics.orbit, lead.physics.stretch);
    const { year } = lead.physics;
    const lot = lotOf(mass, site, rare, true);
    const physics = { ...shaped(lot, site), year, day: year, lock: 1 };
    return {
      locking: 0,
      physics,
      lot,
      site,
      slant: lead.slant,
      lean: lead.lean,
      tip: lead.tip,
      level: lead.level,
      moons: [],
      shared: { ...share, lead },
      apart: true,
      stray: false,
    };
  };
  const low = Math.max(
    3 * host.radius,
    1.3 * Math.max(0, ...host.disks.map((disk) => disk.outer)),
    1.2 * rocheOf(host.radius, densityOf(host.mass, host.radius), MOON_GRAIN),
  );
  const hold = hillOf(host.orbit * (1 - host.stretch), host.mass, around.mass);
  const high = depth === 0 ? (MOON_REST * hold) / (1 + MOON_STRETCH) : SUBMOON_REST * hold;
  if (depth >= MOON_DEPTH || !remains(host)) {
    return [];
  }
  const moons: Kin[] = [];
  const clearOf = (inner: Seat, outer: Pick<Seat, "mass" | "orbit">, stretch: number) =>
    outer.orbit * (1 - stretch) - inner.far >=
    wedgeOf(inner, outer.mass) * (inner.orbit + outer.orbit);
  const laying = bearing?.moon ?? null;
  const made =
    laying === null ? null : { mass: laying.share * host.mass, orbit: laying.reach * host.radius };
  const lead = made === null || made.orbit > high || unsteady(made.orbit) ? null : made;
  const strays =
    depth > 0
      ? 0
      : fluid
        ? Math.floor(2.5 * random.next() ** 2)
        : random.next() < STRAY_SHARE
          ? 1 + Math.floor(2 * random.next())
          : 0;
  const nearest = Math.max(
    STRAY_NEAR * host.radius,
    1.12 * Math.max(0, ...host.disks.map((disk) => disk.outer)),
  );
  const farthest = Math.min(low / 1.2, (MOON_REST * hold) / (1 + CAUGHT_STRETCH));
  for (let index = 0; index < strays && farthest > 1.1 * nearest; index++) {
    const share = (index + between(random, 0.2, 0.8)) / strays;
    const [least, most] = fluid ? STRAY_FLUID : STRAY_SOLID;
    const mass = Math.min(STRAY_MOST * host.mass, decades(random, least, most));
    const place = nearest * (farthest / nearest) ** share;
    const caught = !fluid && turns.next() < CAUGHT_SHARE;
    if (unsteady(place)) {
      continue;
    }
    const birth = fluid || caught || bearing === null ? null : debrisOf(bearing.beyond);
    const moon = { ...kin(mass, place, caught, birth), stray: true };
    const { orbit, stretch } = moon.physics;
    const seat = seats.at(-1);
    const own = { mass, orbit, far: orbit * (1 + stretch) };
    if (seat === undefined || clearOf(seat, own, stretch)) {
      settle(moon);
      if (lead === null || clearOf(own, lead, MOON_STRETCH)) {
        moons.push(moon);
      }
    }
  }
  const ringed = host.disks.some((disk) => disk.depth >= RING_DENSE);
  if (depth === 0 && fluid && ringed && farthest > 1.1 * nearest && rare.next() < CHASE_SHARE) {
    const [least, most] = STRAY_FLUID;
    const heavy = Math.min(STRAY_MOST * host.mass, decades(rare, least, most));
    const light = heavy / (1 + 4 * rare.next());
    const part = (heavy + light) / host.mass;
    const room = 1 / (CHASE_APART * Math.cbrt(part / 3)) - CHASE_HORN;
    const wide = Math.min(between(rare, CHASE_WIDE[0], CHASE_WIDE[1]), Math.sqrt(room));
    const lane = wide * Math.sqrt((8 * part) / 3);
    const closest = 1 / (wide ** 2 + CHASE_HORN);
    const orbit = nearest * between(rare, 1.02, 1.15);
    const round = yearOf(orbit, host.mass);
    const chase = ((4 * round) / (3 * lane)) * (1 - closest / Math.PI);
    const site = siteAt(heavy, orbit, 0);
    const lot = lotOf(heavy, site, rare, true);
    const lead: Kin = {
      locking: 0,
      physics: shaped(lot, site),
      lot,
      site,
      slant: null,
      lean: beyond(orbit) ? 0 : null,
      tip: null,
      level: levelWithin(girth),
      moons: [],
      shared: null,
      apart: true,
      stray: false,
    };
    const share = { ahead: Math.PI, sway: Math.PI - closest, lane, chase };
    moons.push(lead, sharing(lead, light, share));
  }
  const pastOf = (seat: Seat | undefined, mass: number, orbit: number): number | null => {
    if (seat === undefined) {
      return orbit;
    }
    const wedge = wedgeOf(seat, mass);
    const least = (seat.far + wedge * seat.orbit) / (1 - MOON_STRETCH - wedge);
    const place = Math.max(orbit, least);
    return wedge >= 1 - MOON_STRETCH || place > high ? null : place;
  };
  const passed = (mass: number, orbit: number): void => {
    const stretch = MOON_STRETCH * turns.next();
    const site = siteAt(mass, orbit, stretch);
    const { lent, record } = site;
    const lot = lotOf(mass, site, random, false);
    const { iron, rock, ice, radius, worst } = framed(lot, site);
    const { gas, vigor } = lot;
    const disks = lot.ring.filter(({ ice }) => worst <= (ice > RING_ICY ? ICE_LOST : RING_HEAT));
    const own = { mass, radius, iron, rock, ice, gas, vigor, orbit, stretch, disks };
    const moon = { ...host, ...own };
    moonsOf(moon, host, star, distance, lent, record, depth + 1, false, age, dice, course);
  };
  const passOver = (): void => {
    const icy = host.ice >= ICY_SHARE;
    const lone = earths > ICY_MOONS_MOST ? PASSED.moons[0] : icy ? ICY_MOONS : PASSED.moons[1];
    const rocky = earths > PASSED.doubles[1] ? 0 : PASSED.doubles[0];
    const doubles = icy ? (doubleOdds(earths) * ICY_MOONS) / lone : rocky;
    const made = random.next() < lone;
    const reach = host.radius * between(random, PASSED.reach[0], PASSED.reach[1]);
    if (!made) {
      return;
    }
    const usual = decades(random, PASSED.share[0], PASSED.share[1]);
    const double = turns.next() < doubles;
    const twin = PASSED.twin[0] + PASSED.twin[1] * turns.next() ** 2;
    const mass = host.mass * (double ? twin : usual);
    const place = pastOf(seats.at(-1), mass, Math.max(low, Math.min(high, reach)));
    if (place === null) {
      return;
    }
    if (!unsteady(place)) {
      passed(mass, place);
    }
    random.next();
  };
  if (depth === 0 && !fluid) {
    if (high > low) {
      passOver();
    }
    if (lead === null || laying === null || bearing === null) {
      return moons;
    }
    const own = createRandom(Math.floor(host.vigor * 0x7fffffff) ^ LAYING_SALT);
    const birth = birthOf(bearing.beyond, laying.whole, laying.share);
    const by = { random: own, turns: own, rare: own };
    return [...moons, kin(lead.mass, lead.orbit, false, birth, by)];
  }
  if (high <= low) {
    return moons;
  }
  const count =
    depth > 0
      ? random.next() < SUBMOON_SHARE
        ? 1
        : 0
      : (earths > 50 ? 2 : 0) + Math.floor(4 * random.next());
  let orbit =
    low * (depth > 0 ? (high / low) ** between(random, 0.1, 0.8) : decades(random, 0.1, 0.5));
  for (let index = 0; index < count; index++) {
    if (orbit > high) {
      break;
    }
    const span = depth > 0 ? [-4.5, -2.5] : [-5, -3.7];
    const mass = host.mass * decades(random, span[0], span[1]);
    turns.next();
    turns.next();
    const place = pastOf(seats.at(-1), mass, orbit);
    if (place === null) {
      break;
    }
    orbit = place;
    if (unsteady(orbit)) {
      orbit *= between(random, 1.5, 2.3);
      continue;
    }
    const moon = kin(mass, orbit, false, depth > 0 ? "whole" : null);
    moons.push(moon);
    settle(moon);
    const near = orbit * (1 + moon.physics.stretch) <= SHARE_REST * hold;
    if (depth === 0 && fluid && rare.next() < TROJAN_MOONS && near) {
      const part = moon.physics.mass / host.mass;
      const both = rare.next() < TROJAN_BOTH;
      const side = rare.next() < 0.5 ? 1 : -1;
      for (const ahead of both ? [side, -side] : [side]) {
        const mass = moon.lot.mass * decades(rare, TROJAN_LIGHT[0], TROJAN_LIGHT[1]);
        const sway = between(rare, TROJAN_SWAY[0], TROJAN_SWAY[1]);
        moons.push(sharing(moon, mass, trojan(ahead, sway, part, moon.physics.year)));
      }
    }
    orbit *= between(random, 1.5, 2.3);
  }
  const captures = depth === 0 && fluid ? Math.floor(CAUGHT_GIANT * random.next() ** 2) : 0;
  const inner = Math.max(low, levelOf(), ...seats.map((seat) => seat.far));
  const outer = (MOON_REST * hold) / (1 + CAUGHT_STRETCH);
  const places = Array.from({ length: outer > inner ? captures : 0 }, () => random.next());
  for (const share of places.sort((left, right) => left - right)) {
    const [least, most] = STRAY_FLUID;
    const mass = Math.min(STRAY_MOST * host.mass, decades(random, least, most));
    const place = inner * (outer / inner) ** share;
    if (unsteady(place)) {
      continue;
    }
    const moon = kin(mass, place, true, null);
    const { orbit } = moon.physics;
    const swung = Math.max(moon.physics.stretch, stirredOf(moon.lean ?? 0));
    const seat = seats.at(-1);
    if (
      orbit * (1 + swung) <= MOON_REST * hold &&
      (seat === undefined ||
        orbit * (1 - swung) - seat.far >= wedgeOf(seat, mass) * (seat.orbit + orbit))
    ) {
      moons.push(moon);
      settle(moon, swung);
    }
  }
  return moons;
}

function stirredOf(lean: number): number {
  return Math.sqrt(Math.max(0, (1 - 5 * Math.cos(2 * lean)) / 6));
}

function trojan(side: number, sway: number, part: number, round: number): Share {
  return {
    ahead: (side * Math.PI) / 3,
    sway,
    lane: sway * Math.sqrt(3 * part),
    chase: round / Math.sqrt((27 * part) / 4),
  };
}

function weightOfKin(kin: Kin): number {
  return kin.moons.reduce((sum, moon) => sum + weightOfKin(moon), kin.physics.mass);
}

function looseOf(share: number, needed: number): number {
  let low = 0;
  let high = 1;
  for (let step = 0; step < HOLD_STEPS; step++) {
    const middle = (low + high) / 2;
    if (holdOf(share, middle) >= needed) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return low;
}

function gentle(tip: number): number {
  const [forward, backward] = CAUGHT_LEAN;
  const right = Math.PI / 2;
  return tip < right
    ? (tip * forward) / right
    : Math.PI - ((Math.PI - tip) * (Math.PI - backward)) / right;
}

function tipped(
  base: { slant: number; node: number },
  lean: number,
  turn: number,
): { slant: number; node: number } {
  const tilt = Math.sin(base.slant);
  const pole = [tilt * Math.sin(base.node), Math.cos(base.slant), tilt * Math.cos(base.node)];
  const along = [Math.cos(base.node), 0, -Math.sin(base.node)];
  const across = [
    pole[1] * along[2] - pole[2] * along[1],
    pole[2] * along[0] - pole[0] * along[2],
    pole[0] * along[1] - pole[1] * along[0],
  ];
  const [x, y, z] = pole.map(
    (part, axis) =>
      Math.cos(lean) * part +
      Math.sin(lean) * (Math.cos(turn) * along[axis] + Math.sin(turn) * across[axis]),
  );
  return {
    slant: Math.acos(Math.max(-1, Math.min(1, y))),
    node: (Math.atan2(x, z) + 2 * Math.PI) % (2 * Math.PI),
  };
}

function poleAt(slant: number, node: number): Vector {
  return {
    x: Math.sin(slant) * Math.sin(node),
    y: Math.cos(slant),
    z: Math.sin(slant) * Math.cos(node),
  };
}

function fullTurn(angle: number): number {
  return ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
}

function turnedBy(vector: Vector, from: Vector, to: Vector): Vector {
  const angle = angleBetween(from, to);
  if (Math.sin(angle) < 1e-12) {
    return vector;
  }
  return spunAbout(vector, normalize(cross(from, to)), angle);
}

function spunAbout(vector: Vector, axis: Vector, angle: number): Vector {
  const across = cross(axis, vector);
  const along = dot(axis, vector) * (1 - Math.cos(angle));
  return {
    x: vector.x * Math.cos(angle) + across.x * Math.sin(angle) + axis.x * along,
    y: vector.y * Math.cos(angle) + across.y * Math.sin(angle) + axis.y * along,
    z: vector.z * Math.cos(angle) + across.z * Math.sin(angle) + axis.z * along,
  };
}

function mixed(...parts: [Vector, number][]): Vector {
  return parts.reduce(
    (sum, [vector, share]) => ({
      x: sum.x + share * vector.x,
      y: sum.y + share * vector.y,
      z: sum.z + share * vector.z,
    }),
    { x: 0, y: 0, z: 0 },
  );
}

function pulled(j: Vector, e: Vector, axis: Vector, relativity: number): [Vector, Vector] {
  const level = dot(j, axis);
  const lift = dot(e, axis);
  const turning = cross(j, axis);
  const swinging = cross(e, axis);
  const precession = relativity / Math.sqrt(dot(j, j)) ** 3;
  return [
    mixed([turning, 0.75 * level], [swinging, -3.75 * lift]),
    mixed([swinging, 0.75 * level], [cross(j, e), 1.5 + precession], [turning, -3.75 * lift]),
  ];
}

function stepped(j: Vector, e: Vector, axis: Vector, relativity: number, step: number) {
  const [a1, b1] = pulled(j, e, axis, relativity);
  const [a2, b2] = pulled(
    mixed([j, 1], [a1, step / 2]),
    mixed([e, 1], [b1, step / 2]),
    axis,
    relativity,
  );
  const [a3, b3] = pulled(
    mixed([j, 1], [a2, step / 2]),
    mixed([e, 1], [b2, step / 2]),
    axis,
    relativity,
  );
  const [a4, b4] = pulled(mixed([j, 1], [a3, step]), mixed([e, 1], [b3, step]), axis, relativity);
  return {
    j: mixed([j, 1], [a1, step / 6], [a2, step / 3], [a3, step / 3], [a4, step / 6]),
    e: mixed([e, 1], [b1, step / 6], [b2, step / 3], [b3, step / 3], [b4, step / 6]),
  };
}

export interface Swing {
  j: Vector;
  e: Vector;
  widest: number;
  period: number | null;
  reached: number | null;
}

export function swung(
  start: { j: Vector; e: Vector },
  axis: Vector,
  relativity: number,
  span: number,
  limit: number,
): Swing {
  const run = (until: number, watch: boolean) => {
    let { j, e } = start;
    let time = 0;
    let widest = Math.sqrt(dot(e, e));
    let reached: number | null = null;
    let last = widest;
    let rising = false;
    const peaks: number[] = [];
    while (time < until) {
      const step = Math.min(until - time, CYCLE_STEP * Math.max(0.02, dot(j, j)));
      ({ j, e } = stepped(j, e, axis, relativity, step));
      time += step;
      const size = Math.sqrt(dot(e, e));
      widest = Math.max(widest, size);
      if (reached === null && size >= limit) {
        reached = time;
      }
      if (watch && rising && size < last && last > CYCLE_PEAK * widest) {
        peaks.push(time);
        if (peaks.length === 2) {
          break;
        }
      }
      rising = size > last;
      last = size;
    }
    return { j, e, widest, reached, peaks, time };
  };
  const first = run(Math.min(span, CYCLE_MOST), true);
  const [one, two] = first.peaks;
  if (two === undefined || span <= first.time) {
    return { ...first, period: null };
  }
  const period = two - one;
  const again = run(one + ((span - one) % period), false);
  return { j: again.j, e: again.e, widest: first.widest, period, reached: first.reached };
}

export interface Swept {
  oval: (time: number) => number;
  mean: (from: number, to: number) => number;
  ends: (from: number, to: number) => Ends;
}

export function sweptOf(
  start: { j: Vector; e: Vector },
  axis: Vector,
  relativity: number,
  span: number,
): Swept {
  let { j, e } = start;
  const sizeOf = (now: Vector) => Math.sqrt(dot(now, now));
  const lightOf = (oval: number) => 1 / Math.sqrt(1 - oval ** 2);
  const times = [0];
  const ovals = [sizeOf(e)];
  const sums = [0];
  const peaks: number[] = [];
  const until = Math.min(span, CYCLE_MOST);
  let widest = ovals[0];
  while (times[times.length - 1] < until && peaks.length < 2) {
    const last = times.length - 1;
    const step = Math.min(until - times[last], CYCLE_STEP * Math.max(0.02, dot(j, j)));
    ({ j, e } = stepped(j, e, axis, relativity, step));
    const oval = sizeOf(e);
    times.push(times[last] + step);
    ovals.push(oval);
    sums.push(sums[last] + (step * (lightOf(ovals[last]) + lightOf(oval))) / 2);
    widest = Math.max(widest, oval);
    const before = ovals[last - 1] ?? ovals[last];
    if (ovals[last] > before && oval < ovals[last] && ovals[last] > CYCLE_PEAK * widest) {
      peaks.push(last);
    }
  }
  const [one, two] = peaks;
  const turn = two === undefined ? null : times[two] - times[one];
  const folded = (time: number): [time: number, turns: number] => {
    if (turn === null || time <= times[two]) {
      return [Math.min(Math.max(time, 0), times[times.length - 1]), 0];
    }
    const turns = Math.floor((time - times[one]) / turn);
    return [time - turns * turn, turns];
  };
  const read = (values: number[], time: number) => {
    let low = 0;
    let high = times.length - 1;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (times[middle] <= time) {
        low = middle;
      } else {
        high = middle;
      }
    }
    const width = times[high] - times[low];
    const share = width > 0 ? (time - times[low]) / width : 0;
    return values[low] + share * (values[high] - values[low]);
  };
  const sumTo = (time: number) => {
    const [within, turns] = folded(time);
    const whole = two === undefined ? 0 : sums[two] - sums[one];
    const beyond =
      turn === null ? Math.max(0, time - within) * lightOf(ovals[ovals.length - 1]) : 0;
    return read(sums, within) + turns * whole + beyond;
  };
  const oval = (time: number) => read(ovals, folded(time)[0]);
  const round =
    two === undefined
      ? null
      : {
          least: Math.min(...ovals.slice(one, two + 1)),
          most: Math.max(...ovals.slice(one, two + 1)),
        };
  return {
    oval,
    mean: (from, to) => (to > from ? (sumTo(to) - sumTo(from)) / (to - from) : lightOf(oval(to))),
    ends: (from, to) => {
      if (round !== null && turn !== null && from >= times[one] && to - from >= turn) {
        return round;
      }
      const seen = Array.from({ length: SWEEP_PARTS + 1 }, (_, part) =>
        oval(from + ((to - from) * part) / SWEEP_PARTS),
      );
      const own = { least: Math.min(...seen), most: Math.max(...seen) };
      return round !== null && turn !== null && to - from >= turn
        ? { least: Math.min(own.least, round.least), most: Math.max(own.most, round.most) }
        : own;
    },
  };
}

function planeAt(pole: Vector): Plane {
  const size = Math.sqrt(dot(pole, pole));
  return {
    slant: Math.acos(Math.max(-1, Math.min(1, pole.y / size))),
    node: (Math.atan2(pole.x, pole.z) + 2 * Math.PI) % (2 * Math.PI),
  };
}

function apseAt({ slant, node }: Plane, toward: Vector): number {
  const ahead = { x: Math.cos(node), y: 0, z: -Math.sin(node) };
  const aside = {
    x: -Math.cos(slant) * Math.sin(node),
    y: Math.sin(slant),
    z: -Math.cos(slant) * Math.cos(node),
  };
  return (Math.atan2(dot(toward, aside), dot(toward, ahead)) + 2 * Math.PI) % (2 * Math.PI);
}

function momentOf({ mass, orbit, stretch }: Physics): number {
  return mass * Math.sqrt(orbit * (1 - stretch ** 2));
}

function touching(inner: Physics, outer: Physics): number {
  const ratio = inner.orbit / outer.orbit;
  const weight = inner.mass / outer.mass;
  const outward = (stretch: number) => 1 - ratio - ratio * stretch;
  const balance = (stretch: number) =>
    (weight * stretch) / Math.sqrt(ratio * (1 - stretch ** 2)) -
    outward(stretch) / Math.sqrt(1 - outward(stretch) ** 2);
  let low = 0;
  let high = Math.min(1 - 1e-12, (1 - ratio) / ratio);
  for (let step = 0; step < DEFICIT_STEPS; step++) {
    const middle = (low + high) / 2;
    if (balance(middle) > 0) {
      high = middle;
    } else {
      low = middle;
    }
  }
  const stretch = (low + high) / 2;
  const share =
    weight * Math.sqrt(ratio) * (1 - Math.sqrt(1 - stretch ** 2)) +
    1 -
    Math.sqrt(1 - outward(stretch) ** 2);
  return share * outer.mass * Math.sqrt(outer.orbit);
}

function stirOf(physics: Physics): [small: number, lively: number] {
  const small = 1 - smooth(-2, 0, Math.log10(physics.mass / EARTH_MASS));
  return [small, physics.vigor * (1 - small)];
}

export function reliefOf(
  physics: Physics,
  seed: number,
  given: Pick<Relief, "frequency" | "warp" | "ridge"> | null = null,
): Relief {
  if (wrapped(physics)) {
    return FLUID_RELIEF;
  }
  const random = createRandom(seed + 71);
  const [small, lively] = stirOf(physics);
  const shape =
    given ??
    (physics.ice >= ICY_SHARE
      ? { frequency: 1.6 + 0.4 * random.next(), warp: 0.55, ridge: 0.7 }
      : { frequency: 1.3 + 1.1 * small, warp: 0.25 + 0.3 * lively, ridge: 0.2 + 0.45 * lively });
  const cover = floodedOf(physics);
  const dry = {
    ...shape,
    sea: null,
    peak: 0.5,
    height: heightOf(physics, lively),
    craters: cratersOf(physics, lively, seed),
  };
  if (cover === 0) {
    return dry;
  }
  const heights = scatter(SHORE_POINTS, random)
    .map((at) => elevationAt(seed, dry, at))
    .sort((left, right) => left - right);
  const level = (share: number) =>
    heights[Math.min(heights.length - 1, Math.floor(share * heights.length))];
  return { ...dry, sea: level(cover), peak: level(cover + HIGH_SHARE * (1 - cover)) };
}

export function arranged(bodies: Body[], anchor: Anchor): Body[] {
  const radius = bodies.map((body) => (seenRadius(body.physics) / anchor.radius) ** SIZE_POWER);
  const orbit = bodies.map(() => 0);
  const lanes: Lane[][] = bodies.map(() => []);
  const pace = (span: number, unit: number, ticks: number) =>
    Math.max(1, Math.round(ticks * (span / unit) ** TIME_POWER));
  const turn = (disk: Disk, around: number) =>
    pace(yearOf((disk.inner + disk.outer) / 2, around), anchor.year, ANCHOR_YEAR);
  const snug = (star: Body, other: Body) =>
    star.lobe <= SNUG[0]
      ? 0
      : (smooth(SNUG[0], SNUG[1], star.lobe) * radius[star.id]) /
        (lobeOf(star.physics.mass / other.physics.mass) * star.lobe);
  const reach = (id: number): number => {
    const { physics, parent } = bodies[id];
    const sun = parent === null || starborn(physics);
    const drawn = (span: number) =>
      sun
        ? ANCHOR_ORBIT * (span / anchor.orbit) ** ORBIT_POWER
        : MOON_REACH * radius[id] * Math.sqrt(span / seenRadius(physics));
    const rings = sun ? [] : physics.disks.filter((disk) => disk.lasts > 0);
    lanes[id] = rings.map((disk) => ({
      inner: (radius[id] * disk.inner) / seenRadius(physics),
      outer: (radius[id] * disk.outer) / seenRadius(physics),
      year: turn(disk, physics.mass),
    }));
    const own = Math.max(radius[id], ...lanes[id].map((lane) => lane.outer));
    const gap = sun ? PLANET_GAP : MOON_GAP;
    const room = sun ? STAR_ROOM : CLEARANCE;
    let edge = own * room;
    const belts = sun ? physics.disks : physics.disks.filter((disk) => disk.lasts === 0);
    const around = [
      ...bodies
        .filter((child) => child.parent === id && child.shared === null)
        .map((child) => ({ at: child.physics.orbit, child, belt: null })),
      ...belts.map((belt) => ({ at: belt.inner, child: null, belt })),
    ].sort((left, right) => left.at - right.at);
    for (const { child, belt } of around) {
      if (child !== null) {
        const sharers = bodies.filter((other) => other.shared?.with === child.id);
        const span = Math.max(reach(child.id), ...sharers.map((other) => reach(other.id)));
        const wide = Math.max(radius[child.id], ...sharers.map((other) => radius[other.id]));
        const spare = (room - 1) * Math.max(0, wide - own);
        const oval = child.physics.stretch;
        const clear = (edge + span + spare) / (1 - oval);
        const tight = starborn(child.physics)
          ? Math.max(snug(child, bodies[id]), snug(bodies[id], child))
          : 0;
        orbit[child.id] = Math.max(drawn(child.physics.orbit), clear, tight);
        for (const other of sharers) {
          orbit[other.id] = orbit[child.id];
        }
        edge = orbit[child.id] * (1 + oval) + span + gap + spare;
      } else if (belt !== null) {
        const inner = Math.max(drawn(belt.inner), edge);
        const outer = (inner * drawn(belt.outer)) / drawn(belt.inner);
        lanes[id].push({ inner, outer, year: turn(belt, physics.mass) });
        edge = outer + gap;
      }
    }
    return around.length === 0 ? own : edge - gap;
  };
  for (const body of bodies) {
    if (body.parent === null) {
      reach(body.id);
    }
  }
  return bodies.map((body) => {
    const year = body.parent === null ? 0 : pace(body.physics.year, anchor.year, ANCHOR_YEAR);
    const { lock } = body.physics;
    const held = bodies.some(
      (moon) => moon.parent === body.id && moon.physics.year === body.physics.day,
    );
    const { shared } = body;
    const touch =
      shared === null
        ? 0
        : (radius[body.id] + radius[shared.with]) / Math.max(orbit[body.id], 1e-9);
    return {
      ...body,
      shared:
        shared === null
          ? null
          : {
              ...shared,
              sway: trim(
                Math.max(0, Math.min(shared.sway, Math.abs(shared.ahead) - CHASE_CLEAR * touch)),
              ),
              year: pace(shared.chase, anchor.year, ANCHOR_YEAR),
            },
      radius: trim(radius[body.id]),
      orbit: trim(orbit[body.id]),
      shell:
        body.shell === null
          ? null
          : {
              ...body.shell,
              radius: trim(ANCHOR_ORBIT * (body.shell.reach / anchor.orbit) ** ORBIT_POWER),
            },
      year,
      day:
        lock !== undefined
          ? year / lock
          : held
            ? pace(body.physics.day, anchor.year, ANCHOR_YEAR)
            : pace(body.physics.day, anchor.day, ANCHOR_DAY),
      disks: lanes[body.id].map((lane) => ({
        inner: trim(lane.inner),
        outer: trim(lane.outer),
        year: lane.year,
      })),
    };
  });
}

function ranked(given: Body[]): Body[] {
  const bodies = [...given];
  const circling = (id: number) => bodies.filter((body) => body.parent === id);
  const suns = (id: number) => circling(id).filter((body) => starborn(body.physics));
  const shine = (id: number): number =>
    suns(id).reduce((sum, body) => sum + shine(body.id), bodies[id].physics.glow);
  const trade = (head: Body, heir: Body) => {
    const reach = heir.physics.orbit;
    const wide = wideOf(heir.physics);
    const beside = suns(head.id).filter((body) => body.physics.orbit < reach);
    const within = beside.reduce((sum, body) => sum + shine(body.id), head.physics.glow);
    const beyond = Math.max(0, heir.physics.light - lightAt(within, wide));
    const lit = beyond + lightAt(shine(heir.id), wide);
    for (const body of circling(head.id)) {
      if (body.id !== heir.id && body.physics.orbit > reach) {
        bodies[body.id] = { ...body, parent: heir.id };
      }
    }
    bodies[heir.id] = {
      ...heir,
      parent: head.parent,
      phase: head.phase,
      slant: head.slant,
      node: head.node,
      apse: head.apse,
      physics: {
        ...heir.physics,
        orbit: head.physics.orbit,
        stretch: head.physics.stretch,
        year: head.physics.year,
        light: head.physics.light,
        disks: [...heir.physics.disks, ...head.physics.disks.filter((disk) => disk.inner > reach)],
      },
    };
    bodies[head.id] = {
      ...head,
      parent: heir.id,
      phase: heir.phase,
      slant: heir.slant,
      node: heir.node,
      apse: trim((heir.apse + Math.PI) % (2 * Math.PI)),
      physics: {
        ...head.physics,
        orbit: reach,
        stretch: heir.physics.stretch,
        year: heir.physics.year,
        light: trim(lit),
        disks: head.physics.disks.filter((disk) => disk.inner <= reach),
      },
    };
  };
  let traded = false;
  const settle = (id: number): number => {
    let top = id;
    for (;;) {
      for (const body of suns(top)) {
        settle(body.id);
      }
      const head = bodies[top];
      const heir = suns(top)
        .filter((body) => body.physics.mass > head.physics.mass)
        .sort((left, right) => right.physics.mass - left.physics.mass)[0];
      if (heir === undefined) {
        return top;
      }
      trade(head, heir);
      traded = true;
      top = heir.id;
    }
  };
  const first = settle(given.findIndex((body) => body.parent === null));
  if (!traded) {
    return given;
  }
  const order: number[] = [];
  const visit = (id: number) => {
    order.push(id);
    const kids = circling(id).sort(
      (left, right) => left.physics.orbit - right.physics.orbit || left.id - right.id,
    );
    for (const body of kids) {
      visit(body.id);
    }
  };
  visit(first);
  const seats = new Map(order.map((old, seat) => [old, seat]));
  const seated = (old: number) => seats.get(old) ?? 0;
  return order.map((old, id) => {
    const { parent, shared } = bodies[old];
    return {
      ...bodies[old],
      id,
      parent: parent === null ? null : seated(parent),
      shared: shared === null ? null : { ...shared, with: seated(shared.with) },
    };
  });
}

function measured(bodies: Body[], unit: number): Body[] {
  return bodies.map((body) => {
    const { physics, shared } = body;
    return {
      ...body,
      shared: shared === null ? null : { ...shared, year: shared.chase },
      radius: seenRadius(physics) / unit,
      orbit: physics.orbit / unit,
      shell: body.shell === null ? null : { ...body.shell, radius: body.shell.reach / unit },
      year: body.parent === null ? 0 : physics.year,
      day: physics.day,
      disks: physics.disks.map((disk) => ({
        inner: disk.inner / unit,
        outer: disk.outer / unit,
        year: yearOf((disk.inner + disk.outer) / 2, physics.mass),
      })),
    };
  });
}

export function trimmed(physics: Physics): Physics {
  return {
    ...(physics.vent === undefined ? {} : { vent: physics.vent }),
    ...(physics.tide === undefined ? {} : { tide: trim(physics.tide) }),
    ...(physics.laid === undefined ? {} : { laid: trim(physics.laid) }),
    ...(physics.lock === undefined ? {} : { lock: trim(physics.lock) }),
    ...(physics.pulls === undefined ? {} : { pulls: physics.pulls }),
    ...(physics.sulfur === undefined ? {} : { sulfur: trim(physics.sulfur) }),
    ...(physics.bands === undefined ? {} : { bands: trimmedBands(physics.bands) }),
    ...(physics.winter === undefined ? {} : { winter: trimmedWinter(physics.winter) }),
    ...(physics.rain === undefined ? {} : { rain: trimmedRain(physics.rain) }),
    ...(physics.limb === undefined ? {} : { limb: trimmedLimb(physics.limb) }),
    ...(physics.impacts === undefined ? {} : { impacts: trimmedImpacts(physics.impacts) }),
    mass: trim(physics.mass),
    radius: trim(physics.radius),
    lost: trim(physics.lost),
    iron: trim(physics.iron),
    rock: trim(physics.rock),
    ice: trim(physics.ice),
    gas: trim(physics.gas),
    heat: trim(physics.heat),
    coldest: trim(physics.coldest),
    hottest: trim(physics.hottest),
    glow: trim(physics.glow),
    light: trim(physics.light),
    air: trim(physics.air),
    gases: physics.gases.map(trim),
    life: physics.life,
    vigor: trim(physics.vigor),
    age: trim(physics.age),
    orbit: trim(physics.orbit),
    stretch: trim(physics.stretch),
    year: trim(physics.year),
    day: trim(physics.day),
    disks: physics.disks.map((disk) => ({
      inner: trim(disk.inner),
      outer: trim(disk.outer),
      mass: trim(disk.mass),
      depth: trim(disk.depth),
      ice: trim(disk.ice),
      gas: trim(disk.gas),
      grain: trim(disk.grain),
      height: trim(disk.height),
      flare: trim(disk.flare),
      fade: trim(disk.fade),
      since: trim(disk.since),
      lasts: trim(disk.lasts),
      wreck: disk.wreck,
    })),
  };
}

function tabled(table: number[][], mass: number): number[] {
  const place = Math.log10(mass / SUN_MASS);
  const above = table.findIndex(([suns]) => Math.log10(suns) >= place);
  if (above <= 0) {
    return table.at(above)?.slice(1) ?? [];
  }
  const [low, high] = [table[above - 1], table[above]];
  const share = (place - Math.log10(low[0])) / (Math.log10(high[0]) - Math.log10(low[0]));
  return low.slice(1).map((value, column) => value + (high[column + 1] - value) * share);
}

function likely(mass: number): number {
  const [share] = tabled(KIN_SHARE, mass);
  const [rise, most] = KIN_RISE;
  return Math.min(most, share + rise * Math.max(0, Math.log10(mass / SUN_MASS)));
}

function spacing(mass: number): { peak: number; spread: number } {
  const logs = KIN_WIDE.map(([suns, orbit, spread]) => [suns, Math.log10(orbit), spread]);
  const [peak, spread] = tabled(logs, mass);
  const above = KIN_POWER * Math.max(0, Math.log10(mass / SUN_MASS));
  return { peak: Math.log10(ASTRONOMICAL_UNIT) + peak + above, spread: (2 / 3) * spread };
}

function leaning(orbit: number, draw: number, triple: boolean): number {
  const [near, open] = KIN_LOOSE.map(Math.log10);
  const loose = smooth(near, open, Math.log10(orbit));
  if (triple) {
    return KIN_TRIPLE * draw * loose;
  }
  const [from, to] = KIN_RANDOM.map(Math.log10);
  const random = smooth(from, to, Math.log10(orbit));
  if (random === 0) {
    return KIN_SLANT * draw * loose;
  }
  const most = KIN_SLANT + (Math.PI - KIN_SLANT) * random;
  return Math.acos(1 - (1 - Math.cos(most)) * draw);
}

function wideOf(physics: Pick<Physics, "orbit" | "stretch">): number {
  return physics.orbit * (1 - physics.stretch ** 2) ** 0.25;
}

function accompany(
  star: Star,
  most: number,
  odds: number,
  dice: Random,
  kin: Random,
  nested: boolean,
): void {
  let chance = odds;
  let within = 0;
  let cast = dice;
  for (;;) {
    const paired = cast.next() < chance;
    const bell = cast.next();
    const ratio = KIN_RATIO + (1 - KIN_RATIO) * cast.next();
    const drawnOut = cast.next();
    const spread = cast.next();
    const leaned = cast.next();
    cast = kin;
    const mass = ratio * star.physics.mass;
    if (!paired || mass < 1.05 * BROWN_LEAST) {
      return;
    }
    const companion = starOf(mass, star.physics.age, kin);
    const other = companion.physics;
    const touching = KIN_NEAR * (star.physics.radius + other.radius);
    const { peak, spread: width } = spacing(star.physics.mass);
    const stretched = (orbit: number) => {
      const turn = yearOf(orbit, star.weight + mass);
      const round = smooth(Math.log10(KIN_ROUND[0]), Math.log10(KIN_ROUND[1]), Math.log10(turn));
      return KIN_STRETCH * drawnOut * round;
    };
    const least = (stretch: number) =>
      Math.max(
        touching,
        (NEST_ROOM * nestOf(mass / star.weight, stretch) * within) / (1 - stretch),
      );
    const floor = Math.log10(least(0));
    const ceiling = Math.log10(most);
    if (floor + KIN_SLACK > ceiling) {
      return;
    }
    const gauss = Math.sqrt(-2 * Math.log(Math.max(bell, 1e-12))) * Math.cos(2 * Math.PI * spread);
    const aimed = peak + width * gauss;
    const drawn =
      10 ** (aimed < floor || aimed > ceiling ? floor + (ceiling - floor) * spread : aimed);
    const orbit = Math.max(drawn, least(stretched(drawn)));
    if (orbit > most) {
      return;
    }
    const stretch = stretched(orbit);
    companion.tilt = orbit > KIN_LOOSE[0] ? leaning(orbit, kin.next(), false) : null;
    const room = (orbit * (1 - stretch)) / (NEST_ROOM * nestOf(star.weight / mass, stretch));
    companion.physics = { ...other, orbit, stretch };
    const lesser = (KIN_NEXT * likely(mass) * odds) / likely(star.physics.mass);
    accompany(companion, room, lesser, kin, kin, true);
    const near = orbit * (1 - stretch);
    while (
      companion.kin.length > 0 &&
      near < NEST_ROOM * nestOf(companion.weight / star.weight, stretch) * within
    ) {
      const gone = companion.kin.pop();
      companion.weight -= gone?.weight ?? 0;
      companion.glow -= gone?.glow ?? 0;
    }
    companion.slant = leaning(orbit, leaned, within > 0 || nested);
    const year = yearOf(orbit, star.weight + companion.weight);
    const spin = year <= KIN_TIED ? { day: year, lock: 1 } : { day: other.day };
    companion.physics = { ...other, orbit, stretch, year, ...spin };
    star.kin.push(companion);
    star.weight += companion.weight;
    star.glow += companion.glow;
    within = orbit * (1 + stretch);
    chance *= KIN_NEXT;
  }
}

function paced(drafts: Draft[]): void {
  const kids: number[][] = drafts.map(() => []);
  for (const [id, draft] of drafts.entries()) {
    if (draft.parent !== null) {
      kids[draft.parent].push(id);
    }
  }
  const weights = drafts.map(() => 0);
  const weigh = (id: number): number => {
    weights[id] = kids[id].reduce((sum, kid) => sum + weigh(kid), drafts[id].physics.mass);
    return weights[id];
  };
  for (const [id, draft] of drafts.entries()) {
    if (draft.parent === null) {
      weigh(id);
    }
  }
  const turn = (id: number, year: number) => {
    const draft = drafts[id];
    const { physics, shared } = draft;
    const rate = year / physics.year;
    const { lock } = physics;
    draft.physics = { ...physics, year, day: lock === undefined ? physics.day : year / lock };
    draft.shared = shared === null ? null : { ...shared, chase: shared.chase * rate };
  };
  for (const [id, draft] of drafts.entries()) {
    let within = draft.physics.mass;
    const leads = kids[id]
      .filter((kid) => drafts[kid].shared === null)
      .sort((left, right) => drafts[left].physics.orbit - drafts[right].physics.orbit);
    for (const lead of leads) {
      const group = [lead, ...kids[id].filter((kid) => drafts[kid].shared?.with === lead)];
      within += group.reduce((sum, member) => sum + weights[member], 0);
      const year = yearOf(drafts[lead].physics.orbit, within);
      for (const member of group) {
        turn(member, year);
      }
    }
  }
  for (const draft of drafts) {
    if (draft.held !== null) {
      draft.physics = { ...draft.physics, day: drafts[draft.held].physics.year };
    }
  }
  const seasons = new Set<Beat>();
  for (const { beat, physics } of drafts) {
    if (beat !== null && !seasons.has(beat)) {
      seasons.add(beat);
      beat.season = physics.year;
    }
  }
}

function recalled<T>(make: (age: number) => T, size: () => number): (age: number) => T {
  let last: { age: number; size: number; made: T } | null = null;
  return (age) => {
    if (last?.age !== age || last.size !== size()) {
      last = { age, size: size(), made: make(age) };
    }
    return last.made;
  };
}

function glimmering(
  host: Physics,
  done: number,
  laid: Chronicle,
): (hosting: Chronicle) => (time: number) => number {
  const known = new WeakMap<Chronicle, (time: number) => number>();
  return (hosting) => {
    const glow = known.get(hosting) ?? glowingOf(host, done, hosting, laid);
    known.set(hosting, glow);
    return glow;
  };
}

interface Ride {
  month: (time: number) => number;
  flat: (time: number) => boolean;
  beacon: Beacon;
}

function ridden(host: Chronicle, { month, flat, beacon }: Ride): Chronicle {
  return {
    ...host,
    legs: host.legs.map((leg) => ({
      ...leg,
      month,
      spin: null,
      lean: (time) => (leg.lock !== null || flat(time) ? 0 : leg.lean(time)),
      lock: null,
      kept: false,
      beacons: [...leg.beacons, beacon],
    })),
  };
}

function facingOf(record: Chronicle): Chronicle {
  const faced = (leg: Leg): Leg => (leg.lock === null ? leg : { ...leg, lock: () => 1 });
  return { ...record, legs: record.legs.map(faced) };
}

function groundOf(record: Chronicle): (time: number) => number {
  return (time) => frozenHeat(starlightAt(record, time));
}

function rounded(
  bodies: Body[],
  pulling: (Pull[] | undefined)[],
  rounding: (number | null)[],
): Body[] {
  const own = heldOf(bodies, pulling, rounding);
  return own.map((body) => {
    const lead = body.shared === null ? null : own[body.shared.with];
    return lead === null || lead === undefined || body.physics.lock === undefined
      ? body
      : { ...body, physics: { ...body.physics, stretch: lead.physics.stretch } };
  });
}

function heldAs(
  physics: Physics,
  host: Physics | null,
  fresh: Pull[] | undefined,
  shares: boolean,
  roundedTo: (tidal: Physics, host: Physics) => number,
): Physics {
  if (host === null || starborn(host) || starborn(physics) || physics.lock === undefined) {
    return physics;
  }
  const pulls =
    fresh !== undefined &&
    physics.pulls?.length === fresh.length &&
    physics.pulls.every(
      (pull, at) =>
        pull.since === fresh[at].since &&
        pull.most === fresh[at].most &&
        pull.heat === fresh[at].heat,
    )
      ? physics.pulls
      : fresh;
  const laid = physics.laid ?? physics.stretch;
  if (pulls !== undefined && !wrapped(physics)) {
    const tidal = { ...physics, laid: trim(laid), pulls };
    const forced = pulls.some(({ heat }) => heat > 0);
    const loss = yieldOf({ ...physics, tide: physics.tide ?? null });
    const coldly = laid * Math.exp(-physics.age / roundingOf(physics, host.mass, loss));
    const pulled = forced || coldly > ROUNDED_LEAST;
    return { ...tidal, stretch: trim(pulled ? roundedTo(tidal, host) : 0) };
  }
  if (!(physics.stretch > 0) || shares) {
    return physics;
  }
  const loss = yieldOf({ ...physics, tide: physics.tide ?? null });
  const left = physics.stretch * Math.exp(-physics.age / roundingOf(physics, host.mass, loss));
  return { ...physics, stretch: trim(left), laid: physics.stretch };
}

function heldOf(
  bodies: Body[],
  pulling: (Pull[] | undefined)[],
  rounding: (number | null)[],
): Body[] {
  return bodies.map((body, at) => {
    const host = body.parent === null ? null : bodies[body.parent].physics;
    const physics = heldAs(
      body.physics,
      host,
      pulling[at],
      body.shared !== null,
      (tidal, host) => rounding[at] ?? warmthOf(tidal, host)?.stretch ?? 0,
    );
    return physics === body.physics ? body : { ...body, physics };
  });
}

function warmedOf(
  physics: Physics,
  host: Physics,
  pulls: Pull[] | undefined,
  shares: boolean,
): {
  physics: Physics;
  dark: number | undefined;
  ease: number | undefined;
  stretch: number | null;
} {
  const warmingOf = ({ bands }: Physics) => (bands === undefined ? undefined : warmings.get(bands));
  let now = physics;
  let stretch: number | null = null;
  for (let round = 0; round < WARM_ROUNDS; round++) {
    const again = warmingOf(now)?.again;
    if (again == null) {
      break;
    }
    const found: (Warmth | null)[] = [];
    const held = heldAs(now, host, pulls, shares, (tidal) => {
      found.push(warmthOf(trimmed(tidal), host));
      return found[0]?.stretch ?? 0;
    });
    stretch = found.length > 0 ? held.stretch : stretch;
    const warmth = found.length > 0 ? found[0] : warmthOf(held, host);
    const next = again(warmth?.flow ?? 0, warmth?.beneath ?? null);
    const { winter: _, rain: __, limb: ___, ...rest } = now;
    const { radius, heat, air, gases, bands, winter, rain, limb } = next;
    const moved = (heat - now.heat) / (found.length > 0 ? now.heat : LYING_HEAT);
    now = {
      ...rest,
      ...(bands === undefined ? {} : { bands }),
      ...(winter === undefined ? {} : { winter }),
      ...(rain === undefined ? {} : { rain }),
      ...(limb === undefined ? {} : { limb }),
      radius,
      heat,
      air,
      gases,
    };
    if (Math.abs(moved) <= WARM_CLOSE) {
      break;
    }
  }
  const warming = warmingOf(now);
  return { physics: now, dark: warming?.dark, ease: warming?.ease, stretch };
}

function fed(bodies: Body[]): Body[] {
  return bodies.map((body) => {
    const { physics } = body;
    if (!starborn(physics) || physics.lock !== undefined) {
      return body;
    }
    let day = physics.day;
    for (let round = 0; round < FED_ROUNDS; round++) {
      const fall = fallOf({ ...body, physics: { ...physics, day } }, bodies);
      if (fall === null || fall.edge <= physics.radius) {
        return body;
      }
      day = yearOf(fall.edge, physics.mass);
    }
    return { ...body, physics: { ...physics, day: trim(day) } };
  });
}

interface Laid {
  bodies: Body[];
  anchor: Anchor;
  traces: Map<string, (time: number) => number | null>;
  records: Map<string, Chronicle>;
  steps: Stepped[];
}

export interface Stepped {
  inner: string;
  outer: string;
  fast: number;
  slow: number;
  slant: boolean;
  heat: number;
  forced: number;
}

const traced = new WeakMap<Body[], Map<string, (time: number) => number | null>>();
const recorded = new WeakMap<Body[], Map<string, Chronicle>>();
const locked = new WeakMap<Body[], Stepped[]>();

function laid(world: number, plan: Plan): Laid {
  widths.clear();
  const random = createRandom(world ^ SYSTEM_SALT);
  const taken = new Set<string>();
  const marks = createRandom(world ^ MARK_SALT);
  const turns = createRandom(world ^ TURN_SALT);
  const kin = createRandom(world ^ KIN_SALT);
  const rare = createRandom(world ^ SHARE_SALT);
  const sprout = createRandom(world ^ SPROUT_SALT);
  const name = (dice: Random): string => {
    const pick = (list: string[]) => list[Math.floor(dice.next() * list.length)];
    const made = pick(OPENINGS) + pick(MIDDLES) + pick(ENDINGS);
    if (taken.has(made)) {
      return name(dice);
    }
    taken.add(made);
    return made;
  };
  random.next();

  const dim = random.next() < BROWN_SHARE;
  const [least, most] = dim ? BROWN_STARS : STARS;
  const drawn = SUN_MASS * decades(random, Math.log10(least), Math.log10(most));
  const [young, old] = AGES;
  const fate = createRandom(world ^ FATE_SALT);
  const lot = plan.star !== null || dim ? 1 : fate.next();
  const heavy = lot < HEAVY_SHARE;
  const swollen = !heavy && lot < HEAVY_SHARE + SWOLLEN_SHARE;
  const late = HEAVY_SHARE + SWOLLEN_SHARE + SPENT_SHARE;
  const spent = !heavy && !swollen && lot < late;
  const fresh = lot >= late && lot < late + YOUNG_SHARE;
  const [slight, middling, weighty] = LATE_STARS;
  const chosen = fate.next();
  const picked = heavy
    ? HEAVY_STARS[0] * (HEAVY_STARS[1] / HEAVY_STARS[0]) ** (chosen ** 2)
    : swollen
      ? slight * (middling / slight) ** chosen
      : slight * (weighty / slight) ** (chosen ** 1.5);
  const mass = plan.star ?? (heavy || swollen || spent ? SUN_MASS * picked : drawn);
  const oldest = Math.min(old * GIGAYEAR, 0.8 * starSpan(mass));
  const prime = between(random, Math.min(young * GIGAYEAR, 0.5 * oldest), oldest);
  const lived = fate.next();
  const whole = starLife(mass);
  const age =
    plan.age !== undefined && plan.age !== null
      ? plan.age
      : heavy
        ? whole * (HEAVY_AGES[0] + (HEAVY_AGES[1] - HEAVY_AGES[0]) * lived)
        : swollen
          ? starSpan(mass) + (whole - starSpan(mass)) * lived
          : spent
            ? whole + Math.max(0, LATE_AGE * GIGAYEAR - whole) * lived
            : fresh
              ? YEAR * YOUNG_AGES[0] * (YOUNG_AGES[1] / YOUNG_AGES[0]) ** lived
              : prime;
  const root: Star = { ...starOf(mass, prime, random), tilt: 0 };
  const first = root.physics;
  const reachOf = (glow: number) => Math.max(Math.sqrt(glow / SUN_GLOW), DIM_REACH);
  const spans = (star: Star, hold: number): Span[] => {
    const within = { mass: star.physics.mass, glow: star.physics.glow };
    return Array.from({ length: star.kin.length + 1 }, (_, level) => {
      const before = star.kin[level - 1] ?? null;
      const next = star.kin[level] ?? null;
      within.mass += before?.weight ?? 0;
      within.glow += before?.glow ?? 0;
      const centre: Physics =
        before === null ? star.physics : { ...star.physics, mass: within.mass, glow: within.glow };
      const bare = Math.max(
        INNER_EDGE * reachOf(centre.glow),
        STAR_CLEARANCE * star.physics.radius,
      );
      const cleared =
        before === null
          ? 0
          : CLEAR_ROOM *
            clearOf(before.weight / within.mass, before.physics.stretch) *
            before.physics.orbit;
      const outer =
        next === null
          ? hold
          : HOLD_ROOM *
            holdOf(next.weight / (within.mass + next.weight), next.physics.stretch) *
            next.physics.orbit;
      return { centre, inner: Math.max(bare, cleared), outer, before, next };
    });
  };
  const anchors = (span: Span) => {
    const here = ASTRONOMICAL_UNIT * reachOf(span.centre.glow);
    return span.inner * ANCHOR_IN <= here && here * ANCHOR_OUT <= span.outer;
  };
  const open = Number.POSITIVE_INFINITY;
  const edge = KIN_EDGE * Math.sqrt(first.mass / SUN_MASS);
  accompany(root, edge, likely(first.mass), turns, kin, false);
  const anchorLevel = Math.max(0, spans(root, open).findIndex(anchors));

  const drafts: Draft[] = [];
  const youth = createRandom(world ^ YOUTH_SALT);
  const dwarfs = createRandom(world ^ DWARF_SALT);
  const belted = new Set<Draft>();
  const airy = YEAR * amid(GAS_YEARS[0], GAS_YEARS[1], youth.next());
  const gasFor = (mass: number) => airy * (mass / SUN_MASS) ** -GAS_YEARS[2];
  const pairing = createRandom(world ^ PAIR_SALT);
  const quick = new Map<Star, number>();
  const quickOf = (mate: Star | null): number => {
    if (mate === null) {
      return Number.POSITIVE_INFINITY;
    }
    const known = quick.get(mate);
    if (known !== undefined) {
      return known;
    }
    const [draw, span] = [pairing.next(), pairing.next()];
    const [least, most] = PAIR_QUICK_YEARS.map(Math.log10);
    const found =
      mate.physics.orbit < PAIR_CLOSE && draw < PAIR_QUICK
        ? YEAR * 10 ** (least + (most - least) * span)
        : Number.POSITIVE_INFINITY;
    quick.set(mate, found);
    return found;
  };
  const posts = new Map<Star, Post>();
  const grounds = new Map<Zone, Ground>();
  const careers = new Map<Star, Career>();
  const pairings = new Map<Star, Pairing>();
  const tightest = (...rooms: (number | null)[]) =>
    rooms.reduce<number | null>(
      (room, each) => (each === null ? room : room === null ? each : Math.min(room, each)),
      null,
    );
  const engage = (star: Star, rim: number | null): void => {
    const born = star.physics.mass;
    const nearOf = (far: Star) => far.physics.orbit * (1 - far.physics.stretch);
    const [near, next] = star.kin;
    const paired = born >= STAR_LEAST && near !== undefined && near.kin.length === 0;
    let within = born;
    for (const [level, far] of star.kin.entries()) {
      if (!paired || level > 0) {
        engage(far, nearOf(far) * lobeOf(far.weight / within));
      }
      within += far.weight;
    }
    if (born < STAR_LEAST) {
      return;
    }
    if (!paired) {
      const inner = near === undefined ? null : nearOf(near) * lobeOf(born / near.weight);
      const { at, turns, marks, edges } = loneOf(born, tightest(rim, inner));
      const plain = turns.length === 0;
      careers.set(star, { mate: null, phase: at, turns, marks, edges, seat: 0, plain });
      return;
    }
    const other = near.physics;
    const beyond =
      next === undefined ? null : nearOf(next) * lobeOf((born + other.mass) / next.weight);
    const dim = other.mass < STAR_LEAST ? { radius: other.radius, glow: other.glow } : null;
    const room = tightest(rim, beyond);
    const pairing = pairOf(
      { born, dim: null },
      { born: other.mass, dim },
      other.orbit,
      other.stretch,
      room,
      createRandom(Math.floor(kin.next() * 0x7fffffff)),
    );
    const { turns, marks, edges } = pairing;
    const told = { turns, marks, edges, plain: turns.length === 0 };
    pairings.set(star, pairing);
    careers.set(star, { mate: near, phase: (age) => pairing.at(age).stars[0], ...told, seat: 0 });
    if (dim === null) {
      const spare = loneOf(other.mass, null);
      const phase = (age: number) => pairing.at(age).stars[1] ?? spare.at(age);
      careers.set(near, { mate: star, phase, ...told, seat: 1 });
    }
  };
  engage(root, null);
  const litOf = (star: Star, time: number): Lit | null => {
    const career = careers.get(star);
    if (career === undefined) {
      return null;
    }
    const mate = career.seat === 1 ? career.mate : null;
    const bond = mate === null ? null : (pairings.get(mate)?.at(time) ?? null);
    return bond !== null && (bond.stars[1] === null || bond.apart)
      ? { glow: 0, mass: 0, radius: star.physics.radius }
      : career.phase(time);
  };
  const spunBy = (star: Star, phase: Phase, age: number, more: Gain[]): number => {
    const career = careers.get(star);
    const own = (career?.turns ?? []).flatMap((turn): Gain[] => {
      const mine = turn.kind === "merge" ? career?.seat === 0 : turn.seat !== career?.seat;
      return turn.until > age || turn.spin <= 0 || turn.kind === "shed" || !mine
        ? []
        : [{ at: turn.until, spin: turn.spin }];
    });
    const shift = age - phase.clock;
    const gains = [...own, ...more].map(({ at, spin }) => ({ at: at - shift, spin }));
    return starTurn(phase.seed, phase.clock, phase, star.luck, gains, phase.ending ?? undefined);
  };
  const nowOf = (
    star: Star,
    age: number,
    lost: Set<Star>,
    bound: Map<Star, Star> = new Map(),
  ): Now => {
    const born = star.physics.mass;
    const phase = careers.get(star)?.phase(age) ?? null;
    const shone =
      phase === null
        ? starAt(born, age, star.vigor, star.luck)
        : shining(phase, age, star.vigor, spunBy(star, phase, age, []));
    const { orbit, stretch, year } = star.physics;
    const now: Now = {
      physics: { ...shone, orbit, stretch, year },
      phase,
      young: born >= STAR_LEAST && age < starDawn(born),
      weight: shone.mass,
      glow: shone.glow,
      swell: phase?.swell ?? shone.radius,
      peak: phase?.peak ?? shone.glow,
      alone: phase?.burst ?? false,
      gone: false,
      fell: null,
      kin: [],
    };
    let heft = born;
    let once = 0;
    let within = 0;
    for (const [level, companion] of star.kin.entries()) {
      const other = nowOf(companion, age, lost, bound);
      now.kin.push(other);
      const pairing = level === 0 ? pairings.get(star) : undefined;
      const bond = pairing?.at(age) ?? null;
      const first = companion.physics.orbit;
      const oval = companion.physics.stretch;
      const round = bond?.stretch ?? oval;
      const own = other.physics.mass;
      const placed = () =>
        bond?.orbit ?? first * ((heft + companion.weight) / (now.weight + other.weight));
      let reach = placed();
      for (let last = other.kin.length - 1; last >= 0; last--) {
        const far = other.kin[last];
        const room = (reach * (1 - round)) / (NEST_ROOM * nestOf(now.weight / own, round));
        if (far.gone) {
          continue;
        }
        if (far.physics.orbit <= room) {
          break;
        }
        far.gone = true;
        lost.add(companion.kin[last]);
        other.weight -= far.weight;
        other.glow -= far.glow;
        reach = placed();
      }
      const nested = (near: number, share: number, inside: number, bend: number) =>
        inside > 0 ? near / (nestOf(share, bend) * inside) : Number.POSITIVE_INFINITY;
      const before = nested(first * (1 - oval), companion.physics.mass / heft, once, oval);
      const after = nested(reach * (1 - round), own / now.weight, within, round);
      const near = first * (1 - oval);
      heft += companion.weight;
      once = first * (1 + oval);
      const merged = bond !== null && bond.stars[1] === null;
      const taken =
        lost.has(companion) ||
        (bond === null ? now.alone || other.alone : bond.apart) ||
        merged ||
        after < Math.min(NEST_ROOM, before);
      const fresh = now.young || other.young;
      const apart = near >= SWALLOWED * (now.physics.radius + other.physics.radius);
      other.gone = taken || (fresh && !apart);
      if (merged) {
        const turn = pairing?.turns.findLast((each) => each.kind === "merge" && each.from <= age);
        other.fell = turn === undefined ? null : { at: turn.from, mass: turn.mass };
      }
      if (taken) {
        lost.add(companion);
      }
      if (other.gone) {
        continue;
      }
      const turn = yearOf(reach, now.weight + other.weight);
      const close = reach * (1 - round);
      const tied = (each: Now) =>
        each.phase === null
          ? turn <= KIN_TIED
          : each.phase.ending === null &&
            (turn <= KIN_TIED || close <= KIN_HELD * each.physics.radius);
      const spin = tied(other) ? { day: turn, lock: 1 } : { day: other.physics.day };
      other.physics = { ...other.physics, orbit: reach, stretch: round, year: turn, ...spin };
      if (within === 0 && now.phase !== null && tied(now)) {
        bound.set(star, companion);
      }
      now.weight += other.weight;
      now.glow += other.glow;
      within = reach * (1 + round);
    }
    return now;
  };
  const ends = [
    ...new Set(
      starsOf(root).flatMap((star) => careers.get(star)?.marks ?? [starLife(star.physics.mass)]),
    ),
  ]
    .map((end) => SHED_AFTER * end)
    .sort((left, right) => left - right);
  const losses = new Map<Star, number>();
  const missing = new Set<Star>();
  let counted = 0;
  const lostBy = (star: Star, time: number): boolean => {
    while (counted < ends.length && ends[counted] <= time) {
      const end = ends[counted];
      nowOf(root, end, missing);
      for (const gone of [...missing].flatMap(starsOf)) {
        losses.set(gone, losses.get(gone) ?? end);
      }
      counted += 1;
    }
    return (losses.get(star) ?? Number.POSITIVE_INFINITY) <= time;
  };
  const litBy = (star: Star, time: number): Lit | null =>
    lostBy(star, time) ? { glow: 0, mass: 0, radius: star.physics.radius } : litOf(star, time);
  const apartOf = (
    host: Star,
    level: number,
    inner: (time: number) => Shine,
    outer: (time: number) => Shine,
  ): ((time: number) => number) => {
    const wide = wideOf(host.kin[level].physics);
    const pairing = level === 0 ? pairings.get(host) : undefined;
    const held = inner(0).mass + outer(0).mass;
    const kept = new Map<number, number>();
    return (time) => {
      const known = kept.get(time);
      if (known !== undefined) {
        return known;
      }
      const bond = pairing?.at(time);
      const reach =
        bond === undefined ? (wide * held) / (inner(time).mass + outer(time).mass) : wideOf(bond);
      kept.set(time, reach);
      return reach;
    };
  };
  const jumpsOf = (stars: Star[]): number[] => [
    ...new Set(
      stars.flatMap((star) => {
        const career = careers.get(star);
        return career === undefined || career.plain ? [] : career.marks;
      }),
    ),
  ];
  const lateMarks = (within: Star[]): number[] =>
    marksOf(
      starsOf(root).filter((star) => !within.includes(star)),
      1,
    );
  const tracks = new Map<Star, Track>();
  const trackFor = (sun: Star): Track => {
    const known = tracks.get(sun);
    if (known !== undefined) {
      return known;
    }
    const career = careers.get(sun);
    const course =
      career === undefined || career.plain ? null : { life: career.phase, edges: career.edges };
    const made = trackOf(sun.physics.mass, course);
    tracks.set(sun, made);
    return made;
  };
  const beatOf = (planet: Physics, sun: Physics, distance: number): Beat => ({
    sun: lightAt(sun.glow, distance),
    heat: sun.heat,
    sweep: planet.stretch,
    season: planet.year,
  });
  const adopted = new Map<Kin, number>();
  const trains: Train[] = [];
  const captured = new Set<Draft>();
  const swayed = (
    bearer: Bearer,
    moons: Kin[],
    turning: boolean,
    lying: boolean,
    since: number,
    born: number,
    alone: Spin | null = null,
  ): Sway => {
    const riders = moons
      .filter((moon) => moon.shared === null && !moon.apart)
      .sort((left, right) => left.physics.orbit - right.physics.orbit);
    const lead = turning
      ? riders.reduce<Kin | null>(
          (most, moon) =>
            moon.tip === null && (most === null || moon.physics.mass > most.physics.mass)
              ? moon
              : most,
          null,
        )
      : null;
    const natal = bearer.bulge?.((2 * Math.PI) / bearer.day, bearer.stages[0]) ?? 0;
    const seats = riders.map((moon): Rider => {
      const { mass, radius, orbit, stretch } = moon.physics;
      return {
        mass,
        orbit,
        born,
        stretch,
        grain: densityOf(mass, radius),
        far:
          lying && orbit < moon.level(natal)
            ? STEEP_BAND[0] * moon.level(natal)
            : Number.POSITIVE_INFINITY,
        led: moon === lead,
        seed: Math.floor(moon.lot.vigor * 0x7fffffff),
        regular: moon.tip === null,
        damping: dampingOf(moon.physics, groundOf(moon.site.record)),
      };
    });
    const train = trainOf(bearer, seats, [], alone ?? undefined);
    trains.push(train);
    const { paths, spin } = train;
    const ways = new Map(riders.map((moon, at) => [moon, paths[at]]));
    const bodies = new Map<Kin, Stage[]>();
    const bodyThen = (moon: Kin, time: number) => {
      const stages = bodies.get(moon) ?? stagesOf(moon.physics, born, prime, true);
      bodies.set(moon, stages);
      return stages[stageAt({ stages }, time)].mass;
    };
    const orbitThen = (moon: Kin, time: number) => {
      const path = ways.get(moon.shared?.lead ?? moon);
      return path === undefined
        ? moon.site.orbit
        : driftedTo(moon.site.orbit, fateOf(bearer, path, time));
    };
    let last: { age: number; fates: Map<Kin, Fate> } | null = null;
    return {
      lead,
      since,
      born,
      bearer,
      riders,
      paths,
      spin,
      bulge: (time) => bulgeAt(bearer, spin, time),
      crowd: [...paths],
      locks: train.locks,
      seats: new Map(riders.map((moon, at) => [moon, seats[at]])),
      freed(moon) {
        const path = ways.get(moon);
        return path?.ending === "freed" ? path.end : null;
      },
      torn(age) {
        const fates = this.at(age);
        return riders.flatMap((moon) => {
          const fate = fates.get(moon);
          if (fate === undefined || !fate.fell) {
            return [];
          }
          const { radius } = bearer.stages[stageAt(bearer, fate.fall)];
          return fate.orbit > PLUNGE * radius * (1 + DRIFT_LEAST)
            ? [{ at: fate.fall, mass: moon.physics.mass, wreck: "tide" as const }]
            : [];
        });
      },
      at(age) {
        if (last?.age !== age) {
          const fates = riders.map((moon, at): [Kin, Fate] => [
            moon,
            fateOf(bearer, paths[at], age),
          ]);
          last = { age, fates: new Map(fates) };
        }
        return last.fates;
      },
      orbit: orbitThen,
      month(moon, time) {
        const { mass } = bearer.stages[stageAt(bearer, time)];
        const grown = grownShare(moon.site.course ?? WHOLE, time);
        const own = bodyThen(moon.shared?.lead ?? moon, time);
        return yearOf(orbitThen(moon, time), mass * grown + own);
      },
    };
  };
  const plunging =
    (born: number, body: Physics, far: (time: number) => number, widest: number) =>
    (mark: Mark, star: () => Sun): boolean => {
      const { mass, radius } = star();
      const near = ((mark.orbit * born) / mass) * (1 - mark.stretch);
      const torn = tornAt(radius, densityOf(mass, radius), densityOf(body.mass, body.radius));
      if (near - widest > torn) {
        return false;
      }
      const reach = far(mark.time);
      return reach > 0 && near - reach <= torn;
    };
  const adopt = (
    moon: Kin,
    parent: number,
    sway: Sway,
    glowing: (hosting: Chronicle) => (time: number) => number,
    hosting: Chronicle,
    replaced = false,
  ) => {
    const own = drafts.length;
    const { apart, lot, site } = moon;
    const lead = moon.shared === null ? undefined : adopted.get(moon.shared.lead);
    const levelAt = (time: number) => moon.level(sway.bulge(time));
    const lieAt = (orbit: number, time: number) =>
      orbit > levelAt(time)
        ? { slant: null, plane: parent, lean: gentle(moon.tip ?? 0) }
        : { slant: moon.tip, plane: null, lean: null };
    const around = drafts[parent].physics;
    const course = (age: number) => sway.at(age).get(moon.shared?.lead ?? moon);
    const settledAt = (fate: Fate | undefined) => driftedTo(site.orbit, fate);
    const left = (fate: Fate | undefined) => fate !== undefined && (fate.fell || fate.lost);
    const way = sway.paths[sway.riders.indexOf(moon.shared?.lead ?? moon)];
    const leader = moon.shared === null ? undefined : sway.seats.get(moon.shared.lead);
    const stirred = sway.locks.reduce(
      (first, lock) =>
        lock.inner === leader || lock.outer === leader ? Math.min(first, lock.stirs) : first,
      Number.POSITIVE_INFINITY,
    );
    const pullAt = (time: number) => {
      const fate = way === undefined ? undefined : fateOf(sway.bearer, way, time);
      if (replaced || left(fate)) {
        return null;
      }
      const { mass } = sway.bearer.stages[stageAt(sway.bearer, time)];
      const own = moon.shared === null ? way : undefined;
      return {
        orbit: settledAt(fate),
        around: mass,
        heat: own?.heat(time) ?? 0,
        rest: own?.rest(time) ?? 0,
        ...(way === undefined ? {} : { most: spaceOf(sway.bearer, way, sway.crowd, time) }),
      };
    };
    const marks = [
      ...sway.bearer.stages.map(({ from }) => from),
      ...sway.locks.flatMap(({ from, to }) => [from, to]),
      ...(way === undefined ? [] : [way.end]),
    ];
    const held = lot.free === null || moon.locking <= age;
    const pullsAt = held
      ? recalled(
          (age: number) =>
            pullsOf(Math.max(way?.rider.born ?? sway.born, moon.locking), age, marks, pullAt, trim),
          () => sway.crowd.length,
        )
      : undefined;
    const first = course(prime);
    const stood = settledAt(first);
    const glow = glowOf(around.radius, around.heat);
    const born = glowOf(site.around.radius, site.around.heat);
    const orbitThen = (time: number) => sway.orbit(moon, time);
    const told = (host: Chronicle) => {
      const ride = ridden(host, {
        month: (time) => sway.month(moon, time),
        flat: (time) => orbitThen(time) > levelAt(time),
        beacon: { glow: glowing(host), far: orbitThen, slant: null },
      });
      return lot.free === null
        ? ride
        : changedAt(spunAs(ride, turningAs(lot.free)), moon.locking, "kept", { kept: true });
    };
    const record = told(hosting);
    const distance = drafts[parent].setting?.distance ?? site.distance;
    const moved: Posted = {
      ...site,
      distance,
      orbit: stood,
      record,
      lent: site.lent - lightAt(born, site.orbit) + lightAt(glow, stood),
      pulls: pullsAt?.(prime),
    };
    const beside = lead === undefined ? null : drafts[lead].physics.year;
    const pulling =
      moved.pulls !== undefined &&
      (site.stretch > 0 || moved.pulls.some(({ heat }) => heat > 0)) &&
      (moon.physics.vent?.past.length ?? 0) > 0;
    const kept =
      moved.pulls === undefined
        ? moon.physics
        : { ...moon.physics, pulls: moved.pulls, laid: site.stretch };
    const still = left(first) || (stood === site.orbit && !pulling);
    const fresh = worn(still ? kept : shaped(lot, moved), lot, 1, prime, []);
    const physics = beside === null ? fresh : { ...fresh, year: beside, day: beside, lock: 1 };
    const chasing = moon.shared === null ? moon.apart : moon.shared.lead.apart;
    const sprung = chasing ? sway.since : 0;
    const shaken = (orbit: number, host: Physics, sun: number) =>
      moon.shared !== null &&
      !chasing &&
      orbit * (1 + site.stretch) >
        SHARE_REST * hillOf(host.orbit * (1 - host.stretch), host.mass, sun);
    const sharedNow = (): Draft["shared"] => {
      if (moon.shared === null || lead === undefined) {
        return null;
      }
      const { lead: laid, ahead, sway, lane, chase } = moon.shared;
      const { mass, year } = drafts[lead].physics;
      const part = mass / laid.physics.mass / (drafts[parent].physics.mass / site.around.mass);
      const paced = year / laid.physics.year / Math.sqrt(part);
      return { ahead, sway, lane: lane * Math.sqrt(part), chase: chase * paced, with: lead };
    };
    adopted.set(moon, own);
    const draft: Draft = {
      physics,
      tide: tideFor(physics),
      parent,
      tilt: null,
      ...lieAt(stood, prime),
      beat: drafts[parent].beat,
      shared: sharedNow(),
      apart,
      sprung: false,
      stream: null,
      gone: prime >= stirred,
      absent:
        replaced ||
        left(first) ||
        drafts[parent].absent ||
        prime < sprung ||
        shaken(stood, around, site.star.mass),
      share: 1,
      held: null,
      upright: 0,
      sprout: null,
      setting: {
        star: site.star,
        distance,
        lent: moved.lent,
        record,
        past: null,
      },
      aged: null,
      swings: null,
      strew: null,
      sinking: null,
      fell: null,
      loose: null,
      freed: null,
      aboard: (time) => {
        const freed = lead === undefined ? null : drafts[lead].freed;
        return time >= sprung && (freed === null || freed.at > time) && !left(course(time));
      },
      pitch: null,
      berth: site.orbit,
    };
    draft.trace = (time) => {
      const fate = course(time);
      return replaced || left(fate) ? null : settledAt(fate);
    };
    const rider = sway.seats.get(moon);
    if (rider !== undefined) {
      draft.rider = rider;
    }
    if (pullsAt !== undefined) {
      draft.pulls = pullsAt;
    }
    draft.aged = (age) => {
      if (replaced) {
        draft.absent = true;
        return;
      }
      const host = drafts[parent];
      const stand = host.setting;
      const share = smooth(MOON_FROM, 1, host.share);
      const fate = course(age);
      const orbit = settledAt(fate);
      const near = orbit * (1 - site.stretch);
      if ((lead !== undefined && drafts[lead].freed !== null) || age >= stirred) {
        draft.gone = true;
        return;
      }
      const sun = host.parent === null ? null : drafts[host.parent].physics;
      const fed = stand !== null && stand.star.mass > site.star.mass * (1 + DRIFT_LEAST);
      if (stand !== null && sun !== null && starborn(sun) && fed) {
        const { orbit: path, stretch: oval, mass } = host.physics;
        if (
          orbit * (1 + site.stretch) >
          MOON_HOLD * hillOf(path * (1 - oval), mass, stand.star.mass)
        ) {
          draft.gone = true;
          return;
        }
      }
      const early =
        share < BORN_SHARE ||
        (moon.shared !== null && age < GROWN_MOST) ||
        (moon.tip !== null && host.share < 1) ||
        age < sprung;
      if (stand === null || early || left(fate) || near < MOON_CLEAR * host.physics.radius) {
        draft.absent = true;
        return;
      }
      if (shaken(orbit, host.physics, stand.star.mass)) {
        draft.gone = true;
        return;
      }
      const warmth = lightAt(glowOf(host.physics.radius, host.physics.heat), orbit);
      const past = stand.past === null ? null : { ...stand.past, lent: site.lent };
      const setting = { ...stand, lent: stand.lent + warmth, record: told(stand.record), past };
      const place = { ...site, ...setting, around: host.physics, orbit, pulls: pullsAt?.(age) };
      const made = worn(shaped(lot, place, share), lot, share, age, []);
      if (!remains(made)) {
        draft.absent = true;
        return;
      }
      const beside = lead === undefined ? null : drafts[lead].physics.year;
      draft.physics = beside === null ? made : { ...made, year: beside, day: beside, lock: 1 };
      draft.shared = sharedNow();
      Object.assign(draft, lieAt(orbit, age));
      draft.beat = host.beat;
      draft.share = share;
      draft.setting = setting;
    };
    if (moon.tip !== null) {
      captured.add(draft);
    }
    drafts.push(draft);
    if (!remains(moon.physics)) {
      return;
    }
    const hold = hillOf(stood * (1 - site.stretch), physics.mass, around.mass);
    const self: Stage = { from: 0, mass: physics.mass, radius: physics.radius, ice: physics.ice };
    const carrier: Bearer = {
      stages: [self],
      born: 0,
      day: physics.day,
      bid: Number.POSITIVE_INFINITY,
      tide: draft.tide,
      turning: turningOf(physics),
      tied: 0,
      hold,
      rest: SUBMOON_REST,
      edge: MOON_HOLD,
      bulge: () => bulgeOf(moon.physics),
    };
    const standing = moon.moons.filter((small) => remains(small.physics));
    const lesser = swayed(carrier, standing, false, false, 0, sway.born);
    const glimmer = glimmering(moon.physics, site.course?.done ?? 0, record);
    for (const small of moon.moons) {
      adopt(small, own, lesser, glimmer, record, !remains(small.physics));
    }
  };
  const loosen = (
    draft: Draft,
    moon: Kin,
    host: number,
    zone: Zone,
    sinking: Sinking,
    course: (age: number) => Fate | undefined,
    freedAt: number | null,
    riding: Chronicle,
  ) => {
    const sun = zone.sun;
    if (sun === null || moon.shared?.lead.apart === true) {
      return;
    }
    const { orbit: born, stretch: oval } = moon.site;
    const { physics: held } = drafts[host];
    const share = Math.cbrt((held.mass + held.lost) / (3 * sun.physics.mass));
    const { mass, radius } = moon.physics;
    const pulled = { mass, radius, fluid: wrapped(moon.physics) };
    const farAt = (age: number) => {
      const fate = course(age);
      if (fate === undefined) {
        return born * (1 + oval);
      }
      return fate.fell || fate.lost ? 0 : fate.orbit * (1 + oval);
    };
    const widestAt = (age: number) => Math.max(born, course(age)?.orbit ?? born) * (1 + oval);
    if (moon.shared !== null) {
      draft.loose = (age) => {
        if (draft.gone) {
          return;
        }
        const widest = widestAt(age);
        const mark = sinking.sinker.first(age, ({ orbit, stretch, time }) => {
          const hold = SHARE_REST * share * orbit * (1 - stretch);
          return hold < widest && hold < farAt(time);
        });
        const fell = drafts[host].fell;
        draft.gone = mark !== null && (fell === null || mark.time < fell);
      };
      return;
    }
    draft.loose = (age) => {
      if (draft.freed !== null || draft.gone) {
        return;
      }
      const widest = widestAt(age);
      const torn = ({ orbit, stretch, time }: Mark) => {
        const hold = MOON_HOLD * share * orbit * (1 - stretch);
        return hold < widest && hold < farAt(time);
      };
      const plunges = plunging(trackFor(sun).born, moon.physics, farAt, widest);
      const found = sinking.sinker.first(age, (point, star) => torn(point) || plunges(point, star));
      const fell = drafts[host].fell;
      const lifted =
        freedAt !== null &&
        freedAt <= age &&
        (found === null || freedAt < found.time) &&
        (fell === null || freedAt < fell);
      const drift = lifted ? sinking.sinker.at(freedAt) : null;
      const mark =
        drift === null ? found : { time: freedAt ?? 0, orbit: drift.orbit, stretch: drift.stretch };
      if (mark === null || (fell !== null && fell <= mark.time)) {
        return;
      }
      if (!lifted && !torn(mark)) {
        draft.gone = true;
        draft.fell = mark.time;
        return;
      }
      const own = sinkerOf(trackFor(sun), pulled, mark.orbit, mark.stretch, mark.time);
      const planet = drafts[host];
      draft.freed = { from: host, at: mark.time };
      draft.parent = planet.parent;
      draft.slant = planet.slant;
      draft.plane = planet.plane;
      draft.lean = null;
      draft.sinking = { sinker: own, orbit: mark.orbit, stretch: mark.stretch };
      const wide = (time: number) =>
        own.at(time).orbit * (zone.centre.mass / zone.shine(time).mass);
      const year = (time: number) => yearOf(wide(time), zone.shine(time).mass);
      const record = changedAt(riding, mark.time, "freed", {
        distance: (time) => wide(time) * (1 - own.at(time).stretch ** 2) ** 0.25,
        stretch: (time) => own.at(time).stretch,
        year,
        month: year,
        lean: () => 0,
        beacons: zone.beacons,
        swing: null,
      });
      draft.aged = (moment) => {
        const ground = grounds.get(zone);
        const drift = own.at(moment);
        const reach = drift.orbit * (ground?.widened ?? 1);
        if (drift.fell !== null || ground === undefined) {
          draft.gone = true;
          draft.fell = drift.fell;
          return;
        }
        if (reach < ground.inner || reach > ground.outer) {
          draft.gone = true;
          return;
        }
        const spread = (1 - drift.stretch ** 2) ** 0.25;
        const { peak, young } = ground;
        const past = {
          star: zone.centre,
          distance: drift.orbit * spread,
          peak,
          lent: zone.lent,
          young,
        };
        const setting = {
          star: ground.centre,
          distance: reach * spread,
          lent: ground.lent,
          record,
          past,
          course: moon.site.course,
        };
        const here = {
          ...setting,
          around: ground.centre,
          orbit: reach,
          stretch: drift.stretch,
          tied: false,
        };
        draft.physics = worn(shaped(moon.lot, here), moon.lot, 1, moment, []);
        draft.absent = !remains(draft.physics);
        draft.beat = beatOf(draft.physics, ground.centre, setting.distance);
        draft.setting = setting;
        draft.share = 1;
      };
    };
  };
  let trojans = rare.next() < TROJAN_PLANETS;

  const lay = (zone: Zone): { belts: Disk[]; row: Row[] } => {
    const star = zone.centre;
    const lit = reachOf(star.glow);
    const blinding = star.glow >= BLINDING;
    const nearest = blinding ? Math.max(zone.inner, frostOf(star.glow)) : zone.inner;
    const farthest = Math.min(zone.outer, OUTER_EDGE * lit);
    const orbits: number[] = [];
    const rungs: number[] = [];
    const belts: Disk[] = [];
    const row: Row[] = [];
    const beltRungs: number[] = [];
    const closed = zone.outer < Number.POSITIVE_INFINITY;
    if (nearest * (closed ? ZONE_LEAST : 1) >= farthest) {
      return { belts, row };
    }
    const empty = (orbit: number) => {
      if (orbit * BELT_REACH > zone.outer) {
        return;
      }
      rungs.push(orbit);
      if (random.next() < BELT_SHARE) {
        belts.push(beltOf(orbit, star, random));
        beltRungs.push(orbit);
      }
    };
    const span = Math.min(FIRST_SPAN, FIRST_ROOM * Math.log10(farthest / nearest));
    const lowest = nearest * 10 ** (span * random.next() ** FIRST_LEAN);
    let outward = lowest / 1.5;
    for (let step = 0; step < STEPS; step++) {
      outward *= between(random, 1.5, 2.1);
      if (outward > farthest) {
        break;
      }
      if (random.next() < PLANET_SHARE) {
        orbits.push(outward);
      } else {
        empty(outward);
      }
    }
    const heaviest = Math.min(0.99 * STAR_LEAST, COMPANION_MOST * star.mass);
    const outermost = Math.max(outward, orbits[orbits.length - 1] ?? 0);
    const brown =
      zone.last && random.next() < COMPANION_SHARE && heaviest > BROWN_LEAST
        ? {
            orbit: outermost * between(random, 2.5, 4),
            mass: BROWN_LEAST * (heaviest / BROWN_LEAST) ** random.next(),
          }
        : null;
    if (brown !== null) {
      orbits.push(brown.orbit);
    } else if (zone.last && outward * 1.6 < 1.5 * OUTER_EDGE * lit) {
      empty(outward * between(random, 1.4, 1.8));
    }
    const formed = orbits.map((rung) =>
      rung === brown?.orbit ? brown.mass : massAt(rung, star, random),
    );
    const planets = formed.map((mass, at) => (orbits[at] === brown?.orbit ? 0 : mass));
    const top = planets.indexOf(Math.max(...planets));
    const scattered = planets[top] >= GIANT_LEAST && turns.next() < SCATTERED_SHARE;
    zone.scattered = scattered;
    const roomOf = (rung: number, inside: number, outside: number) =>
      ROOM_SHARE *
      Math.min(
        (rung - inside) / (rung + inside),
        outside > 1e300 ? 1 : (outside - rung) / (outside + rung),
      );
    const flung = scattered
      ? Math.min(giantStretch(turns.next()), roomOf(orbits[top], zone.floor, zone.outer))
      : 0;
    const stay = orbits.flatMap((rung, at) =>
      !scattered || at === top || rung === brown?.orbit || random.next() < SCATTERED_KEPT
        ? [at]
        : [],
    );
    const masses = stay.map((at) => formed[at]);
    orbits.splice(0, orbits.length, ...stay.map((at) => orbits[at]));
    const survivor = scattered ? stay.indexOf(top) : -1;
    const cleared =
      survivor < 0
        ? null
        : {
            orbit: orbits[survivor],
            near: orbits[survivor] * (1 - flung),
            mass: planets[top],
          };
    if (scattered) {
      rungs.length = 0;
      belts.length = 0;
      beltRungs.length = 0;
    }
    rungs.push(...orbits);
    rungs.sort((left, right) => left - right);
    const tiedAt = (years: number) =>
      TIED_REACH * Math.cbrt(star.mass / SUN_MASS) * (years / (10 * GIGAYEAR)) ** (1 / 6);
    const tiedWithin = tiedAt(prime);
    const tiedFrom = (reach: number, heavy: number) =>
      10 * GIGAYEAR * (reach / (TIED_REACH * Math.cbrt(star.mass / SUN_MASS) * heavy)) ** 6;
    const wedgeOf = (apart: number, left: number, right: number, centre = star.mass) =>
      Math.min(WEDGE_MOST, (apart / 2) * Math.cbrt((left + right) / (3 * centre)));
    const lightest = (apart: number, gap: number, reach: number, beside: number) =>
      3 * star.mass * (gap / ((apart / 2) * reach)) ** 3 - beside;
    const loosest = (apart: number, before: Seat, orbit: number, mass: number) =>
      1 - (before.far + wedgeOf(apart, before.mass, mass) * (before.orbit + orbit)) / orbit;
    const seats: Seat[] = [];
    const spreads: { rung: number; spread: number }[] = [];
    let spread = 1;
    let behind: Braced | null = null;
    const fenced = (
      { most, eased }: Room,
      rung: number,
      orbit: number,
      mass: number,
      roomy: number,
    ): Room => {
      const fences: [near: number, reach: number, beside: number][] = [];
      if (cleared !== null && rung < cleared.orbit) {
        fences.push([cleared.near, orbit + cleared.orbit, cleared.mass]);
      }
      const within = (apart: number) =>
        fences.map(
          ([near, reach, beside]) => (near - wedgeOf(apart, mass, beside) * reach) / orbit - 1,
        );
      return { most: Math.min(most, ...within(APART)), eased: Math.min(eased, ...within(roomy)) };
    };
    const roomBeyond = (
      far: number,
      rung: number,
      orbit: number,
      mass: number,
      dwarf: boolean,
      roomy: number,
    ): Room => {
      const before = seats.at(-1);
      if (before === undefined) {
        return fenced({ most: 1, eased: 1 }, rung, orbit, mass, roomy);
      }
      if (dwarf) {
        const most = looseOf(mass / (star.mass + mass), far / (HOLD_ROOM * orbit));
        return fenced({ most, eased: most }, rung, orbit, mass, roomy);
      }
      const inner = { ...before, far };
      const most = loosest(APART, inner, orbit, mass);
      return fenced({ most, eased: loosest(roomy, inner, orbit, mass) }, rung, orbit, mass, roomy);
    };
    const roomWithin = (inner: Seat, near: number, orbit: number, mass: number, roomy: number) => {
      const within = (apart: number) =>
        (near - wedgeOf(apart, inner.mass, mass) * (inner.orbit + orbit)) / inner.orbit - 1;
      return { most: within(APART), eased: within(roomy) };
    };
    const seated = (rung: number, drawn: number, dwarf: boolean, roomy: number) => {
      const before = seats.at(-1);
      let orbit = rung * spread;
      let mass = drawn;
      let most = 1;
      let eased = 1;
      if (before !== undefined && dwarf) {
        const share = mass / (star.mass + mass);
        orbit = Math.max(orbit, before.far / (HOLD_ROOM * holdOf(share, 0)));
        most = looseOf(share, before.far / (HOLD_ROOM * orbit));
        eased = most;
      } else if (before !== undefined) {
        const wedge = wedgeOf(APART, before.mass, mass);
        if (orbit * (1 - wedge) < before.far + wedge * before.orbit) {
          const wider = wedgeOf(roomy, before.mass, mass);
          const clear = (before.far + wider * before.orbit) / (1 - wider);
          const open = zone.outer === Number.POSITIVE_INFINITY;
          if (open && clear <= SPREAD_MOST * rung) {
            orbit = clear;
          } else {
            mass = lightest(roomy, orbit - before.far, before.orbit + orbit, before.mass);
          }
        }
        most = loosest(APART, before, orbit, mass);
        eased = loosest(roomy, before, orbit, mass);
      }
      if (cleared !== null && rung < cleared.orbit) {
        const reach = orbit + cleared.orbit;
        const wedge = wedgeOf(APART, mass, cleared.mass);
        if (orbit + wedge * reach > cleared.near) {
          return null;
        }
        most = Math.min(most, (cleared.near - wedge * reach) / orbit - 1);
        eased = Math.min(
          eased,
          (cleared.near - wedgeOf(roomy, mass, cleared.mass) * reach) / orbit - 1,
        );
      }
      return mass >= PLANET_LEAST ? { orbit, mass, most, eased } : null;
    };
    for (const [index, rung] of orbits.entries()) {
      const at = rungs.indexOf(rung);
      const lone = index === survivor;
      const room = roomOf(
        rung,
        (lone ? null : rungs[at - 1]) ?? zone.floor,
        (lone ? null : rungs[at + 1]) ?? zone.outer,
      );
      const stirred = turns.next() < (scattered ? SCATTERED_STIRRED : STIRRED_SHARE);
      const oval = turns.next();
      const pitch = turns.next();
      const leaning = turns.next();
      const roomy = ROOMY[0] + (ROOMY[1] - ROOMY[0]) * leaning;
      const fit = seated(rung, masses[index], rung === brown?.orbit, roomy);
      if (fit === null) {
        continue;
      }
      const { orbit, mass } = fit;
      spread = orbit / rung;
      spreads.push({ rung, spread });
      const heavy = mass >= TIED_HEAVY[0] ? TIED_HEAVY[1] : 1;
      const tied = orbit < tiedWithin * heavy;
      const wide = lone
        ? flung
        : mass >= GIANT_LEAST && rung !== brown?.orbit
          ? giantStretch(oval)
          : stirred
            ? STIRRED_STRETCH[0] + (STIRRED_STRETCH[1] - STIRRED_STRETCH[0]) * oval
            : CALM_STRETCH * oval ** 2.5;
      const easedIn = ({ most, eased }: Room, wished: number) =>
        wished <= most ? wished : Math.max(0, Math.min(wished, eased));
      const eased = (wished: number) => easedIn(fit, wished);
      const wished = Math.max(0, Math.min(room, wide));
      const laid = eased(wished * (tied ? TIED_LAID : 1));
      const distance = orbit * (1 - laid ** 2) ** 0.25;
      const site: Site = {
        star,
        distance,
        around: star,
        orbit,
        lent: zone.lent,
        stretch: laid,
        tied,
        past: null,
        hard: sentOf(zone.shine, zone.airy),
      };
      const dwarf = rung === brown?.orbit;
      const inner = seats.at(-1);
      if (behind !== null && inner !== undefined) {
        const held = HOLD_ROOM * holdOf(mass / (star.mass + mass), laid) * orbit;
        const most = held / inner.orbit - 1;
        behind.ease(
          dwarf
            ? { most, eased: most }
            : roomWithin(inner, orbit * (1 - laid), orbit, mass, behind.roomy),
        );
      }
      const farthest = behind?.far() ?? inner?.far ?? 0;
      const stretch = tied
        ? Math.max(laid, easedIn(roomBeyond(farthest, rung, orbit, mass, dwarf, roomy), wished))
        : laid;
      const lot = leftBy(lotOf(mass, site, random, false));
      const steep = random.next() < 0.1;
      const tilt = steep ? between(random, 0.5, 1.75) : MAX_TILT * random.next();
      const sunk: { by: Sinking | null } = { by: null };
      const still = tiedFrom(orbit, heavy);
      const shares = still > READ_MOST ? null : sharesOf(lot.gas, lot.damp, lot.metal);
      const bodied = shares === null ? null : { mass, radius: radiusOf(mass, shares), ...shares };
      const flowing = bodied !== null && wrapped(bodied);
      const brakedFrom = (
        from: number,
        { orbit, stretch }: Pick<Drift, "orbit" | "stretch">,
        loss: number | null,
        yields?: (day: number) => number,
      ): Braking | null => {
        if (bodied === null || loss === null || from > READ_MOST) {
          return null;
        }
        const year = yearOf(orbit, star.mass + mass);
        const chance = createRandom(Math.floor(lot.vigor * 0x7fffffff) ^ LOCK_SALT);
        return brakingOf({
          mass: bodied.mass,
          radius: bodied.radius,
          around: star.mass,
          orbit,
          rock: bodied.mass * bodied.rock,
          loss,
          ...(yields === undefined ? {} : { yields }),
          fluid: flowing,
          from,
          stretch,
          turns: tilt > Math.PI / 2 ? 0 : year / (lot.free ?? year),
          draws: Array.from({ length: LOCK_DRAWS }, () => chance.next()),
        });
      };
      const stiff = bodied === null || flowing ? null : yieldOf({ ...bodied, tide: null });
      let braking = brakedFrom(still, { orbit, stretch }, stiff);
      let most = 1;
      let seenAt = Number.NaN;
      let seenBy: Sinking | null = null;
      let seenBraking: Braking | null = null;
      let seenMost = most;
      let seen: Pick<Drift, "orbit" | "stretch"> = { orbit, stretch };
      const driftAt = (time: number): Pick<Drift, "orbit" | "stretch"> => {
        const { by } = sunk;
        if (seenAt !== time || seenBy !== by || seenBraking !== braking || seenMost !== most) {
          const drift = by?.sinker.at(time) ?? braking?.at(time) ?? { orbit, stretch };
          seen = drift.stretch <= most ? drift : { orbit: drift.orbit, stretch: most };
          seenAt = time;
          seenBy = by;
          seenBraking = braking;
          seenMost = most;
        }
        return seen;
      };
      const lockAt = (time: number) =>
        flowing ? fluidLock(driftAt(time).stretch) : (braking?.at(time).lock ?? 1);
      const wideAt = (time: number, drawn: number) =>
        drawn * (zone.centre.mass / zone.shine(time).mass);
      const year = (time: number) =>
        yearOf(wideAt(time, driftAt(time).orbit), zone.shine(time).mass);
      const boundAt = (time: number, drawn: number) => drawn < tiedAt(time) * heavy;
      const heldFrom = (sinker: Sinker | null) => {
        if (sinker === null || zone.sun === null || still <= zone.dawn) {
          return still;
        }
        const { main } = trackFor(zone.sun);
        const reach = NODE_REACH * Math.max(age, prime);
        const until = Math.min(still, reach > main ? NODE_REACH * READ_MOST : main);
        return sinker.first(until, (at) => boundAt(at.time, at.orbit))?.time ?? still;
      };
      const gaseous = wrapped({ mass, ...sharesOf(lot.gas, lot.damp, lot.metal) });
      const leastAt = (time: number): number => {
        const heft = mass * grownShare(course, time);
        const whole = heft === mass || lot.gas === 0;
        const gas = lot.gas * (whole ? 1 : Math.min(1, gasShare(heft) / gasShare(mass)));
        const drift = driftAt(time);
        const frame = framed(
          { ...lot, mass: heft, gas },
          {
            ...site,
            star: { ...star, glow: zone.shine(time).glow, age: time },
            distance: wideAt(time, drift.orbit) * (1 - drift.stretch ** 2) ** 0.25,
            lent: zone.beacons.reduce(
              (sum, { glow, far }) => sum + lightAt(glow(time), far(time)),
              0,
            ),
            course,
          },
        );
        const shares = { iron: frame.iron, rock: frame.rock, ice: frame.ice, gas };
        return frame.fluid || !gaseous
          ? quickestOf({ mass: heft, radius: frame.radius, ...shares })
          : 0;
      };
      const turning = (
        told: Chronicle,
        own: Lot,
        spin: Spin,
        month = (time: number) => dayOf(spin, time),
      ) => {
        const { before } = own;
        const quickest = before === null ? 0 : quickestOf(bareOf(own));
        const dayAt = (time: number): number => {
          const grown = grownShare(course, time);
          if (before === null || grown === 1) {
            return Math.max(dayOf(spin, time), gaseous && own === lot ? leastAt(time) : 0);
          }
          const tight = grown >= BORN_SHARE && before < quickest * grown ** -TIGHT;
          return Math.max(before, tight ? leastAt(time) : 0);
        };
        return spunAs(
          told,
          (time) => trim(spin.held(time) ? month(time) : dayAt(time)),
          breaksOf(spin),
        );
      };
      const bidAt = (lock: number) =>
        (still > READ_MOST ? yearOf(orbit, star.mass + mass) : year(still)) / lock;
      const recordNow = (from: number, spin: Spin | null, month?: (time: number) => number) => {
        const free = recordOf(zone.shine, zone.marks, {
          distance: (time) => {
            const then = driftAt(time);
            return wideAt(time, then.orbit) * (1 - then.stretch ** 2) ** 0.25;
          },
          stretch: (time) => driftAt(time).stretch,
          year,
          month: null,
          spin: null,
          lean: () => tilt,
          lock: null,
          kept: false,
          beacons: zone.beacons,
          swing: null,
        });
        const told = (braking?.slips ?? []).reduce(
          (record, slip) => changedAt(record, slip.from, "slips", {}),
          changedAt(free, from, "held", { lock: lockAt }),
        );
        return spin === null ? told : turning(told, lot, spin, month);
      };
      const kneadsAt = (time: number) =>
        braking === null || flowing
          ? undefined
          : kneadsOf(
              braking,
              braking.from,
              time,
              (when) => {
                const spent = zone.sun !== null && when > trackFor(zone.sun).main;
                const drift = spent && braking !== null ? braking.at(when) : driftAt(when);
                return {
                  orbit: wideAt(when, drift.orbit),
                  around: zone.shine(when).mass,
                  stretch: drift.stretch,
                };
              },
              lot.beyond,
              trim,
            );
      const standing = (): Site => {
        const drift = driftAt(prime);
        return {
          ...site,
          orbit: drift.orbit,
          stretch: drift.stretch,
          distance: drift.orbit * (1 - drift.stretch ** 2) ** 0.25,
          ...(tied ? { pulls: kneadsAt(prime) } : {}),
        };
      };
      const stood = standing();
      const haste = youth.next();
      const airborne = lot.gas >= GAS_BEARING;
      const done = airborne
        ? zone.airy * amid(0.5, 1, haste)
        : Math.min(
            GROWN_MOST,
            Math.max(
              SOLID_YEARS *
                YEAR *
                (lot.mass / EARTH_MASS) *
                Math.sqrt(yearOf(orbit, star.mass + lot.mass) / YEAR),
              ICY_YEARS[0] *
                YEAR *
                (orbit / (ICY_YEARS[1] * ASTRONOMICAL_UNIT)) ** 3 *
                ((ICY_YEARS[2] * SUN_MASS) / star.mass) ** 1.5,
            ) * amid(0.5, 2, haste),
          );
      const course: Course = {
        done,
        airborne,
        dawn: zone.dawn,
        steam: airborne || lot.mass < FLASH_LEAST * EARTH_MASS ? 0 : STEAM_YEARS * YEAR,
        clear: zone.airy,
      };
      const turnedAlone = (own: Lot, bid: number): Spin => {
        const whole = sharesOf(own.gas, own.damp, own.metal);
        const radius = radiusOf(own.mass, whole);
        return aloneOf({
          stages: [{ from: done, mass: own.mass, radius, ice: whole.ice }],
          born: done,
          day: own.free ?? bid,
          bid,
          tide: null,
          turning: turningOf({ mass: own.mass, ...whole }),
          tied: still,
          hold: Number.POSITIVE_INFINITY,
          rest: MOON_REST,
          edge: MOON_HOLD,
        });
      };
      const bid = bidAt(still > READ_MOST ? 1 : lockAt(still));
      const alone = turnedAlone(lot, bid);
      const laidRecord = recordNow(still, alone);
      const planet = shaped(lot, { ...stood, course, record: laidRecord }, 1, 0, null, false);
      const born = bornOf(planet);
      const fluid = wrapped(planet);
      const aging = agingOf(planet, done);
      const pulled = {
        mass: planet.mass,
        radius: planet.radius,
        fluid,
        ...(fluid
          ? {
              width: (time: number) =>
                Math.max(planet.radius, youngRadius(planet.mass, aging(time))),
            }
          : {}),
      };
      const track = zone.sun === null ? null : trackFor(zone.sun);
      const drawnIn = track === null ? null : sinkerOf(track, pulled, orbit, stretch);
      const held = heldFrom(drawnIn);
      const tide = tideFor({ ...planet, day: lot.free ?? planet.day });
      const tided =
        tide === null || lot.free === null
          ? undefined
          : tidedBy(tide, { ...planet, turning: turningOf(planet) }, lot.free);
      const steady = drawnIn === null || track === null || held > track.main;
      const then = steady ? { orbit, stretch } : drawnIn.at(held);
      if (flowing || braking?.from !== held || then.orbit !== orbit || then.stretch !== stretch) {
        braking = flowing ? brakedFrom(held, then, tide, tided) : brakedFrom(held, then, stiff);
      }
      const rounds = braking !== null && !braking.still(READ_MOST);
      const sinking =
        track === null || drawnIn === null
          ? null
          : {
              sinker: rounds
                ? sinkerOf(track, pulled, orbit, stretch, track.dawn, braking)
                : drawnIn,
              orbit,
              stretch,
              own: braking,
            };
      sunk.by = sinking;
      let record = sinking === null && !flowing ? laidRecord : recordNow(held, alone);
      const id = drafts.length;
      const draft: Draft = {
        physics: planet,
        tide,
        parent: zone.around,
        tilt: tied ? null : tilt,
        slant: zone.plane === "equator" ? null : 0,
        plane: typeof zone.plane === "number" ? zone.plane : null,
        lean: null,
        beat: beatOf(planet, star, stood.distance),
        shared: null,
        apart: false,
        sprung: false,
        stream: null,
        gone: false,
        absent: false,
        share: 1,
        held: null,
        upright: 0,
        sprout: null,
        setting: { star, distance: stood.distance, lent: zone.lent, record, past: null },
        aged: null,
        swings: null,
        strew: null,
        sinking,
        fell: null,
        loose: null,
        freed: null,
        aboard: null,
        pitch,
      };
      const turned: {
        held: (age: number) => boolean;
        lead: number;
        torn: (age: number) => Feed[];
      } = { held: () => false, lead: 0, torn: () => [] };
      let here: Posted = { ...stood, course, record };
      let fed = 0;
      const place = row.length;
      if (airborne) {
        draft.strew = (age) => {
          const { mass, radius, glow, heat, disks } = draft.physics;
          if (age >= done) {
            return;
          }
          const stations = drafts
            .filter(
              (kid) => kid.parent === id && kid.shared === null && !kid.gone && !captured.has(kid),
            )
            .map((kid) => ({
              orbit: kid.physics.orbit,
              share: kid.absent ? 0 : kid.share,
              mass: kid.absent ? 0 : kid.physics.mass,
              belt: null,
            }));
          const centre = grounds.get(zone)?.centre.mass ?? star.mass;
          const reach = CRADLE_REACH * hillOf(here.orbit * (1 - here.stretch), mass, centre);
          const cradle = nebulaOf({
            inner: CRADLE_NEAR * radius,
            outer: reach,
            reach,
            centre: mass,
            frost: frostOf(Math.max(glow, glowOf(radius, heat))),
            age: (age * GROWN_MOST) / done,
            airy: GROWN_MOST,
            stations,
          })
            .filter((disk) => disk.gas > 0)
            .map((disk) => ({
              ...disk,
              ice:
                lot.beyond && distance > frostOf(star.glow) * iceReachOf(draft.physics)
                  ? disk.ice
                  : Math.min(disk.ice, ICE_WARM),
              height: Math.min(disk.height, CRADLE_HIGH),
              flare: 0,
            }));
          draft.physics = { ...draft.physics, disks: [...disks, ...cradle] };
        };
      }
      const mine = {
        draft,
        orbit,
        now: orbit,
        mass: born.mass,
        dwarf: rung === brown?.orbit,
        whole: done,
        rocky: !airborne,
      };
      row.push(mine);
      draft.aged = (age) => {
        const ground = grounds.get(zone);
        const drift = sinking?.sinker.at(age) ?? { ...driftAt(age), fell: null };
        const now = drift.orbit;
        mine.now = now;
        if (drift.fell !== null) {
          draft.gone = true;
          draft.fell = drift.fell;
          return;
        }
        const leg = legAt(record, age);
        const bound = leg.lock !== null;
        const round = leg.stretch(age);
        const reach = now * (ground?.widened ?? 1);
        if (
          ground === undefined ||
          (sinking === null && now * (1 - round) < ground.swallowed) ||
          reach < ground.inner ||
          reach > ground.outer
        ) {
          draft.gone = true;
          return;
        }
        const part = Math.min(1, age / done);
        const share = airborne ? part ** 3 : part;
        const clear = ground.young ? STAR_CLEARANCE * ground.centre.radius : 0;
        if (share < BORN_SHARE || now * (1 - round) < clear) {
          draft.absent = true;
          return;
        }
        fed = part < 1 && airborne ? (3 * part ** 2 * lot.mass) / done : 0;
        const centre = ground.centre.mass;
        const shifted = (seat: Row) => Math.abs(seat.now / seat.orbit - 1) > DRIFT_LEAST;
        for (
          let at = place - 1;
          at >= 0 && (centre !== star.mass || shifted(mine) || shifted(row[at]));
          at--
        ) {
          const inner = row[at];
          if (inner.draft.gone || inner.draft.absent) {
            continue;
          }
          const far = inner.now * (1 + inner.draft.physics.stretch);
          const wedge = wedgeOf(APART, inner.mass, mine.mass, centre);
          const held = HOLD_ROOM * holdOf(mine.mass / (centre + mine.mass), round) * now;
          if (mine.dwarf ? far <= held : now * (1 - round) >= far + wedge * (inner.now + now)) {
            break;
          }
          if (inner.mass >= mine.mass) {
            draft.gone = true;
            return;
          }
          inner.draft.gone = true;
        }
        const spread = (1 - round ** 2) ** 0.25;
        const reached = now * spread * ground.widened;
        const same =
          ground.widened === 1 && ground.centre.glow === star.glow && ground.lent === zone.lent;
        const { peak, young } = ground;
        const nearest = Math.min(distance, now * spread);
        const past = same ? null : { star, distance: nearest, peak, lent: zone.lent, young };
        const setting = {
          star: ground.centre,
          distance: reached,
          lent: ground.lent,
          record,
          past,
          course,
        };
        here = {
          ...setting,
          around: ground.centre,
          orbit: reach,
          stretch: round,
          tied: bound,
          ...(bound ? { pulls: kneadsAt(age) } : {}),
        };
        draft.physics = worn(shaped(lot, here, share, fed), lot, share, age, turned.torn(age));
        draft.tide = tided?.(draft.physics.day) ?? tide;
        draft.held = !bound && turned.held(age) ? turned.lead : null;
        const stirred = smooth(zone.airy, GROWN_MOST, age);
        draft.share = share;
        draft.tilt = bound ? null : tilt;
        draft.upright = airborne ? 1 - stirred : 0;
        draft.beat = beatOf(draft.physics, ground.centre, reached);
        draft.setting = setting;
      };
      draft.swings = (age, now, spells) => {
        const { setting } = draft;
        if (setting === null) {
          return;
        }
        const calm = setting.record;
        const since = (time: number, unit: number) => Math.max(0, time - zone.airy) / unit;
        const around = (time: number, unit: number): [from: number, to: number] => [
          since(time / SWEEP_WIDE, unit),
          since(time * SWEEP_WIDE, unit),
        ];
        const distance = (time: number) => distanceAt(calm, time);
        const stretch = (time: number) => legAt(calm, time).stretch(time);
        let swung = calm;
        let most = 0;
        for (const [at, { from, swept, unit }] of spells.entries()) {
          if (swept === null) {
            swung = changedAt(swung, from, "swings", { distance, stretch, swing: null });
            continue;
          }
          const until = spells[at + 1]?.from ?? age;
          const ovalAt = (time: number) => Math.sqrt(1 - swept.mean(...around(time, unit)) ** -2);
          swung = changedAt(swung, from, "swings", {
            distance: (time) => distance(time) / Math.sqrt(gainOf(stretch(time), ovalAt(time))),
            stretch: ovalAt,
            swing: {
              oval: (time) => swept.oval(since(time, unit)),
              ends: (time) => swept.ends(...around(time, unit)),
            },
          });
          most = Math.max(most, swept.ends(since(from, unit), since(until, unit)).most);
        }
        const near = mine.now * (1 - most ** 2) ** 0.25;
        const { past } = here;
        here = {
          ...here,
          stretch: now,
          distance: here.orbit * (1 - now ** 2) ** 0.25,
          record: swung,
          past: {
            star,
            distance: Math.min(past?.distance ?? here.distance, near),
            peak: past?.peak ?? here.star.glow,
            lent: past?.lent ?? here.lent,
            young: past?.young ?? false,
          },
        };
        draft.physics = worn(
          shaped(lot, here, draft.share, fed),
          lot,
          draft.share,
          age,
          turned.torn(age),
        );
        draft.beat = beatOf(draft.physics, here.star, here.distance);
        draft.setting = {
          ...setting,
          distance: here.distance,
          record: swung,
          past: here.past,
        };
      };
      drafts.push(draft);
      const lying = !tied && tilt > STEEP_TILT && tilt < Math.PI - STEEP_TILT;
      const spin = lot.free ?? planet.day;
      const [birth] = stagesOf(planet, done, prime, false);
      const natal =
        birth.mass === planet.mass && stretch === laid
          ? { ...planet, day: spin }
          : {
              ...planet,
              mass: birth.mass,
              radius: birth.radius,
              ice: birth.ice,
              orbit,
              stretch: laid,
              day: spin,
            };
      const moons = moonsOf(
        natal,
        star,
        star,
        distance,
        zone.lent,
        record,
        0,
        lying,
        age,
        { random, turns, rare },
        course,
        lot,
      );
      const hold = hillOf(orbit * (1 - stretch), birth.mass, star.mass);
      const fits = ({ shared, site, physics }: Kin) => {
        if (!remains(physics)) {
          return false;
        }
        const { orbit: far, stretch: oval } = shared?.lead.site ?? site;
        const room = MOON_REST * hillOf(orbit * (1 - stretch), birth.mass, star.mass);
        return stretch === laid || far * (1 + oval) <= room;
      };
      const reach = MOON_REST * hold;
      const turner = {
        mass: birth.mass,
        radius: birth.radius,
        day: spin,
        ice: birth.ice,
        tide,
        turning: turningOf(planet),
      };
      const stages = stagesOf(planet, done, prime, moons.length > 0 || lot.rim.length > 0);
      const bearer: Bearer = {
        stages:
          tided === undefined
            ? stages
            : tidedStages(stages, alone, Math.min(still, READ_MOST), tided),
        born: done,
        day: spin,
        bid,
        tide,
        turning: turner.turning,
        tied: still,
        hold,
        rest: MOON_REST,
        edge: MOON_HOLD,
        bulge: bulgingOf(natal),
      };
      const swayOf = (moons: Kin[]) =>
        swayed(bearer, moons.filter(fits), true, lying, since, done, alone);
      const large = moons
        .filter(
          (moon) =>
            moon.shared === null &&
            moon.tip === null &&
            moon.site.orbit >= MOON_LARGE * planet.radius,
        )
        .sort((left, right) => left.site.orbit - right.site.orbit);
      const [innermost] = large;
      const shed =
        airborne &&
        innermost !== undefined &&
        lot.shed > 0 &&
        !walledOf(planet, lot, { ...site, course, record }, done, innermost.physics)
          ? lot.shed * planet.mass
          : 0;
      const fedBy =
        (by: Sway) =>
        (age: number): Feed[] => [
          ...(shed > 0 && done <= age ? [{ at: done, mass: shed, wreck: "gas" as const }] : []),
          ...by.torn(age),
        ];
      const heaviestOf = (fed: Feed[]) =>
        fed.reduce<Feed | null>(
          (most, feed) => (most === null || feed.mass > most.mass ? feed : most),
          null,
        );
      const [rim] = lot.rim;
      const turn = rim === undefined ? 0 : yearOf(rim.outer, planet.mass);
      const kept = moons.filter((moon) => !moon.stray);
      const since = lot.breaks[0] ?? 0;
      const bare = swayOf(kept);
      const source = heaviestOf(
        fedBy(bare)(Number.POSITIVE_INFINITY).filter((feed) => feed.at < still),
      );
      const chained =
        rim !== undefined &&
        source !== null &&
        chains({ ...turner, day: dayOf(bare.spin, source.at) }, source, {
          edge: RIM_CLEAR * rim.outer,
          turn,
          wear: lot.wear,
        });
      const sway = chained || kept.length === moons.length ? bare : swayOf(moons);
      if (sway.lead !== null) {
        const { lead, month } = sway;
        record = recordNow(held, sway.spin, (time) => month(lead, time));
        here = { ...here, record };
        draft.setting = draft.setting && { ...draft.setting, record };
      }
      const shimmer = glimmering({ ...natal, heat: draft.physics.heat }, done, record);
      for (const moon of moons) {
        const replaced = (chained && moon.stray) || !fits(moon);
        adopt(moon, id, sway, shimmer, record, replaced);
        const at = adopted.get(moon);
        if (sinking !== null && at !== undefined && !replaced) {
          const led = moon.shared?.lead ?? moon;
          const course = (time: number) => sway.at(time).get(led);
          const riding = drafts[at].setting?.record ?? moon.site.record;
          loosen(drafts[at], moon, id, zone, sinking, course, sway.freed(led), riding);
        }
      }
      const feeds = fedBy(sway);
      turned.torn = feeds;
      const heaviest = heaviestOf(feeds(Number.POSITIVE_INFINITY))?.mass ?? 0;
      const gathers =
        rim !== undefined && heaviest > 0 && spreadOf(heaviest, planet.mass, turn) < lot.wear;
      if (rim !== undefined && gathers) {
        const dense = densityOf(birth.mass, birth.radius);
        const edge = RIM_CLEAR * rim.outer;
        const glowing = glowOf(planet.radius, planet.heat);
        const perchedOn = (
          hosting: Chronicle,
          born: number,
          mass: number,
          glow: (time: number) => number,
          far: (time: number) => number,
        ) => {
          const then = (time: number) => Math.max(time, born);
          return ridden(hosting, {
            month: (time) =>
              yearOf(far(then(time)), bearer.stages[stageAt(bearer, then(time))].mass + mass),
            flat: () => false,
            beacon: {
              glow: (time) => glow(then(time)),
              far: (time) => far(then(time)),
              slant: null,
            },
          });
        };
        const steadily = (hosting: Chronicle, mass = 0, far = edge) =>
          perchedOn(
            hosting,
            0,
            mass,
            () => glowing,
            () => far,
          );
        const bared = stillOf(site, yearOf(orbit, star.mass), null, zone.beacons);
        const perch: Posted = {
          star,
          distance,
          around: planet,
          orbit: edge,
          lent: zone.lent + lightAt(glowing, edge),
          stretch: 0,
          tied: false,
          past: null,
          record: steadily(bared),
          hard: sentOf(zone.shine, zone.airy),
        };
        const seedling = lotOf(GATHERED * heaviest, perch, sprout, true);
        const whole = shaped(seedling, perch);
        const grains = new Map<number, number>();
        const grainOf = (mass: number) => {
          const known = grains.get(mass) ?? densityOf(mass, radiusOf(mass, whole));
          grains.set(mass, known);
          return known;
        };
        const band = {
          edge,
          torn: (mass: number) => tornAt(birth.radius, dense, grainOf(mass)),
          far: reach,
          turn,
          wear: lot.wear,
        };
        const chasing = moons.filter((moon) => moon.apart);
        const crowdAt = (time: number): Pick<Physics, "mass" | "orbit" | "stretch">[] => {
          const fates = sway.at(time);
          const standing = sway.riders.flatMap((moon) => {
            const fate = fates.get(moon);
            return fate === undefined || fate.fell || fate.lost || time < sway.born
              ? []
              : [{ mass: moon.physics.mass, orbit: fate.orbit, stretch: moon.physics.stretch }];
          });
          return time < sway.since
            ? standing
            : [...standing, ...chasing.map((moon) => moon.physics)];
        };
        const sprigOf = (physics: Physics, stream: Random | null): Draft => ({
          physics,
          tide: tideFor(physics),
          parent: id,
          tilt: null,
          slant: null,
          plane: null,
          lean: null,
          beat: draft.beat,
          shared: null,
          apart: true,
          sprung: true,
          stream,
          gone: false,
          absent: true,
          share: 1,
          held: null,
          upright: 0,
          sprout: null,
          setting: { star, distance, lent: perch.lent, record: perch.record, past: null },
          aged: null,
          swings: null,
          strew: null,
          sinking: null,
          fell: null,
          loose: null,
          freed: null,
          aboard: null,
          pitch: null,
        });
        const loosed = (sprig: Draft, spotAt: (time: number) => number | null) => {
          const sun = zone.sun;
          if (sinking === null || sun === null) {
            return;
          }
          sprig.loose = (age) => {
            const { fell } = drafts[id];
            if (sprig.gone || (fell === null && !drifted(sinking.sinker.at(age), sinking))) {
              return;
            }
            const reach = spotAt(Math.min(age, fell ?? age)) ?? 0;
            const plunges = plunging(trackFor(sun).born, sprig.physics, () => reach, reach);
            const dive = reach > 0 ? sinking.sinker.first(age, plunges) : null;
            if (dive !== null && (fell === null || dive.time < fell) && sprig.aboard?.(dive.time)) {
              sprig.gone = true;
              sprig.fell = dive.time;
            }
          };
        };
        if (chained && source !== null) {
          const chain = createRandom(Math.floor(lot.vigor * 0x7fffffff) ^ CHAIN_SALT);
          const links = chainOf(turner, source, band, rim.outer, still, chain, (time) =>
            dayOf(sway.spin, time),
          );
          const levelOf = (link: Link, time: number) =>
            laplaceOf(
              kept.reduce(
                (girth, { physics }) =>
                  physics.orbit < link.orbit
                    ? girth + (0.5 * physics.mass * physics.orbit ** 2) / natal.mass
                    : girth,
                sway.bulge(time),
              ),
              planet.orbit,
              planet.stretch,
              natal.mass,
              star.mass,
            );
          const steady = (orbit: number, level: number) =>
            !lying || orbit < STEEP_BAND[0] * level || orbit > STEEP_BAND[1] * level;
          const lieOf = (orbit: number, level: number) =>
            orbit > level
              ? { slant: null, plane: id, lean: 0 }
              : { slant: null, plane: null, lean: null };
          const apartOf = (one: number, other: number) =>
            (CHAIN_APART * Math.cbrt((one + other) / (3 * natal.mass))) / 2;
          const fits = (
            link: Link,
            orbit: number,
            others: Pick<Physics, "mass" | "orbit" | "stretch">[],
          ) =>
            orbit >= edge &&
            others.every((other) => {
              const wedge = apartOf(link.mass, other.mass);
              const below = (other.orbit * (1 - other.stretch - wedge)) / (1 + wedge);
              const beyond = (other.orbit * (1 + other.stretch + wedge)) / (1 - wedge);
              return other.mass >= link.mass ? orbit <= below : orbit <= below || orbit >= beyond;
            });
          const gathered: Path[] = [];
          const shares = sharesOf(0, rim.ice, seedling.metal);
          const made = links.map((link, at) => {
            const level = levelOf(link, link.born);
            const inside = lying && link.orbit < level;
            const stuff = {
              ...whole,
              ...shares,
              mass: link.mass,
              radius: radiusOf(link.mass, shares),
            };
            const rider: Rider = {
              mass: link.mass,
              orbit: link.orbit,
              born: link.born,
              stretch: 0,
              grain: grainOf(link.mass),
              far: inside ? STEEP_BAND[0] * level : Number.POSITIVE_INFINITY,
              led: false,
              seed: Math.floor(lot.vigor * 0x7fffffff) ^ Math.imul(at + 1, 0x9e3779b1),
              regular: true,
              damping: dampingOf(stuff, groundOf(steadily(record))),
            };
            const before = gathered.flatMap((path) => {
              const fate = fateOf(bearer, path, link.born);
              return fate.fell || fate.lost
                ? []
                : [{ mass: path.rider.mass, orbit: fate.orbit, stretch: 0 }];
            });
            const crowd = [...crowdAt(link.born), ...before];
            if (!steady(link.orbit, level) || !fits(link, link.orbit, crowd)) {
              return null;
            }
            const path = pathOf(bearer, rider, sway.spin);
            gathered.push(path);
            return path;
          });
          const train = trainOf(
            bearer,
            gathered.map((path) => path.rider),
            sway.paths,
            sway.spin,
          );
          trains.push(train);
          sway.crowd.push(...train.paths);
          const trails = made.map((path) =>
            path === null ? null : train.paths[gathered.indexOf(path)],
          );
          const spotOf = (at: number, time: number): number | null => {
            const path = trails[at];
            if (path === null || path.rider.born > time) {
              return null;
            }
            const fate = fateOf(bearer, path, time);
            return fate.fell || fate.lost ? null : fate.orbit;
          };
          const orbitOf = (at: number, time: number) => {
            const path = trails[at];
            return path === null ? links[at].orbit : fateOf(bearer, path, time).orbit;
          };
          turned.torn = (age) => [
            ...feeds(age),
            ...trails.flatMap((path) => {
              const fate = path === null ? null : fateOf(bearer, path, age);
              return path !== null && fate?.fell
                ? [{ at: fate.fall, mass: path.rider.mass, wreck: "return" as const }]
                : [];
            }),
          ];
          if (links.length === 0) {
            drafts.push(sprigOf(whole, null));
          }
          for (const [at, link] of links.entries()) {
            const matter: Lot = {
              ...seedling,
              mass: link.mass,
              damp: rim.ice,
              vigor: chain.next(),
            };
            const fresh = course === undefined ? undefined : bornAt(course, link.born);
            const told = (hosting: Chronicle) =>
              perchedOn(hosting, link.born, link.mass, shimmer(hosting), (time) =>
                orbitOf(at, time),
              );
            const settingOf = (stand: Setting, around: Physics, orbit: number): Setting => {
              const lent = stand.lent + lightAt(glowOf(around.radius, around.heat), orbit);
              const past = stand.past === null ? null : { ...stand.past, lent };
              return { ...stand, lent, record: told(stand.record), past, course: fresh };
            };
            const trail = trails[at];
            const pullAt = (time: number) => {
              const spot = spotOf(at, time);
              if (spot === null) {
                return null;
              }
              const { mass } = bearer.stages[stageAt(bearer, time)];
              return {
                orbit: spot,
                around: mass,
                heat: trail?.heat(time) ?? 0,
                rest: trail?.rest(time) ?? 0,
                ...(trail === null ? {} : { most: spaceOf(bearer, trail, sway.crowd, time) }),
              };
            };
            const marks = [
              ...bearer.stages.map(({ from }) => from),
              ...train.locks.flatMap(({ from, to }) => [from, to]),
              ...(trail === null ? [] : [trail.end]),
            ];
            const pullsAt =
              matter.free === null && trail !== null
                ? recalled(
                    (age: number) => pullsOf(link.born, age, marks, pullAt, trim),
                    () => sway.crowd.length,
                  )
                : undefined;
            const laid = (
              setting: Setting,
              around: Physics,
              orbit: number,
              age: number,
            ): Physics => ({
              ...shaped(matter, {
                ...setting,
                around,
                orbit,
                stretch: 0,
                tied: false,
                pulls: pullsAt?.(age),
              }),
              disks: [],
            });
            const opening = spotOf(at, prime);
            const start = settingOf(
              { star, distance, lent: zone.lent, record, past: null },
              planet,
              opening ?? link.orbit,
            );
            const member = sprigOf(
              laid(start, planet, opening ?? link.orbit, prime),
              at === 0 ? null : chain,
            );
            member.absent = opening === null;
            member.berth = link.orbit;
            member.sprout = opening === null ? null : { ...link, orbit: opening, turn: 1 };
            member.setting = start;
            Object.assign(member, lieOf(opening ?? link.orbit, levelOf(link, prime)));
            member.aboard = (time) => spotOf(at, time) !== null;
            member.trace = (time) => spotOf(at, time);
            const rider = trails[at]?.rider;
            if (rider !== undefined) {
              member.rider = rider;
            }
            if (pullsAt !== undefined) {
              member.pulls = pullsAt;
            }
            loosed(member, (time) => spotOf(at, time));
            member.aged = (age) => {
              const host = drafts[id];
              const stand = host.setting;
              const spot = spotOf(at, age);
              const early = smooth(MOON_FROM, 1, host.share) < 1;
              const deep = spot !== null && spot < MOON_CLEAR * host.physics.radius;
              if (stand === null || early || spot === null || deep) {
                member.absent = true;
                return;
              }
              const setting = settingOf(stand, host.physics, spot);
              member.physics = laid(setting, host.physics, spot, age);
              member.sprout = { ...link, orbit: spot, turn: 1 };
              Object.assign(member, lieOf(spot, levelOf(link, age)));
              member.beat = host.beat;
              member.setting = setting;
            };
            drafts.push(member);
          }
        } else {
          const gathering = { edge, grain: grainOf, turn, wear: lot.wear };
          let last: { age: number; feeds: Feed[]; moon: Sprung | null } | null = null;
          const cycles = (age: number) => {
            if (last?.age !== age) {
              const turns = feeds(age).map((first) =>
                cycleOf(bearer, first, gathering, age, sway.spin),
              );
              const moon = turns.reduce<Sprung | null>(
                (most, each) =>
                  each.moon !== null && (most === null || each.moon.mass > most.mass)
                    ? each.moon
                    : most,
                null,
              );
              last = { age, feeds: turns.flatMap((each) => each.feeds), moon };
            }
            return last;
          };
          turned.torn = (age) => cycles(age).feeds;
          const grown = (moon: Sprung, at: Site) => ({
            ...shaped(seedling, { ...at, orbit: moon.orbit }, moon.mass / seedling.mass),
            disks: [],
          });
          const parked = (moon: Sprung | null, time: number): Sprung | null => {
            if (moon === null) {
              return null;
            }
            let orbit = moon.orbit;
            for (const other of crowdAt(time)) {
              const wedge =
                (RIM_CLEAR * MOONS_APART * Math.cbrt((moon.mass + other.mass) / (3 * natal.mass))) /
                2;
              const inner = other.orbit * (1 - other.stretch);
              const least = (other.orbit * (1 + other.stretch + wedge)) / (1 - wedge);
              if (other.orbit > edge) {
                orbit = Math.min(orbit, (inner - wedge * other.orbit) / (1 + wedge));
              } else if (orbit < least) {
                return null;
              }
            }
            return orbit < edge ? null : { ...moon, orbit };
          };
          const ringed = (time: number) => parked(cycles(time).moon, time);
          const first = ringed(prime);
          const told = first === null ? perch.record : steadily(bared, first.mass, first.orbit);
          const sprig = sprigOf(
            first === null
              ? whole
              : grown(first, {
                  ...perch,
                  lent: zone.lent + lightAt(glowing, first.orbit),
                  record: told,
                }),
            null,
          );
          sprig.setting = sprig.setting && { ...sprig.setting, record: told };
          sprig.absent = first === null;
          sprig.berth = edge;
          sprig.sprout = first;
          sprig.aboard = (time) => ringed(time) !== null;
          sprig.trace = (time) => ringed(time)?.orbit ?? null;
          loosed(sprig, (time) => ringed(time)?.orbit ?? null);
          sprig.aged = (age) => {
            const host = drafts[id];
            const stand = host.setting;
            const moon = ringed(age);
            const early = smooth(MOON_FROM, 1, host.share) < 1;
            const deep = moon !== null && moon.orbit < MOON_CLEAR * host.physics.radius;
            if (stand === null || early || moon === null || deep) {
              sprig.absent = true;
              return;
            }
            const warmth = lightAt(glowOf(host.physics.radius, host.physics.heat), moon.orbit);
            const past = stand.past === null ? null : { ...stand.past, lent: perch.lent };
            const glow = shimmer(stand.record);
            const told = perchedOn(stand.record, moon.born, moon.mass, glow, () => moon.orbit);
            const course =
              stand.course === undefined ? {} : { course: bornAt(stand.course, moon.born) };
            const setting = {
              ...stand,
              ...course,
              lent: stand.lent + warmth,
              record: told,
              past,
            };
            sprig.physics = grown(moon, { ...perch, ...setting, around: host.physics });
            sprig.sprout = moon;
            sprig.beat = host.beat;
            sprig.setting = setting;
          };
          drafts.push(sprig);
        }
      }
      const { lead } = sway;
      draft.physics = worn(draft.physics, lot, 1, prime, turned.torn(prime));
      draft.tide = tided?.(draft.physics.day) ?? tide;
      if (lead !== null) {
        turned.held = (age) => sway.at(age).get(lead)?.held === true;
        turned.lead = adopted.get(lead) ?? 0;
        draft.held = !tied && turned.held(prime) ? turned.lead : null;
      }
      const retinue = moons.reduce((sum, moon) => sum + weightOfKin(moon), born.mass);
      mine.mass = retinue;
      seats.push({ orbit, far: orbit * (1 + laid), mass: retinue });
      const circling = yearOf(orbit, star.mass + planet.mass);
      if (trojans && mass >= TROJAN_HOST && circling >= TROJAN_SLOW) {
        trojans = false;
        const light = planet.mass * decades(rare, TROJAN_MASS[0], TROJAN_MASS[1]);
        const twin = lotOf(Math.max(TROJAN_LEAST, light), site, rare, false);
        const slowed = turnedAlone(twin, flowing ? bidAt(1) : bid);
        const faced = (site: Posted): Posted => ({
          ...site,
          record: turning(flowing ? facingOf(site.record) : site.record, twin, slowed),
        });
        const own = faced({ ...stood, course, record });
        const made = worn(shaped(twin, own), twin, 1, prime, []);
        const other = {
          ...made,
          year: planet.year,
          day: tied ? planet.year / (made.lock ?? 1) : made.day,
        };
        const part = (planet.mass + other.mass) / star.mass;
        const side = rare.next() < 0.5 ? 1 : -1;
        const sway = between(rare, TROJAN_SWAY[0], TROJAN_SWAY[1]);
        const sharer: Draft = {
          ...draft,
          physics: other,
          tide: tideFor(other),
          tilt: MAX_TILT * rare.next(),
          beat: beatOf(other, star, distance),
          shared: { ...trojan(side, sway, part, planet.year), with: id },
          apart: true,
          sinking: null,
          fell: null,
          setting: draft.setting === null ? null : { ...draft.setting, record: own.record },
        };
        sharer.aged = (age) => {
          sharer.absent = age < GROWN_MOST;
          const own = faced(here);
          const fresh = worn(shaped(twin, own), twin, 1, age, []);
          const { year } = draft.physics;
          const day = here.tied ? year / (fresh.lock ?? 1) : fresh.day;
          sharer.physics = { ...fresh, year, day };
          const part = (draft.physics.mass + fresh.mass) / here.around.mass;
          sharer.shared = { ...trojan(side, sway, part, year), with: id };
          sharer.tide = tideFor(sharer.physics);
          sharer.beat = beatOf(sharer.physics, here.star, here.distance);
          sharer.setting = draft.setting === null ? null : { ...draft.setting, record: own.record };
        };
        drafts.push(sharer);
        mine.mass = retinue + other.mass;
        seats.push({ orbit, far: orbit * (1 + laid), mass: retinue + other.mass });
      }
      behind = {
        far: () => orbit * (1 + Math.min(stretch, most)),
        roomy,
        ease: (room) => {
          if (tied && stretch > room.most) {
            most = Math.max(laid, Math.min(stretch, room.eased));
          }
        },
      };
    }
    for (const { draft, orbit, mass } of row) {
      if (mass > 0 && mass < clearingOf(orbit, star.mass) && orbit * BELT_REACH <= zone.outer) {
        belts.push(beltOf(orbit, star, dwarfs));
        beltRungs.push(orbit);
        belted.add(draft);
      }
    }
    const stirred = stirredHeight(
      Math.max(0, ...row.map(({ draft }) => draft.physics.mass)),
      zone.centre.mass,
    );
    const stayed = belts.flatMap((belt, at) => {
      const wider = spreads.findLast((moved) => moved.rung < beltRungs[at])?.spread ?? 1;
      return belt.outer * wider > zone.outer
        ? []
        : [
            diskOf(belt.inner * wider, belt.outer * wider, belt.ice, {
              mass: belt.mass,
              stirred,
              wear: wearOf(Math.sqrt(belt.inner * belt.outer) * wider, zone.centre.mass, prime),
            }),
          ];
    });
    return { belts: stayed, row };
  };

  const emit = (
    star: Star,
    parent: number | null,
    hold: number,
    lent: number,
    lamps: Beacon[],
    bound: number,
  ): number => {
    const id = drafts.length;
    const { tilt, slant } = star;
    const physics = { ...star.physics, light: lent };
    const alone = {
      plane: null,
      lean: null,
      beat: null,
      shared: null,
      apart: false,
      sprung: false,
      stream: null,
    };
    const there = { gone: false, absent: false, share: 1, held: null, upright: 0, sprout: null };
    const stood = { setting: null };
    const made = {
      aged: null,
      swings: null,
      strew: null,
      sinking: null,
      fell: null,
      loose: null,
      freed: null,
      aboard: null,
      pitch: null,
    };
    drafts.push({
      physics,
      tide: null,
      parent,
      tilt,
      slant,
      ...alone,
      ...there,
      ...stood,
      ...made,
    });
    const post: Post = { id, zones: [], belts: [], rows: [] };
    posts.set(star, post);
    const beyond = (from: number) =>
      star.kin.slice(from).reduce((sum, far) => sum + lightAt(far.glow, wideOf(far.physics)), lent);
    const within = [star, ...star.kin].map((_, level) => [
      star,
      ...star.kin.slice(0, level).flatMap(starsOf),
    ]);
    const centres = within.map((stars) => shineOf(stars, litOf));
    const fars = star.kin.map((far, level) => {
      const shine = shineOf(starsOf(far), litBy);
      const reach = apartOf(star, level, centres[level], shine);
      return { glow: (time: number) => shine(time).glow, far: reach };
    });
    const slantOf = (from: number, to: number) =>
      leaned(...star.kin.slice(from, to).map((far) => far.slant));
    const beaconsFrom = (from: number): Beacon[] => {
      const tip = from === 0 && parent !== null ? (tilt ?? 0) : 0;
      return [
        ...lamps.map((lamp) => ({
          ...lamp,
          slant: leaned(lamp.slant ?? 0, slantOf(0, from), tip),
        })),
        ...fars
          .slice(from)
          .map((far, at) => ({ ...far, slant: leaned(slantOf(from, from + at + 1), tip) })),
      ];
    };
    let inside: number | null = null;
    for (const [level, span] of spans(star, hold).entries()) {
      const plane =
        span.before === null || inside === null ? (parent === null ? "system" : "equator") : inside;
      const zone: Zone = {
        scattered: false,
        centre: span.centre,
        around: id,
        inner: span.inner,
        floor: span.before === null ? 0.7 * span.inner : span.inner,
        outer: span.outer,
        lent: beyond(level),
        beacons: beaconsFrom(level),
        dawn: Math.max(
          0,
          ...within[level]
            .filter((one) => one.physics.mass >= STAR_LEAST)
            .map((one) => starDawn(one.physics.mass)),
        ),
        plane,
        last: parent === null && span.next === null,
        sun: span.before === null && star.physics.mass >= STAR_LEAST ? star : null,
        airy: Math.min(bound, gasFor(span.centre.mass), quickOf(span.before), quickOf(span.next)),
        shine: centres[level],
        marks: [
          ...marksOf(within[level]),
          ...lateMarks(within[level]),
          ...jumpsOf(starsOf(root)).flatMap(eventful),
        ],
      };
      const { belts, row } = lay(zone);
      post.zones.push(zone);
      post.belts.push(belts);
      post.rows.push(row);
      if (span.next !== null) {
        const share = span.next.weight / (span.centre.mass + span.next.weight);
        const { stretch, orbit } = span.next.physics;
        const room = HOLD_ROOM * holdOf(1 - share, stretch) * orbit;
        const given = lightAt(span.centre.glow, wideOf(span.next.physics)) + beyond(level + 1);
        const centre = {
          glow: (time: number) => zone.shine(time).glow,
          far: fars[level].far,
          slant: 0,
        };
        const giving = [...beaconsFrom(level + 1), centre];
        const lighter =
          span.next.weight < span.centre.mass && span.next.physics.orbit < PAIR_LIGHTER;
        const cut = lighter ? PAIR_LIGHTER_SHARE * zone.airy : Number.POSITIVE_INFINITY;
        inside = emit(span.next, id, room, given, giving, Math.min(quickOf(span.next), cut));
      }
    }
    const belts = post.belts.flat().sort((left, right) => left.inner - right.inner);
    drafts[id].physics = { ...drafts[id].physics, disks: belts };
    return id;
  };
  emit(root, null, open, 0, [], Number.POSITIVE_INFINITY);
  const gainsOf = (draft: Draft, moment: number): Gain[] =>
    draft.sinking === null || (draft.fell === null && (draft.gone || draft.absent))
      ? []
      : draft.sinking.sinker.given(moment);
  const quicken = (moment: number) => {
    for (const [star, post] of posts) {
      const gains = (post.rows[0] ?? []).flatMap(({ draft }) => gainsOf(draft, moment));
      const draft = drafts[post.id];
      const { physics } = draft;
      const tied = draft.held !== null || physics.lock !== undefined;
      if (gains.length === 0 || tied) {
        continue;
      }
      const born = star.physics.mass;
      const phase = careers.get(star)?.phase(moment) ?? null;
      const day =
        phase === null
          ? starTurn(born, moment, lifeOf(born, moment), star.luck, gains)
          : spunBy(star, phase, moment, gains);
      draft.physics = { ...physics, day };
    }
  };
  const follow = (draft: Draft): void => {
    const host = [draft.parent, draft.shared?.with ?? null].find(
      (id) => id !== null && drafts[id].gone,
    );
    if (draft.gone || host === undefined || host === null) {
      return;
    }
    const fall = drafts[host].fell;
    draft.gone = true;
    draft.fell = fall !== null && draft.aboard?.(fall) === true ? fall : null;
  };

  const lost = new Set<Star>();
  const bound = new Map<Star, Star>();
  const sunk = new Map<number, number>();
  const zoned = (star: Star, now: Now, hold: number, lent: number): void => {
    const post = posts.get(star);
    if (post === undefined) {
      return;
    }
    const beyond = (from: number) =>
      now.kin
        .slice(from)
        .reduce(
          (sum, far) => (far.gone ? sum : sum + lightAt(far.glow, wideOf(far.physics))),
          lent,
        );
    const within = { mass: now.physics.mass, glow: now.physics.glow };
    let before: Now | null = null;
    for (const [level, zone] of post.zones.entries()) {
      const passed = now.kin[level - 1] ?? null;
      if (passed !== null && !passed.gone) {
        within.mass += passed.weight;
        within.glow += passed.glow;
        before = passed;
      }
      const next = now.kin.slice(level).find((far) => !far.gone) ?? null;
      const centre: Physics =
        before === null ? now.physics : { ...now.physics, mass: within.mass, glow: within.glow };
      const widened = zone.centre.mass / within.mass;
      const cleared =
        before === null
          ? 0
          : CLEAR_ROOM *
            clearOf(before.weight / within.mass, before.physics.stretch) *
            before.physics.orbit;
      const outer =
        next === null
          ? hold
          : HOLD_ROOM *
            holdOf(next.weight / (within.mass + next.weight), next.physics.stretch) *
            next.physics.orbit;
      const blown = now.alone || now.kin.slice(0, level).some((far) => !far.gone && far.alone);
      const swallowed = blown ? Number.POSITIVE_INFINITY : SWALLOWED * now.swell;
      grounds.set(zone, {
        centre,
        young: now.young,
        widened,
        swallowed,
        inner: cleared,
        outer: blown ? 0 : outer,
        lent: beyond(level),
        peak: now.peak + within.glow - now.physics.glow,
      });
      const far = now.kin[level] ?? null;
      const left = far === null ? undefined : posts.get(star.kin[level]);
      if (far?.gone && left !== undefined) {
        drafts[left.id].absent = true;
        if (far.fell !== null) {
          drafts[left.id].gone = true;
          drafts[left.id].fell = far.fell.at;
          sunk.set(left.id, far.fell.mass);
        }
      } else if (far !== null && !far.gone) {
        const share = far.weight / (centre.mass + far.weight);
        const room = HOLD_ROOM * holdOf(1 - share, far.physics.stretch) * far.physics.orbit;
        const given = lightAt(centre.glow, wideOf(far.physics)) + beyond(level + 1);
        zoned(star.kin[level], far, room, given);
      }
    }
    const mate = bound.get(star);
    drafts[post.id].physics = { ...now.physics, light: lent, disks: [] };
    drafts[post.id].held = mate === undefined ? null : (posts.get(mate)?.id ?? null);
  };
  const strewn = (post: Post, age: number): Disk[] =>
    post.zones
      .flatMap((zone, level) => {
        const ground = grounds.get(zone);
        if (ground === undefined) {
          return [];
        }
        const { swallowed, widened, outer } = ground;
        const kept = post.rows[level].filter(({ draft }) => !draft.gone);
        const flashes = kept.flatMap(({ draft, orbit, mass, whole, rocky }) => {
          const late = age >= GROWN_MOST || whole > age;
          if (!rocky || late || belted.has(draft) || mass < FLASH_LEAST * EARTH_MASS) {
            return [];
          }
          const reach = orbit * widened;
          const flash = diskOf(
            reach * (1 - FLASH_WIDE),
            reach * (1 + FLASH_WIDE),
            draft.physics.ice,
            {
              mass: FLASH_SHARE * mass,
              stirred: stirredHeight(mass, zone.centre.mass),
              wear: wearOf(reach, zone.centre.mass, age - whole),
            },
          );
          return flash.depth >= FLASH_FAINT && flash.inner >= swallowed && flash.outer <= outer
            ? [flash]
            : [];
        });
        if (age >= GROWN_MOST) {
          const heaviest = Math.max(
            0,
            ...kept.filter(({ draft }) => !draft.absent).map(({ draft }) => draft.physics.mass),
          );
          const stirred = stirredHeight(heaviest, zone.centre.mass);
          return [
            ...post.belts[level]
              .filter((belt) => belt.inner >= swallowed && belt.outer * widened <= outer)
              .map((belt) =>
                diskOf(belt.inner * widened, belt.outer * widened, belt.ice, {
                  mass: belt.mass,
                  stirred,
                  wear: wearOf(Math.sqrt(belt.inner * belt.outer) * widened, zone.centre.mass, age),
                }),
              ),
            ...flashes,
          ];
        }
        const lit = reachOf(zone.centre.glow);
        const bare = zone.outer <= zone.inner;
        const blinding = zone.centre.glow >= BLINDING;
        const stations: Station[] = [
          ...kept
            .filter(({ draft }) => !belted.has(draft))
            .map(({ draft, orbit }) => ({
              orbit,
              share: draft.absent ? 0 : draft.share,
              mass: draft.absent ? 0 : draft.physics.mass,
              belt: null,
            })),
          ...post.belts[level].map((belt) => ({
            orbit: Math.sqrt(belt.inner * belt.outer),
            share: 0,
            mass: 0,
            belt,
          })),
        ];
        const cloud = {
          inner: Math.max(
            zone.inner,
            ground.young ? STAR_CLEARANCE * ground.centre.radius : 0,
            rimOf(ground.centre.glow),
            blinding ? frostOf(zone.centre.glow) : 0,
          ),
          outer: Math.min(zone.outer, DISK_REACH * OUTER_EDGE * lit),
          reach: DISK_REACH * OUTER_EDGE * lit,
          centre: zone.centre.mass,
          frost: frostOf(zone.centre.glow),
          age,
          airy: zone.airy,
          stations,
        };
        return [
          ...(bare ? [] : nebulaOf(cloud))
            .filter((disk) => disk.outer > swallowed && disk.inner * widened < outer)
            .map((disk) => ({
              ...disk,
              inner: Math.max(disk.inner, swallowed) * widened,
              outer: Math.min(disk.outer * widened, outer),
            })),
          ...flashes,
        ];
      })
      .sort((left, right) => left.inner - right.inner);
  for (const moment of [...ends.filter((end) => end < age), age]) {
    for (const draft of drafts) {
      draft.absent = false;
      draft.share = 1;
      draft.held = null;
    }
    bound.clear();
    zoned(root, nowOf(root, moment, lost, bound), open, 0);
    const left = (id: number | null) => id !== null && drafts[id].gone;
    const away = (id: number | null) => id !== null && drafts[id].absent;
    for (const draft of drafts) {
      draft.loose?.(moment);
      if (left(draft.parent) || left(draft.shared?.with ?? null)) {
        follow(draft);
      } else if (away(draft.parent) || away(draft.shared?.with ?? null)) {
        draft.absent = true;
      } else if (!draft.gone && !draft.absent) {
        draft.aged?.(moment);
      }
    }
    for (const draft of drafts) {
      follow(draft);
    }
    quicken(moment);
    for (const post of posts.values()) {
      const draft = drafts[post.id];
      draft.physics = { ...draft.physics, disks: strewn(post, moment) };
    }
    for (const draft of drafts) {
      if (!draft.gone && !draft.absent) {
        draft.strew?.(moment);
      }
    }
  }
  const draws = drafts.map((draft) => {
    const marked = draft.stream ?? (draft.sprung ? sprout : draft.apart ? rare : marks);
    const spun = draft.stream ?? (draft.sprung ? sprout : draft.apart ? rare : turns);
    const own = Math.floor(marked.next() * 0x7fffffff);
    const named = draft.sprung ? "" : name(marked);
    const placed =
      draft.parent === null || draft.shared !== null ? 0 : trim(2 * Math.PI * marked.next());
    const node = 2 * Math.PI * spun.next();
    const apse = 2 * Math.PI * spun.next();
    const swing = 2 * Math.PI * spun.next();
    const beside = draft.shared === null ? null : trim(2 * Math.PI * rare.next());
    return { own, named, placed, node, apse, swing, beside };
  });
  const index = new Map(drafts.map((draft, at) => [draft, at]));
  const starsById = new Map([...posts].map(([star, post]) => [post.id, star]));
  const hostOf = new Map<Star, Star>();
  for (const star of posts.keys()) {
    for (const other of star.kin) {
      hostOf.set(other, star);
    }
  }
  const orbits = new Map<number, Plane>();
  const orbitOf = (at: number): Plane => {
    const known = orbits.get(at);
    if (known !== undefined) {
      return known;
    }
    const draft = drafts[at];
    const star = starsById.get(at);
    const host = star === undefined ? undefined : hostOf.get(star);
    const level = star === undefined || host === undefined ? -1 : host.kin.indexOf(star);
    const inner = host === undefined || level < 1 ? undefined : posts.get(host.kin[level - 1])?.id;
    const reference =
      inner !== undefined
        ? orbitOf(inner)
        : draft.parent !== null && drafts[draft.parent].parent !== null && host !== undefined
          ? orbitOf(draft.parent)
          : null;
    const lean = draft.slant ?? 0;
    const turn = draft.parent === null ? 0 : draws[at].node;
    const plane = reference === null ? { slant: lean, node: turn } : tipped(reference, lean, turn);
    orbits.set(at, plane);
    return plane;
  };
  const kept = (draft: Draft) => !draft.gone && !draft.absent;
  const midplanes = new Map<number, Plane>();
  for (const { id } of posts.values()) {
    const draft = drafts[id];
    midplanes.set(
      id,
      draft.parent === null
        ? { slant: 0, node: 0 }
        : draft.tilt === null
          ? orbitOf(id)
          : tipped(orbitOf(id), draft.tilt, draws[id].swing),
    );
  }
  const minorOf = ({ orbit, stretch }: Physics) => orbit * Math.sqrt(1 - stretch ** 2);
  const pullerOf = (star: Star, at: number) => {
    const draft = drafts[at];
    const first = star.kin[0] === undefined ? undefined : posts.get(star.kin[0])?.id;
    return [
      ...(first === undefined || !kept(drafts[first])
        ? []
        : [
            {
              id: first,
              mass: drafts[first].physics.mass,
              reach: minorOf(drafts[first].physics),
              plane: orbitOf(first),
            },
          ]),
      ...(draft.parent === null
        ? []
        : [
            {
              id: draft.parent,
              mass: drafts[draft.parent].physics.mass,
              reach: minorOf(draft.physics),
              plane: orbitOf(at),
            },
          ]),
    ].sort((left, right) => right.mass / right.reach ** 3 - left.mass / left.reach ** 3)[0];
  };
  const bornPullerOf = (star: Star, at: number) => {
    const first = star.kin[0];
    const companion = first === undefined ? undefined : posts.get(first)?.id;
    const host = hostOf.get(star);
    const parent = drafts[at].parent;
    return [
      ...(first === undefined || companion === undefined
        ? []
        : [
            {
              id: companion,
              mass: first.weight,
              reach: minorOf(first.physics),
              plane: orbitOf(companion),
            },
          ]),
      ...(host === undefined || parent === null
        ? []
        : [
            {
              id: parent,
              mass: host.physics.mass,
              reach: minorOf(star.physics),
              plane: orbitOf(at),
            },
          ]),
    ].sort((left, right) => right.mass / right.reach ** 3 - left.mass / left.reach ** 3)[0];
  };
  const swings = createRandom(world ^ CYCLE_SALT);
  const cycles = new Map<
    number,
    { j: Vector; e: Vector; by: number; period: number | null; widest: number }
  >();
  const circles = ({ parent, shared }: Draft, host: number): boolean =>
    shared?.with === host ||
    parent === host ||
    (parent !== null && parent > host && circles(drafts[parent], host));
  for (const [star, post] of posts) {
    const zone = post.zones[0];
    const puller = bornPullerOf(star, post.id);
    const since = age - (zone?.airy ?? age);
    if (zone === undefined || puller === undefined || since <= 0) {
      continue;
    }
    const midplane = midplanes.get(post.id) ?? { slant: 0, node: 0 };
    const disk = poleAt(midplane.slant, midplane.node);
    const axis = poleAt(puller.plane.slant, puller.plane.node);
    const level = dot(axis, disk);
    if (level ** 2 >= CYCLE_WINDOW) {
      continue;
    }
    const host = star.physics;
    const row = (post.rows[0] ?? [])
      .map(({ draft }) => draft)
      .filter((planet) => kept(planet) && planet.shared === null && planet.pitch !== null)
      .sort((left, right) => right.physics.orbit - left.physics.orbit);
    const line = normalize(cross(axis, disk));
    const across = cross(disk, line);
    const shedAt = ends.find(
      (end) => end > zone.airy && end < age && zone.shine(end).mass < (1 - 1e-6) * zone.centre.mass,
    );
    const unitOf = (orbit: number) =>
      1 /
      (((2 * Math.PI) / yearOf(orbit, host.mass)) *
        (puller.mass / host.mass) *
        (orbit / puller.reach) ** 3);
    const precessionOf = (orbit: number) =>
      (3 * unitOf(orbit) * (GRAVITY * host.mass) ** 1.5) / (LIGHT_SPEED ** 2 * orbit ** 2.5);
    const startOf = (planet: Draft, stretch: number) => {
      const { apse } = draws[index.get(planet) ?? -1];
      const least = Math.max(stretch, CYCLE_LEAST);
      return {
        j: mixed([disk, Math.sqrt(1 - least ** 2)]),
        e: mixed([line, least * Math.cos(apse)], [across, least * Math.sin(apse)]),
      };
    };
    const rigid = (orbit: number, inside: number, mass: number) =>
      puller.reach / orbit >=
      RIGID_GAP * Math.cbrt(puller.mass / mass) * (inside / orbit) ** (-2 / 3);
    const still = (orbit: number) => level ** 2 >= CYCLE_WINDOW - (4 / 15) * precessionOf(orbit);
    const spellOf = (planet: Draft, from: number, orbit: number, stretch: number): Spell => {
      const unit = unitOf(orbit);
      const span = (NODE_REACH * Math.max(age, prime) - zone.airy) / unit;
      const start = startOf(planet, stretch);
      return { from, swept: sweptOf(start, axis, precessionOf(orbit), span), unit };
    };
    const swaying = new Set<Draft>();
    const bornSpells = new Map<Draft, Spell>();
    const bornRow = (post.rows[0] ?? [])
      .filter(
        ({ draft }) =>
          draft.shared === null &&
          draft.pitch !== null &&
          (draft.fell === null || (shedAt !== undefined && draft.fell >= shedAt)),
      )
      .sort((left, right) => right.orbit - left.orbit);
    for (const [place, { draft, orbit }] of bornRow.entries()) {
      const inside = bornRow[place + 1];
      if (inside !== undefined && rigid(orbit, inside.orbit, inside.draft.physics.mass)) {
        break;
      }
      if (kept(draft) && !still(orbit) && draft.setting !== null) {
        const stretch = legAt(draft.setting.record, zone.airy).stretch(zone.airy);
        bornSpells.set(draft, spellOf(draft, zone.airy, orbit, stretch));
      }
    }
    const spellsOf = (planet: Draft, cycling: boolean): Spell[] => {
      const { orbit, stretch } = planet.physics;
      const born = bornSpells.get(planet);
      const later =
        shedAt === undefined
          ? []
          : cycling
            ? [spellOf(planet, shedAt, orbit, stretch)]
            : born === undefined
              ? []
              : [{ from: shedAt, swept: null, unit: 1 }];
      return [...(born === undefined ? [] : [born]), ...later];
    };
    const sway = (planet: Draft, now: number, spells: Spell[]) => {
      planet.swings?.(age, now, spells);
      const id = index.get(planet) ?? -1;
      for (const draft of drafts) {
        if (kept(draft) && circles(draft, id)) {
          draft.aged?.(age);
        }
      }
    };
    for (const [place, planet] of row.entries()) {
      if (!kept(planet)) {
        continue;
      }
      const inside = row.slice(place + 1).find(kept);
      const { orbit, stretch, mass, radius } = planet.physics;
      if (inside !== undefined && rigid(orbit, inside.physics.orbit, inside.physics.mass)) {
        break;
      }
      if (still(orbit)) {
        continue;
      }
      const id = index.get(planet) ?? -1;
      const unit = unitOf(orbit);
      const spells = spellsOf(planet, true);
      swaying.add(planet);
      const torn = Math.max(
        host.radius,
        tornAt(
          host.radius,
          densityOf(host.mass, host.radius),
          densityOf(mass, radius),
          wrapped(planet.physics),
        ),
      );
      const outside = row.slice(0, place).reverse().find(kept);
      const edge = zone.outer;
      const fall = 1 - torn / orbit;
      const limit = Math.min(
        fall,
        edge / orbit - 1,
        inside === undefined
          ? 1
          : 1 - (inside.physics.orbit * (1 + inside.physics.stretch)) / orbit,
        outside === undefined
          ? 1
          : (outside.physics.orbit * (1 - outside.physics.stretch)) / orbit - 1,
      );
      const start = startOf(planet, stretch);
      const swing = swung(start, axis, precessionOf(orbit), since / unit, limit);
      if (swing.reached !== null) {
        planet.gone = true;
        planet.fell = limit === fall ? zone.airy + swing.reached * unit : null;
        continue;
      }
      const node = 2 * Math.PI * swings.next();
      cycles.set(id, {
        j: spunAbout(swing.j, axis, node),
        e: spunAbout(swing.e, axis, node),
        by: puller.id,
        period: swing.period === null ? null : swing.period * unit,
        widest: swing.widest,
      });
      sway(planet, Math.sqrt(dot(swing.e, swing.e)), spells);
    }
    for (const planet of row) {
      const spells = spellsOf(planet, false);
      if (shedAt !== undefined && kept(planet) && spells.length > 0 && !swaying.has(planet)) {
        sway(planet, planet.physics.stretch, spells);
      }
    }
  }
  for (const draft of drafts) {
    follow(draft);
  }
  const spikes = createRandom(world ^ SPIKE_SALT);
  const spiked = spikes.next() < SPIKE_SHARE;
  const spikeAt = between(spikes, SPIKE_FROM[0], SPIKE_FROM[1]) * GIGAYEAR;
  const places = new Map<Draft, { row: Row; zone: Zone; flux: Flux }>();
  for (const post of posts.values()) {
    post.zones.forEach((zone, level) => {
      const rows = post.rows[level];
      const belts = post.belts[level];
      const rubble = rows.reduce(
        (sum, { draft, mass, rocky }) =>
          rocky && !belted.has(draft) && mass >= FLASH_LEAST * EARTH_MASS
            ? sum + FLASH_SHARE * mass
            : sum,
        0,
      );
      const inner = belts.filter((belt) => belt.ice < BELT_ICY);
      const giant = Math.max(0, ...rows.filter(({ dwarf }) => !dwarf).map(({ mass }) => mass));
      const left = {
        rubble,
        inner: inner.reduce((sum, belt) => sum + belt.mass, 0),
        outer:
          belts.reduce((sum, belt) => sum + belt.mass, 0) -
          inner.reduce((sum, belt) => sum + belt.mass, 0),
        giant,
      };
      const calm = fluxOf(left, null);
      const flux =
        spiked && giant >= GIANT_LEAST ? fluxOf(left, spikeOf(calm.tail, spikeAt)) : calm;
      for (const row of rows) {
        places.set(row.draft, { row, zone, flux });
      }
    });
  }
  for (const draft of drafts) {
    const { physics } = draft;
    if (draft.gone || draft.absent || starborn(physics) || wrapped(physics)) {
      continue;
    }
    let body = draft;
    let moon: Draft | null = null;
    let place = places.get(body);
    while (place === undefined) {
      const aside = body.shared?.with ?? body.freed?.from ?? null;
      const next = aside ?? body.parent;
      if (next === null || starborn(drafts[next].physics)) {
        break;
      }
      if (aside === null) {
        moon = body;
      }
      body = drafts[next];
      place = places.get(body);
    }
    if (place === undefined) {
      continue;
    }
    const mass = physics.mass + physics.lost;
    const approach = approachOf(place.zone.centre.mass, place.row.orbit);
    const around =
      moon === null
        ? { approach, crowd: 1 }
        : aroundOf(approach, place.row.mass, moon.berth ?? moon.physics.orbit);
    const steam = mass >= FLASH_LEAST * EARTH_MASS ? STEAM_YEARS * YEAR : 0;
    const target = {
      mass,
      radius: widths.get(physics.vigor) ?? physics.radius,
      icy: physics.vent === undefined,
      ...around,
      from: Math.max(place.row.whole + steam, draft.sprout?.born ?? 0),
    };
    const { vent } = physics;
    const past = vent?.past ?? [];
    const chance = createRandom(Math.floor(physics.vigor * 0x7fffffff) ^ STRIKE_SALT);
    const { impacts, thrown, struck } = struckOf(place.flux, target, past, age, chance);
    draft.physics = {
      ...physics,
      impacts,
      ...(vent === undefined
        ? {}
        : {
            vent: {
              ...vent,
              past: past.map((step, at) => ({
                ...step,
                thrown: trim(thrown[at]),
                struck: trim(struck[at]),
              })),
            },
          }),
    };
  }
  let count = 0;
  const seats = drafts.map((draft) => (draft.gone || draft.absent ? -1 : count++));
  const moved = (id: number | null) => (id === null ? null : seats[id]);
  const present = drafts
    .filter((draft) => !draft.gone && !draft.absent)
    .map((draft) => ({
      ...draft,
      parent: moved(draft.parent),
      held: draft.held === null || seats[draft.held] < 0 ? null : seats[draft.held],
      shared: draft.shared === null ? null : { ...draft.shared, with: seats[draft.shared.with] },
    }));
  paced(present);
  const warm = present.map((live) =>
    live.parent === null
      ? { physics: live.physics, dark: undefined, ease: undefined, stretch: null }
      : warmedOf(
          live.physics,
          trimmed(present[live.parent].physics),
          live.pulls?.(age),
          live.shared !== null,
        ),
  );
  for (const [at, { physics }] of warm.entries()) {
    present[at].physics = physics;
  }
  const tilts = createRandom(world ^ PLANE_SALT);
  const bents = new Map<number, Bent>();
  const bend = (zone: Zone, kept: Draft[]) => {
    const grown = smooth(zone.airy, GROWN_MOST, age);
    const ids = kept.map((draft) => index.get(draft) ?? -1);
    if (kept.length < 2 || grown === 0) {
      for (const id of ids) {
        bents.set(id, { lean: 0, turn: 0, base: zone.plane, by: "disk", of: null });
      }
      return;
    }
    const heft = kept.reduce((sum, { physics }) => sum + physics.mass, 0);
    const budget =
      PLANE_BUDGET *
      Math.min(...kept.slice(1).map((outer, at) => touching(kept[at].physics, outer.physics)));
    const giant = kept.findIndex(({ physics }) => physics.mass >= GIANT_LEAST);
    const block = zone.scattered || giant < 1 ? null : { slant: 0, node: 0 };
    if (block !== null) {
      block.slant = grown * BLOCK_SPREAD * Math.sqrt(-2 * Math.log(1 - tilts.next()));
      block.node = 2 * Math.PI * tilts.next();
    }
    const reach =
      zone.sun === null || zone.scattered
        ? Number.POSITIVE_INFINITY
        : kept[0].physics.orbit / drafts[zone.around].physics.radius;
    const near = reach < NEAR_REACH;
    const poles = kept.map(({ physics, pitch }, at) => {
      const turn = 2 * Math.PI * tilts.next();
      const scatter = zone.scattered
        ? Math.sqrt(-2 * Math.log(1 - tilts.next())) * Math.cos(2 * Math.PI * tilts.next())
        : 0;
      const shared = Math.acos(
        Math.max(
          -1,
          1 - ((1 - Math.sqrt(pitch ?? 0)) * budget) / (heft * Math.sqrt(physics.orbit)),
        ),
      );
      const close =
        near && at === 0
          ? NEAR_SPREAD[0] * reach ** NEAR_SPREAD[1] * Math.sqrt(-2 * Math.log(1 - tilts.next()))
          : 0;
      const lean = zone.scattered
        ? SCATTERED_SLANT[0] * Math.exp(SCATTERED_SLANT[1] * scatter)
        : Math.max(shared, close);
      const inside = block !== null && at < giant ? block : { slant: 0, node: 0 };
      const own = tipped(inside, grown * lean, turn);
      return poleAt(own.slant, own.node);
    });
    const spin = normalize(
      poles.reduce(
        (sum, pole, at) => {
          const moment = momentOf(kept[at].physics);
          return {
            x: sum.x + moment * pole.x,
            y: sum.y + moment * pole.y,
            z: sum.z + moment * pole.z,
          };
        },
        { x: 0, y: 0, z: 0 },
      ),
    );
    const up = { x: 0, y: 1, z: 0 };
    for (const [at, id] of ids.entries()) {
      const pole = turnedBy(poles[at], spin, up);
      const by: Bend = zone.scattered
        ? "scattering"
        : near && at === 0
          ? "near"
          : block !== null && at < giant
            ? "inside"
            : "neighbors";
      bents.set(id, {
        lean: Math.acos(Math.max(-1, Math.min(1, pole.y))),
        turn: Math.atan2(-pole.z, pole.x),
        base: zone.plane,
        by,
        of: by === "inside" ? ids[giant] : null,
      });
    }
  };
  for (const post of posts.values()) {
    for (const [level, zone] of post.zones.entries()) {
      bend(
        zone,
        post.rows[level]
          .map(({ draft }) => draft)
          .filter(
            (draft) =>
              kept(draft) &&
              draft.shared === null &&
              draft.pitch !== null &&
              !cycles.has(index.get(draft) ?? -1),
          )
          .sort((left, right) => left.physics.orbit - right.physics.orbit),
      );
    }
  }
  const spins = new Map<number, Vector>();
  const skews = new Map<number, Omit<Skewed, "of"> & { of: number | null }>();
  for (const [star, post] of posts) {
    const at = post.id;
    const draft = drafts[at];
    const midplane = midplanes.get(at) ?? { slant: 0, node: 0 };
    const disk = poleAt(midplane.slant, midplane.node);
    const regime = tilts.next();
    const size = tilts.next();
    const turn = 2 * Math.PI * tilts.next();
    const mate =
      draft.held ??
      (draft.parent !== null && draft.physics.lock !== undefined ? draft.parent : null);
    if (mate !== null) {
      spins.set(at, disk);
      skews.set(at, { by: "locked", of: mate, lean: 0, born: 0, period: null });
      continue;
    }
    const hot = smooth(SPIN_HOT[0], SPIN_HOT[1], star.physics.mass);
    const cool = hot < 1 ? (regime - hot) / (1 - hot) : 0;
    const born =
      regime < hot
        ? Math.acos(1 - 2 * size)
        : cool < SPIN_ALIGNED
          ? SPIN_SPREAD * Math.sqrt(-2 * Math.log(1 - size))
          : SPIN_TAIL[0] + (SPIN_TAIL[1] - SPIN_TAIL[0]) * size ** SPIN_TAIL[2];
    const natal = tipped(midplane, born, turn);
    const puller = pullerOf(star, at);
    const planets = (post.rows[0] ?? [])
      .map((row) => row.draft)
      .filter((planet) => kept(planet) && planet.shared === null && planet.pitch !== null);
    const since = age - (post.zones[0]?.airy ?? age);
    const axis = puller === undefined ? disk : poleAt(puller.plane.slant, puller.plane.node);
    const weight = planets.reduce((sum, planet) => sum + momentOf(planet.physics), 0);
    const rate =
      puller === undefined || weight === 0
        ? 0
        : planets.reduce((sum, { physics }) => {
            const motion = (2 * Math.PI) / yearOf(physics.orbit, draft.physics.mass);
            const share = (physics.orbit / puller.reach) ** 3;
            return (
              sum +
              momentOf(physics) *
                0.75 *
                motion *
                (puller.mass / draft.physics.mass) *
                share *
                dot(axis, disk)
            );
          }, 0) / weight;
    const swept = since > 0 ? -rate * since : 0;
    const spin = spunAbout(poleAt(natal.slant, natal.node), axis, swept);
    const turned = Math.abs(swept) > SPIN_TURNED && angleBetween(axis, disk) > 0.0175;
    spins.set(at, spin);
    skews.set(at, {
      by: turned ? "companion" : "birth",
      of: turned && puller !== undefined ? puller.id : null,
      lean: angleBetween(spin, disk),
      born,
      period: turned ? (2 * Math.PI) / Math.abs(rate) : null,
    });
  }

  const bodies: Body[] = [];
  const lies: Pick<Body, "phase" | "slant" | "node" | "apse" | "tilt" | "swing">[] = [];
  const names = draws.map(({ named }) => named);
  const drawnOf = ({ sinking }: Draft): Body["drawn"] => {
    if (sinking === null) {
      return null;
    }
    const drift = sinking.sinker.at(age);
    const { own } = sinking;
    if (!drifted(drift, own && age >= own.from ? own.at(age) : sinking)) {
      return null;
    }
    const falls = sinking.sinker.fall(age);
    return {
      from: trim(sinking.orbit),
      stretch: trim(sinking.stretch),
      falls: falls === null ? null : trim(falls - age),
    };
  };
  const freedOf = ({ freed, sinking }: Draft): Body["freed"] => {
    if (freed === null || sinking === null) {
      return null;
    }
    const falls = sinking.sinker.fall(age);
    return {
      from: names[freed.from],
      since: trim(age - freed.at),
      falls: falls === null ? null : trim(falls - age),
    };
  };
  for (const [at, draft] of drafts.entries()) {
    const { own, named, placed, node, apse, swing, beside } = draws[at];
    const lead = draft.shared === null ? null : lies[draft.shared.with];
    const around = draft.parent === null ? null : lies[draft.parent];
    const level = draft.slant === null && around !== null;
    const kin = draft.freed === null ? null : lies[draft.freed.from];
    const flat = lead ?? kin ?? (draft.plane === null ? null : lies[draft.plane]);
    const askew =
      lead === null && flat !== null && draft.lean !== null && draft.lean > 0
        ? tipped(flat, draft.lean, node)
        : null;
    const bent = bents.get(at);
    const base =
      bent === undefined || around === null
        ? null
        : bent.base === "system"
          ? { slant: 0, node: 0 }
          : bent.base === "equator"
            ? (midplanes.get(draft.parent ?? -1) ?? { slant: around.tilt, node: around.swing })
            : lies[bent.base];
    const cycle = cycles.get(at);
    const plane =
      cycle !== undefined
        ? planeAt(cycle.j)
        : starsById.has(at)
          ? orbitOf(at)
          : bent !== undefined && base !== null
            ? tipped(base, bent.lean, bent.turn)
            : askew !== null
              ? askew
              : flat !== null
                ? { slant: flat.slant, node: flat.node }
                : level
                  ? { slant: around.tilt, node: around.swing }
                  : { slant: draft.slant ?? 0, node: around === null ? 0 : node };
    const slant = plane.slant;
    const turned = plane.node;
    const axis = (tilt: number, about: number): Vector => ({
      x: Math.sin(tilt) * Math.sin(about),
      y: Math.cos(tilt),
      z: Math.sin(tilt) * Math.cos(about),
    });
    const spin = spins.get(at);
    const natal = spin ?? (draft.tilt === null ? axis(slant, turned) : axis(draft.tilt, swing));
    const pole = draft.upright > 0 ? slerp(natal, axis(slant, turned), draft.upright) : natal;
    const leaning = Math.acos(Math.max(-1, Math.min(1, pole.y)));
    const about = (Math.atan2(pole.x, pole.z) + 2 * Math.PI) % (2 * Math.PI);
    const free = draft.upright > 0 || spin !== undefined;
    const lie = {
      phase: lead === null ? placed : lead.phase,
      slant: trim(slant),
      node: trim(turned),
      apse:
        cycle !== undefined
          ? trim(apseAt(plane, cycle.e))
          : lead !== null && draft.shared !== null
            ? trim(fullTurn(lead.apse + draft.shared.ahead))
            : (kin?.apse ?? (around === null ? 0 : trim(apse))),
      tilt: trim(free ? leaning : (draft.tilt ?? slant)),
      swing:
        around === null && spin === undefined
          ? 0
          : trim(free ? about : draft.tilt === null ? turned : swing),
    };
    lies.push(lie);
    if (draft.gone || draft.absent) {
      continue;
    }
    const live = present[seats[at]];
    const { beat, shared } = live;
    const [coldest, hottest] =
      beat === null
        ? [live.physics.heat, live.physics.heat]
        : swingOf(
            live.physics,
            beat.sun,
            beat.sweep,
            beat.season,
            warm[seats[at]].dark,
            beat.heat,
            warm[seats[at]].ease,
          );
    const physics = trimmed({
      ...live.physics,
      coldest,
      hottest,
      ...(live.tide === null ? {} : { tide: live.tide }),
    });
    bodies.push({
      id: seats[at],
      name: named,
      seed: own,
      parent: live.parent,
      physics,
      radius: 0,
      orbit: 0,
      year: 0,
      ...lie,
      day: 0,
      disks: [],
      relief: reliefOf(physics, own),
      shared:
        shared === null || beside === null
          ? null
          : {
              with: shared.with,
              ahead: trim(shared.ahead),
              sway: trim(shared.sway),
              lane: trim(shared.lane),
              chase: trim(shared.chase),
              year: 1,
              phase: beside,
            },
      gathered:
        live.sprout === null
          ? null
          : { since: trim(age - live.sprout.born), turn: live.sprout.turn },
      drawn: drawnOf(live),
      swallowed: [],
      freed: freedOf(live),
      lobe: 0,
      passages: [],
      shell: null,
      slanted: null,
      midplane: null,
      skewed: null,
    });
  }

  const riding = new Map<Rider, number>();
  drafts.forEach((draft, at) => {
    if (draft.rider !== undefined) {
      riding.set(draft.rider, at);
    }
  });
  const pulling = bodies.map((): Pull[] | undefined => undefined);
  drafts.forEach((draft, at) => {
    if (draft.pulls !== undefined && seats[at] >= 0) {
      pulling[seats[at]] = draft.pulls(age);
    }
  });
  const bonds = trains
    .flatMap((train) => train.at(age))
    .flatMap((bond) => {
      const inner = riding.get(bond.inner);
      const outer = riding.get(bond.outer);
      return inner === undefined || outer === undefined || seats[inner] < 0 || seats[outer] < 0
        ? []
        : [{ ...bond, near: seats[inner], far: seats[outer] }];
    });
  for (const { near, far, step, slant } of [...bonds].sort(
    (left, right) => bodies[left.near].physics.orbit - bodies[right.near].physics.orbit,
  )) {
    if (step.fast - step.slow !== 1 || slant) {
      continue;
    }
    const { phase, apse } = centredOf(bodies[near], bodies[far], step);
    for (const body of bodies) {
      if (body.id === far || body.shared?.with === far) {
        const ahead = body.shared?.ahead ?? 0;
        bodies[body.id] = { ...body, phase: trim(phase), apse: trim(fullTurn(apse + ahead)) };
      }
    }
  }
  const born = spans(root, open)[anchorLevel].centre;
  const rooted = posts.get(root);
  const ground = rooted === undefined ? undefined : grounds.get(rooted.zones[anchorLevel]);
  const middle = ground?.centre ?? born;
  const light = ASTRONOMICAL_UNIT * reachOf(born.glow) * (ground?.widened ?? 1);
  const anchor: Anchor = {
    radius: EARTH_RADIUS,
    orbit: light,
    year: yearOf(light, middle.mass),
    day: DAY,
  };
  const sprung = [...drafts.entries()].filter(([, draft]) => draft.sprung);
  for (const [at, draft] of [
    ...sprung.filter(([, draft]) => draft.stream === null),
    ...sprung.filter(([, draft]) => draft.stream !== null),
  ]) {
    const called = name(draft.stream ?? sprout);
    names[at] = called;
    if (seats[at] >= 0) {
      bodies[seats[at]] = { ...bodies[seats[at]], name: called };
    }
  }
  for (const [at, midplane] of midplanes) {
    const skew = skews.get(at);
    if (seats[at] >= 0 && skew !== undefined) {
      const skewed = {
        by: skew.by,
        of: skew.of === null ? null : names[skew.of],
        lean: trim(skew.lean),
        born: trim(skew.born),
        period: skew.period === null ? null : trim(skew.period),
      };
      const plane = { slant: trim(midplane.slant), node: trim(midplane.node) };
      bodies[seats[at]] = { ...bodies[seats[at]], midplane: plane, skewed };
    }
  }
  for (const [at, cycle] of cycles) {
    const host = drafts[at].parent;
    if (seats[at] >= 0 && host !== null) {
      const midplane = midplanes.get(host) ?? { slant: 0, node: 0 };
      const slanted = {
        by: "cycles" as const,
        of: names[cycle.by],
        lean: trim(angleBetween(normalize(cycle.j), poleAt(midplane.slant, midplane.node))),
        period: cycle.period === null ? null : trim(cycle.period),
        widest: trim(cycle.widest),
      };
      bodies[seats[at]] = { ...bodies[seats[at]], slanted };
    }
  }
  for (const [at, { by, of, lean }] of bents) {
    if (seats[at] >= 0) {
      const slanted = {
        by,
        of: of === null ? null : names[of],
        lean: trim(lean),
        period: null,
        widest: null,
      };
      bodies[seats[at]] = { ...bodies[seats[at]], slanted };
    }
  }
  for (const [at, draft] of drafts.entries()) {
    const fell = draft.gone ? draft.fell : null;
    let sun = draft.parent;
    while (sun !== null && !starborn(drafts[sun].physics)) {
      sun = drafts[sun].parent;
    }
    const star = sun === null ? -1 : seats[sun];
    if (fell !== null && star >= 0) {
      const from = draft.freed?.from ?? draft.parent;
      const moon = from !== null && !starborn(drafts[from].physics);
      bodies[star].swallowed.push({
        name: names[at],
        of: moon ? names[from] : null,
        mass: trim(sunk.get(at) ?? draft.physics.mass),
        since: trim(age - Math.min(fell, age)),
      });
    }
  }
  for (const [star, career] of careers) {
    const at = posts.get(star)?.id ?? -1;
    const seat = at < 0 ? -1 : seats[at];
    const { mate } = career;
    const pairing = mate === null ? undefined : pairings.get(career.seat === 0 ? star : mate);
    if (seat < 0 || (pairing === undefined && career.plain)) {
      continue;
    }
    const bond = pairing?.at(age) ?? null;
    const other = mate === null ? undefined : posts.get(mate)?.id;
    const beside = other === undefined ? null : names[other];
    const passages = career.turns.flatMap((turn): Passage[] => {
      const mine = turn.seat === career.seat;
      if (turn.from > age || turn.kind === "merge" || (turn.kind === "shed" && !mine)) {
        return [];
      }
      const { from } = turn;
      const told = { from, since: age - from };
      if (turn.kind === "shed") {
        const by = turn.close ? beside : null;
        return [{ kind: "shed", with: by, mass: trim(turn.mass), ...told, until: from, rate: 0 }];
      }
      const going = turn.until > age;
      const left = going ? (bond?.stars[turn.seat]?.mass ?? turn.had) : turn.had - turn.mass;
      const share = mine ? 1 : turn.kept / turn.mass;
      return [
        {
          kind: mine ? "gave" : "took",
          with: beside,
          mass: trim(share * (turn.had - left)),
          ...told,
          until: going ? null : turn.until,
          rate: going ? trim(share * (bond?.flow?.rate ?? 0)) : 0,
        },
      ];
    });
    const lobe = bond?.stars[career.seat]?.lobe ?? 0;
    bodies[seat] = { ...bodies[seat], lobe: trim(Math.min(1, lobe)), passages };
  }
  for (const [star, career] of careers) {
    const at = posts.get(star)?.id ?? -1;
    const seat = at < 0 ? -1 : seats[at];
    if (seat < 0) {
      continue;
    }
    const phase = career.phase(age);
    const { passages } = bodies[seat];
    const ended = age - phase.spent;
    const bared = passages.some(
      ({ until }) => until !== null && Math.abs(until / ended - 1) < 1e-6,
    );
    const shed =
      phase.ending === "dwarf" && phase.spent > 1 && !bared
        ? [
            {
              kind: "shed" as const,
              with: null,
              mass: trim(career.phase(ended * (1 - 1e-9)).mass - phase.mass),
              from: ended,
              until: ended,
              since: phase.spent,
              rate: 0,
            },
          ]
        : [];
    const all = [...passages, ...shed].sort((left, right) => left.from - right.from);
    const last = all.findLast(({ kind }) => kind === "shed");
    const fresh = last !== undefined && last.since < SHELL_YEARS * YEAR;
    const shell = fresh
      ? { radius: 0, reach: SHELL_SPEED * last.since, since: last.since, mass: last.mass }
      : null;
    bodies[seat] = { ...bodies[seat], passages: all, shell };
  }
  for (const body of bodies) {
    body.swallowed.sort((left, right) => left.since - right.since);
  }
  const traces = new Map(
    drafts.flatMap((draft, at) => {
      const { trace } = draft;
      if (trace === undefined) {
        return [];
      }
      const freed = draft.freed;
      const kept = (time: number) => (freed !== null && time >= freed.at ? null : trace(time));
      return [[names[at], kept] as const];
    }),
  );
  const records = new Map(
    drafts.flatMap(({ setting }, at) =>
      setting === null ? [] : [[names[at], setting.record] as const],
    ),
  );
  const finished = rounded(
    bodies,
    pulling,
    warm.map(({ stretch }) => stretch),
  );
  const steps = bonds.map(({ near, far, step, slant, heat }) => ({
    inner: finished[near].name,
    outer: finished[far].name,
    fast: step.fast,
    slow: step.slow,
    slant,
    heat: trim(heat),
    forced: finished[near].physics.stretch,
  }));
  return { bodies: ranked(fed(finished)), anchor, traces, records, steps };
}

interface LaidOnce {
  world: number;
  plan: Plan;
  survey: boolean;
  made: Laid;
}

let lastLaid: LaidOnce | null = null;

function laidFor(world: number, plan: Plan, survey: boolean): Laid {
  const kept = lastLaid;
  lastLaid = null;
  if (
    kept !== null &&
    kept.survey !== survey &&
    kept.world === world &&
    Object.is(kept.plan.star, plan.star) &&
    Object.is(kept.plan.age, plan.age)
  ) {
    return kept.made;
  }
  const made = laid(world, plan);
  lastLaid = { world, plan: { ...plan }, survey, made };
  return made;
}

export function sketchSystem(world: number, plan: Plan): Sketch {
  const { bodies, anchor, traces, records, steps } = laidFor(world, plan, false);
  const sketch = { bodies: arranged(bodies, anchor) };
  traced.set(sketch.bodies, traces);
  recorded.set(sketch.bodies, records);
  locked.set(sketch.bodies, steps);
  return sketch;
}

export function surveySystem(world: number, plan: Plan): Survey {
  const { bodies, anchor, traces, records, steps } = laidFor(world, plan, true);
  const survey = { bodies: measured(bodies, anchor.radius), unit: anchor.radius };
  traced.set(survey.bodies, traces);
  recorded.set(survey.bodies, records);
  locked.set(survey.bodies, steps);
  return survey;
}

export function orbitThen(system: Sketch, name: string, time: number): number | null {
  return traced.get(system.bodies)?.get(name)?.(time) ?? null;
}

export function recordFor(system: Sketch, name: string): Chronicle | null {
  return recorded.get(system.bodies)?.get(name) ?? null;
}

export function centredOf(
  inner: Pick<Body, "node" | "apse" | "phase">,
  outer: Pick<Body, "node">,
  step: Step,
): { phase: number; apse: number } {
  const turned = (angle: number) => ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const nearest = inner.node + inner.apse;
  const along = nearest + inner.phase;
  const apse = turned(nearest + Math.PI - outer.node);
  return { phase: turned((step.slow * along + nearest) / step.fast - outer.node - apse), apse };
}

export function stepsOf(system: Sketch): Stepped[] {
  return locked.get(system.bodies) ?? [];
}

interface Family {
  children: number[];
  shares: number[];
}

export interface Tree {
  weights: number[];
  families: Family[];
  sharers: number[][];
  candles: number[];
}

export interface Pose {
  shift: number;
  scale: number;
  drift: number;
  swell: number;
}

export interface Places {
  at: Vector[];
  hub: Vector[];
  centre: Vector[];
}

const trees = new WeakMap<Body[], Tree>();
const moments = new WeakMap<Body[], ({ tick: number; places: Places } | undefined)[]>();

export function treeOf(system: Sketch): Tree {
  const known = trees.get(system.bodies);
  if (known !== undefined) {
    return known;
  }
  const kids: number[][] = system.bodies.map(() => []);
  const sharers: number[][] = system.bodies.map(() => []);
  for (const body of system.bodies) {
    if (body.parent !== null) {
      kids[body.parent].push(body.id);
    }
    if (body.shared !== null) {
      sharers[body.shared.with].push(body.id);
    }
  }
  const weights = system.bodies.map(() => 0);
  const weigh = (id: number): number => {
    const retinue = kids[id].reduce((sum, kid) => sum + weigh(kid), 0);
    weights[id] = system.bodies[id].physics.mass + retinue;
    return weights[id];
  };
  for (const body of system.bodies) {
    if (body.parent === null) {
      weigh(body.id);
    }
  }
  const families = system.bodies.map((body) => {
    const children = kids[body.id]
      .filter((kid) => system.bodies[kid].shared === null)
      .sort(
        (left, right) => system.bodies[left].physics.orbit - system.bodies[right].physics.orbit,
      );
    let within = body.physics.mass;
    const shares = children.map((child) => {
      const group = sharers[child].reduce((sum, other) => sum + weights[other], weights[child]);
      within += group;
      return group / within;
    });
    return { children, shares };
  });
  const candles = system.bodies.map(({ physics }) => seenGlow(physics.heat) * physics.radius ** 2);
  const tree = { weights, families, sharers, candles };
  trees.set(system.bodies, tree);
  return tree;
}

export function weightOf(system: Sketch, id: number): number {
  return treeOf(system).weights[id];
}

export function swayOf(system: Sketch, id: number): number {
  const { parent, shared } = system.bodies[id];
  if (parent === null) {
    return 0;
  }
  const { children, shares } = treeOf(system).families[parent];
  return shares[children.indexOf(shared === null ? id : shared.with)];
}

export function posesOf(system: Sketch, lead: number, tick: number): Pose[] {
  const { weights, sharers } = treeOf(system);
  const others = sharers[lead];
  if (others.length === 0) {
    return [{ shift: 0, scale: 1, drift: 0, swell: 0 }];
  }
  const whole = others.reduce((sum, id) => sum + weights[id], weights[lead]);
  const steps = others.map((id) => {
    const { ahead, sway, lane, year, phase } = system.bodies[id].shared ?? ALONE;
    const turn = phase + (2 * Math.PI * tick) / year;
    const pace = (2 * Math.PI) / year;
    const sine = Math.sin(turn);
    const cosine = Math.cos(turn);
    const sharp = sway > Math.PI / 2 ? CHASE_SHARP : 0;
    const blunt = Math.sqrt(1 - (sharp * sine) ** 2);
    const wave = sharp > 0 ? Math.asin(sharp * sine) / Math.asin(sharp) : sine;
    const surge = sharp > 0 ? (sharp * cosine) / (blunt * Math.asin(sharp)) : cosine;
    const share = weights[id] / whole;
    return {
      ahead,
      angle: ahead + sway * wave,
      gap: (-lane * cosine) / blunt,
      turning: sway * surge * pace,
      parting: (lane * sine * pace * (1 - sharp ** 2)) / blunt ** 3,
      share,
    };
  });
  const back = steps.reduce((sum, step) => sum + step.share * step.angle, 0);
  const down = steps.reduce((sum, step) => sum + step.share * step.gap, 0);
  const round = steps.reduce((sum, step) => sum + step.share * step.turning, 0);
  const sink = steps.reduce((sum, step) => sum + step.share * step.parting, 0);
  return [
    { shift: -back, scale: 1 - down, drift: -round, swell: -sink },
    ...steps.map((step) => ({
      shift: step.angle - step.ahead - back,
      scale: 1 + step.gap - down,
      drift: step.turning - round,
      swell: step.parting - sink,
    })),
  ];
}

export function poseOf(system: Sketch, id: number, tick: number): Pose {
  const { shared } = system.bodies[id];
  const lead = shared === null ? id : shared.with;
  const at = shared === null ? 0 : 1 + treeOf(system).sharers[lead].indexOf(id);
  return posesOf(system, lead, tick)[at];
}

export function lampsOf(system: Sketch, id: number): Lamp[] {
  const { candles } = treeOf(system);
  const wide = ({ physics }: Body) => physics.orbit * (1 - physics.stretch ** 2) ** 0.25;
  const chain = (from: number) => {
    const line = [from];
    for (let up = system.bodies[from].parent; up !== null; up = system.bodies[up].parent) {
      line.push(up);
    }
    return line.reverse();
  };
  const own = chain(id);
  const lamps: Lamp[] = [];
  for (const source of system.bodies) {
    if (source.id === id || candles[source.id] <= 0) {
      continue;
    }
    const other = chain(source.id);
    let fork = 0;
    while (fork < own.length && fork < other.length && own[fork] === other[fork]) {
      fork += 1;
    }
    const reach = Math.max(
      fork < own.length ? wide(system.bodies[own[fork]]) : 0,
      fork < other.length ? wide(system.bodies[other[fork]]) : 0,
    );
    const seen = candles[source.id] / reach ** 2;
    if (seen >= LAMP_LEAST * SKY_LIGHT) {
      lamps.push({ source: source.id, seen, reach });
    }
  }
  return lamps.sort((left, right) => right.seen - left.seen);
}

export function lampsAt(system: Sketch, id: number, tick: number): Lamp[] {
  const here = positionOf(system, id, tick, true);
  return lampsOf(system, id).map(({ source, seen, reach }) => {
    const there = positionOf(system, source, tick, true);
    const apart = Math.hypot(there.x - here.x, there.y - here.y, there.z - here.z);
    return { source, seen: seen * (reach / apart) ** 2, reach: apart };
  });
}

export function courseOf(body: Body, anomaly: number, real = false, scale = 1): Vector {
  const oval = body.physics.stretch;
  const reach = scale * (real ? body.physics.orbit : body.orbit);
  const along = reach * (Math.cos(anomaly) - oval);
  const across = reach * Math.sqrt(1 - oval ** 2) * Math.sin(anomaly);
  const ahead = along * Math.cos(body.apse) - across * Math.sin(body.apse);
  const aside = along * Math.sin(body.apse) + across * Math.cos(body.apse);
  const flat = -aside * Math.cos(body.slant);
  return {
    x: ahead * Math.cos(body.node) + flat * Math.sin(body.node),
    y: aside * Math.sin(body.slant),
    z: flat * Math.cos(body.node) - ahead * Math.sin(body.node),
  };
}

export function anomalyOf(body: Body, tick: number, shift = 0): number {
  const oval = body.physics.stretch;
  const mean = body.phase + (2 * Math.PI * tick) / body.year + shift;
  let anomaly = mean + oval * Math.sin(mean);
  for (let step = 0; step < KEPLER_STEPS; step++) {
    anomaly -= (anomaly - oval * Math.sin(anomaly) - mean) / (1 - oval * Math.cos(anomaly));
  }
  return anomaly;
}

export function placesOf(system: Sketch, tick: number, real = false): Places {
  const kept = moments.get(system.bodies) ?? [];
  const slot = real ? 1 : 0;
  const known = kept[slot];
  if (known !== undefined && known.tick === tick) {
    return known.places;
  }
  const { families, sharers, weights } = treeOf(system);
  const origin = { x: 0, y: 0, z: 0 };
  const places: Places = {
    at: system.bodies.map(() => origin),
    hub: system.bodies.map(() => origin),
    centre: system.bodies.map(() => origin),
  };
  const settle = (id: number, hub: Vector) => {
    const { children, shares } = families[id];
    let within = hub;
    places.hub[id] = hub;
    for (let index = children.length - 1; index >= 0; index--) {
      const lead = children[index];
      const group = [lead, ...sharers[lead]];
      const poses = posesOf(system, lead, tick);
      const reaches = group.map((member, at) => {
        const body = system.bodies[member];
        const { shift, scale } = poses[at];
        return courseOf(body, anomalyOf(body, tick, shift), real, scale);
      });
      const whole = group.reduce((sum, member) => sum + weights[member], 0);
      const pull = shares[index] / whole;
      const inner = reaches.reduce(
        (sum, reach, at) => ({
          x: sum.x - pull * weights[group[at]] * reach.x,
          y: sum.y - pull * weights[group[at]] * reach.y,
          z: sum.z - pull * weights[group[at]] * reach.z,
        }),
        within,
      );
      for (const [at, member] of group.entries()) {
        const reach = reaches[at];
        places.centre[member] = within;
        settle(member, { x: inner.x + reach.x, y: inner.y + reach.y, z: inner.z + reach.z });
      }
      within = inner;
    }
    places.at[id] = within;
  };
  for (const body of system.bodies) {
    if (body.parent === null) {
      settle(body.id, origin);
    }
  }
  kept[slot] = { tick, places };
  moments.set(system.bodies, kept);
  return places;
}

export function centreOf(system: Sketch, id: number, tick: number, real = false): Vector {
  return placesOf(system, tick, real).centre[id];
}

export function hubOf(system: Sketch, id: number, tick: number, real = false): Vector {
  return placesOf(system, tick, real).hub[id];
}

export function positionOf(system: Sketch, id: number, tick: number, real = false): Vector {
  return placesOf(system, tick, real).at[id];
}

export function heatAt(system: Sketch, id: number, tick: number): number {
  const { heat, coldest, hottest } = system.bodies[id].physics;
  let path = system.bodies[id];
  while (path.parent !== null) {
    const host = system.bodies[path.parent];
    if (host.parent === null || starborn(host.physics)) {
      break;
    }
    path = host;
  }
  const oval = path.physics.stretch;
  if (path.parent === null || oval <= 0 || hottest - coldest <= 0) {
    return heat;
  }
  const even = (1 - oval ** 2) ** 0.25;
  const share = (reach: number) => Math.sqrt(even / reach);
  const { shift } = poseOf(system, path.id, tick);
  const now = share(1 - oval * Math.cos(anomalyOf(path, tick, shift)));
  return now >= 1
    ? heat + ((hottest - heat) * (now - 1)) / (share(1 - oval) - 1)
    : heat - ((heat - coldest) * (1 - now)) / (1 - share(1 + oval));
}

export function poleOf(body: Body): Vector {
  const lean = Math.sin(body.tilt);
  return {
    x: lean * Math.sin(body.swing),
    y: Math.cos(body.tilt),
    z: lean * Math.cos(body.swing),
  };
}

export function midplaneOf(body: Body): Vector {
  return body.midplane === null ? poleOf(body) : poleAt(body.midplane.slant, body.midplane.node);
}

export function planeOf(body: Body): Vector {
  const lean = Math.sin(body.slant);
  return {
    x: lean * Math.sin(body.node),
    y: Math.cos(body.slant),
    z: lean * Math.cos(body.node),
  };
}

export function spinOf(body: Body, tick: number): number {
  return (2 * Math.PI * tick) / body.day;
}
