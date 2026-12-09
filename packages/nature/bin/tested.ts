import { spawn } from "node:child_process";

export const TESTED = [
  "--import",
  new URL("./watched.ts", import.meta.url).href,
  "--test-reporter=spec",
  "--test-reporter-destination=stdout",
  `--test-reporter=${new URL("./todos.ts", import.meta.url).href}`,
  "--test-reporter-destination=stderr",
];

if (import.meta.main) {
  const child = spawn(process.execPath, ["--test", ...TESTED, ...process.argv.slice(2)], {
    stdio: "inherit",
  });
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
    process.on(signal, () => child.kill(signal));
  }
  child.on("close", (code) => {
    process.exitCode = code ?? 1;
  });
}
