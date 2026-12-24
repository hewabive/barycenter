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
    kept: 60,
    files: [
      "births",
      "docs",
      "embryos",
      "forming",
      "glare",
      "ground",
      "interior",
      "nbody",
      "orders",
      "redox",
      "world",
    ],
  },
  { threads: 1, kept: 330, files: ["centres", "drawn", "mix", "stars"] },
  {
    threads: 1,
    kept: 200,
    files: [
      "boiling",
      "consistency",
      "envelope",
      "given",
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
    kept: 40,
    files: ["card", "moons", "nitrogen", "past", "real", "rings", "rows", "skeleton"],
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
      "nebula",
      "nights",
      "pairs",
      "phases",
      "sharing",
      "sky",
      "tides",
    ],
  },
  { threads: 1, kept: 20, files: ["field", "reach", "stability", "viscous", "water"] },
  {
    threads: 1,
    kept: 30,
    files: [
      "ages",
      "architecture",
      "bands",
      "cold",
      "cores",
      "disks",
      "encounters",
      "flight",
      "gate",
      "impacts",
      "leans",
      "metals",
      "methane",
      "outflow",
      "picked",
      "rain",
      "relief",
      "roche",
      "runs",
      "score",
      "section",
      "shell",
      "solids",
      "spin",
      "steam",
      "stores",
      "strains",
      "temperate",
      "transfer",
      "wind",
    ],
  },
  {
    threads: 1,
    kept: 20,
    files: ["biota", "burning", "carbon", "cooling", "detail", "infall", "probe", "rust"],
  },
];

export const GROUPS_AT_ONCE = 7;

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
  return groupsNamed(GROUPS, ENDING, STAYING);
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
