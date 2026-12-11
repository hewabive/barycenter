import { type ChildProcess, spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { TESTED } from "./tested.ts";

export interface Group {
  threads: number;
  kept: number;
  files: string[];
}

export const GROUPS: Group[] = [
  {
    threads: 2,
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
      "consistency",
      "envelope",
      "heat",
      "iceball",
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
    kept: 20,
    files: [
      "biota",
      "card",
      "flight",
      "nitrogen",
      "real",
      "relief",
      "rings",
      "rows",
      "steam",
      "water",
    ],
  },
  {
    threads: 1,
    kept: 20,
    files: [
      "carbon",
      "cloud",
      "counts",
      "figure",
      "life",
      "nights",
      "pairs",
      "past",
      "phases",
      "sharing",
      "sky",
      "stability",
      "tides",
    ],
  },
  { threads: 1, kept: 20, files: ["field", "reach"] },
  {
    threads: 1,
    kept: 20,
    files: [
      "ages",
      "architecture",
      "bands",
      "cold",
      "cores",
      "detail",
      "disks",
      "encounters",
      "gate",
      "impacts",
      "infall",
      "metals",
      "methane",
      "moons",
      "outflow",
      "probe",
      "rain",
      "remade",
      "roche",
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
  "mix",
  "pairs",
  "record",
  "rings",
  "world",
];

const PACKAGE = fileURLToPath(new URL("..", import.meta.url));
const ENDING = ".test.ts";

export interface Ran {
  files: string[];
  code: number;
  seconds: number;
}

export function testsFound(): string[] {
  return readdirSync(new URL("../test/", import.meta.url))
    .filter((file) => file.endsWith(ENDING))
    .map((file) => file.slice(0, -ENDING.length));
}

export function groupsFound(): Group[] {
  const found = testsFound();
  const named = GROUPS.flatMap(({ files }) => files);
  const gone = [...named, ...SLOW].filter((name) => !found.includes(name));
  if (gone.length > 0) {
    throw new Error(`bin/tests.ts names tests that are gone: ${gone.join(", ")}.`);
  }
  const unnamed = found.filter((name) => !named.includes(name));
  return GROUPS.map((group, at) =>
    at === GROUPS.length - 1 ? { ...group, files: [...group.files, ...unnamed] } : group,
  );
}

const running: ChildProcess[] = [];

export function stopGroups(): void {
  for (const child of running) {
    child.kill("SIGKILL");
  }
}

export function groupRan({ threads, kept, files }: Group, flags: string[]): Promise<Ran> {
  const start = performance.now();
  const child = spawn(
    process.execPath,
    [
      "--test",
      "--test-isolation=none",
      "--heap-growing-percent=30",
      ...TESTED,
      ...flags,
      ...files.map((name) => `test/${name}${ENDING}`),
    ],
    {
      cwd: PACKAGE,
      env: { ...process.env, SPREAD_THREADS: String(threads), SYSTEMS_KEPT: String(kept) },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  running.push(child);
  const told: Buffer[] = [];
  child.stdout.on("data", (chunk: Buffer) => told.push(chunk));
  child.stderr.on("data", (chunk: Buffer) => told.push(chunk));
  return new Promise((done, fail) => {
    child.on("error", fail);
    child.on("close", (code) => {
      process.stdout.write(Buffer.concat(told));
      done({ files, code: code ?? 1, seconds: (performance.now() - start) / 1000 });
    });
  });
}

export function ranLine({ files, code, seconds }: Ran): string {
  const told = code === 0 ? "passed" : "failed";
  return `${told} in ${seconds.toFixed(0)} s: ${files.join(" ")}`;
}

if (import.meta.main) {
  for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.on(signal, () => {
      stopGroups();
      process.exit(1);
    });
  }
  const ran = await Promise.all(
    groupsFound().map((group) => groupRan(group, process.argv.slice(2))),
  );
  for (const one of ran) {
    process.stdout.write(`${ranLine(one)}\n`);
  }
  process.exitCode = ran.every(({ code }) => code === 0) ? 0 : 1;
}
