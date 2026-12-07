import { spawn, spawnSync } from "node:child_process";
import { appendFileSync, closeSync, openSync } from "node:fs";

export interface Ended {
  code: number;
  seconds: number;
  told: Buffer;
}

interface Asked {
  cwd: string;
  log?: string;
}

interface Seen {
  pid: number;
  parent: number;
  group: number;
}

const GRACE = 5000;
const STOPPED = 130;
const leaders = new Set<number>();
const open = new Set<Promise<void>>();
let stopping = false;

export function ran(command: string, args: string[], { cwd, log }: Asked): Promise<Ended> {
  if (stopping) {
    return new Promise(() => undefined);
  }
  const start = performance.now();
  const file = log === undefined ? null : openSync(log, "w");
  const out = file ?? "pipe";
  const child = spawn(command, args, { cwd, detached: true, stdio: ["ignore", out, out] });
  if (child.pid !== undefined) {
    leaders.add(child.pid);
  }
  const told: Buffer[] = [];
  child.stdout?.on("data", (chunk: Buffer) => told.push(chunk));
  child.stderr?.on("data", (chunk: Buffer) => told.push(chunk));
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
      if (child.pid !== undefined) {
        leaders.delete(child.pid);
      }
      const seconds = (performance.now() - start) / 1000;
      if (file !== null && log !== undefined) {
        closeSync(file);
        const line = `${[command, ...args].join(" ")}: exit ${code} after ${seconds.toFixed(0)} s`;
        appendFileSync(log, `\n${line}\n`);
      }
      if (!stopping) {
        done({ code, seconds, told: Buffer.concat(told) });
      }
    };
    child.on("error", () => end(127));
    child.on("close", (code, signal) => end(code ?? (signal === null ? 1 : 128)));
  });
}

function seenNow(): Seen[] {
  const { stdout } = spawnSync("ps", ["-eo", "pid=,ppid=,pgid="], { encoding: "utf8" });
  return stdout.split("\n").flatMap((line) => {
    const [pid, parent, group] = line.trim().split(/\s+/).map(Number);
    return pid > 0 && parent >= 0 && group > 0 ? [{ pid, parent, group }] : [];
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
