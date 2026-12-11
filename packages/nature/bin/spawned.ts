import { spawn, spawnSync } from "node:child_process";
import { appendFileSync, closeSync, openSync } from "node:fs";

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
  { cwd, log, shown = false }: Asked,
): Promise<Ended> {
  if (stopping) {
    return new Promise(() => undefined);
  }
  const start = performance.now();
  const file = log === undefined ? null : openSync(log, "w");
  const out = file ?? "pipe";
  const child = spawn(command, args, { cwd, detached: true, stdio: ["ignore", out, out] });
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
