import { EARTH_OCEAN } from "../src/carbon.ts";
import { type Field, fieldOf } from "../src/field.ts";
import { type Warmth, warmthOf } from "../src/heat.ts";
import { type Interior, interiorOf } from "../src/interior.ts";
import {
  EARTH_RADIUS,
  floodedOf,
  givenOff,
  HOUR,
  heldOf,
  moleShareOf,
  openOf,
  YEAR,
} from "../src/physics.ts";
import { type Caught, type LaidRun, LIFE_AGO, laidRun, MEGAYEAR, SOLAR_NOW } from "../src/runs.ts";
import type { Named, Run, RunName } from "../src/solar.ts";
import { GASES, type Gas, type Physics, type Surface } from "../src/types.ts";

export type Status = "CS" | "C" | "H" | "R" | "N";

export interface Paired {
  orbit: number;
  month: number;
  day: number;
  caught: Caught[];
  orbitAgo: (ago: number) => number;
}

export interface Seen {
  physics: Physics;
  warmth: () => Warmth | null;
  field: () => Field | null;
  inside: () => Interior | null;
  paired: () => Paired;
}

export const LIVING = "living Earth";

export type Seat = Named | typeof LIVING;

export type Reader = (body: Seat, ago?: number) => Seen;

export interface Part {
  body: string;
  measure: string;
  unit: string;
  least?: number;
  most?: number;
  of: (read: Reader) => number;
}

export interface Line {
  id: string;
  observable: string;
  status: Status;
  runs: RunName[];
  anyRun?: true;
  source: string;
  parts: Part[];
}

export const COUNTED: RunName[] = ["R0", "R1", "R2", "R3", "R4", "R5", "R6", "R7"];

type Unit = "bar" | "mbar" | "Pa" | "ppm";
type Bounds = { least?: number; most?: number };
type Measure = (seen: Seen) => number;

const PASCALS: Record<Exclude<Unit, "ppm">, number> = { bar: 1e5, mbar: 100, Pa: 1 };
const MILLION = 1e6;
const AIRLESS = 1e-6;
const KILOMETRE = 1000;
const CUBIC_KILOMETRE = 1e9;
const MILLI = 1000;
const CENTI = 100;
const TERA = 1e12;
const GAUSS = 1e-4;
const WATER_DENSE = 1000;
const BASALT_DENSE = 3000;
const PERCENT = 100;
const RECENT = 1e-3;
const YES = { least: 1 };
const NO = { most: 0 };

function once<T>(make: () => T): () => T {
  let made: { value: T } | null = null;
  return () => {
    made ??= { value: make() };
    return made.value;
  };
}

const hostless = () => null;

function seenFrom(
  made: () => Physics,
  paired: () => Paired,
  host: () => Physics | null = hostless,
): Seen {
  return {
    get physics() {
      return made();
    },
    warmth: once(() => warmthOf(made(), host())),
    field: once(() => fieldOf(made(), host())),
    inside: once(() => interiorOf(made())),
    paired: once(paired),
  };
}

function unpaired(): Paired {
  throw new Error("This body circles no planet.");
}

export function seenOf(physics: Physics, paired: () => Paired = unpaired): Seen {
  return seenFrom(() => physics, paired);
}

export function readerOf(run: Run, detail: number): Reader {
  const laid = new Map<string, LaidRun>();
  const laidAt = (ago: number, living: boolean): LaidRun => {
    const key = `${ago} ${living}`;
    const made = laid.get(key) ?? laidRun(run, SOLAR_NOW - ago * MEGAYEAR, detail, living);
    laid.set(key, made);
    return made;
  };
  const seen = new Map<string, Seen>();
  return (body, ago = 0) => {
    const key = `${body} ${ago}`;
    const known = seen.get(key);
    if (known !== undefined) {
      return known;
    }
    const living = body === LIVING;
    const name = living ? "Earth" : body;
    const { around } = run.bodies[name].path;
    const physicsOf = (of: Named): Physics => {
      const made = laidAt(ago, living).bodies[of];
      if (made === undefined) {
        throw new Error(`The model leaves no ${of} ${ago} million years ago.`);
      }
      return made;
    };
    const orbitAgo = (before: number): number =>
      laidAt(ago, living).orbitThen(name, SOLAR_NOW - before * MEGAYEAR) ?? Number.NaN;
    const paired = (planet: Named): Paired => ({
      orbit: orbitAgo(ago),
      month: physicsOf(name).year,
      day: physicsOf(planet).day,
      caught: laidAt(ago, living).caught(name),
      orbitAgo,
    });
    const made = seenFrom(
      once(() => physicsOf(name)),
      around === "Sun" ? unpaired : () => paired(around),
      around === "Sun" ? hostless : () => physicsOf(around),
    );
    seen.set(key, made);
    return made;
  };
}

function bounded(least: number | undefined, most: number | undefined) {
  return { ...(least === undefined ? {} : { least }), ...(most === undefined ? {} : { most }) };
}

function labelOf(body: Seat, ago: number): string {
  return ago === 0 ? body : `${body}, ${ago / 1000} Gyr ago`;
}

function part(
  body: Seat,
  measure: string,
  unit: string,
  bounds: Bounds,
  read: Measure,
  ago = 0,
): Part {
  return {
    body: labelOf(body, ago),
    measure,
    unit,
    ...bounded(bounds.least, bounds.most),
    of: (reader) => read(reader(body, ago)),
  };
}

function ground(body: Seat, least: number, most: number, ago = 0): Part {
  return part(body, "ground", "K", { least, most }, ({ physics }) => physics.heat, ago);
}

function airOf(physics: Physics, unit: Unit, gas?: Gas): number {
  const share = gas === undefined ? 1 : moleShareOf(physics.gases, GASES.indexOf(gas));
  return unit === "ppm" ? share * MILLION : (share * physics.air) / PASCALS[unit];
}

function air(body: Seat, unit: Unit, least?: number, most?: number, gas?: Gas, ago = 0): Part {
  const read = ({ physics }: Seen) => airOf(physics, unit, gas);
  return part(body, gas ?? "air", unit, bounded(least, most), read, ago);
}

function sentBack(body: Named, least: number, most: number): Part {
  const read = ({ physics: { light, radiant, heat } }: Seen) =>
    1 - (4 * givenOff(radiant ?? heat)) / light;
  return part(body, "Bond albedo", "", { least, most }, read);
}

function above(upper: Named, lower: Named): Part {
  const of = (read: Reader) =>
    read(upper).physics.air / Math.max(read(lower).physics.air, AIRLESS * PASCALS.bar);
  return { body: `${upper} over ${lower}`, measure: "air", unit: "times", least: 1, of };
}

function faceOf({ radius }: Physics): number {
  return 4 * Math.PI * radius ** 2;
}

function flowOf({ warmth }: Seen): number {
  return warmth()?.flow ?? Number.NaN;
}

function ironOf({ inside }: Seen): number {
  return inside()?.layers.find(({ matter }) => matter === "iron")?.radius ?? Number.NaN;
}

function stirred({ field }: Seen): number {
  const made = field();
  return made !== null && made.source !== "frozen" && made.moment > 0 ? 1 : 0;
}

function erupts({ warmth }: Seen): number {
  return (warmth()?.magma ?? 0) > 0 ? 1 : 0;
}

export function outsideOf(physics: Physics): number {
  return (physics.ice - heldOf(physics)) * physics.mass;
}

export function columnOf(physics: Physics, kilograms: number): number {
  return kilograms / (WATER_DENSE * faceOf(physics));
}

function flow(body: Named, least: number, most: number): Part {
  return part(body, "heat flow", "mW/m²", { least, most }, (seen) => flowOf(seen) * MILLI);
}

function moment(body: Named, least: number, most: number): Part {
  return part(body, "dipole", "A m²", { least, most }, ({ field }) => field()?.moment ?? 0);
}

function surface(body: Named, least: number, most: number): Part {
  return part(body, "field", "G", { least, most }, ({ field }) => (field()?.surface ?? 0) / GAUSS);
}

function inertia(body: Named, least: number, most: number): Part {
  return part(body, "moment of inertia", "MR²", { least, most }, ({ inside }) => {
    return inside()?.turning ?? Number.NaN;
  });
}

function own(body: Named, least: number, most: number): Part {
  return part(body, "own heat", "W/m²", { least, most }, ({ physics }) => {
    return physics.glow / faceOf(physics);
  });
}

function skin(body: Named, least: number, most: number): Part {
  return part(body, "1 bar", "K", { least, most }, ({ inside }) => inside()?.skin ?? Number.NaN);
}

function field(body: Named, bounds: Bounds, ago = 0): Part {
  return part(body, "core stirred", "yes", bounds, stirred, ago);
}

function lava(body: Named, bounds: Bounds, ago = 0): Part {
  return part(body, "erupts", "yes", bounds, erupts, ago);
}

function turns(body: Named, least: number, most: number): Part {
  const read = ({ physics }: Seen) => physics.lock ?? Number.NaN;
  return part(body, "held spin", "turns a year", { least, most }, read);
}

function day(least: number, most: number, ago = 0): Part {
  return part("Earth", "day", "h", { least, most }, ({ physics }) => physics.day / HOUR, ago);
}

function reach(least: number, most: number, ago = 0): Part {
  const read = ({ paired }: Seen) => paired().orbit / EARTH_RADIUS;
  return part("Moon", "distance", "Earth radii", { least, most }, read, ago);
}

function movedOf(read: Reader, body: Named): number {
  const { orbitAgo } = read(body).paired();
  return ((orbitAgo(0) - orbitAgo(RECENT)) * YEAR) / (RECENT * MEGAYEAR);
}

function recession(least: number, most: number): Part {
  const of = (read: Reader) => movedOf(read, "Moon") * MILLI;
  return { body: "Moon", measure: "moving out", unit: "mm a year", least, most, of };
}

function drift(body: Named, least: number, most: number): Part {
  const of = (read: Reader) => movedOf(read, body) * CENTI;
  return { body, measure: "moving out", unit: "cm a year", least, most, of };
}

function inward(body: Named): Part {
  const of = (read: Reader) => (movedOf(read, body) < 0 ? 1 : 0);
  return { body, measure: "moving in", unit: "yes", ...YES, of };
}

function caught(inner: Named, outer: Named): Part {
  const read = ({ paired }: Seen) =>
    paired().caught.some(
      (catch_) => catch_.with === outer && catch_.fast === 2 && catch_.slow === 1 && !catch_.slant,
    )
      ? 1
      : 0;
  return part(inner, `caught with ${outer} at 2:1`, "yes", YES, read);
}

function kneaded(body: Named, least: number, most: number): Part {
  return part(
    body,
    "tide heat",
    "W",
    { least, most },
    ({ warmth }) => warmth()?.tide ?? Number.NaN,
  );
}

function roof(body: Named, least: number, most: number): Part {
  const read = ({ warmth }: Seen) => (warmth()?.sea?.roof ?? Number.NaN) / KILOMETRE;
  return part(body, "ice over its sea", "km", { least, most }, read);
}

function oval(body: Named, least: number, most: number): Part {
  const read = ({ warmth }: Seen) => warmth()?.stretch ?? Number.NaN;
  return part(body, "stretch", "", { least, most }, read);
}

const LADDER: Named[] = ["Io", "Earth", "Mars", "Moon"];

function ladder(read: Reader): number {
  const flows = LADDER.map((body) => flowOf(read(body)));
  return flows.every((flow, at) => at === 0 || flow < flows[at - 1]) ? 1 : 0;
}

function held(least: number, most: number): Part {
  const read = ({ physics, paired }: Seen) => physics.day / paired().month;
  return part("Moon", "day over month", "months", { least, most }, read);
}

function sea(body: Seat, ago: number): Part {
  return part(body, "open sea", "yes", YES, ({ physics }) => (openOf(physics) > 0 ? 1 : 0), ago);
}

const TODAY_OXYGEN = 0.2095;
const OXYGEN = GASES.indexOf("oxygen");
const SCANT = 1e-5;
const GIGA = 1000;

function oxygen(ago: number, bounds: Bounds): Part {
  const read = ({ physics }: Seen) => moleShareOf(physics.gases, OXYGEN) / TODAY_OXYGEN;
  return part(LIVING, "oxygen", "of today's", bounds, read, ago);
}

function oxygenIn({ gases = [] }: Surface): number {
  return moleShareOf(gases, OXYGEN);
}

function risen(least: number, most: number): Part {
  const of = (read: Reader) => {
    const past = read(LIVING).physics.vent?.past ?? [];
    const first = past.find(
      (step) =>
        step.since >= SOLAR_NOW - LIFE_AGO * MEGAYEAR && oxygenIn(step) > SCANT * TODAY_OXYGEN,
    );
    return first === undefined ? Number.NaN : (SOLAR_NOW - first.since) / MEGAYEAR / GIGA;
  };
  const measure = "first oxygen over 10^-5 of today's";
  return { body: LIVING, measure, unit: "Gyr ago", least, most, of };
}

function organic(ago: number, least: number, most: number): Part {
  const of = (read: Reader) => {
    const past = read(LIVING).physics.vent?.past ?? [];
    const step = past.find(({ since }) => since >= SOLAR_NOW - ago * MEGAYEAR);
    return step === undefined || !((step.coming ?? 0) > 0)
      ? Number.NaN
      : (step.buried ?? 0) / (step.coming ?? 0);
  };
  const measure = "organic burial";
  return { body: labelOf(LIVING, ago), measure, unit: "of the carbon coming in", least, most, of };
}

type Sea = "open" | "buried" | "none";

const SEAS: [Named, Sea][] = [
  ["Earth", "open"],
  ["Europa", "buried"],
  ["Ganymede", "buried"],
  ["Callisto", "buried"],
  ["Titan", "buried"],
  ["Enceladus", "buried"],
  ["Venus", "none"],
  ["Mars", "none"],
  ["Mercury", "none"],
  ["Moon", "none"],
];

function seaNow({ physics, warmth }: Seen): Sea {
  return openOf(physics) > 0 ? "open" : warmth()?.sea ? "buried" : "none";
}

function warmest(body: Named, agoes: number[], least: number): Part {
  const of = (read: Reader) => Math.max(...agoes.map((ago) => read(body, ago).physics.heat));
  const span = `${Math.max(...agoes) / 1000} to ${Math.min(...agoes) / 1000} Gyr ago`;
  return { body: `${body}, ${span}`, measure: "warmest ground", unit: "K", least, of };
}

function crustVolumeOf({ physics, warmth }: Seen): number {
  const depth = warmth()?.crust ?? Number.NaN;
  const { radius } = physics;
  return ((4 / 3) * Math.PI * (radius ** 3 - (radius - depth) ** 3)) / CUBIC_KILOMETRE;
}

function meltOf({ warmth }: Seen): number {
  return ((warmth()?.magma ?? 0) * YEAR) / BASALT_DENSE / CUBIC_KILOMETRE;
}

function heldShareOf({ physics }: Seen): number {
  const held = heldOf(physics) * physics.mass;
  return (PERCENT * held) / (held + outsideOf(physics) + physics.lost);
}

function seasRight(read: Reader): number {
  return SEAS.filter(([body, wanted]) => seaNow(read(body)) === wanted).length;
}

export const CARD: Line[] = [
  {
    id: "E1",
    observable: "mean ground of the Earth",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [ground("Earth", 278, 298)],
  },
  {
    id: "E2",
    observable: "nitrogen of a lifeless Earth",
    status: "C",
    runs: COUNTED,
    source: "Johnson and Goldblatt 2015",
    parts: [air("Earth", "bar", 0.3, 2, "nitrogen")],
  },
  {
    id: "E3",
    observable: "carbon dioxide of the Earth before industry",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Earth", "ppm", 30, 3000, "carbon dioxide")],
  },
  {
    id: "E4",
    observable: "water outside the rock of the Earth",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      part(
        "Earth",
        "outside",
        "oceans",
        { least: 0.3, most: 3 },
        ({ physics }) => outsideOf(physics) / EARTH_OCEAN,
      ),
    ],
  },
  {
    id: "E5",
    observable: "land share of the Earth",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      part(
        "Earth",
        "land",
        "share",
        { least: 0.1, most: 0.5 },
        ({ physics }) => 1 - floodedOf(physics),
      ),
    ],
  },
  {
    id: "E6",
    observable: "heat flow of the Earth",
    status: "C",
    runs: COUNTED,
    source: "Davies and Davies 2010",
    parts: [
      part(
        "Earth",
        "heat flow",
        "TW",
        { least: 25, most: 70 },
        (seen) => (flowOf(seen) * faceOf(seen.physics)) / TERA,
      ),
    ],
  },
  {
    id: "E7",
    observable: "temperature of the mantle of the Earth",
    status: "CS",
    runs: COUNTED,
    source: "Herzberg and others 2010",
    parts: [
      part(
        "Earth",
        "mantle",
        "K",
        { least: 1473, most: 1773 },
        ({ warmth }) => warmth()?.mantle ?? Number.NaN,
      ),
    ],
  },
  {
    id: "E8",
    observable: "inner core of the Earth",
    status: "CS",
    runs: COUNTED,
    source: "Dziewonski and Anderson 1981",
    parts: [
      part(
        "Earth",
        "inner core",
        "km",
        { least: 0, most: 1800 },
        (seen) => ((seen.warmth()?.core?.frozen ?? Number.NaN) * ironOf(seen)) / KILOMETRE,
      ),
    ],
  },
  {
    id: "E9",
    observable: "dipole of the Earth",
    status: "C",
    runs: COUNTED,
    source: "Alken and others 2021",
    parts: [moment("Earth", 2.57e22, 2.31e23)],
  },
  {
    id: "E10",
    observable: "day of the Earth",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [day(16, 30)],
  },
  {
    id: "E11",
    observable: "distance of the Moon",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [reach(50, 66)],
  },
  {
    id: "E12",
    observable: "the Moon moving out now",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [recession(5, 50)],
  },
  {
    id: "E13",
    observable: "day of the Earth 1.4 billion years ago",
    status: "H",
    runs: COUNTED,
    source: "Farhat and others 2022",
    parts: [day(15.7, 21.7, 1400)],
  },
  {
    id: "E14",
    observable: "distance of the Moon 1.4 billion years ago",
    status: "H",
    runs: COUNTED,
    source: "Farhat and others 2022",
    parts: [reach(50.27, 56.27, 1400)],
  },
  {
    id: "E15",
    observable: "distance of the Moon 2.46 billion years ago",
    status: "H",
    runs: COUNTED,
    source: "Farhat and others 2022",
    parts: [reach(46.2, 54.2, 2460)],
  },
  {
    id: "E16",
    observable: "day of the Earth 2.46 billion years ago",
    status: "H",
    runs: COUNTED,
    source: "Farhat and others 2022",
    parts: [day(14.4, 19.4, 2460)],
  },
  {
    id: "E17",
    observable: "distance of the Moon 3.2 billion years ago",
    status: "H",
    runs: COUNTED,
    source: "Farhat and others 2022",
    parts: [reach(40.5, 52.5, 3200)],
  },
  {
    id: "E18",
    observable: "distance of the Moon 4.35 billion years ago",
    status: "H",
    runs: COUNTED,
    source: "Nimmo and others 2024",
    parts: [reach(10, 30, 4350)],
  },
  {
    id: "E19",
    observable: "air of the Earth 2.7 billion years ago",
    status: "H",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Earth", "bar", undefined, 1.5, undefined, 2700)],
  },
  {
    id: "E20",
    observable: "ground and open sea of the Earth 3.5 to 2.5 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      ground("Earth", 268, 325, 3500),
      ground("Earth", 268, 325, 3000),
      ground("Earth", 268, 325, 2500),
      sea("Earth", 3500),
      sea("Earth", 3000),
      sea("Earth", 2500),
    ],
  },
  {
    id: "E21",
    observable: "carbon dioxide of the Earth 2.8 and 2.5 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Catling and Zahnle 2020",
    parts: [
      air("Earth", "bar", 0.001, 1, "carbon dioxide", 2800),
      air("Earth", "bar", 0.001, 1, "carbon dioxide", 2500),
    ],
  },
  {
    id: "E22",
    observable: "open sea of the Earth 4.2 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [sea("Earth", 4200)],
  },
  {
    id: "E23",
    observable: "oxygen of a lifeless Earth",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Earth", "bar", undefined, 1e-6, "oxygen")],
  },
  {
    id: "E25",
    observable: "field of the Earth 3.4 billion years ago and now",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [field("Earth", YES, 3400), field("Earth", YES)],
  },
  {
    id: "E26",
    observable: "water the Earth lost",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      part(
        "Earth",
        "water lost",
        "oceans",
        { most: 0.5 },
        ({ physics }) => physics.lost / EARTH_OCEAN,
      ),
    ],
  },
  {
    id: "E27",
    observable: "methane of a lifeless Earth",
    status: "C",
    runs: COUNTED,
    source: "Guzmán-Marmolejo and others 2013",
    parts: [air("Earth", "ppm", 1, 10, "methane")],
  },
  {
    id: "E28",
    observable: "methane of a living Earth 3.0 and 2.7 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Krissansen-Totton and others 2018b; Catling and Zahnle 2020",
    parts: [
      air(LIVING, "ppm", 100, 10000, "methane", 3000),
      air(LIVING, "ppm", 100, 10000, "methane", 2700),
    ],
  },
  {
    id: "E29",
    observable: "hydrogen of a living Earth 2.7 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Krissansen-Totton and others 2018b; Catling and Zahnle 2020",
    parts: [air(LIVING, "bar", undefined, 0.01, "hydrogen", 2700)],
  },
  {
    id: "E30",
    observable: "carbon dioxide of a living Earth 2.69 and 2.46 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Catling and Zahnle 2020",
    parts: [
      air(LIVING, "bar", 0.001, 1, "carbon dioxide", 2690),
      air(LIVING, "bar", 0.001, 1, "carbon dioxide", 2460),
    ],
  },
  {
    id: "E31",
    observable: "oxygen of a living Earth 3.0 and 2.6 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Goldblatt and others 2006; Catling and Zahnle 2020",
    parts: [oxygen(3000, { most: SCANT }), oxygen(2600, { most: SCANT })],
  },
  {
    id: "E32",
    observable: "oxygen of a living Earth 2.0 and 1.0 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Krissansen-Totton and others 2018b",
    parts: [oxygen(2000, { least: SCANT, most: 1 }), oxygen(1000, { least: SCANT, most: 1 })],
  },
  {
    id: "E33",
    observable: "when the oxygen of a living Earth first rose",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [risen(1.8, 2.7)],
  },
  {
    id: "E34",
    observable: "ground and open sea of a living Earth 3.5 to 2.5 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      ground(LIVING, 268, 325, 3500),
      ground(LIVING, 268, 325, 3000),
      ground(LIVING, 268, 325, 2500),
      sea(LIVING, 3500),
      sea(LIVING, 3000),
      sea(LIVING, 2500),
    ],
  },
  {
    id: "E35",
    observable:
      "share of the carbon coming in a living Earth buried as organic 2.8 and 2.6 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Hayes and Waldbauer 2006; Bjerrum and Canfield 2004",
    parts: [organic(2800, 0, 0.14), organic(2600, 0, 0.14)],
  },
  {
    id: "M1",
    observable: "heat flow of the Moon",
    status: "C",
    runs: COUNTED,
    source: "Langseth and others 1976; Warren and Rasmussen 1987",
    parts: [flow("Moon", 5, 30)],
  },
  {
    id: "M2",
    observable: "air of the Moon",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Moon", "bar", undefined, 1e-9)],
  },
  {
    id: "M3",
    observable: "field of the Moon 4.0 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Tikoo and others 2017",
    parts: [field("Moon", YES, 4000)],
  },
  {
    id: "M4",
    observable: "last lava of the Moon between 3 and 1 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Li and others 2021",
    parts: [lava("Moon", YES, 3000), lava("Moon", NO, 1000)],
  },
  {
    id: "M5",
    observable: "crust left by the melt of the Moon against its maria",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [part("Moon", "crust of melt", "km³", { least: 2e5, most: 7e7 }, crustVolumeOf)],
  },
  {
    id: "M6",
    observable: "the Moon held to the Earth",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [held(0.99, 1.01)],
  },
  {
    id: "V1",
    observable: "carbon dioxide of Venus",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Venus", "bar", 30, 300, "carbon dioxide")],
  },
  {
    id: "V2",
    observable: "mean ground of Venus",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [ground("Venus", 650, 850)],
  },
  {
    id: "V3",
    observable: "nitrogen of Venus",
    status: "C",
    runs: COUNTED,
    source: "Johnson and Goldblatt 2015",
    parts: [air("Venus", "bar", 1, 8, "nitrogen")],
  },
  {
    id: "V4",
    observable: "oxygen of Venus in any run",
    status: "C",
    runs: COUNTED,
    anyRun: true,
    source: "Krissansen-Totton and others 2021",
    parts: [air("Venus", "bar", undefined, 1, "oxygen")],
  },
  {
    id: "V5",
    observable: "steam of Venus",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Venus", "bar", undefined, 0.05, "water")],
  },
  {
    id: "V6",
    observable: "water Venus lost",
    status: "H",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      part(
        "Venus",
        "water lost",
        "oceans",
        { least: 0.003 },
        ({ physics }) => physics.lost / EARTH_OCEAN,
      ),
      part(
        "Venus",
        "water left",
        "share",
        { most: 0.1 },
        ({ physics }) => outsideOf(physics) / (outsideOf(physics) + physics.lost),
      ),
    ],
  },
  {
    id: "V7",
    observable: "no field on Venus",
    status: "C",
    runs: COUNTED,
    source: "Phillips and Russell 1987",
    parts: [field("Venus", NO)],
  },
  {
    id: "V9",
    observable: "crust of Venus",
    status: "C",
    runs: COUNTED,
    source: "James and others 2013",
    parts: [
      part(
        "Venus",
        "crust",
        "km",
        { least: 8, most: 25 },
        ({ warmth }) => (warmth()?.crust ?? Number.NaN) / KILOMETRE,
      ),
    ],
  },
  {
    id: "V10",
    observable: "melt of Venus a year",
    status: "C",
    runs: COUNTED,
    source: "Constantinou and others 2026",
    parts: [part("Venus", "melt", "km³ a year", { least: 0.15, most: 4 }, meltOf)],
  },
  {
    id: "V11",
    observable: "Bond albedo of Venus in any run",
    status: "C",
    runs: COUNTED,
    anyRun: true,
    source: "Haus and others 2016",
    parts: [sentBack("Venus", 0.68, 0.84)],
  },
  {
    id: "A1",
    observable: "air of Mars",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Mars", "mbar", 1, 100)],
  },
  {
    id: "A2",
    observable: "nitrogen of Mars",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Mars", "mbar", 0.005, 5, "nitrogen")],
  },
  {
    id: "A3",
    observable: "mean ground of Mars",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [ground("Mars", 200, 230)],
  },
  {
    id: "A5",
    observable: "water outside the rock of Mars",
    status: "H",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      part("Mars", "outside", "m", { least: 3, most: 300 }, ({ physics }) =>
        columnOf(physics, outsideOf(physics)),
      ),
    ],
  },
  {
    id: "A6",
    observable: "water Mars lost",
    status: "H",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      part("Mars", "water lost", "m", { least: 5, most: 500 }, ({ physics }) =>
        columnOf(physics, physics.lost),
      ),
    ],
  },
  {
    id: "A7",
    observable: "water of Mars held in its rock",
    status: "CS",
    runs: COUNTED,
    source: "Scheller and others 2021",
    parts: [part("Mars", "in the rock", "percent", { least: 10, most: 99 }, heldShareOf)],
  },
  {
    id: "A8",
    observable: "air of Mars 4.0 and 3.6 billion years ago",
    status: "H",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      air("Mars", "bar", 0.05, 2.5, undefined, 4000),
      air("Mars", "bar", 0.05, 2.5, undefined, 3600),
    ],
  },
  {
    id: "A9",
    observable: "end of the field of Mars between 4.3 and 3.5 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Lillis and others 2013; Mittelholz and others 2020",
    parts: [field("Mars", YES, 4300), field("Mars", NO, 3500)],
  },
  {
    id: "A10",
    observable: "heat flow of Mars",
    status: "C",
    runs: COUNTED,
    source: "Parro and others 2017",
    parts: [flow("Mars", 10, 40)],
  },
  {
    id: "A11",
    observable: "core and moment of inertia of Mars",
    status: "C",
    runs: COUNTED,
    source: "Stähler and others 2021; Kahan and others 2021",
    parts: [
      part("Mars", "core", "km", { least: 1647, most: 2013 }, (seen) => ironOf(seen) / KILOMETRE),
      inertia("Mars", 0.3275, 0.4003),
    ],
  },
  {
    id: "A12",
    observable: "lava of Mars now",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [lava("Mars", YES)],
  },
  {
    id: "A13",
    observable: "a warm time on Mars 3.8 to 3.6 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [warmest("Mars", [3800, 3700, 3600], 273)],
  },
  {
    id: "H1",
    observable: "dipole of Mercury",
    status: "C",
    runs: COUNTED,
    source: "Anderson and others 2012",
    parts: [moment("Mercury", 2.8e18, 2.8e20)],
  },
  {
    id: "H2",
    observable: "Mercury held at 3:2",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [turns("Mercury", 1.5, 1.5)],
  },
  {
    id: "H3",
    observable: "air of Mercury",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Mercury", "bar", undefined, AIRLESS)],
  },
  {
    id: "H4",
    observable: "moment of inertia of Mercury",
    status: "C",
    runs: COUNTED,
    source: "Margot and others 2018",
    parts: [inertia("Mercury", 0.31, 0.38)],
  },
  {
    id: "H5",
    observable: "end of the lava plains of Mercury between 4.2 and 2.5 billion years ago",
    status: "C",
    runs: COUNTED,
    source: "Byrne and others 2016",
    parts: [lava("Mercury", YES, 4200), lava("Mercury", NO, 2500)],
  },
  {
    id: "J1",
    observable: "own heat of Jupiter",
    status: "CS",
    runs: COUNTED,
    source: "Li and others 2018",
    parts: [own("Jupiter", 3.74, 15)],
  },
  {
    id: "J2",
    observable: "Jupiter at one bar",
    status: "C",
    runs: COUNTED,
    source: "Lindal 1992",
    parts: [skin("Jupiter", 145, 185)],
  },
  {
    id: "J3",
    observable: "radius of Jupiter",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      part(
        "Jupiter",
        "radius",
        "km",
        { least: 64300, most: 75500 },
        ({ physics }) => physics.radius / KILOMETRE,
      ),
    ],
  },
  {
    id: "J4",
    observable: "field of Jupiter",
    status: "C",
    runs: COUNTED,
    source: "Connerney and others 2022",
    parts: [surface("Jupiter", 1.39, 12.5)],
  },
  {
    id: "J5",
    observable: "tide heat of Io",
    status: "C",
    runs: COUNTED,
    source: "Lainey and others 2009",
    parts: [kneaded("Io", 2e13, 4e14)],
  },
  {
    id: "J6",
    observable: "Io, Europa and Ganymede caught at 2:1 twice",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [caught("Io", "Europa"), caught("Europa", "Ganymede")],
  },
  {
    id: "J7",
    observable: "Io moving in now",
    status: "H",
    runs: COUNTED,
    source: "Lainey and others 2009",
    parts: [inward("Io")],
  },
  {
    id: "J8",
    observable: "ice over the sea of Europa",
    status: "C",
    runs: COUNTED,
    source: "Levin and others 2026",
    parts: [roof("Europa", 10, 70)],
  },
  {
    id: "J9",
    observable: "field of Ganymede",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [field("Ganymede", YES)],
  },
  {
    id: "J10",
    observable: "moment of inertia of Callisto",
    status: "C",
    runs: COUNTED,
    source: "Schubert and others 2004",
    parts: [inertia("Callisto", 0.33, 0.37)],
  },
  {
    id: "J11",
    observable: "air of the four moons of Galileo",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: (["Io", "Europa", "Ganymede", "Callisto"] as const).map((moon) =>
      air(moon, "bar", undefined, AIRLESS),
    ),
  },
  {
    id: "S1",
    observable: "own heat of Saturn",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [own("Saturn", 1, 5.6)],
  },
  {
    id: "S2",
    observable: "Saturn at one bar",
    status: "C",
    runs: COUNTED,
    source: "Lindal 1992",
    parts: [skin("Saturn", 114, 154)],
  },
  {
    id: "S3",
    observable: "field of Saturn",
    status: "C",
    runs: COUNTED,
    source: "Dougherty and others 2018",
    parts: [surface("Saturn", 0.07, 0.63)],
  },
  {
    id: "S5",
    observable: "air and ground of Titan",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Titan", "bar", 0.5, 4), ground("Titan", 85, 105)],
  },
  {
    id: "S6",
    observable: "stretch of Titan",
    status: "H",
    runs: COUNTED,
    source: "unchecked",
    parts: [oval("Titan", 0.005, 0.06)],
  },
  {
    id: "S7",
    observable: "Titan moving out",
    status: "C",
    runs: COUNTED,
    source: "Lainey and others 2020",
    parts: [drift("Titan", 1.1, 110)],
  },
  {
    id: "U1",
    observable: "own heat of Uranus",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [own("Uranus", 0, 0.3)],
  },
  {
    id: "N1",
    observable: "own heat of Neptune",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [own("Neptune", 0.143, 1.29)],
  },
  {
    id: "U2",
    observable: "Uranus and Neptune at one bar",
    status: "C",
    runs: COUNTED,
    source: "Lindal 1992",
    parts: [skin("Uranus", 46, 106), skin("Neptune", 42, 102)],
  },
  {
    id: "U3",
    observable: "fields of Uranus and Neptune",
    status: "C",
    runs: COUNTED,
    source: "Connerney and others 1987, 1991",
    parts: [surface("Uranus", 0.0767, 0.69), surface("Neptune", 0.0467, 0.42)],
  },
  {
    id: "T1",
    observable: "air of Triton",
    status: "C",
    runs: COUNTED,
    source: "Marques Oliveira and others 2022",
    parts: [air("Triton", "Pa", 0.2, 10)],
  },
  {
    id: "P1",
    observable: "air of Pluto",
    status: "C",
    runs: COUNTED,
    source: "Bertrand and others 2018",
    parts: [air("Pluto", "Pa", 0.05, 20)],
  },
  {
    id: "X1",
    observable: "the Earth, Venus and Mars at once: E1, E4, V1, V2 and A1",
    status: "H",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      ground("Earth", 278, 298),
      part(
        "Earth",
        "outside",
        "oceans",
        { least: 0.3, most: 3 },
        ({ physics }) => outsideOf(physics) / EARTH_OCEAN,
      ),
      air("Venus", "bar", 30, 300, "carbon dioxide"),
      ground("Venus", 650, 850),
      air("Mars", "mbar", 1, 100),
    ],
  },
  {
    id: "X2",
    observable: "order by air: Venus, Titan, the Earth, Mars, then Mercury and the Moon with none",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      above("Venus", "Titan"),
      above("Titan", "Earth"),
      above("Earth", "Mars"),
      air("Mercury", "bar", undefined, AIRLESS),
      air("Moon", "bar", undefined, AIRLESS),
    ],
  },
  {
    id: "X3",
    observable:
      "seas now: open on the Earth, under ice on Europa, Ganymede, Callisto, Titan and Enceladus, none on Venus, Mars, Mercury and the Moon",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [{ body: "ten bodies", measure: "seas right", unit: "bodies", least: 9, of: seasRight }],
  },
  {
    id: "X4",
    observable: "heat flow of Io over the Earth, Mars and the Moon",
    status: "C",
    runs: COUNTED,
    source: "Veeder and others 2012",
    parts: [
      part("Io", "heat flow", "W/m²", { least: 0.83, most: 7.5 }, flowOf),
      flow("Earth", 31, 276),
      flow("Mars", 6.7, 60),
      flow("Moon", 5, 45),
      { body: "four bodies", measure: "in that order", unit: "yes", ...YES, of: ladder },
    ],
  },
];
