import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { STEAL_VOID } from "./machine.ts";

export type Kind = "check" | "gate" | "sweeps";

export interface Passed {
  kind: Kind;
  key: string;
  command: string;
  commit: string;
  at: string;
  seconds: number;
  groups?: Record<string, number>;
  steal?: number;
}

export type Timing = Pick<Passed, "groups" | "steal">;

export interface Kept {
  passed: Passed;
  log: string;
}

export const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
export const RECORDS = join(ROOT, ".records");
const KEPT = 10;
const UNKEYED = /^docs\/generated\/|\.md$/;
const ENDED = /: exit 0 after \d+ s\n$/;
const ACTIONS = / of GitHub Actions$/;

export function digestOf(bytes: Buffer | string): string {
  return createHash("sha1").update(bytes).digest("hex");
}

function said(args: string[]): string {
  return spawnSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 }).stdout;
}

export function keyNow(unkeyed: string[] = []): string {
  const listed = said(["ls-files", "-z", "--cached", "--others", "--exclude-standard"]);
  const paths = [...new Set(listed.split("\0"))]
    .filter((path) => path !== "" && !UNKEYED.test(path) && !unkeyed.includes(path))
    .filter((path) => existsSync(join(ROOT, path)))
    .sort();
  const lines = paths.map((path) => `${path} ${digestOf(readFileSync(join(ROOT, path)))}`);
  return digestOf([`node ${process.version}`, ...lines].join("\n"));
}

export function commitNow(): string {
  return said(["rev-parse", "HEAD"]).trim();
}

export function commitsSince(commit: string): number | null {
  const { status, stdout } = spawnSync("git", ["rev-list", "--count", `${commit}..HEAD`], {
    cwd: ROOT,
    encoding: "utf8",
  });
  return status === 0 ? Number(stdout.trim()) : null;
}

function fileOf(kind: Kind, key: string, ending: "json" | "log"): string {
  return join(RECORDS, `${kind}-${key}.${ending}`);
}

function pruned(kind: Kind): void {
  const kept = readdirSync(RECORDS)
    .filter((name) => name.startsWith(`${kind}-`) && name.endsWith(".json"))
    .map((name) => ({ name, time: statSync(join(RECORDS, name)).mtimeMs }))
    .sort((one, two) => two.time - one.time);
  for (const { name } of kept.slice(KEPT)) {
    rmSync(join(RECORDS, name), { force: true });
    rmSync(join(RECORDS, name.replace(/\.json$/, ".log")), { force: true });
  }
}

export function recorded(
  kind: Kind,
  key: string,
  command: string,
  seconds: number,
  log: string,
  commit: string = commitNow(),
  timing: Timing = {},
): void {
  mkdirSync(RECORDS, { recursive: true });
  const ended = `${command}: exit 0 after ${seconds.toFixed(0)} s`;
  writeFileSync(fileOf(kind, key, "log"), `${log.trimEnd()}\n${ended}\n`);
  const passed: Passed = {
    kind,
    key,
    command,
    commit,
    at: new Date().toISOString(),
    seconds,
    ...timing,
  };
  writeFileSync(fileOf(kind, key, "json"), `${JSON.stringify(passed, null, 2)}\n`);
  pruned(kind);
}

export function keptOf(kind: Kind, key: string): Kept | null {
  const [json, log] = [fileOf(kind, key, "json"), fileOf(kind, key, "log")];
  if (!existsSync(json) || !existsSync(log)) {
    return null;
  }
  const text = readFileSync(log, "utf8");
  try {
    const passed = JSON.parse(readFileSync(json, "utf8")) as Passed;
    return passed.kind === kind && passed.key === key && ENDED.test(text)
      ? { passed, log: text }
      : null;
  } catch {
    return null;
  }
}

export function fromActions({ command }: Passed): boolean {
  return ACTIONS.test(command);
}

export function lastTimedOf(kind: Kind): Passed | null {
  if (!existsSync(RECORDS)) {
    return null;
  }
  const found = readdirSync(RECORDS)
    .filter((name) => name.startsWith(`${kind}-`) && name.endsWith(".json"))
    .flatMap((name) => {
      try {
        return [JSON.parse(readFileSync(join(RECORDS, name), "utf8")) as Passed];
      } catch {
        return [];
      }
    })
    .filter(
      (passed) =>
        passed.kind === kind &&
        passed.groups !== undefined &&
        passed.steal !== undefined &&
        passed.steal <= STEAL_VOID &&
        !fromActions(passed),
    )
    .sort((one, two) => two.at.localeCompare(one.at));
  return found[0] ?? null;
}

export function recordLine(kind: Kind, key: string, unchanged: boolean): string {
  return unchanged
    ? `${kind} recorded for pnpm verify as ${key.slice(0, 8)} in .records`
    : `${kind} not recorded: the tree changed while it ran`;
}
