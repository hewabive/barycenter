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

export interface Passed {
  kind: string;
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

export interface Standing {
  kept: Kept | null;
  line: string;
}

export const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
export const RECORDS = join(ROOT, ".records");
const KEPT = 10;
const SWEEPS_BEHIND = 10;
const ENDED = /: exit 0 after \d+ s\n$/;
const GROUP_PASSED = /passed in \d+ s: ([\w -]+)$/gm;
const GROUP_FAILED = /failed in \d+ s: /;
const GATE_GROUP = /^(\S+): \d+ rows, \d+ bounds, (\d+) moves, (\d+) out of bounds$/;
const GATE_TIMED = /^time: [\d.]+ s for \d+ systems$/m;
const GATE_STEPPED = /^steps: \d+ rows at details 1 and \d+, \d+ apart, 0 gaps beyond those held$/m;
const GATE_ACCEPTED = /^accepted: \d+ moves$/m;
const ACTIONS = / of GitHub Actions$/;
export const GOLDEN_PATH = "packages/nature/gate/golden.json";
export const EXAMPLES_PATH = "packages/nature/test/examples.json";

export function digestOf(bytes: Buffer | string): string {
  return createHash("sha1").update(bytes).digest("hex");
}

function said(args: string[]): string {
  return spawnSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 }).stdout;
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

function fileOf(kind: string, key: string, ending: "json" | "log"): string {
  return join(RECORDS, `${kind}-${key}.${ending}`);
}

function pruned(kind: string): void {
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
  kind: string,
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

export function keptOf(kind: string, key: string): Kept | null {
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
  const at = dated(kept.passed.at);
  return {
    kept,
    line: `skipped: their reach ${key} passed at ${at} UTC on ${kept.passed.commit.slice(0, 8)}, ${behind} commits back`,
  };
}

function dated(at: string): string {
  return at.slice(0, 16).replace("T", " ");
}

function reusedLine({ passed }: Kept): string {
  return `reused: ${passed.command} passed on its key ${passed.key.slice(0, 8)} at ${dated(passed.at)} UTC, ${passed.seconds.toFixed(0)} s`;
}

function standingOf(kind: string, key: string, held: (log: string) => boolean): Standing {
  const kept = keptOf(kind, key);
  if (kept === null) {
    return { kept: null, line: `runs: its key ${key.slice(0, 8)} has no passing record` };
  }
  return held(kept.log)
    ? { kept, line: reusedLine(kept) }
    : { kept: null, line: `runs: its record ${key.slice(0, 8)} has a log that does not hold` };
}

export function checkHeld(log: string, passes: string[]): boolean {
  const passed = new Set(
    [...log.matchAll(GROUP_PASSED)].flatMap(([, files]) => files.trim().split(" ")),
  );
  return !GROUP_FAILED.test(log) && passes.every((name) => passed.has(name));
}

export function checkStanding(name: string, key: string, passes: string[]): Standing {
  return standingOf(name, key, (log) => checkHeld(log, passes));
}

export function gateHeld(log: string): boolean {
  const groups = log.split("\n").flatMap((line) => {
    const found = GATE_GROUP.exec(line);
    return found === null ? [] : [{ moves: Number(found[2]), out: Number(found[3]) }];
  });
  const accepted = GATE_ACCEPTED.test(log);
  return (
    groups.length > 0 &&
    GATE_TIMED.test(log) &&
    GATE_STEPPED.test(log) &&
    groups.every(({ moves, out }) => out === 0 && (moves === 0 || accepted))
  );
}

export function gateStanding(key: string): Standing {
  return standingOf("gate", key, gateHeld);
}

export function fromActions({ command }: Passed): boolean {
  return ACTIONS.test(command);
}

export function lastTimedOf(kind: string): Passed | null {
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

export function recordLine(kind: string, key: string, unchanged: boolean): string {
  return unchanged
    ? `${kind} recorded for pnpm verify as ${key.slice(0, 8)} in .records`
    : `${kind} not recorded: the tree changed while it ran`;
}
