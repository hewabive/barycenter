import { join, relative } from "node:path";
import { filesPassedIn } from "./filed.ts";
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
import { guarded, judged } from "./outside.ts";
import { checkStanding, dated, ROOT, recorded, type Standing } from "./records.ts";
import { type Group, groupRan, type Ran, ran, ranLine } from "./spawned.ts";
import { guardedEnv } from "./tested.ts";
import { ENDING, groupsFound, HELD } from "./tests.ts";

export interface CheckUnit extends Reaching {
  passes: string[];
  light: boolean;
  spreads?: boolean;
  cheap?: boolean;
  run: (keyed: Keyed, alone?: boolean) => Promise<Ran>;
  parts?: Part[];
  narrowed?: (files: string[]) => CheckUnit;
}

export interface Part extends Reaching {
  file: string;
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

function testOf(file: string): string {
  return `${NATURE_TESTS}${file}${ENDING}`;
}

function partsOf({ threads, alone = threads, kept, files }: Group): Part[] {
  const tests = files.map(testOf);
  return files.map((file) => ({
    file,
    name: `file-${file}`,
    words: JSON.stringify({ threads, alone, kept, flags: HELD, file }),
    byForm: true,
    filesOf: (tree) => {
      const beside = tree.reachedOf([...tests, SPAWNED]).filter((path) => !tests.includes(path));
      return [...new Set([...beside, ...tree.reachedOf([testOf(file), SPAWNED])])].sort();
    },
  }));
}

export function groupUnit(group: Group, at: number): CheckUnit {
  const tests = group.files.map(testOf);
  const { threads, alone = threads, kept, files } = group;
  const parts = partsOf(group);
  const ranBy =
    (some: string[]) =>
    (keyed: Keyed, only = false) =>
      guarded(keyed, (env) =>
        groupRan({ ...group, files: some, threads: only ? alone : threads }, ENDING, HELD, env),
      );
  const unit: CheckUnit = {
    name: `check-${at + 1}`,
    words: JSON.stringify({ threads, alone, kept, flags: HELD, files }),
    byForm: true,
    passes: files,
    light: false,
    spreads: group.alone !== undefined,
    cheap: group.cheap === true,
    filesOf: (tree) => tree.reachedOf([...tests, SPAWNED]),
    run: ranBy(files),
    parts,
  };
  const narrowed = (asked: string[]): CheckUnit => {
    const some = files.filter((file) => asked.includes(file));
    const left = parts.filter(({ file }) => some.includes(file));
    return {
      ...unit,
      words: JSON.stringify({ threads, alone, kept, flags: HELD, files: some }),
      passes: some,
      filesOf: (tree) => [...new Set(left.flatMap((part) => part.filesOf(tree)))].sort(),
      run: ranBy(some),
      parts: left,
    };
  };
  return { ...unit, narrowed };
}

export function unitsAsked(all: CheckUnit[], asked: string[]): CheckUnit[] {
  const wanted = new Map<CheckUnit, Set<string>>();
  for (const one of asked) {
    const [name, named] = one.split("/");
    const unit = all.find((each) => each.name === name);
    const some = named?.split(",") ?? [];
    const unknown = some.filter((file) => unit?.passes.includes(file) !== true);
    if (unit === undefined || (some.length > 0 && unit.narrowed === undefined)) {
      throw new Error(
        `No unit of the check is named ${one}; they are ${all.map(({ name }) => name).join(", ")}.`,
      );
    }
    if (unknown.length > 0) {
      throw new Error(
        `${name} holds no ${unknown.join(", ")}; it holds ${unit.passes.join(", ")}.`,
      );
    }
    const files = some.length > 0 ? some : unit.passes;
    wanted.set(unit, new Set([...(wanted.get(unit) ?? []), ...files]));
  }
  return all.flatMap((unit) => {
    const some = wanted.get(unit);
    if (some === undefined) {
      return [];
    }
    return some.size < unit.passes.length ? (unit.narrowed?.([...some]) ?? unit) : unit;
  });
}

export interface UnitStanding extends Standing {
  asks: string;
}

export function standingNow(unit: CheckUnit, tree: Tree, folder?: string): UnitStanding {
  const whole = checkStanding(unit.name, keyedOf(unit, tree).key, unit.passes, folder);
  const parts = unit.parts ?? [];
  if (whole.kept !== null || parts.length === 0) {
    return { ...whole, asks: unit.name };
  }
  const found = parts.map((part) => ({
    file: part.file,
    kept: checkStanding(part.name, keyedOf(part, tree).key, [part.file], folder).kept,
  }));
  const kept = found.flatMap((one) => (one.kept === null ? [] : [one.kept]));
  const left = found.filter((one) => one.kept === null).map(({ file }) => file);
  if (kept.length === 0) {
    return { ...whole, asks: unit.name };
  }
  if (left.length > 0) {
    const line = `runs ${left.join(", ")}: its other ${kept.length} files have passing records`;
    return { kept: null, line, asks: `${unit.name}/${left.join(",")}` };
  }
  const [last] = kept.map(({ passed }) => passed).sort((one, two) => two.at.localeCompare(one.at));
  const seconds = kept.reduce((sum, { passed }) => sum + passed.seconds, 0);
  return {
    kept: {
      passed: { ...last, kind: unit.name, seconds },
      log: kept.map(({ log }) => log).join(""),
    },
    line: `reused: each of its ${parts.length} files passed on its own key, the last at ${dated(last.at)} UTC`,
    asks: unit.name,
  };
}

export function partsRecorded(
  unit: CheckUnit,
  log: string,
  keyFor: (part: Part) => string | null,
  command: string,
  commit?: string,
  folder?: string,
): string[] {
  const passed = new Map(filesPassedIn(log).map((one) => [one.file, one.seconds]));
  return (unit.parts ?? []).flatMap((part) => {
    const seconds = passed.get(part.file);
    const key = seconds === undefined ? null : keyFor(part);
    if (seconds === undefined || key === null) {
      return [];
    }
    const told = ranLine({ files: [part.file], code: 0, seconds, told: Buffer.alloc(0) });
    recorded(part.name, key, command, seconds, told, commit, {}, folder);
    return [part.file];
  });
}

export function partsLine(unit: CheckUnit, files: string[]): string {
  return `${unit.name}: ${files.length} of its ${unit.parts?.length ?? 0} files recorded for pnpm verify${files.length === 0 ? "" : `: ${files.join(", ")}`}`;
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
