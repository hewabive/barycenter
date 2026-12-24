import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { trackAt } from "./burning.ts";
import { coded, FINE, HOTTEST, listed } from "./listed.ts";

const MASSES = [
  1, 1.5, 2, 3, 5, 7, 9, 9.6, 10.5, 11.2, 11.7, 12.4, 12.6, 12.9, 13.1, 13.4, 13.7, 14.2, 14.5,
  15.1, 15.4, 15.7, 16, 16.8, 17.7, 18.6, 19.6, 21, 23,
];
const SOLIDS = [20, 26, 33, 49, 127, 250, 350, 500];
const AGES = [
  0.33, 0.4, 0.5, 0.65, 0.85, 1.2, 1.6, 3.2, 4.5, 6, 8.5, 12, 17, 33, 45, 62, 90, 130, 200, 650,
  4000, 14000,
];

const { values } = parseArgs({
  options: {
    out: { type: "string", default: new URL("../src/burnings.ts", import.meta.url).pathname },
  },
});

const tracks = SOLIDS.map((earths) => MASSES.map((jupiters) => trackAt(jupiters, earths, AGES)));
const rows = AGES.map((_, age) =>
  tracks.map((cored) =>
    listed(
      "",
      cored.map((track) => coded(track[age].inner)),
      6,
    ),
  ),
);
writeFileSync(
  values.out,
  `export const GIANT_COOLINGS = {
  from: ${HOTTEST},
  fine: ${FINE},
${listed("masses: ", MASSES, 2)}
${listed("solids: ", SOLIDS, 2)}
${listed("ages: ", AGES, 2)}
  heats: [
${rows.map((cored) => `    [\n${cored.join("\n")}\n    ],`).join("\n")}
  ],
};
`,
);
