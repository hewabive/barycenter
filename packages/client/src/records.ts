import {
  CUTS,
  climateSharesOf,
  EARTH_LIGHT,
  GASES,
  KOPPEN,
  type Koppen,
  MIDDLES,
  type Physics,
  type RunName,
  type Surface,
  warmthOf,
  YEAR,
} from "@barycenter/nature";
import { CLIMATES } from "./bodyfacts.ts";
import { figure, lived, share } from "./figures.ts";
import type { Tinted } from "./palette.ts";
import { pressureOf } from "./readout.ts";

export interface Run {
  name: string;
  tint: Tinted;
  values: number[];
}

export type Drawn =
  | { kind: "line"; runs: Run[]; low?: number[]; high?: number[]; scale: "even" | "tenfold" }
  | { kind: "stack"; runs: Run[] }
  | { kind: "blocks"; tints: (Tinted | null)[]; names: [string, Tinted][] };

export interface Plot {
  name: string;
  drawn: Drawn;
  told: string[];
  unit: (value: number) => string;
}

export interface Mark {
  at: number;
  name: string;
  brief?: string;
}

export interface Chronicle {
  name: string;
  caption: string;
  places: number[];
  edges: number[];
  held: boolean;
  told: string[];
  ticks: Mark[];
  events: Mark[];
  plots: Plot[];
  rest: number;
  note?: string;
}

export interface Unkept {
  name: string;
  why: string;
}

const HISTORY = "Through time";
const LATITUDES = "By latitude";
const STEPS_LEAST = 4;
const AIR_LEAST = 1;
const PART_LEAST = 0.005;
const CLIMATE_TINTS = Object.fromEntries(KOPPEN.map((kind) => [kind, kind])) as Record<
  (typeof KOPPEN)[number],
  Tinted
>;

const PEAKED = 6;

const widelyOf = (values: number[]): "even" | "tenfold" => {
  const sorted = values.filter((value) => value > 0).sort((left, right) => left - right);
  const middle = sorted[Math.floor(sorted.length / 2)];
  return sorted[sorted.length - 1] > PEAKED * middle ? "tenfold" : "even";
};
const kelvins = (value: number) => `${figure(value)} K`;

function gasRuns(past: Surface[]): Run[] {
  return GASES.map(
    (gas, at): Run => ({
      name: gas,
      tint: gas,
      values: past.map(({ gases, air }) => (air >= AIR_LEAST ? (gases?.[at] ?? 0) : 0)),
    }),
  ).filter(({ values }) => Math.max(...values) >= PART_LEAST);
}

const toldParts = (runs: Run[], at: number): string =>
  runs
    .map(({ name, values }) => ({ name, value: values[at] }))
    .filter(({ value }) => value >= PART_LEAST)
    .sort((left, right) => right.value - left.value)
    .slice(0, 3)
    .map(({ name, value }) => `${name} ${share(value)}`)
    .join(", ") || "none";

const briefly = (time: number) => {
  const years = Math.round(time / YEAR);
  const [size, letter] = [
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "k"],
    [1, ""],
  ].find(([size]) => years >= Number(size)) ?? [1, ""];
  return `${years / Number(size)}${letter}`;
};

function turningsOf(physics: Physics, host: Physics | null): Mark[] {
  const { impacts, biota } = physics;
  const warmth = warmthOf(physics, host);
  const given: [number | null | undefined, string][] = [
    [impacts?.sterile, "last impact to melt its crust"],
    [impacts?.boiled, "last impact to boil off its sea"],
    [warmth?.turned, warmth?.plates ? "its plates began to move" : "its plates stopped"],
    [biota?.since, (biota?.origins ?? 0) > 1 ? "life began again" : "life began"],
    [biota?.oxygenic, "life made oxygen"],
    [biota?.ended, "life ended"],
  ];
  return given
    .flatMap(([at, name]) => (at === null || at === undefined || at <= 0 ? [] : [{ at, name }]))
    .sort((left, right) => left.at - right.at);
}

const decadesOf = (first: number, last: number): number[] => {
  const decades: number[] = [];
  for (let years = 10 ** Math.ceil(Math.log10(first / YEAR)); years * YEAR <= last; years *= 10) {
    decades.push(years * YEAR);
  }
  return decades;
};

const timedOf = (first: number, last: number, events: Mark[]) => {
  const placed = (time: number) => Math.log(time / first) / Math.log(last / first);
  return {
    placed,
    name: HISTORY,
    caption: "years since its star was born, each step ten times longer",
    ticks: decadesOf(first, last).map((time) => ({
      at: placed(time),
      name: lived(time),
      brief: briefly(time),
    })),
    events: events
      .filter(({ at }) => at >= first && at <= last)
      .map(({ at, name }) => ({ at: placed(at), name })),
  };
};

const milliwatts = (value: number) => `${figure(value)} mW/m²`;

function heatHistoryOf(physics: Physics, host: Physics | null): Chronicle | null {
  const past = (warmthOf(physics, host)?.past ?? []).filter(({ time }) => time > 0);
  if (past.length < STEPS_LEAST) {
    return null;
  }
  const { pulls = [], vent, radius } = physics;
  const face = 4 * Math.PI * radius ** 2;
  const flow = past.map((era) => 1000 * era.flow);
  const tide = past.map((era) => (1000 * era.tide) / face);
  const steam = past.map(({ time, air }) =>
    (pulls.findLast(({ since }) => since <= time) ?? pulls[0])?.steamed !== undefined &&
    air >= AIR_LEAST
      ? air
      : Number.NaN,
  );
  const cleared = pulls.findIndex(
    ({ steamed }, at) => steamed === undefined && pulls[at - 1]?.steamed !== undefined,
  );
  const { placed, ...timed } = timedOf(
    past[0].time,
    past[past.length - 1].time,
    [
      ...turningsOf(physics, host),
      ...(cleared < 0 ? [] : [{ at: pulls[cleared].since, name: "the steam over it cleared" }]),
    ].sort((left, right) => left.at - right.at),
  );
  const places = past.map(({ time }) => placed(time));
  const kneaded = tide.some((part, at) => part >= PART_LEAST * flow[at]);
  const plots: (Plot | null)[] = [
    {
      name: "Heat from within",
      drawn: {
        kind: "line",
        scale: widelyOf(flow),
        runs: [
          { name: "all of it", tint: "iron", values: flow },
          ...(kneaded
            ? [
                {
                  name: "of tides",
                  tint: "methane" as const,
                  values: tide.map((part) => (part > 0 ? part : Number.NaN)),
                },
              ]
            : []),
        ],
      },
      told: flow.map(
        (whole, at) => `${milliwatts(whole)}${kneaded ? `, ${figure(tide[at])} of tides` : ""}`,
      ),
      unit: milliwatts,
    },
    steam.some(Number.isFinite)
      ? {
          name: "Steam over it",
          drawn: {
            kind: "line",
            scale: "tenfold",
            runs: [{ name: "pressure", tint: "water", values: steam }],
          },
          told: steam.map((air) => (Number.isFinite(air) ? pressureOf(air, figure) : "none")),
          unit: (value) => pressureOf(value, figure),
        }
      : null,
  ];
  return {
    ...timed,
    places,
    edges: [0, ...places.slice(1).map((place, at) => (places[at] + place) / 2), 1],
    held: false,
    told: past.map(({ time }, at) =>
      at === past.length - 1 ? `now, at ${lived(time)}` : `at ${lived(time)}`,
    ),
    plots: plots.filter((plot) => plot !== null),
    rest: past.length - 1,
    note:
      vent === undefined
        ? "It formed beyond the frost line. The model follows the heat within such a body and the steam over it, but not the climate, sea and ice it had."
        : "It never kept an air. The model follows the heat within such a body, but not its climate.",
  };
}

export function historyOf(physics: Physics, host: Physics | null): Chronicle | null {
  const past = (physics.vent?.past ?? []).filter(({ since }) => since > 0);
  if (past.length < STEPS_LEAST) {
    return heatHistoryOf(physics, host);
  }
  const [first, last] = [past[0].since, past[past.length - 1].since];
  const { placed, ...timed } = timedOf(first, last, turningsOf(physics, host));
  const edges = [...past.map(({ since }) => placed(since)), 1];
  const gases = gasRuns(past);
  const seas: Run[] = [
    { name: "sea", tint: "water" as const, values: past.map(({ flooded }) => flooded) },
    { name: "ice", tint: "EF" as const, values: past.map(({ ice }) => ice) },
  ].filter(({ values }) => Math.max(...values) >= PART_LEAST);
  const plots: (Plot | null)[] = [
    {
      name: "Temperature",
      drawn: {
        kind: "line",
        scale: "tenfold",
        runs: [{ name: "over all of it", tint: "D", values: past.map(({ heat }) => heat) }],
        low: past.map(({ cold }) => cold),
        high: past.map(({ warm }) => warm),
      },
      told: past.map(({ heat, cold, warm }) =>
        warm - cold < 1
          ? kelvins(heat)
          : `${kelvins(heat)}, from ${figure(cold)} to ${figure(warm)} by place`,
      ),
      unit: kelvins,
    },
    past.some(({ air }) => air >= AIR_LEAST)
      ? {
          name: "Air",
          drawn: {
            kind: "line",
            scale: "tenfold",
            runs: [
              {
                name: "pressure",
                tint: "nitrogen",
                values: past.map(({ air }) => (air >= AIR_LEAST ? air : Number.NaN)),
              },
            ],
          },
          told: past.map(({ air }) => (air >= AIR_LEAST ? pressureOf(air, figure) : "none")),
          unit: (value) => pressureOf(value, figure),
        }
      : null,
    gases.length === 0
      ? null
      : {
          name: "Air made of",
          drawn: { kind: "stack", runs: gases },
          told: past.map((_, at) => toldParts(gases, at)),
          unit: share,
        },
    seas.length === 0
      ? null
      : {
          name: "Sea and ice",
          drawn: { kind: "line", scale: "even", runs: seas },
          told: past.map((_, at) => toldParts(seas, at)),
          unit: share,
        },
    {
      name: "Heat from within",
      drawn: {
        kind: "line",
        scale: widelyOf(past.map(({ flow }) => flow ?? 0)),
        runs: [
          {
            name: "flow",
            tint: "iron",
            values: past.map(({ flow }) => (flow === undefined ? Number.NaN : 1000 * flow)),
          },
        ],
      },
      told: past.map(({ flow }) => (flow === undefined ? "—" : `${figure(1000 * flow)} mW/m²`)),
      unit: (value) => `${figure(value)} mW/m²`,
    },
    {
      name: "Light reaching it",
      drawn: {
        kind: "line",
        scale: widelyOf(past.map(({ light }) => light ?? 0)),
        runs: [
          {
            name: "light",
            tint: "BSh",
            values: past.map(({ light }) =>
              light === undefined ? Number.NaN : light / EARTH_LIGHT,
            ),
          },
        ],
      },
      told: past.map(({ light }) =>
        light === undefined ? "—" : `${figure(light / EARTH_LIGHT)} of the Earth's now`,
      ),
      unit: (value) => figure(value),
    },
  ];
  return {
    ...timed,
    places: edges.slice(1).map((edge, at) => (at === past.length - 1 ? 1 : (edges[at] + edge) / 2)),
    edges,
    held: true,
    told: past.map(({ since }, at) =>
      at === past.length - 1
        ? `now, at ${lived(since)}`
        : `from ${lived(since)} to ${lived(past[at + 1].since)}`,
    ),
    plots: plots.filter((plot) => plot !== null),
    rest: past.length - 1,
  };
}

const degreesOf = (angle: number) => Math.round((angle * 180) / Math.PI);

function climateAt(rain: NonNullable<Physics["rain"]>, band: number): Koppen {
  const shares = climateSharesOf({
    ...rain,
    land: rain.land.map((_, at) => (at === band ? 1 : 0)),
  });
  return KOPPEN.reduce((most, kind) => (shares[kind] > shares[most] ? kind : most));
}

export function latitudesOf({ rain, bands, winter }: Physics): Chronicle | null {
  if (rain === undefined || bands === undefined || winter === undefined) {
    return null;
  }
  const { facing } = bands;
  const order = Array.from(MIDDLES, (_, band) => (facing ? MIDDLES.length - 1 - band : band));
  const turned = (values: ArrayLike<number>) => order.map((band) => values[band] ?? 0);
  const placed = (line: number) =>
    facing ? Math.acos(line) / Math.PI : 0.5 + Math.asin(line) / Math.PI;
  const yearly = (rate: number) => (rate * YEAR) / 1000;
  const cuts = turned(CUTS.slice(0, -1)).map((cut, at) => [cut, CUTS[order[at] + 1]]);
  const named = (pair: number[]) => {
    const [low, high] = pair
      .map((line) => degreesOf(facing ? Math.acos(line) : Math.abs(Math.asin(line))))
      .sort((left, right) => left - right);
    return `${low} to ${high}° ${facing ? "from the point under its star" : pair[0] < 0 ? "south" : "north"}`;
  };
  const [mean, hottest, coldest, fall, runoff, land, iced, seaFrozen, snowed] = [
    rain.heat,
    rain.hottest,
    rain.coldest,
    rain.fall.map(yearly),
    rain.runoff.map(yearly),
    rain.land,
    rain.iced,
    winter.sea,
    winter.land,
  ].map(turned);
  const white = snowed.map((part, at) => Math.max(part, iced[at]));
  const kinds = order.map((band, at) => (land[at] > 0 ? climateAt(rain, band) : null));
  const landed = Math.max(...land) > 0;
  const ground: Run[] = [
    {
      name: "land",
      tint: "rock" as const,
      values: land.map((part, at) => part * (1 - white[at])),
    },
    {
      name: "land under snow or ice",
      tint: "EF" as const,
      values: land.map((part, at) => part * white[at]),
    },
    {
      name: "frozen sea",
      tint: "ET" as const,
      values: land.map((part, at) => (1 - part) * seaFrozen[at]),
    },
    {
      name: "open sea",
      tint: "water" as const,
      values: land.map((part, at) => (1 - part) * (1 - seaFrozen[at])),
    },
  ].filter(({ values }) => Math.max(...values) >= PART_LEAST);
  const wet = Math.max(...fall) > 0;
  const plots: (Plot | null)[] = [
    {
      name: "Temperature",
      drawn: {
        kind: "line",
        scale: "even",
        runs: [{ name: "over the year", tint: "D", values: mean }],
        low: coldest,
        high: hottest,
      },
      told: mean.map((heat, at) =>
        hottest[at] - coldest[at] < 1
          ? kelvins(heat)
          : `${kelvins(heat)}, ${figure(coldest[at])} to ${figure(hottest[at])} over the seasons`,
      ),
      unit: kelvins,
    },
    wet
      ? {
          name: "Rain",
          drawn: {
            kind: "line",
            scale: "even",
            runs: [
              { name: "falls", tint: "water", values: fall },
              ...(landed
                ? [{ name: "runs off the land", tint: "nitrogen" as const, values: runoff }]
                : []),
            ],
          },
          told: fall.map(
            (rate, at) =>
              `${figure(rate)} m a year${land[at] > 0 ? `, ${figure(runoff[at])} runs off the land` : ""}`,
          ),
          unit: (value) => `${figure(value)} m`,
        }
      : null,
    !landed
      ? null
      : {
          name: "Climate of the land",
          drawn: {
            kind: "blocks",
            tints: kinds.map((kind) => (kind === null ? null : CLIMATE_TINTS[kind])),
            names: KOPPEN.filter((kind) => kinds.includes(kind)).map((kind) => [
              CLIMATES[kind][0],
              kind,
            ]),
          },
          told: kinds.map((kind) =>
            kind === null ? "no land" : `${CLIMATES[kind][0]}: ${CLIMATES[kind][1]}`,
          ),
          unit: share,
        },
    {
      name: "Ground over the year",
      drawn: { kind: "stack", runs: ground },
      told: land.map((_, at) => toldParts(ground, at)),
      unit: share,
    },
  ];
  const lines = turned(MIDDLES);
  return {
    name: LATITUDES,
    caption: facing ? "degrees from the point under its star" : "degrees of latitude",
    places: lines.map(placed),
    edges: Array.from(CUTS, placed).sort((left, right) => left - right),
    held: false,
    told: cuts.map(named),
    ticks: (facing ? [0, 30, 60, 90, 120, 150, 180] : [-90, -60, -30, 0, 30, 60, 90]).map(
      (angle) => ({
        at: facing ? angle / 180 : 0.5 + angle / 180,
        name: facing
          ? `${angle}°`
          : angle === 0
            ? "equator"
            : `${Math.abs(angle)}°${angle < 0 ? "S" : "N"}`,
      }),
    ),
    events: facing ? [{ at: 0.5, name: "edge of its day side" }] : [],
    plots: plots.filter((plot) => plot !== null),
    rest: Math.floor(lines.length / 2),
  };
}

const unwrittenOf = (physics: Physics, host: Physics | null, run: RunName | null): string =>
  run !== null
    ? "The past of the Solar System is held out: the model is scored against these bodies, so what it makes of their past is not shown."
    : warmthOf(physics, host) === null
      ? "The model follows the past of solid bodies alone, and this one has no ground."
      : "The matter of so small a body lies mixed, and the model follows the heat only of bodies parted into layers.";

const unbandedOf = ({ bands }: Physics): string =>
  bands === undefined
    ? "The model parts only solid ground into bands of latitude, and this body has none."
    : "Nothing rains on it, and the model keeps the year of each band of latitude only where something does.";

export const chroniclesOf = (
  physics: Physics,
  host: Physics | null,
  run: RunName | null,
): (Chronicle | Unkept)[] => [
  (run === null ? historyOf(physics, host) : null) ?? {
    name: HISTORY,
    why: unwrittenOf(physics, host, run),
  },
  latitudesOf(physics) ?? { name: LATITUDES, why: unbandedOf(physics) },
];
