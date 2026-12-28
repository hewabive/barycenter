import {
  balanceHeat,
  CUTS,
  climateSharesOf,
  floodedOf,
  freezingOf,
  GASES,
  gravityOf,
  interiorOf,
  KOPPEN,
  type Koppen,
  type Physics,
  type Surface,
  seaCover,
  upperAirOf,
  WEIGHTS,
  WIDTHS,
  YEAR,
} from "@barycenter/nature";
import { evenly, type Fact, fact, lacks, live, type Part, type Topic, topic } from "./facts.ts";
import { figure, lived, share, spannedOf, stretchOf } from "./figures.ts";
import { cloudsNamed } from "./looks.ts";
import { pressureOf } from "./readout.ts";
import { seaDepthOf } from "./skies.ts";
import type { Subject } from "./subject.ts";

const PRESSED = ["II", "III", "V", "VI", "VII", "X"];
const PAST_RUNS = 5;
const PART_LEAST = 1e-6;
const CLIMATE_LEAST = 0.005;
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

export const turnTold = ({ period, warm }: NonNullable<Surface["turns"]>): string => {
  const [open, whole] = [lived(warm * period), lived(period)];
  const [, ...unit] = whole.split(" ");
  return `open ${open.replace(` ${unit.join(" ")}`, "")} of every ${whole}`;
};

export function waterPast(past: Surface[]): string[] {
  const kindOf = ({ turns, open, flooded, ice }: Surface) =>
    turns !== undefined
      ? "turning"
      : open > 0
        ? "open"
        : flooded > 0
          ? "frozen"
          : ice > 0
            ? "ice"
            : "dry";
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
        : kind === "turning"
          ? "sea freezing over and thawing in turns"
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
  const turns = physics.vent?.past.at(-1)?.turns;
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
    ...(turns === undefined
      ? []
      : [
          fact(
            "Freezes over and thaws in turns",
            turnTold(turns),
            `now ${open > 0 ? "open" : "frozen"}`,
            `freezes at ${pressureOf(turns.dioxide.froze, figure)} of carbon dioxide, thaws at ${pressureOf(turns.dioxide.thawed, figure)}`,
          ),
        ]),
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

export function seaTopic(physics: Physics): Topic[] {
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

export function climateTopic({ physics, parent }: Subject): Topic[] {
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

export function airFacts({ body, physics, family }: Subject): Fact[] {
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
