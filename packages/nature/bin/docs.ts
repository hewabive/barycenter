import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { digestOf } from "../census/digest.ts";
import {
  type Allowed,
  broken,
  comparable,
  countsOf,
  type Find,
  type Found,
  freshOf,
  judged,
  type Known,
  type Limits,
  lowered,
  namesIn,
  type Page,
  RATCHETS,
  RULE_NAMES,
  RULES,
  type RuleName,
  valuesIn,
  worksIn,
} from "../docs/rules.ts";

interface Kept {
  limits: Limits;
  allowed: Allowed;
}

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const KEPT = new URL("../docs/limits.json", import.meta.url);
const SOURCES = "docs/sources.md";
const CENSUS = /^docs\/generated\/census(?:-\w+)?\.md$/;
const CENSUS_COMMAND = /`(pnpm census[^`]*)`/;
const LEFT_OUT = new Set(["node_modules", "dist", "saves", ".git"]);
const SHOWN = 12;

const { values } = parseArgs({
  options: {
    accept: { type: "boolean", default: false },
    list: { type: "string" },
  },
});

const listed = RULE_NAMES.find((rule) => rule === values.list);
if (values.list !== undefined && listed === undefined) {
  throw new Error(`Use --list ${RULE_NAMES.join("|")} [--accept], each optional.`);
}

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function walked(folder: string): string[] {
  return readdirSync(join(ROOT, folder), { withFileTypes: true }).flatMap((entry) => {
    const path = posix.join(folder, entry.name);
    if (LEFT_OUT.has(entry.name)) {
      return [];
    }
    return entry.isDirectory() ? [path, ...walked(path)] : [path];
  });
}

function read(path: string): string {
  return readFileSync(join(ROOT, path), "utf8");
}

function knownIn(files: string[]): Known {
  const names = new Set<string>();
  const constants = new Map<string, number[]>();
  for (const path of files.filter((file) => /^packages\/.*\.ts$/.test(file))) {
    const code = read(path);
    for (const name of namesIn(code)) {
      names.add(name);
    }
    for (const [name, value] of valuesIn(code)) {
      constants.set(name, [...(constants.get(name) ?? []), value]);
    }
  }
  return { files: new Set(files), names, values: constants, works: worksIn(read(SOURCES)) };
}

function pageBefore(path: string): Page {
  const { status, stdout } = spawnSync("git", ["show", `HEAD:${path}`], {
    cwd: ROOT,
    encoding: "utf8",
  });
  return { path, text: status === 0 ? stdout : "" };
}

function shownOf(rule: RuleName, found: Find[], before: () => Found): Find[] {
  const fresh = freshOf(found, before()[rule]);
  return fresh.length > 0 ? fresh : found;
}

function printFinds(rule: RuleName, finds: Find[], most: number): void {
  for (const { path, line, says } of finds.slice(0, most)) {
    print(`  ${path}:${line}: ${says}`);
  }
  if (finds.length > most) {
    print(`  and ${finds.length - most} more; pnpm run docs --list ${rule} prints all`);
  }
}

function tell(): void {
  const start = performance.now();
  const files = ["docs", "packages", ...walked("docs"), ...walked("packages")];
  const top = ["README.md", "AGENTS.md"];
  files.push(...top, "LICENSE");
  const pages = [...files.filter((file) => /^docs\/.*\.md$/.test(file)), ...top].map(
    (path): Page => ({ path, text: read(path) }),
  );
  const known = knownIn(files);
  const { limits, allowed } = JSON.parse(readFileSync(KEPT, "utf8")) as Kept;
  const found = judged(pages, known, limits);
  const counts = countsOf(found);
  if (listed !== undefined) {
    printFinds(listed, found[listed], Number.POSITIVE_INFINITY);
  }
  const failed = broken(counts, allowed);
  let then: Found | null = null;
  const before = () => {
    then ??= judged(
      pages.map(({ path }) => pageBefore(path)),
      known,
      limits,
    );
    return then;
  };
  for (const rule of failed) {
    print(`${rule}: ${RULES[rule].says}: ${counts[rule]} found, ${allowed[rule]} allowed.`);
    printFinds(rule, shownOf(rule, found[rule], before), SHOWN);
    print(`  To mend: ${RULES[rule].mend}.`);
  }
  const next = lowered(counts, allowed);
  const lower = RATCHETS.filter((rule) => next[rule] < allowed[rule]);
  if (values.accept) {
    writeFileSync(KEPT, `${JSON.stringify({ limits, allowed: next }, null, 2)}\n`);
  }
  for (const rule of lower) {
    print(
      values.accept
        ? `${rule}: ${next[rule]} allowed from now on, ${allowed[rule]} before.`
        : `${rule}: ${counts[rule]} found, ${allowed[rule]} allowed; pnpm run docs --accept lowers it.`,
    );
  }
  const made = ["../src/", "../census/"].map((folder) =>
    digestOf(new URL(folder, import.meta.url)),
  );
  for (const census of files.filter((file) => CENSUS.test(file))) {
    const head = read(census).split("\n")[0];
    if (!made.every((digest) => head.includes(digest))) {
      const command = CENSUS_COMMAND.exec(head)?.[1] ?? "pnpm census";
      print(`warning: ${census} is not made from the present code; ${command} makes it again.`);
    }
  }
  const pairs = pages.reduce((sum, page) => sum + comparable(page, known).length, 0);
  const seconds = ((performance.now() - start) / 1000).toFixed(2);
  print(
    `${pages.length} pages, ${RULE_NAMES.length} rules, ${failed.length} broken; ` +
      `${pairs} constants beside their value; ` +
      `${counts.chosen} numbers chosen for play, ${counts.unchecked} unchecked; ${seconds} s`,
  );
  process.exitCode = failed.length > 0 ? 1 : 0;
}

tell();
