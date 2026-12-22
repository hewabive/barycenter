import { type Stirred, stirredTurn, stirringOf } from "./braking.ts";
import { lifeIn, mainIn, spanIn } from "./metals.ts";
import {
  DAY,
  DENSE_STAR,
  densityOf,
  endingOf,
  type Life,
  planckShare,
  STAR_LEAST,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  SUN_RADIUS,
  sentAfter,
  smooth,
  starDawn,
  starHeat,
  starTurn,
  turnover,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import type { Ultraviolet } from "./types.ts";

export type { Ultraviolet };

const SUN_TURNS = 14.45;
const XRAY = [Real.pow(10, -3.13), (0.13 * SUN_TURNS * DAY) / turnover(SUN_HEAT), 2.7];
const XRAY_SETTLING = 1e-7;
const ACCRETING = Real.pow(10, -0.43);
const EUV_NEAR = [2.04, 0.681];
const EUV_FAR = [-0.341, 0.92];
const FLUX_UNIT = 1e-3;
const SENTS_KEPT = 4096;
const LYMAN = [3.97, 0.375];
const LYMAN_SHARE = 0.83;
const LYMAN_DWARF = [Real.pow(10, -3.58), 0.21, 1.26];
const LYMAN_HANDED = [0.5, 0.8];
const MAGNESIUM = [Real.pow(10, -3.99), 0.2, 1.86];
const NEAR_LAYER = 1.4;
const BANDS = [
  [100e-9, 200e-9, 0.833, 0.833],
  [200e-9, 280e-9, 0.885, 0.815],
  [280e-9, 315e-9, 0.943, 0.835],
  [315e-9, 400e-9, 0.967, 0.91],
];
const DIMMED_HEAT = [7200, 5772, 3800];
export const FLARE_ENERGIES = [1e25, 1e27];
const FLARES = [4.5 / YEAR, 1e27, 0.2, 2, 0.95];
const WIND = [(2e-14 * SUN_MASS) / YEAR, 0.77];
const SUN_SWIRL = 2;

export interface Glare extends Ultraviolet {
  rossby: number;
  xray: number;
}

export const DARK: Ultraviolet = {
  hard: 0,
  far: 0,
  c: 0,
  b: 0,
  a: 0,
  flares: FLARE_ENERGIES.map(() => 0),
};

export function xrayShare(rossby: number): number {
  const [full, from, fall] = XRAY;
  return full * Math.min(1, Real.pow(rossby / from, -fall));
}

function coronaShare(rossby: number, fed: boolean): number {
  return xrayShare(rossby) * (fed ? ACCRETING : 1);
}

function settlingShare(born: number, time: number): number {
  return time < starDawn(Math.max(born, STAR_LEAST)) ? XRAY_SETTLING : 0;
}

export function activeRossby(star: Stirred, day: number): number {
  return day / Math.max(stirringOf(star), stirredTurn(star.mass));
}

export function ionizingFrom(xray: number, radius: number): number {
  const surface = 4 * Math.PI * Real.pow(radius, 2);
  const flux = xray / surface / FLUX_UNIT;
  if (!(flux > 0)) {
    return 0;
  }
  const near = Real.pow(10, EUV_NEAR[0] + EUV_NEAR[1] * Real.log10(flux));
  const far = Real.pow(10, EUV_FAR[0] + EUV_FAR[1] * Real.log10(near));
  return (near + far) * FLUX_UNIT * surface;
}

export function hardFrom(xray: number, radius: number): number {
  const ionizing = ionizingFrom(xray, radius);
  return ionizing > 0 ? xray + ionizing : 0;
}

export function lymanFrom(xray: number, radius: number): number {
  const surface = 4 * Math.PI * Real.pow(radius, 2);
  const flux = xray / surface / FLUX_UNIT;
  return flux > 0 ? Real.pow(10, LYMAN[0] + LYMAN[1] * Real.log10(flux)) * FLUX_UNIT * surface : 0;
}

function lineShare([full, from, fall]: number[], rossby: number): number {
  return full * Math.min(1, Real.pow(rossby / from, -fall));
}

export function flaresOf(glow: number, xray: number): number[] {
  const [rate, energy, lit, slope, power] = FLARES;
  const stirred = Real.pow(xray / glow / XRAY[0], power);
  return FLARE_ENERGIES.map(
    (above) =>
      rate * Real.pow(glow / SUN_GLOW, lit) * Real.pow(above / energy, 1 - slope) * stirred,
  );
}

const QUIET: Glare = { rossby: Number.POSITIVE_INFINITY, xray: 0, ...DARK };

function burning(life: Pick<Life, "mass" | "radius" | "glow">): boolean {
  return densityOf(life.mass, life.radius) <= DENSE_STAR[0] && life.glow > 0;
}

export function glareOf(
  life: Pick<Life, "mass" | "radius" | "glow"> & Pick<Stirred, "age" | "metals">,
  day: number,
  least = 0,
  fed = false,
): Glare {
  if (!burning(life)) {
    return QUIET;
  }
  const heat = starHeat(life.glow, life.radius);
  const { mass, age, metals } = life;
  const rossby = activeRossby({ mass, heat, age, metals }, day);
  const xray = Math.max(coronaShare(rossby, fed), least) * life.glow;
  const layer = (0.5 + NEAR_LAYER) * lineShare(MAGNESIUM, rossby) * life.glow;
  const [light, heavy] = LYMAN_HANDED;
  const handed = smooth(light, heavy, mass / SUN_MASS);
  const lyman =
    handed * lymanFrom(xray, life.radius) +
    (1 - handed) * lineShare(LYMAN_DWARF, rossby) * life.glow;
  const [hot, warm, cool] = DIMMED_HEAT;
  const cooled = Math.max(0, Math.min(1, (warm - heat) / (warm - cool)));
  const heated = Math.max(0, Math.min(1, (heat - warm) / (hot - warm)));
  const [far, c, b, a] = BANDS.map(([shortest, longest, sunny, dim]) => {
    const dimmed = sunny + (dim - sunny) * cooled + (1 - sunny) * heated;
    return planckShare(dimmed * heat, shortest, longest) * life.glow * Real.pow(dimmed, 4);
  });
  return {
    rossby,
    xray,
    hard: hardFrom(xray, life.radius),
    far: far + lyman / LYMAN_SHARE,
    c: c + layer,
    b: b + layer,
    a,
    flares: flaresOf(life.glow, xray),
  };
}

export function turnOf(
  born: number,
  time: number,
  own: Life,
  luck: number,
  metals: number,
  freed?: number,
): number {
  const star = Math.max(born, STAR_LEAST);
  return starTurn(star, time, own, luck, [], endingOf(star), metals, freed);
}

export function glareAt(
  born: number,
  time: number,
  luck: number,
  tied: number | null,
  metals = 0,
  own = lifeIn(Math.max(born, STAR_LEAST), metals, time),
  fed = false,
): Glare {
  if (own.spent > 0) {
    return QUIET;
  }
  const day = tied ?? turnOf(born, time, own, luck, metals);
  return glareOf({ ...own, age: time, metals }, day, settlingShare(born, time), fed);
}

function litOf(born: number, time: number, glow: number, metals: number): number {
  return time > spanIn(born, metals) ? Math.min(glow, mainIn(born, metals, time).glow) : glow;
}

function xrayOf(
  born: number,
  time: number,
  luck: number,
  tied: number | null,
  metals: number,
  own: Life,
  fed: boolean,
): number {
  if (own.spent > 0 || !burning(own)) {
    return 0;
  }
  const day = tied ?? turnOf(born, time, own, luck, metals);
  const heat = starHeat(own.glow, own.radius);
  const rossby = activeRossby({ mass: own.mass, heat, age: time, metals }, day);
  return Math.max(coronaShare(rossby, fed), settlingShare(born, time)) * own.glow;
}

export function hardOf(
  born: number,
  time: number,
  glow: number,
  luck = 0.5,
  tied: number | null = null,
  metals = 0,
  own = lifeIn(Math.max(born, STAR_LEAST), metals, time),
  fed = false,
): number {
  const xray = xrayOf(born, time, luck, tied, metals, own, fed);
  return xray > 0 ? (hardFrom(xray, own.radius) * litOf(born, time, glow, metals)) / own.glow : 0;
}

export function ionizingOf(
  born: number,
  time: number,
  glow: number,
  luck = 0.5,
  tied: number | null = null,
  metals = 0,
  own = lifeIn(Math.max(born, STAR_LEAST), metals, time),
  fed = false,
): number {
  const xray = xrayOf(born, time, luck, tied, metals, own, fed);
  return xray > 0
    ? (ionizingFrom(xray, own.radius) * litOf(born, time, glow, metals)) / own.glow
    : 0;
}

export const SUN_IONIZING = ionizingFrom(xrayShare(SUN_SWIRL) * SUN_GLOW, SUN_RADIUS);

export function windFrom(xray: number, radius: number): number {
  const [loss, power] = WIND;
  const wide = Real.pow(radius / SUN_RADIUS, 2);
  const lit = xray / (xrayShare(SUN_SWIRL) * SUN_GLOW * wide);
  return lit > 0 ? loss * wide * Real.pow(lit, power) : 0;
}

export function windOf(
  born: number,
  time: number,
  glow: number,
  luck = 0.5,
  tied: number | null = null,
  metals = 0,
  own = lifeIn(Math.max(born, STAR_LEAST), metals, time),
  fed = false,
): number {
  const xray = xrayOf(born, time, luck, tied, metals, own, fed);
  return xray > 0 ? (windFrom(xray, own.radius) * litOf(born, time, glow, metals)) / own.glow : 0;
}

export function shiningGlare(
  born: number,
  time: number,
  glow: number,
  luck = 0.5,
  tied: number | null = null,
  metals = 0,
  own = lifeIn(Math.max(born, STAR_LEAST), metals, time),
  fed = false,
): Glare {
  const lit = litOf(born, time, glow, metals);
  const glare = glareAt(born, time, luck, tied, metals, own, fed);
  if (!(own.glow > 0) || !(lit > 0) || glare.xray <= 0) {
    return { ...QUIET, rossby: glare.rossby };
  }
  const share = lit / own.glow;
  return {
    rossby: glare.rossby,
    xray: glare.xray * share,
    hard: glare.hard * share,
    far: glare.far * share,
    c: glare.c * share,
    b: glare.b * share,
    a: glare.a * share,
    flares: flaresOf(lit, glare.xray * share),
  };
}

export function joined(left: Ultraviolet, right: Ultraviolet): Ultraviolet {
  return {
    hard: left.hard + right.hard,
    far: left.far + right.far,
    c: left.c + right.c,
    b: left.b + right.b,
    a: left.a + right.a,
    flares: left.flares.map((rate, index) => rate + right.flares[index]),
  };
}

const starSents = new Map<string, number>();

export function starSent(born: number, luck = 0.5, metals = 0): number {
  const key = `${born}:${luck}:${metals}`;
  const known = starSents.get(key);
  if (known !== undefined) {
    return known;
  }
  const sent = sentAfter(
    (time) => hardOf(born, time, lifeIn(born, metals, time).glow, luck, null, metals),
    1e5 * YEAR,
  );
  if (starSents.size >= SENTS_KEPT) {
    starSents.clear();
  }
  starSents.set(key, sent);
  return sent;
}
