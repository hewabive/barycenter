import {
  acidShare,
  aliveOf,
  type Body,
  cloudsOf,
  coatedShare,
  coveredShare,
  createRandom,
  cross,
  densityOf,
  EARTH_MASS,
  elevationAt,
  flatOf,
  floodedOf,
  GASES,
  type Gas,
  gravityOf,
  groundFlat,
  HOUR,
  holeRadius,
  lineAt,
  MIDDLES,
  moltenOf,
  normalize,
  type Physics,
  profileAt,
  ROCK_MELT,
  roughOf,
  rustOf,
  SENT_BACK,
  type Shown,
  SKY_LIGHT,
  STAR_LEAST,
  SUN_HEAT,
  SUN_MASS,
  SUN_RADIUS,
  scatter,
  scatterDepth,
  seenGlow,
  shareOf,
  shownLight,
  starSize,
  stirringOf,
  upperAirOf,
  type Vector,
  WEIGHTS,
  type Winter,
  wrapped,
} from "@barycenter/nature";
import { Color } from "three";
import { type Cloud, cloudsOver } from "./clouds.ts";
import { columnOf, sentOf } from "./column.ts";
import { lumaOf, onScreen, shone, shoneOver, WIEN } from "./spectra.ts";

export type Family = "star" | "fluid" | "solid";

interface Fire {
  kelvin: number;
  tint: number;
  grain: number;
  chill: number;
  poles: number;
  regions: number;
  girth: number;
  belt: number;
}

export interface Flame extends Fire {
  lively: number;
  vigor: number;
  cells: number;
  coarse: number;
}

export interface Brew {
  side: -1 | 0 | 1;
  band: number;
  seat: number;
  count: number;
  size: number;
  stretch: number;
  tint: number;
  cover: number;
  wake: number;
  crest: number;
}

export interface Hoop {
  tint: number;
  parts: [from: number, to: number, density: number][];
}

export type Ember = [red: number, green: number, blue: number, bright: number];

export interface Season {
  melt: [night: number, noon: number];
  warm: [night: number, noon: number];
  ember: Ember;
  shown: Shown;
}

interface Garb {
  ember: Ember;
  shown: Shown;
  vents: number;
  zones: number[];
  belts: number[];
  pole: number;
  wisp: number;
  wispy: number;
  first: number;
  width: number;
  narrowing: number;
  cap: number;
  edge: number;
  veins: number;
  stir: number;
  streak: number;
  puff: number;
  eastward: boolean;
  jets: number;
  haze: number;
  air: number;
  brews: Brew[];
}

export interface Giant extends Garb {
  marked: number;
}

export interface Skin {
  palette: number[];
  low: number;
  span: number;
  lift: number;
  snowy: number;
  frosted: number;
  patch: number;
  belted: number;
  cracks: number;
  bump: number;
  shroud: number;
  streaks: number;
  fog: number;
  veil: number[];
  ember: Ember;
  shown: Shown;
  melt: [night: number, noon: number];
  lump: [depth: number, along: number, up: number, across: number];
}

export const WAVES = [0.61, 0.55, 0.465];
const SCATTER_SEEN = [0.525, 1.02, 2.4];
const SMOG_DEPTH = 3;
const ACID_DEPTH = 3;
const DARK: Ember = [0, 0, 0, 0];
const UNLIT: Shown = { lamps: [], sky: 0, glow: 0 };
export const EMBER_HUE = [500, 0.8, 1400];
const ALKALI_BLUE = 0.28;
const LAVA_GAIN = 1.6;
const ALKALI = [1200, 1600];
const MELT_SPAN = [ROCK_MELT - 100, ROCK_MELT + 400];
const NIGHT_SHARE = 0.35;
const LAVA_MOST = 2600;
export const LAVA_HUE = 2080;
export const GLOW_STEEP = WIEN / 0.6;
const GLOW_WASHED = 0.7;
const GLINT_SHARP = 40;
const DISC_STEPS = 16;
const LUMP_DEPTH = 0.2;
const ICE_EDGE = 0.045;
export const ICE_JITTER = 0.05 / ICE_EDGE;

function smooth(from: number, to: number, value: number): number {
  const share = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return share * share * (3 - 2 * share);
}

function tone(from: number, to: number, share: number): number {
  return new Color(from).lerp(new Color(to), share).getHex();
}

function varied(shade: number, turn: number, vivid: number, bright: number): number {
  const color = new Color(shade);
  const parts = { h: 0, s: 0, l: 0 };
  color.getHSL(parts);
  const hue = (((parts.h + turn) % 1) + 1) % 1;
  return color.setHSL(hue, Math.min(1, parts.s * vivid), Math.min(1, parts.l * bright)).getHex();
}

export function familyOf(physics: Physics): Family {
  return physics.mass >= STAR_LEAST ? "star" : wrapped(physics) ? "fluid" : "solid";
}

export function shiningOf(physics: Physics): number {
  return physics.radiant ?? physics.heat;
}

export function emberOf(kelvin: number, tinge = 0, most = EMBER_HUE[2]): [number, number, number] {
  const hue = Math.max(EMBER_HUE[0], Math.min(EMBER_HUE[1] * kelvin, most));
  const red = shone(WAVES[0], hue);
  const green = (shone(WAVES[1], hue) / red) * (1 - 0.5 * tinge);
  const blue = shone(WAVES[2], hue) / red;
  return [1, green, blue + tinge * (ALKALI_BLUE - blue)];
}

function warmOf(physics: Physics, heat: number): [night: number, noon: number] {
  const even = smooth(4, 6, skinShares(physics).pressure);
  return [
    heat * (NIGHT_SHARE + (1 - NIGHT_SHARE) * even),
    heat * (Math.SQRT2 + (1 - Math.SQRT2) * even),
  ];
}

function groundGlow(noon: number): number {
  return Math.min(LAVA_MOST, noon);
}

function washedOut(noon: number, seen: number[]): number {
  const lamp = Math.max(0, ...seen);
  if (noon >= ROCK_MELT || lamp <= 0) {
    return 1;
  }
  const lit = lamp / (lamp + seenGlow(noon));
  return Math.exp(GLOW_WASHED * lit * GLOW_STEEP * (1 / ROCK_MELT - 1 / noon));
}

export function glowShare([night, noon]: [night: number, noon: number]): number {
  let sum = 0;
  for (let step = 0; step < DISC_STEPS; step++) {
    const facing = ((step + 0.5) / DISC_STEPS) ** 0.125;
    const heat = Math.max(1, night + (noon - night) * facing);
    sum += Math.exp(GLOW_STEEP * (1 / Math.max(1, noon) - 1 / heat)) / DISC_STEPS;
  }
  return sum;
}

export function shownOf(physics: Physics, seen: number[], heat = physics.heat, spare = 0): Shown {
  const glowing = familyOf(physics) === "fluid" ? heat : groundGlow(warmOf(physics, heat)[1]);
  return shownLight(seen, glowing, spare);
}

export function seasonOf(body: Body, seen: number[], heat: number, spare = 0): Season {
  const { physics } = body;
  const shown = shownOf(physics, seen, heat, spare);
  if (familyOf(physics) === "fluid") {
    const tinge = 0.8 * (1 - smooth(ALKALI[0], ALKALI[1], heat));
    return { melt: [0, 0], warm: [0, 0], ember: [...emberOf(heat, tinge), shown.glow], shown };
  }
  const warm = warmOf(physics, heat);
  const glowing = groundGlow(warm[1]);
  if (shown.glow <= 0) {
    return { melt: [0, 0], warm, ember: DARK, shown };
  }
  const melted = (warmth: number) => (warmth - MELT_SPAN[0]) / (MELT_SPAN[1] - MELT_SPAN[0]);
  const molten = moltenOf({ ...physics, heat }) > 0;
  return {
    melt: molten ? [melted(warm[0]), melted(warm[1])] : [0, 0],
    warm,
    ember: [...emberOf(glowing, 0, LAVA_HUE), LAVA_GAIN * shown.glow * washedOut(warm[1], seen)],
    shown,
  };
}

const WHITE_HEAT = 6504;
const WHITE_KEPT = 0.5;

export function lightOf(kelvin: number): Color {
  const [red, green, blue] = WAVES.map(
    (wave) => shoneOver(wave, WAVES[0], kelvin) / shoneOver(wave, WAVES[0], WHITE_HEAT),
  );
  return new Color(red, green, blue).lerp(new Color(1, 1, 1), 1 - WHITE_KEPT);
}

export function balanced(shade: Color): Color {
  return shade.clone().multiplyScalar(1 / lumaOf(shade.toArray()));
}

export const glowOf = (heat: number): Color =>
  balanced(lightOf(heat)).multiplyScalar(seenGlow(heat) / Math.PI);

export function measuredOf(body: Body, seen: number[], heat: number, spare = 0): Season {
  const { physics } = body;
  const season = seasonOf(body, seen, heat, spare);
  const fluid = familyOf(physics) === "fluid";
  const glowing = fluid ? heat : season.warm[1];
  const [red, green, blue] =
    fluid || season.ember[3] > 0 ? season.ember : emberOf(glowing, 0, LAVA_HUE);
  const glow = seenGlow(glowing) / Math.PI;
  return {
    ...season,
    ember: [red, green, blue, glow / lumaOf([red, green, blue])],
    shown: {
      lamps: seen.map((light) => light / Math.PI),
      sky: (SKY_LIGHT + spare) / Math.PI,
      glow,
    },
  };
}

export function mirrorOf(wide: number): number {
  const waves = (2 * Math.LN2) / GLINT_SHARP;
  return (2 * Math.LN2) / (waves + wide ** 2);
}

export function flatnessOf(physics: Physics): number {
  if (holeOf(physics)) {
    return 0;
  }
  const flat = flatOf(physics);
  if (familyOf(physics) === "fluid") {
    return flat;
  }
  return groundFlat(physics);
}

const FRINGE_THIN = [1e-5, 0.1];
const FRINGE_DEEP = 5;
export const FRINGE_FAINT = 0.001;

export const levelOf = (thin: number) => Math.sqrt(Math.PI / (2 * thin));

export interface Fringe {
  thin: number;
  depth: number;
  top: number;
}

export function fringeOf(physics: Physics, air: number): Fringe {
  const thin = Math.max(
    FRINGE_THIN[0],
    Math.min(FRINGE_THIN[1], upperAirOf(physics).scale / physics.radius),
  );
  const depth = Math.max(FRINGE_DEEP, 2 * air * levelOf(thin));
  return { thin, depth, top: thin * Math.log(depth / FRINGE_FAINT) };
}

const ROSSBY_QUIET = 3;
const ROSSBY_SATURATED = 0.13;
export const SUN_CELLS = 500;
const CELL_HEAT = 1.3;
export const DENSE_STAR = 1e7;
export const SHADOW = 2.6;
const SWOLLEN = [1.3, 3];
const COARSE_GRAIN = 1.5;
const COARSE_MOST = 2;

const FLAMES: Fire[] = [
  {
    kelvin: 2600,
    tint: 0xff5a1e,
    grain: 0.026,
    chill: 0.85,
    poles: 0,
    regions: 16,
    girth: 0.011,
    belt: 1.2,
  },
  {
    kelvin: 3400,
    tint: 0xff6f2c,
    grain: 0.04,
    chill: 0.8,
    poles: 0,
    regions: 16,
    girth: 0.0105,
    belt: 1.1,
  },
  {
    kelvin: 4700,
    tint: 0xff9545,
    grain: 0.07,
    chill: 0.62,
    poles: 0,
    regions: 16,
    girth: 0.0095,
    belt: 0.7,
  },
  {
    kelvin: 5800,
    tint: 0xffb663,
    grain: 0.09,
    chill: 0.58,
    poles: 0,
    regions: 16,
    girth: 0.0085,
    belt: 0.55,
  },
  { kelvin: 8200, tint: 0xccdeff, grain: 0, chill: 1, poles: 0.2, regions: 0, girth: 0, belt: 0 },
  { kelvin: 11000, tint: 0xb4c8ff, grain: 0, chill: 1, poles: 0.25, regions: 0, girth: 0, belt: 0 },
  { kelvin: 20000, tint: 0xa6bcff, grain: 0, chill: 1, poles: 0.25, regions: 0, girth: 0, belt: 0 },
  { kelvin: 40000, tint: 0x9bb1ff, grain: 0, chill: 1, poles: 0.25, regions: 0, girth: 0, belt: 0 },
];

export function holeOf(physics: Physics): boolean {
  return physics.mass >= STAR_LEAST && physics.radius < 1.5 * holeRadius(physics.mass);
}

function denseOf(physics: Physics): boolean {
  return densityOf(physics.mass, physics.radius) > DENSE_STAR;
}

export function livelyOf(physics: Physics): number {
  if (denseOf(physics)) {
    return 0;
  }
  const rossby = physics.day / stirringOf(physics);
  const share = Math.log(ROSSBY_QUIET / rossby) / Math.log(ROSSBY_QUIET / ROSSBY_SATURATED);
  return Math.max(0, Math.min(1, share));
}

export function cellsOf(physics: Physics): number {
  const gravity = physics.mass / SUN_MASS / (physics.radius / SUN_RADIUS) ** 2;
  const width = (physics.heat / SUN_HEAT) ** CELL_HEAT / gravity / (physics.radius / SUN_RADIUS);
  return SUN_CELLS / width;
}

function flamesAt(heat: number) {
  const kelvin = Math.max(FLAMES[0].kelvin, Math.min(FLAMES[FLAMES.length - 1].kelvin, heat));
  const next = Math.max(
    1,
    FLAMES.findIndex((flame) => flame.kelvin >= kelvin),
  );
  const cool = FLAMES[next - 1];
  const hot = FLAMES[next];
  const share = (kelvin - cool.kelvin) / (hot.kelvin - cool.kelvin);
  return { kelvin, cool, hot, share, tint: tone(cool.tint, hot.tint, share) };
}

export const flameTint = (heat: number): number => flamesAt(heat).tint;

export function flameOf(star: Body): Flame {
  const { kelvin, cool, hot, share, tint } = flamesAt(star.physics.heat);
  const mix = (from: number, to: number) => from + (to - from) * share;
  const cells = cellsOf(star.physics);
  const dense = denseOf(star.physics);
  const size = starSize(star.physics);
  const coarse = Math.max(0, Math.min(COARSE_MOST, Math.log10(SUN_CELLS / cells)));
  return {
    kelvin,
    tint,
    grain: dense ? 0 : mix(cool.grain, hot.grain) * (1 + COARSE_GRAIN * coarse),
    chill: mix(cool.chill, hot.chill),
    poles: dense ? 0 : mix(cool.poles, hot.poles) * (1 - smooth(SWOLLEN[0], SWOLLEN[1], size)),
    regions: dense ? 0 : Math.round(mix(cool.regions, hot.regions)),
    girth: mix(cool.girth, hot.girth),
    belt: mix(cool.belt, hot.belt),
    lively: livelyOf(star.physics),
    vigor: star.physics.vigor,
    cells,
    coarse: dense ? 0 : coarse / COARSE_MOST,
  };
}

function brew(given: Partial<Brew> & Pick<Brew, "band" | "size" | "tint">): Brew {
  return { side: -1, seat: 0, count: 1, stretch: 1.3, cover: 0.9, wake: 0, crest: 0, ...given };
}

const JOVIAN: Garb = {
  ember: DARK,
  shown: UNLIT,
  vents: 0.4,
  zones: [0xefe6d2, 0xe3d2b0, 0xd9c8a8, 0xe8dcc0],
  belts: [0x9a6a4a, 0x7a4b35, 0xa87a52, 0x86705e],
  pole: 0x7f7669,
  wisp: 0x6b7480,
  wispy: 0.75,
  first: 0.13,
  width: 0.15,
  narrowing: 0.82,
  cap: 0.95,
  edge: 0.008,
  veins: 0.13,
  stir: 0.8,
  streak: 0.5,
  puff: 0.35,
  eastward: true,
  jets: 1,
  haze: 0xbfae95,
  air: 0.07,
  brews: [
    brew({ band: 2, seat: -0.75, size: 0.6, stretch: 1.6, tint: 0xb5694e, cover: 0.95, wake: 1 }),
    brew({ band: 4, count: 4, size: 0.3, stretch: 1.2, tint: 0xf3ead8 }),
    brew({ band: 3, seat: 0.2, size: 0.34, stretch: 1.4, tint: 0xe2b99a }),
    brew({
      side: 1,
      band: 1,
      seat: 0.45,
      count: 2,
      size: 0.14,
      stretch: 2.6,
      tint: 0x5a3524,
      cover: 0.85,
    }),
  ],
};

const SATURNIAN: Garb = {
  ember: DARK,
  shown: UNLIT,
  vents: 0.4,
  zones: [0xf5e0a8, 0xf0d590, 0xf7e7ba],
  belts: [0xdcb872, 0xcfa35c, 0xe3c483, 0xc9a868],
  pole: 0x8f9c9e,
  wisp: 0x6b7480,
  wispy: 0,
  first: 0.16,
  width: 0.12,
  narrowing: 0.92,
  cap: 1.15,
  edge: 0.02,
  veins: 0.09,
  stir: 0.3,
  streak: 0.2,
  puff: 0.1,
  eastward: true,
  jets: 0.8,
  haze: 0xd9c79a,
  air: 0.1,
  brews: [
    brew({ side: 1, band: 3, size: 0.3, stretch: 1.5, tint: 0xf4ecd6, cover: 0.7, wake: 0.6 }),
    brew({ band: 4, count: 2, size: 0.25, tint: 0xefe2bd, cover: 0.6 }),
  ],
};

const NEPTUNIAN: Garb = {
  ember: DARK,
  shown: UNLIT,
  vents: 0.4,
  zones: [0x3f6fd0, 0x4a7bd8, 0x3a66c4],
  belts: [0x2f58b8, 0x2a4fa8, 0x3560bc],
  pole: 0x2c4f9c,
  wisp: 0x6b7480,
  wispy: 0,
  first: 0.3,
  width: 0.24,
  narrowing: 0.95,
  cap: 1.2,
  edge: 0.05,
  veins: 0.05,
  stir: 0.2,
  streak: 0.2,
  puff: 0.12,
  eastward: false,
  jets: 0,
  haze: 0x5a8cf0,
  air: 0.25,
  brews: [
    brew({ band: 1, seat: 0.2, size: 0.42, stretch: 1.8, tint: 0x1c3476, cover: 0.85, crest: 1 }),
    brew({ side: 1, band: 2, size: 0.16, stretch: 1.5, tint: 0x1f3a80, cover: 0.8, crest: 0.8 }),
    brew({ side: 0, band: 1, seat: -0.4, count: 3, size: 0.045, stretch: 6, tint: 0xe8f1ff }),
  ],
};

const URANIAN: Garb = {
  ember: DARK,
  shown: UNLIT,
  vents: 0.4,
  zones: [0xa0dbe8, 0xaae2ea, 0x9cd6e6],
  belts: [0x93cfe0, 0x98d3e2, 0x8fcbdc],
  pole: 0xc2eef0,
  wisp: 0x6b7480,
  wispy: 0,
  first: 0.35,
  width: 0.25,
  narrowing: 0.95,
  cap: 0.85,
  edge: 0.08,
  veins: 0.02,
  stir: 0.15,
  streak: 0.08,
  puff: 0.1,
  eastward: false,
  jets: 0,
  haze: 0xb9ecec,
  air: 0.25,
  brews: [brew({ side: 1, band: 2, count: 2, size: 0.05, stretch: 4, tint: 0xf2ffff, cover: 0.6 })],
};

const WATERY: Garb = {
  ember: DARK,
  shown: UNLIT,
  vents: 0.4,
  zones: [0xf2f4f6, 0xe6ecf2, 0xf7f3ea],
  belts: [0xb9c4d2, 0xa6b6c8, 0xcfc8ba, 0x9fb0c4],
  pole: 0x9fb2c8,
  wisp: 0x6b7480,
  wispy: 0,
  first: 0.15,
  width: 0.16,
  narrowing: 0.88,
  cap: 1,
  edge: 0.015,
  veins: 0.08,
  stir: 0.6,
  streak: 0.35,
  puff: 0.5,
  eastward: true,
  jets: 0.9,
  haze: 0xcfe0ff,
  air: 0.14,
  brews: [
    brew({ band: 3, count: 3, size: 0.3, tint: 0xffffff, cover: 0.8 }),
    brew({ side: 1, band: 2, size: 0.4, stretch: 1.5, tint: 0x8fa3ba, cover: 0.8, wake: 0.7 }),
  ],
};

const CLEAR: Garb = {
  ember: DARK,
  shown: UNLIT,
  vents: 0.4,
  zones: [0x3d6fb8, 0x4478c0, 0x3a68ae],
  belts: [0x335fa6, 0x2f589c, 0x3964aa],
  pole: 0x2b4f90,
  wisp: 0x6b7480,
  wispy: 0,
  first: 0.3,
  width: 0.26,
  narrowing: 0.95,
  cap: 1.2,
  edge: 0.07,
  veins: 0.03,
  stir: 0.12,
  streak: 0.1,
  puff: 0.03,
  eastward: true,
  jets: 0,
  haze: 0x6f9cf0,
  air: 0.3,
  brews: [],
};

const SCORCHED: Garb = {
  ember: DARK,
  shown: UNLIT,
  vents: 0.4,
  zones: [0x2a2f3c, 0x343846, 0x262b38],
  belts: [0x1c1f2a, 0x221f24, 0x1a1d28],
  pole: 0x15171f,
  wisp: 0x6b7480,
  wispy: 0,
  first: 0.25,
  width: 0.22,
  narrowing: 0.92,
  cap: 1.2,
  edge: 0.04,
  veins: 0.06,
  stir: 0.5,
  streak: 0.4,
  puff: 0.1,
  eastward: true,
  jets: 0.6,
  haze: 0x4a5a80,
  air: 0.15,
  brews: [],
};

const DUSTY: Garb = {
  ember: DARK,
  shown: UNLIT,
  vents: 0.4,
  zones: [0x5a4038, 0x4c3832, 0x64483a],
  belts: [0x2c1c1a, 0x341f1a, 0x261a1c, 0x3a2620],
  pole: 0x241a1a,
  wisp: 0x6b7480,
  wispy: 0,
  first: 0.14,
  width: 0.13,
  narrowing: 0.9,
  cap: 1.15,
  edge: 0.03,
  veins: 0.1,
  stir: 0.55,
  streak: 0.5,
  puff: 0.5,
  eastward: true,
  jets: 0.8,
  haze: 0x6a4038,
  air: 0.1,
  brews: [
    brew({ band: 2, count: 3, size: 0.4, stretch: 1.8, tint: 0x1a1214, cover: 0.8 }),
    brew({ side: 1, band: 3, count: 2, size: 0.35, stretch: 1.5, tint: 0x6a4a3a, cover: 0.7 }),
  ],
};

const SOIL_AIR = [1, 2.5];

export const airlessOf = ({ air }: Physics) =>
  1 - smooth(SOIL_AIR[0], SOIL_AIR[1], Math.log10(Math.max(air, 1e-9)));

const VEIL = 0xc9d6e2;

function veiled(giant: Garb, share: number): Garb {
  if (share <= 0) {
    return giant;
  }
  const shades = [...giant.zones, ...giant.belts].map((shade) => new Color(shade));
  const mean = shades
    .reduce((sum, shade) => sum.add(shade), new Color(0))
    .multiplyScalar(1 / shades.length)
    .lerp(new Color(VEIL), 0.45);
  const calm = (shade: number) => new Color(shade).lerp(mean, 0.85 * share).getHex();
  return {
    ...giant,
    zones: giant.zones.map(calm),
    belts: giant.belts.map(calm),
    pole: calm(giant.pole),
    wispy: giant.wispy * (1 - share),
    edge: giant.edge * (1 + 3 * share),
    veins: giant.veins * (1 - 0.7 * share),
    stir: giant.stir * (1 - 0.6 * share),
    streak: giant.streak * (1 - 0.6 * share),
    puff: giant.puff * (1 - 0.5 * share),
    haze: tone(giant.haze, VEIL, 0.5 * share),
    air: giant.air + 0.15 * share,
    brews: giant.brews.map((given) => ({ ...given, cover: given.cover * (1 - share) })),
  };
}

function blended(from: Garb, to: Garb, share: number): Garb {
  if (share <= 0) {
    return from;
  }
  if (share >= 1) {
    return to;
  }
  const mix = (left: number, right: number) => left + (right - left) * share;
  const tones = (left: number[], right: number[]) =>
    Array.from({ length: Math.max(left.length, right.length) }, (_, index) =>
      tone(left[index % left.length], right[index % right.length], share),
    );
  const lead = share < 0.5 ? from : to;
  const fade = Math.abs(1 - 2 * share);
  return {
    ember: lead.ember,
    shown: UNLIT,
    vents: mix(from.vents, to.vents),
    zones: tones(from.zones, to.zones),
    belts: tones(from.belts, to.belts),
    pole: tone(from.pole, to.pole, share),
    wisp: lead.wisp,
    wispy: mix(from.wispy, to.wispy),
    first: mix(from.first, to.first),
    width: mix(from.width, to.width),
    narrowing: mix(from.narrowing, to.narrowing),
    cap: mix(from.cap, to.cap),
    edge: mix(from.edge, to.edge),
    veins: mix(from.veins, to.veins),
    stir: mix(from.stir, to.stir),
    streak: mix(from.streak, to.streak),
    puff: mix(from.puff, to.puff),
    eastward: lead.eastward,
    jets: mix(from.jets, to.jets),
    haze: tone(from.haze, to.haze, share),
    air: mix(from.air, to.air),
    brews: lead.brews.map((given) => ({
      ...given,
      cover: given.cover * fade,
      size: given.size * (0.5 + 0.5 * fade),
    })),
  };
}

function giantShares(physics: Physics) {
  const weight = Math.log(physics.mass / EARTH_MASS);
  return {
    heavy: smooth(Math.log(110), Math.log(280), weight),
    light: Math.max(
      1 - smooth(Math.log(25), Math.log(80), weight),
      0.8 * (1 - smooth(45, 70, physics.heat)),
    ),
    lively: physics.vigor,
    mild: smooth(140, 200, physics.heat),
    warm: smooth(330, 450, physics.heat),
    hot: smooth(800, 1100, physics.heat),
    dusty: smooth(1250, 1500, physics.heat),
    bare: smooth(2100, 2500, physics.heat),
    thin: 1 - smooth(Math.log(0.004), Math.log(0.08), Math.log(Math.max(physics.gas, 1e-9))),
  };
}

export function giantOf(body: Body, seen: number[], spare = 0): Giant {
  const { physics } = body;
  const season = seasonOf(body, seen, physics.heat, spare);
  const shares = giantShares(physics);
  const heavy = blended(SATURNIAN, JOVIAN, shares.heavy);
  const cold = blended(heavy, blended(URANIAN, NEPTUNIAN, shares.lively), shares.light);
  const mild = blended(cold, WATERY, shares.mild);
  const warm = blended(mild, CLEAR, shares.warm);
  const hot = blended(warm, SCORCHED, shares.hot);
  const giant = veiled(blended(hot, DUSTY, shares.dusty), shares.thin);
  const random = createRandom(body.seed + 83);
  const turn = 0.03 * (2 * random.next() - 1);
  const vivid = 0.8 + 0.4 * random.next();
  const shift = (shade: number) => varied(shade, turn, vivid, 1);
  const pace = Math.max(0.75, Math.min(1.35, Math.sqrt(physics.day / (12 * HOUR))));
  return {
    ...giant,
    ember: season.ember,
    shown: season.shown,
    vents: 0.35 + 0.5 * shares.bare,
    zones: giant.zones.map(shift),
    belts: giant.belts.map(shift),
    pole: shift(giant.pole),
    width: giant.width * pace,
    stir: giant.stir * (0.6 + 0.8 * physics.vigor) * (1 - 0.6 * shares.bare),
    streak: giant.streak * (0.7 + 0.6 * physics.vigor),
    marked: 1,
  };
}

const lumaIn = (shade: number) => lumaOf(new Color(shade).toArray());

export function meanOf({ zones, belts }: Giant): Color {
  const shades = [...zones, ...belts];
  return shades.reduce(
    (sum, shade) => sum.add(new Color(shade).multiplyScalar(1 / shades.length)),
    new Color(0, 0, 0),
  );
}

export function reckonedOf(giant: Giant, physics: Physics): Giant {
  const kept = giantShares(physics).bare;
  if (kept >= 1) {
    return giant;
  }
  const column = columnOf(physics);
  const brightest = Math.max(...giant.zones.map(lumaIn));
  const reckoned = (shade: number, lifted = 0) => {
    const cover = Math.min(1, lumaIn(shade) / brightest);
    const sent = onScreen(sentOf(column, cover, lifted));
    const [red, green, blue] = sent.map((share) => Math.max(0, Math.min(1, share)));
    return new Color(red, green, blue).lerp(new Color(shade), kept).getHex();
  };
  const zones = giant.zones.map((shade) => reckoned(shade));
  const belts = giant.belts.map((shade) => reckoned(shade));
  const unlike = (shades: number[], from: number) =>
    Math.max(...shades.map((shade) => Math.abs(lumaIn(shade) / from - 1)));
  const drawn = lumaOf(meanOf(giant).toArray());
  const told = lumaOf(meanOf({ ...giant, zones, belts }).toArray());
  const marked = Math.min(
    1,
    unlike([...zones, ...belts], told) / unlike([...giant.zones, ...giant.belts], drawn),
  );
  return {
    ...giant,
    zones,
    belts,
    marked,
    pole: reckoned(giant.pole),
    wisp: reckoned(giant.wisp),
    veins: giant.veins * marked,
    streak: giant.streak * marked,
    puff: giant.puff * marked,
    brews: giant.brews.map((given) => {
      const tint = reckoned(given.tint, Math.max(0, 1 - brightest / lumaIn(given.tint)));
      const seen = unlike([tint], told) / unlike([given.tint], drawn);
      return { ...given, tint, cover: given.cover * Math.min(1, seen) };
    }),
  };
}

const DUST = 0x6b6258;
const FROST = 0xe9e1d0;
const HOOP_BROAD = 0.5;
const HOOP_LEAST = 0.06;

export function hoopOf(body: Body): Hoop | null {
  const { disks, radius } = body.physics;
  const ring = disks.find((disk) => disk.lasts > 0);
  if (familyOf(body.physics) === "star" || ring === undefined) {
    return null;
  }
  const random = createRandom(body.seed + 97);
  const loose = createRandom(body.seed + 98);
  const from = ring.inner / radius;
  const to = ring.outer / radius;
  const span = to - from;
  const kept = Math.max(HOOP_LEAST, Math.min(1, (ring.depth / HOOP_BROAD) ** 0.5));
  const count = 3 + Math.floor(3 * random.next());
  const shares = Array.from({ length: count }, () => 0.4 + random.next());
  const whole = shares.reduce((sum, share) => sum + share, 0);
  const chief = 1 + Math.floor((count - 1) * random.next());
  const parts: Hoop["parts"] = [];
  let at = from;
  shares.forEach((share, index) => {
    const width = (span * share) / whole;
    const gap = index === count - 1 ? 0 : width * 0.12 * random.next() ** 2;
    const dense =
      index === chief ? 1 : index === 0 ? 0.15 + 0.2 * random.next() : 0.3 + 0.5 * random.next();
    const band = (width - gap) * kept;
    const inset = (width - gap - band) * loose.next();
    parts.push([at + inset, at + inset + band, (ring.depth * dense) / kept]);
    at += width;
  });
  return { tint: tone(DUST, FROST, ring.ice), parts };
}

const BARREN: Skin = {
  palette: [0, 0, 0x3c3a39, 0x565351, 0x77736e, 0xa9a49c, 0xe6e2da, 0x4a4846, 0],
  low: -0.5,
  span: 1,
  lift: 0,
  snowy: 0,
  frosted: 1,
  patch: 0.45,
  belted: 0,
  cracks: 0,
  bump: 0.1,
  shroud: 0,
  streaks: 0,
  fog: 0xffffff,
  veil: [0, 0, 0],
  ember: DARK,
  shown: UNLIT,
  melt: [0, 0],
  lump: [0, 1, 1, 1],
};

const CHARRED: Skin = {
  ...BARREN,
  palette: [0, 0, 0x1c1a19, 0x2b2625, 0x3a322e, 0x54453c, 0xe6e2da, 0x141211, 0],
};

const DESERT: Skin = {
  palette: [0, 0, 0x4a2f24, 0x9a5230, 0xc48a55, 0xdcb98a, 0xe6e2da, 0x6a3f2c, 0],
  low: -0.417,
  span: 0.83,
  lift: 0,
  snowy: 0,
  frosted: 1,
  patch: 0.3,
  belted: 0,
  cracks: 0,
  bump: 0.08,
  shroud: 0,
  streaks: 0,
  fog: 0xffffff,
  veil: [0, 0, 0],
  ember: DARK,
  shown: UNLIT,
  melt: [0, 0],
  lump: [0, 1, 1, 1],
};

const SEA: Skin = {
  palette: [0x081a2c, 0x173d58, 0x6b5a48, 0x8a7458, 0x9a8468, 0x7d6a5a, 0xdfe3e6, 0xb09a70, 0],
  low: 0,
  span: 0.5,
  lift: 0.06 / ICE_EDGE,
  snowy: 1,
  frosted: 1,
  patch: 0.5,
  belted: 1,
  cracks: 0,
  bump: 0.07,
  shroud: 0,
  streaks: 0,
  fog: 0xffffff,
  veil: [0, 0, 0],
  ember: DARK,
  shown: UNLIT,
  melt: [0, 0],
  lump: [0, 1, 1, 1],
};

const LIVING: Skin = {
  ...SEA,
  palette: [0x081a2c, 0x173d58, 0x4f6b45, 0x72804f, 0x97855f, 0x7d6a5a, 0xdfe3e6, 0xa59a66, 0],
  patch: 0.75,
};

const ICE: Skin = {
  palette: [
    SEA.palette[0],
    SEA.palette[1],
    0xa4bdcd,
    0xccdce5,
    0xe8f1f5,
    0xe8f1f5,
    0xf4f8fa,
    0x8a5a44,
    0x3f6a8c,
  ],
  low: -0.5,
  span: 1,
  lift: 0,
  snowy: 0,
  frosted: 0,
  patch: 0,
  belted: 0,
  cracks: 0.45,
  bump: 0.035,
  shroud: 0,
  streaks: 0,
  fog: 0xffffff,
  veil: [0, 0, 0],
  ember: DARK,
  shown: UNLIT,
  melt: [0, 0],
  lump: [0, 1, 1, 1],
};

const DEEP_STEAM = [0.038, 0.107, 0.498];
const DEEP_OXYGEN = [0.177, 0.443, 0.696];
const SMOG_SHADE = [0.69, 0.38, 0.1];
const ACID_SHADE = [0.9, 0.87, 0.81];
const DECK_WHITE = 0.9;

function merged(from: Skin, to: Skin, share: number): Skin {
  if (share <= 0) {
    return from;
  }
  if (share >= 1) {
    return to;
  }
  const mix = (left: number, right: number) => left + (right - left) * share;
  return {
    palette: from.palette.map((shade, index) => tone(shade, to.palette[index], share)),
    low: mix(from.low, to.low),
    span: mix(from.span, to.span),
    lift: mix(from.lift, to.lift),
    snowy: mix(from.snowy, to.snowy),
    frosted: mix(from.frosted, to.frosted),
    patch: mix(from.patch, to.patch),
    belted: mix(from.belted, to.belted),
    cracks: mix(from.cracks, to.cracks),
    bump: mix(from.bump, to.bump),
    shroud: mix(from.shroud, to.shroud),
    streaks: mix(from.streaks, to.streaks),
    fog: tone(from.fog, to.fog, share),
    veil: from.veil,
    ember: from.ember,
    shown: from.shown,
    melt: from.melt,
    lump: from.lump,
  };
}

function ground(skin: Skin, change: (shade: number) => number): Skin {
  return {
    ...skin,
    palette: skin.palette.map((shade, index) =>
      (index >= 2 && index <= 5) || index === 7 ? change(shade) : shade,
    ),
  };
}

const NO_SPAN = 3;
const SOFT_LEAST = 1e-6;
const RIM_POINTS = 384;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const RIM_HEIGHT = 1.5;
const RIM_STEPS = 20;

type Quad = [number, number, number, number];

export interface Layer {
  gas: Gas;
  edges: number[];
  store: number;
  tone: number;
  liquid: boolean;
  cover: number;
  coat: number;
}

const LAID_TONES: Record<Gas, [ice: number, liquid: number]> = {
  hydrogen: [0xf4f6f8, 0x10161c],
  helium: [0xf4f6f8, 0x10161c],
  methane: [0xefe6e2, 0x16120e],
  ammonia: [0xf2f0e8, 0x181b1c],
  water: [0xf4f8fa, 0x081a2c],
  nitrogen: [0xf2ede4, 0x0e1622],
  oxygen: [0xc4d8f2, 0x1c3150],
  "carbon dioxide": [0xf6f6f4, 0x121820],
};

const DEPTH_SAMPLES = 512;
const CLOUD_HIDDEN = 3;

const LAID_ORDER: Gas[] = [
  "water",
  "ammonia",
  "carbon dioxide",
  "methane",
  "oxygen",
  "nitrogen",
  "helium",
  "hydrogen",
];

export function depthsOf(body: Body, count: number): number[] {
  const heights = scatter(DEPTH_SAMPLES, createRandom(body.seed + 73))
    .map((at) => elevationAt(body.seed, body.relief, at) - (body.relief.sea ?? 0))
    .sort((one, other) => one - other);
  return Array.from(
    { length: count },
    (_, step) => heights[Math.round((step / (count - 1)) * (heights.length - 1))],
  );
}

const LAID_LEAST = 1e-3;
const LAID_TOUCHED = 0.5 * LAID_LEAST;
const LAID_ROUNDED = 1.001;

const traced = ({ spans, cover }: { spans: number[]; cover: number }) => {
  const under = WEIGHTS.reduce(
    (sum, weight, band) => sum + (coveredShare(spans, band) > LAID_TOUCHED ? weight : 0),
    0,
  );
  return under === 0 || cover <= LAID_ROUNDED * LAID_LEAST * under;
};

export function layersOf(physics: Physics, room: number): Layer[] {
  const stores = physics.bands === undefined || wrapped(physics) ? [] : physics.bands.stores;
  return stores
    .map((store, at) => ({ store, at }))
    .filter(({ store }) => store.phase !== "clathrate" && store.cover > 0 && store.spans.length > 1)
    .filter(({ store }) => store.phase === "liquid" || !traced(store))
    .sort((one, other) => other.store.cover - one.store.cover)
    .slice(0, room)
    .sort((one, other) => LAID_ORDER.indexOf(one.store.gas) - LAID_ORDER.indexOf(other.store.gas))
    .map(({ store, at }) => ({
      gas: store.gas,
      edges: outerOf(store.spans),
      store: at,
      tone: LAID_TONES[store.gas][store.phase === "liquid" ? 1 : 0],
      liquid: store.phase === "liquid",
      cover: store.cover,
      coat: store.phase === "liquid" ? 1 : coatedShare(store.gas, store.column / store.cover),
    }));
}

function openLit({ bands }: Physics): number {
  if (bands === undefined) {
    return 0;
  }
  let lit = 0;
  let open = 0;
  WEIGHTS.forEach((weight, band) => {
    const line = MIDDLES[band];
    const light = weight * (bands.facing ? Math.max(0, line) : Math.sqrt(1 - line ** 2));
    lit += light;
    open += light * (1 - coveredShare(bands.edges, band));
  });
  return open / lit;
}

export type Spells = NonNullable<Winter["spells"]>;

export interface Rime {
  sea: number[];
  land: number[];
  winter: [sea: number, land: number][];
  spells: Spells | null;
  thaw: [from: number, to: number];
  facing: boolean;
  afloat: number;
  share: number;
}

function thawOf(winter: [number, number][]): [from: number, to: number] {
  let best: [number, number] = [0, -1];
  let start = -1;
  const seasonal = (share: number) => share > 0 && share < 1;
  winter.forEach(([sea, land], band) => {
    if (seasonal(sea) || seasonal(land)) {
      start = -1;
      return;
    }
    start = start < 0 ? band : start;
    if (band - start > best[1] - best[0]) {
      best = [start, band];
    }
  });
  if (best[1] < best[0]) {
    return [0, 0];
  }
  return [
    best[0] === 0 ? -2 : MIDDLES[best[0]],
    best[1] === winter.length - 1 ? 2 : MIDDLES[best[1]],
  ];
}

function outerOf(edges: number[]): number[] {
  return edges.length > 4 ? [...edges.slice(0, 2), ...edges.slice(-2)] : edges;
}

export interface Brim {
  spans: Quad;
  softs: Quad;
  steeps: Quad;
}

export const BARE_BRIM: Brim = {
  spans: [NO_SPAN, NO_SPAN, NO_SPAN, NO_SPAN],
  softs: [ICE_EDGE, ICE_EDGE, ICE_EDGE, ICE_EDGE],
  steeps: [0, 0, 0, 0],
};

interface Verge {
  edge: number;
  soft: number;
  inner: number;
  pole: number | null;
}

function groundOver({ seed, relief }: Body, toward: Vector, low: number, high: number) {
  const helper = Math.abs(toward.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
  const first = normalize(cross(helper, toward));
  const second = cross(toward, first);
  return Array.from({ length: RIM_POINTS }, (_, point) => {
    const line = low + ((high - low) * (point + 0.5)) / RIM_POINTS;
    const level = Math.sqrt(1 - line ** 2);
    const [along, aside] = [level * Math.cos(GOLDEN * point), level * Math.sin(GOLDEN * point)];
    const x = line * toward.x + along * first.x + aside * second.x;
    const y = line * toward.y + along * first.y + aside * second.y;
    const z = line * toward.z + along * first.z + aside * second.z;
    return { line, height: elevationAt(seed, relief, { x: z, y: x, z: y }) };
  });
}

function spanOf(body: Body, toward: Vector, { edge, soft, inner, pole }: Verge): number {
  const reach = soft * (1 + ICE_JITTER * RIM_HEIGHT);
  const low = Math.max(-1, edge - reach);
  const high = Math.min(1, edge + reach);
  const ground = groundOver(body, toward, low, high);
  const given = (inner > 0 ? high - edge : edge - low) / (high - low);
  const drawnFrom = (span: number) =>
    ground.reduce((sum, { line, height }) => {
      const deep = inner * (line - span) + ICE_JITTER * soft * height;
      const beyond = pole === null ? 1 : smooth(-soft, soft, deep + 2 * Math.abs(line - pole));
      return sum + Math.max(0, smooth(-soft, soft, deep) + beyond - 1);
    }, 0) / RIM_POINTS;
  let [wide, narrow] = [edge - inner * reach, edge + inner * reach];
  for (let step = 0; step < RIM_STEPS; step++) {
    const span = (wide + narrow) / 2;
    [wide, narrow] = drawnFrom(span) > given ? [span, narrow] : [wide, span];
  }
  return (wide + narrow) / 2;
}

export function brimOf(body: Body, edges: number[], toward: Vector): Brim {
  const brim: Brim = {
    spans: [...BARE_BRIM.spans],
    softs: [...BARE_BRIM.softs],
    steeps: [...BARE_BRIM.steeps],
  };
  const isPole = (edge: number) => Math.abs(edge) >= 1;
  const acrossFrom = (at: number) => (at % 2 === 0 ? at + 1 : at - 1);
  edges.forEach((edge, at) => {
    if (!isPole(edge)) {
      const room = Math.min(edge - (edges[at - 1] ?? -1), (edges[at + 1] ?? 1) - edge);
      const soft = Math.max(SOFT_LEAST, Math.min(ICE_EDGE, room / 2));
      const inner = at % 2 === 0 ? 1 : -1;
      const other = edges[acrossFrom(at)];
      const pole = isPole(other) ? other : null;
      brim.spans[at] = spanOf(body, toward, { edge, soft, inner, pole });
      brim.softs[at] = soft;
      brim.steeps[at] = Math.sqrt(1 - edge ** 2);
    }
  });
  edges.forEach((edge, at) => {
    const other = acrossFrom(at);
    if (isPole(edge) && edges[other] !== edge) {
      const across = isPole(edges[other]) ? edges[other] : brim.spans[other];
      brim.spans[at] = 2 * edge - across;
      brim.softs[at] = brim.softs[other];
      brim.steeps[at] = brim.steeps[other];
    }
  });
  return brim;
}

export function rimeOf(physics: Physics): Rime {
  const { bands, winter } = physics;
  const flooded = floodedOf(physics);
  const sea = bands === undefined || flooded === 0 ? [] : bands.edges;
  const land = bands?.snow ?? [];
  const seaWinter = flooded === 0 ? [] : (winter?.sea ?? []);
  const landWinter = flooded === 1 ? [] : (winter?.land ?? []);
  const coveredIn = (spans: number[], shares: number[], band: number) => {
    const inside = coveredShare(spans, band);
    const share = shares[band] ?? 0;
    return inside + (1 - inside) * (share < 1 ? share : 0);
  };
  const landIn = (band: number) => winter?.lands[band] ?? 1 - flooded;
  const shares = Array.from(WEIGHTS, (_, band): [number, number] => [
    seaWinter[band] ?? 0,
    landWinter[band] ?? 0,
  ]);
  let afloat = 0;
  let ashore = 0;
  WEIGHTS.forEach((weight, band) => {
    afloat += weight * (1 - landIn(band)) * coveredIn(sea, seaWinter, band);
    ashore += weight * landIn(band) * coveredIn(land, landWinter, band);
  });
  return {
    sea: outerOf(sea),
    land: outerOf(land),
    winter: shares,
    spells: winter?.spells ?? null,
    thaw: thawOf(shares),
    facing: bands?.facing ?? false,
    afloat,
    share: afloat + ashore,
  };
}

export const PROFILE_TEXELS = 720;
const CHANNELS = 4;
const TEXEL_LINES = Array.from({ length: PROFILE_TEXELS }, (_, texel) =>
  Math.sin(Math.PI * ((texel + 0.5) / PROFILE_TEXELS - 0.5)),
);

function offWinter(spells: number[], phase: number): number {
  let whole = 0;
  let least = 1;
  for (let at = 0; at + 1 < spells.length; at += 2) {
    whole += spells[at + 1] - spells[at];
  }
  for (let at = 0; at + 1 < spells.length; at += 2) {
    const long = spells[at + 1] - spells[at];
    const off = Math.abs(phase - (spells[at] + spells[at + 1]) / 2) % 1;
    least = long > 0 ? Math.min(least, (2 * Math.min(off, 1 - off) * whole) / long) : least;
  }
  return least;
}

export function offWintersOf(spells: number[][], phase: number): number[] {
  const offs = spells.map((own) => (own.length > 0 ? offWinter(own, phase) : null));
  return offs.map((own, band) => {
    for (let far = 0; far < offs.length; far++) {
      const near = own ?? offs[band - far] ?? offs[band + far] ?? null;
      if (near !== null) {
        return near;
      }
    }
    return 1;
  });
}

export function wintersInto(
  into: (texel: number, sea: number, land: number) => void,
  { sea, land }: Spells,
  phase: number,
): void {
  const [afloat, ashore] = [sea, land].map((spells) =>
    spells.length > 0 ? offWintersOf(spells, phase) : null,
  );
  TEXEL_LINES.forEach((line, texel) => {
    into(
      texel,
      afloat === null ? 1 : lineAt(afloat, line),
      ashore === null ? 1 : lineAt(ashore, line),
    );
  });
}

export function profileOf(physics: Physics, layers: Layer[]): number[] {
  const flooded = floodedOf(physics);
  const read = TEXEL_LINES.map((line) => profileAt(physics, line));
  return [
    ...read.flatMap(({ frozen, snowed }) => [
      flooded === 0 ? 0 : frozen,
      flooded === 1 ? 0 : snowed,
      1,
      1,
    ]),
    ...read.flatMap(({ stores }) =>
      Array.from({ length: CHANNELS }, (_, at) =>
        layers[at] === undefined ? 0 : stores[layers[at].store],
      ),
    ),
  ];
}

function overheadOf({ air, mass, radius, gases }: Physics, only?: number): number {
  const partials = gases.map((share, gas) =>
    only === undefined || gas === only ? share * air : 0,
  );
  return air > 0 ? SENT_BACK * scatterDepth(partials, gravityOf(mass, radius)) : 0;
}

function smogOf(physics: Physics): number {
  const { air } = physics;
  return air > 0
    ? smooth(0.02, 0.1, shareOf(physics, "methane")) * smooth(4, 5, Math.log10(air)) * SMOG_DEPTH
    : 0;
}

function acidOf({ air, gases, heat }: Physics): number {
  const partials = gases.map((share) => share * air);
  return air > 0 ? acidShare(partials, air, heat) : 0;
}

function easedOf(physics: Physics, share: number): number {
  const { air, radius, limb } = physics;
  if (limb === undefined || share >= 1) {
    return 1;
  }
  const climb = Math.log(share) / Math.log(upperAirOf(physics).pressure / air);
  return (1 + Math.min(1, climb) * (radius / limb.radius - 1)) ** -2;
}

export function veilOf(physics: Physics, share = 1): number[] {
  const depth = overheadOf(physics) * share * easedOf(physics, share);
  const acid = -Math.log(1 - acidOf(physics) * (1 - Math.exp(-ACID_DEPTH)));
  const even = smogOf(physics) + acid;
  return SCATTER_SEEN.map((share) => depth * share + even);
}

const cloudsOn = (body: Body) => cloudsOver(body, openLit(body.physics));

export const cloudsSeen = (body: Body): Cloud[] =>
  cloudsOn(body)
    .filter(({ above }) => Math.min(...veilOf(body.physics, above)) < CLOUD_HIDDEN)
    .slice(0, 2);

export function cloudsNamed(body: Body): string {
  if (familyOf(body.physics) !== "solid") {
    return cloudsOf(body.physics);
  }
  const gases = new Set(cloudsOn(body).map(({ gas }) => gas));
  return gases.size > 0 ? [...gases].join(" · ") : "none";
}

const takenBy = (sent: number) => {
  const lost = ((1 - sent) / (1 + sent)) ** 2;
  return lost / (1 - lost);
};

const sentBy = (scattered: number, taken: number) => {
  const lost = Math.sqrt(taken / (scattered + taken));
  return (1 - lost) / (1 + lost);
};

export function fogOf(physics: Physics): Color {
  const { limb } = physics;
  const smog = smogOf(physics);
  const depths = physics.gases.map((_, gas) => overheadOf(physics, gas));
  const whole = depths.reduce((sum, depth) => sum + depth, 0);
  if (!(whole > 0)) {
    return new Color(1, 1, 1);
  }
  const steam = limb?.boiled === true ? depths[GASES.indexOf("water")] : 0;
  const oxygen = depths[GASES.indexOf("oxygen")] * shareOf(physics, "oxygen");
  const acid = acidOf(physics);
  const [red, green, blue] = SCATTER_SEEN.map((seen, at) => {
    const taken =
      seen * (steam * takenBy(DEEP_STEAM[at]) + oxygen * takenBy(DEEP_OXYGEN[at])) +
      smog * takenBy(SMOG_SHADE[at]);
    const sent = Math.min(DECK_WHITE, sentBy(seen * whole + smog, taken));
    return sent + (ACID_SHADE[at] - sent) * acid;
  });
  return new Color(red, green, blue);
}

const GROUND_LOST = [1, 4];

export interface Rim {
  thin: number;
  aloft: number[];
  top: number;
  dip: number;
  groundless: number;
}

export function rimOf(physics: Physics, veil: number[]): Rim {
  if (!(Math.max(...veil) > 0)) {
    return { thin: 1, aloft: [0, 0, 0], top: 0, dip: 0, groundless: 0 };
  }
  const { radius, pressure, lift, scale } = upperAirOf(physics);
  const thin = scale / radius;
  const share = pressure / physics.air;
  const kept = share * easedOf(physics, share) * Math.exp(lift / scale);
  const aloft = veil.map((depth) => depth * kept);
  const grazed = Math.max(...aloft) * levelOf(thin);
  const heightAt = (depth: number) => thin * Math.max(0, Math.log(grazed / depth));
  return {
    thin,
    aloft,
    top: heightAt(FRINGE_FAINT / 2),
    dip: Math.sqrt(2 * heightAt(1)),
    groundless: smooth(GROUND_LOST[0], GROUND_LOST[1], Math.min(...veil)),
  };
}

const hiddenUnder = (veil: number) => 1 - Math.exp(-veil);

const PALE_LAND = 0.4;

const colored = (skin: Skin, by: Skin) => ({ ...skin, palette: by.palette });

function skinShares(physics: Physics) {
  const pressure = physics.air > 0 ? Math.log10(physics.air) : 0;
  return {
    pressure,
    airy: smooth(2.5, 4.5, pressure),
    hot: smooth(700, 1200, physics.heat),
    wet: floodedOf(physics) > 0,
    icy: smooth(0.03, 0.25, physics.ice) * (1 - smooth(265, 275, physics.heat)),
    clear: physics.parting?.ice ?? 1,
  };
}

export function recipeOf(body: Body): [name: string, share: number][] {
  const { physics } = body;
  const family = familyOf(physics);
  if (family === "star") {
    return [];
  }
  if (family === "fluid") {
    const { heavy, light, lively, mild, warm, hot, dusty, thin } = giantShares(physics);
    const cold = (1 - mild) * (1 - warm) * (1 - hot);
    return [
      ["banded", cold * (1 - light) * heavy],
      ["golden", cold * (1 - light) * (1 - heavy)],
      ["deep blue", cold * light * lively],
      ["pale cyan", cold * light * (1 - lively)],
      ["white", mild * (1 - warm) * (1 - hot)],
      ["azure", warm * (1 - hot)],
      ["dark", hot * (1 - dusty)],
      ["dusty", dusty],
      ["behind a veil", thin],
    ];
  }
  const { airy, hot, wet, icy, clear } = skinShares(physics);
  const dry = wet ? 0 : 1 - icy;
  const seas = wet ? 1 - icy : 0;
  const living = aliveOf(physics) ? 1 : 0;
  return [
    ["bare rock", dry * (1 - airy) * (1 - hot)],
    ["desert", dry * airy * (1 - hot)],
    ["rusted", dry * (1 - hot) * rustOf(physics)],
    ["charred rock", dry * hot],
    ["sea", seas * (1 - living)],
    ["living", seas * living],
    ["ice", icy * clear],
    ["ice and rock in one mix", icy * (1 - clear)],
    ["under ice and snow", (1 - icy) * rimeOf(physics).share],
    ["under its air", hiddenUnder(veilOf(physics)[1])],
    ["lava", moltenOf(physics)],
    ["lumpy", roughOf(physics)],
  ];
}

function deckedOf(physics: Physics): number {
  const steam = physics.limb?.boiled === true ? 0 : shareOf(physics, "water");
  return Math.max(acidOf(physics), steam);
}

export function skinOf(body: Body, seen: number[], spare = 0): Skin {
  const { physics } = body;
  const season = seasonOf(body, seen, physics.heat, spare);
  const random = createRandom(body.seed + 61);
  const turn = 0.04 * (2 * random.next() - 1);
  const vivid = random.next();
  const bright = 0.8 + 0.4 * random.next();
  const soot = random.next();
  const { airy, hot, wet, icy, clear } = skinShares(physics);
  const veil = veilOf(physics);
  const shroud = hiddenUnder(veil[1]);

  const rock = ground(BARREN, (shade) => varied(shade, turn, 0.5 + 3 * vivid, bright));
  const red = ground(DESERT, (shade) => varied(shade, turn, 0.8 + 0.4 * vivid, bright));
  const rust = rustOf(physics);
  const shape = merged(rock, colored(DESERT, rock), airy);
  const dry = merged(merged(shape, colored(shape, red), rust), CHARRED, hot);
  const shore = ground(SEA, (shade) => varied(shade, 0, PALE_LAND + (1 - PALE_LAND) * rust, 1));
  const temperate = wet ? merged(shore, LIVING, aliveOf(physics) ? 1 : 0) : dry;
  const dirty = ground(ICE, (shade) => varied(shade, turn, 1, 1 - 0.45 * soot * soot));
  const tholin = { ...dirty, patch: 0.55 * (1 - smooth(55, 90, physics.heat)) };
  const skin = merged(temperate, merged(colored(ICE, rock), tholin, clear), icy);

  const rough = roughOf(physics) * (physics.disks.some((disk) => disk.lasts > 0) ? 0.4 : 1);
  const across = 1 - 0.35 * rough * random.next();
  const up = across * (1 - 0.3 * rough * random.next());
  return {
    ...skin,
    shroud,
    streaks: shroud * deckedOf(physics),
    fog: new Color(skin.fog).lerp(fogOf(physics), shroud).getHex(),
    veil,
    ember: season.ember,
    shown: season.shown,
    melt: season.melt,
    lump: [LUMP_DEPTH * rough, 1, up, across],
  };
}
