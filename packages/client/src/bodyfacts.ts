import {
  ASTRONOMICAL_UNIT,
  aliveOf,
  type Body,
  balanceHeat,
  CUTS,
  classOf,
  climateSharesOf,
  densityOf,
  EARTH_GRAVITY,
  EARTH_LIGHT,
  EARTH_SEEN,
  type Ending,
  escapeOf,
  FLARE_ENERGIES,
  fallOf,
  floodedOf,
  freezingOf,
  frostOf,
  GASES,
  givingOf,
  glareOf,
  gravityOf,
  interiorOf,
  KOPPEN,
  type Koppen,
  LUMENS,
  lampsOf,
  lightAt,
  type Matter,
  moltenOf,
  type Need,
  type Physics,
  type RunName,
  roughOf,
  type Sketch,
  SUN_GLOW,
  SUN_MASS,
  type Surface,
  seaCover,
  seenGlow,
  shieldOf,
  shutOf,
  starHeat,
  stirringOf,
  swayOf,
  tidedIn,
  type Ultraviolet,
  upperAirOf,
  type Warmth,
  WEIGHTS,
  WIDTHS,
  warmthOf,
  withinOf,
  YEAR,
} from "@barycenter/nature";
import {
  type Dossier,
  evenly,
  type Fact,
  fact,
  lacks,
  live,
  marked,
  type Part,
  type Tile,
  type Topic,
  tile,
  topic,
} from "./facts.ts";
import {
  counted,
  degrees,
  figure,
  lengthOf,
  lived,
  massesOf,
  power,
  share,
  span,
  spannedOf,
  squeeze,
  stretchOf,
  tesla,
} from "./figures.ts";
import {
  cloudsNamed,
  DENSE_STAR,
  familyOf,
  flatnessOf,
  holeOf,
  livelyOf,
  recipeOf,
  SHADOW,
  shiningOf,
} from "./looks.ts";
import { aroundTopic, mateFacts, orbitFacts, spinFacts } from "./orbitfacts.ts";
import { pressureOf } from "./readout.ts";
import { sunny } from "./roster.ts";
import { SUN_WIDTH, seaDepthOf, sentBackOf, spreadOf } from "./skies.ts";
import {
  ago,
  HEAVY,
  HELD_OUT,
  heavy,
  listed,
  radiusOf,
  type Subject,
  sharedBy,
} from "./subject.ts";

export const LAMPS = 2;
const MOONS_TOLD = 4;
const PRESSED = ["II", "III", "V", "VI", "VII", "X"];
export const HELD_OUT_BODIES = ["Venus", "Mars"];
const HELD_OUT_TIDES = ["Titan"];
const PAST_RUNS = 5;
const THIN_SHELL = 1e-3;
const SPENT_LEAST = 0.01;
const PART_LEAST = 1e-6;
const CLIMATE_LEAST = 0.005;
const EARTH_FIELD = 29.8e-6;
const FIELD_SOURCES = {
  core: "the stirring of its iron core",
  metal: "hydrogen pressed into a metal, turning over",
  water: "a shell of water that conducts, turning over",
  shell: "the stirred shell of the star",
  frozen: "a field kept from before, not made anew",
};
const MATTERS: Record<Matter, string> = {
  iron: "iron",
  rock: "rock",
  ice: "ice",
  blend: "mix",
  metal: "metallic hydrogen",
  gas: "hydrogen and helium",
};
export const CLIMATES: Record<Koppen, [name: string, meaning: string]> = {
  A: ["tropical", "its coldest month at 18 °C or more"],
  BWh: ["hot desert", "next to no rain, 18 °C or more over the year"],
  BWk: ["cold desert", "next to no rain, under 18 °C over the year"],
  BSh: ["hot steppe", "little rain, 18 °C or more over the year"],
  BSk: ["cold steppe", "little rain, under 18 °C over the year"],
  C: ["temperate", "its coldest month over 0 °C and under 18 °C"],
  D: ["cold", "its coldest month at 0 °C or less, its warmest at 10 °C or more"],
  ET: ["tundra", "its warmest month over 0 °C and under 10 °C"],
  EF: ["ice cap", "its warmest month at 0 °C or less, or snow all year"],
};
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

const sunOf = (system: Sketch, body: Body): { sun: Body; reach: number } => {
  const above = body.parent === null ? body : system.bodies[body.parent];
  const reach = body.physics.orbit * (1 - body.physics.stretch ** 2) ** 0.25;
  return sunny(above) ? { sun: above, reach } : sunOf(system, above);
};

function ventedTold({ given, rate, degassed, plates }: Warmth, redox: number): string[] {
  const mantle = [
    `${share(degassed)} of the gas its rock holds given off`,
    `a mantle ${figure(Math.abs(redox))} ${redox < 0 ? "below" : "above"} the iron–wüstite buffer`,
  ];
  if (given === null || rate <= 0) {
    return [`none now, no rock melts under its ${plates ? "plates" : "lid"}`, ...mantle];
  }
  return [
    `${figure(given.carbon * YEAR)} kg of carbon dioxide a year`,
    `${figure(given.water * YEAR)} kg of water a year`,
    `${figure(given.reducing * YEAR)} mol of hydrogen and carbon monoxide a year`,
    ...mantle,
  ];
}

function reducingFacts(physics: Physics, warmth: Warmth): Fact[] {
  const given = givingOf(physics, warmth);
  if (given === null || physics.vent === undefined) {
    return [];
  }
  const { volcanic, serpentine, metamorphic, sulfur } = given;
  const total = volcanic + serpentine + metamorphic + sulfur;
  const ferric = `${share(physics.vent.ferric)} of the iron of its crust ferric`;
  return [
    total > 0
      ? fact(
          "Gas that reduces",
          `${figure(total * YEAR)} mol a year as hydrogen`,
          `${share(volcanic / total)} from its melt`,
          `${share(serpentine / total)} from rock its sea turns to serpentine`,
          `${share(metamorphic / total)} from its crust as it is buried and heated`,
          `${share(sulfur / total)} as sulfur`,
          ferric,
        )
      : fact("Gas that reduces", "none now", ferric),
  ];
}

function waterPast(past: Surface[]): string[] {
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
    return [];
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
  return runs.length > PAST_RUNS ? ["…", ...said] : said;
}

function rainFacts({ rain, bands }: Physics): Fact[] {
  if (rain === undefined || bands === undefined) {
    return [];
  }
  const yearly = (values: number[]) =>
    (values.reduce((sum, value, band) => sum + value * WEIGHTS[band], 0) * YEAR) / 1000;
  const fall = yearly(rain.fall);
  if (!(fall > 0)) {
    return [lacks("Rain")];
  }
  const land = 1 - bands.flooded;
  const landed = rain.land.reduce((sum, part, band) => sum + part * WEIGHTS[band], 0);
  const drained =
    landed > 0
      ? (rain.land.reduce((sum, part, band) => sum + part * WEIGHTS[band] * rain.runoff[band], 0) *
          YEAR) /
        1000 /
        landed
      : 0;
  const least = (Math.min(...rain.fall) * YEAR) / 1000;
  const most = (Math.max(...rain.fall) * YEAR) / 1000;
  const shares = climateSharesOf(rain);
  return [
    fact(
      "Rain",
      `${figure(fall)} m a year on average`,
      `${figure(least)} to ${figure(most)} m between its bands`,
      land > 0 && landed > 0 ? `${figure(drained)} m a year runs off its land` : null,
    ),
    ...(land > 0
      ? [
          {
            ...lacks("Climates of its land"),
            parts: KOPPEN.filter((kind) => shares[kind] >= CLIMATE_LEAST).map(
              (kind): Part => ({
                name: CLIMATES[kind][0],
                hint: `${kind}: ${CLIMATES[kind][1]}`,
                share: shares[kind],
                tint: kind,
              }),
            ),
          },
        ]
      : []),
  ];
}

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

function storeFacts(physics: Physics): Fact[] {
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
      return fact(`${named} in clathrate`, "held in the ground", weight);
    }
    const gathered = gatheredOf(store.spans);
    const low = widthOf(gathered) - widthOf(store.spans) > 1e-3 ? ", in its lowest ground" : "";
    const where = spannedOf(gathered, bands.facing);
    return fact(
      store.phase === "liquid" ? `Sea of ${store.gas}` : `${named} ice`,
      `covers ${share(store.cover)}`,
      where === "" ? null : `${where}${under}${low}`,
      weight,
    );
  });
}

function seaFacts(physics: Physics): Fact[] {
  const { bands } = physics;
  if (bands === undefined) {
    const cover = seaCover(physics);
    return [cover > 0 ? fact("Sea", `covers ${share(cover)}`) : lacks("Sea")];
  }
  const flooded = floodedOf(physics);
  const depth = seaDepthOf(physics);
  const pressed = interiorOf(physics)?.strata.some(({ form }) => PRESSED.includes(form));
  const { open, wet, ice, facing } = bands;
  const seaIce = spannedOf(bands.edges, facing);
  const landSnow = spannedOf(bands.snow, facing);
  const under = facing && ice < 0.999 ? " from the point under its star" : "";
  const parted = flooded > 0 && seaIce !== landSnow;
  const stores = storeFacts(physics);
  const sea = stores.length > 0 ? "Sea of water" : "Sea";
  const frost = stores.length > 0 ? "Water ice the year round" : "Ice the year round";
  return [
    flooded === 0
      ? lacks(sea)
      : open > 0
        ? fact(
            sea,
            `covers ${share(flooded)}`,
            `open all year on ${share(open)} of the surface`,
            wet > open ? `open part of the year on ${share(wet - open)} more` : null,
          )
        : fact(
            sea,
            `covers ${share(flooded)}, frozen over`,
            wet > 0 ? `open part of the year on ${share(wet)} of the surface` : null,
          ),
    ...(depth === null
      ? []
      : [
          fact(
            open > 0 ? "Depth of the sea" : "Depth of the frozen sea",
            `${figure(depth / 1000)} km on average`,
            pressed ? "down to its rock, with the ice its weight presses out" : null,
          ),
        ]),
    ice <= 0
      ? lacks(frost)
      : ice >= 0.999
        ? fact(frost, "all of the surface")
        : parted
          ? fact(
              frost,
              `${share(ice)} of the surface`,
              seaIce === "" ? null : `on the sea ${seaIce}${landSnow === "" ? under : ""}`,
              landSnow === "" ? null : `on land ${landSnow}${under}`,
            )
          : fact(frost, `${share(ice)} of the surface`, `${seaIce || landSnow}${under}`),
    ...stores,
    ...(flooded > 0
      ? [
          fact(
            "Salt",
            `${figure(1000 * bands.salt)} g/kg`,
            `freezes at ${figure(freezingOf(bands.salt) - 273.15)} °C`,
          ),
        ]
      : []),
  ];
}

function seaTopic(physics: Physics): Topic[] {
  const flooded = floodedOf(physics);
  const ice = physics.bands?.ice ?? 0;
  const [store] = physics.bands?.stores ?? [];
  const covers = [
    flooded > 0 ? `sea on ${share(flooded)}` : null,
    ice > 0 ? `ice on ${share(ice)}` : null,
  ].filter((told) => told !== null);
  const other = store === undefined ? null : `${store.gas} ${store.phase}`;
  return topic("Sea and ice", seaFacts(physics), covers.length > 0 ? covers.join(", ") : other);
}

function glareFacts(physics: Physics): Fact[] {
  const glare = glareOf(physics, physics.day);
  if (!(glare.xray > 0)) {
    return [lacks("Hard light")];
  }
  const [often, rare] = glare.flares.map((rate) => rate * YEAR);
  return [
    fact(
      "Hard light",
      `${share(glare.hard / physics.glow)} of its light`,
      `${share(glare.xray / physics.glow)} in X-rays`,
      `Rossby number ${figure(glare.rossby)} by its X-rays`,
    ),
    evenly(
      "Ultraviolet",
      `${share(glare.far / physics.glow)} below 200 nm`,
      `${share(glare.c / physics.glow)} at 200–280 nm`,
      `${share(glare.b / physics.glow)} at 280–315 nm`,
      `${share(glare.a / physics.glow)} at 315–400 nm`,
    ),
    evenly(
      "Flares",
      `${figure(often)} a year above 10³² erg`,
      `${figure(rare)} a year above 10³⁴ erg`,
    ),
  ];
}

function ultravioletFacts({ physics, sun, reach }: Subject): Fact[] {
  const kept = physics.vent?.past.at(-1)?.ultraviolet;
  const glare = glareOf(sun.physics, sun.physics.day);
  const lit = sun.physics.glow > 0 ? physics.light / sun.physics.glow : 0;
  const light: Ultraviolet = kept ?? {
    hard: glare.hard * lit,
    far: glare.far * lit,
    c: glare.c * lit,
    b: glare.b * lit,
    a: glare.a * lit,
    flares: glare.flares,
  };
  return [
    evenly(
      "Ultraviolet at the top of its air",
      `${figure(light.c)} W/m² at 200–280 nm`,
      `${figure(light.b)} W/m² at 280–315 nm`,
      `${figure(light.far)} W/m² below 200 nm`,
      `${figure(light.hard)} W/m² of hard light`,
    ),
    fact(
      "Flares reaching it",
      `${figure(light.flares[1] * YEAR)} a year above 10³⁴ erg`,
      `each ${figure(FLARE_ENERGIES[1] / (4 * Math.PI * reach ** 2))} J/m² here`,
    ),
  ];
}

const wideTold = (width: number) =>
  `${degrees(width)} wide, ${figure(width / SUN_WIDTH)} times the Earth's Sun`;

function moonsFacts({ system, body, physics, sun, reach }: Subject): Fact[] {
  const lit = spreadOf(sun.physics.radius, reach);
  const seen = system.bodies
    .filter((moon) => moon.parent === body.id && !sunny(moon))
    .map((moon) => ({
      name: moon.name,
      width: spreadOf(moon.physics.radius, moon.physics.orbit - physics.radius),
    }))
    .sort((left, right) => right.width - left.width);
  const covering = seen.filter(({ width }) => width >= lit).length;
  return seen.length === 0 || sunny(body)
    ? []
    : [
        evenly(
          seen.length > 1 ? "Moons in its sky" : "Moon in its sky",
          ...seen
            .slice(0, MOONS_TOLD)
            .map(
              ({ name, width }) =>
                `${name}, ${degrees(width)} wide${width >= lit ? `, can hide ${sun.name}` : ""}`,
            ),
          seen.length > MOONS_TOLD
            ? `${seen.length - MOONS_TOLD} more, ${covering > MOONS_TOLD ? `${covering} of all can hide ${sun.name}` : "narrower"}`
            : null,
        ),
      ];
}

function hostFacts({ parent, body, physics }: Subject): Fact[] {
  if (parent === null || sunny(parent) || sunny(body)) {
    return [];
  }
  const width = spreadOf(parent.physics.radius, physics.orbit - physics.radius);
  return [fact(`${parent.name} in its sky`, `${degrees(width)} wide`)];
}

function lampFacts({ system, body }: Subject): Fact[] {
  const lamps = lampsOf(system, body.id).slice(0, LAMPS);
  return lamps.length === 0
    ? [fact("Lit by", "the stars of the sky alone")]
    : lamps.map(({ source }, at) =>
        live(at === 0 ? "Lit by" : "And by", ({ lamps: lit }) => [
          `${system.bodies[source].name}, ${lengthOf(lit[at].reach)} away`,
          wideTold(spreadOf(system.bodies[source].physics.radius, lit[at].reach)),
          `${figure(LUMENS * lit[at].seen)} lux`,
          `${figure(lit[at].seen / EARTH_SEEN)} of daylight on the Earth`,
        ]),
      );
}

function impactFacts(physics: Physics): Fact[] {
  const struck = physics.impacts;
  if (struck === undefined) {
    return [];
  }
  if (!(physics.age > struck.since)) {
    return [fact("Impacts", "none yet, it is still growing or molten")];
  }
  return [
    fact(
      "Impacts",
      `${figure(struck.craters)} craters of 1 km or wider on a km²`,
      `struck at ${figure(struck.speed / 1000)} km/s`,
      `${figure(struck.thrown)} kg thrown off faster than its escape in ${lived(physics.age - struck.since)}`,
    ),
    evenly(
      "Sterilising impacts",
      struck.boiled === null
        ? "never boiled off its water"
        : `boiled off its water last ${ago(physics, struck.boiled)}`,
      struck.scorched === null
        ? "never sterilised its surface"
        : `sterilised its surface last ${ago(physics, struck.scorched)}`,
      struck.sterile === null
        ? "never melted its crust through"
        : `melted its crust through last ${ago(physics, struck.sterile)}`,
    ),
  ];
}

function lifeFacts({ physics, given }: Subject): Fact[] {
  const record = physics.biota;
  if (record === undefined || record.origins === 0) {
    const open = record?.window ?? 0;
    if (aliveOf(physics)) {
      return [fact("Life", "yes")];
    }
    if (open > 0) {
      return [fact("Life", "no", `it never began in ${lived(open)} open to it`)];
    }
    const shut = shutOf(physics.vent?.past ?? [], physics.impacts ?? null);
    return [
      shut === null
        ? lacks("Life")
        : fact(
            "Life",
            "no",
            `shut on the surface by ${NEEDS[shut.surface]}`,
            `shut at vents by ${NEEDS[shut.vents]}`,
          ),
    ];
  }
  const { since, ended, cause, origins, oxygenic } = record;
  return [
    since === null
      ? fact("Alive now", "no")
      : marked(fact("Alive now", `yes, since ${ago(physics, since)}`), given),
    fact("Began", BEGINNINGS[origins] ?? `${origins} times`),
    ...(since === null
      ? []
      : [
          oxygenic === null
            ? fact("Lives by", "making methane of the gas that reduces")
            : marked(
                fact(
                  "Lives by",
                  `splitting water by light for oxygen since ${ago(physics, oxygenic)}`,
                  "making methane where oxygen is scarce",
                ),
                given,
              ),
        ]),
    ...(ended === null ? [] : [fact("Last ended", ago(physics, ended), ENDINGS[cause ?? "dry"])]),
  ];
}

function buildFacts(subject: Subject): Fact[] {
  const { system, body, physics, family, density } = subject;
  const { limb } = physics;
  const sway = swayOf(system, body.id);
  const swaying = heavy(system, body);
  const rough = roughOf(physics);
  const turning =
    family === "star" ? withinOf(physics)?.turning : (interiorOf(physics)?.turning ?? undefined);
  return [
    ...(sway < HEAVY
      ? []
      : [
          fact(
            "Shares a centre with",
            listed(sharedBy(subject)),
            `has ${share(sway)} of the mass of them all`,
          ),
        ]),
    ...(swaying.length === 0
      ? []
      : [
          evenly(
            "Swayed by",
            ...swaying.map((other) => `${other.name}, ${share(swayOf(system, other.id))}`),
          ),
        ]),
    fact("Mass", ...massesOf(physics.mass), `${figure(physics.mass)} kg`),
    fact(
      "Radius",
      radiusOf(subject),
      `${figure(physics.radius / 1000)} km${limb === undefined || family === "star" ? "" : " to its ground"}`,
      limb === undefined || family === "star"
        ? null
        : `${figure((limb.radius - physics.radius) / 1000)} km of air over it, up to 0.1 bar`,
    ),
    fact("Density", `${figure(density)} kg/m³`),
    fact("Gravity", `${figure(gravityOf(physics.mass, physics.radius) / EARTH_GRAVITY)} g`),
    fact("Escape speed", `${figure(escapeOf(physics.mass, physics.radius) / 1000)} km/s`),
    fact("Flattening", figure(flatnessOf(physics))),
    rough === 0
      ? fact("Shape", "round")
      : fact(
          "Shape",
          `${share(rough)} of the way from round to a lump`,
          "too small to pull itself round",
        ),
    family !== "star"
      ? fact("Activity", figure(physics.vigor))
      : density > DENSE_STAR
        ? lacks("Activity")
        : fact(
            "Activity",
            figure(livelyOf(physics)),
            `Rossby number ${figure(physics.day / stirringOf(physics))}`,
          ),
    ...(holeOf(physics)
      ? [
          fact(
            "Shadow",
            `${figure((2 * SHADOW * physics.radius) / 1000)} km across`,
            `${SHADOW} times as wide as the horizon`,
          ),
        ]
      : []),
    ...(family !== "star" || holeOf(physics) || physics.metals === undefined
      ? []
      : [
          fact(
            "Metals",
            `${physics.metals < 0 ? "−" : "+"}${figure(Math.abs(physics.metals))} dex against the Sun`,
            `${figure(10 ** physics.metals)} times its share`,
          ),
        ]),
    ...(turning === undefined || holeOf(physics)
      ? []
      : [fact("Moment of inertia", figure(turning), "of its mass times its radius squared")]),
  ];
}

function shiningFacts(subject: Subject): Fact[] {
  const { physics } = subject;
  if (holeOf(physics)) {
    return [
      fact("Temperature", `${figure(physics.heat, 4)} K`, "next to nothing"),
      fact("Light", "none", "it is seen by the sky it bends and hides"),
      ...lampFacts(subject),
    ];
  }
  return [
    fact("Temperature", `${figure(physics.heat, 4)} K`),
    fact("Light", counted(physics.glow / SUN_GLOW, "sun")),
    fact("Frost line", lengthOf(frostOf(physics.glow))),
    fact("Light of the Earth at", lengthOf(ASTRONOMICAL_UNIT * Math.sqrt(physics.glow / SUN_GLOW))),
    ...glareFacts(physics),
    ...lampFacts(subject),
  ];
}

function bandFacts({ bands }: Physics): Fact[] {
  if (bands === undefined) {
    return [];
  }
  const { open, ice, facing } = bands;
  const steady = Math.abs(bands.low - bands.cold) < 0.5 && Math.abs(bands.high - bands.warm) < 0.5;
  return [
    fact(
      facing ? "From under its star" : "From pole to pole",
      `${figure(bands.cold)} to ${figure(bands.warm)} K a year`,
      steady ? null : `${figure(bands.low)} to ${figure(bands.high)} K over the seasons`,
    ),
    ...(facing
      ? [
          fact(
            "Faces its star",
            "always the same side",
            open > 0 && ice > 0 ? "open sea under the star, ice around it" : null,
          ),
        ]
      : []),
  ];
}

function climateTopic({ physics, parent }: Subject): Topic[] {
  const { bands } = physics;
  const steady = physics.hottest - physics.coldest < 1;
  const facts = [
    fact("Temperature", `${figure(physics.heat)} K`, `${figure(physics.heat - 273.15)} °C`),
    ...(steady
      ? []
      : [live("Now", ({ heat }) => [`${figure(heat)} K`, `${figure(heat - 273.15)} °C`])]),
    steady
      ? fact("Over its year", "the same")
      : evenly(
          "Over its year",
          `${figure(physics.coldest)} K at its farthest`,
          `${figure(physics.hottest)} K at its nearest`,
        ),
    ...bandFacts(physics),
    fact(
      "As a black body",
      parent === null
        ? "none, nothing lights it"
        : `${figure(balanceHeat(4 * Math.PI * physics.light, 1, 0))} K`,
    ),
    ...(physics.radiant === undefined
      ? []
      : [
          fact(
            physics.radiant - physics.heat < 1 ? "Warmed by its air" : "Cooled by its air",
            Math.abs(physics.heat - physics.radiant) < 1
              ? "by less than 1 K"
              : `by ${figure(Math.abs(physics.heat - physics.radiant))} K`,
            `it sends its heat out at ${figure(physics.radiant)} K`,
          ),
        ]),
    ...rainFacts(physics),
  ];
  return topic(
    "Climate",
    facts,
    bands === undefined ? null : `${figure(bands.cold)} to ${figure(bands.warm)} K`,
  );
}

function lightFacts(subject: Subject): Fact[] {
  const { physics, parent, sun, reach, family, warmth } = subject;
  const glow = (LUMENS * seenGlow(shiningOf(physics))) / Math.PI;
  const back = sentBackOf(physics, warmth?.flow ?? 0, family === "fluid");
  const warmer = physics.light > 0 ? 1 - lightAt(sun.physics.glow, reach) / physics.light : 0;
  return [
    ...lampFacts(subject),
    ...hostFacts(subject),
    ...moonsFacts(subject),
    parent === null
      ? lacks("Light and heat reaching it")
      : fact(
          "Light and heat reaching it",
          `${figure(physics.light)} W/m²`,
          `${figure(physics.light / EARTH_LIGHT)} of the Earth's`,
          warmer > 0.01 ? `${share(warmer)} of it not from ${sun.name}` : null,
        ),
    ...(back === null ? [] : [fact("Light sent back", share(back))]),
    ...(parent === null ? [] : ultravioletFacts(subject)),
    glow >= 1e-6
      ? fact("Glow an eye sees", `${figure(glow)} candela on a square meter`)
      : lacks("Glow an eye sees"),
  ];
}

function airFacts({ body, physics, family }: Subject): Fact[] {
  const clouds = cloudsNamed(body);
  const skin = interiorOf(physics)?.skin ?? 0;
  const { scale } = upperAirOf(physics);
  return [
    family === "fluid"
      ? fact("Air", "all the way down")
      : physics.air > 0
        ? fact("Air", pressureOf(physics.air, figure))
        : lacks("Air"),
    {
      ...lacks("Air made of"),
      parts: GASES.map((gas, at): Part => ({ name: gas, share: physics.gases[at] ?? 0, tint: gas }))
        .filter((part) => part.share >= PART_LEAST)
        .sort((left, right) => right.share - left.share),
    },
    clouds === "none" ? lacks("Clouds of") : fact("Clouds of", clouds.split(" · ").join(", ")),
    ...(family === "fluid"
      ? [
          fact(
            "Scale height",
            `${figure(scale / 1000)} km`,
            `${share(scale / physics.radius)} of the radius`,
          ),
        ]
      : []),
    ...(skin > 0 ? [fact("Temperature at one bar", `${figure(skin)} K`)] : []),
  ];
}

function depthFacts({ physics }: Subject): Fact[] {
  const depths = holeOf(physics) ? null : withinOf(physics);
  if (depths === null) {
    return [];
  }
  const zones =
    depths.spent >= 1
      ? ["spent matter that its own weight packs"]
      : depths.floor < THIN_SHELL
        ? ["stirred all the way down"]
        : [
            depths.core >= THIN_SHELL
              ? `stirred at its centre, ${share(depths.core)} of its mass`
              : null,
            depths.spent >= SPENT_LEAST ? `spent to ${share(depths.spent)} of its mass` : null,
            ...(1 - depths.floor >= THIN_SHELL
              ? [
                  `still to ${share(depths.floor)} of its radius`,
                  `stirred above, ${share(depths.wrap)} of its mass`,
                ]
              : ["still up to its surface"]),
          ];
  return [
    evenly("Inside", ...zones),
    ...(depths.dense > 0
      ? [
          evenly(
            "At its centre",
            depths.heat > 0 ? `${figure(depths.heat / 1e6)} million K` : null,
            `${figure(depths.dense)} kg/m³`,
          ),
        ]
      : []),
  ];
}

function mantleFacts(physics: Physics, warmth: Warmth): Fact[] {
  if (warmth.mantle === null) {
    return [];
  }
  const { plates, turned } = warmth;
  return [
    fact(
      "Rock within",
      `${figure(warmth.mantle)} K where it turns over`,
      plates
        ? `under plates that move${turned === null ? "" : `, for the last ${lived(physics.age - turned)}`}`
        : `under one still lid${turned === null ? "" : `, since its plates stopped ${ago(physics, turned)}`}`,
      warmth.crust >= 1
        ? `a crust of ${figure(warmth.crust / 1000)} km that holds ${share(warmth.enriched)} of its heat sources`
        : null,
      warmth.magma > 0 ? `${figure(warmth.magma * YEAR)} kg of it melts a year` : null,
      warmth.melt > 0 ? `${power(warmth.melt)} comes up as molten rock` : null,
    ),
    ...(warmth.given === null || physics.vent === undefined
      ? []
      : [fact("Gas given off", ...ventedTold(warmth, physics.vent.redoxNow))]),
    ...reducingFacts(physics, warmth),
  ];
}

function coreFacts({ core }: Warmth): Fact[] {
  if (core === null) {
    return [];
  }
  const flux = `giving off ${figure(1000 * core.flux)} mW/m²`;
  return [
    fact(
      "Iron core",
      `${figure(core.heat)} K at its top`,
      `${share(core.sulfur)} sulfur`,
      core.frozen >= 1
        ? "frozen through"
        : core.frozen <= 0
          ? "all molten"
          : `solid to ${share(core.frozen)} of its radius`,
      core.frozen >= 1
        ? flux
        : `${core.stirring > 0 ? "stirred" : "still"}, ${flux} where ${figure(1000 * core.steep)} would pass without stirring`,
    ),
  ];
}

function buriedFacts({ sea }: Warmth): Fact[] {
  return sea === null
    ? []
    : [
        fact(
          "Sea under ice",
          `${figure(sea.depth / 1000)} km deep`,
          `under ${figure(sea.roof / 1000)} km of ice`,
          `${figure(sea.heat)} K`,
          sea.hydrogen > 0
            ? `on rock that gives it ${figure(sea.hydrogen * YEAR)} mol of hydrogen a year`
            : null,
        ),
      ];
}

const madeOf = ({ iron, rock, ice, gas }: Physics): Part[] =>
  [
    { name: "iron", share: iron, tint: "iron" } as const,
    { name: "rock", share: rock, tint: "rock" } as const,
    { name: "water", share: ice, tint: "water" } as const,
    { name: "gas", share: gas, tint: "gas" } as const,
  ].filter((part) => part.share > 0);

const ownFact = (physics: Physics): Fact =>
  fact(
    "Heat of its own",
    `${figure(starHeat(physics.glow, physics.radius))} K`,
    `${figure(physics.glow)} W`,
    counted(physics.glow / SUN_GLOW, "sun"),
  );

function insideFacts({ body, physics, warmth, family, solar, sealed }: Subject): Fact[] {
  const inside = interiorOf(physics);
  const molten = moltenOf(physics);
  const held = physics.vent?.held ?? 0;
  const stuff = (matter: Matter) =>
    matter === "ice" && family === "fluid" ? "water" : MATTERS[matter];
  const shells = (inside?.layers ?? []).filter(
    ({ radius }, index, layers) =>
      radius - (layers[index - 1]?.radius ?? 0) >= THIN_SHELL * physics.radius,
  );
  return [
    { ...lacks("Made of"), parts: madeOf(physics) },
    physics.glow > 0 ? ownFact(physics) : lacks("Heat of its own"),
    ...(inside === null
      ? []
      : [
          shells.length === 1 && shells[0].matter === "blend"
            ? fact("Inside", "one mix all the way down", "too small to have parted into layers")
            : evenly(
                "Inside",
                ...shells.map(
                  ({ matter, radius }) => `${stuff(matter)} to ${figure(radius / 1000)} km`,
                ),
              ),
          evenly(
            "Pressure inside",
            `${squeeze(inside.centre)} at the centre`,
            ...shells
              .slice(1)
              .map(({ matter, pressure }) => `${squeeze(pressure)} under the ${stuff(matter)}`),
          ),
        ]),
    ...(warmth === null
      ? []
      : [
          solar && HELD_OUT_TIDES.includes(body.name)
            ? fact("Heat from within", HELD_OUT)
            : fact(
                "Heat from within",
                `${figure(1000 * warmth.flow)} mW/m²`,
                `${power(warmth.decay)} by decay`,
                warmth.tide > 0.01 * warmth.decay ? `${power(warmth.tide)} by its tide` : null,
              ),
          ...coreFacts(warmth),
          ...buriedFacts(warmth),
          ...mantleFacts(physics, warmth),
        ]),
    molten > 0 ? fact("Molten rock", `${share(molten)} of the surface`) : lacks("Molten rock"),
    ...(held > 0
      ? [
          sealed
            ? fact("Water in its rock", HELD_OUT)
            : fact(
                "Water in its rock",
                `${figure(held)} kg`,
                `${share(held / (physics.ice * physics.mass))} of its water`,
              ),
        ]
      : []),
  ];
}

function pastFacts({ physics, solar, sealed }: Subject): Fact[] {
  const past = physics.bands === undefined ? [] : waterPast(physics.vent?.past ?? []);
  return [
    ...(past.length === 0
      ? []
      : [solar ? fact("Water in its past", HELD_OUT) : evenly("Water in its past", ...past)]),
    ...(physics.lost > 0
      ? [
          sealed
            ? fact("Water lost", HELD_OUT)
            : fact(
                "Water lost",
                `${figure(physics.lost)} kg`,
                `${share(physics.lost / (physics.mass + physics.lost))} of the mass it was laid with`,
              ),
        ]
      : []),
    ...impactFacts(physics),
  ];
}

function fieldFacts({ system, body, physics, sun, family }: Subject): Fact[] {
  const { field, press, reach, inside } = shieldOf(system, body.id);
  const wide = reach / physics.radius;
  const fall = family === "star" ? fallOf(body, system.bodies) : null;
  return [
    ...(field === null
      ? [lacks("Field of its own")]
      : [
          fact(
            "Field of its own",
            `${tesla(field.surface)} at its equator`,
            `${figure(field.surface / EARTH_FIELD)} of the Earth's`,
          ),
          fact("Made by", FIELD_SOURCES[field.source]),
          fact(
            "Poles",
            `${field.split ? "many, with a dipole" : "two, a dipole"} tilted ${degrees(field.tilt)} to its axis`,
            `${figure(field.moment)} A·m²`,
          ),
          ...(field.source === "shell" ? [fact("Mean over its surface", tesla(field.mean))] : []),
        ]),
    ...(inside !== null
      ? [
          fact(
            "Shelter",
            `inside the field of ${system.bodies[inside].name}`,
            field === null ? null : `its own holds out to ${figure(wide)} of its radii`,
          ),
        ]
      : press <= 0 || family === "star"
        ? []
        : [
            field === null || wide <= 1
              ? fact("Shelter", "none", `the wind of ${sun.name} reaches it`)
              : fact(
                  "Shelter",
                  `holds off the wind of ${sun.name}`,
                  `out to ${figure(wide)} of its radii`,
                ),
          ]),
    ...(fall === null
      ? []
      : [
          fact(
            "Gas falling in",
            `${counted((fall.rate * YEAR) / SUN_MASS, "sun")} a year`,
            fall.edge > physics.radius
              ? `stopped by the field at ${figure(fall.edge / physics.radius)} radii, it falls at ${figure(
                  fall.speed / 1000,
                )} km/s onto ${share(fall.spots)} of the surface, lit to ${figure(fall.heat)} K`
              : "straight from the disk onto the equator",
            `${counted(fall.light / SUN_GLOW, "sun")} of light`,
          ),
        ]),
  ];
}

function screenFacts({ system, body, parent, family }: Subject): Fact[] {
  const lamps = lampsOf(system, body.id).slice(0, LAMPS);
  return [
    fact(
      "Drawn as",
      family === "star" ? "a star" : family === "fluid" ? "a body in gas" : "a solid body",
      ...recipeOf(body)
        .filter(([, part]) => part >= 0.005)
        .sort((left, right) => right[1] - left[1])
        .map(([name, part]) => `${name} ${Math.round(100 * part)}%`),
    ),
    ...lamps.map(({ source }, at) =>
      live(`Light of ${system.bodies[source].name} drawn at`, ({ shown }) => [
        share(shown.lamps[at]),
      ]),
    ),
    live("Sky drawn at", ({ shown }) => [share(shown.sky)]),
    live("Glow drawn at", ({ shown }) => [shown.glow > 0 ? share(shown.glow) : "none"]),
    fact("Radius", figure(body.radius, 4)),
    ...(parent === null
      ? [lacks("Orbit"), lacks("Year")]
      : [fact("Orbit", figure(body.orbit, 4)), fact("Year", `${figure(body.year, 5)} seconds`)]),
    fact("Day", `${figure(body.day, 5)} seconds`),
    fact("Seed", String(body.seed)),
  ];
}

function tilesOf(subject: Subject): Tile[] {
  const { physics, family, parent } = subject;
  const [mass, more] = massesOf(physics.mass);
  const heat = figure(physics.heat, family === "star" ? 4 : 3);
  const locked = parent !== null && physics.lock === 1;
  return [
    tile("Mass", mass, more ?? `${figure(physics.mass)} kg`),
    tile("Radius", radiusOf(subject), `${figure(physics.radius / 1000)} km`),
    tile("Gravity", `${figure(gravityOf(physics.mass, physics.radius) / EARTH_GRAVITY)} g`),
    tile(
      "Temperature",
      `${heat} K`,
      family === "star" ? "" : `${figure(physics.heat - 273.15)} °C`,
    ),
    tile("Day", span(physics.day), locked ? "one face inward" : ""),
    ...(family !== "star"
      ? parent === null
        ? []
        : [tile("Year", span(physics.year))]
      : holeOf(physics)
        ? []
        : [tile("Light", counted(physics.glow / SUN_GLOW, "sun"))]),
  ];
}

function groundTopics(subject: Subject): Topic[] {
  const { physics } = subject;
  const made = madeOf(physics)
    .sort((left, right) => right.share - left.share)
    .slice(0, 2)
    .map(({ name, share: part }) => `${name} ${share(part)}`);
  return [
    ...climateTopic(subject),
    ...topic("Air", airFacts(subject)),
    ...seaTopic(physics),
    ...topic(
      "Light",
      lightFacts(subject),
      subject.parent === null ? null : `${figure(physics.light / EARTH_LIGHT)} of the Earth's`,
    ),
    ...topic("Inside", insideFacts(subject), made.join(", ")),
    ...topic("Life", lifeFacts(subject)),
    ...topic("Past", pastFacts(subject), lived(physics.age)),
  ];
}

export function dossierOf(system: Sketch, body: Body, run: RunName | null): Dossier {
  const { physics } = body;
  const family = familyOf(physics);
  const solar = run !== null;
  const tided = run !== null && (tidedIn(run) as string[]).includes(body.name);
  const given = solar ? "given" : null;
  const parent = body.parent === null ? null : system.bodies[body.parent];
  const subject: Subject = {
    system,
    body,
    physics,
    parent,
    ...sunOf(system, body),
    family,
    warmth: family === "star" ? null : warmthOf(physics, parent?.physics ?? null),
    density: densityOf(physics.mass, physics.radius),
    solar,
    tided,
    sealed: solar && HELD_OUT_BODIES.includes(body.name),
    given,
    made: tided ? "made by tides" : given,
  };
  return {
    name: body.name,
    kind: classOf(physics),
    tiles: tilesOf(subject),
    topics: [
      ...topic("Body", buildFacts(subject), `${figure(subject.density)} kg/m³`),
      ...(subject.family === "star"
        ? [
            ...topic(
              "Light",
              shiningFacts(subject),
              holeOf(physics) ? "none" : counted(physics.glow / SUN_GLOW, "sun"),
            ),
            ...topic("Inside", depthFacts(subject)),
          ]
        : groundTopics(subject)),
      ...(parent === null
        ? topic("Spin", spinFacts(subject))
        : topic(
            "Orbit",
            orbitFacts(subject, parent),
            `${lengthOf(physics.orbit)} from ${parent.name}`,
          )),
      ...topic("Beside a star", mateFacts(subject)),
      ...topic("Field", fieldFacts(subject)),
      ...aroundTopic(subject),
      ...topic("On the screen", screenFacts(subject)),
    ],
    foldable: true,
  };
}
