import { EARTH_OCEAN } from "../src/carbon.ts";
import {
  classOf,
  EARTH_MASS,
  GIGAYEAR,
  type Physics,
  shareOf,
  sketchSystem,
  surveySystem,
} from "../src/index.ts";
import { iceOf, openOf } from "../src/physics.ts";
import { type Probe, probeOf } from "../src/probe.ts";
import { remadeOf, SOLAR_NOW } from "../src/remade.ts";
import { RUNS } from "../src/solar.ts";
import { createSystem } from "../src/stub.ts";
import type { Gas, Sketch } from "../src/types.ts";
import type { Bound, Cell, Row } from "./compare.ts";

const BAR = 1e5;
const HEAT_DIGITS = 4;
const DIGITS = 3;
const TRACE = 1e-6;
const SEED = 11;
const SOLAR_AGE = 4.567 * GIGAYEAR;

function read(physics: Physics): Cell[] {
  const gases: Gas[] = ["nitrogen", "carbon dioxide", "oxygen", "water"];
  const bars = [1, ...gases.map((gas) => shareOf(physics, gas))].map(
    (share) => (share * physics.air) / BAR,
  );
  const methane = (shareOf(physics, "methane") * physics.air) / BAR;
  const shares = [...bars, openOf(physics), iceOf(physics), methane].map((value) =>
    value < TRACE ? 0 : Number(value.toPrecision(DIGITS)),
  );
  return [classOf(physics), Number(physics.heat.toPrecision(HEAT_DIGITS)), ...shares];
}

interface Rock {
  name: string;
  suns: number;
  age: number;
  light: number;
  earths: number;
  bare?: { most: number; source: string };
  held?: number;
}

const ROCKS: Rock[] = [
  {
    name: "LHS 3844 b",
    suns: 0.158,
    age: 7.8,
    light: 81,
    earths: 2.25,
    bare: { most: 10, source: "Kreidberg and others 2019" },
  },
  {
    name: "GJ 486 b",
    suns: 0.312,
    age: 6.6,
    light: 39,
    earths: 2.77,
    bare: { most: 1, source: "Weiner Mansfield and others 2024" },
  },
  {
    name: "TOI-1468 b",
    suns: 0.3527,
    age: 5,
    light: 36,
    earths: 3.04,
    bare: { most: 1, source: "Meier Valdés and others 2025" },
  },
  { name: "LHS 1478 b", suns: 0.2301, age: 5.6, light: 21, earths: 2.33 },
  {
    name: "GJ 1132 b",
    suns: 0.1945,
    age: 5,
    light: 19.3,
    earths: 1.84,
    bare: { most: 1, source: "Xue and others 2024" },
    held: 60,
  },
  {
    name: "GJ 3929 b",
    suns: 0.33,
    age: 5,
    light: 17.3,
    earths: 1.13,
    bare: { most: 1, source: "Xue and others 2025" },
  },
  {
    name: "GJ 357 b",
    suns: 0.3455,
    age: 5,
    light: 13.8,
    earths: 2.05,
    bare: { most: 1, source: "Zgraggen and others 2026" },
    held: 8,
  },
  {
    name: "LTT 1445 A c",
    suns: 0.257,
    age: 4,
    light: 11.1,
    earths: 1.2,
    bare: { most: 1, source: "Ih and others 2026" },
    held: 30,
  },
  {
    name: "LTT 1445 A b",
    suns: 0.257,
    age: 4,
    light: 5.43,
    earths: 2.38,
    bare: { most: 1, source: "Ih and others 2026" },
    held: 60,
  },
  {
    name: "LHS 1140 c",
    suns: 0.18,
    age: 5,
    light: 5,
    earths: 1.91,
    bare: { most: 1, source: "Fortune and others 2025" },
    held: 25,
  },
  {
    name: "TRAPPIST-1 b",
    suns: 0.0898,
    age: 7.6,
    light: 4.15,
    earths: 1.374,
    bare: { most: 1, source: "Ih and others 2023" },
  },
  {
    name: "TRAPPIST-1 c",
    suns: 0.0898,
    age: 7.6,
    light: 2.214,
    earths: 1.308,
    bare: { most: 1, source: "Zieba and others 2023" },
  },
  { name: "TRAPPIST-1 f", suns: 0.0898, age: 7.6, light: 0.373, earths: 1.039 },
];

const WATERS = [1e-4, 1e-3, 3e-3, 5e-3, 1e-2, 2e-2];
const BARE_MOST = 3e-3;
const HELD_AT = 1e-2;

function bareBounds({ bare, held }: Rock, water: number): Bound[] {
  if (bare === undefined || (water > BARE_MOST && water !== HELD_AT)) {
    return [];
  }
  return water === HELD_AT && held !== undefined
    ? [{ of: "air", most: held, source: bare.source, issue: "#42" }]
    : [{ of: "air", most: bare.most, source: bare.source }];
}

function measured(detail: number): Row[] {
  return WATERS.flatMap((water) =>
    ROCKS.map((rock) => {
      const { name, suns, age, light, earths } = rock;
      const body = probeOf({
        suns,
        age: age * GIGAYEAR,
        light,
        earths,
        water,
        tied: true,
        seed: SEED,
        detail,
      });
      return { name: `${name} ${water}`, cells: read(body), bounds: bareBounds(rock, water) };
    }),
  );
}

interface Lone extends Omit<Probe, "suns" | "age" | "water"> {
  name: string;
  oceans?: number;
  water?: number;
  bounds?: Bound[];
}

const AS_MEASURED = "docs/nature, as the Solar System is measured";
const AIRLESS: Bound = { of: "air", most: 1e-6, source: AS_MEASURED };
const AIRLESS_WET: Bound = {
  of: "air",
  most: 1e-6,
  source: "chosen: airless as measured, on water beyond any published",
};
const EARTH_OCEANS = 4.12;
const EARTH_WARMTH: Bound = { of: "heat", least: 285, most: 291, source: AS_MEASURED };
const MARS_WARMTH: Bound = { of: "heat", least: 210, most: 220, source: AS_MEASURED };
const LIFELESS: Bound[] = [
  { of: "heat", least: 285, most: 325, source: "Lenton and von Bloh 2001" },
  { of: "nitrogen", least: 0.83, most: 0.95, source: "Stüeken and others 2016", issue: "#78" },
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
  { name: "Mars 0.3 oceans", ...MARS, oceans: 0.3, bounds: [MARS_WARMTH] },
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
    bounds: [{ of: "heat", least: 65, most: 100, source: "McKay and others 1991" }],
  },
];

function solar(detail: number): Row[] {
  const lone = LONE.map(({ name, oceans, water, bounds, ...rest }) => {
    const gathered = oceans === undefined ? water : oceansOf(oceans, rest.earths);
    const body = probeOf({
      ...rest,
      suns: 1,
      age: SOLAR_AGE,
      vigor: 0.7,
      detail,
      ...(gathered === undefined ? {} : { water: gathered }),
    });
    return { name, cells: read(body), ...(bounds === undefined ? {} : { bounds }) };
  });
  const { home, bodies } = createSystem(1);
  const living: Row = {
    name: "Earth living",
    cells: read(bodies[home].physics),
    bounds: [EARTH_WARMTH, { of: "air", least: 0.9, most: 1.1, source: AS_MEASURED }],
  };
  return [living, ...lone];
}

const VENUS = { light: 1.91, earths: 0.815 };
const LIKE_EARTH = Number((EARTH_OCEANS * VENUS.earths).toPrecision(3));
const OCEANS = [0.97, 1.74, 2, 2.5, 3, LIKE_EARTH, 3.48, 5, 6.95, 12.2];
const ON_EARTH_WATER = "docs/nature, Venus as measured, on the Earth's water for its mass";
const VENUS_BOUNDS: Bound[] = [
  { of: "heat", least: 690, most: 780, source: ON_EARTH_WATER },
  { of: "dioxide", least: 70, most: 125, source: ON_EARTH_WATER, issue: "#79" },
  { of: "oxygen", most: 97, source: ON_EARTH_WATER, issue: "#47" },
];

function oceansOf(oceans: number, earths: number): number {
  return (oceans * EARTH_OCEAN) / (earths * EARTH_MASS);
}

function venus(detail: number): Row[] {
  return [false, true].flatMap((tied) =>
    OCEANS.map((oceans) => {
      const water = oceansOf(oceans, VENUS.earths);
      const body = probeOf({ ...VENUS, suns: 1, age: SOLAR_AGE, water, tied, seed: SEED, detail });
      const bounds = !tied && oceans === LIKE_EARTH ? VENUS_BOUNDS : [];
      return { name: `${tied ? "tied" : "free"} ${oceans} oceans`, cells: read(body), bounds };
    }),
  );
}

interface Known {
  seed: number;
  names: string[];
  ages: (number | null)[];
}

const NAMED: Known[] = [
  {
    seed: 319588,
    names: ["Oltua", "Kenox"],
    ages: [null, 2.2, 2.34, 2.346, 2.347, 2.35, 2.366, 2.369, 2.38, 2.39],
  },
  { seed: 410114, names: ["Norath"], ages: [null, 0.97, 0.98, 1.05, 1.1, 1.15, 1.17] },
  { seed: 475964, names: ["Hal"], ages: [null, 0.01, 0.1, 0.237, 0.316, 0.56, 1, 2, 3.16, 4.5] },
  { seed: 727656, names: ["Moliis"], ages: [null] },
  { seed: 525269, names: ["Nomion"], ages: [null] },
  { seed: 345338, names: ["Vivem"], ages: [null] },
  { seed: 520461, names: ["Elves"], ages: [null] },
  { seed: 972, names: ["Hashal"], ages: [null] },
];

const EDGES: Known[] = [
  { seed: 144, names: ["Kelim"], ages: [null] },
  { seed: 176, names: ["Rimith"], ages: [null] },
  { seed: 9, names: ["Nomir"], ages: [null] },
  { seed: 36, names: ["Hadoon"], ages: [null] },
  { seed: 114, names: ["Suis"], ages: [null] },
  { seed: 112, names: ["Kemiis"], ages: [null] },
  { seed: 215, names: ["Arras"], ages: [null] },
  { seed: 165, names: ["Tados"], ages: [null] },
];

function known(list: Known[], detail: number): Row[] {
  return list.flatMap(({ seed, names, ages }) => {
    const sketches = ages.map((age) =>
      sketchSystem(seed, { star: null, age: age === null ? null : age * GIGAYEAR, detail }),
    );
    return names.flatMap((name) =>
      ages.map((age, at) => {
        const body = sketches[at].bodies.find((each) => each.name === name);
        return {
          name: age === null ? name : `${name} ${age}`,
          cells: body === undefined ? ["no such body"] : read(body.physics),
        };
      }),
    );
  });
}

const REMADE = ["R0", "tuned"] as const;

function made(detail: number): Row[] {
  return REMADE.flatMap((run) =>
    Object.entries(remadeOf(RUNS[run], SOLAR_NOW, detail)).map(([body, physics]) => ({
      name: `${run} ${body}`,
      cells: read(physics),
    })),
  );
}

export const BODIES = {
  measured,
  solar,
  venus,
  named: (detail: number) => known(NAMED, detail),
  edges: (detail: number) => known(EDGES, detail),
  made,
};

const SKETCHED = 400;
const SURVEYED = 60;
const READ_AT = [0.005, 0.3, 9];
const STARS = [0.2, 1, 1.8];
const HASHED_GIGAYEAR = 3.15576e16;
const HASHED_SUN = 1.98847e30;

export type Stretch = "sketch 1" | "sketch 2" | "survey";

export const STRETCHES: Stretch[] = ["sketch 1", "sketch 2", "survey"];

function counted(from: number, to: number): number[] {
  return Array.from({ length: to - from }, (_, at) => from + at);
}

function* laid(stretch: Stretch): Generator<Sketch> {
  if (stretch !== "survey") {
    const [from, to] =
      stretch === "sketch 1" ? [1, SKETCHED / 2 + 1] : [SKETCHED / 2 + 1, SKETCHED + 1];
    for (const seed of counted(from, to)) {
      yield sketchSystem(seed, { star: null });
    }
    return;
  }
  for (const seed of counted(1, SURVEYED + 1)) {
    for (const age of READ_AT) {
      yield surveySystem(seed, { star: null, age: age * HASHED_GIGAYEAR });
    }
  }
  for (const seed of counted(1, SURVEYED + 1)) {
    for (const suns of STARS) {
      yield surveySystem(seed, { star: suns * HASHED_SUN });
    }
  }
}

export function* textsOf(stretch: Stretch): Generator<string> {
  for (const { bodies } of laid(stretch)) {
    yield JSON.stringify(bodies);
  }
}
