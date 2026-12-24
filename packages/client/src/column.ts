import {
  gravityOf,
  interiorOf,
  type Physics,
  saltedShare,
  sulfideVapor,
  type Trace,
  tracesOf,
} from "@barycenter/nature";
import { COLD_TRAP, CURVES, vaporOver } from "./clouds.ts";
import { BOLTZMANN, GAS_WEIGHT, type Layer, MOLE, sentBy, takenBy } from "./spectra.ts";

const GAS_CONSTANT = 8.314;
const RADIATION = 5.670374e-8;
const AIR_HEAT = 3.5 * GAS_CONSTANT;
const BAR = 1e5;
const LAPSE = 2 / 7;

const RAIN = 3;
const SPREAD = 2;
const MIXING_LEAST = 10;
const REACH_LEAST = 0.1;
type Ice = Trace | "salt";
interface Making {
  gas: Ice | Mineral;
  solid: number;
  weight: number;
  share: number;
  full: number[];
  latent: number;
}
const SOLIDS: Record<Ice, number> = {
  methane: 520,
  sulfide: 944,
  ammonia: 840,
  salt: 1170,
  water: 930,
};
const SULFIDE = { weight: 34, latent: 2707 * GAS_CONSTANT };
const SALT = { weight: 51, latent: 10834 * GAS_CONSTANT };
const HYDROGEN_WIDE = 2.827e-10;
const HYDROGEN_WELL = 59.7;

const TOP = 1e3;
const LIT = 1e6;
const SUN_WATER = 1e-3;
const LEAST_METAL = 1e-14;
const MINERALS = {
  sodium: { share: 3.97e-6, weight: 39.02, solid: 1856, held: [8.55, 13889, 0.5] },
  potassium: { share: 2.55e-7, weight: 74.55, solid: 1984, held: [7.611, 11382, 0] },
  zinc: { share: 8.45e-8, weight: 97.46, solid: 4090, held: [12.812, 15873, 1] },
  silicate: { share: 7.1e-5, weight: 100.39, solid: 3200, held: [11.83, 27250, 1] },
};
type Mineral = keyof typeof MINERALS;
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
  gas: Making["gas"];
  base: number;
  mass: number;
  drop: number;
  stalled: boolean;
  parts: { at: number; depth: number }[];
}

interface Level {
  pressure: number;
  heat: number;
  mass: number;
}

function makingsOf(layers: Level[], shares: Record<Trace, number>, rich: number): Making[] {
  const { ammonia, sulfide } = shares;
  const pairs = Math.min(ammonia, sulfide);
  const iceOf = (gas: "methane" | "ammonia" | "water", share: number): Making => {
    const { weight, ice, triple } = CURVES[gas];
    const full = layers.map(({ pressure, heat }) => vaporOver(gas, heat) / pressure);
    return { gas, solid: SOLIDS[gas], weight, share, full, latent: ice * GAS_CONSTANT * triple[0] };
  };
  const ices: Making[] = [
    iceOf("methane", shares.methane),
    {
      ...SULFIDE,
      gas: "sulfide",
      solid: SOLIDS.sulfide,
      share: sulfide - pairs,
      full: layers.map(({ pressure, heat }) => sulfideVapor(heat) / pressure),
    },
    iceOf("ammonia", ammonia - pairs),
    {
      ...SALT,
      gas: "salt",
      solid: SOLIDS.salt,
      share: pairs,
      full: layers.map(({ pressure, heat }) => {
        const salted = saltedShare(ammonia, sulfide, heat, pressure);
        return salted > 0 ? pairs - salted : Number.POSITIVE_INFINITY;
      }),
    },
    iceOf("water", shares.water),
  ];
  const minerals = (Object.keys(MINERALS) as Mineral[]).map((gas) => {
    const { share, weight, solid, held } = MINERALS[gas];
    const [high, steep, metals] = held;
    const full = layers.map(
      ({ pressure, heat }) =>
        (BAR / pressure) * 10 ** (high - steep / heat - metals * Math.log10(rich)),
    );
    return { gas, solid, weight, share: share * rich, full, latent: 0 };
  });
  return [...ices, ...minerals];
}

export interface Column {
  masses: number[];
  taken: number[][];
  alike: boolean[];
  decks: Deck[];
}

export interface Given {
  shares?: Partial<Record<Trace, number>>;
  heatAt?: (pressure: number) => number;
  rain?: number;
}

export function columnOf(
  physics: Physics,
  { shares: given = tracesOf(physics.mass), heatAt, rain = RAIN }: Given = {},
): Column {
  const gravity = gravityOf(physics.mass, physics.radius);
  const ground = heatAt === undefined ? (interiorOf(physics)?.skin ?? physics.heat) : 0;
  const trap = COLD_TRAP * physics.heat;
  const warm = heatAt ?? ((pressure) => Math.max(trap, ground * (pressure / BAR) ** LAPSE));
  const deep = LIT * gravity;
  const shares = { methane: 0, ammonia: 0, sulfide: 0, water: 0, ...given };
  const rich = shares.water / SUN_WATER;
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
  const makings = makingsOf(layers, shares, rich);
  const vapors = Object.fromEntries(
    makings.map(({ gas, share }) => [gas, layers.map(() => share)]),
  );
  const decks: Deck[] = [];
  let lid = LEVELS;
  for (const { gas, solid, weight, share, full, latent } of makings) {
    const base = full.findIndex((most) => most < share);
    if (!(share > 0) || base < 0) {
      continue;
    }
    const heavy = (1e-3 * weight) / GAS_WEIGHT;
    const most = ((1 / (1 - 1 / heavy)) * GAS_CONSTANT * layers[base].heat) / latent;
    const byMass = (heavy * share) / (1 - share + heavy * share);
    const stalled = byMass > most;
    const parts: Deck["parts"] = [];
    let least = share;
    const vapor = full.map((most) => {
      least = Math.min(least, most);
      return least;
    });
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
        parts.push({ at, depth: dimmed });
      }
      vapor[at] = Math.min(held, full[at]);
      held = Math.max(vapor[at], held - rain * wet * rise * (scale / reach));
    }
    lid = stalled ? Math.min(lid, base) : lid;
    vapors[gas] = vapor;
    decks.push({ gas, base: layers[base].pressure, mass, drop, stalled, parts });
  }
  const metal = (gas: Mineral, at: number) => (vapors[gas][at] > LEAST_METAL ? vapors[gas][at] : 0);
  const loads: [vapor: number[], weight: number][] = [
    [vapors.methane, CURVES.methane.weight],
    [vapors.sulfide, SULFIDE.weight],
    [vapors.ammonia, CURVES.ammonia.weight],
    [vapors.salt, SULFIDE.weight],
    [vapors.salt, CURVES.ammonia.weight],
    [vapors.water, CURVES.water.weight],
  ];
  const mixes = layers.map((_, at) => ({
    methane: vapors.methane[at],
    water: vapors.water[at],
    sodium: metal("sodium", at),
    potassium: metal("potassium", at),
  }));
  const taken = layers.map(({ mass, heat, pressure }, at) => {
    const heavy = loads.reduce(
      (sum, [vapor, weight]) => sum + vapor[at] * ((1e-3 * weight) / GAS_WEIGHT - 1),
      1,
    );
    return takenBy(mixes[at], mass / heavy, heat, pressure);
  });
  const alike = mixes.map(
    (mix, at) =>
      at > 0 &&
      mix.sodium + mix.potassium === 0 &&
      mix.methane === mixes[at - 1].methane &&
      mix.water === mixes[at - 1].water,
  );
  return { masses: layers.map(({ mass }) => mass), taken, alike, decks };
}

export function sentOf(
  { masses, taken, alike, decks }: Column,
  cover: number,
  burst = 0,
): number[] {
  const clouds = masses.map(() => 0);
  for (const { stalled, parts } of decks) {
    for (const { at, depth } of parts) {
      clouds[at] += (stalled ? burst : cover) * depth;
    }
  }
  const layers: Layer[] = [];
  masses.forEach((mass, at) => {
    const last = layers.at(-1);
    if (last !== undefined && alike[at] && clouds[at] + last.cloud === 0) {
      last.mass += mass;
      last.taken = last.taken.map((taking, color) => taking + taken[at][color]);
    } else {
      layers.push({ mass, taken: taken[at], cloud: clouds[at] });
    }
  });
  return sentBy(layers);
}
