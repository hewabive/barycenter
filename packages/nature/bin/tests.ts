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
    threads: 1,
    alone: 3,
    kept: 40,
    files: ["card", "nitrogen", "orders", "pairs", "real", "rings", "rows", "skeleton"],
  },
  { threads: 1, kept: 20, files: ["iceball"] },
  { threads: 1, kept: 330, files: ["centres", "drawn", "mix", "stars"] },
  {
    threads: 2,
    alone: 3,
    kept: 60,
    files: ["docs", "embryos", "glare", "ground", "nbody", "redox", "world"],
  },
  {
    threads: 1,
    kept: 200,
    files: [
      "consistency",
      "heat",
      "momentum",
      "oxygen",
      "record",
      "solar",
      "strike",
      "stub",
      "trap",
    ],
  },
  { threads: 1, kept: 20, files: ["ages", "cold", "cores", "metals", "methane", "steam"] },
  {
    threads: 1,
    kept: 20,
    files: ["births", "chains", "cloud", "figure", "life", "nebula", "phases", "sky", "tides"],
  },
  { threads: 1, kept: 40, files: ["given", "interior", "moons", "past"] },
  { threads: 1, kept: 20, files: ["biota", "probe"] },
  { threads: 1, kept: 20, files: ["burning", "carbon", "cooling"] },
  { threads: 1, kept: 20, files: ["field", "reach", "stability", "viscous", "water"] },
  {
    threads: 1,
    kept: 30,
    files: [
      "architecture",
      "bands",
      "boiling",
      "counts",
      "detail",
      "disks",
      "encounters",
      "envelope",
      "flight",
      "forming",
      "gate",
      "impacts",
      "infall",
      "layouts",
      "leans",
      "nights",
      "outflow",
      "picked",
      "rain",
      "relief",
      "roche",
      "runs",
      "rust",
      "score",
      "section",
      "sharing",
      "shell",
      "solids",
      "spin",
      "stores",
      "strains",
      "temperate",
      "transfer",
      "wind",
    ],
  },
];

export const GROUPS_AT_ONCE = 7;

export const STAYING: string[] = [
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
