import { availableParallelism } from "node:os";
import { parseArgs } from "node:util";
import { packedFiles } from "./even.ts";
import { COSTS_PATH, costsNow, fileCostsOf } from "./jobs.ts";
import { keyedOf, treeNow } from "./keys.ts";
import { type Group, ranLine, stopGroups, stopOnSignals } from "./spawned.ts";
import {
  DOCS,
  ENDING,
  GROUPS,
  GROUPS_AT_ONCE,
  STAYING,
  stepRan,
  testsFound,
  testsRan,
} from "./tests.ts";
import { checkUnitsNow } from "./units.ts";

const { positionals } = parseArgs({ allowPositionals: true, options: {} });
const QUICK_SECONDS = 120;
const QUICK_KEPT = 50;

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function nameOf(given: string): string {
  const file = given.split("/").at(-1) ?? given;
  return file.endsWith(ENDING) ? file.slice(0, -ENDING.length) : file;
}

function namedGroup(names: string[]): Group {
  const found = testsFound();
  const unknown = names.filter((name) => !found.includes(name));
  if (unknown.length > 0) {
    throw new Error(
      `There is no test/<name>${ENDING} in packages/nature for ${unknown.join(", ")}.`,
    );
  }
  const kept = Math.max(
    ...GROUPS.filter(({ files }) => files.some((file) => names.includes(file))).map(
      (group) => group.kept,
    ),
    1,
  );
  return { threads: availableParallelism(), kept, files: names };
}

function quickGroups(): { groups: Group[]; left: string[] } {
  const spent = fileCostsOf(costsNow());
  if (spent.size === 0) {
    throw new Error(
      `${COSTS_PATH} holds the seconds of no test file: name the files to run, or take in a run of pnpm actions --write.`,
    );
  }
  const apart = testsFound().filter((file) => !STAYING.includes(file));
  const { groups, left } = packedFiles(apart, spent, GROUPS_AT_ONCE, QUICK_SECONDS);
  return {
    groups: groups.map((files) => ({ threads: 1, kept: QUICK_KEPT, files })),
    left: [...left, ...STAYING].sort(),
  };
}

stopOnSignals("quick stopped", stopGroups);
const start = performance.now();
const named = positionals.map(nameOf);
const { groups, left } =
  named.length > 0 ? { groups: [namedGroup(named)], left: [] } : quickGroups();
const tree = treeNow();
const light = checkUnitsNow(tree).filter((unit) => unit.light);
const ended = await Promise.all([
  stepRan(DOCS).then((one) => {
    print(ranLine(one));
    return one;
  }),
  ...light.map(async (unit) => {
    const one = await unit.run(keyedOf(unit, tree));
    print(ranLine(one));
    return one;
  }),
  ...groups.map(async (group) => {
    const one = await testsRan(group);
    print(ranLine(one));
    return one;
  }),
]);
const failed = ended.filter(({ code }) => code !== 0).flatMap(({ files }) => files);
print(
  named.length > 0
    ? `left out: every test of the generator but ${named.join(" ")}, and the sweeps`
    : `left out, the slowest and those that read what others lay: ${left.join(" ")}, and the sweeps`,
);
print("pnpm check runs every test but the sweeps; pnpm verify runs them all");
const seconds = ((performance.now() - start) / 1000).toFixed(0);
print(
  failed.length === 0
    ? `quick passed in ${seconds} s`
    : `quick failed in ${seconds} s: ${failed.join(" ")}`,
);
process.exitCode = failed.length === 0 ? 0 : 1;
