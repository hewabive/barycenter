import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { AXES, FILLING, FINE, HILLS, madeAt, RUNNING, SETTINGS } from "./filling.ts";

const { values } = parseArgs({
  options: {
    out: { type: "string", default: new URL("../src/fillings.ts", import.meta.url).pathname },
  },
});

const made = Array.from({ length: SETTINGS }, (_, at) => madeAt(at));

const linesOf = (list: number[][]) => list.map((row) => `    [${row.join(", ")}],`).join("\n");
const listed = Object.entries(AXES).map(
  ([name, { from, step, count }]) =>
    `    ${name}: { from: ${from}, step: ${step}, count: ${count} },`,
);
writeFileSync(
  values.out,
  `export const FILLINGS = {
  axes: {
${listed.join("\n")}
  },
  hills: [${HILLS.join(", ")}],
  running: [${RUNNING.join(", ")}],
  filling: [${FILLING.join(", ")}],
  fine: { border: ${FINE.border}, column: ${FINE.column} },
  borders: [
${linesOf(made.map(({ borders }) => borders))}
  ],
  columns: [
${linesOf(made.flatMap(({ columns }) => columns))}
  ],
};
`,
);
