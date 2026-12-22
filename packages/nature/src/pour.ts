import { EARTH_CONTINENTS, HEIGHT_SHARES, icyOf, lidOf, platedOf } from "./heights.ts";
import { weightOf } from "./interior.ts";
import {
  type Climate,
  CRITICAL,
  DAMP_LEAST,
  EARTH_LAYER,
  EARTH_MASS,
  EARTH_RADIUS,
  gravityOf,
  ICE_DENSE,
  POURED_DENSE,
} from "./physics.ts";
import * as Real from "./real.ts";

export interface Bed {
  heights: number[];
  above: number[][] | null;
  plated: boolean;
  made: number[];
}

export interface Poured {
  flooded: number;
  lands: number[] | null;
  level: number;
  depth: number;
}

interface Floating {
  earthFlooded: number;
  continents: number;
  deepest: number;
}

const ISOSTASY = { water: 1000, granite: 2900, basalt: 3000, mantle: 3300 };
const OCEAN_CRUST = 6e3;
const THICKEST_CRUST = 70e3;
const LOADED = (ISOSTASY.mantle - ISOSTASY.water) / (ISOSTASY.mantle - ISOSTASY.granite);
const CRUST_ROOT =
  (OCEAN_CRUST * (ISOSTASY.mantle - ISOSTASY.basalt)) / (ISOSTASY.mantle - ISOSTASY.granite);

export const DRY: Poured = { flooded: 0, lands: null, level: Number.NEGATIVE_INFINITY, depth: 0 };

let floating: Floating | null = null;

function floatingOf(): Floating {
  if (floating === null) {
    const heights = platedOf(gravityOf(EARTH_MASS, EARTH_RADIUS), EARTH_CONTINENTS);
    const earthFlooded = 1 - shareAbove(heights, levelOf(heights, EARTH_LAYER));
    const continents = (1 - earthFlooded) * (LOADED * (EARTH_LAYER / earthFlooded) + CRUST_ROOT);
    floating = {
      earthFlooded,
      continents,
      deepest: ((THICKEST_CRUST - CRUST_ROOT) / LOADED) * (1 - continents / THICKEST_CRUST),
    };
  }
  return floating;
}

export function earthFlooded(): number {
  return floatingOf().earthFlooded;
}

function keptAbove(layer: number): number {
  const { continents, deepest } = floatingOf();
  if (layer >= deepest) {
    return 1;
  }
  const linear = CRUST_ROOT - continents - LOADED * layer;
  const depth =
    (Math.sqrt(linear * linear + 4 * LOADED * CRUST_ROOT * layer) - linear) / (2 * LOADED);
  return 1 - continents / (LOADED * depth + CRUST_ROOT);
}

function levelOf(heights: number[], layer: number): number {
  const last = heights.length - 1;
  let below = 0;
  let filled = 0;
  for (let at = last; at > 0; at--) {
    const low = heights[at];
    const high = heights[at - 1];
    const wide = 1 - HEIGHT_SHARES[at];
    const width = HEIGHT_SHARES[at] - HEIGHT_SHARES[at - 1];
    const span = high - low;
    const next = filled + wide * span + (width * span) / 2;
    if (next >= layer) {
      const left = layer - filled;
      const square = span > 0 ? width / (2 * span) : 0;
      const rise =
        square > 0
          ? (Math.sqrt(wide * wide + 4 * square * left) - wide) / (2 * square)
          : wide > 0
            ? left / wide
            : 0;
      return low + Math.min(span, rise);
    }
    filled = next;
    below = high;
  }
  return below + (layer - filled);
}

function shareAbove(heights: number[], level: number): number {
  if (level >= heights[0]) {
    return 0;
  }
  const last = heights.length - 1;
  if (level < heights[last]) {
    return 1;
  }
  for (let at = 1; at <= last; at++) {
    const high = heights[at - 1];
    const low = heights[at];
    if (level >= low) {
      const width = HEIGHT_SHARES[at] - HEIGHT_SHARES[at - 1];
      return high > low
        ? HEIGHT_SHARES[at - 1] + (width * (high - level)) / (high - low)
        : HEIGHT_SHARES[at];
    }
  }
  return 1;
}

function heightAt(heights: number[], share: number): number {
  const at = HEIGHT_SHARES.findIndex((node) => node >= share);
  if (at <= 0) {
    return heights[0];
  }
  const width = HEIGHT_SHARES[at] - HEIGHT_SHARES[at - 1];
  return (
    heights[at - 1] + ((heights[at] - heights[at - 1]) * (share - HEIGHT_SHARES[at - 1])) / width
  );
}

function readAt(above: number[], share: number): number {
  const at = HEIGHT_SHARES.findIndex((node) => node >= share);
  if (at <= 0) {
    return above[0];
  }
  const width = HEIGHT_SHARES[at] - HEIGHT_SHARES[at - 1];
  return above[at - 1] + ((above[at] - above[at - 1]) * (share - HEIGHT_SHARES[at - 1])) / width;
}

export function rockBedOf(
  mass: number,
  radius: number,
  plates: boolean,
  piped: number,
  above: number[][] | null = null,
  made: number[] = [],
): Bed {
  const pull = gravityOf(mass, radius);
  return {
    heights: plates ? platedOf(pull, EARTH_CONTINENTS) : lidOf(pull, piped),
    above,
    plated: plates,
    made: [plates ? 1 : 0, mass, radius, piped, above === null ? 0 : 1, ...made],
  };
}

export function pouredOf(liquid: number, mass: number, radius: number, bed: Bed, rise = 0): Poured {
  if (!(liquid >= DAMP_LEAST * mass)) {
    return DRY;
  }
  const pull = gravityOf(mass, radius);
  const earth = gravityOf(EARTH_MASS, EARTH_RADIUS);
  const layer = liquid / (POURED_DENSE * 4 * Math.PI * Real.pow(radius, 2));
  const { heights } = bed;
  const scaled = (layer * pull) / earth;
  const level =
    bed.plated && scaled > EARTH_LAYER
      ? heightAt(heights, 1 - keptAbove(scaled))
      : levelOf(heights, layer);
  const shore = rise > 0 ? level + (rise * earth) / pull : level;
  const land = shareAbove(heights, shore);
  const flooded = 1 - land;
  return {
    flooded,
    lands: bed.above === null ? null : bed.above.map((band) => readAt(band, land)),
    level: shore,
    depth: flooded > 0 ? layer / flooded : 0,
  };
}

export function overWaterOf(water: number, mass: number, radius: number, bed: Bed): Bed {
  const face = 4 * Math.PI * Real.pow(radius, 2);
  if (water / (ICE_DENSE * face) >= bed.heights[0]) {
    return { heights: icyOf(gravityOf(mass, radius), null), above: null, plated: false, made: [] };
  }
  if (!(water >= DAMP_LEAST * mass)) {
    return { ...bed, above: null, plated: false };
  }
  const level = levelOf(bed.heights, water / (POURED_DENSE * face));
  return {
    heights: bed.heights.map((height) => Math.max(height, level)),
    above: null,
    plated: false,
    made: [],
  };
}

export function spreadOver(volume: number, radius: number, floor: Bed): number {
  const layer = volume / (4 * Math.PI * Real.pow(radius, 2));
  return layer > 0 ? 1 - shareAbove(floor.heights, levelOf(floor.heights, layer)) : 0;
}

export function coverOf(liquid: number, mass: number, radius: number, bed: Bed, rise = 0): number {
  return pouredOf(liquid, mass, radius, bed, rise).flooded;
}

export function pressOn(
  water: number,
  mass: number,
  radius: number,
  core: number,
  bed: Bed,
  rise = 0,
): number {
  const cover = coverOf(water, mass, radius, bed, rise);
  return cover > 0 ? weightOf(water, mass - water, core) / cover : 0;
}

export function seaLaid(
  laid: boolean,
  climate: Pick<Climate, "heat">,
  liquid: number,
  mass: number,
  radius: number,
  bed: Bed,
  rise = 0,
): Poured {
  return laid && climate.heat < CRITICAL ? pouredOf(liquid, mass, radius, bed, rise) : DRY;
}
