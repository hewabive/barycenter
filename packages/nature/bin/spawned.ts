import { type ChildProcess, spawn, spawnSync } from "node:child_process";
import { appendFileSync, closeSync, openSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { guardedEnv, TESTED } from "./tested.ts";

export interface Group {
  threads: number;
  alone?: number;
  kept: number;
  cheap?: boolean;
  files: string[];
}

export interface Ran {
  files: string[];
  code: number;
  seconds: number;
  told: Buffer;
}

export interface Ended {
  code: number;
  seconds: number;
  peak: number;
  told: Buffer;
}

interface Asked {
  cwd: string;
  log?: string;
  shown?: boolean;
  env?: NodeJS.ProcessEnv;
}

interface Seen {
  pid: number;
  parent: number;
  group: number;
  resident: number;
}

const GRACE = 5000;
const STOPPED = 130;
const SAMPLED = 2000;
const KIBIBYTES = 1024;
const leaders = new Set<number>();
const peaks = new Map<number, number>();
const open = new Set<Promise<void>>();
let stopping = false;
let sampler: NodeJS.Timeout | null = null;

function sampled(): void {
  const seen = seenNow();
  for (const leader of leaders) {
    const resident = treeOf([leader], seen).reduce((sum, { resident }) => sum + resident, 0);
    peaks.set(leader, Math.max(peaks.get(leader) ?? 0, resident));
  }
}

export function ran(
  command: string,
  args: string[],
  { cwd, log, shown = false, env = process.env }: Asked,
): Promise<Ended> {
  if (stopping) {
    return new Promise(() => undefined);
  }
  const start = performance.now();
  const file = log === undefined ? null : openSync(log, "w");
  const out = file ?? "pipe";
  const child = spawn(command, args, { cwd, env, detached: true, stdio: ["ignore", out, out] });
  if (child.pid !== undefined) {
    leaders.add(child.pid);
    sampler ??= setInterval(sampled, SAMPLED).unref();
  }
  const told: Buffer[] = [];
  const heard = (chunk: Buffer) => {
    told.push(chunk);
    if (shown) {
      process.stdout.write(chunk);
    }
  };
  child.stdout?.on("data", heard);
  child.stderr?.on("data", heard);
  let settled = false;
  let exited: () => void = () => undefined;
  const exit = new Promise<void>((done) => {
    exited = done;
  });
  open.add(exit);
  return new Promise<Ended>((done) => {
    const end = (code: number) => {
      if (settled) {
        return;
      }
      settled = true;
      open.delete(exit);
      exited();
      const peak = child.pid === undefined ? 0 : (peaks.get(child.pid) ?? 0) / KIBIBYTES;
      if (child.pid !== undefined) {
        leaders.delete(child.pid);
        peaks.delete(child.pid);
      }
      if (leaders.size === 0 && sampler !== null) {
        clearInterval(sampler);
        sampler = null;
      }
      const seconds = (performance.now() - start) / 1000;
      if (file !== null && log !== undefined) {
        closeSync(file);
        const line = `${[command, ...args].join(" ")}: exit ${code} after ${seconds.toFixed(0)} s`;
        appendFileSync(log, `\n${line}\n`);
      }
      if (!stopping) {
        done({ code, seconds, peak, told: Buffer.concat(told) });
      }
    };
    child.on("error", () => end(127));
    child.on("close", (code, signal) => end(code ?? (signal === null ? 1 : 128)));
  });
}

function seenNow(): Seen[] {
  const { stdout } = spawnSync("ps", ["-eo", "pid=,ppid=,pgid=,rss="], { encoding: "utf8" });
  return stdout.split("\n").flatMap((line) => {
    const [pid, parent, group, resident] = line.trim().split(/\s+/).map(Number);
    return pid > 0 && parent >= 0 && group > 0
      ? [{ pid, parent, group, resident: resident || 0 }]
      : [];
  });
}

function treeOf(roots: Iterable<number>, seen: Seen[]): Seen[] {
  const found = new Set(roots);
  for (let grown = true; grown; ) {
    grown = false;
    for (const { pid, parent } of seen) {
      if (!found.has(pid) && found.has(parent)) {
        found.add(pid);
        grown = true;
      }
    }
  }
  return seen.filter(({ pid }) => found.has(pid));
}

function signalled(tree: Seen[], signal: NodeJS.Signals, own: number): void {
  const groups = new Set(tree.map(({ group }) => group).filter((group) => group !== own));
  for (const id of [...[...groups].map((group) => -group), ...tree.map(({ pid }) => pid)]) {
    try {
      process.kill(id, signal);
    } catch {}
  }
}

async function stopAll(): Promise<void> {
  const seen = seenNow();
  const own = seen.find(({ pid }) => pid === process.pid)?.group ?? process.pid;
  const tree = treeOf(leaders, seen);
  signalled(tree, "SIGTERM", own);
  await Promise.race([Promise.all(open), new Promise((done) => setTimeout(done, GRACE).unref())]);
  const left = seenNow();
  const alive = new Set(left.map(({ pid }) => pid));
  const kept = tree.filter(({ pid }) => alive.has(pid));
  signalled(
    [...kept, ...treeOf([...leaders, ...kept.map(({ pid }) => pid)], left)],
    "SIGKILL",
    own,
  );
}

export function stopOnSignals(said: string, also: () => void = () => undefined): void {
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
    process.on(signal, () => {
      if (stopping) {
        return;
      }
      stopping = true;
      also();
      void stopAll().then(() => {
        process.stdout.write(`${said}\n`);
        process.exit(STOPPED);
      });
    });
  }
}

const PACKAGE = fileURLToPath(new URL("..", import.meta.url));
const grouped: ChildProcess[] = [];

export function filesFound(ending: string): string[] {
  return readdirSync(new URL("../test/", import.meta.url))
    .filter((file) => file.endsWith(ending))
    .map((file) => file.slice(0, -ending.length));
}

export function groupsNamed(groups: Group[], ending: string, also: string[] = []): Group[] {
  const found = filesFound(ending);
  const named = groups.flatMap(({ files }) => files);
  const gone = [...named, ...also].filter((name) => !found.includes(name));
  if (gone.length > 0) {
    throw new Error(`Groups name files test/<name>${ending} that are gone: ${gone.join(", ")}.`);
  }
  const unnamed = found.filter((name) => !named.includes(name));
  return groups.map((group, at) =>
    at === groups.length - 1 ? { ...group, files: [...group.files, ...unnamed] } : group,
  );
}

export function stopGroups(): void {
  for (const child of grouped) {
    child.kill("SIGKILL");
  }
}

export function groupRan(
  { threads, kept, files }: Group,
  ending: string,
  flags: string[],
  guard: NodeJS.ProcessEnv = {},
): Promise<Ran> {
  const start = performance.now();
  const child = spawn(
    process.execPath,
    [
      "--test",
      "--test-isolation=none",
      ...TESTED,
      ...flags,
      ...files.map((name) => `test/${name}${ending}`),
    ],
    {
      cwd: PACKAGE,
      env: guardedEnv({
        ...process.env,
        ...guard,
        SPREAD_THREADS: String(threads),
        SYSTEMS_KEPT: String(kept),
      }),
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  grouped.push(child);
  const chunks: Buffer[] = [];
  child.stdout.on("data", (chunk: Buffer) => chunks.push(chunk));
  child.stderr.on("data", (chunk: Buffer) => chunks.push(chunk));
  return new Promise((done, fail) => {
    child.on("error", fail);
    child.on("close", (code) => {
      const told = Buffer.concat(chunks);
      process.stdout.write(told);
      done({ files, code: code ?? 1, seconds: (performance.now() - start) / 1000, told });
    });
  });
}

export function ranLine({ files, code, seconds }: Ran): string {
  const told = code === 0 ? "passed" : "failed";
  return `${told} in ${seconds.toFixed(0)} s: ${files.join(" ")}`;
}
