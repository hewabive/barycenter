import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { measured, type Share, shareLine } from "./machine.ts";
import { RECORDS, ROOT } from "./records.ts";

export interface Probe {
  seconds: number;
  runs: number[];
  spread: number;
  share: Share | null;
}

export const PROBED = "63744cc8a365cb17b7f3e7f8e720087d283011e3";
export const PROBE_SEEDS = [
  38, 41, 67, 68, 70, 75, 97, 113, 141, 204, 217, 218, 221, 235, 236, 238, 239, 255, 264, 285,
];
export const PROBE_RUNS = 3;
const PROBED_FILES = ["packages/nature/src", "packages/nature/package.json"];
const CACHE = join(RECORDS, "probe");
const ENTRY = "packages/nature/src/index.ts";

function said(command: string, args: string[]): void {
  const { status, stderr } = spawnSync(command, args, { cwd: ROOT, encoding: "utf8" });
  if (status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed: ${stderr.trim()}`);
  }
}

export function probedEntry(): string {
  const kept = join(CACHE, PROBED);
  if (!existsSync(join(kept, ENTRY))) {
    mkdirSync(CACHE, { recursive: true });
    const scratch = mkdtempSync(join(CACHE, "taking-"));
    try {
      const archive = join(scratch, "probed.tar");
      said("git", ["archive", "--format=tar", `--output=${archive}`, PROBED, ...PROBED_FILES]);
      const tree = join(scratch, "tree");
      mkdirSync(tree);
      said("tar", ["-xf", archive, "-C", tree]);
      rmSync(kept, { recursive: true, force: true });
      renameSync(tree, kept);
    } finally {
      rmSync(scratch, { recursive: true, force: true });
    }
  }
  return join(kept, ENTRY);
}

function ranOnce(entry: string): Promise<number> {
  return new Promise((done, fail) => {
    const child = spawn(process.execPath, [import.meta.filename, "--work", entry], {
      cwd: ROOT,
      stdio: ["ignore", "pipe", "inherit"],
    });
    const chunks: Buffer[] = [];
    child.stdout.on("data", (chunk: Buffer) => chunks.push(chunk));
    child.on("error", fail);
    child.on("close", (code) => {
      const seconds = Number(Buffer.concat(chunks).toString().trim());
      if (code === 0 && seconds > 0) {
        done(seconds);
      } else {
        fail(new Error(`A run of the probe stopped with code ${code}.`));
      }
    });
  });
}

export async function probed(runs = PROBE_RUNS): Promise<Probe> {
  const entry = probedEntry();
  const { value, share } = await measured(1, async () => {
    const times: number[] = [];
    for (let run = 0; run < runs; run += 1) {
      times.push(await ranOnce(entry));
    }
    return times;
  });
  const least = Math.min(...value);
  return { seconds: least, runs: value, spread: (Math.max(...value) - least) / least, share };
}

export function probeLine({ seconds, runs, spread, share }: Probe): string {
  return (
    `${seconds.toFixed(3)} s, the least of ${runs.length} runs ` +
    `(${runs.map((one) => one.toFixed(3)).join(" ")}), spread ${(100 * spread).toFixed(1)} %; ` +
    shareLine(share)
  );
}

export function inProbes(seconds: number, probe: number | null): string {
  return probe === null || !(probe > 0) ? "" : (seconds / probe).toFixed(1);
}

async function work(entry: string): Promise<void> {
  const { sketchSystem } = (await import(pathToFileURL(entry).href)) as {
    sketchSystem: (seed: number, plan: { star: null }) => unknown;
  };
  const start = performance.now();
  for (const seed of PROBE_SEEDS) {
    sketchSystem(seed, { star: null });
  }
  process.stdout.write(`${((performance.now() - start) / 1000).toFixed(4)}\n`);
}

if (import.meta.main) {
  const { values } = parseArgs({
    options: {
      work: { type: "string" },
      runs: { type: "string", default: String(PROBE_RUNS) },
    },
  });
  if (values.work !== undefined) {
    await work(values.work);
  } else {
    const runs = Number(values.runs);
    if (!(Number.isInteger(runs) && runs >= 1)) {
      throw new Error("Use --runs with a whole number of 1 or more.");
    }
    process.stdout.write(
      `the sketches of seeds ${PROBE_SEEDS.join(" ")} by nature src of ${PROBED.slice(0, 7)}, ` +
        `a fresh process each run\n`,
    );
    process.stdout.write(`probe: ${probeLine(await probed(runs))}\n`);
  }
}
