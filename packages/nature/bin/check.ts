import { parseArgs } from "node:util";
import { type Keyed, keyedOf, treeNow } from "./keys.ts";
import { recorded, recordLine } from "./records.ts";
import { type Ran, ranLine, stopGroups, stopOnSignals } from "./spawned.ts";
import { DOCS, GROUPS_AT_ONCE, stepRan } from "./tests.ts";
import { type CheckUnit, checkUnitsNow, partsLine, partsRecorded, unitsAsked } from "./units.ts";

const { positionals } = parseArgs({ allowPositionals: true, options: {} });
const waiting: (() => void)[] = [];
let free = GROUPS_AT_ONCE;
let stopped = false;

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function stopping(one: Ran): Ran {
  if (one.code !== 0) {
    stopped = true;
    stopGroups();
  }
  return one;
}

async function unitRan(unit: CheckUnit, keyed: Keyed): Promise<Ran> {
  if (unit.light) {
    return stopping(await unit.run(keyed));
  }
  if (free === 0) {
    await new Promise<void>((go) => waiting.push(go));
  } else {
    free -= 1;
  }
  const one = stopped
    ? { files: unit.passes, code: 1, seconds: 0, told: Buffer.alloc(0) }
    : await unit.run(keyed);
  const next = waiting.shift();
  if (next === undefined) {
    free += 1;
  } else {
    next();
  }
  return one;
}

stopOnSignals("check stopped", stopGroups);
const start = performance.now();
const all = checkUnitsNow();
const whole = positionals.length === 0;
const units = whole ? all : unitsAsked(all, positionals);
const tree = treeNow();
const before = units.map((unit) => keyedOf(unit, tree));
const partKeys = new Map(
  units.flatMap(({ parts = [] }) => parts.map((part) => [part.name, keyedOf(part, tree).key])),
);
const [docs, ...ended] = await Promise.all([
  whole ? stepRan(DOCS).then(stopping) : null,
  ...units.map((unit, at) => unitRan(unit, before[at])),
]);
const lines = [...(docs === null ? [] : [docs]), ...ended].map(ranLine);
print(lines.join("\n"));
const code = [docs, ...ended].every((one) => one === null || one.code === 0) ? 0 : 1;
const seconds = (performance.now() - start) / 1000;
print(`\ncheck ${code === 0 ? "passed" : "failed"} in ${seconds.toFixed(0)} s`);
const after = treeNow();
for (const [at, unit] of units.entries()) {
  const one = ended[at] as Ran;
  if (unit.parts !== undefined) {
    const files = partsRecorded(
      unit,
      one.told.toString(),
      (part) => {
        const { key } = keyedOf(part, after);
        return key === partKeys.get(part.name) ? key : null;
      },
      "pnpm check",
    );
    print(partsLine(unit, files));
  }
  const narrow = unit.parts !== undefined && unit.narrowed === undefined;
  if (one.code !== 0 || narrow) {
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
