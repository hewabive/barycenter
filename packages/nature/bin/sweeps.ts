import { fileURLToPath } from "node:url";
import { sweepsKeyNow } from "./reach.ts";
import { recorded, recordLine } from "./records.ts";
import { ran, stopOnSignals } from "./spawned.ts";
import { TESTED } from "./tested.ts";

const PACKAGE = fileURLToPath(new URL("../", import.meta.url));

stopOnSignals("sweeps stopped");
const start = performance.now();
const key = sweepsKeyNow();
const { code, told } = await ran(process.execPath, ["--test", ...TESTED, "test/**/*.sweep.ts"], {
  cwd: PACKAGE,
  shown: true,
});
const seconds = (performance.now() - start) / 1000;
if (code === 0) {
  const unchanged = sweepsKeyNow() === key;
  if (unchanged) {
    recorded("sweeps", key, "pnpm sweeps", seconds, told.toString());
  }
  process.stdout.write(`${recordLine("sweeps", key, unchanged)}\n`);
}
process.exitCode = code;
