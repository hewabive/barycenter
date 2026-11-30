import { createReadStream, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { parseArgs } from "node:util";

const FINE = { spans: 1e-4, marks: 1e-4, light: 1e-3, width: 1e-3 };
const METALS = [-2, -1, -0.5, -0.25, 0, 0.25, 0.5];
const LIGHTEST = [0.1, 0.15, 0.2, 0.25, 0.3, 0.35];
const MASSES = [
  0.4, 0.45, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2,
  2.3, 2.4, 2.6, 2.8, 3.2, 3.6, 4, 5, 6, 7, 9, 12, 16, 20, 26, 32, 40, 60, 80,
];
const PARTIAL = { from: 7.5, metals: [-0.25, 0.25] };
const YOUNG = [-3, -2.5, -2, -1.5, -1, -0.5];
const SETTLED = 202;
const MAIN = [253, 303, 353, 403, 428];
const SPENT = 454;
const CLIMB = [505, 555];
const TIP = 605;
const RELIT = 631;
const EMPTIED = 707;
const PULSING = 808;
const STAGES: [number, number[], number][] = [
  [SETTLED, MAIN, SPENT],
  [SPENT, CLIMB, TIP],
  [RELIT, [], EMPTIED],
  [EMPTIED, [], PULSING],
];
const NODES = [SETTLED, ...MAIN, SPENT, ...CLIMB, TIP, RELIT, EMPTIED, PULSING];

interface Point {
  age: number;
  light: number;
  width: number;
}

type Track = Map<number, Point>;

const { values } = parseArgs({
  options: {
    tracks: { type: "string" },
    light: { type: "string" },
    out: { type: "string", default: new URL("../src/shifts.ts", import.meta.url).pathname },
  },
});
if (values.tracks === undefined || values.light === undefined) {
  throw new Error("--tracks <table of MIST v1.2> and --light <table of Dartmouth> are required");
}

async function readTracks(path: string): Promise<Map<string, Track>> {
  const tracks = new Map<string, Track>();
  const late = new Set(NODES);
  let columns: string[] = [];
  for await (const line of createInterface({ input: createReadStream(path) })) {
    const cells = line.split("\t");
    if (columns.length === 0) {
      columns = cells;
      continue;
    }
    const cell = (name: string) => Number(cells[columns.indexOf(name)]);
    const point = cell("eep") + 1;
    if (point > SETTLED && !late.has(point)) {
      continue;
    }
    const key = `${cell("initial_mass")}/${cell("initial_met")}`;
    const track: Track = tracks.get(key) ?? new Map();
    tracks.set(key, track);
    track.set(point, { age: cell("star_age"), light: cell("log_L"), width: cell("log_R") });
  }
  return tracks;
}

type Reading = (track: Track, sun: Track) => number | undefined;

const heavy = await readTracks(values.tracks);
const light = await readTracks(values.light);

function trackOf(suns: number, metals: number): Track | undefined {
  return suns > PARTIAL.from && PARTIAL.metals.includes(metals)
    ? undefined
    : (LIGHTEST.includes(suns) ? light : heavy).get(`${suns}/${metals}`);
}

function along(suns: number, reading: Reading): number[] {
  const sun = trackOf(suns, 0);
  if (sun === undefined) {
    throw new Error(`no track of ${suns} Suns with the metals of the Sun`);
  }
  const read = METALS.map((metals) => {
    const track = trackOf(suns, metals);
    return track === undefined ? undefined : reading(track, sun);
  });
  return read.map((value, index) => {
    if (value !== undefined) {
      return value;
    }
    const below = read.findLastIndex((other, at) => at < index && other !== undefined);
    const above = read.findIndex((other, at) => at > index && other !== undefined);
    const [low, high] = [read[below], read[above]];
    if (low !== undefined && high !== undefined) {
      const share = (METALS[index] - METALS[below]) / (METALS[above] - METALS[below]);
      return low + (high - low) * share;
    }
    return low ?? high ?? Number.NaN;
  });
}

function filled(rows: number[][], first: number[]): number[][] {
  const kept: number[][] = [];
  for (const row of rows) {
    const before = kept.at(-1) ?? first;
    kept.push(row.map((value, index) => (Number.isNaN(value) ? before[index] : value)));
  }
  return kept;
}

function lasting(track: Track, from: number, to: number): number | undefined {
  const [start, end] = [track.get(from), track.get(to)];
  return start === undefined || end === undefined ? undefined : end.age - start.age;
}

function youngAt(track: Track, age: number, column: "light" | "width"): number | undefined {
  let before: Point | undefined;
  for (let point = 1; point <= SETTLED; point++) {
    const next = track.get(point);
    if (next === undefined) {
      continue;
    }
    if (next.age >= age) {
      const from = before ?? next;
      const share = from === next ? 0 : Math.log(age / from.age) / Math.log(next.age / from.age);
      return from[column] + (next[column] - from[column]) * share;
    }
    before = next;
  }
  return before?.[column];
}

function reduced(suns: number) {
  const still = METALS.map(() => 0);
  const spans = STAGES.map(([from, inner, to]) =>
    along(suns, (track, sun) => {
      for (const last of [to, ...inner.toReversed()]) {
        const [own, plain] = [lasting(track, from, last), lasting(sun, from, last)];
        if (own !== undefined && plain !== undefined) {
          return Math.log10(own / plain);
        }
      }
      return undefined;
    }),
  ).map(([...row]) => filled([row], still)[0]);
  const marks = STAGES.flatMap(([from, inner, to]) => {
    const whole = [to, ...inner.toReversed()].find(
      (last) => trackOf(suns, 0)?.has(last) && trackOf(suns, 0)?.has(from),
    );
    const rows = inner.map((node) =>
      along(suns, (track) => {
        const [own, all] = [lasting(track, from, node), lasting(track, from, whole ?? to)];
        return own === undefined || all === undefined ? undefined : Math.min(1, own / all);
      }),
    );
    return filled(rows, still);
  });
  const shifted = (column: "light" | "width") => {
    const young = YOUNG.map((log) =>
      along(suns, (track, sun) => {
        const settled = sun.get(SETTLED);
        if (settled === undefined) {
          return undefined;
        }
        const age = settled.age * 10 ** log;
        const [own, plain] = [youngAt(track, age, column), youngAt(sun, age, column)];
        return own === undefined || plain === undefined ? undefined : own - plain;
      }),
    );
    const rows = NODES.map((node) =>
      along(suns, (track, sun) => {
        const [own, plain] = [track.get(node), sun.get(node)];
        return own && plain ? own[column] - plain[column] : undefined;
      }),
    );
    return [...young, ...filled(rows, still)];
  };
  return { suns, spans, marks, light: shifted("light"), width: shifted("width") };
}

const listed = (rows: number[][], fine: number) =>
  `[${rows
    .map((row) => `[${row.map((cell) => Math.round(cell / fine) || 0).join(", ")}]`)
    .join(", ")}]`;
writeFileSync(
  values.out,
  `export const METAL_SHIFTS = {
  fine: ${JSON.stringify(FINE)},
  metals: ${JSON.stringify(METALS)},
  young: ${JSON.stringify(YOUNG)},
  stars: [
${[...LIGHTEST, ...MASSES]
  .map(reduced)
  .map(
    (star) => `    {
      suns: ${star.suns},
      spans: ${listed(star.spans, FINE.spans)},
      marks: ${listed(star.marks, FINE.marks)},
      light: ${listed(star.light, FINE.light)},
      width: ${listed(star.width, FINE.width)},
    },`,
  )
  .join("\n")}
  ],
};
`,
);
