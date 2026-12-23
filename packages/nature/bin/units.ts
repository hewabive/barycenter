import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import {
  GATE,
  type Keyed,
  keyedOf,
  matching,
  type Reaching,
  SHARED_CONFIG,
  type Tree,
  treeNow,
} from "./keys.ts";
import { ROOT } from "./records.ts";
import { type Group, groupRan, type Ran, ran } from "./spawned.ts";
import { guardedEnv } from "./tested.ts";
import { ENDING, groupsFound, HELD } from "./tests.ts";

export interface CheckUnit extends Reaching {
  passes: string[];
  light: boolean;
  run: (keyed: Keyed, alone?: boolean) => Promise<Ran>;
}

interface Listed {
  name?: string;
  scripts?: Record<string, string>;
}

interface Biome {
  files?: { includes?: string[] };
}

const NATURE_TESTS = "packages/nature/test/";
const SPAWNED = "packages/nature/bin/spawned.ts";
const TESTED = "packages/nature/bin/tested.ts";
const NATURE = "@barycenter/nature";
const TSC = join(ROOT, "node_modules", ".bin", "tsc");
const BIOME = "biome.json";
const BIOME_ARGS = ["run", "lint", "--verbose", "--colors=off"];
const PROCESSED = "Files processed:";
const LISTED = /^ {2}- (.+)$/;
const TYPED = ["packages/**/*.ts", "packages/**/*.mts", "packages/**/*.cts", "packages/**/*.tsx"];
const CONFIGS = ["packages/*/tsconfig*.json", "packages/*/package.json"];
const TESTS = /^packages\/([^/]+)\/test\/(?:.+\/)?[^/]+\.test\.ts$/;

function outsideLine(name: string, outside: string[]): string {
  return `\n${name} read ${outside.length} files of the repository outside its key: ${outside.join(", ")}\n`;
}

function judged(one: Ran, name: string, outside: string[]): Ran {
  if (outside.length === 0) {
    return one;
  }
  const said = outsideLine(name, [...new Set(outside)].sort());
  process.stdout.write(said);
  return {
    ...one,
    code: one.code === 0 ? 1 : one.code,
    told: Buffer.concat([one.told, Buffer.from(said)]),
  };
}

async function guarded(
  { name, files }: Keyed,
  run: (env: NodeJS.ProcessEnv) => Promise<Ran>,
): Promise<Ran> {
  const folder = mkdtempSync(join(tmpdir(), "reach-"));
  const [keyed, seen] = [join(folder, "keyed"), join(folder, "seen")];
  writeFileSync(keyed, files.join("\n"));
  writeFileSync(seen, "");
  try {
    const one = await run({ REACH_KEYED: keyed, REACH_SEEN: seen });
    const outside = readFileSync(seen, "utf8")
      .split("\n")
      .filter((line) => line !== "");
    return judged(one, name, outside);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

async function pnpmRan(name: string, args: string[], env?: NodeJS.ProcessEnv): Promise<Ran> {
  const { code, seconds, told } = await ran("pnpm", args, {
    cwd: ROOT,
    env: { ...process.env, ...env },
  });
  process.stdout.write(told);
  return { files: [name], code, seconds, told };
}

function inRepository(lines: string[]): string[] {
  return lines.flatMap((line) => {
    const inside = relative(ROOT, line.trim());
    return line.trim() === "" || inside.startsWith("../") || inside.includes("node_modules/")
      ? []
      : [inside];
  });
}

async function typesRan(keyed: Keyed, tree: Tree): Promise<Ran> {
  const one = await pnpmRan(keyed.name, ["run", "typecheck"]);
  const configs = matching(tree.listed(), ["packages/*/tsconfig*.json"]);
  const listed = await Promise.all(
    configs.map((config) => ran(TSC, ["-p", config, "--listFilesOnly"], { cwd: ROOT })),
  );
  const failed = configs.filter((_, at) => listed[at].code !== 0);
  const read = inRepository(listed.flatMap(({ told }) => told.toString().split("\n")));
  const files = new Set(keyed.files);
  const listing = failed.map((config) => `tsc --listFilesOnly failed on ${config}`);
  return judged(one, keyed.name, [...listing, ...read.filter((path) => !files.has(path))]);
}

function processedOf(told: string): { kept: string; processed: string[] } {
  const lines = told.split("\n");
  const from = lines.findIndex((line) => line.includes(PROCESSED));
  if (from < 0) {
    return { kept: told, processed: [] };
  }
  let to = from + 1;
  const processed: string[] = [];
  for (; to < lines.length; to += 1) {
    const found = LISTED.exec(lines[to]);
    if (found !== null) {
      processed.push(found[1]);
    } else if (lines[to].trim() !== "") {
      break;
    }
  }
  const said = `biome processed ${processed.length} files`;
  return { kept: [...lines.slice(0, from), said, ...lines.slice(to)].join("\n"), processed };
}

async function biomeRan(keyed: Keyed): Promise<Ran> {
  const { code, seconds, told } = await ran("pnpm", BIOME_ARGS, { cwd: ROOT });
  const { kept, processed } = processedOf(told.toString());
  process.stdout.write(kept);
  const one = { files: [keyed.name], code, seconds, told: Buffer.from(kept) };
  const files = new Set(keyed.files);
  const missing = code === 0 && processed.length === 0 ? [`no list of ${PROCESSED}`] : [];
  return judged(one, keyed.name, [...missing, ...processed.filter((path) => !files.has(path))]);
}

function biomeFiles(tree: Tree): string[] {
  const told = JSON.parse(String(tree.bytesOf(BIOME) ?? "{}")) as Biome;
  const left = (told.files?.includes ?? [])
    .filter((one) => one.startsWith("!"))
    .map((one) => one.slice(1).replace(/\/$/, ""));
  return tree
    .listed()
    .filter((path) => !left.some((one) => path === one || path.startsWith(`${one}/`)));
}

const TYPES: CheckUnit = {
  name: "check-types",
  words: "pnpm run typecheck",
  byForm: false,
  passes: ["check-types"],
  light: true,
  filesOf: (tree) =>
    [...new Set([...matching(tree.listed(), [...TYPED, ...CONFIGS]), ...SHARED_CONFIG])]
      .filter(tree.isFile)
      .sort(),
  run: (keyed) => typesRan(keyed, treeNow()),
};

const LINT: CheckUnit = {
  name: "check-biome",
  words: `pnpm ${BIOME_ARGS.join(" ")}`,
  byForm: false,
  passes: ["check-biome"],
  light: true,
  filesOf: biomeFiles,
  run: biomeRan,
};

function packageUnits(tree: Tree): CheckUnit[] {
  const tests = tree.listed().filter((path) => TESTS.test(path));
  return matching(tree.listed(), ["packages/*/package.json"]).flatMap((path) => {
    const { name, scripts } = JSON.parse(String(tree.bytesOf(path))) as Listed;
    const folder = path.split("/")[1];
    if (name === undefined || name === NATURE || scripts?.test === undefined) {
      return [];
    }
    const unit = `check-${folder}`;
    const args = ["--filter", name, "run", "test"];
    const mine = tests.filter((one) => TESTS.exec(one)?.[1] === folder);
    return [
      {
        name: unit,
        words: `pnpm ${args.join(" ")}: ${scripts.test}`,
        byForm: true,
        passes: [unit],
        light: true,
        filesOf: (now: Tree) => now.reachedOf([...mine, TESTED]),
        run: (keyed: Keyed) => guarded(keyed, (env) => pnpmRan(unit, args, env)),
      },
    ];
  });
}

function groupUnit(group: Group, at: number): CheckUnit {
  const tests = group.files.map((file) => `${NATURE_TESTS}${file}${ENDING}`);
  const { threads, alone = threads, kept, files } = group;
  return {
    name: `check-${at + 1}`,
    words: JSON.stringify({ threads, alone, kept, flags: HELD, files }),
    byForm: true,
    passes: files,
    light: false,
    filesOf: (tree) => tree.reachedOf([...tests, SPAWNED]),
    run: (keyed, only = false) =>
      guarded(keyed, (env) =>
        groupRan({ ...group, threads: only ? alone : threads }, ENDING, HELD, env),
      ),
  };
}

export function checkUnitsNow(tree: Tree = treeNow()): CheckUnit[] {
  return [TYPES, LINT, ...packageUnits(tree), ...groupsFound().map(groupUnit)];
}

export function keyedUnits(units: Reaching[], tree: Tree = treeNow()): Map<string, Keyed> {
  return new Map(units.map((unit) => [unit.name, keyedOf(unit, tree)]));
}

export function gateRan(keyed: Keyed, args: string[]): Promise<Ran> {
  const gate = join(ROOT, "packages", "nature", "bin", "gate.ts");
  return guarded(keyed, async (env) => {
    const { code, seconds, told } = await ran(process.execPath, [gate, ...args], {
      cwd: ROOT,
      shown: true,
      env: guardedEnv({ ...process.env, ...env }),
    });
    return { files: [GATE.name], code, seconds, told };
  });
}
