import { checkKeyNow, recorded, recordLine } from "./records.ts";
import { ranLine, stopGroups, stopOnSignals } from "./spawned.ts";
import { groupsFound, STEPS, stepRan, testsRan } from "./tests.ts";

stopOnSignals("check stopped", stopGroups);
const start = performance.now();
const key = checkKeyNow();
const ended = await Promise.all([
  ...STEPS.map(async (step) => {
    const one = await stepRan(step);
    if (one.code !== 0) {
      stopGroups();
    }
    return one;
  }),
  ...groupsFound().map((group) => testsRan(group)),
]);
const lines = ended.map(ranLine);
process.stdout.write(`${lines.join("\n")}\n`);
const code = ended.every((one) => one.code === 0) ? 0 : 1;
const seconds = (performance.now() - start) / 1000;
process.stdout.write(`\ncheck ${code === 0 ? "passed" : "failed"} in ${seconds.toFixed(0)} s\n`);
if (code === 0) {
  const unchanged = checkKeyNow() === key;
  if (unchanged) {
    const told = [...ended.map((one) => one.told.toString()), ...lines].join("\n");
    recorded("check", key, "pnpm check", seconds, told);
  }
  process.stdout.write(`${recordLine("check", key, unchanged)}\n`);
}
process.exitCode = code;
