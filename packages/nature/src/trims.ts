import type { Weathered } from "./carbon.ts";
import { SWITCHING, TRIM_DIGITS, toDigits, toDigitsDown, toDigitsUp, trim } from "./digits.ts";
import * as Real from "./real.ts";
import { type Breath, reducingOf } from "./redox.ts";
import type {
  Band,
  Bands,
  Heats,
  Impacts,
  Inner,
  Limb,
  Lineage,
  Parting,
  Physics,
  Rain,
  Surface,
  Ultraviolet,
  Winter,
} from "./types.ts";

export { SWITCHING, TRIM_DIGITS, trim };

export const trimUp = (value: number) => toDigitsUp(value, TRIM_DIGITS);
export const trimDown = (value: number) => toDigitsDown(value, TRIM_DIGITS);
const LIGHT_DIGITS = 3;
export const trimHeld = (held: number, water: number) =>
  held >= (1 - SWITCHING) * water ? water : trim(held);

export function trimmedInner({ rock, iron, dried, loose = 0 }: Inner): Inner {
  return {
    rock: trim(rock),
    iron: trim(iron),
    dried: trim(dried),
    ...(loose > 0 ? { loose: trim(loose) } : {}),
  };
}

export function trimmedBands(bands: Bands): Bands {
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
    bare: bands.bare.map(trim),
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

export function talliedOf(record: Tally): Partial<Surface> {
  return {
    gases: record.gases.map(trim),
    light: trim(record.light),
    hue: trim(record.hue),
    weathered: trim(record.weathered?.land ?? 0),
    altered: trim(record.weathered?.sea ?? 0),
    reducing: trim(record.breath === null ? 0 : reducingOf(record.breath.given)),
    freeing: trim(record.breath?.freeing ?? 0),
    buried: trim(record.breath?.lived?.buried ?? 0),
    coming: trim(record.breath?.coming ?? 0),
    flow: trim(record.flow),
    melt: trim(record.melt),
    cycling: record.cycling,
    serpentine: trim(record.breath?.given.serpentine ?? 0),
  };
}

export function stopsOf(times: number[]): (time: number) => number {
  let at = 0;
  return (time) => {
    while (at > 0 && !(times[at - 1] <= time)) {
      at -= 1;
    }
    while (at < times.length && times[at] <= time) {
      at += 1;
    }
    return times[at] ?? Number.POSITIVE_INFINITY;
  };
}

export function trimmedLimb({ radius, heat, boiled }: Limb): Limb {
  return { radius: trim(radius), heat: trim(heat), boiled };
}

export function trimmedRain(rain: Rain): Rain {
  const kept = (values: number[]) => values.map(trim);
  return {
    fall: kept(rain.fall),
    runoff: kept(rain.runoff),
    aridity: kept(rain.aridity),
    heat: kept(rain.heat),
    hottest: kept(rain.hottest),
    coldest: kept(rain.coldest),
    iced: kept(rain.iced),
    land: kept(rain.land),
  };
}

export function trimmedLight(sent: Ultraviolet, distance: number): Ultraviolet {
  const spread = 4 * Math.PI * Real.pow(distance, 2);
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
  return {
    ...impacts,
    speed: trim(impacts.speed),
    ...(impacts.before === undefined
      ? {}
      : { before: { until: impacts.before.until, speed: trim(impacts.before.speed) } }),
    craters: trim(impacts.craters),
    thrown: trim(impacts.thrown),
  };
}

export function trimmedLineage(lineage: Lineage): Lineage {
  return {
    ...lineage,
    window: trim(lineage.window),
    surface: trim(lineage.surface),
    vents: trim(lineage.vents),
  };
}

export function trimmedWinter(winter: Winter): Winter {
  const kept = (shares: number[]) =>
    shares.some((share) => share > 0) ? shares.map((share) => Math.round(100 * share) / 100) : [];
  const told = (spells: number[][]) =>
    spells.map((ends) => ends.map((end) => Math.round(1000 * end) / 1000));
  return {
    sea: kept(winter.sea),
    land: kept(winter.land),
    lands: winter.lands.map(trim),
    ...(winter.spells === undefined
      ? {}
      : { spells: { sea: told(winter.spells.sea), land: told(winter.spells.land) } }),
  };
}

const trimmedParting = ({ core, metal, rock, ice }: Parting): Parting => ({
  core: trim(core),
  metal: trim(metal),
  rock: trim(rock),
  ice: trim(ice),
});

const trimmedBand = ({ share, foot, top, melt }: Band): Band => ({
  share: trim(share),
  foot: trim(foot),
  top: trim(top),
  melt: trim(melt),
});

const trimmedHeats = ({ core, rock, mix, sea, flow }: Heats): Heats => ({
  core: core === null ? null : trim(core),
  rock: rock.map(trimmedBand),
  mix: mix.map(trimmedBand),
  sea: sea === null ? null : { heat: trim(sea.heat), melt: trim(sea.melt) },
  flow: trim(flow),
});

export function trimmed(physics: Physics): Physics {
  return {
    ...(physics.vent === undefined ? {} : { vent: physics.vent }),
    ...(physics.molten === undefined ? {} : { molten: physics.molten }),
    ...(physics.before === undefined
      ? {}
      : {
          before: physics.before.map((before) => ({
            ...before,
            mass: trim(before.mass),
            radius: trim(before.radius),
          })),
        }),
    ...(physics.remade === undefined ? {} : { remade: physics.remade }),
    ...(physics.tide === undefined ? {} : { tide: trim(physics.tide) }),
    ...(physics.laid === undefined ? {} : { laid: trim(physics.laid) }),
    ...(physics.lock === undefined ? {} : { lock: trim(physics.lock) }),
    ...(physics.pulls === undefined ? {} : { pulls: physics.pulls }),
    ...(physics.grounds === undefined ? {} : { grounds: physics.grounds }),
    ...(physics.sulfur === undefined ? {} : { sulfur: trim(physics.sulfur) }),
    ...(physics.silicon === undefined ? {} : { silicon: trim(physics.silicon) }),
    ...(physics.decay === undefined ? {} : { decay: physics.decay }),
    ...(physics.thorium === undefined ? {} : { thorium: trim(physics.thorium) }),
    ...(physics.potassium === undefined ? {} : { potassium: trim(physics.potassium) }),
    ...(physics.bands === undefined ? {} : { bands: trimmedBands(physics.bands) }),
    ...(physics.winter === undefined ? {} : { winter: trimmedWinter(physics.winter) }),
    ...(physics.rain === undefined ? {} : { rain: trimmedRain(physics.rain) }),
    ...(physics.limb === undefined ? {} : { limb: trimmedLimb(physics.limb) }),
    ...(physics.radiant === undefined ? {} : { radiant: trim(physics.radiant) }),
    ...(physics.impacts === undefined ? {} : { impacts: trimmedImpacts(physics.impacts) }),
    ...(physics.biota === undefined ? {} : { biota: trimmedLineage(physics.biota) }),
    ...(physics.detail === undefined ? {} : { detail: physics.detail }),
    ...(physics.metals === undefined ? {} : { metals: trim(physics.metals) }),
    ...(physics.hot === undefined ? {} : { hot: physics.hot }),
    ...(physics.parting === undefined ? {} : { parting: trimmedParting(physics.parting) }),
    ...(physics.heats === undefined ? {} : { heats: trimmedHeats(physics.heats) }),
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
    age: physics.age,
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
      ...(disk.feed === undefined ? {} : { feed: trim(disk.feed) }),
    })),
  };
}
