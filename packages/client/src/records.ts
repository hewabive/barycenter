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
import { CLIMATES, turnTold } from "./climatefacts.ts";
import { figure, lived, share } from "./figures.ts";
import type { Tinted } from "./palette.ts";
import { pressureOf } from "./readout.ts";
import { stepsOf } from "./scales.ts";

export interface Run {
  name: string;
  tint: Tinted;
  values: number[];
}

export type Drawn =
  | {
      kind: "line";
      runs: Run[];
      low?: number[];
      high?: number[];
      scale: "even" | "tenfold";
      dotted?: boolean;
    }
  | { kind: "stack"; runs: Run[] }
  | { kind: "blocks"; tints: (Tinted | number | null)[]; names: [string, Tinted][] };

export interface Plot {
  name: string;
  drawn: Drawn;
  turning?: boolean[];
  told: string[];
  unit: (value: number) => string;
}

export interface Mark {
  at: number;
  name: string;
  brief?: string;
}

export type Line = "tenfold" | "even" | "stages";

export interface Lines {
  body: Line;
  star: Line;
}

export interface Clock {
  now: number;
  placeOf(time: number): number;
  timeAt(place: number): number;
}

export interface Later {
  physics: Physics;
  host: Physics | null;
  gone: boolean;
}

export interface Telling {
  line: Line;
  later: Later | null;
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
  clock?: Clock;
  note?: string;
}

export interface Unkept {
  name: string;
  why: string;
}

export const HISTORY = "Through time";
const LATITUDES = "By latitude";
const STEPS_LEAST = 4;
const LAST = "last impact";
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

const briefly = (time: number, digits: number) => {
  const years = Math.round(time / YEAR);
  const [size, letter] = [
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "k"],
    [1, ""],
  ].find(([size]) => years >= Number(size)) ?? [1, ""];
  return `${figure(years / Number(size), digits)}${letter}`;
};

function turningsOf(physics: Physics, host: Physics | null): Mark[] {
  const { impacts, biota } = physics;
  const warmth = warmthOf(physics, host);
  const given: [number | null | undefined, string][] = [
    [impacts?.sterile, `${LAST} to melt its crust`],
    [impacts?.boiled, `${LAST} to boil off its sea`],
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

const BIRTH = "birth";
const TICKS_MOST = 7;

export const linesOf = (kept: string | null): Lines => {
  const [body, star] = (kept ?? "").split("|");
  return {
    body: body === "even" ? "even" : "tenfold",
    star: star === "even" || star === "tenfold" ? star : "stages",
  };
};

const clockOf = (line: Line, now: number, bounds: number[]): Clock => {
  const [first, last] = [bounds[0], bounds[bounds.length - 1]];
  const count = bounds.length - 1;
  if (line === "even") {
    return { now, placeOf: (time) => time / last, timeAt: (place) => place * last };
  }
  if (line === "tenfold") {
    return {
      now,
      placeOf: (time) => Math.log(time / first) / Math.log(last / first),
      timeAt: (place) => first * (last / first) ** place,
    };
  }
  return {
    now,
    placeOf: (time) => {
      const at = Math.max(
        0,
        Math.min(
          count - 1,
          bounds.findLastIndex((bound) => bound <= time),
        ),
      );
      return (at + (time - bounds[at]) / (bounds[at + 1] - bounds[at])) / count;
    },
    timeAt: (place) => {
      const at = Math.max(0, Math.min(count - 1, Math.floor(place * count)));
      return bounds[at] + (place * count - at) * (bounds[at + 1] - bounds[at]);
    },
  };
};

const CAPTIONS: Record<Line, string> = {
  tenfold: "years since the star was born, each step tenfold",
  even: "years since the star was born",
  stages: "years since the star was born, all stages as wide",
};

export const timedOf = (
  { line, gone }: { line: Line; gone: boolean },
  times: number[],
  now: number,
  events: Mark[],
  stages = [times[0], times[times.length - 1]],
) => {
  const [first, last] = [times[0], times[times.length - 1]];
  const bounds = stages.filter((bound, at) => at === 0 || bound > stages[at - 1]);
  const clock = clockOf(line, now, line === "stages" ? bounds : [first, last]);
  const ticks =
    line === "even"
      ? stepsOf(0, last / YEAR, TICKS_MOST).map((years) => years * YEAR)
      : line === "tenfold"
        ? decadesOf(first, last)
        : bounds;
  const apart = (digits: number) => new Set(ticks.map((time) => lived(time, digits))).size;
  const digits = [3, 4, 5, 6].find((most) => apart(most) === ticks.length) ?? 6;
  return {
    clock,
    name: HISTORY,
    caption: CAPTIONS[line],
    ticks: ticks.map((time) => ({
      at: clock.placeOf(time),
      name: time === 0 ? BIRTH : lived(time, digits),
      brief: time === 0 ? "0" : briefly(time, digits),
    })),
    events: [...events, ...(gone ? [{ at: last, name: "it is gone soon after" }] : [])]
      .filter(({ at }) => at >= first && at <= last)
      .sort((left, right) => left.at - right.at)
      .map(({ at, name }) => ({ at: clock.placeOf(at), name })),
    rest: times.indexOf(now),
  };
};

function eventsOf(
  physics: Physics,
  host: Physics | null,
  now: number,
  later: Later | null,
): Mark[] {
  const own = turningsOf(physics, host);
  if (later === null) {
    return own;
  }
  const ahead = turningsOf(later.physics, later.host).filter(({ at }) => at > now);
  const surpassed = ({ name }: Mark) =>
    name.startsWith(LAST) && ahead.some((other) => other.name === name);
  return [...own.filter((mark) => !surpassed(mark)), ...ahead];
}

const milliwatts = (value: number) => `${figure(value)} mW/m²`;

const erasOf = (physics: Physics, host: Physics | null) =>
  (warmthOf(physics, host)?.past ?? []).filter(({ time }) => time > 0);

function heatHistoryOf(physics: Physics, host: Physics | null, telling: Telling): Chronicle | null {
  const { later } = telling;
  const own = erasOf(physics, host);
  const now = own[own.length - 1]?.time ?? 0;
  const past =
    later === null || own.length === 0
      ? own
      : [...own, ...erasOf(later.physics, later.host).filter(({ time }) => time > now)];
  if (past.length < STEPS_LEAST) {
    return null;
  }
  const { vent, radius } = physics;
  const pulls = (later?.physics ?? physics).pulls ?? [];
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
  const timed = timedOf(
    { line: telling.line, gone: later?.gone === true },
    past.map(({ time }) => time),
    now,
    [
      ...eventsOf(physics, host, now, later),
      ...(cleared < 0 ? [] : [{ at: pulls[cleared].since, name: "the steam over it cleared" }]),
    ],
  );
  const places = past.map(({ time }) => timed.clock.placeOf(time));
  const kneaded = tide.some((part, at) => part >= PART_LEAST * flow[at]);
  const plots: (Plot | null)[] = [
    {
      name: "Heat from within",
      drawn: {
        kind: "line",
        dotted: true,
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
            dotted: true,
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
    edges: [places[0], ...places.slice(1).map((place, at) => (places[at] + place) / 2), 1],
    held: false,
    told: past.map(({ time }, at) =>
      at === timed.rest ? `now, at ${lived(time)}` : `at ${lived(time)}`,
    ),
    plots: plots.filter((plot) => plot !== null),
    note:
      vent === undefined
        ? "It formed beyond the frost line. The model follows the heat within such a body and the steam over it, but not the climate, sea and ice it had."
        : "It never kept an air. The model follows the heat within such a body, but not its climate.",
  };
}

const surfacesOf = (physics: Physics) =>
  (physics.vent?.past ?? []).filter(({ since }) => since > 0);

export function historyOf(
  physics: Physics,
  host: Physics | null,
  telling: Telling = { line: "tenfold", later: null },
): Chronicle | null {
  const { later } = telling;
  const own = surfacesOf(physics);
  const now = own[own.length - 1]?.since ?? 0;
  const past =
    later === null || own.length === 0
      ? own
      : [...own, ...surfacesOf(later.physics).filter(({ since }) => since > now)];
  if (past.length < STEPS_LEAST) {
    return heatHistoryOf(physics, host, telling);
  }
  const timed = timedOf(
    { line: telling.line, gone: later?.gone === true },
    past.map(({ since }) => since),
    now,
    eventsOf(physics, host, now, later),
  );
  const edges = [...past.map(({ since }) => timed.clock.placeOf(since)), 1];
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
      told: past.map(({ heat, cold, warm, open, turns }) => {
        const wide = warm - cold < 1 ? "" : `, from ${figure(cold)} to ${figure(warm)} by place`;
        const other =
          turns?.other === undefined
            ? ""
            : `; ${kelvins(turns.other.heat)} while ${open > 0 ? "frozen" : "open"}`;
        return `${kelvins(heat)}${wide}${other}`;
      }),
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
          ...(past.some(({ turns }) => turns !== undefined)
            ? { turning: past.map(({ turns }) => turns !== undefined) }
            : {}),
          told: past.map(({ turns }, at) =>
            turns === undefined ? toldParts(seas, at) : turnTold(turns),
          ),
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
    places: edges
      .slice(1)
      .map((edge, at) =>
        at === timed.rest || at === past.length - 1 ? edges[at] : (edges[at] + edge) / 2,
      ),
    edges,
    held: true,
    told: past.map(({ since }, at) =>
      at === timed.rest
        ? `now, at ${lived(since)}`
        : at === past.length - 1
          ? `at ${lived(since)}`
          : `from ${lived(since)} to ${lived(past[at + 1].since)}`,
    ),
    plots: plots.filter((plot) => plot !== null),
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

const youngest = (physics: Physics, host: Physics | null) =>
  surfacesOf(physics).length > 0 || erasOf(physics, host).length > 0;

export const HELD_PAST =
  "The past of the Solar System is held out: the model is scored against these bodies, so what it makes of their past is not shown.";

const unwrittenOf = (physics: Physics, host: Physics | null, run: RunName | null): string =>
  run !== null
    ? HELD_PAST
    : warmthOf(physics, host) === null
      ? "The model follows the past of solid bodies alone, and this one has no ground."
      : youngest(physics, host)
        ? "It is so young that the model has gone only a step or two with it."
        : "The matter of so small a body lies mixed, and the model follows the heat only of bodies parted into layers.";

const unbandedOf = ({ bands }: Physics): string =>
  bands === undefined
    ? "The model parts only solid ground into bands of latitude, and this body has none."
    : "Nothing rains on it, and the model keeps the year of each band of latitude only where something does.";

export const chroniclesOf = (
  physics: Physics,
  host: Physics | null,
  run: RunName | null,
  telling?: Telling,
): (Chronicle | Unkept)[] => [
  (run === null ? historyOf(physics, host, telling) : null) ?? {
    name: HISTORY,
    why: unwrittenOf(physics, host, run),
  },
  latitudesOf(physics) ?? { name: LATITUDES, why: unbandedOf(physics) },
];
