import { spawn } from "node:child_process";

export const TESTED = [
  "--import",
  new URL("./watched.ts", import.meta.url).href,
  "--test-reporter=spec",
  "--test-reporter-destination=stdout",
  `--test-reporter=${new URL("./todos.ts", import.meta.url).href}`,
  "--test-reporter-destination=stderr",
];

const GUARD = new URL("./guard.ts", import.meta.url).href;

export function guardedEnv(env: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  if (env.REACH_KEYED === undefined || env.REACH_SEEN === undefined) {
    return env;
  }
  const options = [env.NODE_OPTIONS, `--import="${GUARD}"`].filter((one) => one !== undefined);
  return { ...env, NODE_OPTIONS: options.join(" ") };
}

if (import.meta.main) {
  const child = spawn(process.execPath, ["--test", ...TESTED, ...process.argv.slice(2)], {
    stdio: "inherit",
    env: guardedEnv(process.env),
  });
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
    process.on(signal, () => child.kill(signal));
  }
  child.on("close", (code) => {
    process.exitCode = code ?? 1;
  });
}
