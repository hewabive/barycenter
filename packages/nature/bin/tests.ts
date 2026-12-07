import { type ChildProcess, spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

interface Group {
  threads: number;
  kept: number;
  files: string[];
}

const GROUPS: Group[] = [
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
  { threads: 1, kept: 20, files: ["field"] },
  {
    threads: 1,
    kept: 20,
    files: [
      "ages",
      "architecture",
      "bands",
      "cores",
      "detail",
      "disks",
      "encounters",
      "gate",
      "hybrid",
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

const PACKAGE = fileURLToPath(new URL("..", import.meta.url));
const ENDING = ".test.ts";

interface Ran {
  files: string[];
  code: number;
  seconds: number;
}

const found = readdirSync(new URL("../test/", import.meta.url))
  .filter((file) => file.endsWith(ENDING))
  .map((file) => file.slice(0, -ENDING.length));
const named = GROUPS.flatMap(({ files }) => files);
const gone = named.filter((name) => !found.includes(name));
if (gone.length > 0) {
  throw new Error(`bin/tests.ts names tests that are gone: ${gone.join(", ")}.`);
}
const unnamed = found.filter((name) => !named.includes(name));
const groups = GROUPS.map((group, at) =>
  at === GROUPS.length - 1 ? { ...group, files: [...group.files, ...unnamed] } : group,
);

const running: ChildProcess[] = [];
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    for (const child of running) {
      child.kill("SIGKILL");
    }
    process.exit(1);
  });
}

function run({ threads, kept, files }: Group): Promise<Ran> {
  const start = performance.now();
  const child = spawn(
    process.execPath,
    [
      "--test",
      "--test-isolation=none",
      "--heap-growing-percent=30",
      ...process.argv.slice(2),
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

const ran = await Promise.all(groups.map(run));
for (const { files, code, seconds } of ran) {
  const told = code === 0 ? "passed" : "failed";
  process.stdout.write(`${told} in ${seconds.toFixed(0)} s: ${files.join(" ")}\n`);
}
process.exitCode = ran.every(({ code }) => code === 0) ? 0 : 1;
