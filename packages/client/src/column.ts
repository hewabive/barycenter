import { type Gas, gravityOf, interiorOf, type Physics, tracesOf } from "@barycenter/nature";
import { COLD_TRAP, CURVES, vaporOver } from "./clouds.ts";
import { GAS_WEIGHT, type Layer, MOLE, sentBy } from "./spectra.ts";

const GAS_CONSTANT = 8.314;
const BOLTZMANN = 1.380649e-23;
const RADIATION = 5.670374e-8;
const AIR_HEAT = 3.5 * GAS_CONSTANT;
const BAR = 1e5;
const LAPSE = 2 / 7;

const RAIN = 3;
const SPREAD = 2;
const MIXING_LEAST = 10;
const REACH_LEAST = 0.1;
const DECKS: [gas: Gas, solid: number][] = [
  ["methane", 520],
  ["ammonia", 840],
  ["water", 930],
];
const HYDROGEN_WIDE = 2.827e-10;
const HYDROGEN_WELL = 59.7;

const TOP = 1e3;
const LIT = 1e6;
const SALTY = 900;
const LEVELS = 240;

const VISCOUS_DRAG = 24;
const rushOf = (drag: number) => 0.8 * drag - 0.01 * drag ** 2;

function fallOf(radius: number, heat: number, pressure: number, gravity: number, dense: number) {
  const air = (pressure * GAS_WEIGHT) / (GAS_CONSTANT * heat);
  const molecule = 2.016e-3 / MOLE;
  const sticky =
    ((5 / 16) * Math.sqrt(Math.PI * molecule * BOLTZMANN * heat) * (heat / HYDROGEN_WELL) ** 0.16) /
    (Math.PI * HYDROGEN_WIDE ** 2 * 1.22);
  const free = (BOLTZMANN * heat) / (Math.SQRT2 * Math.PI * HYDROGEN_WIDE ** 2 * pressure);
  const slip = 1 + (1.26 * free) / radius;
  const heavy = dense - air;
  const slow = (2 * slip * gravity * radius ** 2 * heavy) / (9 * sticky);
  if ((2 * radius * air * slow) / sticky < 1) {
    return slow;
  }
  const drag = Math.log10((32 * air * gravity * radius ** 3 * heavy) / (3 * sticky ** 2));
  const rush = 10 ** (rushOf(drag) - rushOf(Math.log10(VISCOUS_DRAG)));
  return rush > 1000
    ? slip * Math.sqrt((8 * gravity * radius * heavy) / (3 * 0.45 * air))
    : (rush * sticky) / (2 * radius * air);
}

function dropOf(
  speed: number,
  heat: number,
  pressure: number,
  gravity: number,
  dense: number,
  rain: number,
) {
  const fall = (radius: number) => fallOf(radius, heat, pressure, gravity, dense);
  let [low, high] = [1e-8, 1e-1];
  for (let turn = 0; turn < 40; turn++) {
    const middle = Math.sqrt(low * high);
    [low, high] = fall(middle) < speed ? [middle, high] : [low, middle];
  }
  const steep = Math.log(fall(low) / fall(low / SPREAD)) / Math.log(SPREAD);
  return low * rain ** (1 / steep) * Math.exp(-((steep + 1) / 2) * Math.log(SPREAD) ** 2);
}

export interface Deck {
  gas: Gas;
  base: number;
  mass: number;
  drop: number;
  stalled: boolean;
  parts: { at: number; depth: number; drop: number }[];
}

export interface Column {
  masses: number[];
  methane: number[];
  decks: Deck[];
}

export interface Given {
  shares?: Partial<Record<Gas, number>>;
  heatAt?: (pressure: number) => number;
  rain?: number;
}

export function columnOf(
  physics: Physics,
  { shares = tracesOf(physics.mass), heatAt, rain = RAIN }: Given = {},
): Column {
  const gravity = gravityOf(physics.mass, physics.radius);
  const ground = heatAt === undefined ? (interiorOf(physics)?.skin ?? physics.heat) : 0;
  const trap = COLD_TRAP * physics.heat;
  const warm = heatAt ?? ((pressure) => Math.max(trap, ground * (pressure / BAR) ** LAPSE));
  const salty = ground > 0 ? BAR * (SALTY / ground) ** (1 / LAPSE) : Number.POSITIVE_INFINITY;
  const deep = Math.max(2 * TOP, Math.min(LIT * gravity, salty));
  const pressures = Array.from(
    { length: LEVELS + 1 },
    (_, at) => deep * (TOP / deep) ** (at / LEVELS),
  );
  const rise = Math.log(deep / TOP) / LEVELS;
  const layers = Array.from({ length: LEVELS }, (_, at) => {
    const pressure = Math.sqrt(pressures[at] * pressures[at + 1]);
    return { pressure, heat: warm(pressure), mass: (pressures[at] - pressures[at + 1]) / gravity };
  });
  const stable = layers.map(({ heat }, at) => {
    const next = layers[Math.min(at + 1, LEVELS - 1)].heat;
    return Math.max(REACH_LEAST, Math.log(heat / next) / rise / LAPSE);
  });
  let methane = layers.map(() => shares.methane ?? 0);
  const decks: Deck[] = [];
  let lid = LEVELS;
  for (const [gas, solid] of DECKS) {
    const curve = CURVES[gas];
    const share = shares[gas] ?? 0;
    if (curve === undefined || !(share > 0)) {
      continue;
    }
    const full = layers.map(({ pressure, heat }) => vaporOver(gas, heat) / pressure);
    const base = full.findIndex((most) => most < share);
    if (base < 0) {
      continue;
    }
    const heavy = (1e-3 * curve.weight) / GAS_WEIGHT;
    const latent = curve.ice * GAS_CONSTANT * curve.triple[0];
    const most = ((1 / (1 - 1 / heavy)) * GAS_CONSTANT * layers[base].heat) / latent;
    const byMass = (heavy * share) / (1 - share + heavy * share);
    const stalled = byMass > most;
    const parts: Deck["parts"] = [];
    const vapor = layers.map(() => share);
    let [held, mass, drop] = [share, 0, 0];
    for (let at = base; at < lid; at++) {
      const { pressure, heat, mass: air } = layers[at];
      const scale = (GAS_CONSTANT * heat) / (GAS_WEIGHT * gravity);
      const reach = scale * stable[at];
      const dense = (pressure * GAS_WEIGHT) / (GAS_CONSTANT * heat);
      const flow = RADIATION * physics.heat ** 4;
      const stirred = Math.max(
        MIXING_LEAST,
        (scale / 3) *
          stable[at] ** (4 / 3) *
          ((GAS_CONSTANT * flow) / (GAS_WEIGHT * dense * (AIR_HEAT / GAS_WEIGHT))) ** (1 / 3),
      );
      const wet = Math.max(0, held - full[at]);
      const size = dropOf(stirred / reach, heat, pressure, gravity, solid, rain);
      const load = heavy * wet * air;
      const dimmed = (1.5 * load) / (solid * size);
      mass += load;
      drop = at === base ? size : drop;
      if (dimmed > 0) {
        parts.push({ at, depth: dimmed, drop: size });
      }
      vapor[at] = Math.min(held, full[at]);
      held = Math.max(vapor[at], held - rain * wet * rise * (scale / reach));
    }
    lid = stalled ? Math.min(lid, base) : lid;
    if (gas === "methane") {
      methane = vapor;
    }
    decks.push({ gas, base: layers[base].pressure, mass, drop, stalled, parts });
  }
  return { masses: layers.map(({ mass }) => mass), methane, decks };
}

function merged(layers: Layer[]): Layer[] {
  const kept: Layer[] = [];
  for (const layer of layers) {
    const last = kept.at(-1);
    if (last?.clouds.length === 0 && layer.clouds.length === 0 && last.methane === layer.methane) {
      last.mass += layer.mass;
    } else {
      kept.push(layer);
    }
  }
  return kept;
}

export function sentOf({ masses, methane, decks }: Column, cover: number, burst = 0): number[] {
  const layers: Layer[] = masses.map((mass, at) => ({ mass, methane: methane[at], clouds: [] }));
  for (const { gas, stalled, parts } of decks) {
    const share = stalled ? burst : cover;
    for (const { at, depth, drop } of share > 0 ? parts : []) {
      layers[at].clouds.push({ dull: gas === "ammonia", depth: share * depth, drop });
    }
  }
  return sentBy(merged(layers));
}
