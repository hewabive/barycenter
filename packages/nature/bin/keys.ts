import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join, posix } from "node:path";
import { digestOf, GOLDEN_PATH, ROOT, SOLAR_PATH } from "./records.ts";

export interface Tree {
  listed: () => string[];
  isFile: (path: string) => boolean;
  bytesOf: (path: string) => Buffer | null;
  digestOf: (path: string, byForm: boolean) => string;
  reachedOf: (entries: string[]) => string[];
}

export interface Keyed {
  name: string;
  key: string;
  files: string[];
}

export interface Reaching {
  name: string;
  words: string;
  byForm: boolean;
  filesOf: (tree: Tree) => string[];
}

export const READS: Record<string, string[]> = {
  "packages/client/test/loaded.test.ts": ["packages/client/*.html", "packages/client/src/*"],
  "packages/nature/test/real.test.ts": ["packages/nature/src/*.ts"],
  "packages/nature/test/yardstick.test.ts": [
    "packages/nature/src/*.ts",
    "packages/nature/solar/card.ts",
  ],
  "packages/nature/bin/reach.ts": ["packages/nature/test/*.sweep.ts"],
};

export const SHARED_CONFIG = [
  "package.json",
  "pnpm-lock.yaml",
  "pnpm-workspace.yaml",
  "tsconfig.base.json",
];

const PACKAGE_CONFIG = ["package.json", "tsconfig.json", "tsconfig.node.json"];
const LITERAL = /(["'`])((?:\.{1,2}\/|@barycenter\/[\w-])[^"'`$\s\\]*)\1/g;
const BESIDE = /new URL\(\s*(["'`])([^"'`$\s\\]+)\1\s*,\s*import\.meta\.url\s*\)/g;
const CODE = /\.(?:ts|mts|cts|js|mjs|cjs)$/;
const UNFOLLOWED = /^docs\/generated\//;
const IN_PACKAGE = /^packages\/([^/]+)\//;
const SCOPE = "@barycenter/";
const GATE_ENTRY = "packages/nature/bin/gate.ts";
const SOLAR_ENTRY = "packages/nature/bin/solar.ts";
const SEALED = /^sealed\//;
const TEST = /\.test\.ts$/;
const TODO_OR_STRING =
  /\btodo:\s*"(?:[^"\\\n]|\\.)+"|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\[\s\S])*`/g;

function globbed(glob: string): RegExp {
  const parts = glob
    .split(/(\*\*\/|\*\*|\*)/)
    .map((part) =>
      part === "**/"
        ? "(?:.*/)?"
        : part === "**"
          ? ".*"
          : part === "*"
            ? "[^/]*"
            : part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"),
    );
  return new RegExp(`^${parts.join("")}$`);
}

export function matching(listed: string[], globs: string[]): string[] {
  const patterns = globs.map(globbed);
  return listed.filter((path) => patterns.some((pattern) => pattern.test(path)));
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

export function todosUnworded(text: string): string {
  return text.replace(TODO_OR_STRING, (said) => (said.startsWith("todo:") ? "todo: set" : said));
}

function checkedAs(path: string): ((bytes: Buffer) => string) | null {
  if (path === GOLDEN_PATH) {
    return formOf;
  }
  return TEST.test(path) ? (bytes) => digestOf(todosUnworded(bytes.toString("utf8"))) : null;
}

export function treeNow(overrides: ReadonlyMap<string, Buffer> = new Map()): Tree {
  const bytes = new Map<string, Buffer | null>();
  const digests = new Map<string, string>();
  const links = new Map<string, string[]>();
  let listing: string[] | null = null;
  const isFile = (path: string): boolean => {
    const file = join(ROOT, path);
    return overrides.has(path) || (existsSync(file) && statSync(file).isFile());
  };
  const bytesOf = (path: string): Buffer | null => {
    const given = overrides.get(path);
    if (given !== undefined) {
      return given;
    }
    if (!bytes.has(path)) {
      bytes.set(path, isFile(path) ? readFileSync(join(ROOT, path)) : null);
    }
    return bytes.get(path) ?? null;
  };
  const listed = (): string[] => {
    if (listing === null) {
      const { stdout } = spawnSync(
        "git",
        ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 },
      );
      const named = new Set([...stdout.split("\0"), ...overrides.keys()]);
      listing = [...named].filter((path) => path !== "" && isFile(path)).sort();
    }
    return listing;
  };
  const scopedOf = (said: string): string | null => {
    const [scope, name, ...rest] = said.split("/");
    const folder = `packages/${name}`;
    const listed = bytesOf(`${folder}/package.json`);
    const told = JSON.parse(String(listed ?? "{}")) as {
      name?: string;
      exports?: string | Record<string, string>;
    };
    if (told.name !== `${scope}/${name}`) {
      return null;
    }
    const wanted = rest.length === 0 ? "." : `./${rest.join("/")}`;
    const { exports } = told;
    const exported =
      typeof exports === "string" ? (wanted === "." ? exports : undefined) : exports?.[wanted];
    return posix.normalize(posix.join(folder, exported ?? wanted));
  };
  const resolved = (from: string, said: string): string | null => {
    if (said.startsWith(SCOPE)) {
      return scopedOf(said);
    }
    const plain = said.replace(/[?#].*$/, "");
    if (plain.endsWith("/")) {
      return null;
    }
    const path = posix.normalize(posix.join(posix.dirname(from), plain));
    if (path.startsWith("../")) {
      return null;
    }
    if (isFile(path)) {
      return path;
    }
    const typed = path.replace(/\.js$/, ".ts");
    return typed !== path && isFile(typed) ? typed : null;
  };
  const linksOf = (path: string): string[] => {
    const known = links.get(path);
    if (known !== undefined) {
      return known;
    }
    const text = CODE.test(path) ? String(bytesOf(path) ?? "") : "";
    const said = [...text.matchAll(LITERAL), ...text.matchAll(BESIDE)].map(([, , one]) => one);
    const found = said.flatMap((told) => {
      const one = resolved(
        path,
        told.startsWith(SCOPE) || told.startsWith(".") ? told : `./${told}`,
      );
      return one === null || UNFOLLOWED.test(one) ? [] : [one];
    });
    const read = path in READS ? matching(listed(), READS[path]) : [];
    const all = [...new Set([...found, ...read])];
    links.set(path, all);
    return all;
  };
  const reachedOf = (entries: string[]): string[] => {
    const seen = new Set<string>();
    const work = entries.filter(isFile);
    for (let path = work.pop(); path !== undefined; path = work.pop()) {
      if (seen.has(path)) {
        continue;
      }
      seen.add(path);
      work.push(...linksOf(path));
    }
    const folders = new Set([...seen].flatMap((path) => IN_PACKAGE.exec(path)?.slice(0, 1) ?? []));
    const config = [
      ...SHARED_CONFIG,
      ...[...folders].flatMap((folder) => PACKAGE_CONFIG.map((name) => `${folder}${name}`)),
    ].filter(isFile);
    return [...new Set([...seen, ...config])].sort();
  };
  const digestOfPath = (path: string, byForm: boolean): string => {
    const formed = byForm ? checkedAs(path) : null;
    const cached = `${formed === null ? "bytes" : "form"} ${path}`;
    const known = digests.get(cached);
    if (known !== undefined) {
      return known;
    }
    const read = bytesOf(path) ?? Buffer.alloc(0);
    const digest = (formed ?? digestOf)(read);
    digests.set(cached, digest);
    return digest;
  };
  return { listed, isFile, bytesOf, digestOf: digestOfPath, reachedOf };
}

export function keyedOf(unit: Reaching, tree: Tree): Keyed {
  const files = unit.filesOf(tree);
  const lines = files.map((path) => `${path} ${tree.digestOf(path, unit.byForm)}`);
  const said = [`node ${process.version}`, `unit ${unit.name}`, `runs ${unit.words}`, ...lines];
  return { name: unit.name, key: digestOf(said.join("\n")), files };
}

export const GATE: Reaching = {
  name: "gate",
  words: "node packages/nature/bin/gate.ts",
  byForm: false,
  filesOf: (tree) => tree.reachedOf([GATE_ENTRY]),
};

export const SOLAR: Reaching = {
  name: "solar",
  words: "node packages/nature/bin/solar.ts",
  byForm: false,
  filesOf: (tree) => [
    ...tree.reachedOf([SOLAR_ENTRY]).filter((path) => !SEALED.test(path)),
    ...[SOLAR_PATH].filter(tree.isFile),
  ],
};

export function solarRestOf(tree: Tree): string {
  const filesOf = () => SOLAR.filesOf(tree).filter((path) => path !== SOLAR_PATH);
  return keyedOf({ ...SOLAR, filesOf }, tree).key;
}

export function gateKeyNow(overrides: ReadonlyMap<string, Buffer> = new Map()): string {
  return keyedOf(GATE, treeNow(overrides)).key;
}

export function gateRestNow(): string {
  return gateKeyNow(new Map([[GOLDEN_PATH, Buffer.alloc(0)]]));
}
