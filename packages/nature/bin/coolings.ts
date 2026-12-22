import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import type { Axis } from "../src/cooled.ts";
import { EARTH_MASS, formedLight, YEAR } from "../src/physics.ts";
import { cooledOf, ladderOf } from "./cooling.ts";

const FINE = 1e-3;
const AXES = {
  mass: { from: -2.45, step: 0.5, count: 15 },
  gas: { from: -8.1, step: 1.2, count: 10 },
  lit: { from: 3.4, step: 0.42, count: 11 },
  ice: { from: 0, step: 0.65, count: 2 },
  since: { from: 0, step: 1.2, count: 9 },
};

const { values } = parseArgs({
  options: {
    out: { type: "string", default: new URL("../src/coolings.ts", import.meta.url).pathname },
  },
});

const nodesOf = ({ from, step, count }: Axis) =>
  Array.from({ length: count }, (_, index) => from + step * index);
const ages = nodesOf(AXES.since).map((node) => 1e6 * YEAR * Math.expm1(node));

function trackOf(mass: number, gas: number, lit: number, ice: number): number[] | null {
  const ladder = ladderOf({ solids: mass * (1 - gas), gas: mass * gas, ice, lit });
  if (ladder.rungs.length < 4) {
    return null;
  }
  return cooledOf(ladder, ages, { age: 0, light: formedLight(mass) }).map(({ inner }) => inner);
}

const rows: number[][] = [];
const around = AXES.lit.count * AXES.ice.count;
const holds: number[][] = [];
for (const mass of nodesOf(AXES.mass)) {
  const held: number[] = Array(around).fill(0);
  for (const [place, gas] of nodesOf(AXES.gas).entries()) {
    for (const [bright, warm] of nodesOf(AXES.lit).entries()) {
      const lit = Math.exp(warm);
      for (const ice of nodesOf(AXES.ice)) {
        const share = 1 / (1 + Math.exp(-gas));
        const track = trackOf(EARTH_MASS * Math.exp(mass), share, lit, ice);
        if (track === null && place === 0 && bright === 0) {
          throw new Error(`no gas is held at ${Math.exp(mass)} Earths, ${lit} K`);
        }
        held[rows.length % around] += track === null ? 0 : 1;
        rows.push(
          track?.map((inner) => Math.round(Math.log(inner) / FINE)) ??
            rows[rows.length - (place === 0 ? AXES.ice.count : around)],
        );
      }
    }
  }
  holds.push(held);
}

const linesOf = (list: number[][]) => list.map((row) => `    [${row.join(", ")}],`).join("\n");
const listed = Object.entries(AXES).map(
  ([name, { from, step, count }]) =>
    `    ${name}: { from: ${from}, step: ${step}, count: ${count} },`,
);
writeFileSync(
  values.out,
  `export const GAS_COOLINGS = {
  axes: {
${listed.join("\n")}
  },
  fine: ${FINE},
  holds: [
${linesOf(holds)}
  ],
  heats: [
${linesOf(rows)}
  ],
};
`,
);
