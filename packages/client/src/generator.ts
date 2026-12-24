import "./style.css";
import "./warp.css";
import "./generator.css";
import {
  ASTRONOMICAL_UNIT,
  aliveOf,
  type Body,
  balanceHeat,
  CUTS,
  classOf,
  climateSharesOf,
  DAY,
  type Disk,
  densityOf,
  EARTH_GRAVITY,
  EARTH_LIGHT,
  EARTH_MASS,
  EARTH_RADIUS,
  EARTH_SEEN,
  type Ending,
  escapeOf,
  FLARE_ENERGIES,
  fallOf,
  floodedOf,
  freezingOf,
  frostOf,
  GASES,
  GIGAYEAR,
  givingOf,
  glareOf,
  gravityOf,
  HOUR,
  heatAt,
  hillOf,
  interiorOf,
  JUPITER_MASS,
  KOPPEN,
  type Koppen,
  type Lamp,
  LUMENS,
  lampsAt,
  lampsOf,
  lightAt,
  type Matter,
  moltenOf,
  type Need,
  type Physics,
  pullOf,
  RUNS,
  type RunName,
  rocheOf,
  roughOf,
  type Shown,
  type Skewed,
  type Slanted,
  SUN_GLOW,
  SUN_MASS,
  SUN_RADIUS,
  type Surface,
  seaCover,
  seenGlow,
  shieldOf,
  shutOf,
  sketchSystem,
  solarSketch,
  solarSurvey,
  starborn,
  starHeat,
  stirringOf,
  surveySystem,
  swayOf,
  syncOf,
  tidedIn,
  tornAt,
  type Ultraviolet,
  upperAirOf,
  type Warmth,
  WEIGHTS,
  WIDTHS,
  type Wreck,
  warmthOf,
  withinOf,
  YEAR,
} from "@barycenter/nature";
import { Vector3 } from "three";
import {
  AGE_LEAST,
  AGE_MOST,
  address,
  type Choice,
  choiceOf,
  layoutNamed,
  RUN_NAMES,
  runOf,
} from "./choice.ts";
import { clocked, KEPLER } from "./clocked.ts";
import { button, dismissible, el, required, write } from "./dom.ts";
import {
  DRAWN,
  type Gaze,
  gazeOf,
  gazeQuery,
  HELD_LEAST,
  HELD_MOST,
  REALISTIC,
  STOPS_LEAST,
  STOPS_MOST,
  shownBy,
} from "./gaze.ts";
import {
  crossing,
  girdleHeat,
  girdleKind,
  girdleName,
  ICY,
  type Swept,
  strewnOf,
  sweptOf,
} from "./girdles.ts";
import { createGrader, QUALITIES, qualityNamed } from "./grade.ts";
import { type Deed, deedOf, KEYS_TOLD } from "./keys.ts";
import {
  cloudsNamed,
  DENSE_STAR,
  familyOf,
  flameOf,
  flatnessOf,
  holeOf,
  livelyOf,
  recipeOf,
  SHADOW,
  shiningOf,
  shownOf,
} from "./looks.ts";
import { css } from "./palette.ts";
import { dayOf, hourOf, pressureOf, spanOf } from "./readout.ts";
import { heirsOf, type Listed, unfolded as openIn, rosterOf, sunny } from "./roster.ts";
import { type Shot, shotOf, shotQuery } from "./shot.ts";
import { createSpace } from "./space.ts";
import { createWarp, WARPS } from "./warp.ts";
import { leave } from "./way.ts";

interface Moment {
  heat: number;
  lamps: Lamp[];
  shown: Shown;
}

type Fact = [name: string, value: string | ((now: Moment) => string)] | string;

const PAST_RUNS = 5;
const PACES = [...WARPS, 1e8];
const FIRST_LEVEL = 4;
const WEATHER_SPAN = 72;
const WEATHER_MOST = 16;
const LAMPS = 2;
const HEAVY = 0.03;
const ASTEROIDS: [number, string] = [4e-4, "the asteroid belt"];
const KUIPER: [number, string] = [0.0197, "the Kuiper belt"];
const GIRDLE_VIEW = 2.9;
const THIN_SHELL = 1e-3;
const EARTH_FIELD = 29.8e-6;
const FIELD_SOURCES = {
  core: "the stirring of its iron core",
  metal: "hydrogen pressed into a metal, turning over",
  water: "a shell of water that conducts, turning over",
  shell: "the stirred shell of the star",
  frozen: "a field kept from before, not made anew",
};
const SPENT_LEAST = 0.01;
const MATTERS: Record<Matter, string> = {
  iron: "iron",
  rock: "rock",
  ice: "ice",
  blend: "mix",
  metal: "metallic hydrogen",
  gas: "hydrogen and helium",
};
const ROCK_GRAIN = 3000;
const ICE_GRAIN = 900;
const DETAILED = 8;
const FPS_SPAN = 0.5;
const COPIED_FOR = 1500;
const AT_REST = "at rest";
const SOLAR_AGE = 4.567;
const HELD_OUT = "held out (solar-system.md)";
const HELD_OUT_BODIES = ["Venus", "Mars"];
const HELD_OUT_TIDES = ["Titan"];
const RUN_TOLD: Record<RunName, string> = {
  R0: "published budgets",
  R1: "dry and lean",
  R2: "wet and rich",
  R3: "early impact",
  R4: "late impact",
  R5: "dry Venus",
  R6: "reduced mantles",
  R7: "no resonance, a spike of impacts and a ring",
  tuned: "the Earth by the model's defaults",
};

const scalesOf = (next: Choice) => {
  const plan = {
    star: next.star === null ? null : next.star * SUN_MASS,
    age: next.age === null ? null : next.age * GIGAYEAR,
    detail: next.detail,
  };
  const laid = { ...plan, layout: next.layout };
  const [drawn, real] =
    next.run === null
      ? [sketchSystem(next.seed, laid), surveySystem(next.seed, laid)]
      : [solarSketch(next.run, plan), solarSurvey(next.run, plan)];
  return { drawn: clocked(drawn, real), real };
};
let made: { from: string; scales: ReturnType<typeof scalesOf> } | null = null;
const make = (next: Choice) => {
  const from = address({ ...next, real: false });
  if (made?.from !== from) {
    made = { from, scales: scalesOf(next) };
  }
  return next.real ? made.scales.real : made.scales.drawn;
};
const noticeOf = (next: Choice) =>
  next.run !== null
    ? "Making the Solar System…"
    : next.detail > 1
      ? "Making the system in detail…"
      : null;

let choice = choiceOf(location.search);
const arrival = shotOf(location.search);
let gaze = gazeOf(location.search);
const QUALITY_KEPT = "barycenter:graphics";
const BELTS_KEPT = "barycenter:belts";
const keptOf = (name: string): string | null => {
  try {
    return localStorage.getItem(name);
  } catch {
    return null;
  }
};
const keep = (name: string, value: string) => {
  try {
    localStorage.setItem(name, value);
  } catch {}
};
const grader = createGrader(
  qualityNamed(new URLSearchParams(location.search).get("graphics") ?? keptOf(QUALITY_KEPT)),
);
const addressed = (next: Choice) => {
  const query = gazeQuery(gaze);
  return query === "" ? address(next) : `${address(next)}&${query}`;
};
history.replaceState(null, "", addressed(choice));
const stage = required<HTMLElement>("#stage");
const marked = <Item extends HTMLElement>(item: Item, name: string): Item => {
  item.classList.add(name);
  return item;
};
const working = el("div", { class: "working", role: "status" }, noticeOf(choice) ?? "");
if (noticeOf(choice) !== null) {
  stage.append(working);
  await new Promise<void>((done) => requestAnimationFrame(() => setTimeout(done)));
}
let system = make(choice);
working.remove();

const figure = (value: number, digits = 3): string => {
  if (value === 0) {
    return "0";
  }
  const size = Math.abs(value);
  if (size >= 1e5 || size < 1e-3) {
    return value.toExponential(digits - 1).replace("e+", "e");
  }
  return size >= 1000
    ? Math.round(value).toLocaleString("en-US")
    : String(Number(value.toPrecision(digits)));
};
const share = (value: number) =>
  value >= 0.001 || value === 0 ? `${figure(100 * value)}%` : figure(value);
const squeeze = (pascals: number) =>
  pascals >= 1e8
    ? `${figure(pascals / 1e9)} GPa`
    : pascals >= 1e5
      ? `${figure(pascals / 1e6)} MPa`
      : `${figure(pascals / 1e3)} kPa`;
const power = (watts: number) =>
  watts >= 1e11
    ? `${figure(watts / 1e12)} TW`
    : watts >= 1e8
      ? `${figure(watts / 1e9)} GW`
      : `${figure(watts / 1e6)} MW`;
const tesla = (value: number) =>
  value >= 1
    ? `${figure(value)} T`
    : value >= 1e-3
      ? `${figure(value * 1e3)} mT`
      : value >= 1e-6
        ? `${figure(value * 1e6)} µT`
        : `${figure(value * 1e9)} nT`;
const span = (seconds: number) =>
  seconds >= 2 * YEAR
    ? `${figure(seconds / YEAR)} years`
    : seconds >= 3 * DAY
      ? `${figure(seconds / DAY)} days`
      : `${figure(seconds / HOUR)} hours`;
const WRECKS: Record<Wreck, string> = {
  break: "a small moon that broke up",
  tide: "a moon that tides drew down",
  return: "the moon it had gathered, drawn back down",
  gas: "the last moon its disk of gas dragged down",
};
const nth = (count: number) =>
  `${count}${count % 10 === 1 && count !== 11 ? "st" : count % 10 === 2 && count !== 12 ? "nd" : count % 10 === 3 && count !== 13 ? "rd" : "th"}`;
const lockFact = ({ lock = 1, day, year }: Physics): string => {
  if (lock === 1) {
    return "locked to its year, one face inward";
  }
  const turns = Number.isInteger(2 * lock)
    ? `held ${Number.isInteger(lock) ? `${lock}:1` : `${2 * lock}:2`}, ${2 * lock} turns in two years`
    : `held by its tide, ${figure(lock, 5)} turns a year`;
  return `${span(day)} · ${turns} · from noon to noon ${span(year / (lock - 1))}`;
};
const tideFact = (moon: Physics, host: Physics): string => {
  const dense = densityOf(host.mass, host.radius);
  const torn = tornAt(host.radius, dense, densityOf(moon.mass, moon.radius));
  const pace = moon.orbit ** 6.5 / pullOf({ ...host, tide: host.tide ?? null }, moon.mass);
  if (moon.year === host.day) {
    return "none, it circles as its planet turns";
  }
  if (0.065 * pace > 10 * GIGAYEAR) {
    return "too weak to move it";
  }
  return moon.orbit > syncOf(host.mass, host.day)
    ? `push it outward, a hundredth of its distance in ${lived(0.065 * pace)}`
    : `draw it in · torn apart at ${figure(torn / host.radius)} radii in ${lived(pace * (1 - (torn / moon.orbit) ** 6.5))}`;
};
const lived = (seconds: number) =>
  seconds >= GIGAYEAR
    ? `${figure(seconds / GIGAYEAR)} billion years`
    : seconds >= 1e6 * YEAR
      ? `${figure(seconds / (1e6 * YEAR))} million years`
      : seconds >= 1e3 * YEAR
        ? `${figure(seconds / (1e3 * YEAR))} thousand years`
        : `${figure(seconds / YEAR)} years`;
const platesOf = ({ plates, turned }: Warmth, age: number) =>
  plates
    ? `under plates that move${turned === null ? "" : `, for the last ${lived(age - turned)}`}`
    : `under one still lid${turned === null ? "" : `, since its plates stopped ${lived(age - turned)} ago`}`;
const ventedOf = ({ given, rate, degassed, plates }: Warmth, redox: number) => {
  const mantle = `${share(degassed)} of the gas its rock holds given off · a mantle ${figure(Math.abs(redox))} ${
    redox < 0 ? "below" : "above"
  } the iron–wüstite buffer`;
  if (given === null || rate <= 0) {
    return `none now, no rock melts under its ${plates ? "plates" : "lid"} · ${mantle}`;
  }
  return `${figure(given.carbon * YEAR)} kg of carbon dioxide, ${figure(
    given.water * YEAR,
  )} kg of water and ${figure(given.reducing * YEAR)} mol of hydrogen and carbon monoxide a year · ${mantle}`;
};
const reducingOf = (physics: Physics, warmth: Warmth) => {
  const given = givingOf(physics, warmth);
  if (given === null || physics.vent === undefined) {
    return null;
  }
  const { volcanic, serpentine, metamorphic, sulfur } = given;
  const total = volcanic + serpentine + metamorphic + sulfur;
  if (!(total > 0)) {
    return `none now · ${share(physics.vent.ferric)} of the iron of its crust ferric`;
  }
  return `${figure(total * YEAR)} mol a year as hydrogen: ${share(volcanic / total)} from its melt, ${share(
    serpentine / total,
  )} from rock its sea turns to serpentine, ${share(metamorphic / total)} from its crust as it is buried and heated, ${share(
    sulfur / total,
  )} as sulfur · ${share(physics.vent.ferric)} of the iron of its crust ferric`;
};
const massOf = (mass: number) =>
  mass >= 0.07 * SUN_MASS
    ? `${figure(mass / SUN_MASS)} suns`
    : mass >= 30 * EARTH_MASS
      ? `${figure(mass / EARTH_MASS)} earths · ${figure(mass / JUPITER_MASS)} jupiters`
      : `${figure(mass / EARTH_MASS)} earths`;
const degrees = (angle: number) => `${figure((angle * 180) / Math.PI)}°`;
const slantedOf = ({ by, of, lean, period, widest }: Slanted) => {
  if (by === "disk") {
    return "in the plane of the disk it formed in";
  }
  const why =
    by === "neighbors"
      ? "stirred by its neighbors within the room their orbits leave"
      : by === "near"
        ? "so near its star that it leans more, as the nearest planets do"
        : by === "inside"
          ? `tilted together with the other planets inside ${of}, whose orbit keeps the plane`
          : by === "cycles"
            ? `${of} swings it, trading its lean for a stretch of up to ${figure(widest ?? 0)}${period === null ? "" : ` and back once every ${span(period)}`}`
            : "thrown out of it when the giants of its zone scattered one another";
  return `${degrees(lean)} to the plane its planets share · ${why}`;
};
const skewedOf = ({ by, of, lean, born, period }: Skewed) => {
  if (by === "locked") {
    return `upright on its orbit with ${of}, held by their tides`;
  }
  const leaning = `${degrees(lean)} to the plane of its disk${lean > Math.PI / 2 ? ", turning backward" : ""}`;
  return by === "birth"
    ? `${leaning} · so it was born`
    : `${leaning} · ${degrees(born)} at birth, since its planets turn about the orbit of ${of} once every ${span(period ?? 0)}`;
};
const latitude = (sine: number) => {
  const angle = Math.round((Math.asin(sine) * 180) / Math.PI);
  return `${Math.abs(angle)}°${angle < 0 ? "S" : angle > 0 ? "N" : ""}`;
};
const fromStar = (cosine: number) => `${Math.round((Math.acos(cosine) * 180) / Math.PI)}°`;
const spannedOf = (edges: number[], facing: boolean) => {
  const parts: string[] = [];
  for (let at = 0; at + 1 < edges.length; at += 2) {
    const [from, to] = [edges[at], edges[at + 1]];
    if (from <= -1 && to >= 1) {
      parts.push("all of it");
    } else if (facing) {
      parts.push(
        from <= -1
          ? `beyond ${fromStar(to)}`
          : to >= 1
            ? `within ${fromStar(from)}`
            : `${fromStar(to)} to ${fromStar(from)}`,
      );
    } else {
      parts.push(
        from <= -1
          ? `south of ${latitude(to)}`
          : to >= 1
            ? `north of ${latitude(from)}`
            : `from ${latitude(from)} to ${latitude(to)}`,
      );
    }
  }
  return parts.join(" and ");
};
const percent = (part: number) =>
  part > 0 && part < 0.005 ? "<1" : String(Math.round(100 * part));
const stretchOf = (low: number, high: number) =>
  percent(low) === percent(high) ? `${percent(high)}%` : `${percent(low)}–${percent(high)}%`;
const waterPast = (past: Surface[]): string | null => {
  const kindOf = (surface: Surface) =>
    surface.open > 0 ? "open" : surface.flooded > 0 ? "frozen" : surface.ice > 0 ? "ice" : "dry";
  const runs: { kind: string; from: number; open: number[]; ice: number[] }[] = [];
  for (const surface of past) {
    const kind = kindOf(surface);
    const last = runs[runs.length - 1];
    if (last?.kind === kind) {
      last.open.push(surface.open);
      last.ice.push(surface.ice);
    } else {
      runs.push({ kind, from: surface.since, open: [surface.open], ice: [surface.ice] });
    }
  }
  if (runs.length === 0 || (runs.length === 1 && runs[0].kind === "dry")) {
    return null;
  }
  const said = runs.slice(-PAST_RUNS).map(({ kind, from, open, ice }) => {
    const iced = stretchOf(Math.min(...ice), Math.max(...ice));
    const what =
      kind === "open"
        ? `open sea ${stretchOf(Math.min(...open), Math.max(...open))}${Math.max(...ice) > 0 ? `, ice ${iced}` : ""}`
        : kind === "frozen"
          ? "sea frozen over"
          : kind === "ice"
            ? `ice ${iced}`
            : "dry";
    return `${lived(from)}: ${what}`;
  });
  return `${runs.length > PAST_RUNS ? "… · " : ""}${said.join(" · ")}`;
};
const CLIMATES: Record<Koppen, string> = {
  A: "tropical",
  BWh: "hot desert",
  BWk: "cold desert",
  BSh: "hot steppe",
  BSk: "cold steppe",
  C: "temperate",
  D: "cold",
  ET: "tundra",
  EF: "ice cap",
};
const rainFacts = (physics: Physics): Fact[] => {
  const { rain, bands } = physics;
  if (rain === undefined || bands === undefined) {
    return [];
  }
  const yearly = (values: number[]) =>
    (values.reduce((sum, value, band) => sum + value * WEIGHTS[band], 0) * YEAR) / 1000;
  const fall = yearly(rain.fall);
  if (!(fall > 0)) {
    return [["Rain", "none"]];
  }
  const land = 1 - bands.flooded;
  const landed = rain.land.reduce((sum, share, band) => sum + share * WEIGHTS[band], 0);
  const drained =
    landed > 0
      ? (rain.land.reduce(
          (sum, share, band) => sum + share * WEIGHTS[band] * rain.runoff[band],
          0,
        ) *
          YEAR) /
        1000 /
        landed
      : 0;
  const least = (Math.min(...rain.fall) * YEAR) / 1000;
  const most = (Math.max(...rain.fall) * YEAR) / 1000;
  const shares = climateSharesOf(rain);
  const climates = KOPPEN.filter((kind) => shares[kind] >= 0.005)
    .sort((one, other) => shares[other] - shares[one])
    .map((kind) => `${CLIMATES[kind]} (${kind}) ${share(shares[kind])}`);
  return [
    [
      "Rain",
      `${figure(fall)} m a year on average, ${figure(least)} to ${figure(most)} m between its bands${
        land > 0 && landed > 0 ? ` · ${figure(drained)} m a year runs off its land` : ""
      }`,
    ],
    ...(land > 0 ? [["Climates of its land", climates.join(" · ")] satisfies Fact] : []),
  ];
};
const widthAt = (line: number) => {
  let band = 0;
  while (band < WIDTHS.length - 1 && CUTS[band + 1] <= line) {
    band++;
  }
  return WIDTHS[band];
};
const gatheredOf = (spans: number[]) => {
  const gathered: number[] = [];
  for (let at = 0; at + 1 < spans.length; at += 2) {
    const last = gathered[gathered.length - 1];
    if (gathered.length > 0 && spans[at] - last < widthAt(last)) {
      gathered[gathered.length - 1] = spans[at + 1];
    } else {
      gathered.push(spans[at], spans[at + 1]);
    }
  }
  return gathered;
};
const widthOf = (spans: number[]) =>
  spans.reduce((sum, edge, at) => sum + (at % 2 === 0 ? -edge : edge), 0);
const storeFacts = (physics: Physics): Fact[] => {
  const { bands } = physics;
  if (bands === undefined) {
    return [];
  }
  const pull = gravityOf(physics.mass, physics.radius);
  const under = bands.facing ? " from the point under its star" : "";
  return bands.stores.map((store): Fact => {
    const named = `${store.gas[0].toUpperCase()}${store.gas.slice(1)}`;
    const weight = `as heavy as ${pressureOf(store.column * pull, figure)} over all of it`;
    if (store.phase === "clathrate") {
      return [`${named} in clathrate`, `held in the ground · ${weight}`];
    }
    const gathered = gatheredOf(store.spans);
    const low = widthOf(gathered) - widthOf(store.spans) > 1e-3 ? ", in its lowest ground" : "";
    const where = spannedOf(gathered, bands.facing);
    return [
      store.phase === "liquid" ? `Sea of ${store.gas}` : `${named} ice`,
      `covers ${share(store.cover)}${where === "" ? "" : ` · ${where}${under}${low}`} · ${weight}`,
    ];
  });
};
const climateFacts = (physics: Physics): Fact[] => {
  const { bands } = physics;
  if (bands === undefined) {
    const cover = seaCover(physics);
    return [["Sea", cover > 0 ? `covers ${share(cover)}` : "none"]];
  }
  const flooded = floodedOf(physics);
  const { open, wet, ice, facing } = bands;
  const eyeball = facing && open > 0 && ice > 0;
  const seaIce = spannedOf(bands.edges, facing);
  const landSnow = spannedOf(bands.snow, facing);
  const under = facing && ice < 0.999 ? " from the point under its star" : "";
  const seasons =
    Math.abs(bands.low - bands.cold) < 0.5 && Math.abs(bands.high - bands.warm) < 0.5
      ? ""
      : ` · ${figure(bands.low)} to ${figure(bands.high)} K over the seasons`;
  const past = waterPast(physics.vent?.past ?? []);
  const stores = storeFacts(physics);
  const water = stores.length > 0;
  return [
    [
      water ? "Sea of water" : "Sea",
      flooded === 0
        ? "none"
        : open > 0
          ? `covers ${share(flooded)} · open all year on ${share(open)} of the surface${wet > open ? `, part of the year on ${share(wet - open)} more` : ""}`
          : `covers ${share(flooded)}, frozen over${wet > 0 ? ` · open part of the year on ${share(wet)} of the surface` : ""}`,
    ],
    [
      water ? "Water ice the year round" : "Ice the year round",
      ice <= 0
        ? "none"
        : ice >= 0.999
          ? "all of the surface"
          : `${share(ice)} of the surface${
              flooded > 0 && seaIce !== landSnow
                ? `${seaIce === "" ? "" : ` · on the sea ${seaIce}`}${landSnow === "" ? "" : ` · on land ${landSnow}`}`
                : ` · ${seaIce || landSnow}`
            }${under}`,
    ],
    ...stores,
    [
      facing ? "From under its star" : "From pole to pole",
      `${figure(bands.cold)} to ${figure(bands.warm)} K a year${seasons}`,
    ],
    ...rainFacts(physics),
    ...(flooded > 0
      ? [
          [
            "Salt",
            `${figure(1000 * bands.salt)} g/kg · freezes at ${figure(freezingOf(bands.salt) - 273.15)} °C`,
          ] satisfies Fact,
        ]
      : []),
    ...(facing
      ? [
          [
            "Faces its star",
            eyeball
              ? "always the same side · open sea under the star, ice around it"
              : "always the same side",
          ] satisfies Fact,
        ]
      : []),
    ...(past === null ? [] : [["Water in its past", past] satisfies Fact]),
  ];
};
const lengthOf = (meters: number) =>
  meters >= 0.01 * ASTRONOMICAL_UNIT
    ? `${figure(meters / ASTRONOMICAL_UNIT)} AU`
    : `${figure(meters / 1000)} km`;
const pulledFact = (body: Body, host: Body): string => {
  const { drawn } = body;
  if (drawn === null) {
    return "too weak to have moved it";
  }
  const oval = drawn.stretch >= 0.0005 ? `, stretched ${figure(drawn.stretch)}` : "";
  const end =
    drawn.falls === null
      ? `it outlasts ${host.name}`
      : `falls into ${host.name} in ${lived(drawn.falls)}`;
  return `drawn in by ${host.name} from ${lengthOf(drawn.from)}${oval} · ${end}`;
};
const grainOf = (meters: number) =>
  meters >= 1000
    ? `${figure(meters / 1000)} km`
    : meters >= 1
      ? `${figure(meters)} m`
      : meters >= 1e-3
        ? `${figure(1000 * meters)} mm`
        : `${figure(1e6 * meters)} µm`;

const heavy = (body: Body) =>
  system.bodies
    .filter((other) => other.parent === body.id && swayOf(system, other.id) >= HEAVY)
    .sort((left, right) => left.physics.orbit - right.physics.orbit);
const nearer = (body: Body) => (other: Body) => other.physics.orbit < body.physics.orbit;
const listed = (bodies: Body[]) =>
  bodies.length < 2
    ? bodies.map((body) => body.name).join("")
    : `${bodies
        .slice(0, -1)
        .map((body) => body.name)
        .join(", ")} and ${bodies[bodies.length - 1].name}`;

const sunOf = (body: Body): { sun: Body; reach: number } => {
  const above = body.parent === null ? body : system.bodies[body.parent];
  const reach = body.physics.orbit * (1 - body.physics.stretch ** 2) ** 0.25;
  return sunny(above) ? { sun: above, reach } : sunOf(above);
};

function glareFacts(physics: Physics): Fact[] {
  const glare = glareOf(physics, physics.day);
  if (!(glare.xray > 0)) {
    return [["Hard light", "none"]];
  }
  const [often, rare] = glare.flares.map((rate) => rate * YEAR);
  return [
    [
      "Hard light",
      `${share(glare.hard / physics.glow)} of its light · ${share(glare.xray / physics.glow)} in X-rays · Rossby number ${figure(glare.rossby)} by its X-rays`,
    ],
    [
      "Ultraviolet",
      `${share(glare.far / physics.glow)} below 200 nm · ${share(glare.c / physics.glow)} at 200–280 nm · ${share(glare.b / physics.glow)} at 280–315 nm · ${share(glare.a / physics.glow)} at 315–400 nm`,
    ],
    ["Flares", `${figure(often)} a year above 10³² erg · ${figure(rare)} above 10³⁴ erg`],
  ];
}

function ultravioletFacts(body: Body, sun: Body, reach: number): Fact[] {
  const kept = body.physics.vent?.past.at(-1)?.ultraviolet;
  const glare = glareOf(sun.physics, sun.physics.day);
  const lit = sun.physics.glow > 0 ? body.physics.light / sun.physics.glow : 0;
  const light: Ultraviolet = kept ?? {
    hard: glare.hard * lit,
    far: glare.far * lit,
    c: glare.c * lit,
    b: glare.b * lit,
    a: glare.a * lit,
    flares: glare.flares,
  };
  return [
    [
      "Ultraviolet at the top of its air",
      `${figure(light.c)} W/m² at 200–280 nm · ${figure(light.b)} at 280–315 nm · ${figure(light.far)} below 200 nm · ${figure(light.hard)} W/m² of hard light`,
    ],
    [
      "Flares reaching it",
      `${figure(light.flares[1] * YEAR)} a year above 10³⁴ erg, each ${figure(FLARE_ENERGIES[1] / (4 * Math.PI * reach ** 2))} J/m² here`,
    ],
  ];
}

function impactFacts(physics: Physics): Fact[] {
  const struck = physics.impacts;
  if (struck === undefined) {
    return [];
  }
  const ago = (time: number) => `${lived(physics.age - time)} ago`;
  if (!(physics.age > struck.since)) {
    return [["Impacts", "none yet, it is still growing or molten"]];
  }
  return [
    [
      "Impacts",
      `${figure(struck.craters)} craters of 1 km or wider on a km² · struck at ${figure(struck.speed / 1000)} km/s · ${figure(struck.thrown)} kg thrown off faster than its escape in ${lived(physics.age - struck.since)}`,
    ],
    [
      "Sterilising impacts",
      [
        struck.boiled === null
          ? "never boiled off its water"
          : `boiled off its water last ${ago(struck.boiled)}`,
        struck.scorched === null
          ? "never sterilised its surface"
          : `sterilised its surface last ${ago(struck.scorched)}`,
        struck.sterile === null
          ? "never melted its crust through"
          : `melted its crust through last ${ago(struck.sterile)}`,
      ].join(" · "),
    ],
  ];
}

const ENDINGS: Record<Ending, string> = {
  dry: "its sea was gone",
  hot: "it grew too hot for any life",
  struck: "an impact melted its surface",
};
const BEGINNINGS = ["never", "once", "twice"];
const NEEDS: Record<Need, string> = {
  hot: "too hot",
  sea: "no sea",
  open: "its sea frozen over",
  land: "no land above its sea",
  light: "too little ultraviolet light",
  cold: "no place cold enough",
  feed: "no cyanide from its air or a large impact",
  plates: "no plates turning its floor to serpentine",
  alkaline: "a sea as alkaline as the water of its vents",
  oxygen: "oxygen in its air",
};

function shutText(physics: Physics): string {
  const shut = shutOf(physics.vent?.past ?? [], physics.impacts ?? null);
  return shut === null
    ? "no"
    : `no · shut on the surface by ${NEEDS[shut.surface]}, at vents by ${NEEDS[shut.vents]}`;
}

function lifeFacts(physics: Physics, given: (text: string) => string): Fact[] {
  const record = physics.biota;
  if (record === undefined || record.origins === 0) {
    const open = record?.window ?? 0;
    return [
      [
        "Life",
        aliveOf(physics)
          ? "yes"
          : open > 0
            ? `no, it never began in ${lived(open)} open to it`
            : shutText(physics),
      ],
    ];
  }
  const ago = (time: number) => `${lived(physics.age - time)} ago`;
  const { since, ended, cause, origins, oxygenic } = record;
  return [
    "Life",
    ["Alive now", since === null ? "no" : `yes, since ${given(ago(since))}`],
    ["Began", BEGINNINGS[origins] ?? `${origins} times`],
    ...(since === null
      ? []
      : [
          [
            "Lives by",
            oxygenic === null
              ? "making methane of the gas that reduces"
              : `splitting water by light for oxygen since ${given(ago(oxygenic))} · making methane where oxygen is scarce`,
          ] satisfies Fact,
        ]),
    ...(ended === null
      ? []
      : [["Last ended", `${ago(ended)}, as ${ENDINGS[cause ?? "dry"]}`] satisfies Fact]),
  ];
}

function factsOf(body: Body): Fact[] {
  const { physics } = body;
  const solar = choice.run !== null;
  const tided = choice.run !== null && (tidedIn(choice.run) as string[]).includes(body.name);
  const given = (text: string) => (solar ? `${text} · given` : text);
  const made = (text: string) => (tided ? `${text} · made by tides` : given(text));
  const reached = (text: string) => (body.parent === 0 ? given(text) : made(text));
  const turned = (text: string) =>
    solar && !tided ? `${text} · from the day given at its birth` : made(text);
  const sealed = solar && HELD_OUT_BODIES.includes(body.name);
  const { limb } = physics;
  const parent = body.parent === null ? null : system.bodies[body.parent];
  const { sun, reach } = sunOf(body);
  const density = densityOf(physics.mass, physics.radius);
  const family = familyOf(physics);
  const moons = system.bodies.filter((other) => other.parent === body.id).length;
  const rough = roughOf(physics);
  const molten = moltenOf(physics);
  const inside = interiorOf(physics);
  const warmth = warmthOf(physics, parent?.physics ?? null);
  const depths = family === "star" ? withinOf(physics) : null;
  const stuff = (matter: Matter) =>
    matter === "ice" && family === "fluid" ? "water" : MATTERS[matter];
  const shells = (inside?.layers ?? []).filter(
    ({ radius }, index, layers) =>
      radius - (layers[index - 1]?.radius ?? 0) >= THIN_SHELL * physics.radius,
  );
  const glow = (LUMENS * seenGlow(shiningOf(physics))) / Math.PI;
  const warmer = physics.light > 0 ? 1 - lightAt(sun.physics.glow, reach) / physics.light : 0;
  const sway = swayOf(system, body.id);
  const { shared } = body;
  const sharers = system.bodies.filter((other) => other.shared?.with === body.id);
  const within = parent === null ? [] : [parent, ...heavy(parent).filter(nearer(body))];
  const swaying = heavy(body);
  const lamps = lampsOf(system, body.id).slice(0, LAMPS);
  const strewn = strewnOf(body);
  const rings = physics.disks.filter((disk) => !strewn.includes(disk));
  const facts: Fact[] = [
    "Body",
    ["Class", classOf(physics)],
    ...(sway < HEAVY
      ? []
      : [
          [
            "Shares a centre with",
            `${listed(within)} · has ${share(sway)} of the mass of them all`,
          ] satisfies Fact,
        ]),
    ...(swaying.length === 0
      ? []
      : [
          [
            "Swayed by",
            swaying.map((other) => `${other.name}, ${share(swayOf(system, other.id))}`).join(" · "),
          ] satisfies Fact,
        ]),
    ["Mass", `${massOf(physics.mass)} · ${figure(physics.mass)} kg`],
    [
      "Radius",
      family === "star"
        ? `${figure(physics.radius / SUN_RADIUS)} suns · ${figure(physics.radius / 1000)} km`
        : limb === undefined
          ? `${figure(physics.radius / EARTH_RADIUS)} earths · ${figure(physics.radius / 1000)} km`
          : `${figure(physics.radius / EARTH_RADIUS)} earths · ${figure(physics.radius / 1000)} km to its ground · ${figure((limb.radius - physics.radius) / 1000)} km of air over it, up to 0.1 bar`,
    ],
    ["Density", `${figure(density)} kg/m³`],
    ["Gravity", `${figure(gravityOf(physics.mass, physics.radius) / EARTH_GRAVITY)} g`],
    ["Escape speed", `${figure(escapeOf(physics.mass, physics.radius) / 1000)} km/s`],
    ["Flattening", figure(flatnessOf(physics))],
    ...(family === "fluid"
      ? [
          [
            "Scale height",
            `${figure(upperAirOf(physics).scale / 1000)} km · ${share(upperAirOf(physics).scale / physics.radius)} of the radius`,
          ] satisfies Fact,
        ]
      : []),
    [
      "Shape",
      rough === 0
        ? "round"
        : `${share(rough)} of the way from round to a lump, too small to pull itself round`,
    ],
    [
      "Activity",
      family !== "star"
        ? figure(physics.vigor)
        : density > DENSE_STAR
          ? "none"
          : `${figure(livelyOf(physics))} · Rossby number ${figure(physics.day / stirringOf(physics))}`,
    ],
  ];
  if (holeOf(physics)) {
    facts.push(
      ["Temperature", `${figure(physics.heat, 4)} K, next to nothing`],
      ["Light", "none: it is seen by the sky it bends and hides"],
      [
        "Shadow",
        `${figure((2 * SHADOW * physics.radius) / 1000)} km across, ${SHADOW} times as wide as the horizon`,
      ],
    );
  } else if (family === "star") {
    facts.push(
      ["Temperature", `${figure(physics.heat, 4)} K`],
      ...(physics.metals === undefined
        ? []
        : [
            [
              "Metals",
              `${physics.metals < 0 ? "−" : "+"}${figure(Math.abs(physics.metals))} dex against the Sun · ${figure(10 ** physics.metals)} times its share`,
            ] satisfies Fact,
          ]),
      ["Light", `${figure(physics.glow / SUN_GLOW)} suns`],
      ["Frost line", lengthOf(frostOf(physics.glow))],
      ["Light of the Earth at", lengthOf(ASTRONOMICAL_UNIT * Math.sqrt(physics.glow / SUN_GLOW))],
      ...glareFacts(physics),
    );
    if (depths !== null) {
      const zones =
        depths.floor < THIN_SHELL
          ? ["stirred all the way down"]
          : [
              ...(depths.core >= THIN_SHELL
                ? [`stirred at its centre, ${share(depths.core)} of its mass`]
                : []),
              ...(depths.spent >= SPENT_LEAST
                ? [`spent to ${share(depths.spent)} of its mass`]
                : []),
              ...(1 - depths.floor >= THIN_SHELL
                ? [
                    `still to ${share(depths.floor)} of its radius`,
                    `stirred above, ${share(depths.wrap)} of its mass`,
                  ]
                : ["still up to its surface"]),
            ];
      facts.push(
        [
          "Inside",
          depths.spent >= 1 ? "spent matter that its own weight packs" : zones.join(" · "),
        ],
        ...(depths.dense > 0
          ? [
              [
                "At its centre",
                `${depths.heat > 0 ? `${figure(depths.heat / 1e6)} million K · ` : ""}${figure(depths.dense)} kg/m³`,
              ] satisfies Fact,
            ]
          : []),
        ["Moment of inertia", `${figure(depths.turning)} of its mass times its radius squared`],
      );
    }
  } else {
    facts.push(
      [
        "Made of",
        `iron ${share(physics.iron)} · rock ${share(physics.rock)} · water ${share(physics.ice)} · gas ${share(physics.gas)}`,
      ],
      ...((physics.vent?.held ?? 0) > 0
        ? ([
            [
              "Water in its rock",
              sealed
                ? HELD_OUT
                : `${figure(physics.vent?.held ?? 0)} kg · ${share((physics.vent?.held ?? 0) / (physics.ice * physics.mass))} of its water`,
            ],
          ] as [string, string][])
        : []),
      ...(physics.lost > 0
        ? ([
            [
              "Water lost",
              sealed
                ? HELD_OUT
                : `${figure(physics.lost)} kg · ${share(physics.lost / (physics.mass + physics.lost))} of the mass it was laid with`,
            ],
          ] as [string, string][])
        : []),
      ...(inside === null
        ? []
        : ([
            [
              "Inside",
              shells.length === 1 && shells[0].matter === "blend"
                ? "one mix all the way down, too small to have parted into layers"
                : shells
                    .map(({ matter, radius }) => `${stuff(matter)} to ${figure(radius / 1000)} km`)
                    .join(" · "),
            ],
            [
              "Pressure inside",
              [
                `${squeeze(inside.centre)} at the centre`,
                ...shells
                  .slice(1)
                  .map(({ matter, pressure }) => `${squeeze(pressure)} under the ${stuff(matter)}`),
              ].join(" · "),
            ],
            ...(inside.skin > 0
              ? [["Temperature at one bar", `${figure(inside.skin)} K`] satisfies Fact]
              : []),
            ["Moment of inertia", `${figure(inside.turning)} of its mass times its radius squared`],
          ] satisfies Fact[])),
      ["Temperature", `${figure(physics.heat)} K · ${figure(physics.heat - 273.15)} °C`],
      ...(physics.radiant === undefined
        ? []
        : [
            [
              "Sends its heat out at",
              `${figure(physics.radiant)} K · ${figure(Math.abs(physics.heat - physics.radiant))} K ${physics.heat >= physics.radiant ? "under" : "over"} its ground`,
            ] satisfies Fact,
          ]),
      [
        "Over its year",
        physics.hottest - physics.coldest < 1
          ? "the same"
          : `from ${figure(physics.coldest)} K at its farthest to ${figure(physics.hottest)} K at its nearest`,
      ],
      ...(physics.hottest - physics.coldest < 1
        ? []
        : [
            [
              "Now",
              (now) => `${figure(now.heat)} K · ${figure(now.heat - 273.15)} °C`,
            ] satisfies Fact,
          ]),
      [
        "As a black body",
        parent === null
          ? "none, nothing lights it"
          : `${figure(balanceHeat(4 * Math.PI * physics.light, 1, 0))} K`,
      ],
      [
        "Heat of its own",
        physics.glow > 0
          ? `${figure(starHeat(physics.glow, physics.radius))} K · ${figure(physics.glow)} W · ${figure(physics.glow / SUN_GLOW)} suns`
          : "none to speak of",
      ],
      [
        "Light and heat reaching it",
        parent === null
          ? "none"
          : `${figure(physics.light)} W/m² · ${figure(physics.light / EARTH_LIGHT)} of the Earth's${
              warmer > 0.01 ? ` · ${share(warmer)} of it not from ${sun.name}` : ""
            }`,
      ],
      ...(parent === null ? [] : ultravioletFacts(body, sun, reach)),
      ...impactFacts(physics),
      ["Glow an eye sees", glow >= 1e-6 ? `${figure(glow)} candela on a square meter` : "none"],
      ...(warmth === null
        ? []
        : ([
            [
              "Heat from within",
              solar && HELD_OUT_TIDES.includes(body.name)
                ? HELD_OUT
                : `${figure(1000 * warmth.flow)} mW/m² · ${power(warmth.decay)} by decay${
                    warmth.tide > 0.01 * warmth.decay ? ` · ${power(warmth.tide)} by its tide` : ""
                  }`,
            ],
            ...(warmth.mantle === null
              ? []
              : [
                  [
                    "Rock within",
                    `${figure(warmth.mantle)} K where it turns over · ${platesOf(
                      warmth,
                      physics.age,
                    )}${
                      warmth.crust >= 1
                        ? ` · a crust of ${figure(warmth.crust / 1000)} km that holds ${share(warmth.enriched)} of its heat sources`
                        : ""
                    }${warmth.magma > 0 ? ` · ${figure(warmth.magma * YEAR)} kg of it melts a year` : ""}${
                      warmth.melt > 0 ? ` · ${power(warmth.melt)} comes up as molten rock` : ""
                    }`,
                  ] satisfies Fact,
                  ...(warmth.given === null || physics.vent === undefined
                    ? []
                    : [["Gas given off", ventedOf(warmth, physics.vent.redoxNow)] satisfies Fact]),
                  ...((reduced) =>
                    reduced === null ? [] : [["Gas that reduces", reduced] satisfies Fact])(
                    reducingOf(physics, warmth),
                  ),
                ]),
            ...(warmth.core === null
              ? []
              : [
                  [
                    "Iron core",
                    `${share(warmth.core.sulfur)} sulfur · ${figure(warmth.core.heat)} K at its top · ${
                      warmth.core.frozen >= 1
                        ? `frozen through · giving off ${figure(1000 * warmth.core.flux)} mW/m²`
                        : `${
                            warmth.core.frozen <= 0
                              ? "all molten"
                              : `solid to ${share(warmth.core.frozen)} of its radius`
                          } · ${warmth.core.stirring > 0 ? "stirred" : "still"}, giving off ${figure(
                            1000 * warmth.core.flux,
                          )} mW/m² where ${figure(1000 * warmth.core.steep)} would pass without stirring`
                    }`,
                  ] satisfies Fact,
                ]),
            ...(warmth.sea === null
              ? []
              : [
                  [
                    "Sea under ice",
                    `${figure(warmth.sea.depth / 1000)} km deep under ${figure(
                      warmth.sea.roof / 1000,
                    )} km of ice · ${figure(warmth.sea.heat)} K${
                      warmth.sea.hydrogen > 0
                        ? ` · on rock that gives it ${figure(warmth.sea.hydrogen * YEAR)} mol of hydrogen a year`
                        : ""
                    }`,
                  ] satisfies Fact,
                ]),
          ] satisfies Fact[])),
      ["Molten rock", molten > 0 ? `${share(molten)} of the surface` : "none"],
      [
        "Air",
        family === "fluid"
          ? "all the way down"
          : physics.air > 0
            ? pressureOf(physics.air, figure)
            : "none",
      ],
      [
        "Air made of",
        physics.gases.length === 0
          ? "nothing"
          : GASES.map((gas, index): [string, number] => [gas, physics.gases[index]])
              .filter(([, part]) => part >= 1e-6)
              .sort((left, right) => right[1] - left[1])
              .map(([gas, part]) => `${gas} ${share(part)}`)
              .join(" · "),
      ],
      ["Clouds of", cloudsNamed(body)],
      ...climateFacts(physics),
      ...lifeFacts(physics, given),
    );
  }
  const { field, press, reach: held, inside: host } = shieldOf(system, body.id);
  const wide = held / physics.radius;
  const fall = family === "star" ? fallOf(body, system.bodies) : null;
  const shelter =
    host !== null
      ? `inside the field of ${system.bodies[host].name}${
          field === null ? "" : ` · its own holds out to ${figure(wide)} of its radii`
        }`
      : press <= 0 || family === "star"
        ? null
        : field === null || wide <= 1
          ? `none: the wind of ${sun.name} reaches it`
          : `holds off the wind of ${sun.name} out to ${figure(wide)} of its radii`;
  facts.push(
    "Field",
    ...(field === null
      ? ([["Field of its own", "none"]] satisfies Fact[])
      : ([
          [
            "Field of its own",
            `${tesla(field.surface)} at its equator · ${figure(field.surface / EARTH_FIELD)} of the Earth's`,
          ],
          ["Made by", FIELD_SOURCES[field.source]],
          [
            "Poles",
            `${field.split ? "many, with a dipole" : "two, a dipole"} tilted ${figure(
              (180 * field.tilt) / Math.PI,
            )}° to its axis · ${figure(field.moment)} A·m²`,
          ],
          ...(field.source === "shell"
            ? [["Mean over its surface", tesla(field.mean)] satisfies Fact]
            : []),
        ] satisfies Fact[])),
    ...(shelter === null ? [] : [["Shelter", shelter] satisfies Fact]),
    ...(fall === null
      ? []
      : [
          [
            "Gas falling in",
            `${figure((fall.rate * YEAR) / SUN_MASS)} suns a year · ${
              fall.edge > physics.radius
                ? `stopped by the field at ${figure(fall.edge / physics.radius)} radii, it falls at ${figure(
                    fall.speed / 1000,
                  )} km/s onto ${share(fall.spots)} of the surface, lit to ${figure(fall.heat)} K`
                : "straight from the disk onto the equator"
            } · ${figure(fall.light / SUN_GLOW)} suns of light`,
          ] satisfies Fact,
        ]),
  );
  if (parent !== null) {
    const hill = hillOf(physics.orbit, physics.mass, parent.physics.mass);
    const holder = system.bodies.find(
      (moon) => moon.parent === body.id && moon.physics.year === physics.day,
    );
    const tide =
      shared !== null || starborn(physics)
        ? null
        : sunny(parent)
          ? pulledFact(body, parent)
          : tideFact(physics, parent.physics);
    facts.push(
      "Orbit",
      [
        "Around",
        sway >= HEAVY
          ? `the point it shares with ${listed(within)}, ${share(sway)} of the way from ${within.length > 1 ? "them" : parent.name}`
          : within.length > 1
            ? `${listed(within)} together`
            : parent.name,
      ],
      [
        "Distance",
        reached(
          `${lengthOf(physics.orbit)} · ${figure(physics.orbit / parent.physics.radius)} radii of ${parent.name}`,
        ),
      ],
      [
        "Shape of the orbit",
        reached(
          physics.stretch < 0.0005
            ? "a circle"
            : `an oval, stretched ${figure(physics.stretch)} · from ${lengthOf(physics.orbit * (1 - physics.stretch))} to ${lengthOf(physics.orbit * (1 + physics.stretch))}`,
        ),
      ],
      [
        "Plane of the orbit",
        given(
          parent.parent !== null && body.slant === parent.tilt && body.node === parent.swing
            ? `that of the equator of ${parent.name}`
            : `${degrees(body.slant)} to the plane of the system${body.slant > Math.PI / 2 ? ", backward" : ""}`,
        ),
      ],
      ...(body.slanted === null
        ? []
        : [["Why it lies so", slantedOf(body.slanted)] satisfies Fact]),
      ...(shared === null
        ? []
        : [
            [
              "Shares its orbit with",
              shared.sway > Math.PI / 2
                ? `${system.bodies[shared.with].name} · the two trade places every ${span(shared.chase / 2)} and come no nearer than ${degrees(Math.PI - shared.sway)} · their orbits differ by ${lengthOf(shared.lane * physics.orbit)}`
                : `${system.bodies[shared.with].name} · keeps 60° ${shared.ahead > 0 ? "ahead of" : "behind"} it, swinging ${degrees(shared.sway)} either way every ${span(shared.chase)}`,
            ] satisfies Fact,
          ]),
      ...(sharers.length === 0 ? [] : [["Shares its orbit with", listed(sharers)] satisfies Fact]),
      ["Year", span(physics.year)],
      [
        "Day",
        turned(
          physics.lock !== undefined
            ? lockFact(physics)
            : holder === undefined
              ? span(physics.day)
              : `${span(physics.day)}, the month of ${holder.name}, one face to it`,
        ),
      ],
      ...(tide === null ? [] : [["Tides", tide] satisfies Fact]),
      ...(body.freed === null
        ? []
        : [
            [
              "Torn from",
              `${body.freed.from} by the pull of ${parent.name} ${lived(body.freed.since)} ago${body.drawn !== null ? "" : body.freed.falls === null ? ` · it outlasts ${parent.name}` : ` · falls into ${parent.name} in ${lived(body.freed.falls)}`}`,
            ] satisfies Fact,
          ]),
      ...(body.gathered === null
        ? []
        : [
            [
              "Gathered",
              `from a ring of ${parent.name} ${lived(body.gathered.since)} ago${body.gathered.turn > 1 ? ` · the ${nth(body.gathered.turn)} moon of its line, each a fifth of the one before and made of its wreck` : ""}`,
            ] satisfies Fact,
          ]),
      ["Tilt", given(`${degrees(body.tilt)} to the plane of the system`)],
      ...(body.skewed === null ? [] : [["Axis", skewedOf(body.skewed)] satisfies Fact]),
      ["Holds moons within", `${lengthOf(hill)} · ${figure(hill / physics.radius)} radii`],
    );
  } else {
    const holder = system.bodies.find(
      (other) => other.parent === body.id && other.physics.year === physics.day,
    );
    facts.push("Spin", [
      "Day",
      holder === undefined
        ? span(physics.day)
        : `${span(physics.day)}, the year of ${holder.name}, one face to it`,
    ]);
    if (body.skewed !== null) {
      facts.push(["Axis", skewedOf(body.skewed)]);
    }
  }
  const mate =
    system.bodies
      .filter((other) => other.parent === body.id && starborn(other.physics))
      .sort((left, right) => left.physics.orbit - right.physics.orbit)[0] ?? parent;
  if (starborn(physics) && mate !== null && (body.lobe > 0 || body.passages.length > 0)) {
    const when = (seconds: number) => `${(seconds / GIGAYEAR).toFixed(6)} billion years`;
    const yearly = (rate: number) => `${figure((rate * YEAR) / SUN_MASS)} suns a year`;
    facts.push(
      "Beside a star",
      [
        "Room",
        body.lobe >= 0.999
          ? `fills all the room it has beside ${mate.name}, and its gas spills toward it`
          : `fills ${share(body.lobe)} of the width it may have beside ${mate.name}`,
      ],
      ...body.passages.map((passage): Fact => {
        const { kind, mass, from, until, since, rate, lost } = passage;
        const other = passage.with ?? "its companions";
        if (kind === "shed") {
          const close = passage.with === null ? "" : ` · ${other} was inside it and came out near`;
          return [
            "Threw off",
            `its envelope, ${massOf(mass)}, ${lived(since)} ago, at ${when(from)}${close}`,
          ];
        }
        const way = kind === "gave" ? "to" : "from";
        const gone = lost === undefined ? "" : ` · ${massOf(lost)} of it left the pair`;
        if (until === null) {
          return [
            kind === "gave" ? "Gives gas" : "Takes gas",
            `${yearly(rate)} ${way} ${other} · ${massOf(mass)} since ${when(from)}, ${lived(since)} ago${gone}`,
          ];
        }
        return [
          kind === "gave" ? "Gave gas" : "Took gas",
          `${massOf(mass)} ${way} ${other} · from ${when(from)} for ${lived(until - from)}, ended ${lived(since - (until - from))} ago${gone}`,
        ];
      }),
    );
  }
  facts.push(
    "Around it",
    [sunny(body) ? "Planets" : "Moons", String(moons)],
    ...(body.swallowed.length === 0
      ? []
      : [
          [
            "Swallowed",
            body.swallowed
              .map(
                (taken) =>
                  `${taken.name}${taken.of === null ? "" : `, a moon of ${taken.of}`}, ${massOf(taken.mass)}, ${lived(taken.since)} ago`,
              )
              .join(" · "),
          ] satisfies Fact,
        ]),
    [
      "Tears apart within",
      `${figure(rocheOf(physics.radius, density, ROCK_GRAIN) / physics.radius)} radii for rock · ${figure(rocheOf(physics.radius, density, ICE_GRAIN) / physics.radius)} for ice`,
    ],
    ...(sunny(body) || strewn.length > 0
      ? [
          [
            strewn.some((disk) => disk.gas > 0) ? "Disk" : "Belts",
            strewn.length === 0
              ? "none"
              : `${strewn.length === 1 ? "" : `${strewn.length}, `}${massOf(strewn.reduce((sum, disk) => sum + disk.mass, 0))}${strewn.length === 1 ? "" : " in all"}`,
          ] satisfies Fact,
        ]
      : []),
    ...(sunny(body)
      ? []
      : rings.length === 0
        ? [["Ring", "none"] satisfies Fact]
        : rings.map(
            (disk): Fact => [
              "Ring",
              `${figure(disk.inner / physics.radius)} to ${figure(disk.outer / physics.radius)} radii · density ${figure(disk.depth)} · ice ${share(disk.ice)} · ${figure(disk.mass)} kg · grains of ${grainOf(disk.grain)} · ${grainOf(disk.height * Math.sqrt(disk.inner * disk.outer))} deep · last fed ${lived(disk.since)} ago${disk.wreck === null ? "" : ` by ${WRECKS[disk.wreck]}`} · wears away by half every ${lived(Math.LN2 * disk.lasts)}`,
            ],
          )),
    "Light now",
    ...(lamps.length === 0
      ? [["Lit by", "the stars of the sky alone"] satisfies Fact]
      : lamps.map(
          ({ source }, at): Fact => [
            at === 0 ? "Lit by" : "And by",
            ({ lamps: lit, shown }) =>
              `${system.bodies[source].name}, ${lengthOf(lit[at].reach)} away · ${figure(LUMENS * lit[at].seen)} lux · ${figure(lit[at].seen / EARTH_SEEN)} of daylight on the Earth · drawn at ${share(shown.lamps[at])}`,
          ],
        )),
    ["Sky drawn at", ({ shown }) => share(shown.sky)],
    ["Glow drawn at", ({ shown }) => (shown.glow > 0 ? share(shown.glow) : "none")],
    "On screen",
    [
      "Drawn as",
      [
        family === "star" ? "a star" : family === "fluid" ? "a body in gas" : "a solid body",
        ...recipeOf(body)
          .filter(([, part]) => part >= 0.005)
          .sort((left, right) => right[1] - left[1])
          .map(([name, part]) => `${name} ${Math.round(100 * part)}%`),
      ].join(" · "),
    ],
    ["Radius", figure(body.radius, 4)],
    ["Orbit", parent === null ? "none" : figure(body.orbit, 4)],
    ["Year", parent === null ? "none" : `${figure(body.year, 5)} seconds`],
    ["Day", `${figure(body.day, 5)} seconds`],
    ["Seed", String(body.seed)],
  );
  return facts;
}

const far = (meters: number) => figure(meters / ASTRONOMICAL_UNIT, 3);
const farOf = ({ inner, outer }: Pick<Disk, "inner" | "outer">) => {
  const [near, wide] = [far(inner), far(outer)];
  return near === wide ? `${near} AU` : `${near} to ${wide} AU`;
};
const warmOf = (owner: Body, { inner, outer }: Pick<Disk, "inner" | "outer">, between: string) => {
  const [warm, cold] = [inner, outer].map((reach) =>
    figure(girdleHeat(system.bodies, owner, reach), 3),
  );
  return warm === cold ? `${warm} K` : `${warm}${between}${cold} K`;
};
const dustOf = (depth: number) =>
  depth >= 1 ? `opaque, ${figure(depth, 3)} deep` : `covers ${share(depth)} of its face`;
const sweptFact = ({ planet, ats }: Swept) =>
  `at ${ats.map(far).join(", ")} AU by ${planet.name}, where a body would go round ${ats
    .map((at) => figure((planet.physics.orbit / at) ** 1.5, 2))
    .join(", ")} times in one of its years`;
const laneOf = (owner: Body, disk: Disk) => owner.disks[owner.physics.disks.indexOf(disk)];
const girdleFacts = (owner: Body, disk: Disk): Fact[] => {
  const { inner, outer, mass, gas, ice } = disk;
  const { year } = laneOf(owner, disk);
  const turns = [inner, outer].map((reach) =>
    span(year * ((2 * reach) / (inner + outer)) ** KEPLER),
  );
  const within = crossing(system.bodies, owner, disk);
  const swept = sweptOf(system.bodies, owner, disk);
  const [known, name] = ice >= ICY ? KUIPER : ASTEROIDS;
  return [
    ["Reaches", farOf(disk)],
    [
      "Mass",
      gas > 0
        ? `${massOf(mass)} of dust in ${massOf(gas)} of gas`
        : `${massOf(mass)} · ${figure(mass / EARTH_MASS / known, 2)} times ${name}`,
    ],
    ["Made of", `${share(1 - ice)} rock · ${share(ice)} ice`],
    ["Temperature", warmOf(owner, disk, " K at its inner edge to ")],
    ["Year", turns[0] === turns[1] ? turns[0] : `${turns[0]} to ${turns[1]}`],
    ["Thickness", `${degrees(Math.atan(disk.height))} to either side of its middle plane`],
    ["Dust", dustOf(disk.depth)],
    ...(disk.fade > 0 ? [["Thins out", `beyond ${far(disk.fade)} AU`] satisfies Fact] : []),
    ...(within.length > 0
      ? [["Holds", within.map((body) => body.name).join(", ")] satisfies Fact]
      : []),
    ...(swept.length > 0 ? [["Swept clear", swept.map(sweptFact).join(" · ")] satisfies Fact] : []),
  ];
};

let space = createSpace(stage, system, choice.real, gaze, grader);
let cutting = arrival.cut;
space.cut(cutting);

const asked = (): Choice => pending ?? choice;
let pending: Choice | null = null;
let tick = 0;
let paused = true;
let level = FIRST_LEVEL;
let pace = 0;
let weather = 0;
let refresh = () => {};
const clock = el("div", { class: "clock" });
const date = el("div", { class: "date" });
const dial = () => {
  write(clock, hourOf(tick));
  write(date, dayOf(tick));
};
const paceTold = (rate: number) => `${spanOf(rate)} a second`;
const run = (rung: number, still: boolean) => {
  level = Math.max(0, Math.min(PACES.length - 1, rung));
  paused = still;
  pace = paused ? 0 : PACES[level];
  space.clock(tick, pace, weather);
  warp.show(level, paused);
};
const warp = createWarp(
  () => PACES.map(paceTold),
  () => run(level, !paused),
  (rung) => run(rung, false),
);
const rewind = () => {
  tick = 0;
  weather = 0;
  dial();
  refresh();
  run(level, paused);
};
warp.line.append(
  marked(
    button("↺", "Set the clock back to zero (0)", () => rewind()),
    "rewind",
  ),
);

const fps = el(
  "span",
  {
    class: "fps",
    title:
      "Frames of the scene drawn a second; while nothing in it moves it is at rest and is not drawn again",
  },
  AT_REST,
);
let drew = false;
let frames = 0;
let drawing = 0;
let waited = 0;
const watch = () => {
  space.onFrame((elapsed) => {
    if (pace > 0) {
      tick += elapsed * pace;
      weather += elapsed * Math.min(pace / WEATHER_SPAN, WEATHER_MOST);
      space.clock(tick, pace, weather);
      dial();
      refresh();
    }
  });
  space.onPresent(() => {
    drew = true;
    noted();
  });
  space.onFrame((elapsed) => {
    waited += elapsed;
    if (drew) {
      frames += 1;
      drawing += elapsed;
      drew = false;
    }
    if (waited >= FPS_SPAN && pending === null) {
      write(fps, drawing > 0 ? `${Math.round(frames / drawing)} fps` : AT_REST);
      frames = 0;
      drawing = 0;
      waited = 0;
    }
  });
  space.onFocus(show);
};

const seedField = el("input", {
  type: "number",
  min: "0",
  step: "1",
  inputmode: "numeric",
  enterkeyhint: "go",
});
const starField = el("input", {
  type: "number",
  inputmode: "decimal",
  enterkeyhint: "go",
  min: "0.013",
  max: "60",
  step: "0.01",
  placeholder: "any",
});
const ageField = el("input", {
  type: "number",
  inputmode: "decimal",
  enterkeyhint: "go",
  min: String(AGE_LEAST),
  max: String(AGE_MOST),
  step: "any",
  placeholder: "drawn",
});
const ageSlide = el("input", {
  type: "range",
  min: String(Math.log10(AGE_LEAST)),
  max: String(Math.log10(AGE_MOST)),
  step: "0.01",
});
const ageRead = el("span", { class: "read" });
const AGE_TITLE =
  "The age of the system in billions of years; left empty, it is drawn with the seed";
const SOLAR_AGE_TITLE =
  "The Solar System is shown at its present age alone: its past ages would show rows held out of its check (solar-system.md)";
const LAYOUT_TITLE =
  "How the planets are laid: by the processes that form them, or drawn from fits to the statistics of known planets";
const layoutField = el(
  "select",
  {},
  el("option", { value: "process" }, "Process"),
  el("option", { value: "empirical" }, "Empirical"),
);
let seeded: Choice = { ...choice, run: null };
const read = () => {
  const typed = Number.parseInt(seedField.value, 10);
  return Number.isFinite(typed) ? typed : seeded.seed;
};
const typed = (field: HTMLInputElement) => {
  const value = Number.parseFloat(field.value);
  return Number.isFinite(value) && value > 0 ? value : null;
};
const go = (change: Partial<Choice> = {}) => {
  const before = asked();
  const fields =
    before.run === null
      ? {
          seed: read(),
          star: typed(starField),
          age: typed(ageField),
          layout: layoutNamed(layoutField.value),
        }
      : seeded;
  const { real, detail, run } = before;
  const next = choiceOf(address({ ...fields, real, detail, run, ...change }));
  if (address(next) === address(before)) {
    return;
  }
  if (pending === null) {
    history.pushState(null, "", addressed(next));
  } else {
    history.replaceState(null, "", addressed(next));
  }
  open(next);
};
const sow = (seed: number) => go({ seed, run: null });
const clearing = marked(
  button("×", "Let the age be drawn with the seed again", () => {
    ageField.value = "";
    go();
  }),
  "clear",
);
const ageLabel = el("label", { class: "age", title: AGE_TITLE }, "Age", ageSlide, ageRead);
const handheld = window.matchMedia("(pointer: coarse)");
for (const [field, taken] of [
  [seedField, () => sow(read())],
  [starField, () => go()],
  [ageField, () => go()],
] as const) {
  field.addEventListener("change", taken);
  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      if (handheld.matches) {
        field.blur();
      }
      taken();
    }
  });
}
ageSlide.addEventListener("input", () => {
  write(ageRead, lived(GIGAYEAR * 10 ** Number(ageSlide.value)));
});
ageSlide.addEventListener("change", () => {
  ageField.value = (10 ** Number(ageSlide.value)).toPrecision(3);
  go();
});
layoutField.addEventListener("change", () => go());
addEventListener("popstate", () => {
  gaze = gazeOf(location.search);
  open(choiceOf(location.search));
});

const topbar = required<HTMLElement>("#topbar");
const finer = button(
  "Fine steps",
  `Make the system with the steps of its past ${DETAILED} times finer, which takes longer`,
  () => go({ detail: asked().detail > 1 ? 1 : DETAILED }),
);
const cutter = button("Cut", "Show the body in focus cut open, with what lies inside it", () => {
  cutting = !cutting;
  space.cut(cutting);
  cutter.classList.toggle("active", cutting);
});
cutter.classList.add("cutter");
cutter.classList.toggle("active", cutting);
const fly = el("a", { class: "fly", title: "Fly a ship through this system" }, "Fly");
fly.addEventListener("click", () => {
  const here = shown();
  leave(here);
  history.replaceState(null, "", here);
});
const RUN_TITLE =
  "Each run lays the Solar System from other published budgets and starts; R0 to R7 are scored, tuned is the model's own Earth";
const runField = el(
  "select",
  {},
  ...RUN_NAMES.map((name) => el("option", { value: name }, `${name}, ${RUN_TOLD[name]}`)),
);
runField.addEventListener("change", () => go({ run: runOf(runField.value) }));
const solar = marked(
  button("Solar System", "", () => go({ run: asked().run === null ? "R0" : null })),
  "solar",
);
const exposed = el("input", {
  type: "range",
  step: "0.25",
});
const exposedRead = el("span", { class: "read" });
const lacking = el("div", { class: "lacking", role: "status" });
const look = (next: Gaze) => {
  gaze = next;
  space.see(gaze);
  history.replaceState(null, "", addressed(asked()));
  gazed();
};
const switched = (label: string, title: string, name: "lens" | "names" | "tracks") => {
  const control = button(label, title, () => look({ ...gaze, [name]: !gaze[name] }));
  return { control, name };
};
const switches = [
  switched("Lens", "Show what a lens adds to the light: glare, rays and ghosts", "lens"),
  switched("Names", "Show the names of the bodies", "names"),
  switched("Orbits", "Show the tracks of the orbits", "tracks"),
];
const pick = (real: boolean, measured: boolean) => {
  const next = !measured
    ? DRAWN
    : gaze.measured
      ? gaze
      : { ...REALISTIC, stops: gaze.stops, held: gaze.held };
  if (real === asked().real) {
    look(next);
  } else {
    gaze = next;
    go({ real });
  }
};
const drawnView = button("Drawn", "The scale of the game, squeezed to fit a screen", () =>
  pick(false, false),
);
const realView = button("Real scale", "Real sizes and distances", () => pick(true, false));
const cameraView = button("Realistic", "", () => pick(true, true));
const automatic = button(
  "Auto",
  "Let the camera set the exposure by the picture. Off, it stays as it is wherever you go",
  () => look({ ...gaze, held: gaze.held === null ? space.held() : null }),
);
exposed.addEventListener("input", () => {
  const value = Number(exposed.value);
  look(gaze.held === null ? { ...gaze, stops: value } : { ...gaze, held: value });
});
const QUALITY_TOLD = { auto: "Auto", high: "High", medium: "Medium", low: "Low" };
const graphics = el(
  "select",
  {},
  ...QUALITIES.map((name) => el("option", { value: name }, QUALITY_TOLD[name])),
);
graphics.value = grader.quality;
graphics.addEventListener("change", () => {
  grader.quality = qualityNamed(graphics.value);
  keep(QUALITY_KEPT, grader.quality);
  space.invalidate();
});
const GRAPHICS_TITLE =
  "How sharp the picture is. Auto draws it less sharp while it moves too slowly, and sharp again at rest";
const exposing = el("label", { class: "exposing" }, "Exposure", exposedRead, exposed);
const darkroom = el(
  "div",
  { class: "darkroom" },
  exposing,
  automatic,
  ...switches.map(({ control }) => control),
  el("label", { title: GRAPHICS_TITLE }, "Graphics", graphics),
);
const camera = marked(
  button("Camera", "Exposure, lens, names, orbits and graphics", () => {
    camera.classList.toggle("active", darkroom.classList.toggle("open"));
  }),
  "camera",
);
const when = el(
  "section",
  { class: "card time" },
  warp.line,
  el("div", { class: "now" }, clock, date),
);
const deck = el("div", { class: "deck" }, lacking, darkroom, camera);
const noted = () => {
  const { missing } = space;
  const notes = [
    space.buried() ? `Dust hides ${system.bodies[space.view().focus].name}` : null,
    missing.length > 0 ? `Not drawn yet: ${missing.join(", ")}` : null,
  ];
  write(lacking, notes.filter((note) => note !== null).join(". "));
};
const gazed = () => {
  const { measured } = shownBy(gaze, space.measurable);
  cameraView.disabled = choice.real && !space.measurable;
  cameraView.title = cameraView.disabled
    ? "This graphics card cannot hold the range of light a true picture needs"
    : "The real scale as a camera would see it, with the true light of its stars";
  drawnView.classList.toggle("active", !choice.real);
  realView.classList.toggle("active", choice.real && !measured);
  cameraView.classList.toggle("active", choice.real && measured);
  darkroom.hidden = !measured;
  camera.hidden = !measured;
  lacking.hidden = !measured;
  const { stops, held } = gaze;
  exposed.min = String(held === null ? STOPS_LEAST : HELD_LEAST);
  exposed.max = String(held === null ? STOPS_MOST : HELD_MOST);
  exposed.value = String(held ?? stops);
  exposing.title =
    held === null
      ? "Stops of light beside the exposure the camera sets; each doubles the light"
      : "Stops of light beside the exposure of a white card in the Sun at the Earth; each doubles the light";
  write(exposedRead, `${(held ?? stops) > 0 ? "+" : ""}${held ?? stops} EV`);
  automatic.classList.toggle("active", held === null);
  for (const { control, name } of switches) {
    control.classList.toggle("active", gaze[name]);
  }
  noted();
};
const shown = () => {
  const view = space.view();
  const shot: Shot = {
    focus: system.bodies[view.focus].name,
    camera: [view.camera.x, view.camera.y, view.camera.z],
    tick,
    weather,
    cut: cutting,
  };
  return `${addressed(choice)}&${shotQuery(shot)}`;
};
const linked = () => `${location.origin}${location.pathname}${shown()}`;
const detailed = () => {
  const setting = [
    paused ? "time paused" : `time at ${paceTold(pace)}`,
    `window ${innerWidth}×${innerHeight}`,
    `scene ${stage.clientWidth}×${stage.clientHeight}`,
    `pixel ratio ${devicePixelRatio}`,
    handheld.matches ? "coarse pointer" : "fine pointer",
    fps.textContent,
    `graphics ${grader.quality}, moving ${grader.grade(false).name}`,
    `build ${import.meta.env.VITE_BUILD}`,
    space.gpu(),
    navigator.userAgent,
  ];
  return `${linked()}\n${setting.join(" · ")}`;
};
const copied = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = el("textarea", { readonly: "", style: "position: fixed; opacity: 0" }, text);
    document.body.append(field);
    field.select();
    field.setSelectionRange(0, text.length);
    const done = document.execCommand("copy");
    field.remove();
    return done;
  }
};
const copier = (label: string, title: string, textOf: () => string) => {
  let timer = 0;
  const control = button(label, title, () => {
    const text = textOf();
    void copied(text).then((done) => {
      if (!done) {
        prompt(label, text);
      }
      write(control, done ? "Copied" : label);
      clearTimeout(timer);
      timer = setTimeout(() => write(control, label), COPIED_FOR);
    });
  });
  control.classList.add("copy");
  return control;
};
const copyLink = copier(
  "Copy link",
  "Copy a link that opens this system on the same frame: the body in focus, the camera and the clock, paused",
  linked,
);
const copyDetails = copier(
  "Copy details",
  "Copy the link with the speed of time, the size of the screen, the build, the graphics card and the browser, to report what is drawn",
  detailed,
);
const bare = (hidden: boolean) => document.body.classList.toggle("bare", hidden);
const unfolded = (name: string, label: string, title: string, ...inside: Node[]) => {
  const root: HTMLElement = el(
    "span",
    { class: `fold-out ${name}` },
    marked(
      button(label, title, () => root.classList.toggle("open")),
      "opener",
    ),
    el("span", { class: "leaf" }, ...inside),
  );
  dismissible(root, "open");
  return root;
};
const options = unfolded(
  "options",
  "Options",
  "Star, age, layout and steps. Lit while one of them is set, as it then stays for every seed",
  marked(el("label", { title: RUN_TITLE }, "Run", runField), "run"),
  marked(
    el(
      "label",
      {
        title:
          "The mass of the centre at its birth in solar masses; below 0.075 it is a brown dwarf",
      },
      "Star",
      starField,
      el("span", { class: "unit" }, "suns"),
    ),
    "star",
  ),
  marked(
    el(
      "label",
      { title: AGE_TITLE },
      "Age",
      ageField,
      el("span", { class: "unit" }, "billion years"),
    ),
    "exact",
  ),
  marked(el("label", { title: LAYOUT_TITLE }, "Layout", layoutField), "layout"),
  finer,
);
topbar.append(
  el("strong", { class: "title" }, "Generator"),
  el(
    "span",
    { class: "sown" },
    el("label", { class: "seed" }, "Seed", seedField),
    button("Next", "Make the system of the next seed", () => sow(read() + 1)),
    button("Random", "Make the system of a random seed; what is set in Options stays", () =>
      sow(Math.floor(Math.random() * 1e6)),
    ),
  ),
  el(
    "span",
    { class: "more" },
    solar,
    el("span", { class: "aging" }, ageLabel, clearing),
    options,
    el("span", { class: "views", role: "group" }, drawnView, realView, cameraView),
    cutter,
    copyLink,
    unfolded(
      "others",
      "☰",
      "Other pages, a report and the keys",
      copyDetails,
      marked(
        button("Hide controls", "Leave the picture alone on the page (H)", () => bare(true)),
        "hide",
      ),
      el("a", { href: "atlas.html" }, "Atlas"),
      fly,
      el(
        "span",
        { class: "keys" },
        ...KEYS_TOLD.flatMap(([keys, told]) => [el("kbd", {}, keys), el("span", {}, told)]),
      ),
    ),
  ),
  marked(
    button("☰", "Star, age, view and other pages", () => topbar.classList.toggle("open")),
    "menu",
  ),
);
dismissible(topbar, "open");
stage.append(
  when,
  fps,
  deck,
  marked(
    button("☰", "Show the controls again (H)", () => bare(false)),
    "reveal",
  ),
);

const step = (by: number) => {
  const next = entries[chosen + by];
  if (next !== undefined) {
    attend(next);
  }
};
const outward = () => {
  const folds = [topbar, ...topbar.querySelectorAll(".fold-out")].filter((one) =>
    one.classList.contains("open"),
  );
  if (folds.length > 0) {
    for (const one of folds) {
      one.classList.remove("open");
    }
  } else if (document.body.classList.contains("bare")) {
    bare(false);
  } else {
    const { body, girdles } = entries[chosen];
    space.focus(girdles.length > 0 ? body.id : (body.parent ?? 0));
  }
};
const inward = () => {
  const { body, girdles } = entries[chosen];
  if (girdles.length > 0) {
    space.focus(body.id);
  } else if (heirsOf(system.bodies, body.id) > 0 && !folded.has(body.name)) {
    fold(body, true);
  } else if (body.parent !== null) {
    space.focus(body.parent);
  }
};
const opened = () => {
  const { body, girdles } = entries[chosen];
  if (girdles.length > 0 || heirsOf(system.bodies, body.id) === 0) {
    return;
  }
  if (folded.has(body.name)) {
    fold(body, false);
  } else {
    step(1);
  }
};
const DEEDS: Record<Deed, () => void> = {
  pace: () => run(level, !paused),
  slower: () => run(level - 1, paused),
  faster: () => run(level + 1, paused),
  zero: rewind,
  before: () => step(-1),
  after: () => step(1),
  fold: inward,
  unfold: opened,
  out: outward,
  bare: () => bare(!document.body.classList.contains("bare")),
};
addEventListener("keydown", (event) => {
  const held = document.activeElement;
  const deed = deedOf(
    event,
    held === null ? null : { tag: held.tagName, type: held.getAttribute("type") ?? "" },
  );
  if (deed !== null) {
    event.preventDefault();
    DEEDS[deed]();
  }
});
document.addEventListener("click", (event) => {
  const pressed = event.target instanceof Element ? event.target.closest("button") : null;
  if (event.detail > 0) {
    pressed?.blur();
  }
});

const summary = el("section", {});
const roster = el("table", { class: "bodies" });
let belted = keptOf(BELTS_KEPT) === "on";
const belting = marked(
  button("Belts", "Show the belts and disks among the bodies", () => {
    belted = !belted;
    keep(BELTS_KEPT, belted ? "on" : "off");
    relist();
  }),
  "belting",
);
let entries: Listed[] = [];
let rows: HTMLTableRowElement[] = [];
let chosen = 0;
let faced = "";
const folded = new Set<string>();
const title = el("h3", {}, "");
const heading = el("span", {});
const facts = el("table", { class: "facts" });
const raw = el("pre", { class: "raw" });
const told = (list: Fact[], live: ((now: Moment) => void)[]) => {
  facts.replaceChildren(
    ...list.map((fact) => {
      if (typeof fact === "string") {
        return el("tr", { class: "group" }, el("td", { colspan: "2" }, fact));
      }
      const [name, value] = fact;
      const cell = el("td", {}, typeof value === "string" ? value : "");
      if (typeof value !== "string") {
        live.push((now) => write(cell, value(now)));
      }
      return el("tr", {}, el("td", {}, name), cell);
    }),
  );
};
const light = (place: number) => {
  chosen = place;
  rows.forEach((row, at) => {
    row.classList.toggle("active", at === place);
  });
};
const placeOf = (id: number): number => {
  const place = entries.findIndex(({ body, girdles }) => body.id === id && girdles.length === 0);
  const { parent } = system.bodies[id];
  return place < 0 && parent !== null ? placeOf(parent) : place;
};
const relist = () => {
  const { body, girdles } = entries[chosen];
  enlist();
  if (girdles.length === 0) {
    light(placeOf(space.view().focus));
    return;
  }
  const again = entries.findIndex((entry) => entry.girdles[0] === girdles[0]);
  if (again < 0) {
    show(body.id);
  } else {
    light(again);
  }
};
const fold = (body: Body, shut: boolean) => {
  if (shut) {
    folded.add(body.name);
  } else {
    folded.delete(body.name);
  }
  relist();
};
const reveal = (id: number) => {
  if (entries[placeOf(id)].body.id === id) {
    return;
  }
  let { parent } = system.bodies[id];
  while (parent !== null) {
    folded.delete(system.bodies[parent].name);
    parent = sunny(system.bodies[parent]) ? null : system.bodies[parent].parent;
  }
  enlist();
};
const show = (id: number) => {
  const body = system.bodies[id];
  if (body.name !== faced) {
    reveal(id);
  }
  faced = body.name;
  light(placeOf(id));
  space.outline(id, []);
  write(title, body.name);
  write(heading, `${body.name} · ${classOf(body.physics)}`);
  const live: ((now: Moment) => void)[] = [];
  told(factsOf(body), live);
  refresh = () => {
    const heat = heatAt(system, id, tick);
    const lamps = lampsAt(system, id, tick).slice(0, LAMPS);
    const seen = lamps.map((lamp) => lamp.seen);
    const now = { heat, lamps, shown: shownOf(body.physics, seen, heat) };
    for (const each of live) {
      each(now);
    }
  };
  refresh();
  const hidden =
    choice.run === null
      ? []
      : ["past", ...(HELD_OUT_BODIES.includes(body.name) ? ["lost", "held"] : [])];
  write(
    raw,
    JSON.stringify(body, (key, value) => (hidden.includes(key) ? HELD_OUT : value), 1),
  );
};

const showGirdles = ({ body, girdles }: Listed) => {
  light(entries.findIndex((entry) => entry.girdles === girdles));
  space.outline(
    body.id,
    girdles.map((disk) => body.physics.disks.indexOf(disk)),
  );
  const name = `${girdleName(girdles)} of ${body.name}`;
  write(title, name);
  write(heading, `${name} · ${girdleKind(girdles)}`);
  refresh = () => {};
  told(
    girdles.length === 1
      ? girdleFacts(body, girdles[0])
      : girdles.flatMap((disk) => [farOf(disk), ...girdleFacts(body, disk).slice(1)]),
    [],
  );
  write(raw, JSON.stringify(girdles, null, 1));
};
const attend = ({ body, girdles }: Listed) => {
  if (girdles.length === 0) {
    space.focus(body.id);
    return;
  }
  const outer = Math.max(...girdles.map((disk) => laneOf(body, disk).outer));
  const tall = Math.max(1, stage.clientHeight / Math.max(1, stage.clientWidth));
  space.focus(body.id, GIRDLE_VIEW * tall * outer);
  showGirdles({ body, girdles });
};

const panel = required<HTMLElement>("#panel");
const handle = el("button", { type: "button", class: "handle" }, heading);
handle.addEventListener("click", () => panel.classList.toggle("folded"));
const sheet = el(
  "div",
  { class: "body" },
  summary,
  el("section", {}, el("div", { class: "headed" }, el("h3", {}, "Bodies"), belting), roster),
  el("section", {}, title, facts),
  el("details", {}, el("summary", {}, "Description as stored"), raw),
);
panel.append(handle, sheet);

const depthOf = (body: Body): number =>
  body.parent === null ? 0 : 1 + depthOf(system.bodies[body.parent]);
const sparkOf = (star: Body) =>
  classOf(star.physics) === "black hole"
    ? el("span", { class: "spark hole" })
    : el("span", { class: "spark", style: `color: ${css(flameOf(star).tint)}` });
const foldOf = (body: Body) => {
  const heirs = heirsOf(system.bodies, body.id);
  if (heirs === 0) {
    return null;
  }
  const shut = folded.has(body.name);
  const title = shut
    ? `Unfold the ${heirs} that circle ${body.name} (→)`
    : `Fold what circles ${body.name} (←)`;
  const control = button(shut ? `▸ ${heirs}` : "▾", title, () => fold(body, !shut));
  control.addEventListener("click", (event) => event.stopPropagation());
  control.setAttribute("aria-expanded", String(!shut));
  control.classList.add("tuck");
  control.classList.toggle("shut", shut);
  return control;
};
const enlist = () => {
  const all = rosterOf(system.bodies);
  const strewn = all.some(({ girdles }) => girdles.length > 0);
  belting.hidden = !strewn;
  belting.classList.toggle("active", belted);
  belting.setAttribute("aria-pressed", String(belted));
  entries = openIn(all, system.bodies, folded).filter(
    ({ girdles }) => belted || girdles.length === 0,
  );
  rows = entries.map((entry) => {
    const { body, girdles } = entry;
    const deep = depthOf(body) + (girdles.length === 0 ? 0 : 1);
    const across = {
      inner: girdles[0]?.inner ?? 0,
      outer: Math.max(...girdles.map((disk) => disk.outer)),
    };
    const cells =
      girdles.length === 0
        ? [
            body.name,
            classOf(body.physics),
            massOf(body.physics.mass).split(" · ")[0],
            `${figure(body.physics.heat)} K`,
          ]
        : [
            girdleName(girdles),
            girdleKind(girdles),
            massOf(girdles.reduce((sum, disk) => sum + disk.mass, 0)).split(" · ")[0],
            warmOf(body, across, "–"),
          ];
    const kind = girdles.length > 0 ? "girdle" : sunny(body) ? "sun" : "";
    const row = el(
      "tr",
      { class: kind },
      ...cells.map((text, at) =>
        el(
          "td",
          at === 0 ? { style: `padding-left: ${18 + 12 * deep}px` } : {},
          at === 0 && kind === "sun" ? sparkOf(body) : null,
          text,
          at === 0 && girdles.length === 0 ? foldOf(body) : null,
        ),
      ),
    );
    row.addEventListener("click", () => attend(entry));
    return row;
  });
  roster.replaceChildren(...rows);
};
const settle = (kept: number | null, rescaled = false) => {
  const last = entries[chosen]?.girdles ?? [];
  const star = system.bodies[0];
  dial();
  watch();
  run(level, paused);

  seedField.value = String(seeded.seed);
  starField.value = choice.star === null ? "" : String(choice.star);
  ageField.value =
    choice.run !== null ? String(SOLAR_AGE) : choice.age === null ? "" : String(choice.age);
  if (choice.run === null) {
    layoutField.value = choice.layout;
  }
  ageField.disabled = choice.run !== null;
  ageSlide.disabled = choice.run !== null;
  ageLabel.title = choice.run !== null ? SOLAR_AGE_TITLE : AGE_TITLE;
  clearing.classList.toggle("needed", choice.run === null && choice.age !== null);
  topbar.classList.toggle("sun", choice.run !== null);
  solar.classList.toggle("active", choice.run !== null);
  solar.title =
    choice.run === null
      ? "Show the Solar System as the model makes it"
      : `Go back to the system of seed ${seeded.seed}`;
  options.classList.toggle(
    "set",
    choice.detail > 1 ||
      (choice.run === null &&
        (choice.star !== null || choice.age !== null || choice.layout !== "process")),
  );
  if (choice.run !== null) {
    runField.value = choice.run;
  }
  ageSlide.value = String(Math.log10(star.physics.age / GIGAYEAR));
  write(ageRead, lived(star.physics.age));
  finer.classList.toggle("active", choice.detail > 1);
  gazed();
  fly.href = `flight.html${address({ ...choice, real: false, detail: 1 })}`;

  const suns = system.bodies.filter((body) => sunny(body));
  const planets = system.bodies.filter(
    (body) => !sunny(body) && sunny(system.bodies[body.parent ?? 0]),
  ).length;
  summary.replaceChildren(
    el("h3", {}, "System"),
    el(
      "div",
      {},
      `${suns
        .map(
          (body) =>
            `${body.name}, ${classOf(body.physics)} of ${massOf(body.physics.mass)} and ${figure(body.physics.heat, 4)} K`,
        )
        .join(" with ")}, ${lived(star.physics.age)} old`,
    ),
    choice.run === null
      ? ""
      : el(
          "div",
          { class: "hint" },
          `As the model makes it, run ${choice.run} (${RUN_TOLD[choice.run]}), from ${RUNS[choice.run].bodies.Earth.born} million years`,
        ),
    el(
      "div",
      { class: "hint" },
      `${planets} planets, ${system.bodies.length - suns.length - planets} moons and ${suns.reduce((sum, body) => sum + body.physics.disks.length, 0)} ${
        suns.some((body) => body.physics.disks.some((disk) => disk.gas > 0)) ? "disks" : "belts"
      }`,
    ),
  );
  enlist();
  const same =
    kept === null
      ? undefined
      : entries.find(
          ({ body, girdles }) =>
            body.id === kept &&
            girdles.some((disk) =>
              last.some(({ inner, outer }) => disk.inner < outer && disk.outer > inner),
            ),
        );
  if (same === undefined) {
    show(kept ?? star.id);
  } else if (rescaled) {
    attend(same);
  } else {
    showGirdles(same);
  }
  if (kept === null) {
    sheet.scrollTop = 0;
  }
  document.body.dataset.done = "true";
};
const alike = (next: Choice) =>
  next.run === null
    ? choice.run === null &&
      next.seed === choice.seed &&
      next.star === choice.star &&
      next.layout === choice.layout
    : choice.run !== null;
const survivor = (body: Body, from: Body[]): Body | null =>
  system.bodies.find((other) => other.name === body.name) ??
  (body.parent === null ? null : survivor(from[body.parent], from));
const build = () => {
  if (pending === null) {
    return;
  }
  const next = pending;
  pending = null;
  const rescaled = next.real !== choice.real;
  const held = alike(next) ? space.view() : null;
  if (held === null) {
    folded.clear();
  }
  const before = system.bodies;
  choice = next;
  system = make(next);
  space.dispose();
  space = createSpace(stage, system, next.real, gaze, grader);
  space.cut(cutting);
  working.remove();
  stage.classList.remove("making");
  const kept = held === null ? null : survivor(before[held.focus], before);
  if (held !== null && kept !== null) {
    const left = before[held.focus];
    space.resume({
      focus: kept.id,
      camera: rescaled ? held.camera.multiplyScalar(kept.radius / left.radius) : held.camera,
    });
    if (kept.name !== left.name) {
      space.focus(kept.id);
    }
  }
  if (held === null || kept === null) {
    tick = 0;
    weather = 0;
  }
  settle(kept?.id ?? null, rescaled);
};
const open = (next: Choice) => {
  seeded = next.run === null ? next : seeded;
  seedField.value = String(seeded.seed);
  write(fps, "making…");
  stage.classList.add("making");
  if (noticeOf(next) !== null) {
    stage.append(working);
  } else {
    working.remove();
  }
  delete document.body.dataset.done;
  write(working, noticeOf(next) ?? "");
  if (pending === null) {
    requestAnimationFrame(() => setTimeout(build));
  }
  pending = next;
};
const land = (shot: Shot): number | null => {
  const focus = system.bodies.find((body) => body.name === shot.focus) ?? null;
  tick = shot.tick;
  weather = shot.weather ?? 0;
  if (shot.camera !== null) {
    space.resume({
      focus: focus?.id ?? space.view().focus,
      camera: new Vector3(...shot.camera),
    });
  } else if (focus !== null) {
    space.focus(focus.id);
  }
  return focus?.id ?? null;
};
settle(land(arrival));
