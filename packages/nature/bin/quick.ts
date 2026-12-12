import { availableParallelism } from "node:os";
import { parseArgs } from "node:util";
import { type Group, ranLine, stopGroups, stopOnSignals } from "./spawned.ts";
import { GROUPS, groupsFound, SLOW, STEPS, stepRan, testsFound, testsRan } from "./tests.ts";

const ENDING = ".test.ts";

const { positionals } = parseArgs({ allowPositionals: true, options: {} });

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

function quickGroups(): Group[] {
  return groupsFound()
    .map((group) => ({ ...group, files: group.files.filter((file) => !SLOW.includes(file)) }))
    .filter(({ files }) => files.length > 0);
}

stopOnSignals("quick stopped", stopGroups);
const start = performance.now();
const named = positionals.map(nameOf);
const groups = named.length > 0 ? [namedGroup(named)] : quickGroups();
const ended = await Promise.all([
  ...STEPS.map(async (step) => {
    const one = await stepRan(step);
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
    : `left out, the slowest by measured time: ${SLOW.join(" ")}, and the sweeps`,
);
print("pnpm check runs every test but the sweeps; pnpm verify runs them all");
const seconds = ((performance.now() - start) / 1000).toFixed(0);
print(
  failed.length === 0
    ? `quick passed in ${seconds} s`
    : `quick failed in ${seconds} s: ${failed.join(" ")}`,
);
process.exitCode = failed.length === 0 ? 0 : 1;
