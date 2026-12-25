import {
  ASTRONOMICAL_UNIT,
  aliveOf,
  type Body,
  classOf,
  densityOf,
  EARTH_GRAVITY,
  EARTH_LIGHT,
  EARTH_SEEN,
  type Ending,
  escapeOf,
  FLARE_ENERGIES,
  frostOf,
  glareOf,
  gravityOf,
  interiorOf,
  LUMENS,
  lampsOf,
  lightAt,
  type Need,
  type Physics,
  type RunName,
  roughOf,
  type Sketch,
  SUN_GLOW,
  seenGlow,
  shutOf,
  stirringOf,
  swayOf,
  tidedIn,
  type Ultraviolet,
  warmthOf,
  withinOf,
  YEAR,
} from "@barycenter/nature";
import { airFacts, climateTopic, seaTopic, waterPast } from "./climatefacts.ts";
import {
  type Dossier,
  evenly,
  type Fact,
  fact,
  lacks,
  live,
  marked,
  type Tile,
  type Topic,
  tile,
  topic,
} from "./facts.ts";
import { counted, degrees, figure, lengthOf, lived, massesOf, share, span } from "./figures.ts";
import { depthFacts, fieldFacts, insideFacts, madeOf } from "./insidefacts.ts";
import {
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
import { sunny } from "./roster.ts";
import { SUN_WIDTH, sentBackOf, spreadOf } from "./skies.ts";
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
export const HELD_OUT_BODIES = ["Venus", "Mars"];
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
