import { readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { radiusOf } from "../src/interior.ts";
import { CONTRACTING_HEAT, JUPITER_MASS, SUN_MASS, YEAR, youngRadius } from "../src/physics.ts";
import { coded, FINE, HOTTEST, listed } from "./listed.ts";

const SUNS = [
  0.0005, 0.001, 0.002, 0.003, 0.008, 0.01, 0.011, 0.0115, 0.012, 0.0125, 0.013, 0.0135, 0.0145,
  0.0155, 0.016, 0.0165, 0.017, 0.0175, 0.0185, 0.024, 0.033, 0.043, 0.05, 0.058, 0.066, 0.069,
  0.07,
];
const AGES = [
  0.1, 0.3, 1, 4, 10, 15, 20, 30, 40, 60, 100, 150, 300, 1000, 3000, 6000, 10000, 15000,
];
const COLUMNS = { suns: 0, age: 1, heat: 3 };
const GAS_ALONE = { iron: 0, rock: 0, ice: 0, gas: 1 };
const COOLEST = 300;
const SHORT_OF_SWELLING = 0.995;
const WIDE = 7;

const { values } = parseArgs({
  options: {
    tracks: { type: "string" },
    out: { type: "string", default: new URL("../src/balls.ts", import.meta.url).pathname },
  },
});
if (values.tracks === undefined) {
  throw new Error("--tracks <nc+0.0_co1.0_mass of Marley and others 2021> is required");
}

const points = readFileSync(values.tracks, "utf8")
  .split("\n")
  .map((line) => line.trim().split(/\s+/).map(Number))
  .filter((cells) => cells.length === WIDE && cells.every(Number.isFinite));

function shrinkingAt(mass: number, million: number): number {
  const least = youngRadius(mass, million * 1e6 * YEAR);
  let [low, high] = [COOLEST, CONTRACTING_HEAT];
  while (high - low > 0.1) {
    const middle = (low + high) / 2;
    const shrunk = least * (CONTRACTING_HEAT / middle) ** (4 / 3);
    [low, high] = radiusOf(mass, GAS_ALONE, middle) < shrunk ? [middle, high] : [low, middle];
  }
  return high < CONTRACTING_HEAT ? SHORT_OF_SWELLING * low : high;
}

function heatAt(suns: number, million: number): number {
  const track = points
    .filter((cells) => cells[COLUMNS.suns] === suns)
    .map((cells) => [Math.log(cells[COLUMNS.age] * 1000), Math.log(cells[COLUMNS.heat])]);
  const time = Math.log(million);
  if (time < track[0][0] - 1e-6) {
    return Math.max(shrinkingAt(suns * SUN_MASS, million), Math.exp(track[0][1]));
  }
  const found = track.findIndex(([age]) => age >= time - 1e-6);
  const after = found < 0 ? track.length - 1 : Math.max(1, found);
  const [[early, warm], [late, cool]] = [track[after - 1], track[after]];
  return Math.exp(warm + ((cool - warm) * (time - early)) / (late - early));
}

const jupiters = SUNS.map((suns) => Number(((suns * SUN_MASS) / JUPITER_MASS).toPrecision(5)));
const rows = AGES.map((age) =>
  listed(
    "",
    SUNS.map((suns) => coded(heatAt(suns, age))),
    4,
  ),
);
writeFileSync(
  values.out,
  `export const BALL_TRACKS = {
  from: ${HOTTEST},
  fine: ${FINE},
${listed("masses: ", jupiters, 2)}
${listed("ages: ", AGES, 2)}
  heats: [
${rows.join("\n")}
  ],
};
`,
);
