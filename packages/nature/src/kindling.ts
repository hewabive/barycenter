import { drawnFrom } from "./braking.ts";
import { crossingShare } from "./disks.ts";
import { DARK, hardOf, ionizingOf, joined, shiningGlare, turnOf, windOf } from "./glare.ts";
import { radiusOf } from "./interior.ts";
import { lifeIn, stagesIn } from "./metals.ts";
import {
  DAY,
  envelopeOf,
  fastestOf,
  type Gain,
  glowOf,
  innerHeat,
  type Life,
  lifeOf,
  STAR_LEAST,
  SUN_MASS,
  starDawn,
  starGlow,
  starHeat,
  starRadius,
  starTurn,
  YEAR,
  youngRadius,
} from "./physics.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";
import type { Shine } from "./record.ts";
import { widthsHalved } from "./spans.ts";
import type { Physics, Ultraviolet } from "./types.ts";
import { fallFarOf, farShareOf, lymanOf } from "./winds.ts";

export interface Star {
  physics: Physics;
  kin: Star[];
  slant: number;
  tilt: number | null;
  weight: number;
  glow: number;
  vigor: number;
  luck: number;
  freed?: number;
}

const GAS_ALONE = { iron: 0, rock: 0, ice: 0, gas: 1, lost: 0 };
const DWARF_SLOPE = 35;
const DWARF_YOUNG = { swift: 0.55, middle: 1, slow: 2.36, deviate: 0.6745 };
const DWARF_OLD = { swift: 0.1, middle: 0.125, slow: 0.194, deviate: 0.6745 };
const DWARF_SEEN = 1e6 * YEAR;
const DWARF_TURNING = 0.205;

const DWARFS_KEPT = 64;
let dwarfWidths: Map<number, ReturnType<typeof widthsHalved>> | null = null;

function dwarfWidthsOf(mass: number): (inner: number) => number {
  dwarfWidths ??= new Map();
  const known = dwarfWidths.get(mass);
  if (known !== undefined) {
    return known;
  }
  const widths = widthsHalved((inner) => radiusOf(mass, GAS_ALONE, inner));
  if (dwarfWidths.size >= DWARFS_KEPT) {
    dwarfWidths.clear();
  }
  dwarfWidths.set(mass, widths);
  return widths;
}

function dwarfThen(
  { physics, vigor }: Star,
  time: number,
): Record<"glow" | "heat" | "radius", number> {
  const { mass, age, heat } = physics;
  const inner = innerHeat(mass, time, vigor);
  const radius = Math.max(dwarfWidthsOf(mass)(inner), youngRadius(mass, time));
  return {
    glow: glowOf(radius, inner),
    heat: (heat * inner) / innerHeat(mass, age, vigor),
    radius,
  };
}

function dwarfRadius(mass: number, age: number, vigor: number): number {
  const sized = radiusOf(mass, GAS_ALONE, innerHeat(mass, age, vigor));
  return Math.max(sized, youngRadius(mass, age));
}

export function dwarfTurn(
  mass: number,
  age: number,
  vigor: number,
  luck: number,
  gains: Gain[] = [],
): number {
  const radius = dwarfRadius(mass, age, vigor);
  const narrowed = radius / dwarfRadius(mass, DWARF_SEEN, vigor);
  const young = ((DWARF_SLOPE * mass) / SUN_MASS) * drawnFrom(DWARF_YOUNG, luck);
  const kept = young * Real.pow(narrowed, 2);
  const own = (2 * Math.PI) / (DAY * Math.max(kept, drawnFrom(DWARF_OLD, luck)));
  const taken = gains.reduce((sum, { at, spin }) => sum + (at <= age ? spin : 0), 0);
  const turning = own + taken / (DWARF_TURNING * mass * Real.pow(radius, 2));
  return (2 * Math.PI) / Math.min(turning, fastestOf(mass, radius));
}

export function starAt(mass: number, age: number, vigor: number, luck: number): Physics {
  const rest = { life: 0, vigor, age, orbit: 0, stretch: 0, year: 0, disks: [] };
  if (mass < STAR_LEAST) {
    const inner = innerHeat(mass, age, vigor);
    const radius = dwarfRadius(mass, age, vigor);
    const climate = envelopeOf(mass, 0, 1, inner);
    return {
      mass,
      radius,
      ...GAS_ALONE,
      heat: climate.heat,
      coldest: climate.heat,
      hottest: climate.heat,
      glow: glowOf(radius, inner),
      light: 0,
      air: 0,
      gases: climate.gases,
      ...rest,
      day: dwarfTurn(mass, age, vigor, luck),
    };
  }
  const life = lifeOf(mass, age);
  return shining(life, age, vigor, starTurn(mass, age, life, luck));
}

const SHINES_KEPT = 1024;

export type Lit = Pick<Life, "glow" | "mass" | "radius">;

function turnedAt(star: Star, time: number, own: Life, metals: number, freed?: number): number {
  const { mass, lock, year } = star.physics;
  return lock === undefined ? turnOf(mass, time, own, star.luck, metals, freed) : year;
}

export function shineOf(
  stars: Star[],
  litOf: (star: Star, time: number) => Lit | null = () => null,
  metals = 0,
  fed: (time: number) => boolean = () => false,
  freedOf: (star: Star) => number | undefined = () => undefined,
): (time: number) => Shine {
  const kept = new Map<number, Shine>();
  return (time) => {
    const known = kept.get(time);
    if (known !== undefined) {
      return known;
    }
    if (kept.size >= SHINES_KEPT) {
      kept.clear();
    }
    const sum = { glow: 0, mass: 0, heat: 0, hue: 0, hard: 0, ionizing: 0, wind: 0 };
    const parts: (() => Ultraviolet)[] = [];
    const feeding = fed(time);
    for (const star of stars) {
      const born = star.physics.mass;
      if (born < STAR_LEAST) {
        if (litOf(star, time)?.mass === 0) {
          continue;
        }
        const { glow, heat } = dwarfThen(star, time);
        sum.glow += glow;
        sum.mass += born;
        sum.heat = Math.max(sum.heat, heat);
        sum.hue += glow * heat;
        sum.hard += hardOf(born, time, glow, star.luck, null, 0, undefined, feeding);
        sum.ionizing += ionizingOf(born, time, glow, star.luck, null, 0, undefined, feeding);
        sum.wind += windOf(born, time, glow, star.luck, null, 0, undefined, feeding);
        parts.push(() => shiningGlare(born, time, glow, star.luck, null, 0, undefined, feeding));
        continue;
      }
      const own = lifeIn(born, metals, time);
      const life = litOf(star, time) ?? own;
      const heat = starHeat(life.glow, life.radius);
      const tied = turnedAt(star, time, own, metals, freedOf(star));
      sum.glow += life.glow;
      sum.mass += life.mass;
      sum.heat = Math.max(sum.heat, heat);
      sum.hue += life.glow * heat;
      sum.hard += hardOf(born, time, life.glow, star.luck, tied, metals, own, feeding);
      sum.ionizing += ionizingOf(born, time, life.glow, star.luck, tied, metals, own, feeding);
      sum.wind += windOf(born, time, life.glow, star.luck, tied, metals, own, feeding);
      parts.push(() => shiningGlare(born, time, life.glow, star.luck, tied, metals, own, feeding));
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

export function glowsOf(
  stars: Star[],
  litOf: (star: Star, time: number) => Lit | null = () => null,
  metals = 0,
): (time: number) => number {
  const kept = new Map<number, number>();
  return (time) => {
    const known = kept.get(time);
    if (known !== undefined) {
      return known;
    }
    if (kept.size >= SHINES_KEPT) {
      kept.clear();
    }
    let glow = 0;
    for (const star of stars) {
      const born = star.physics.mass;
      if (born < STAR_LEAST) {
        if (litOf(star, time)?.mass === 0) {
          continue;
        }
        glow += dwarfThen(star, time).glow;
        continue;
      }
      glow += (litOf(star, time) ?? lifeIn(born, metals, time)).glow;
    }
    kept.set(time, glow);
    return glow;
  };
}

export interface Winding {
  xray: (time: number) => number;
  ionizing: (time: number) => number;
  far: (time: number, feed: number) => number;
}

interface Blown {
  xray: number;
  ionizing: number;
  far: number;
  depth: number;
}

function blownBy(xray: number, glow: number, radius: number, heat: number): Omit<Blown, "depth"> {
  return {
    xray,
    ionizing: 4 * Math.PI * radius * radius * lymanOf(heat),
    far: glow * farShareOf(heat),
  };
}

function windingFrom(at: (time: number) => Blown): Winding {
  return {
    xray: (time) => at(time).xray,
    ionizing: (time) => at(time).ionizing,
    far: (time, feed) => {
      const { far, depth } = at(time);
      return far + fallFarOf(feed, depth);
    },
  };
}

export function windingOf(
  stars: Star[],
  litOf: (star: Star, time: number) => Lit | null = () => null,
  metals = 0,
): Winding {
  const kept = new Map<number, Blown>();
  const weighed = stars.reduce((sum, star) => sum + star.physics.mass, 0);
  return windingFrom((time) => {
    const known = kept.get(time);
    if (known !== undefined) {
      return known;
    }
    if (kept.size >= SHINES_KEPT) {
      kept.clear();
    }
    const sum = { xray: 0, ionizing: 0, far: 0, depth: 0 };
    const add = (born: number, radius: number, blown: Omit<Blown, "depth">) => {
      sum.xray += blown.xray;
      sum.ionizing += blown.ionizing;
      sum.far += blown.far;
      const share = stars.length > 1 ? crossingShare(born, weighed - born) : 1;
      sum.depth += radius > 0 ? (share * born) / radius : 0;
    };
    for (const star of stars) {
      const born = star.physics.mass;
      if (born < STAR_LEAST) {
        if (litOf(star, time)?.mass === 0) {
          continue;
        }
        const { glow, heat, radius } = dwarfThen(star, time);
        const { xray } = shiningGlare(born, time, glow, star.luck, null, 0, undefined, true);
        add(born, radius, blownBy(xray, glow, radius, heat));
        continue;
      }
      const own = lifeIn(born, metals, time);
      const { glow, radius } = litOf(star, time) ?? own;
      const tied = turnedAt(star, time, own, metals, Number.POSITIVE_INFINITY);
      const { xray } = shiningGlare(born, time, glow, star.luck, tied, metals, own, true);
      add(born, radius, blownBy(xray, glow, radius, starHeat(glow, radius)));
    }
    kept.set(time, sum);
    return sum;
  });
}

export function loneWindingOf(mass: number, metals = 0): Winding {
  return windingFrom((time) => {
    const own = lifeIn(mass, metals, time);
    const { glow, radius } = own;
    const day = turnOf(mass, time, own, 0.5, metals, Number.POSITIVE_INFINITY);
    const { xray } = shiningGlare(mass, time, glow, 0.5, day, metals, own, true);
    return { ...blownBy(xray, glow, radius, starHeat(glow, radius)), depth: mass / radius };
  });
}

export function starsOf(star: Star): Star[] {
  return [star, ...star.kin.flatMap(starsOf)];
}

const MARKS = [0.5, 0.9, 0.99, 1];

export function bornMarks(born: number, first = 0, metals = 0): number[] {
  if (born < STAR_LEAST) {
    return [];
  }
  const ends = stagesIn(born, metals);
  return [
    ...(first === 0 ? [starDawn(born)] : []),
    ...ends.slice(first).flatMap((end, index) => {
      const start = ends[first + index - 1] ?? 0;
      return MARKS.map((share) => (share === 1 ? end : start + (end - start) * share));
    }),
  ];
}

export function marksOf(stars: Star[], first = 0, metals = 0): number[] {
  return stars.flatMap((star) => bornMarks(star.physics.mass, first, metals));
}

export function shining(life: Life, age: number, vigor: number, day: number): Physics {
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

export function starOf(mass: number, age: number, random: Random): Star {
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
