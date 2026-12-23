import { fileURLToPath } from "node:url";
import {
  filesFound,
  type Group,
  groupRan,
  groupsNamed,
  type Ran,
  ran,
  ranLine,
  stopGroups,
} from "./spawned.ts";

export interface Step {
  name: string;
  args: string[];
}

export const GROUPS: Group[] = [
  {
    threads: 2,
    alone: 3,
    kept: 50,
    files: [
      "births",
      "docs",
      "embryos",
      "forming",
      "glare",
      "ground",
      "interior",
      "nbody",
      "nebula",
      "orders",
      "redox",
      "world",
    ],
  },
  { threads: 1, kept: 300, files: ["centres", "drawn", "mix", "stars"] },
  {
    threads: 1,
    kept: 200,
    files: [
      "boiling",
      "consistency",
      "envelope",
      "heat",
      "layouts",
      "momentum",
      "oxygen",
      "record",
      "solar",
      "strike",
      "stub",
      "trap",
    ],
  },
  {
    threads: 1,
    alone: 3,
    kept: 20,
    files: [
      "card",
      "flight",
      "moons",
      "nitrogen",
      "past",
      "real",
      "relief",
      "rings",
      "rows",
      "skeleton",
      "steam",
    ],
  },
  {
    threads: 1,
    alone: 3,
    kept: 20,
    files: [
      "chains",
      "cloud",
      "counts",
      "figure",
      "iceball",
      "life",
      "nights",
      "pairs",
      "phases",
      "sharing",
      "sky",
      "tides",
    ],
  },
  { threads: 1, kept: 20, files: ["carbon", "field", "reach", "stability", "water"] },
  {
    threads: 1,
    kept: 20,
    files: [
      "ages",
      "architecture",
      "bands",
      "biota",
      "cold",
      "cooling",
      "cores",
      "detail",
      "disks",
      "encounters",
      "gate",
      "impacts",
      "infall",
      "metals",
      "methane",
      "outflow",
      "picked",
      "probe",
      "rain",
      "remade",
      "roche",
      "rust",
      "section",
      "solids",
      "spin",
      "stores",
      "temperate",
      "transfer",
      "viscous",
      "wind",
    ],
  },
];

export const SLOW: string[] = [
  "ages",
  "centres",
  "consistency",
  "drawn",
  "field",
  "iceball",
  "mix",
  "pairs",
  "past",
  "record",
  "rings",
  "world",
];

export const STAYING: string[] = [
  "births",
  "centres",
  "consistency",
  "drawn",
  "heat",
  "interior",
  "mix",
  "moons",
  "nbody",
  "orders",
  "pairs",
  "past",
  "record",
  "rings",
  "stars",
  "world",
];

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
export const ENDING = ".test.ts";
export const HELD = ["--heap-growing-percent=30"];
export const DOCS: Step = { name: "docs", args: ["run", "docs"] };

export function testsFound(): string[] {
  return filesFound(ENDING);
}

export function groupsFound(): Group[] {
  return groupsNamed(GROUPS, ENDING, SLOW);
}

export function testsRan(group: Group, flags: string[] = []): Promise<Ran> {
  return groupRan(group, ENDING, [...HELD, ...flags]);
}

export async function stepRan({ name, args }: Step): Promise<Ran> {
  const { code, seconds, told } = await ran("pnpm", args, { cwd: ROOT });
  process.stdout.write(told);
  return { files: [name], code, seconds, told };
}

if (import.meta.main) {
  for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.on(signal, () => {
      stopGroups();
      process.exit(1);
    });
  }
  const ended = await Promise.all(
    groupsFound().map((group) => testsRan(group, process.argv.slice(2))),
  );
  for (const one of ended) {
    process.stdout.write(`${ranLine(one)}\n`);
  }
  process.exitCode = ended.every(({ code }) => code === 0) ? 0 : 1;
}
