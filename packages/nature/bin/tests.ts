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
    files: ["nitrogen", "orders", "probe", "real", "rings", "skeleton"],
  },
  { threads: 1, alone: 3, kept: 20, files: ["pairs"] },
  { threads: 1, alone: 3, kept: 20, files: ["coldworlds", "taken"] },
  {
    threads: 2,
    alone: 3,
    kept: 20,
    files: ["docs", "embryos", "ground", "redox", "taken-first", "turning"],
  },
  {
    threads: 1,
    kept: 200,
    files: [
      "heat",
      "interior",
      "meetings",
      "momentum",
      "moons",
      "nbody",
      "oxygen",
      "record",
      "solar",
      "stars",
      "strike",
      "stub",
      "trap",
    ],
  },
  {
    threads: 1,
    kept: 40,
    files: [
      "cold",
      "cores",
      "counts",
      "glare",
      "metals",
      "methane",
      "outflow",
      "runs",
      "rust",
      "stores",
    ],
  },
  {
    threads: 1,
    alone: 3,
    kept: 60,
    files: ["chains", "cloud", "figure", "past", "phases", "roche", "sky", "tides"],
  },
  { threads: 1, kept: 60, files: ["field", "relief"] },
  { threads: 1, kept: 150, files: ["dust", "locks", "nebula"] },
  { threads: 1, kept: 20, files: ["doomed", "ends", "field-young"] },
  { threads: 1, kept: 20, files: ["accretion", "regions"] },
  { threads: 1, kept: 20, files: ["dusty-cool", "dusty-young"] },
  { threads: 1, kept: 20, files: ["centres", "cooling", "detail", "nights"] },
  { threads: 1, kept: 20, files: ["ages", "reach"] },
  { threads: 1, kept: 20, files: ["feeding", "life", "satellites", "terrestrial"] },
  { threads: 1, kept: 20, files: ["carbon"] },
  { threads: 1, kept: 20, files: ["carbon-rest"] },
  { threads: 1, alone: 3, kept: 20, files: ["births", "boiling", "envelope", "temperate"] },
  { threads: 1, alone: 3, kept: 20, files: ["births-rest", "growing"] },
  { threads: 1, kept: 20, files: ["biota", "claimed", "encounters", "impacts", "wind"] },
  { threads: 1, kept: 20, files: ["drawn", "riding", "sharing", "viscous"] },
  { threads: 1, kept: 20, files: ["flight", "given", "spin", "stability", "trail"] },
  {
    threads: 1,
    kept: 30,
    files: [
      "architecture",
      "bands",
      "burning",
      "disks",
      "leans",
      "mix",
      "rain",
      "section",
      "shell",
      "solids",
      "strains",
      "world",
    ],
  },
  { threads: 1, alone: 3, kept: 8, files: ["alike"] },
  { threads: 1, alone: 3, kept: 8, files: ["alike-rest"] },
  { threads: 1, alone: 3, kept: 20, files: ["dusty", "wrecks"] },
  { threads: 1, alone: 3, kept: 20, files: ["wrecks-rest"] },
  { threads: 1, kept: 20, files: ["glacials", "infall", "steam"] },
  { threads: 1, alone: 3, kept: 20, files: ["taken-rest", "taken-spins"] },
  { threads: 1, alone: 3, kept: 20, files: ["past-rest"] },
  { threads: 1, alone: 3, kept: 8, files: ["regions-feeds"] },
  { threads: 1, alone: 3, kept: 8, files: ["days", "water"] },
  { threads: 1, kept: 20, files: ["glacials-edge"] },
  { threads: 1, alone: 3, kept: 20, files: ["cradles"] },
  { threads: 1, alone: 3, kept: 20, files: ["cradles-rest"] },
  { threads: 1, alone: 3, kept: 20, files: ["taken-second"] },
  { threads: 1, alone: 3, kept: 20, files: ["taken-third"] },
  { threads: 1, alone: 3, kept: 20, files: ["wrecks-second"] },
  { threads: 1, kept: 20, files: ["reach-disks"] },
  { threads: 1, kept: 20, files: ["reach-stars"] },
  { threads: 1, alone: 3, kept: 60, files: ["iceball"] },
  { threads: 1, alone: 3, kept: 8, files: ["forming"] },
  { threads: 1, kept: 40, files: ["consistency"] },
  { threads: 1, kept: 20, files: ["layouts"] },
  {
    threads: 1,
    kept: 30,
    cheap: true,
    files: [
      "aims",
      "asked",
      "braking",
      "card",
      "carried",
      "even",
      "gate",
      "lid",
      "lives",
      "named",
      "pushed",
      "resumed",
      "rows",
      "score",
      "seabed",
      "secular",
      "standing",
      "transfer",
      "watching",
      "watercaps",
      "winds",
      "yardstick",
    ],
  },
];

export const GROUPS_AT_ONCE = 7;

export const STAYING: string[] = [
  "coldworlds",
  "cradles",
  "field",
  "heat",
  "interior",
  "moons",
  "nbody",
  "orders",
  "pairs",
  "past",
  "record",
  "relief",
  "rings",
  "taken",
  "taken-first",
  "turning",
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
