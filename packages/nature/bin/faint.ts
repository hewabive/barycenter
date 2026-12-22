import { readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

const FINE = 1e-3;
const MASSES = [0.07, 0.072, 0.075, 0.08, 0.09, 0.1, 0.11, 0.13];
const SINCE = { from: 5.8, step: 0.1, count: 43 };
const SUN_GLOW = 3.828e26;
const SUN_RADIUS = 6.957e8;
const THEIR_GLOW = 3.839e26;
const THEIR_RADIUS = 6.96e8;
const COLUMNS = { suns: 0, age: 1, glow: 3, radius: 5 };
const WIDE = 13;

const { values } = parseArgs({
  options: {
    tracks: { type: "string" },
    out: { type: "string", default: new URL("../src/faints.ts", import.meta.url).pathname },
  },
});
if (values.tracks === undefined) {
  throw new Error("--tracks <BHAC15_tracks+structure of Baraffe and others 2015> is required");
}

const points = readFileSync(values.tracks, "utf8")
  .split("\n")
  .map((line) => line.trim().split(/\s+/).map(Number))
  .filter((cells) => cells.length === WIDE && cells.every(Number.isFinite));

function readAt(suns: number, time: number, column: number): number {
  const track = points.filter((cells) => cells[COLUMNS.suns] === suns);
  const found = track.findIndex((cells) => cells[COLUMNS.age] >= time);
  const after = found < 0 ? track.length - 1 : Math.max(1, found);
  const [low, high] = [track[after - 1], track[after]];
  const part = (time - low[COLUMNS.age]) / (high[COLUMNS.age] - low[COLUMNS.age]);
  return low[column] + (high[column] - low[column]) * Math.min(1, part);
}

function listed(read: (suns: number, time: number) => number): string {
  return MASSES.map((suns) => {
    const row = Array.from({ length: SINCE.count }, (_, index) =>
      Math.round(read(suns, SINCE.from + SINCE.step * index) / FINE),
    );
    return `[${row.join(", ")}]`;
  }).join(",\n    ");
}

const radius = listed((suns, time) =>
  Math.log10((readAt(suns, time, COLUMNS.radius) * THEIR_RADIUS) / SUN_RADIUS),
);
const glow = listed(
  (suns, time) => readAt(suns, time, COLUMNS.glow) + Math.log10(THEIR_GLOW / SUN_GLOW),
);
writeFileSync(
  values.out,
  `export const FAINT_TRACKS = {
  fine: ${FINE},
  since: { from: ${SINCE.from}, step: ${SINCE.step}, count: ${SINCE.count} },
  suns: [${MASSES.join(", ")}],
  radius: [
    ${radius},
  ],
  glow: [
    ${glow},
  ],
};
`,
);
