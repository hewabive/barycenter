import { bounded } from "../bin/watch.ts";
import {
  CARBON_KEPT,
  CARBON_PER_WATER,
  CARBON_WEIGHT,
  DIOXIDE_WEIGHT,
  EARTH_OCEAN,
  freedOf,
} from "../src/carbon.ts";
import {
  classOf,
  EARTH_MASS,
  GIGAYEAR,
  type Physics,
  sketchSystem,
  surveySystem,
} from "../src/index.ts";
import { radiusOf } from "../src/interior.ts";
import { coredOf } from "../src/lots.ts";
import { gravityOf, iceOf, openOf, partialOf } from "../src/physics.ts";
import { type Probe, probeOf } from "../src/probe.ts";
import { laidRun, SOLAR_NOW } from "../src/runs.ts";
import { type Named, RUNS } from "../src/solar.ts";
import { createSystem } from "../src/stub.ts";
import { GASES, type Gas, type Sketch, type Surface } from "../src/types.ts";
import { type Bound, type Cell, type Measure, type Row, STANDING } from "./compare.ts";

const BAR = 1e5;
const HEAT_DIGITS = 4;
const DIGITS = 3;
const TRACE = 1e-6;
const SEED = 11;
const EARTH_IRON = 0.325;
const BARE_ROCK = { iron: EARTH_IRON, rock: 1 - EARTH_IRON, ice: 0, gas: 0 };
const OXYGEN_WEIGHT = 0.032;
const OXYGEN_IN_WATER = 8 / 9;
const SOLAR_AGE = 4.567 * GIGAYEAR;
const MEGAYEAR = 1e-3 * GIGAYEAR;

const TURNS_READ = 5;
const TURNS = "turns";

export function turnsOf(past: readonly Surface[]): number[] | null {
  const { cycling, turns } = past.at(-1) ?? {};
  if (cycling !== true || turns === undefined) {
    return null;
  }
  let span = 0;
  let open = 0;
  for (let at = past.length - 1; at > 0 && span < TURNS_READ * turns.period; at--) {
    const { turns: passed, since } = past[at];
    if (passed === undefined) {
      break;
    }
    const lasted = since - past[at - 1].since;
    span += lasted;
    open += lasted * passed.warm;
  }
  const { froze, thawed } = turns.dioxide;
  return [turns.period / MEGAYEAR, span > 0 ? open / span : turns.warm, froze / BAR, thawed / BAR];
}

function read(physics: Physics): Cell[] {
  const turned = turnsOf(physics.vent?.past ?? []);
  if (turned !== null) {
    const told = turned.map((value) => Number(value.toPrecision(DIGITS)));
    return ["freezes and thaws", ...STANDING.map(() => TURNS), ...told];
  }
  const gases: Gas[] = ["nitrogen", "carbon dioxide", "oxygen", "water"];
  const barsOf = (gas: Gas) => partialOf(physics, GASES.indexOf(gas)) / BAR;
  const bars = [physics.air / BAR, ...gases.map(barsOf)];
  const methane = barsOf("methane");
  const shares = [...bars, openOf(physics), iceOf(physics), methane].map((value) =>
    value < TRACE ? 0 : Number(value.toPrecision(DIGITS)),
  );
  return [classOf(physics), Number(physics.heat.toPrecision(HEAT_DIGITS)), ...shares];
}

function laidFor<T>(what: string, group: string, detail: number, lay: () => T): T {
  return bounded(`${what} of pnpm gate --group ${group} at detail ${detail}`, lay);
}

interface Planned {
  name: string;
  bounds: Bound[];
  lay: (detail: number) => Physics;
}

function rowOf({ name, bounds, lay }: Planned, detail: number): Row {
  return { name, cells: read(lay(detail)), bounds };
}

interface Ruled {
  most: number;
  source: string;
}

interface Rock {
  name: string;
  suns: number;
  age: number;
  light: number;
  earths: number;
  luck?: number;
  air?: Ruled;
  dioxide?: Ruled;
}

const LTT_1445_B: Rock = {
  name: "LTT 1445 A b",
  suns: 0.257,
  age: 4,
  light: 5.43,
  earths: 2.38,
  air: { most: 0.1, source: "Ih and others 2026, at 97.5 percent" },
  dioxide: { most: 6e-4, source: "Ih and others 2026, at 97.5 percent" },
};
const FAST_LUCK = 0.25;

const ROCKS: Rock[] = [
  {
    name: "LHS 3844 b",
    suns: 0.158,
    age: 7.8,
    light: 81,
    earths: 2.25,
    air: {
      most: 10,
      source: "Kreidberg and others 2019, every air they test ruled out over 10 bar",
    },
    dioxide: {
      most: 0.006,
      source: "Kreidberg and others 2019, air of carbon dioxide ruled out from 0.006 bar",
    },
  },
  {
    name: "GJ 486 b",
    suns: 0.312,
    age: 6.6,
    light: 39,
    earths: 2.77,
    air: {
      most: 10,
      source: "Weiner Mansfield and others 2024, every air they test a poor fit over 10 bar",
    },
    dioxide: {
      most: 1e-4,
      source: "Weiner Mansfield and others 2024, pure carbon dioxide a poor fit from 10^-4 bar",
    },
  },
  {
    name: "TOI-1468 b",
    suns: 0.3527,
    age: 5,
    light: 36,
    earths: 3.04,
    dioxide: {
      most: 1,
      source: "Meier Valdés and others 2025, pure carbon dioxide ruled out over 1 bar",
    },
  },
  { name: "LHS 1478 b", suns: 0.2301, age: 5.6, light: 21, earths: 2.33 },
  {
    name: "GJ 1132 b",
    suns: 0.1945,
    age: 5,
    light: 19.3,
    earths: 1.84,
    air: { most: 100, source: "Xue and others 2024, every air they test ruled out at 100 bar" },
    dioxide: {
      most: 0.006,
      source: "Xue and others 2024, pure carbon dioxide ruled out over 0.006 bar",
    },
  },
  {
    name: "GJ 3929 b",
    suns: 0.33,
    age: 5,
    light: 17.3,
    earths: 1.13,
    dioxide: {
      most: 0.05,
      source: "Xue and others 2025, pure carbon dioxide ruled out at 0.05 bar",
    },
  },
  { name: "GJ 357 b", suns: 0.3455, age: 5, light: 13.8, earths: 2.05 },
  {
    name: "LTT 1445 A c",
    suns: 0.257,
    age: 4,
    light: 11.1,
    earths: 1.2,
    dioxide: {
      most: 1,
      source: "Ih and others 2026, 1 bar or more with 1 percent of carbon dioxide ruled out",
    },
  },
  LTT_1445_B,
  { ...LTT_1445_B, name: "LTT 1445Ab fast", luck: FAST_LUCK },
  {
    name: "LHS 1140 c",
    suns: 0.18,
    age: 5,
    light: 5,
    earths: 1.91,
    dioxide: {
      most: 0.01,
      source: "Fortune and others 2025, pure carbon dioxide ruled out from 0.01 bar",
    },
  },
  {
    name: "TRAPPIST-1 b",
    suns: 0.0898,
    age: 7.6,
    light: 4.15,
    earths: 1.374,
    dioxide: {
      most: 0.003,
      source: "Ih and others 2023, pure carbon dioxide ruled out over 0.003 bar",
    },
  },
  {
    name: "TRAPPIST-1 c",
    suns: 0.0898,
    age: 7.6,
    light: 2.214,
    earths: 1.308,
    air: { most: 100, source: "Zieba and others 2023, every air they test ruled out from 100 bar" },
    dioxide: {
      most: 0.1,
      source: "Zieba and others 2023, pure carbon dioxide ruled out from 0.1 bar",
    },
  },
  { name: "TRAPPIST-1 f", suns: 0.0898, age: 7.6, light: 0.373, earths: 1.039 },
];

const WATERS = [1e-4, 1e-3, 3e-3, 5e-3, 1e-2, 2e-2];
export const BARE_GUARD =
  "docs/nature, a guard with no target: measured bare at a water not known, met at another";
const LATE_GAS = new Set(
  ["LTT 1445 A b", "LTT 1445Ab fast"].flatMap((name) =>
    WATERS.slice(3).map((water) => `${name} ${water}`),
  ),
);
const LATE_GAS_ISSUE = "#697";

function rockDioxideOf(earths: number, water: number): number {
  const mass = earths * EARTH_MASS;
  const radius = radiusOf(mass, BARE_ROCK);
  const face = 4 * Math.PI * radius ** 2;
  const pull = gravityOf(mass, radius);
  const gathered = Math.min(CARBON_PER_WATER * (water - coredOf(water, mass)), CARBON_KEPT) * mass;
  const kept = gathered * (1 - freedOf(BARE_ROCK.rock * mass, face, pull));
  return (kept * (DIOXIDE_WEIGHT / CARBON_WEIGHT) * pull) / face / BAR;
}

function bareBounds({ name, earths, air, dioxide }: Rock, water: number): Bound[] {
  const ruled: [Measure, Ruled | undefined][] = [
    ["air", air],
    ["dioxide", dioxide],
  ];
  if (LATE_GAS.has(`${name} ${water}`)) {
    const said = ruled.flatMap(([of, bound]) =>
      bound === undefined ? [] : [`${of} at most ${bound.most} bar by ${bound.source}`],
    );
    const most = Number(rockDioxideOf(earths, water).toPrecision(DIGITS));
    const kept = `held to the ${most} bar of carbon dioxide its rock keeps at its freeze, so gas made twice or a first air that stays breaks it`;
    return [
      {
        of: "dioxide",
        most,
        source: [BARE_GUARD, ...said, kept].join("; "),
        issue: LATE_GAS_ISSUE,
      },
    ];
  }
  return ruled.flatMap(([of, bound]) => (bound === undefined ? [] : [{ of, ...bound }]));
}

const MEASURED: Planned[] = WATERS.flatMap((water) =>
  ROCKS.map((rock) => {
    const { name, suns, age, light, earths, luck } = rock;
    const row = `${name} ${water}`;
    return {
      name: row,
      bounds: bareBounds(rock, water),
      lay: (detail) =>
        laidFor(`the row "${row}"`, "measured", detail, () =>
          probeOf({
            suns,
            age: age * GIGAYEAR,
            light,
            earths,
            water,
            tied: true,
            seed: SEED,
            detail,
            ...(luck === undefined ? {} : { luck }),
          }),
        ),
    };
  }),
);

function measured(detail: number): Row[] {
  return MEASURED.map((planned) => rowOf(planned, detail));
}

interface Lone extends Omit<Probe, "suns" | "age" | "water"> {
  name: string;
  oceans?: number;
  water?: number;
  bounds?: Bound[];
}

const YOUNG = "wide by the default of docs/aims.md for a young model";
const YOUNG_HEAT = 0.1;
const YOUNG_FACTOR = 2;

interface Span {
  least: number;
  most: number;
}

function heatNear(kelvin: number): Span {
  const edge = (share: number) => Number((kelvin * share).toPrecision(HEAT_DIGITS));
  return { least: edge(1 - YOUNG_HEAT), most: edge(1 + YOUNG_HEAT) };
}

function pressureNear(bar: number): Span {
  const edge = (times: number) => Number((bar * times).toPrecision(DIGITS));
  return { least: edge(1 / YOUNG_FACTOR), most: edge(YOUNG_FACTOR) };
}

const AIRLESS: Bound = {
  of: "air",
  most: TRACE,
  source:
    "Stern 1999 and Roth and others 2021, each under 10^-10 bar, under the least the gate reads",
};
const AIRLESS_WET: Bound = {
  of: "air",
  most: TRACE,
  source: "chosen: airless as measured, on water beyond any published",
};
const EARTH_OCEANS = 4.12;
const EARTH_HEAT = 288;
const EARTH_BAR = 1.014;
const EARTH_SPAN = heatNear(EARTH_HEAT);
const EARTH_WARMTH: Bound = {
  of: "heat",
  ...EARTH_SPAN,
  source: `Lécuyer and others 2000, ${EARTH_HEAT} K, ${YOUNG}`,
};
const EARTH_AIR: Bound = {
  of: "air",
  ...pressureNear(EARTH_BAR),
  source: `Johnson and Goldblatt 2015, ${EARTH_BAR} bar, ${YOUNG}`,
};
const MARS_HEAT = 202;
const MARS_WARMTH: Bound = {
  of: "heat",
  ...heatNear(MARS_HEAT),
  source: `Haberle 2013 as Méndez and Rivera-Valentín 2017 give it, ${MARS_HEAT} K over its face, 214 K by the fourth power, ${YOUNG}`,
};
const TITAN_HEAT = 93.65;
const TITAN_MET = 73;
const TITAN_WARMTH: Bound = {
  of: "heat",
  ...heatNear(TITAN_HEAT),
  least: TITAN_MET,
  source: `Jennings and others 2016, Huygens at 10° S ${TITAN_HEAT} ± 0.25 K, ${YOUNG}, held down to ${TITAN_MET} K, what the model meets with no air`,
  issue: "#68",
};
const LIFELESS: Bound[] = [
  {
    of: "heat",
    least: EARTH_SPAN.least,
    most: 325,
    source: "the Earth with life up to Lenton and von Bloh 2001",
  },
  { of: "nitrogen", least: 0.82, most: 0.95, source: "Stüeken and others 2016", issue: "#78" },
];
const MARS = { light: 0.431, earths: 0.107 };
const MERCURY = { light: 6.67, earths: 0.055, iron: 0.7 };
const MOON = { light: 1, earths: 0.0123, iron: 0.02 };
const ICY = { iron: 0.2, beyond: true };

const LONE: Lone[] = [
  {
    name: "Earth lifeless",
    light: 1,
    earths: 1,
    oceans: EARTH_OCEANS,
    living: () => null,
    bounds: LIFELESS,
  },
  { name: "Mars 0.07 oceans", ...MARS, oceans: 0.07, bounds: [MARS_WARMTH] },
  { name: "cold world of Mars's mass, 0.3 oceans", ...MARS, oceans: 0.3 },
  { name: "Mercury 0.0001", ...MERCURY, water: 1e-4, bounds: [AIRLESS] },
  { name: "Mercury 0.01", ...MERCURY, water: 1e-2, bounds: [AIRLESS_WET] },
  { name: "Moon 0.0001", ...MOON, water: 1e-4, bounds: [AIRLESS] },
  { name: "Moon 0.01", ...MOON, water: 1e-2, bounds: [AIRLESS_WET] },
  { name: "Ganymede at the Earth", light: 1, earths: 0.0248, water: 0.4, iron: 0.2 },
  {
    name: "Ganymede",
    ...ICY,
    light: 0.037,
    earths: 0.0248,
    water: 0.4,
    bounds: [AIRLESS],
  },
  { name: "Europa", ...ICY, light: 0.037, earths: 0.00804, water: 0.08, bounds: [AIRLESS] },
  {
    name: "Titan",
    ...ICY,
    light: 0.011,
    earths: 0.0225,
    water: 0.4,
    bounds: [TITAN_WARMTH],
  },
];

const LONE_PLANNED: Planned[] = LONE.map(({ name, oceans, water, bounds = [], ...rest }) => {
  const gathered = oceans === undefined ? water : oceansOf(oceans, rest.earths);
  return {
    name,
    bounds,
    lay: (detail) =>
      laidFor(`the row "${name}"`, "solar", detail, () =>
        probeOf({
          ...rest,
          suns: 1,
          age: SOLAR_AGE,
          vigor: 0.7,
          detail,
          ...(gathered === undefined ? {} : { water: gathered }),
        }),
      ),
  };
});

const LIVING: Planned = {
  name: "Earth living",
  bounds: [EARTH_WARMTH, EARTH_AIR],
  lay: (detail) => {
    const { home, bodies } = laidFor('the row "Earth living"', "solar", detail, () =>
      createSystem(1),
    );
    return bodies[home].physics;
  },
};

function solar(detail: number): Row[] {
  const lone = LONE_PLANNED.map((planned) => rowOf(planned, detail));
  return [rowOf(LIVING, detail), ...lone];
}

const VENUS = { light: 1.91, earths: 0.815 };
const VENUS_MASS = VENUS.earths * EARTH_MASS;
const LIKE_EARTH = Number((EARTH_OCEANS * VENUS.earths).toPrecision(3));
const OCEANS = [0.97, 1.74, 2, 2.5, 3, LIKE_EARTH, 3.48, 5, 6.95, 12.2];
const ON_EARTH_WATER = "on the Earth's water for its mass";
const VENUS_HEAT = 735;
const VENUS_BAR = 92;
const VENUS_DIOXIDE_SHARE = 0.965;
const VENUS_OXYGEN = 2e-4;
const ON_EARTH_BOUNDS: Bound[] = [
  {
    of: "heat",
    ...heatNear(VENUS_HEAT),
    source: `Lécuyer and others 2000, ${VENUS_HEAT} K, ${YOUNG}, ${ON_EARTH_WATER}`,
  },
  {
    of: "dioxide",
    ...pressureNear(VENUS_BAR * VENUS_DIOXIDE_SHARE),
    source: `Johnson and Goldblatt 2015, ${VENUS_DIOXIDE_SHARE * 100} percent of ${VENUS_BAR} bar, ${YOUNG}, ${ON_EARTH_WATER}`,
  },
];
export const REACHED_KEPT = { least: 0.07, most: 3.3 };
export const REACHED = `Venus as measured, reached from at least one of the ${REACHED_KEPT.least} to ${REACHED_KEPT.most} oceans kept from the core that Krissansen-Totton and others 2021 reach it from`;
export const GUARDED =
  "docs/nature, a guard with no target: published runs reach Venus from at least one water, not from each";
export const UNREACHED =
  "docs/nature, a guard with no target, past the water published runs reach Venus from";
const OXYGEN_FREE = new Set([0.97]);
const VENUS_MELT_ISSUE = "#693";
const VENUS_CLEAN_ISSUE = "#765";

function oceansOf(oceans: number, earths: number): number {
  return (oceans * EARTH_OCEAN) / (earths * EARTH_MASS);
}

export function keptOf(oceans: number): number {
  const water = oceansOf(oceans, VENUS.earths);
  return ((water - coredOf(water, VENUS_MASS)) * VENUS_MASS) / EARTH_OCEAN;
}

function waterOxygenOf(kept: number): number {
  const radius = radiusOf(VENUS_MASS, BARE_ROCK);
  const over = gravityOf(VENUS_MASS, radius) / (4 * Math.PI * radius ** 2) / BAR;
  const oxygen = (OXYGEN_IN_WATER * kept * EARTH_OCEAN) / OXYGEN_WEIGHT;
  const dioxide = (CARBON_PER_WATER * kept * EARTH_OCEAN) / CARBON_WEIGHT;
  const mean = (oxygen * OXYGEN_WEIGHT + dioxide * DIOXIDE_WEIGHT) / (oxygen + dioxide);
  return oxygen * mean * over;
}

function oxygenBound(oceans: number): Bound {
  const kept = keptOf(oceans);
  const here = `${Number(kept.toPrecision(DIGITS))} kept here`;
  if (OXYGEN_FREE.has(oceans)) {
    return {
      of: "oxygen",
      most: VENUS_OXYGEN,
      source: `${REACHED}, under the 10^15 kg of oxygen, about 0.2 mbar, of their Venus, ${here}`,
      missed: VENUS_CLEAN_ISSUE,
    };
  }
  const reached = kept >= REACHED_KEPT.least && kept <= REACHED_KEPT.most;
  const most = Number(waterOxygenOf(kept).toPrecision(DIGITS));
  return {
    of: "oxygen",
    most,
    source: `${reached ? GUARDED : UNREACHED}, ${here}; held to the ${most} bar of oxygen in all that water, so oxygen made of more than it breaks it`,
    ...(reached ? { issue: VENUS_MELT_ISSUE } : {}),
  };
}

function freeBounds(oceans: number): Bound[] {
  return [...(oceans === LIKE_EARTH ? ON_EARTH_BOUNDS : []), oxygenBound(oceans)];
}

const VENUSES: Planned[] = OCEANS.map((oceans) => {
  const water = oceansOf(oceans, VENUS.earths);
  const row = `free ${oceans} oceans`;
  return {
    name: row,
    bounds: freeBounds(oceans),
    lay: (detail) =>
      laidFor(`the row "${row}"`, "venus", detail, () =>
        probeOf({ ...VENUS, suns: 1, age: SOLAR_AGE, water, seed: SEED, detail }),
      ),
  };
});

function venus(detail: number): Row[] {
  return VENUSES.map((planned) => rowOf(planned, detail));
}

interface Twin extends Omit<Probe, "age" | "marked" | "detail"> {
  name: string;
  own: number;
  ages: (number | null)[];
}

const TWINS: Twin[] = [
  {
    name: "Oltua",
    own: 0.778481,
    ages: [null, 2.2, 2.34, 2.346, 2.347, 2.35, 2.366, 2.369, 2.38],
    suns: 1.59817,
    orbit: 1.29145,
    earths: 2.09593,
    kept: 0.0102252,
    iron: 0.371749,
    vent: 0.0106765,
    keeps: 0.681945,
    vigor: 0.245492,
    redox: -1.03425,
    carbon: 0.48104,
    nitrogen: 0.991736,
    sulfur: 0.000380243,
    origin: 2863447175,
    turn: 9092.63,
    stretch: 0.104042,
    lean: 0.359874,
    luck: 0.435545,
    whole: 38.3973 * MEGAYEAR,
    clear: 2.03634 * MEGAYEAR,
  },
  {
    name: "Kenox",
    own: 0.778481,
    ages: [null, 2.34, 2.346, 2.347, 2.35, 2.369, 2.38],
    suns: 1.59817,
    orbit: 12.5986,
    earths: 0.153294,
    kept: 0.550485,
    iron: 0.0866095,
    beyond: true,
    blend: { nitrogen: 1, methane: 0.0444513, "carbon dioxide": 0.72023, ammonia: 0.00165125 },
    vent: 0.901205,
    keeps: 0.0344214,
    vigor: 0.411487,
    redox: 1.3579,
    carbon: 1.47096,
    nitrogen: 0,
    sulfur: 0.213,
    origin: 2171301103,
    turn: 164664,
    stretch: 0.126385,
    lean: 0.126026,
    luck: 0.435545,
    whole: 53.9157 * MEGAYEAR,
    clear: 2.03634 * MEGAYEAR,
  },
  {
    name: "Norath",
    own: 0.376201,
    ages: [null, 0.98, 1.1, 1.15],
    suns: 2.06376,
    orbit: 5.00064,
    earths: 0.918686,
    kept: 0.0000705687,
    iron: 0.327546,
    vent: 67.2204,
    keeps: 0.294732,
    vigor: 0.633222,
    redox: -0.949028,
    carbon: 1.36786,
    nitrogen: 1.09171,
    sulfur: 0.0344911,
    origin: 3838677533,
    turn: 40692,
    stretch: 0.0162049,
    lean: 0.131447,
    luck: 0.496481,
    whole: 100.008 * MEGAYEAR,
    clear: 2.43515 * MEGAYEAR,
  },
  {
    name: "Hal",
    own: 0.315157,
    ages: [0.01, 0.1],
    suns: 0.412058,
    orbit: 0.147104,
    earths: 0.35971,
    kept: 0.0474953,
    iron: 0.320345,
    vent: 0.169135,
    keeps: 0.640881,
    vigor: 0.141469,
    redox: -1.89992,
    carbon: 1.07141,
    nitrogen: 0.863016,
    sulfur: 0.040959,
    origin: 2816168733,
    tied: true,
    stretch: 0.00403364,
    lean: 0.264001,
    luck: 0.713098,
    whole: 3.87405 * MEGAYEAR,
    clear: 0.45598 * MEGAYEAR,
  },
  {
    name: "Moliis",
    own: 3.4559,
    ages: [null],
    suns: 0.536085,
    orbit: 0.216346,
    earths: 0.530916,
    kept: 0.0428312,
    iron: 0.297977,
    vent: 0.135804,
    keeps: 0.199745,
    vigor: 0.191378,
    redox: 3.22076,
    carbon: 2.04143,
    nitrogen: 0.918907,
    sulfur: 0.0267343,
    origin: 2915036675,
    tied: true,
    stretch: 0.00035934,
    lean: 0.229059,
    luck: 0.02704,
    whole: 3.62931 * MEGAYEAR,
    clear: 0.213483 * MEGAYEAR,
  },
  {
    name: "Nomion",
    own: 5.51373,
    ages: [null],
    suns: 0.422019,
    orbit: 0.12952,
    earths: 0.591001,
    kept: 0.0911485,
    iron: 0.329617,
    vent: 0.183753,
    keeps: 0.475615,
    vigor: 0.215951,
    redox: -0.824345,
    carbon: 2.14749,
    nitrogen: 1.14668,
    sulfur: 0.0209954,
    origin: 2925834802,
    tied: true,
    stretch: 0.0000235079,
    lean: 0.259973,
    luck: 0.0509098,
    whole: 9.10322 * MEGAYEAR,
    clear: 0.709906 * MEGAYEAR,
  },
  {
    name: "Vivem",
    own: 7.2496,
    ages: [null],
    suns: 0.27495,
    orbit: 0.0930651,
    earths: 0.199449,
    kept: 0.130949,
    iron: 0.141356,
    vent: 3.23395,
    keeps: 0.166237,
    vigor: 0.133198,
    redox: 3.06577,
    carbon: 1.09619,
    nitrogen: 0.9045,
    sulfur: 0.0334271,
    origin: 2764858902,
    tied: true,
    stretch: 0.00412942,
    lean: 0.125238,
    luck: 0.0499263,
    whole: 2.27535 * MEGAYEAR,
    clear: 4.41195 * MEGAYEAR,
  },
  {
    name: "Elves",
    own: 4.12135,
    ages: [null],
    suns: 0.127367,
    orbit: 0.0502428,
    earths: 2.00776,
    kept: 0.085074,
    iron: 0.365962,
    vent: 0.00621943,
    keeps: 0.294501,
    vigor: 0.842099,
    redox: 1.49315,
    carbon: 2.49094,
    nitrogen: 0.806017,
    sulfur: 0.0662663,
    origin: 3725136522,
    tied: true,
    stretch: 0.00000655121,
    lean: 0.385104,
    luck: 0.309807,
    whole: 11.3682 * MEGAYEAR,
    clear: 5.33202 * MEGAYEAR,
  },
  {
    name: "Hashal",
    own: 4.31053,
    ages: [null],
    suns: 0.146018,
    orbit: 0.0131951,
    earths: 8.6459,
    kept: 0.0242498,
    iron: 0.522514,
    vent: 3.82721,
    keeps: 0.220887,
    vigor: 0.120803,
    redox: 2.3717,
    carbon: 1.8642,
    nitrogen: 0.942661,
    sulfur: 0.0000103446,
    origin: 3132526163,
    tied: true,
    stretch: 0.00447104,
    lean: 0.0453476,
    luck: 0.628675,
    whole: 31.7613 * MEGAYEAR,
    clear: 8.3799 * MEGAYEAR,
  },
  {
    name: "Rimith",
    own: 4.72596,
    ages: [null],
    suns: 0.341886,
    orbit: 0.170702,
    earths: 0.848947,
    kept: 0.246836,
    iron: 0.179772,
    vent: 0.0125469,
    keeps: 0.830522,
    vigor: 0.0533562,
    redox: -0.142848,
    carbon: 2.17528,
    nitrogen: 0.881722,
    sulfur: 0.15424,
    origin: 3004472273,
    tied: true,
    stretch: 0.000122331,
    lean: 0.148861,
    luck: 0.968349,
    whole: 10.698 * MEGAYEAR,
    clear: 5.18723 * MEGAYEAR,
  },
  {
    name: "Nomir",
    own: 2.2367,
    ages: [null],
    suns: 0.0808286,
    orbit: 0.0644571,
    earths: 1.3828,
    kept: 0.0210574,
    iron: 0.282752,
    vent: 0.352037,
    keeps: 0.575182,
    vigor: 0.765682,
    redox: 0.326399,
    carbon: 1.74918,
    nitrogen: 1.18204,
    sulfur: 0.213,
    origin: 3619759390,
    tied: true,
    stretch: 0.000281824,
    lean: 0.244364,
    luck: 0.802068,
    whole: 18.964 * MEGAYEAR,
    clear: 8.35959 * MEGAYEAR,
  },
  {
    name: "Hadoon",
    own: 2.42338,
    ages: [null],
    suns: 0.351731,
    orbit: 0.168843,
    earths: 0.0921282,
    kept: 0.194081,
    iron: 0.27964,
    vent: 4.17524,
    keeps: 0.687433,
    vigor: 0.0513301,
    redox: -0.196003,
    carbon: 1.80007,
    nitrogen: 0.957552,
    sulfur: 0.132731,
    origin: 3008432049,
    tied: true,
    stretch: 0.000340327,
    lean: 0.0779121,
    luck: 0.991711,
    whole: 0.503165 * MEGAYEAR,
    clear: 0.831313 * MEGAYEAR,
  },
  {
    name: "Suis",
    own: 5.54066,
    ages: [null],
    suns: 0.767176,
    orbit: 0.713534,
    earths: 0.371023,
    kept: 0.0627687,
    iron: 0.300361,
    vent: 0.0265381,
    keeps: 0.807341,
    vigor: 0.927657,
    redox: 3.57255,
    carbon: 1.67861,
    nitrogen: 1.07887,
    sulfur: 0.124829,
    origin: 3279782198,
    turn: 13244.8,
    stretch: 0.0223568,
    lean: 1.02033,
    luck: 0.551422,
    whole: 10.2436 * MEGAYEAR,
    clear: 6.64 * MEGAYEAR,
  },
  {
    name: "Arras",
    own: 9.13409,
    ages: [null],
    suns: 0.0973552,
    orbit: 0.0389763,
    earths: 0.463662,
    kept: 0.0258696,
    iron: 0.549589,
    vent: 0.0103543,
    keeps: 0.832848,
    vigor: 0.689489,
    redox: 3.55034,
    carbon: 0.791965,
    nitrogen: 0.869804,
    sulfur: 0.0714775,
    origin: 3984709414,
    tied: true,
    stretch: 0.000298423,
    lean: 0.443328,
    luck: 0.901194,
    whole: 2.89567 * MEGAYEAR,
    clear: 17.1827 * MEGAYEAR,
  },
];

const TWINNED: Planned[] = TWINS.flatMap(({ name, own, ages, ...probe }) =>
  ages.map((age) => {
    const row = age === null ? name : `${name} ${age}`;
    return {
      name: row,
      bounds: [],
      lay: (detail) =>
        laidFor(`the row "${row}"`, "twins", detail, () =>
          probeOf({ ...probe, age: (age ?? own) * GIGAYEAR, marked: true, detail }),
        ),
    };
  }),
);

function twins(detail: number): Row[] {
  return TWINNED.map((planned) => rowOf(planned, detail));
}

const MADE = ["R0", "tuned"] as const;

function made(detail: number): Row[] {
  return MADE.flatMap((run) => {
    const { bodies } = laidFor(`the rows of run ${run}`, "made", detail, () =>
      laidRun(RUNS[run], SOLAR_NOW, detail),
    );
    return (Object.keys(RUNS[run].bodies) as Named[]).map((body) => {
      const physics = bodies[body];
      if (physics === undefined) {
        throw new Error(`The model leaves no ${body} in run ${run}.`);
      }
      return { name: `${run} ${body}`, cells: read(physics) };
    });
  });
}

export const BODIES = {
  measured,
  solar,
  venus,
  twins,
  made,
};

export type Bodied = keyof typeof BODIES;

const PLANNED: Record<Bodied, Planned[]> = {
  measured: MEASURED,
  solar: [LIVING, ...LONE_PLANNED],
  venus: VENUSES,
  twins: TWINNED,
  made: [],
};

export function boundsOf(group: Bodied): ReadonlyMap<string, Bound[]> {
  return new Map(PLANNED[group].map(({ name, bounds }) => [name, bounds]));
}

const SKETCHED = 400;
const SURVEYED = 60;
const READ_AT = [0.005, 0.3, 9];
const STARS = [0.2, 1, 1.8];
const HASHED_GIGAYEAR = 3.15576e16;
const HASHED_SUN = 1.98847e30;
export const TIMED = 100;
const SKETCHES_EACH = 50;
const SURVEYS_EACH = 20;

export interface Stretch {
  name: string;
  of: "sketch" | "aged" | "starred";
  from: number;
  to: number;
}

function cut(of: Stretch["of"], first: number, last: number, each: number): Stretch[] {
  return Array.from({ length: Math.ceil((last - first + 1) / each) }, (_, at) => {
    const from = first + at * each;
    const to = Math.min(last, from + each - 1);
    return { name: `${of} ${from}-${to}`, of, from, to };
  });
}

export const TIMED_STRETCH: Stretch = {
  name: `sketch 1-${TIMED}`,
  of: "sketch",
  from: 1,
  to: TIMED,
};

export const SKETCH_STRETCHES: Stretch[] = [
  TIMED_STRETCH,
  ...cut("sketch", TIMED + 1, SKETCHED, SKETCHES_EACH),
];

export const SURVEY_STRETCHES: Stretch[] = [
  ...cut("aged", 1, SURVEYED, SURVEYS_EACH),
  ...cut("starred", 1, SURVEYED, SURVEYS_EACH),
];

export const STRETCHES: Stretch[] = [...SKETCH_STRETCHES, ...SURVEY_STRETCHES];

function counted(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, at) => from + at);
}

function hashed(call: string, lay: () => Sketch): Sketch {
  return bounded(`${call} in the group hash of pnpm gate`, lay);
}

function* laid({ of, from, to }: Stretch): Generator<() => Sketch> {
  for (const seed of counted(from, to)) {
    if (of === "sketch") {
      yield () =>
        hashed(`sketchSystem(${seed}, { star: null })`, () => sketchSystem(seed, { star: null }));
    } else if (of === "aged") {
      for (const age of READ_AT) {
        const plan = { star: null, age: age * HASHED_GIGAYEAR };
        yield () =>
          hashed(`surveySystem(${seed}, { star: null, age: ${plan.age} })`, () =>
            surveySystem(seed, plan),
          );
      }
    } else {
      for (const suns of STARS) {
        const plan = { star: suns * HASHED_SUN };
        yield () =>
          hashed(`surveySystem(${seed}, { star: ${plan.star} })`, () => surveySystem(seed, plan));
      }
    }
  }
}

export interface Hashed {
  text: string;
  seconds: number;
}

export function* textsOf(stretch: Stretch): Generator<Hashed> {
  for (const lay of laid(stretch)) {
    const start = performance.now();
    const { bodies } = lay();
    const seconds = (performance.now() - start) / 1000;
    yield { text: JSON.stringify(bodies), seconds };
  }
}
