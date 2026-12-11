import { keyNow, ROOT, recorded, recordLine } from "./records.ts";
import { ran, stopOnSignals } from "./spawned.ts";

const STEPS = ["typecheck", "lint", "test", "docs"];

stopOnSignals("check stopped");
const start = performance.now();
const key = keyNow();
const told: Buffer[] = [];
let code = 0;
for (const step of STEPS) {
  const ended = await ran("pnpm", ["run", step], { cwd: ROOT, shown: true });
  told.push(ended.told);
  code = ended.code;
  if (code !== 0) {
    break;
  }
}
const seconds = (performance.now() - start) / 1000;
process.stdout.write(`\ncheck ${code === 0 ? "passed" : "failed"} in ${seconds.toFixed(0)} s\n`);
if (code === 0) {
  const unchanged = keyNow() === key;
  if (unchanged) {
    recorded("check", key, "pnpm check", seconds, Buffer.concat(told).toString());
  }
  process.stdout.write(`${recordLine("check", key, unchanged)}\n`);
}
process.exitCode = code;
