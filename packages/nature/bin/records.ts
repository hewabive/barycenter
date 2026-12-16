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

export interface Entry {
  digest: string;
  form: string;
}

export type Entries = Map<string, Entry>;

export interface Kept {
  passed: Passed;
  log: string;
}

export interface Standing {
  kept: Kept | null;
  line: string;
}

export const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
export const RECORDS = join(ROOT, ".records");
const KEPT = 10;
const SWEEPS_BEHIND = 10;
const UNKEYED = /^docs\/generated\/|\.md$/;
const ENDED = /: exit 0 after \d+ s\n$/;
const ACTIONS = / of GitHub Actions$/;
export const GOLDEN_PATH = "packages/nature/gate/golden.json";
export const EXAMPLES_PATH = "packages/nature/test/examples.json";

export function digestOf(bytes: Buffer | string): string {
  return createHash("sha1").update(bytes).digest("hex");
}

function said(args: string[]): string {
  return spawnSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 }).stdout;
}

function formOf(bytes: Buffer): string {
  try {
    const golden = JSON.parse(bytes.toString("utf8")) as Record<string, Record<string, unknown[]>>;
    const lengths = Object.values(golden).flatMap((rows) =>
      Object.values(rows).map((cells) => cells.length),
    );
    const sizes = [...new Set(lengths)].sort((one, two) => one - two);
    return `form ${digestOf(JSON.stringify([Object.keys(golden), sizes]))}`;
  } catch {
    return digestOf(bytes);
  }
}

export function entryOf(path: string, bytes: Buffer): Entry {
  const digest = digestOf(bytes);
  return { digest, form: path === GOLDEN_PATH ? formOf(bytes) : digest };
}

export function entriesNow(): Entries {
  const listed = said(["ls-files", "-z", "--cached", "--others", "--exclude-standard"]);
  const paths = [...new Set(listed.split("\0"))]
    .filter((path) => path !== "" && !UNKEYED.test(path))
    .filter((path) => existsSync(join(ROOT, path)));
  return new Map(paths.map((path) => [path, entryOf(path, readFileSync(join(ROOT, path)))]));
}

export function keyOf(entries: Entries, of: Kind = "gate", unkeyed: string[] = []): string {
  const lines = [...entries.keys()]
    .filter((path) => !unkeyed.includes(path))
    .sort()
    .map((path) => {
      const { digest, form } = entries.get(path) as Entry;
      return `${path} ${of === "check" ? form : digest}`;
    });
  return digestOf([`node ${process.version}`, ...lines].join("\n"));
}

export function keyNow(unkeyed: string[] = []): string {
  return keyOf(entriesNow(), "gate", unkeyed);
}

export function checkKeyNow(): string {
  return keyOf(entriesNow(), "check");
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

export function sweepsStanding(key: string): Standing {
  const kept = keptOf("sweeps", key);
  if (kept === null) {
    return { kept: null, line: `runs: their reach ${key} has no passing record` };
  }
  const behind = commitsSince(kept.passed.commit);
  if (behind === null || behind >= SWEEPS_BEHIND) {
    const why = behind === null ? "is not behind HEAD" : `is ${behind} commits back`;
    return { kept: null, line: `runs: the commit of their last pass ${why}` };
  }
  const at = kept.passed.at.slice(0, 16).replace("T", " ");
  return {
    kept,
    line: `skipped: their reach ${key} passed at ${at} UTC on ${kept.passed.commit.slice(0, 8)}, ${behind} commits back`,
  };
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
