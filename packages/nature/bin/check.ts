import { parseArgs } from "node:util";
import { keyedOf, treeNow } from "./keys.ts";
import { recorded, recordLine } from "./records.ts";
import { type Ran, ranLine, stopGroups, stopOnSignals } from "./spawned.ts";
import { DOCS, stepRan } from "./tests.ts";
import { checkUnitsNow } from "./units.ts";

const { positionals } = parseArgs({ allowPositionals: true, options: {} });

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function stopping(one: Ran): Ran {
  if (one.code !== 0) {
    stopGroups();
  }
  return one;
}

stopOnSignals("check stopped", stopGroups);
const start = performance.now();
const all = checkUnitsNow();
const unknown = positionals.filter((name) => !all.some((unit) => unit.name === name));
if (unknown.length > 0) {
  throw new Error(
    `No unit of the check is named ${unknown.join(", ")}; they are ${all.map(({ name }) => name).join(", ")}.`,
  );
}
const whole = positionals.length === 0;
const units = whole ? all : all.filter(({ name }) => positionals.includes(name));
const tree = treeNow();
const before = units.map((unit) => keyedOf(unit, tree));
const [docs, ...ended] = await Promise.all([
  whole ? stepRan(DOCS).then(stopping) : null,
  ...units.map((unit, at) =>
    unit.run(before[at]).then((one) => (unit.light ? stopping(one) : one)),
  ),
]);
const lines = [...(docs === null ? [] : [docs]), ...ended].map(ranLine);
print(lines.join("\n"));
const code = [docs, ...ended].every((one) => one === null || one.code === 0) ? 0 : 1;
const seconds = (performance.now() - start) / 1000;
print(`\ncheck ${code === 0 ? "passed" : "failed"} in ${seconds.toFixed(0)} s`);
const after = treeNow();
for (const [at, unit] of units.entries()) {
  const one = ended[at] as Ran;
  if (one.code !== 0) {
    continue;
  }
  const { key } = before[at];
  const unchanged = keyedOf(unit, after).key === key;
  if (unchanged) {
    const told = `${one.told.toString().trimEnd()}\n${ranLine(one)}`;
    recorded(unit.name, key, "pnpm check", one.seconds, told);
  }
  print(recordLine(unit.name, key, unchanged));
}
if (!whole) {
  print("pnpm run docs did not run: it runs when pnpm check names no unit");
}
process.exitCode = code;
