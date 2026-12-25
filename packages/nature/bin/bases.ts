import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join } from "node:path";
import type { Read } from "../census/settled.ts";
import type { Found } from "../census/turned.ts";
import type { LaidFrom } from "../src/index.ts";
import { digestOf, ROOT } from "./records.ts";

export interface Laying {
  reads: Read[];
  found: Found[];
}

export interface Wanted {
  code: string;
  layout: LaidFrom;
  detail: number;
}

interface Base extends Wanted {
  seeds: Record<string, Laying>;
}

const BASE = "base";
const KEPT = 24;
const SOURCE = "packages/nature/src";
const READERS = ["../census/settled.ts", "../census/turned.ts", "./compared.ts"];

function gitSaid(args: string[]): string | null {
  const { status, stdout } = spawnSync("git", args, { cwd: ROOT, encoding: "utf8" });
  return status === 0 ? stdout.trim() : null;
}

export function sharedRecords(): string {
  const common = gitSaid(["rev-parse", "--path-format=absolute", "--git-common-dir"]);
  return join(common === null ? ROOT : dirname(common), ".records");
}

export function basesIn(folder: string): string[] {
  const names = existsSync(folder) ? readdirSync(folder) : [];
  return names.filter((name) => name.startsWith(`${BASE}-`)).map((name) => join(folder, name));
}

export function basePlaced(path: string, folder: string): string {
  const { code, layout, detail, seeds } = JSON.parse(readFileSync(path, "utf8")) as Base;
  const laid = new Map(Object.entries(seeds).map(([seed, laying]) => [Number(seed), laying]));
  return `${laid.size} systems at detail ${detail} for pnpm compare in ${baseKept(folder, { code, layout, detail }, laid)}`;
}

export function baseCodeOf(source: string, node: string = process.version): string {
  const readers = READERS.map((path) => digestOf(readFileSync(new URL(path, import.meta.url))));
  return digestOf([`node ${node}`, `source ${source}`, ...readers].join("\n"));
}

export function codeAt(commit: string): string | null {
  const source = gitSaid(["rev-parse", "--verify", `${commit}:${SOURCE}`]);
  return source === null ? null : baseCodeOf(source);
}

export function codeHere(): string | null {
  return gitSaid(["status", "--porcelain", "--", SOURCE]) === "" ? codeAt("HEAD") : null;
}

function pathOf(folder: string, { code, layout, detail }: Wanted): string {
  return join(folder, `${BASE}-${layout}-${detail}-${code}.json`);
}

export function baseIn(folder: string, wanted: Wanted): Map<number, Laying> {
  const path = pathOf(folder, wanted);
  if (!existsSync(path)) {
    return new Map();
  }
  try {
    const { code, layout, detail, seeds } = JSON.parse(readFileSync(path, "utf8")) as Base;
    if (code !== wanted.code || layout !== wanted.layout || detail !== wanted.detail) {
      return new Map();
    }
    const now = new Date();
    utimesSync(path, now, now);
    return new Map(Object.entries(seeds).map(([seed, laying]) => [Number(seed), laying]));
  } catch {
    return new Map();
  }
}

export function baseKept(folder: string, wanted: Wanted, laid: Map<number, Laying>): string {
  mkdirSync(folder, { recursive: true });
  const seeds = Object.fromEntries([...baseIn(folder, wanted), ...laid]);
  const path = pathOf(folder, wanted);
  const beside = join(folder, `.${basename(path)}.${process.pid}`);
  const base: Base = { ...wanted, seeds };
  writeFileSync(beside, `${JSON.stringify(base)}\n`);
  renameSync(beside, path);
  const bases = basesIn(folder)
    .map((base) => ({ base, time: statSync(base).mtimeMs }))
    .sort((one, two) => two.time - one.time);
  for (const { base } of bases.slice(KEPT)) {
    rmSync(base, { force: true });
  }
  return path;
}
